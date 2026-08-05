# NOMAD HOME 演示操作指南

## 推荐 8 分钟演示路径

### 1. 消费者闭环

1. 在登录页先循环切换中文、English、Русский，再使用 Google 或 META 演示按钮进入。
2. 首页浏览精选案例、商品和设计师入口。
3. 打开“AI 设计”，选择示例房间或上传一张本地房屋照片。
4. 等待空间识别、布局、商品匹配和渲染自动完成。
5. 在 AI 结果页拖动前后对比，并将整套方案加入购物清单。
6. 进入清单，查看按商家分组的商品。
7. 结算并模拟支付，查看主订单和多个商家子订单。

### 2. 设计师服务

1. 进入“设计师”，打开设计师主页。
2. 提交预约并进入即时沟通。
3. 从右上角切换为“设计师”。
4. 查看客户方案、方案进度、佣金和案例发布。

### 3. 商家履约

1. 切换为“商家”。
2. 在商品管理中切换 SKU 上下架。
3. 在批量导入页模拟导入 24 个 SKU。
4. 打开消费者刚创建的子订单，推进到备货、配送或完成。
5. 切回消费者订单详情，可看到同步后的状态。

### 4. 代理商与运营

1. 切换为“区域代理”，新增招商线索、复制推广邀请并申请提现。
2. 切换为“平台运营”，修改统一租金/分佣规则。
3. 审核案例与商品，切换账号权限并运行月度结算。

## 页面地图

应用共声明 50 个路由状态，其中 49 个登录后页面均有独立渲染器；登录页为独立公共页面。

### 消费者与公共页面

`login`、`home`、`cases`、`case-detail`、`panorama`、`ai-studio`、`ai-result`、`shop`、`product-detail`、`designers`、`designer-detail`、`booking`、`favorites`、`cart`、`checkout`、`payment-success`、`orders`、`order-detail`、`profile`、`settings`、`notifications`、`messages`、`chat`

### 设计师页面

`designer-dashboard`、`designer-projects`、`designer-project`、`designer-clients`、`designer-earnings`、`designer-publish`、`designer-profile-edit`

### 商家页面

`merchant-dashboard`、`merchant-products`、`merchant-product-edit`、`merchant-import`、`merchant-orders`、`merchant-order`、`merchant-billing`、`merchant-analytics`

### 代理商页面

`agent-dashboard`、`agent-leads`、`agent-referrals`、`agent-earnings`、`agent-settlements`、`agent-analytics`

### 平台运营页面

`ops-dashboard`、`ops-users`、`ops-rules`、`ops-settlements`、`ops-review`、`ops-analytics`

## 多语言与移动端

- 登录页和设置页可以切换中文、English、Русский；页面正文、案例、商品、设计师、状态与 Toast 同步切换。
- 旧版已保存的 `kk` 语言偏好会迁移为 `en`，购物车、订单和角色状态不会丢失。
- 可在“偏好设置”中切换 `KZT / ₸` 与 `USD / $`；美元按固定演示汇率 `1 USD = 500 KZT` 展示，订单底层金额仍保存为 KZT。
- 390px 窄屏采用固定四项底部导航；后台采用可横向滚动的角色导航。
- 支持键盘焦点、Escape 关闭弹层和 Ctrl/Cmd + K 跳转商城搜索。
