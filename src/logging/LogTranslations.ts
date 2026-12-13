// 日志消息中文对照表（英文原文 → 中文译文）。
// 占位符 {{0}}、{{1}} … 按顺序对应英文模板里的插值，键必须与源码中的日志文本逐字一致才会命中。
// {{0:platform}}、{{0:runStatus}} 表示该插值按枚举翻译，规则见 LogTranslation.ts。
// 未收录的消息（例如 debug 级别）保持英文原文。

export const logTranslations: Readonly<Record<string, string>> = {
    'TLS certificate verification is disabled by proxy.ignoreCertificateErrors':
        'TLS 证书校验已因 proxy.ignoreCertificateErrors 关闭',
    'Browser launch failed: {{0}}': '浏览器启动失败：{{0}}',
    'Starting a fresh sign-in without saved cookies': '在没有已保存 Cookie 的情况下开始全新登录',
    'Discarding saved cookies because the paired fingerprint is unavailable or incompatible | shouldUseFingerprint={{0}} | savedFingerprintPresent={{1}} | profileMatch={{2}} | localeMatch={{3}}':
        '丢弃已保存的 Cookie，因为配对的浏览器指纹缺失或不兼容 | shouldUseFingerprint={{0}} | savedFingerprintPresent={{1}} | profileMatch={{2}} | localeMatch={{3}}',
    'No saved browser session found; login may be required': '未找到已保存的浏览器会话，可能需要登录',
    'Browser tab crashed | url={{0}}': '浏览器标签页崩溃 | url={{0}}',
    'Failed to get app access token: {{0}}': '获取应用访问令牌失败：{{0}}',
    '{{0}} browser started | {{1}}': '{{0:platform}}浏览器已启动 | {{1}}',
    'Failed to save session: {{0}}': '保存会话失败：{{0}}',
    'Shutdown encountered an error, but process exiting.': '关闭过程中发生错误，但进程仍将退出。',
    'Handler error: {{0}}': '处理器错误：{{0}}',
    'Rewards welcome dialog remained visible after two dismissal attempts': '两次关闭尝试后，Rewards 欢迎弹窗仍然可见',
    'Cookie consent banner remained visible after two dismissal attempts; page controls may be covered':
        '两次关闭尝试后，Cookie 同意横幅仍然可见，页面控件可能被遮挡',
    'Could not dismiss cookie consent | error={{0}}': '无法关闭 Cookie 同意横幅 | error={{0}}',
    'Bad page detected, reloading!': '检测到异常页面，正在重新加载！',
    'Reload check failed: {{0}}': '重新加载检查失败：{{0}}',
    'Starting login process': '开始登录流程',
    'Stuck in state "{{0}}" for 4 loops, refreshing page': '在状态 “{{0}}” 停留 4 次循环，正在刷新页面',
    'Successfully logged in': '登录成功',
    'Fatal error: {{0}}': '致命错误：{{0}}',
    'Account error: {{0}}': '账号错误：{{0}}',
    'Password input detected but no password is configured; looking for passwordless sign-in methods':
        '检测到密码输入页，但未配置密码；正在查找免密码登录方式',
    'No configured password and no way to return to sign-in methods': '未配置密码，也无法返回登录方式选择',
    'Could not open alternative sign-in methods': '无法打开其他登录方式',
    'Could not continue with primary sign-in method': '无法继续使用主要登录方式',
    'Could not select password sign-in method': '无法选择密码登录方式',
    'Selecting Microsoft Authenticator sign-in': '正在选择 Microsoft Authenticator 登录',
    'Could not select Microsoft Authenticator': '无法选择 Microsoft Authenticator',
    'Sending Microsoft Authenticator request': '正在发送 Microsoft Authenticator 请求',
    'Could not send Microsoft Authenticator request': '无法发送 Microsoft Authenticator 请求',
    'No supported non-interactive sign-in method is available; email-code fallback requires interactive stdin':
        '没有受支持的非交互式登录方式；邮箱验证码回退需要交互式 stdin',
    'Selecting email-code sign-in': '正在选择邮箱验证码登录',
    'Could not select email-code sign-in method': '无法选择邮箱验证码登录方式',
    'No supported sign-in method available{{0}}': '没有可用的受支持登录方式{{0}}',
    'Email verification requires a configured password or interactive stdin': '邮箱验证需要已配置密码或交互式 stdin',
    'Falling back to interactive email verification': '回退到交互式邮箱验证',
    'No usable email verification alternative found': '未找到可用的邮箱验证替代方式',
    'chromewebdata error detected, attempting recovery': '检测到 chromewebdata 错误，正在尝试恢复',
    'Recovery navigation failed; trying login.live.com | {{0}}': '恢复导航失败；正在尝试 login.live.com | {{0}}',
    'TOTP 2FA authentication required': '需要 TOTP 两步验证',
    'Could not accept KMSI prompt': '无法确认 KMSI 提示',
    'Could not skip Passkey prompt': '无法跳过 Passkey 提示',
    'No usable alternative action found on OTP page': 'OTP 页面上没有可用的替代操作',
    'Unknown state at {{0}}{{1}}, waiting': '{{0}}{{1}} 处于未知状态，正在等待',
    'Could not verify Rewards RewardsDashboard, assuming login valid':
        '无法验证 Rewards RewardsDashboard，假定登录有效',
    'Could not verify Bing session': '无法验证 Bing 会话',
    'Verification error: {{0}}': '验证错误：{{0}}',
    'No action ids resolved - server-action calls (report/streak protection) will be skipped this run':
        '未解析到任何 action id —— 本次运行将跳过 server-action 调用（上报/连续天数保护）',
    'Page snapshot empty - neither /earn nor /dashboard rendered a usable RSC payload':
        '页面快照为空 —— /earn 和 /dashboard 都没有渲染出可用的 RSC 负载',
    'Failed to acquire rewards context: {{0}}': '获取 Rewards 上下文失败：{{0}}',
    'Failed to fill code input: {{0}}': '填写验证码输入框失败：{{0}}',
    'Failed to fill email input: {{0}}': '填写邮箱输入框失败：{{0}}',
    'Page message: "{{0}}"': '页面消息：{{0}}',
    'Unable to retrieve email code destination': '无法获取邮箱验证码的接收地址',
    'Email verification challenge detected, awaiting email address': '检测到邮箱验证挑战，正在等待输入邮箱地址',
    'Invalid or missing email (attempt {{0}}/{{1}}) | input length={{2}}':
        '邮箱无效或缺失（第 {{0}}/{{1}} 次尝试） | input length={{2}}',
    'Unable to fill email input (attempt {{0}}/{{1}})': '无法填写邮箱输入框（第 {{0}}/{{1}} 次尝试）',
    'Email rejected: {{0}} (attempt {{1}}/{{2}})': '邮箱被拒绝：{{0}}（第 {{1}}/{{2}} 次尝试）',
    'Email accepted, verification code sent': '邮箱已接受，验证码已发送',
    'Invalid or missing code (attempt {{0}}/{{1}}) | input length={{2}}':
        '验证码无效或缺失（第 {{0}}/{{1}} 次尝试） | input length={{2}}',
    'Unable to fill code input (attempt {{0}}/{{1}})': '无法填写验证码输入框（第 {{0}}/{{1}} 次尝试）',
    'Incorrect code: {{0}} (attempt {{1}}/{{2}})': '验证码错误：{{0}}（第 {{1}}/{{2}} 次尝试）',
    'Error occurred: {{0}}': '发生错误：{{0}}',
    'Could not resolve the OAuth code - token-based activities will be skipped this run':
        '无法解析 OAuth 授权码 —— 本次运行将跳过基于令牌的活动',
    'Token exchange failed | error={{0}} | description={{1}}': '令牌交换失败 | error={{0}} | description={{1}}',
    'App access error: {{0}}': '应用访问错误：{{0}}',
    'Could not retrieve displayed number': '无法读取显示的编号',
    'Waiting for approval... (timeout after {{0}} seconds)': '正在等待批准……（超时时间 {{0}} 秒）',
    'Approval timeout after {{0}} seconds!': '批准超时，已等待 {{0}} 秒！',
    'Please approve login and select number: {{0}}': '请在验证器中批准登录并选择编号：{{0}}',
    'Please approve login on your authenticator app': '请在验证器应用中批准登录',
    'Approval request expired; sending retry {{0}}/{{1}}': '批准请求已过期；正在重试 {{0}}/{{1}}',
    'No recovery email provided, will prompt user for input': '未提供恢复邮箱，将提示用户输入',
    'Starting attempt {{0}}/{{1}}': '开始第 {{0}}/{{1}} 次尝试',
    'Prompting user for email input (timeout: {{0}}s)': '等待输入邮箱（超时 {{0}} 秒）',
    'No or invalid email input received (attempt {{0}}/{{1}})': '未收到邮箱输入或输入无效（第 {{0}}/{{1}} 次尝试）',
    'Invalid email format received (attempt {{0}}/{{1}}) | length={{2}}':
        '收到的邮箱格式无效（第 {{0}}/{{1}} 次尝试） | length={{2}}',
    'Failed to fill email input field (attempt {{0}}/{{1}})': '填写邮箱输入框失败（第 {{0}}/{{1}} 次尝试）',
    'Error from page: "{{0}}" (attempt {{1}}/{{2}})': '页面返回错误：{{0}}（第 {{1}}/{{2}} 次尝试）',
    'No TOTP input field found': '未找到 TOTP 输入框',
    'Failed to fill TOTP input: {{0}}': '填写 TOTP 输入框失败：{{0}}',
    'Unable to fill TOTP input field': '无法填写 TOTP 输入框',
    'TOTP failed: {{0}}': 'TOTP 验证失败：{{0}}',
    'No TOTP secret provided, awaiting manual input': '未提供 TOTP 密钥，等待手动输入',
    'Unable to fill TOTP input (attempt {{0}}/{{1}})': '无法填写 TOTP 输入框（第 {{0}}/{{1}} 次尝试）',
    'Microsoft profile returned an invalid country; retaining {{0}}': 'Microsoft 资料返回了无效的国家/地区，保留 {{0}}',
    'Browser mode enabled - starting desktop-first, trying Daily Set and More Rewards in the flyout before /earn fallbacks, and using rendered controls for web activities.':
        '已启用浏览器模式：先处理桌面端，优先尝试浮出面板中的每日集和更多促销，再回退到 /earn，网页活动使用渲染控件完成。',
    "browserSearchApiReport enabled: checks today's Bing Search Streak after the desktop search phase and sends one API search only when completion is not confirmed, including when desktop searches are skipped.":
        '已启用 browserSearchApiReport：桌面搜索阶段结束后检查今日 Bing 搜索连续天数，仅在未确认完成时发送一次 API 搜索，桌面搜索被跳过时也会执行。',
    'API mode uses browsers only for sign-in and cookie capture; all activities, searches and Visual Search continue over HTTP.':
        'API 模式下浏览器仅用于登录和抓取 Cookie；所有活动、搜索和视觉搜索仍通过 HTTP 完成。',
    '{{0}}; closing sessions and flushing output': '{{0}}；正在关闭会话并刷新输出',
    'Starting Microsoft Rewards Script | v{{0}} | Accounts: {{1}} | Clusters: {{2}}':
        'Microsoft Rewards 脚本启动 | v{{0}} | 账号数：{{1}} | 集群数：{{2}}',
    'Worker task crash: {{0}}': '工作线程任务崩溃：{{0}}',
    'Starting account: {{0}} | geoLocale: {{1}} | locale: {{2}}{{3}}':
        '开始处理账号：{{0}} | geoLocale={{1}} | locale={{2}}{{3}}',
    'Account flow failed for {{0}}: {{1}}': '账号 {{0}} 的流程失败：{{1}}',
    'Waiting {{0}} seconds before starting the next account{{1}} | waitMs={{2}}':
        '等待 {{0}} 秒后开始下一个账号{{1}} | waitMs={{2}}',
    'Read to Earn points earned | read={{0}} | pointsGained={{1}} | currentBalance={{2}}':
        '阅读赚取积分已入账 | read={{0}} | pointsGained={{1}} | currentBalance={{2}}',
    'Read to Earn credit not confirmed yet; checking again | read={{0}} | check={{1}}/{{2}} | nextCheck={{3}}/{{4}}':
        '阅读赚取积分尚未确认，稍后再检查 | read={{0}} | check={{1}}/{{2}} | nextCheck={{3}}/{{4}}',
    '{{0}} | accountsProcessed={{1}} | pointsGained={{2}} | previousBalance={{3}} | currentBalance={{4}} | runtimeMinutes={{5}} | status={{6}}':
        '{{0:runStatus}} | accountsProcessed={{1}} | pointsGained={{2}} | previousBalance={{3}} | currentBalance={{4}} | runtimeMinutes={{5}} | status={{6}}',
    'Finished account: {{0}} | pointsGained={{1}} | previousBalance={{2}} | currentBalance={{3}} | durationSeconds={{4}} | status={{5}}{{6}} | activities: {{7}} completed, {{8}} incomplete, {{9}} unavailable, {{10}} not applicable':
        '账号处理完毕：{{0}} | pointsGained={{1}} | previousBalance={{2}} | currentBalance={{3}} | durationSeconds={{4}} | status={{5}}{{6}} | 活动：已完成 {{7}}，未完成 {{8}}，不可用 {{9}}，不适用 {{10}}',
    '{{0}} completed today{{1}}': '{{0}}今日已完成{{1}}',
    '{{0}} sign-in browser closed; continuing with its saved cookies over HTTP':
        '{{0}} 登录浏览器已关闭；继续使用其保存的 Cookie 通过 HTTP 执行',
    'Earnable today | Mobile: {{0}} | Browser: {{1}} | App: {{2}} | {{3}} | locale: {{4}}':
        '今日可获取 | 移动端：{{0}} | 浏览器：{{1}} | 应用：{{2}} | {{3}} | locale={{4}}',
    'Skipping {{0}}: "reportActivity" not discovered in bundle': '跳过 {{0}}：bundle 中未发现 “reportActivity”',
    'Skipping {{0}}: no live hash for the activation offer': '跳过 {{0}}：激活任务没有可用的实时哈希',
    'Activation failed | offerId={{0}} | message={{1}}': '激活失败 | offerId={{0}} | message={{1}}',
    '{{0}}x search perk present in dashboard but missing from the page snapshot - cannot activate | offerId={{1}}':
        '{{0}} 倍搜索加成出现在仪表板中但页面快照里没有 —— 无法激活 | offerId={{1}}',
    'Skipping: "reportActivity" action id not discovered in bundle': '跳过：bundle 中未发现 “reportActivity” action id',
    'Activated {{0}}x search perk | offerId={{1}} | daily search cap is now boosted':
        '已激活 {{0}} 倍搜索加成 | offerId={{1}} | 每日搜索上限已提升',
    'Activation not acknowledged | offerId={{0}} | status={{1}}': '激活未获确认 | offerId={{0}} | status={{1}}',
    'Error activating search perk | offerId={{0}} | message={{1}}': '激活搜索加成出错 | offerId={{0}} | message={{1}}',
    'Mobile punchcards failed | {{0}}': '移动端打卡卡片失败 | {{0}}',
    'Desktop punchcard data unavailable | {{0}}': '桌面端打卡卡片数据不可用 | {{0}}',
    'Desktop punchcards failed | {{0}}': '桌面端打卡卡片失败 | {{0}}',
    'Found {{0}} incomplete quest(s) | apiMatched={{1}}': '发现 {{0}} 个未完成任务链 | apiMatched={{1}}',
    'Error solving quest "{{0}}" | message={{1}}': '处理任务链 “{{0}}” 时出错 | message={{1}}',
    'Finished processing quests': '任务链处理完毕',
    '/earn unavailable - cannot list quests': '/earn 不可用 —— 无法列出任务链',
    'Failed fetching quest list | {{0}}': '获取任务链列表失败 | {{0}}',
    'Solving "{{0}}" | children={{1}} | reportable={{2}}': '正在处理 “{{0}}” | children={{1}} | reportable={{2}}',
    'Reward for "{{0}}" is ready for manual redemption | offerId={{1}}': '“{{0}}” 的奖励已可手动兑换 | offerId={{1}}',
    'Quest "{{0}}" processed | reported={{1}}{{2}} | currentBalance={{3}}{{4}}':
        '任务链 “{{0}}” 已处理 | reported={{1}}{{2}} | currentBalance={{3}}{{4}}',
    'Quest page unavailable for "{{0}}"': '“{{0}}” 的任务链页面不可用',
    'Failed fetching quest page for "{{0}}" | {{1}}': '获取 “{{0}}” 的任务链页面失败 | {{1}}',
    'Starting Read to Earn | transport=api | offerId={{0}} | progress={{1}}/{{2}} | currentBalance={{3}}':
        '开始阅读赚取积分 | transport=api | offerId={{0}} | progress={{1}}/{{2}} | currentBalance={{3}}',
    'Read report request failed; checking whether Microsoft still credited it | report={{0}}':
        '阅读上报请求失败；正在确认 Microsoft 是否仍然计入 | report={{0}}',
    'Waiting before next read report | activity=read-to-earn | report={{0}} | waitMs={{1}}':
        '等待下一次阅读上报 | activity=read-to-earn | report={{0}} | waitMs={{1}}',
    'Skipping {{0}}: "reportActivity" was not discovered': '跳过 {{0}}：未发现 “reportActivity”',
    'API offer failed | offerId={{0}} | {{1}}': 'API 任务失败 | offerId={{0}} | {{1}}',
    'API offer was not confirmed | {{0}}': 'API 任务未获确认 | {{0}}',
    'Skipping {{0}}: no live hash on quest child': '跳过 {{0}}：任务链子项没有可用的实时哈希',
    'Flyout has no reportable card | offerId={{0}} | card={{1}} | hash={{2}} | userId={{3}}':
        '浮出面板中没有可上报的卡片 | offerId={{0}} | card={{1}} | hash={{2}} | userId={{3}}',
    'Starting Bing searches | currentBalance={{0}}': '开始 Bing 搜索 | currentBalance={{0}}',
    'Search points remaining | edge={{0}} | desktop={{1}} | mobile={{2}}':
        '搜索积分剩余 | edge={{0}} | desktop={{1}} | mobile={{2}}',
    'No main search topics available, skipping': '没有可用的主要搜索主题，跳过',
    'Query queue exhausted, stopping': '查询队列已耗尽，停止搜索',
    'Searching | search={{0}} | {{1}} | remaining={{2}}': '正在搜索 | search={{0}} | {{1}} | remaining={{2}}',
    'No IG for query="{{0}}" - skipping': '查询 “{{0}}” 未返回 IG —— 跳过',
    '{{0}}pointsGained={{1}} | currentBalance={{2}} | query="{{3}}" | searchesMeasured={{4}} | searchCounterIncrease={{5}} | remaining={{6}} | searchPts={{7}}':
        '{{0}}pointsGained={{1}} | currentBalance={{2}} | query=“{{3}}” | searchesMeasured={{4}} | searchCounterIncrease={{5}} | remaining={{6}} | searchPts={{7}}',
    'No confirmed progress for {{0}} searches in a row, stopping': '连续 {{0}} 次搜索都没有确认到进度，停止',
    'Error in doSearch | {{0}}': 'doSearch 出错 | {{0}}',
    'Searching | search={{0}} | {{1}} | {{2}}': '正在搜索 | search={{0}} | {{1}} | {{2}}',
    'pointsGained={{0}} | currentBalance={{1}} | query="{{2}}" | {{3}}':
        'pointsGained={{0}} | currentBalance={{1}} | query=“{{2}}” | {{3}}',
    'pointsGained={{0}} | no confirmed progress {{1}}/{{2}} | query="{{3}}" | {{4}}':
        'pointsGained={{0}} | 连续 {{1}}/{{2}} 次未确认到进度 | query=“{{3}}” | {{4}}',
    'Bonus session error | {{0}}': '加成搜索会话错误 | {{0}}',
    'Starting SearchOnBing | offerId={{0}} | title="{{1}}" | currentBalance={{2}}':
        '开始 SearchOnBing | offerId={{0}} | title=“{{1}}” | currentBalance={{2}}',
    "Search activity couldn't be activated, aborting | offerId={{0}}": '搜索活动无法激活，中止 | offerId={{0}}',
    'Error in doSearchOnBing | offerId={{0}} | message={{1}}': 'doSearchOnBing 出错 | offerId={{0}} | message={{1}}',
    'No IG returned for query="{{0}}" - skipping this query': '查询 “{{0}}” 未返回 IG —— 跳过本次查询',
    'No IG for "{{0}}" - SERP not served as expected': '“{{0}}” 未返回 IG —— 搜索结果页未按预期返回',
    'Activation offer present but missing a hash | offerId={{0}}': '存在激活任务但缺少哈希 | offerId={{0}}',
    'Activation offer is not actionable | offerId={{0}}': '激活任务不可执行 | offerId={{0}}',
    'Skipping activation: "reportActivity" action id not discovered in bundle':
        '跳过激活：bundle 中未发现 “reportActivity” action id',
    'Skipping activation: no valid activity type found | offerId={{0}}':
        '跳过激活：未找到有效的活动类型 | offerId={{0}}',
    'Activation error | offerId={{0}} | {{1}}': '激活出错 | offerId={{0}} | {{1}}',
    'kblob returned no redirectUrl | status={{0}} | transport=node-http':
        'kblob 未返回 redirectUrl | status={{0}} | transport=node-http',
    'kblob returned an invalid Bing Visual Search URL | status={{0}} | origin={{1}} | path={{2}} | hasBcid={{3}}':
        'kblob 返回了无效的 Bing 视觉搜索 URL | status={{0}} | origin={{1}} | path={{2}} | hasBcid={{3}}',
    'Failed to acquire visual search | {{0}}': '获取视觉搜索失败 | {{0}}',
    'App data unavailable; skipping app activities | {{0}}': '应用数据不可用；跳过应用活动 | {{0}}',
    'App points unavailable': '应用积分不可用',
    'App points available: {{0}}': '应用积分可用：{{0}}',
    'Started solving "App Promotions" items | remaining={{0}}': '开始处理 “App Promotions” 项目 | remaining={{0}}',
    'Bing App Streak is already completed today; skipping Daily Check-In': 'Bing 应用连续天数今日已完成，跳过每日签到',
    'Daily Check-In absent from iOS baseline; point baseline is unknown | offerId={{0}}':
        '每日签到在 iOS 基线中缺失，积分基线未知 | offerId={{0}}',
    'Daily Check-In iOS baseline unavailable; point baseline is unknown | message={{0}}':
        '每日签到 iOS 基线不可用，积分基线未知 | message={{0}}',
    'Submission uncertain; verifying without resubmitting | {{0}}': '提交结果不确定；正在校验而不重新提交 | {{0}}',
    'Daily Check-In balance refresh unavailable | attempt={{0}}/3 | message={{1}}':
        '每日签到余额刷新不可用 | attempt={{0}}/3 | message={{1}}',
    'Daily Check-In offer verification unavailable | message={{0}}': '每日签到任务校验不可用 | message={{0}}',
    'SAIOS promotion list unavailable | {{0}}': 'SAIOS 促销列表不可用 | {{0}}',
    'Started solving "Other Promotions" items | remaining={{0}}': '开始处理 “Other Promotions” 项目 | remaining={{0}}',
    'All "Other Promotions" items processed | confirmed={{0}} | failed={{1}} | pointsGained={{2}} | currentBalance={{3}}':
        '“Other Promotions” 全部处理完毕 | confirmed={{0}} | failed={{1}} | pointsGained={{2}} | currentBalance={{3}}',
    'Page read failed | route={{0}} | {{1}}': '页面读取失败 | route={{0}} | {{1}}',
    'Starting flyout task pass': '开始处理浮出面板任务',
    'Flyout pass failed; checking /earn for remaining tasks | {{0}}':
        '浮出面板任务处理失败；正在检查 /earn 中剩余的任务 | {{0}}',
    'Starting /earn task pass for remaining tasks': '开始处理 /earn 中剩余的任务',
    '/earn pass failed; remaining earn tasks could not finish | {{0}}': '/earn 处理失败；剩余积分任务无法完成 | {{0}}',
    'Mobile opened for: {{0}}': '已为以下项目打开移动端：{{0}}',
    'Browser page unavailable': '浏览器页面不可用',
    'Found {{0}} incomplete quest(s)': '发现 {{0}} 个未完成任务链',
    'Quest failed | offerId={{0}} | {{1}}': '任务链失败 | offerId={{0}} | {{1}}',
    'Browser punchcards failed | {{0}}': '浏览器打卡卡片失败 | {{0}}',
    'Quest card disappeared before it could be opened | offerId={{0}}': '任务链卡片在打开前消失 | offerId={{0}}',
    'Quest complete | offerId={{0}} | progress={{1}}': '任务链完成 | offerId={{0}} | progress={{1}}',
    'No further available steps | offerId={{0}} | progress={{1}} | lockedOrDisabled={{2}} | remaining steps will be checked on the next run':
        '没有更多可用步骤 | offerId={{0}} | progress={{1}} | lockedOrDisabled={{2}} | 剩余步骤将在下次运行时检查',
    'Reward is ready for manual redemption | quest={{0}} | step="{{1}}"':
        '奖励已可手动兑换 | quest={{0}} | step=“{{1}}”',
    'Step click failed; refreshing its state | step="{{0}}" | {{1}}':
        '步骤点击失败；正在刷新其状态 | step=“{{0}}” | {{1}}',
    'Stopped at the step limit | offerId={{0}}': '已到达步骤上限，停止 | offerId={{0}}',
    'No unused MSN feed article card was available; falling back to the app API':
        '没有可用的未读 MSN 资讯卡片；改用应用 API',
    'Reading MSN feed article in browser | transport=browser | read={{0}} | progress={{1}} | title={{2}}':
        '正在浏览器中阅读 MSN 资讯 | transport=browser | read={{0}} | progress={{1}} | title={{2}}',
    'MSN feed article could not be read; trying the app API instead': 'MSN 资讯无法阅读；改用应用 API',
    'MSN browser read credit is not confirmed; {{0}} | read={{1}} | attempts={{2}}/{{3}} | reason={{4}}':
        'MSN 浏览器阅读积分未确认；{{0}} | read={{1}} | attempts={{2}}/{{3}} | reason={{4}}',
    'Browser read was verified but the offer could not be refreshed; using API fallback to reconcile state':
        '浏览器阅读已校验，但任务无法刷新；使用 API 回退以同步状态',
    'Browser Read to Earn unavailable; trying the app API instead': '浏览器阅读赚取积分不可用；改用应用 API',
    'Using Read to Earn API fallback | browserReads={{0}}{{1}}': '使用阅读赚取积分 API 回退 | browserReads={{0}}{{1}}',
    'Reading article | activity=read-to-earn | waitMs={{0}} | scrollSteps={{1}}':
        '正在阅读文章 | activity=read-to-earn | waitMs={{0}} | scrollSteps={{1}}',
    'Page load failed | attempt={{0}}/{{1}} | retryInMs={{2}} | reloading={{3}} | {{4}}':
        '页面加载失败 | attempt={{0}}/{{1}} | retryInMs={{2}} | reloading={{3}} | {{4}}',
    'Search multiplier data has no rendered promotion metadata | offerId={{0}}':
        '搜索加成数据缺少渲染的促销元数据 | offerId={{0}}',
    'Skipping {{0}}: browser page unavailable': '跳过 {{0}}：浏览器页面不可用',
    'Using rendered {{0}} fallback | offerId={{1}} | source={{2}}':
        '使用渲染的 {{0}} 回退 | offerId={{1}} | source={{2}}',
    'Rendered card not found | offerId={{0}} | source={{1}} | page={{2}}':
        '未找到渲染卡片 | offerId={{0}} | source={{1}} | page={{2}}',
    'Search attempt {{0}}/{{1}} failed{{2}} | query={{3}} | {{4}}':
        '第 {{0}}/{{1}} 次搜索尝试失败{{2}} | query={{3}} | {{4}}',
    'Hit the {{0}}-search ceiling with points still missing | {{1}}': '已达到 {{0}} 次搜索上限，但积分仍未到账 | {{1}}',
    'Bing search tab crashed; a fresh tab is required before continuing | url={{0}}':
        'Bing 搜索标签页崩溃；继续之前需要新建标签页 | url={{0}}',
    'Replaced crashed Bing tab; continuing searches': '已替换崩溃的 Bing 标签页；继续搜索',
    'Searching | search={{0}} | {{1}} | progressCheckEvery={{2}}':
        '正在搜索 | search={{0}} | {{1}} | progressCheckEvery={{2}}',
    'batch pointsGained={{0}} | currentBalance={{1}} | lastQuery="{{2}}" | {{3}}':
        '批量 pointsGained={{0}} | currentBalance={{1}} | lastQuery=“{{2}}” | {{3}}',
    'batch pointsGained={{0}} | no confirmed progress {{1}}/{{2}} | lastQuery="{{3}}" | {{4}}':
        '批量 pointsGained={{0}} | 连续 {{1}}/{{2}} 次未确认到进度 | lastQuery=“{{3}}” | {{4}}',
    'Search session error | {{0}}': '搜索会话错误 | {{0}}',
    'Skipped optional results scroll | {{0}}': '跳过可选的搜索结果滚动 | {{0}}',
    'Search-result tab crashed; skipping optional visit | url={{0}}': '搜索结果标签页崩溃；跳过可选访问 | url={{0}}',
    'Skipped optional result visit | {{0}}': '跳过可选的结果访问 | {{0}}',
    'No search points reported, but runOnZeroPoints is enabled, searching anyway':
        '未报告搜索积分，但已启用 runOnZeroPoints，仍然继续搜索',
    "Checking today's Bing Search Streak before the experimental API search":
        '在实验性 API 搜索之前检查今日 Bing 搜索连续天数',
    'Bing Search Streak is already completed today; skipping the API search':
        'Bing 搜索连续天数今日已完成，跳过 API 搜索',
    'Sending one experimental API search | streak={{0}} | query={{1}}':
        '发送一次实验性 API 搜索 | streak={{0}} | query={{1}}',
    'Bing Search Streak confirmed complete for today': '已确认今日 Bing 搜索连续天数完成',
    "One API search attempted; today's Bing Search Streak is not yet confirmed":
        '已尝试一次 API 搜索；今日 Bing 搜索连续天数尚未确认',
    'Activation was rejected; search not submitted | offerId={{0}}': '激活被拒绝；未提交搜索 | offerId={{0}}',
    'Activation click was not confirmed; continuing with rendered Visual Search and registration checks | offerId={{0}}':
        '激活点击未获确认；继续使用渲染的视觉搜索和注册检查 | offerId={{0}}',
    'Rendered activation failed | offerId={{0}} | {{1}}': '渲染激活失败 | offerId={{0}} | {{1}}',
    'Browser page unavailable for activation': '浏览器页面不可用，无法激活',
    'No rendered visual-search activation control matched | offerId={{0}}':
        '没有匹配到渲染的视觉搜索激活控件 | offerId={{0}}',
    'Desktop page is unavailable - cannot use the rendered Visual Search control':
        '桌面端页面不可用 —— 无法使用渲染的视觉搜索控件',
    'Rendered image-URL field was empty after filling it': '填写后渲染的图片 URL 输入框仍为空',
    'The rendered image-URL field did not submit a Visual Search result': '渲染的图片 URL 输入框未能提交视觉搜索结果',
    'Visual Search submission did not reach a result page before the navigation timeout':
        '视觉搜索提交在导航超时前未到达结果页',
    'Visual Search result had no bcid | url={{0}}': '视觉搜索结果没有 bcid | url={{0}}',
    'Rendered Visual Search flow failed | {{0}}': '渲染的视觉搜索流程失败 | {{0}}',
    'No rendered Bing feed thumbnail URL was available - using the static Visual Search seed':
        '没有可用的渲染 Bing 信息流缩略图 URL —— 使用静态视觉搜索种子',
    'Bing did not issue reportActivity during the rendered Visual Search | bcid={{0}}':
        '渲染的视觉搜索过程中 Bing 没有发出 reportActivity | bcid={{0}}',
    'Rendered "Search using an image" control was not found': '未找到渲染的 “Search using an image” 控件',
    'Rendered image-URL field did not appear after clicking Visual Search':
        '点击视觉搜索后没有出现渲染的图片 URL 输入框',
    'Quest progress | offerId={{0}} | progress={{1}}/{{2}}': '任务链进度 | offerId={{0}} | progress={{1}}/{{2}}',
    'Waiting before next task | {{0}} | waitMs={{1}}': '等待下一个任务 | {{0}} | waitMs={{1}}',
    'Nothing to claim | claimablePoints=0 | pointsGained=0 | currentBalance={{0}}':
        '没有可领取的内容 | claimablePoints=0 | pointsGained=0 | currentBalance={{0}}',
    'Claimable bonus points could not be verified; skipping claim request': '无法验证可领取的奖励积分；跳过领取请求',
    'Claim submission uncertain; verifying without resubmitting | {{0}}':
        '领取提交结果不确定；正在校验而不重新提交 | {{0}}',
    'Claim verification read failed | attempt={{0}} | acknowledged={{1}} | message={{2}}':
        '领取校验读取失败 | attempt={{0}} | acknowledged={{1}} | message={{2}}',
    'Claim balance verification failed | attempt={{0}} | message={{1}}':
        '领取余额校验失败 | attempt={{0}} | message={{1}}',
    'Error in claimBonusPoints | message={{0}}': 'claimBonusPoints 出错 | message={{0}}',
    'Started solving "Daily Set" items | remaining={{0}}': '开始处理 “Daily Set” 项目 | remaining={{0}}',
    'Started solving "More Promotions" items | remaining={{0}}': '开始处理 “More Promotions” 项目 | remaining={{0}}',
    'Error while solving activity "{{0}}" | message={{1}}': '处理活动 “{{0}}” 时出错 | message={{1}}',
    'User data source unavailable | via={{0}} | path={{1}} | attempt={{2}}/{{3}} | elapsedMs={{4}} | remainingMs={{5}} | message={{6}}':
        '用户数据源不可用 | via={{0}} | path={{1}} | attempt={{2}}/{{3}} | elapsedMs={{4}} | remainingMs={{5}} | message={{6}}',
    'Dashboard data fetch failed; retrying | round={{0}}/{{1}} | message={{2}}':
        '仪表盘数据获取失败，正在重试 | round={{0}}/{{1}} | message={{2}}',
    'Account information observed | level={{0}} | pointsProgress={{1}} | pointsRemaining={{2}} | lifetimeEarn={{3}}':
        '已获取账号信息 | level={{0}} | pointsProgress={{1}} | pointsRemaining={{2}} | lifetimeEarn={{3}}',
    'Account balance observed | currentBalance={{0}} | initialPoints={{1}}':
        '已获取账号余额 | currentBalance={{0}} | initialPoints={{1}}',
    'Acquired {{0}} - primary dashboard endpoint returns full JSON': '已获取 {{0}} —— 主仪表板端点返回完整 JSON',
    'Skipping: desktop access token is unavailable': '跳过：桌面端访问令牌不可用',
    'Started background Edge browsing activity | offerId={{0}} | type={{1}} | targetMinutes={{2}} | reports={{3}} | serverIntervalMinutes={{4}} | jitterSeconds={{5}}-{{6}} | estimatedDurationMinutes={{7}}':
        '已启动后台 Edge 浏览活动 | offerId={{0}} | type={{1}} | targetMinutes={{2}} | reports={{3}} | serverIntervalMinutes={{4}} | jitterSeconds={{5}}-{{6}} | estimatedDurationMinutes={{7}}',
    'Edge browsing report failed | report={{0}}/{{1}} | status={{2}} | message={{3}}':
        'Edge 浏览上报失败 | report={{0}}/{{1}} | status={{2}} | message={{3}}',
    'Background Edge browsing activity failed | message={{0}}': '后台 Edge 浏览活动失败 | message={{0}}',
    'Microsoft reports Edge browsing activity complete | report={{0}}/{{1}} | accepted={{2}} | duplicates={{3}} | failed={{4}}':
        'Microsoft 报告 Edge 浏览活动已完成 | report={{0}}/{{1}} | accepted={{2}} | duplicates={{3}} | failed={{4}}',
    'Edge browsing promotion is missing from the refreshed profile; activity settings could not be verified':
        '刷新后的资料中没有 Edge 浏览促销；无法验证该活动设置',
    'Skipping: promotion metadata is incomplete | offerId={{0}} | type={{1}}':
        '跳过：促销元数据不完整 | offerId={{0}} | type={{1}}',
    'Invalid server report interval; using fallback | received={{0}} | fallbackMinutes={{1}}':
        '服务器上报间隔无效；使用回退值 | received={{0}} | fallbackMinutes={{1}}',
    'Unexpected background task failure | message={{0}}': '意外的后台任务失败 | message={{0}}',
    'Foreground activities finished; waiting for the background Edge browsing activity':
        '前台活动已完成；正在等待后台 Edge 浏览活动',
    'Rewards dashboard did not render (no section#dailyset) - likely a login/redirect issue; continuing':
        'Rewards 仪表板未渲染（缺少 section#dailyset）—— 可能是登录或重定向问题；继续执行',
    'No offers parsed - page may not have rendered the RSC payload (check login/redirect)':
        '未解析到任何 offer —— 页面可能没有渲染 RSC 负载（请检查登录/重定向）',
    'No action ids discovered - server-action calls will fail (bundle may have stripped names)':
        '未发现任何 action id —— server-action 调用将失败（bundle 可能移除了名称）',
    'Failed acquiring context | error={{0}}': '获取上下文失败 | error={{0}}',
    'Failed to dismiss welcome dialog: {{0}}': '关闭欢迎弹窗失败：{{0}}',
    'Failed to fetch {{0}} HTML | status={{1}} - snapshot and action discovery may be incomplete':
        '获取 {{0}} 的 HTML 失败 | status={{1}} —— 快照和 action 发现可能不完整',
    'Failed to fetch {{0}} HTML | error={{1}} - snapshot and action discovery may be incomplete':
        '获取 {{0}} 的 HTML 失败 | error={{1}} —— 快照和 action 发现可能不完整',
    'Failed extracting action ids | error={{0}}': '提取 action id 失败 | error={{0}}',
    'No __next_f flight chunks found - page may not be an RSC render or markup changed':
        '未找到 __next_f flight 分块 —— 页面可能不是 RSC 渲染，或标记结构已变化',
    'Failed concatenating flight chunks | error={{0}}': '拼接 flight 分块失败 | error={{0}}',
    'Snapshot complete | offers={{0}} | reportable={{1}} | streaks={{2}} | streakProtectionEnabled={{3}} | streakProtectionRemainingDays={{4}} | streakCounter={{5}} | level={{6}} | account={{7}}':
        '快照完成 | offers={{0}} | reportable={{1}} | streaks={{2}} | streakProtectionEnabled={{3}} | streakProtectionRemainingDays={{4}} | streakCounter={{5}} | level={{6}} | account={{7}}',
    'Failed parsing offers | error={{0}}': '解析 offer 失败 | error={{0}}',
    'Failed parsing streaks | error={{0}}': '解析连续天数失败 | error={{0}}',
    'Failed parsing streak protection | error={{0}}': '解析连续天数保护失败 | error={{0}}',
    'Failed parsing account | error={{0}}': '解析账号信息失败 | error={{0}}',
    'Failed parsing quest page | error={{0}}': '解析任务链页面失败 | error={{0}}',
    'No parent quests parsed - the fetched HTML may be missing the QuestSection chunks (Suspense/streaming or a login redirect)':
        '未解析到父级任务链 —— 抓取的 HTML 可能缺少 QuestSection 分块（Suspense/流式渲染或登录重定向）',
    'Failed parsing quest list | error={{0}}': '解析任务链列表失败 | error={{0}}',
    'Selected sources returned no usable topics | fallback=local | topics={{0}} | language={{1}} | country={{2}}':
        '选定的来源没有返回可用主题 | fallback=local | topics={{0}} | language={{1}} | country={{2}}',
    'Unknown RSS site "{{0}}"': '未知的 RSS 站点 “{{0}}”',
    'Unknown RSS feed "{{0}}.{{1}}"': '未知的 RSS 源 “{{0}}.{{1}}”',
    'Could not fetch dashboard, skipping bonus farming | {{0}}': '无法获取仪表板，跳过奖励搜索 | {{0}}',
    'Found search bonus "{{0}}" | offerId={{1}} | progress={{2}}/{{3}} | maxSearches={{4}}':
        '发现搜索奖励 “{{0}}” | offerId={{1}} | progress={{2}}/{{3}} | maxSearches={{4}}',
    'Offer {{0}} no longer present, stopping': 'offer {{0}} 已不存在，停止',
    'Waiting before next search | activity={{0}} | waitMs={{1}}': '等待下一次搜索 | activity={{0}} | waitMs={{1}}',
    '{{0}} search failed | {{1}}': '{{0}} 搜索失败 | {{1}}',
    'Starting bonus searches': '开始奖励搜索',
    'Bonus search failed | {{0}}': '奖励搜索失败 | {{0}}',
    'Remote query catalogue unavailable; using bundled queries | {{0}}': '远程查询库不可用；使用内置查询 | {{0}}',
    'No query topic matched; leaving activity unconfirmed | offerId={{0}} | category={{1}} | title={{2}}':
        '没有匹配的查询主题；活动保持未确认状态 | offerId={{0}} | category={{1}} | title={{2}}',
    'Using English query fallback | topic={{0}} | requestedLocale={{1}}':
        '使用英文查询回退 | topic={{0}} | requestedLocale={{1}}',
    'No queries available for topic | offerId={{0}} | topic={{1}} | requestedLocale={{2}}':
        '该主题没有可用查询 | offerId={{0}} | topic={{1}} | requestedLocale={{2}}',
    'Searching Explore on Bing | search={{0}}/{{1}} | query={{2}}':
        '正在搜索 Explore on Bing | search={{0}}/{{1}} | query={{2}}',
    'Error during search loop | query="{{0}}" | message={{1}}': '搜索循环出错 | query=“{{0}}” | message={{1}}',
    'Explore on Bing remains incomplete after {{0}}/{{1}} attempts; leaving it for the next run | title={{2}}':
        'Explore on Bing 在 {{0}}/{{1}} 次尝试后仍未完成；留待下次运行 | title={{2}}',
    'Streak is present but not enabled - searches will not register until it is switched on':
        '连续天数已存在但未启用 —— 在开启之前搜索不会计入',
    'Activation offer is locked | offerId={{0}}': '激活任务已锁定 | offerId={{0}}',
    'Starting daily Visual Search | maxAttempts={{0}} | maxAcquisitionFailuresPerAttempt={{1}}':
        '开始每日视觉搜索 | maxAttempts={{0}} | maxAcquisitionFailuresPerAttempt={{1}}',
    'Daily visual search registered before retry | attempt={{0}}/{{1}}':
        '每日视觉搜索在重试前已注册 | attempt={{0}}/{{1}}',
    'Visual Search attempt {{0}}/{{1}}': '视觉搜索尝试 {{0}}/{{1}}',
    'Visual search was reported but not credited (attempt {{0}}/{{1}}) | query="{{2}}"':
        '视觉搜索已上报但未入账（第 {{0}}/{{1}} 次尝试） | query=“{{2}}”',
    'No reportActivity acknowledgement (attempt {{0}}/{{1}}) | query="{{2}}"':
        '没有收到 reportActivity 确认（第 {{0}}/{{1}} 次尝试） | query=“{{2}}”',
    'status=unconfirmed | Daily visual search was not confirmed | searchesReported={{0}} | candidatesRemaining={{1}}':
        'status=unconfirmed | 每日视觉搜索未获确认 | searchesReported={{0}} | candidatesRemaining={{1}}',
    'Could not obtain a visual search from one candidate (attempt {{0}}/{{1}})':
        '无法从某个候选项获取视觉搜索（第 {{0}}/{{1}} 次尝试）',
    'Skipping already-tried bcid={{0}} | candidatesRemaining={{1}}':
        '跳过已尝试过的 bcid={{0}} | candidatesRemaining={{1}}',
    'Streak verification unavailable | {{0}}': '连续天数校验不可用 | {{0}}',
    'Point verification unavailable | {{0}}': '积分校验不可用 | {{0}}',
    'Creating login sessions | accounts={{0}} | platforms={{1}} | fresh={{2}}':
        '正在创建登录会话 | accounts={{0}} | platforms={{1}} | fresh={{2}}',
    'Worker {{0}} exit | Code: {{1}} | Signal: {{2}} | Active workers: {{3}}':
        '工作进程 {{0}} 退出 | 代码：{{1}} | 信号：{{2}} | 活动工作进程：{{3}}',
    '{{0}} Bing searches | pointsGained={{1}} | currentBalance={{2}} | previousBalance={{3}} | searches={{4}}':
        '{{0:outcome}} Bing 搜索 | pointsGained={{1}} | currentBalance={{2}} | previousBalance={{3}} | searches={{4}}',
    '{{0}} Bing searches | pointsGained={{1}} | currentBalance={{2}} | previousBalance={{3}} | searches={{4}} | {{5}}':
        '{{0:outcome}} Bing 搜索 | pointsGained={{1}} | currentBalance={{2}} | previousBalance={{3}} | searches={{4}} | {{5}}',
    'Bonus farming {{0}} ({{1}}) | pointsGained={{2}} | currentBalance={{3}} | {{4}} | searches={{5}}':
        '奖励搜索{{0:outcome}}（{{1}}） | pointsGained={{2}} | currentBalance={{3}} | {{4}} | searches={{5}}',
    'Browser card failed | offerId={{0}} | {{1}}': '浏览器卡片失败 | offerId={{0}} | {{1}}',
    'Search summary | mobile={{0}} | desktop={{1}} | bonus={{2}}{{3}} | total={{4}}':
        '搜索汇总 | mobile={{0}} | desktop={{1}} | bonus={{2}}{{3}} | total={{4}}',
    'Session creation finished | saved={{0}} | failed={{1}}': '会话创建完成 | saved={{0}} | failed={{1}}',
    'Completed flyout and earn task passes': '浮出面板与 /earn 的任务均已完成',
    'Completed /earn fallback after flyout pass failed': '浮出面板任务失败后，/earn 回退已完成',
    'Finished flyout; /earn pass remains unconfirmed': '浮出面板已完成；/earn 任务仍未确认',
    'Browser task passes remain unconfirmed': '浏览器任务轮次仍未确认',
    'An error occurred: {{0}}': '发生错误：{{0}}'
}
