# 面板（rewards-dashboard）与 Docker 双服务部署

本仓库把第三方面板 [mgrimace/rewards-dashboard](https://github.com/mgrimace/rewards-dashboard)
克隆在 `rewards-dashboard/`，并加了一层**不改动上游源码**的中文化，最后用
`compose.stack.yaml` 把「机器人 + Control API」和「面板」一起跑起来。

## 目录与改动范围

```
rewards-dashboard/                    # 独立 git 仓库（已加入 .gitignore）
└── rewards-dashboard/                # 面板本体（上游代码）
    ├── lib/i18n.js                   # 新增：界面翻译层
    ├── lib/i18n.zh-CN.json           # 新增：英文 → 中文词典
    ├── lib/zhLogCompat.js            # 新增：中文日志 → 英文骨架（喂给上游解析器）
    ├── server.js                     # 改动 2 行：require 两个模块 + 静态资源走翻译
    └── 其余文件                      # 上游原样，未改动
```

翻译发生在**服务端响应阶段**：面板仍然按上游方式读取 `public/` 里的原始文件，
只是返回给浏览器前按词典替换。因此：

- 不需要改任何前端源码，`git pull` 升级上游时不会与汉化逻辑冲突；
- 新增/修改文案只需往 `lib/i18n.zh-CN.json` 里加键，或调整 `lib/zhLogCompat.js` 的规则；
- 设置 `DASHBOARD_LANGUAGE=en` 可整体恢复英文界面（便于排查上游问题）。

## 中文日志的兼容处理

脚本默认输出中文日志，而面板的 `lib/parser.js` 只认英文（运行开始/结束、账号结果、
活动结果、连续天数快照等）。`lib/zhLogCompat.js` 会在解析前把中文行还原成等价英文骨架，
面板的统计、积分历史、运行记录照常工作，日志展示仍是中文。

修改了脚本侧日志文案时，需要同步更新 `lib/zhLogCompat.js` 中对应的规则。

## 部署

1. 确认根目录 `.env` 里有（首次生成时会自动写入）：

    ```dotenv
    API_TOKEN=<长随机串>            # 机器人 Control API 与面板共用的令牌
    DASHBOARD_USERNAME=admin        # 面板浏览器登录（两个都非空才启用）
    DASHBOARD_PASSWORD=<随机密码>
    ```

2. 启动两个服务：

    ```bash
    cd /vol1/1000/bingrewards/Microsoft_Rewards_Script_hex-ci
    docker compose -f compose.stack.yaml up -d --build
    ```

3. 访问：

    - 面板：`http://<NAS 地址>:8890`（用上面的用户名/密码登录）
    - Control API：只绑定在 `127.0.0.1:3010`，由面板在内部网络中访问

4. 常用维护：

    ```bash
    docker compose -f compose.stack.yaml ps
    docker compose -f compose.stack.yaml logs -f rewards-dashboard
    docker compose -f compose.stack.yaml logs -f microsoft-rewards-script
    docker compose -f compose.stack.yaml down          # 停止
    ```

## 约定与注意事项

- **首次启动不会立刻跑任务**（`RUN_ON_START=false`），定时为每天 `08:00`（`CRON_SCHEDULE`），
  也可以在面板「定时」页改成面板自己的调度器。
- 容器以内置默认值生成 `config/config.json`（挂载在 `./config`），与裸机运行共用同一份配置目录。
- `./sessions` 与裸机共用同一个 `sessions.db`，已导入的旧版会话可以直接复用；
  容器里的进程以 root 写入，宿主机上的普通用户之后可能无法再直接读写该库。
- 面板数据（积分历史、运行记录、日程）存在 `./dashboard-data/dashboard.sqlite`，请一并备份。
- 面板的「配置」页需要写权限，`compose.stack.yaml` 已开启 `API_ALLOW_CONFIG_WRITE` 和
  `API_ALLOW_CONFIG_REVEAL`；不需要可以在该文件里删掉这两行。
- 局域网访问建议保留 Basic Auth；如需跨网访问，请再套一层 HTTPS 反向代理。

## 升级上游面板

```bash
cd rewards-dashboard
git pull --ff-only
```

若上游改了 `server.js` 的静态资源处理，需要重新确认两处钩子仍在：

```bash
grep -n "translateAsset\|toEnglishLine" rewards-dashboard/server.js
```

词典与兼容层是独立文件，通常无需改动；上游新增的界面文案可以按需补进
`lib/i18n.zh-CN.json`。

## 已知未汉化

- 主题名（Default、Dracula、Nord 等）保持英文；
- 日期/时间格式化沿用上游的 `Intl` 默认行为（英文月份与星期）；
- 少量运行时拼接的句子（如 `0 accounts seen`、`Last Run: –`）仍为英文。
