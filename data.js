(function () {
  "use strict";

  const routes = [
    "login", "notifications", "messages", "chat",
    "home", "cases", "case-detail", "panorama", "ai-studio", "ai-result",
    "shop", "product-detail", "designers", "designer-detail", "booking",
    "favorites", "cart", "checkout", "payment-success", "orders", "order-detail",
    "profile", "settings",
    "designer-dashboard", "designer-projects", "designer-project", "designer-clients",
    "designer-earnings", "designer-publish", "designer-profile-edit",
    "merchant-dashboard", "merchant-products", "merchant-product-edit", "merchant-import",
    "merchant-orders", "merchant-order", "merchant-billing", "merchant-analytics",
    "agent-dashboard", "agent-leads", "agent-referrals", "agent-earnings",
    "agent-settlements", "agent-analytics",
    "ops-dashboard", "ops-users", "ops-rules", "ops-settlements", "ops-review", "ops-analytics"
  ];

  const translations = {
    zh: {
      appName: "NOMAD HOME", home: "首页", cases: "案例", ai: "AI设计", shop: "商城", designers: "设计师",
      orders: "订单", profile: "我的", messages: "消息", notifications: "通知", cart: "清单",
      search: "搜索", favorites: "收藏", back: "返回", more: "更多", viewAll: "查看全部", addList: "加入清单",
      confirm: "确认", pay: "立即支付", role: "演示身份", language: "语言", logout: "退出", settings: "设置",
      consumer: "消费者", designer: "设计师", merchant: "商家", agent: "代理商", ops: "平台运营",
      welcome: "为真实生活设计的家", currency: "₸", saved: "已保存", save: "收藏", done: "完成"
    },
    ru: {
      appName: "NOMAD HOME", home: "Главная", cases: "Проекты", ai: "AI Дизайн", shop: "Магазин", designers: "Дизайнеры",
      orders: "Заказы", profile: "Профиль", messages: "Сообщения", notifications: "Уведомления", cart: "Список",
      search: "Поиск", favorites: "Избранное", back: "Назад", more: "Ещё", viewAll: "Все", addList: "Добавить",
      confirm: "Подтвердить", pay: "Оплатить", role: "Демо-роль", language: "Язык", logout: "Выйти", settings: "Настройки",
      consumer: "Покупатель", designer: "Дизайнер", merchant: "Продавец", agent: "Агент", ops: "Оператор",
      welcome: "Дом, созданный для жизни", currency: "₸", saved: "Сохранено", save: "Сохранить", done: "Готово"
    },
    en: {
      appName: "NOMAD HOME", home: "Home", cases: "Cases", ai: "AI Design", shop: "Shop", designers: "Designers",
      orders: "Orders", profile: "Profile", messages: "Messages", notifications: "Notifications", cart: "List",
      search: "Search", favorites: "Favorites", back: "Back", more: "More", viewAll: "View all", addList: "Add to list",
      confirm: "Confirm", pay: "Pay now", role: "Demo role", language: "Language", logout: "Log out", settings: "Settings",
      consumer: "Customer", designer: "Designer", merchant: "Seller", agent: "Agent", ops: "Operations",
      welcome: "A home designed for real life", currency: "₸", saved: "Saved", save: "Save", done: "Done"
    }
  };

  const routeTitles = {
    home: "为真实生活设计的家", cases: "空间灵感", "case-detail": "案例详情", panorama: "沉浸式全景",
    "ai-studio": "AI 设计工作室", "ai-result": "AI 方案", shop: "家居商城", "product-detail": "商品详情",
    designers: "签约设计师", "designer-detail": "设计师主页", booking: "预约设计服务", favorites: "我的收藏",
    cart: "方案购物清单", checkout: "确认订单", "payment-success": "支付成功", orders: "我的订单",
    "order-detail": "订单详情", profile: "个人中心", settings: "偏好设置", notifications: "通知中心",
    messages: "即时沟通", chat: "会话详情",
    "designer-dashboard": "设计师工作台", "designer-projects": "客户方案", "designer-project": "方案详情",
    "designer-clients": "客户管理", "designer-earnings": "佣金收益", "designer-publish": "发布案例",
    "designer-profile-edit": "主页维护",
    "merchant-dashboard": "商家工作台", "merchant-products": "商品管理", "merchant-product-edit": "商品编辑",
    "merchant-import": "批量导入", "merchant-orders": "子订单管理", "merchant-order": "履约详情",
    "merchant-billing": "平台租金", "merchant-analytics": "经营分析",
    "agent-dashboard": "区域运营台", "agent-leads": "招商线索", "agent-referrals": "推广邀请",
    "agent-earnings": "区域分成", "agent-settlements": "结算与提现", "agent-analytics": "区域分析",
    "ops-dashboard": "平台总览", "ops-users": "账号与权限", "ops-rules": "统一规则配置",
    "ops-settlements": "全平台结算", "ops-review": "内容审核", "ops-analytics": "全域数据"
  };

  const cases = [
    {
      id: "c1", title: "山景公寓 · 温润极简", city: "Almaty", style: "现代轻奢", type: "效果图", rooms: "3室2厅", area: 168,
      image: "assets/realistic/hero-living.webp", likes: 2480, designerId: "d1", productIds: ["p1", "p2", "p5"],
      tags: ["暖棕灰", "山景", "木饰面"],
      story: "以阿拉木图山景为画框，用石材、胡桃木和羊毛织物建立温暖而克制的居住氛围。"
    },
    {
      id: "c2", title: "雪岭晨光 · 岩板厨房", city: "Bishkek", style: "自然现代", type: "全景", rooms: "开放式", area: 42,
      image: "assets/realistic/case-kitchen.webp", likes: 1760, designerId: "d2", productIds: ["p3", "p4", "p7"],
      tags: ["岩板", "深木色", "岛台"], story: "深木柜体与浅岩板形成稳定对比，双向动线适合家庭聚会与日常烹饪。"
    },
    {
      id: "c3", title: "沙丘套房 · 安静睡眠", city: "Astana", style: "柔和极简", type: "效果图", rooms: "主卧", area: 36,
      image: "assets/realistic/case-bedroom.webp", likes: 2116, designerId: "d3", productIds: ["p2", "p5", "p8"],
      tags: ["低照度", "织物", "对称"], story: "对称灯光和低饱和织物构成安静包裹感，减少视觉信息以改善睡眠。"
    },
    {
      id: "c4", title: "石与雾 · SPA 浴室", city: "Tashkent", style: "国际轻奢", type: "视频", rooms: "主卫", area: 22,
      image: "assets/realistic/case-bathroom.webp", likes: 1320, designerId: "d4", productIds: ["p3", "p6", "p9"],
      tags: ["天然石", "弧形窗", "水疗"], story: "连续石材纹理、弧形山景窗和柔和间接光，让日常洗浴接近酒店 SPA 体验。"
    },
    {
      id: "c5", title: "长桌之家 · 家庭餐厅", city: "Shymkent", style: "中亚当代", type: "效果图", rooms: "餐厅", area: 48,
      image: "assets/realistic/case-dining.webp", likes: 980, designerId: "d1", productIds: ["p4", "p5", "p10"],
      tags: ["长桌", "暖光", "聚会"], story: "为多代家庭聚餐设计的长桌空间，传统纹样只保留在地毯和器物的细节中。"
    },
    {
      id: "c6", title: "AI 焕新 · 旧房新生", city: "Almaty", style: "AI 推荐", type: "改造", rooms: "客厅", area: 54,
      image: "assets/realistic/ai-after.webp", likes: 3460, designerId: "d2", productIds: ["p1", "p2", "p4", "p5"],
      tags: ["AI方案", "快速改造", "可下单"], story: "从空房照片自动识别采光与尺度，匹配在售商品并生成可直接下单的完整软装方案。"
    }
  ];

  const merchants = [
    { id: "m1", name: "Arman Living", city: "Almaty", rating: 4.9, delivery: "3–5天" },
    { id: "m2", name: "Stone Atelier", city: "Astana", rating: 4.8, delivery: "5–8天" },
    { id: "m3", name: "Nomad Objects", city: "Bishkek", rating: 4.7, delivery: "2–4天" }
  ];

  const products = [
    { id: "p1", name: "Ayla 弧形三人沙发", category: "家具", price: 1280000, oldPrice: 1460000, image: "assets/realistic/product-sofa.webp", merchantId: "m1", rating: 4.9, reviews: 128, stock: 12, color: "燕麦米", material: "高密度海绵 / 羊毛混纺", size: "240 × 98 × 72 cm", badge: "AI精选" },
    { id: "p2", name: "Alatau 落地灯", category: "灯具", price: 186000, oldPrice: 218000, image: "assets/realistic/product-lamp.webp", merchantId: "m3", rating: 4.8, reviews: 84, stock: 34, color: "拉丝暖铜", material: "金属 / 亚麻灯罩", size: "Ø48 × 168 cm", badge: "热卖" },
    { id: "p3", name: "Saryarka 云纹岩板", category: "主材", price: 98000, oldPrice: 112000, image: "assets/realistic/product-tile.webp", merchantId: "m2", rating: 4.9, reviews: 204, stock: 160, color: "暖白云纹", material: "烧结岩板", size: "1200 × 2400 mm", badge: "每㎡" },
    { id: "p4", name: "Tumar 胡桃木餐桌", category: "家具", price: 846000, oldPrice: 920000, image: "assets/realistic/product-table.webp", merchantId: "m1", rating: 4.8, reviews: 67, stock: 8, color: "深胡桃", material: "FSC 胡桃木", size: "220 × 95 × 75 cm", badge: "手工" },
    { id: "p5", name: "Steppe 手织羊毛地毯", category: "软装", price: 328000, oldPrice: 380000, image: "assets/realistic/product-rug.webp", merchantId: "m3", rating: 4.7, reviews: 56, stock: 20, color: "沙岩棕", material: "新西兰羊毛", size: "200 × 300 cm", badge: "本地工艺" },
    { id: "p6", name: "Orda 台上盆组合", category: "卫浴", price: 265000, oldPrice: 294000, image: "assets/realistic/product-basin.webp", merchantId: "m2", rating: 4.8, reviews: 44, stock: 19, color: "哑光暖白", material: "陶瓷 / 拉丝镍", size: "80 cm", badge: "套装" },
    { id: "p7", name: "Barys 岩板岛台模块", category: "厨房", price: 1560000, oldPrice: 1680000, image: "assets/realistic/product-island.webp", merchantId: "m2", rating: 4.9, reviews: 31, stock: 6, color: "石灰岩灰", material: "岩板 / 胡桃木", size: "240 cm", badge: "定制" },
    { id: "p8", name: "Samal 软包床", category: "家具", price: 742000, oldPrice: 810000, image: "assets/realistic/product-bed.webp", merchantId: "m1", rating: 4.7, reviews: 73, stock: 15, color: "暖沙色", material: "亚麻混纺 / 实木", size: "180 × 200 cm", badge: "舒睡" },
    { id: "p9", name: "Medeu 石材边几", category: "家具", price: 214000, oldPrice: 248000, image: "assets/realistic/product-side-table.webp", merchantId: "m2", rating: 4.6, reviews: 39, stock: 24, color: "洞石米", material: "天然洞石", size: "Ø45 × 52 cm", badge: "天然石" },
    { id: "p10", name: "Dala 餐椅两件套", category: "家具", price: 296000, oldPrice: 330000, image: "assets/realistic/product-chairs.webp", merchantId: "m1", rating: 4.8, reviews: 61, stock: 18, color: "烟熏木", material: "白蜡木 / 皮革", size: "2件", badge: "组合" }
  ];

  const designers = [
    { id: "d1", name: "Aigerim S.", city: "Almaty", initials: "AS", tone: "sage", image: "assets/realistic/designer-aigerim.webp", rating: 4.9, projects: 126, price: 480000, styles: ["现代轻奢", "中亚当代"], caseIds: ["c1", "c5"], bio: "擅长以天然材料和克制细节连接国际极简与中亚家庭生活。", response: "平均 12 分钟回复" },
    { id: "d2", name: "Timur K.", city: "Bishkek", initials: "TK", tone: "sand", image: "assets/realistic/designer-timur.webp", rating: 4.9, projects: 98, price: 420000, styles: ["自然现代", "AI快速改造"], caseIds: ["c2", "c6"], bio: "空间规划与 AI 商品匹配专家，关注预算、采光和真实落地。", response: "平均 20 分钟回复" },
    { id: "d3", name: "Dana N.", city: "Astana", initials: "DN", tone: "clay", image: "assets/realistic/designer-dana.webp", rating: 4.8, projects: 84, price: 390000, styles: ["柔和极简", "酒店式住宅"], caseIds: ["c3"], bio: "用光线、织物和安静比例营造长期舒适的居住空间。", response: "1 小时内回复" },
    { id: "d4", name: "Aziz R.", city: "Tashkent", initials: "AR", tone: "slate", image: "assets/realistic/designer-aziz.webp", rating: 4.7, projects: 72, price: 360000, styles: ["国际轻奢", "石材空间"], caseIds: ["c4"], bio: "专注天然石材、卫浴和精品住宅的细节设计。", response: "2 小时内回复" }
  ];

  const conversations = [
    { id: "chat1", name: "Aigerim S.", role: "设计师", initials: "AS", tone: "sage", image: "assets/realistic/designer-aigerim.webp", unread: 2, preview: "我已经根据您的采光调整了客厅材质。", time: "14:28" },
    { id: "chat2", name: "Arman Living", role: "商家", initials: "AL", unread: 0, preview: "沙发可以安排本周六送达。", time: "昨天" },
    { id: "chat3", name: "NOMAD HOME 支持", role: "平台", initials: "NH", unread: 0, preview: "您的订单已完成自动拆单。", time: "周一" }
  ];

  const seedOrder = {
    id: "NH-20260801-0824", createdAt: "2026-08-01 10:24", status: "履约中", total: 1494000,
    address: "Almaty · Bostandyk 区 · Dostyk Avenue 192", payment: "Visa •••• 2048",
    items: [{ productId: "p1", quantity: 1 }, { productId: "p2", quantity: 1 }, { productId: "p5", quantity: 1 }],
    suborders: [
      { id: "SO-824-A", merchantId: "m1", status: "配送中", progress: 72, itemIds: ["p1"], eta: "8月6日" },
      { id: "SO-824-B", merchantId: "m3", status: "备货完成", progress: 48, itemIds: ["p2", "p5"], eta: "8月7日" }
    ]
  };

  const dashboard = {
    designerProjects: [
      { id: "dp1", client: "Madina A.", title: "Bostandyk 168㎡ 全屋", stage: "方案确认", progress: 72, budget: 12800000, updated: "12分钟前", image: "assets/realistic/hero-living.webp" },
      { id: "dp2", client: "Arman T.", title: "Astana 92㎡ 新家", stage: "商品匹配", progress: 48, budget: 7600000, updated: "1小时前", image: "assets/realistic/ai-after.webp" },
      { id: "dp3", client: "Zarina K.", title: "主卧软装焕新", stage: "等待反馈", progress: 86, budget: 2400000, updated: "昨天", image: "assets/realistic/case-bedroom.webp" }
    ],
    leads: [
      { id: "l1", company: "Silk Road Ceramics", city: "Almaty", contact: "Nurlan", stage: "资料审核", value: 720000, next: "今天 16:00" },
      { id: "l2", company: "Bishkek Wood Lab", city: "Bishkek", contact: "Aizada", stage: "体验中", value: 650000, next: "8月8日" },
      { id: "l3", company: "Turan Lighting", city: "Shymkent", contact: "Miras", stage: "待签约", value: 780000, next: "8月9日" }
    ],
    users: [
      { id: "u1", name: "Arman Living", role: "商家", status: "已开通", plan: "年度", region: "Almaty" },
      { id: "u2", name: "Aigerim S.", role: "设计师", status: "已认证", plan: "签约", region: "Almaty" },
      { id: "u3", name: "Silk Road Ceramics", role: "商家", status: "审核中", plan: "体验", region: "Almaty" },
      { id: "u4", name: "Timur K.", role: "设计师", status: "已认证", plan: "签约", region: "Bishkek" }
    ],
    reviewQueue: [
      { id: "r1", type: "设计案例", title: "Issyk 湖畔度假屋", owner: "Dana N.", image: "assets/realistic/case-bedroom.webp", status: "待审核" },
      { id: "r2", type: "商品", title: "天然洞石边几", owner: "Stone Atelier", image: "assets/realistic/product-side-table.webp", status: "待审核" },
      { id: "r3", type: "视频案例", title: "42㎡ 厨房改造", owner: "Timur K.", image: "assets/realistic/case-kitchen.webp", status: "待审核" }
    ]
  };

  function seed() {
    return {
      version: 3,
      session: { loggedIn: false, role: "consumer", locale: "zh", currency: "KZT" },
      favorites: ["c3"],
      cart: [],
      orders: [seedOrder],
      bookings: [],
      ai: { stage: "idle", progress: 0, style: "现代轻奢", source: null, completedAt: null },
      notifications: [
        { id: "n1", title: "AI 灵感周已上线", body: "上传房间照片即可生成可下单方案。", read: false, createdAt: "刚刚", tone: "brand" },
        { id: "n2", title: "子订单配送更新", body: "Arman Living 已完成备货并交付配送。", read: false, createdAt: "2小时前", tone: "success" },
        { id: "n3", title: "设计师回复了您", body: "Aigerim 已更新客厅材质方案。", read: true, createdAt: "昨天", tone: "info" }
      ],
      messages: {
        chat1: [
          { id: "msg1", from: "them", text: "您好，我看过您收藏的山景公寓案例。", time: "14:20" },
          { id: "msg2", from: "them", text: "我已经根据您的采光调整了客厅材质。", time: "14:28" }
        ],
        chat2: [{ id: "msg3", from: "them", text: "沙发可以安排本周六送达。", time: "昨天" }],
        chat3: [{ id: "msg4", from: "them", text: "您的订单已完成自动拆单。", time: "周一" }]
      },
      merchant: { productStatus: Object.fromEntries(products.map((item) => [item.id, true])), orderStatus: { "SO-824-A": "配送中", "SO-824-B": "备货完成" }, imported: 0, rentPaid: false },
      agent: { leads: dashboard.leads, copiedReferral: false, withdrawalRequested: false },
      ops: { rules: { monthlyRent: 720000, designerCommission: 8, agentShare: 18, marketingShare: 6, trialDays: 30 }, userStatus: {}, reviews: Object.fromEntries(dashboard.reviewQueue.map((item) => [item.id, "待审核"])), settlementRun: false },
      publishedCases: [],
      demo: { lastAction: null }
    };
  }

  window.HomeData = {
    routes, translations, routeTitles, cases, products, merchants, designers, conversations, dashboard, seed
  };
})();
