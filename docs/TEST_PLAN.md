# Test plan — 家居电商

## Gate mapping

| Risk | Narrow check | Broad check | Real-browser evidence |
|---|---|---|---|
| 状态迁移 | Node 单元测试 | 完整状态回归 | 收藏、购物车、下单、刷新恢复 |
| 路由与页面覆盖 | 页面清单测试 | build check | 逐角色导航无死链 |
| AI 设计流程 | 进度状态测试 | 集成场景测试 | 上传、进度、结果、加入清单 |
| 多商家拆单 | 分组与金额测试 | 消费者流程回归 | 支付后主/子订单页面 |
| 后台操作 | action 测试 | 全角色回归 | 商品、履约、审核、规则、结算 |
| HTTP 可运行性 | 资源请求 smoke | 本地服务 E2E | 实际地址打开与刷新 |
| 响应式与无障碍 | 静态语义检查 | 全门禁 | 1440×900、390×844、键盘路径 |
| 三语完整性 | 49 页面逐语言渲染、缺失词诊断 | zh/en/ru 目录回归与 v2→v3 迁移测试 | 登录页、长文本、表单、Toast 和角色切换实测 |
| KZT / USD 展示 | 币种状态、白名单和固定汇率换算 | 价格页面与 KZT 底层金额回归 | 设置切换、刷新持久化与关键金额抽查 |
| 写实素材 | 本地文件、格式、尺寸与引用检查 | build + HTTP 全素材请求 | 案例、商品、AI 前后图逐张视觉检查 |

## Automated commands

- Lint：JavaScript 语法检查、禁止调试残留和远程资源。
- Type/check：检查必需全局、路由、页面渲染器、资产引用、三语目录以及 49 页面英俄语无缺失正文。
- Unit：测试 store 初始化、三语与 KZT/USD 切换、v2 `kk`→v3 `en` 迁移、收藏、购物车、拆单、订单和角色权限。
- Build：验证 HTML 引用、必需文件、页面清单和素材清单完整。
- E2E smoke：启动项目本地服务并请求 HTML、CSS、JavaScript、素材和健康地址。

上述命令写入 `package.json` 与 `.codex-engineering/project.json`。

## Browser scenarios

### Consumer happy path

1. 登录并浏览首页案例。
2. 收藏案例并打开关联商品。
3. 进入 AI 设计，上传测试图片并等待结果。
4. 把方案清单加入购物车。
5. 完成结算和模拟支付。
6. 检查主订单与多个商家子订单。

### Designer service path

1. 浏览设计师并预约服务。
2. 进入聊天发送需求。
3. 切换设计师角色，查看客户与项目。
4. 发布案例并检查佣金视图。

### Merchant, agent, operations

- 商家：切换 SKU 上下架、模拟 Excel 导入、推进子订单、查看租金续费。
- 代理商：新增招商线索、复制推广邀请、查看分成与提现。
- 运营：审批内容、切换角色权限、修改统一规则并执行结算。

## Viewport and input matrix

- [ ] Chromium desktop 1440×900
- [ ] Narrow viewport 390×844
- [ ] Keyboard-only navigation
- [ ] Pointer/touch primary actions
- [ ] Refresh and `localStorage` recovery
- [ ] Empty, invalid upload and payment recovery states
- [ ] Reduced-motion behavior
- [ ] Console has no uncaught errors
- [ ] 中文、English、Русский 三种语言的首页、详情页、表单、后台长文本均无混入未翻译中文

## Completion evidence

- 自动门禁输出记录在节点迭代日志。
- 浏览器检查记录在 `.codex-engineering/evidence/browser.md`。
- 键盘与可访问性检查记录在 `.codex-engineering/evidence/accessibility.md`。
- 静态/HTTP 检查不能替代真实浏览器视觉和交互验收。
