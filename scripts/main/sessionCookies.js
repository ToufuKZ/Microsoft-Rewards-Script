import fs from 'node:fs'
import path from 'node:path'

import {
    closeSessionDb,
    exitWithUsage,
    findAccountByEmail,
    findUnknownOptions,
    getDirname,
    getProjectRoot,
    getSessionDbPath,
    loadAccountsFromEnv,
    loadConfig,
    loadSessionRow,
    log,
    openSessionDb,
    parseArgs,
    resolveEmailArgument
} from '../lib/commandUtils.js'

const FORMATS = ['json', 'netscape', 'header']

function printHelp() {
    console.log(`
导出某个账号已保存的 Cookie

用法:
  npm run session-cookies -- export <邮箱> [选项]

选项:
  --platform <desktop|mobile|both>  默认 desktop；both 只支持 json 格式
  --format <json|netscape|header>   默认 json
                                     json     -> Playwright storageState
                                     netscape -> cookies.txt（curl / wget / yt-dlp 可用）
                                     header   -> 可直接放进请求头的 "name=value; ..." 串
  --out <文件>                      写入文件（权限 600）；省略则输出到 stdout

示例:
  npm run session-cookies -- export user@outlook.com --platform desktop --out ~/desktop.json
  npm run session-cookies -- export user@outlook.com --format netscape --out cookies.txt
  npm run session-cookies -- export user@outlook.com --format header

说明:
  - Cookie 等同登录凭证，导出文件不要提交、不要发到聊天里；用完请删除。
  - json 格式可以直接被 Playwright/Patchright 的 storageState 使用。
  - both 会把桌面和移动两份会话按 { "desktop": …, "mobile": … } 输出。
`)
}

const fail = message => exitWithUsage(message, printHelp, log)

function toNetscape(cookies) {
    return cookies
        .map(cookie => {
            const domain = cookie.domain.startsWith('.') ? cookie.domain : `.${cookie.domain}`
            const includeSubdomains = cookie.domain.startsWith('.') ? 'TRUE' : 'FALSE'
            const secure = cookie.secure ? 'TRUE' : 'FALSE'
            const expires = Number.isFinite(cookie.expires) && cookie.expires > 0 ? Math.floor(cookie.expires) : 0
            return [domain, includeSubdomains, cookie.path || '/', secure, expires, cookie.name, cookie.value].join(
                '\t'
            )
        })
        .join('\n')
}

function toHeader(cookies) {
    return cookies.map(cookie => `${cookie.name}=${cookie.value}`).join('; ')
}

function formatOutput(state, format) {
    const cookies = Array.isArray(state?.cookies) ? state.cookies : []
    if (format === 'netscape') return cookies.length ? `${toNetscape(cookies)}\n` : ''
    if (format === 'header') return cookies.length ? `${toHeader(cookies)}\n` : ''
    return JSON.stringify({ cookies, origins: [] }, null, 2) + '\n'
}

function writeOutput(target, body) {
    if (!target) {
        process.stdout.write(body)
        return
    }
    const file = path.resolve(process.cwd(), target)
    fs.mkdirSync(path.dirname(file), { recursive: true })
    fs.writeFileSync(file, body, { mode: 0o600 })
    try {
        fs.chmodSync(file, 0o600)
    } catch {
        // 某些文件系统不支持 chmod，忽略
    }
    log('INFO', `已写入 ${file}（权限 600）`)
}

function main() {
    const args = parseArgs(process.argv.slice(2), { boolean: ['help', 'h'] })
    if (args.help || args.h) {
        printHelp()
        return
    }
    const unknown = findUnknownOptions(args, ['platform', 'format', 'out', 'email', 'help', 'h'])
    if (unknown.length) fail(`未知选项: ${unknown.map(option => `--${option}`).join(', ')}`)

    const command = args._[0]
    if (command !== 'export') fail('目前只支持 export 子命令')
    if (args._.length > 2) fail(`多余的参数: ${args._.slice(2).join(' ')}`)

    const platform = String(args.platform ?? 'desktop').toLowerCase()
    if (!['desktop', 'mobile', 'both'].includes(platform)) fail('--platform 只接受 desktop、mobile 或 both')

    const format = String(args.format ?? 'json').toLowerCase()
    if (!FORMATS.includes(format)) fail(`--format 只接受 ${FORMATS.join('、')}`)
    if (platform === 'both' && format !== 'json') fail('--platform both 只支持 --format json')

    const projectRoot = getProjectRoot(getDirname(import.meta.url))
    const { data: config } = loadConfig(projectRoot)
    const accounts = loadAccountsFromEnv(projectRoot)
    const positional = args.email === undefined && args._[1] ? [args._[1]] : []
    const email = resolveEmailArgument({ _: positional, email: args.email })
    const account = findAccountByEmail(accounts, email)
    if (!account) fail(`.env 中没有该账号: ${email}`)

    const { dbPath } = getSessionDbPath(projectRoot, config.sessionPath)
    const db = openSessionDb(dbPath, { readonly: true })
    try {
        const platforms = platform === 'both' ? ['desktop', 'mobile'] : [platform]
        const states = {}
        const missing = []
        for (const name of platforms) {
            const row = loadSessionRow(db, account.email, name)
            if (!row?.storageState) {
                missing.push(name)
                continue
            }
            states[name] = row.storageState
            log(
                'INFO',
                `${name}: Cookie ${row.storageState.cookies.length} 条 | 指纹 ${row.fingerprint ? '已保存' : '缺失'} | 更新于 ${new Date(
                    row.updatedAt
                ).toISOString()}`
            )
        }

        if (Object.keys(states).length === 0) {
            fail(`没有可导出的会话：${account.email}（${missing.join(', ')}）`)
        }
        if (missing.length) log('WARN', `以下平台没有已保存的会话，已跳过: ${missing.join(', ')}`)

        const body =
            platform === 'both' ? JSON.stringify(states, null, 2) + '\n' : formatOutput(states[platform], format)
        writeOutput(typeof args.out === 'string' ? args.out : null, body)
    } finally {
        closeSessionDb(db)
    }
}

try {
    main()
} catch (error) {
    log('ERROR', error instanceof Error ? error.message : String(error))
    process.exitCode = 1
}
