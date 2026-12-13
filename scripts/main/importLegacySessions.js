import fs from 'node:fs'
import path from 'node:path'

import { FingerprintGenerator } from 'fingerprint-generator'
import { chromium } from 'patchright'

import BROWSER_ARGS from '../lib/browser-args.json' with { type: 'json' }

import {
    closeSessionDb,
    ensureSessionSchema,
    findAccountByEmail,
    findUnknownOptions,
    getDirname,
    getProjectRoot,
    getSessionDbPath,
    loadAccountsFromEnv,
    loadConfig,
    loadResolvedRegionRow,
    loadSessionRow,
    log,
    exitWithUsage,
    openSessionDb,
    parseArgs,
    saveSessionRow
} from '../lib/commandUtils.js'

const PLATFORMS = ['desktop', 'mobile']
const DEFAULT_SOURCE = path.join('old_sessions', 'sessions')
const ALLOWED_OPTIONS = ['from', 'email', 'platform', 'force', 'dry-run', 'help']

function printHelp() {
    console.log(`
把旧版（v3/v4）的会话文件导入当前脚本的 SQLite 会话库

用法:
  npm run import:sessions -- [--from <目录>] [--email <邮箱>] [--platform <desktop|mobile|both>]
                             [--force] [--dry-run]

选项:
  --from <目录>      旧版会话目录，默认 ${DEFAULT_SOURCE}
  --email <邮箱>     只导入指定账号（默认导入 .env 中配置的全部账号）
  --platform <平台>  desktop、mobile 或 both，默认 both
  --force            覆盖已经存在有效 Cookie 的会话
  --dry-run          只打印将要写入的内容，不改动数据库
  help               显示本帮助

说明:
  - 旧版目录结构为 <目录>/<邮箱>/session_<平台>.json 与 session_fingerprint_<平台>.json。
  - Cookie 会按 Microsoft/Bing/MSN 域名过滤，并丢弃已过期的条目。
  - 旧版指纹基于 Edge 身份，当前脚本使用自己的 Chrome/App 身份，无法直接复用；
    导入时会按账号当前的 LANG_CODE/GEO_LOCALE 生成一份兼容的新指纹。
  - 因此运行时的 LANG_CODE/GEO_LOCALE 必须与导入时一致，否则 Cookie 会被丢弃。
  - 导入前会备份 sessions.db，路径见输出。
`)
}

const fail = message => exitWithUsage(message, printHelp, log)

function resolveSourceDirectory(projectRoot, requested) {
    const target = path.isAbsolute(requested) ? requested : path.resolve(projectRoot, requested)
    if (!fs.existsSync(target) || !fs.statSync(target).isDirectory()) {
        fail(`旧版会话目录不存在: ${target}`)
    }
    return target
}

function loadLegacyPlatform(directory, email, platform) {
    const sessionFile = path.join(directory, email, `session_${platform}.json`)
    const fingerprintFile = path.join(directory, email, `session_fingerprint_${platform}.json`)

    if (!fs.existsSync(sessionFile)) return null

    let parsed
    try {
        parsed = JSON.parse(fs.readFileSync(sessionFile, 'utf8'))
    } catch (error) {
        return { error: `session_${platform}.json 解析失败: ${error.message}` }
    }

    const cookies = Array.isArray(parsed) ? parsed : Array.isArray(parsed?.cookies) ? parsed.cookies : []
    if (cookies.length === 0) return { error: `session_${platform}.json 中没有 Cookie` }

    return { cookies, hasLegacyFingerprint: fs.existsSync(fingerprintFile) }
}

async function readEngineVersion() {
    const runningAsRoot = typeof process.getuid === 'function' && process.getuid() === 0
    const sandboxArgs = runningAsRoot ? ['--no-sandbox', '--disable-setuid-sandbox'] : []
    let browser
    try {
        browser = await chromium.launch({ headless: true, args: [...BROWSER_ARGS, ...sandboxArgs] })
        return browser.version()
    } catch (error) {
        throw new Error(
            `无法启动 Chromium 读取内核版本（${error.message}）。请先 npm run build 与 npm run install:browser；` +
                '若浏览器装在 node_modules 内，请使用 PLAYWRIGHT_BROWSERS_PATH=0 运行。'
        )
    } finally {
        await browser?.close().catch(() => undefined)
    }
}

function createCompatibleFingerprint(userAgentManager, isMobile, locale, operatingSystem) {
    const fingerprint = new FingerprintGenerator().getFingerprint({
        devices: isMobile ? ['mobile'] : ['desktop'],
        operatingSystems: isMobile ? ['android'] : [operatingSystem],
        browsers: [{ name: 'chrome' }],
        locales: locale.acceptedLocales
    })
    return userAgentManager.updateFingerprintUserAgent(fingerprint, isMobile)
}

async function main() {
    const args = parseArgs(process.argv.slice(2), { boolean: ['force', 'dry-run', 'help'] })
    const unknown = findUnknownOptions(args, ALLOWED_OPTIONS)
    if (unknown.length) fail(`未知选项: ${unknown.map(option => `--${option}`).join(', ')}`)
    if (args.help) {
        printHelp()
        return
    }

    const projectRoot = getProjectRoot(getDirname(import.meta.url))
    const { data: config } = loadConfig(projectRoot)
    const accounts = loadAccountsFromEnv(projectRoot)
    if (accounts.length === 0) fail('.env 中没有配置任何账号（ACCOUNT_<n>_EMAIL）')

    const platformOption = String(args.platform ?? 'both').toLowerCase()
    if (!['desktop', 'mobile', 'both'].includes(platformOption)) fail('--platform 只接受 desktop、mobile 或 both')
    const platforms = platformOption === 'both' ? PLATFORMS : [platformOption]

    const sourceDir = resolveSourceDirectory(projectRoot, String(args.from ?? DEFAULT_SOURCE))
    const legacyDirectories = new Map(
        fs
            .readdirSync(sourceDir, { withFileTypes: true })
            .filter(entry => entry.isDirectory())
            .map(entry => [entry.name.toLowerCase(), entry.name])
    )

    let selected = accounts
    if (typeof args.email === 'string') {
        const account = findAccountByEmail(accounts, args.email)
        if (!account) fail(`.env 中没有该账号: ${args.email}`)
        selected = [account]
    }

    const { createSessionState } = await import('../../dist/session/SessionState.js').catch(() => {
        throw new Error('找不到 dist/session/SessionState.js，请先运行 npm run build')
    })
    const { resolveAccountLocale } = await import('../../dist/util/Locale.js')
    const { UserAgentManager } = await import('../../dist/browser/UserAgent.js')
    const { createAppIdentity } = await import('../../dist/rewards/app/AppIdentity.js')
    const { fingerprintOperatingSystem } = await import('../../dist/browser/BrowserRuntime.js')

    const dryRun = args['dry-run'] === true
    const force = args.force === true
    const engineVersion = await readEngineVersion()
    log('INFO', `当前 Chromium 内核版本: ${engineVersion}`)
    log('INFO', `旧版会话目录: ${sourceDir}`)

    const { dbPath, exists } = getSessionDbPath(projectRoot, config.sessionPath)
    const db = openSessionDb(dbPath)
    ensureSessionSchema(db)

    if (!dryRun && exists) {
        db.exec('PRAGMA wal_checkpoint(FULL)')
        const backupPath = `${dbPath}.bak-${new Date().toISOString().replace(/[:.]/g, '-')}`
        fs.copyFileSync(dbPath, backupPath)
        log('INFO', `已备份会话库: ${backupPath}`)
    }

    const results = []
    try {
        for (const account of selected) {
            const legacyName = legacyDirectories.get(String(account.email).toLowerCase())
            if (!legacyName) {
                results.push({ email: account.email, platform: '-', detail: '旧版目录中没有该账号', status: 'SKIP' })
                continue
            }

            const resolvedCountry = loadResolvedRegionRow(db, account.email)
            const locale = resolveAccountLocale(account, resolvedCountry)
            if (account.geoLocale.toLowerCase() === 'auto' && !locale.locale.includes('-')) {
                log(
                    'WARN',
                    `${account.email}: GEO_LOCALE=auto 且 LANG_CODE=${locale.locale} 不含地区，` +
                        '首次运行缓存国家后语言可能变成例如 zh-CN，导致指纹不匹配并丢弃 Cookie；建议显式设置 GEO_LOCALE。'
                )
            }
            const userAgentManager = new UserAgentManager({ appIdentity: createAppIdentity(account.email) })
            userAgentManager.setEngineVersion(engineVersion)

            for (const platform of platforms) {
                const legacy = loadLegacyPlatform(sourceDir, legacyName, platform)
                const isMobile = platform === 'mobile'

                if (!legacy) {
                    results.push({
                        email: account.email,
                        platform,
                        detail: '没有旧版会话文件',
                        status: 'SKIP'
                    })
                    continue
                }
                if (legacy.error) {
                    results.push({ email: account.email, platform, detail: legacy.error, status: 'SKIP' })
                    continue
                }

                const state = createSessionState(legacy.cookies)
                if (state.cookies.length === 0) {
                    results.push({
                        email: account.email,
                        platform,
                        detail: `Microsoft/Bing Cookie 全部过期或为空（原始 ${legacy.cookies.length} 条）`,
                        status: 'SKIP'
                    })
                    continue
                }

                const existing = loadSessionRow(db, account.email, platform)
                if (existing?.storageState && !force) {
                    results.push({
                        email: account.email,
                        platform,
                        detail: '已有可用的新会话，未覆盖（需要时加 --force）',
                        status: 'KEPT'
                    })
                    continue
                }

                const fingerprint = await createCompatibleFingerprint(
                    userAgentManager,
                    isMobile,
                    locale,
                    fingerprintOperatingSystem()
                )
                if (!dryRun) {
                    saveSessionRow(db, account.email, platform, state, fingerprint, true)
                }

                results.push({
                    email: account.email,
                    platform,
                    detail: `Cookie ${state.cookies.length}/${legacy.cookies.length} | 语言 ${locale.locale} | 指纹 ${
                        fingerprint.fingerprint.navigator.userAgentData?.platform ?? 'n/a'
                    }`,
                    status: dryRun ? 'DRY-RUN' : existing?.storageState ? 'OVERWRITE' : 'WRITE'
                })
            }
        }
    } finally {
        closeSessionDb(db, { checkpoint: true })
    }

    const rows = results.map(item => ({
        account: item.email,
        platform: item.platform,
        status: item.status,
        detail: item.detail
    }))
    console.table(rows)

    const written = results.filter(item => item.status === 'WRITE' || item.status === 'OVERWRITE').length
    const kept = results.filter(item => item.status === 'KEPT').length
    const skipped = results.filter(item => item.status === 'SKIP').length
    log(
        'INFO',
        `完成: 写入 ${written} 条，保留 ${kept} 条，跳过 ${skipped} 条${dryRun ? '（dry-run，未改动数据库）' : ''}`
    )
    log('INFO', `会话库: ${dbPath}`)
    log('INFO', '运行时请保持各账号的 LANG_CODE/GEO_LOCALE 与本次一致，否则指纹不匹配会丢弃 Cookie。')
}

main().catch(error => {
    log('ERROR', error instanceof Error ? error.message : String(error))
    process.exitCode = 1
})
