# Decisions — 家居电商

## D-001 — Deliver as a dependency-free HTML SPA

- **Decision:** 使用原生 HTML/CSS/JavaScript、hash 路由和本地演示数据。
- **Why:** 用户要求 HTML DEMO；直接打开和离线演示优先于框架脚手架。
- **Consequence:** 生产开发可迁移 React/TypeScript，但领域状态与数据边界应保持。

## D-002 — One app, five role workspaces

- **Decision:** 消费者端与四类后台共用同一应用壳，通过演示角色切换访问。
- **Why:** 能完整展示跨角色数据闭环，避免分散成无法联动的独立静态页面。

## D-003 — KZT and Central Asia localization first

- **Decision:** 默认中文演示、KZT 价格，同时提供英文和俄语完整内容切换；旧版哈萨克语偏好迁移到英文。
- **Why:** 用户最新指令明确指定中文、英文、俄语，覆盖原 PRD 的语言组合，同时继续验证中亚市场长文本布局。

## D-004 — Runtime media stays local and attributable

- **Decision:** 案例、AI 方案和商品图最终均保存至 `assets/`，运行时不引用远程图库；AI 生成与公开摄影来源统一记录在 `assets/ATTRIBUTION.md`。
- **Why:** 同时保证写实观感、离线可用、素材可交付与来源可审计。

## D-005 — Localize at the presentation boundary

- **Decision:** 订单、权限、审核和履约继续使用稳定内部枚举，由 `i18n.js` 在展示边界转换正文和无障碍文本。
- **Why:** 49 页面可共享一套中英俄目录，且切换语言不会破坏跨角色业务状态和 action 参数。

## D-006 — USD is a display currency over KZT domain values

- **Decision:** 支持用户在 KZT 与 USD 之间切换价格显示；DEMO 固定使用 `1 USD = 500 KZT`，商品、订单、租金和结算的权威金额仍以 KZT 保存。
- **Why:** 新增美元展示的同时避免历史订单、拆单、佣金和后台规则混入不同计价单位。
