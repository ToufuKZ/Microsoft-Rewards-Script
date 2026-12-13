import { logTranslations } from './LogTranslations'

const PLACEHOLDER = /\{\{(\d+)(?::(\w+))?\}\}/g

const STATUS_VALUES: Record<string, string> = {
    completed: '已完成',
    uncompleted: '未完成',
    confirmed: '已确认',
    unconfirmed: '未确认',
    failed: '失败',
    partial: '部分完成',
    cancelled: '已取消',
    skipped: '已跳过',
    interrupted: '已中断',
    unknown: '未知',
    unavailable: '不可用',
    enabled: '已启用',
    disabled: '已禁用'
}

const RUN_STATUS_VALUES: Record<string, string> = {
    'Completed all accounts': '所有账号已完成',
    'Run interrupted': '运行被中断'
}

const PLATFORM_VALUES: Record<string, string> = {
    Mobile: '移动端',
    Desktop: '桌面端'
}

const OUTCOME_VALUES: Record<string, string> = {
    Completed: '已完成',
    Stopped: '已停止',
    complete: '完成',
    stopped: '已停止'
}

interface CompiledRule {
    pattern: RegExp
    template: string
    weight: number
}

function escapeRegExp(text: string): string {
    return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

function compileRule(template: string, translation: string): CompiledRule {
    let body = ''
    let literalLength = 0
    let cursor = 0

    for (const match of template.matchAll(PLACEHOLDER)) {
        const index = match.index
        if (index === undefined) continue
        body += escapeRegExp(template.slice(cursor, index))
        literalLength += index - cursor
        body += '([\\s\\S]*?)'
        cursor = index + match[0].length
    }

    body += escapeRegExp(template.slice(cursor))
    literalLength += template.length - cursor
    return { pattern: new RegExp(`^${body}$`), template: translation, weight: literalLength }
}

// 固定文本越长的规则越具体，必须优先匹配；否则 “{{0}} completed today{{1}}” 这类通用模板
// 会抢先命中更具体的整句。
const rules = Object.entries(logTranslations)
    .map(([template, translation]) => compileRule(template, translation))
    .sort((left, right) => right.weight - left.weight)

function applyModifier(value: string, modifier: string | undefined): string {
    if (modifier === 'platform') return PLATFORM_VALUES[value] ?? value
    if (modifier === 'runStatus') return RUN_STATUS_VALUES[value] ?? value
    if (modifier === 'outcome') return OUTCOME_VALUES[value] ?? value
    return value
}

function fillTemplate(template: string, values: RegExpExecArray): string {
    return template.replace(PLACEHOLDER, (_match, index: string, modifier?: string) =>
        applyModifier(values[Number(index) + 1] ?? '', modifier)
    )
}

function translateStatusFields(message: string): string {
    return message.replace(/\bstatus=([a-z-]+)/g, (match, value: string) => {
        const translated = STATUS_VALUES[value]
        return translated ? `status=${translated}` : match
    })
}

export function logLanguage(): 'zh-CN' | 'en' {
    const configured = (process.env.LOG_LANGUAGE ?? '').trim().toLowerCase()
    return configured.startsWith('en') ? 'en' : 'zh-CN'
}

export function translateLogMessage(message: string): string {
    if (logLanguage() === 'en') return message

    for (const rule of rules) {
        const match = rule.pattern.exec(message)
        if (!match) continue
        return translateStatusFields(fillTemplate(rule.template, match))
    }

    return message
}
