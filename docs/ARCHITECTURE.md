# Architecture — 家居电商

Project type: `web-app`

## Stack decision

使用原生 HTML、CSS 与 JavaScript 构建响应式单页应用，不引入 React/Vite 或第三方 CDN。

选择原因：用户明确要求可交付的 HTML DEMO；项目需要可直接双击打开、无需安装依赖，同时仍要支持大量页面、角色切换和完整演示状态。应用通过 hash route 切换页面，既兼容 `file://`，也兼容本地 HTTP 服务。

## File boundaries

| File or directory | Owns | Must not own |
|---|---|---|
| `index.html` | 应用挂载点、无脚本回退、全局弹层容器 | 业务数据和页面模板 |
| `styles.css` | 设计 token、布局、组件、响应式和动效 | 业务状态 |
| `data.js` | 演示案例、商品、设计师、订单、后台数据和翻译字典 | DOM 操作、持久化 |
| `i18n.js` | 中文、英文、俄语展示层翻译、DOM/属性本地化和缺失翻译诊断 | 业务状态与路由 |
| `store.js` | 权威状态、派生计算、状态迁移和 `localStorage` 适配 | 视觉结构 |
| `app.js` | hash 路由、页面渲染、事件映射、Toast/Sheet/Dialog | 硬编码业务规则 |
| `assets/` | 生成式家居案例、商品与 AI 设计素材 | 运行时状态 |
| `tools/` | 静态验证、本地服务和构建检查 | 产品逻辑 |
| `tests/` | 状态迁移、内容完整性和 HTTP smoke test | 生产代码 |

## Route model

- 公共：`login`, `notifications`, `messages`, `chat`
- 消费者：`home`, `cases`, `case-detail`, `panorama`, `ai-studio`, `ai-result`, `shop`, `product-detail`, `designers`, `designer-detail`, `booking`, `favorites`, `cart`, `checkout`, `payment-success`, `orders`, `order-detail`, `profile`, `settings`
- 设计师：`designer-dashboard`, `designer-projects`, `designer-project`, `designer-clients`, `designer-earnings`, `designer-publish`, `designer-profile-edit`
- 商家：`merchant-dashboard`, `merchant-products`, `merchant-product-edit`, `merchant-import`, `merchant-orders`, `merchant-order`, `merchant-billing`, `merchant-analytics`
- 代理商：`agent-dashboard`, `agent-leads`, `agent-referrals`, `agent-earnings`, `agent-settlements`, `agent-analytics`
- 运营：`ops-dashboard`, `ops-users`, `ops-rules`, `ops-settlements`, `ops-review`, `ops-analytics`

所有路由由一个中央 route table 描述。无效 hash 会恢复到当前角色首页，避免死页。

## State model

### Authoritative state

- `role`, `locale`, `currency`
- `favorites`, `cart`, `orders`
- AI 设计会话状态、选择的风格与生成方案
- 预约记录、聊天消息、通知已读状态
- 商品上下架、订单履约、审核、规则与结算演示状态

### Derived state

- 购物车商品数、商家分组、总价
- 主订单到子订单的拆单结果
- 角色可见导航、页面标题和工作台指标
- 收藏与商品/案例卡片选中态

### Persistence

权威演示状态写入 `localStorage` 的单一版本化键。当前版本为 v3；加载 v2 时保留业务状态，并把旧 `kk` 偏好迁移为 `en`。加载失败或数据损坏时恢复种子数据并显示轻量 Toast。用户可从设置页重置 DEMO 数据。

### Ephemeral state

- 当前弹层、Toast、下拉菜单
- 上传文件的临时 Object URL
- AI 进度计时器
- 当前筛选、搜索词和表单草稿

## Data and side effects

- 所有网络/AI/支付/物流调用均由本地 adapter 模拟，并以延迟、进度、成功或可恢复失败状态表达。
- 上传只在浏览器内预览，不读取任意磁盘路径，也不上传到外部服务。
- 不存储令牌、账号凭据、银行卡号或真实个人信息。
- 状态修改经统一 action 函数完成；渲染层不直接改写数据对象。
- 图片通过固定 asset manifest 引用，生产演示目标为本地 WebP/JPEG 栅格素材；缺图时显示 CSS 降级背景和可读替代文本。公开摄影来源记录在 `assets/ATTRIBUTION.md`。
- 领域状态继续使用稳定的内部枚举；`i18n.js` 只在展示边界转换正文、占位符、图片替代文本、标题和无障碍标签，避免翻译破坏订单、审核与履约 action。

## Design system

- 主色 `#4A4642`；成功 `#7A9D96`；警示 `#C88B6E`；信息 `#94A3B8`。
- 背景 `#FFFFFF`；卡片 `#F8F7F5`；次要文字 `#8A8682`。
- 大卡片 18px、按钮/商品卡 14px、输入 12px、标签 8px 圆角。
- 字体使用系统 sans-serif 栈，优先 SF Pro；仅 regular 与 bold。
- 组件：App shell、顶部导航、底部 Tab、侧栏、卡片、媒体卡、指标卡、表单、状态条、Toast、Sheet、Dialog、空状态、骨架屏。

## Performance budgets

- 首屏 HTML/CSS/JS 总量目标小于 650KB（不含图片）。
- 单张展示图片优先 WebP，小于 700KB；首屏只预加载英雄图。
- 无第三方网络依赖，离线可浏览全部 DEMO 页面。
- 避免持续动画；AI 进度使用单个定时器，页面离开后清理。

## Browser and accessibility matrix

- Chromium 桌面：1440×900。
- 窄屏移动端：390×844，触控目标至少 44px。
- 键盘：Tab、Shift+Tab、Enter、Space、Escape。
- `prefers-reduced-motion` 下关闭平滑位移和缩放动效。
- 语义化标题、导航、表单 label、按钮、实时状态 `aria-live` 和焦点可见。

## Recovery states

- 空收藏、空购物车、空搜索结果。
- 上传格式不支持、AI 模拟失败后重试。
- 支付失败后保留购物车并返回结算。
- 本地存储损坏后恢复演示数据。
- 未知页面和无权限页面回到当前角色工作台。

## Open decisions

- 真实后端、OAuth、支付、AI、IM、全景引擎和多币种汇率不在本 DEMO 范围内。
- DEMO 支持 KZT 与 USD 展示切换，并以固定汇率 `1 USD = 500 KZT` 换算；生产级实时汇率、汇兑和多币种结算仍不在本轮范围内。
- 若进入生产开发，应在保持当前领域状态边界的前提下迁移至 React + TypeScript + Vite。
