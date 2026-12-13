import type { ActivityResult } from '../rewards/types/ActivityResult'

export { sanitizeLogMessage, sanitizeLogData } from '../../scripts/lib/logging.cjs'

const ACTIVITY_LABELS: Record<string, string> = {
    doClaimBonusPoints: '奖励积分领取',
    doEnsureStreakProtection: '连续天数保护',
    doClaimReward: '打卡卡片奖励领取',
    doActivateSearchPerk: '搜索加成',
    'search-on-bing': '在 Bing 上探索',
    'app-data': '应用数据',
    'app-reward': '应用奖励',
    'read-to-earn': '阅读赚取积分',
    'daily-check-in': '每日签到',
    'url-reward': '网站奖励',
    'punchcard-data': '打卡卡片数据',
    'browser-search-api-report': '实验性 API 搜索',
    'visual-search': '视觉搜索',
    'edge-browsing': 'Edge 浏览'
}

const ACTIVITY_REASONS: Record<string, string> = {
    'earn-page-unavailable': '无法读取实时的 Rewards 积分页',
    'no-protection-days': '连续天数保护天数已用完',
    'protection-not-confirmed': '最新的 Rewards 数据未确认保护已开启',
    'cookie-consent-blocked': '无法关闭 Cookie 同意横幅，页面控件仍被遮挡',
    'offer-not-present': '账号最新数据中没有该任务，服务未给出不可用原因',
    'offer-unavailable': '该活动对此账号不可用',
    'perk-unavailable': '此账号没有可用的搜索加成',
    'offer-locked': '任务已锁定或需要前置条件',
    'offer-disabled': '任务已被服务禁用',
    'offer-not-yet-available': '任务尚未开放',
    'activation-data-unavailable': '无法读取当前的激活数据',
    'activation-metadata-missing': '任务存在，但缺少激活所需的元数据',
    'activation-control-missing': '未找到渲染控件，无法开始激活任务',
    'activation-page-unavailable': '浏览器页面不可用，无法激活',
    'activation-not-confirmed': '已尝试激活，但无法确认结果',
    'search-query-unavailable': '该活动没有合适的搜索查询',
    'activation-state-unavailable': '已尝试激活，但无法读取更新后的状态',
    'activation-request-rejected': '服务拒绝了激活请求',
    'activation-request-error': '激活请求未产生可校验的结果',
    'activation-confirmed': '激活已确认',
    'offer-not-actionable': '任务存在，但无法建立可执行状态',
    'offer-hash-unavailable': '任务存在，但缺少上报所需的哈希',
    'activation-acknowledged': '服务已确认激活',
    'already-active': '已激活',
    'already-complete': '已完成',
    'mobile-not-applicable': '该活动仅适用于桌面端'
}

export function activityLabel(activity: string): string {
    const label = ACTIVITY_LABELS[activity] ?? activity.replace(/[-_]/g, ' ')
    return label.charAt(0).toUpperCase() + label.slice(1)
}

export function activityReason(result: Pick<ActivityResult, 'message' | 'reason'>): string {
    return result.message || ACTIVITY_REASONS[result.reason] || result.reason.replace(/[-_]/g, ' ')
}

export function formatActivityResult(activity: string, result: ActivityResult): string {
    const label = activityLabel(activity) + (result.title ? `: ${JSON.stringify(result.title)}` : '')
    if (activity === 'doEnsureStreakProtection')
        return result.status === 'confirmed'
            ? `${label} | ${result.reason === 'already-enabled' ? '已启用' : '已启用'}`
            : `${label} | 无法启用或验证 | ${activityReason(result)}`
    const outcome =
        result.status === 'confirmed'
            ? result.reason === 'search-report-sent'
                ? '请求已发送'
                : /progressed/.test(result.reason)
                  ? '进度已确认'
                  : '已完成'
            : result.status === 'unconfirmed'
              ? '完成未确认'
              : result.status === 'skipped'
                ? [
                      'offer-not-present',
                      'offer-unavailable',
                      'perk-unavailable',
                      'offer-locked',
                      'offer-disabled',
                      'offer-not-yet-available'
                  ].includes(result.reason)
                    ? '不可用（已跳过）'
                    : ['already-complete', 'offer-already-complete', 'already-active'].includes(result.reason)
                      ? '已完成（已跳过）'
                      : '不适用（已跳过）'
                : '失败'
    const genericReason = ['offer-not-confirmed', 'offer-not-complete', 'quota-incomplete'].includes(result.reason)
    const reason =
        result.status === 'confirmed' || (genericReason && !result.message) ? '' : ` | ${activityReason(result)}`
    return `${label} | ${outcome} | 获得积分：${result.pointsKnown === false ? '未校验' : result.pointsGained}${reason}`
}
