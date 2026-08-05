(function () {
  "use strict";

  const app = document.getElementById("app");
  const overlayRoot = document.getElementById("overlay-root");
  const toastRoot = document.getElementById("toast-root");
  const data = window.HomeData;
  const i18n = window.HomeI18n;
  const selectors = window.HomeStore.selectors;
  const store = window.HomeStore.create(window.localStorage);
  const ui = {
    caseStyle: "全部",
    caseType: "全部",
    productCategory: "全部",
    search: "",
    designerStyle: "全部",
    productQuantity: 1,
    aiStyle: "现代轻奢",
    uploadPreview: null,
    compare: 54,
    aiTimers: [],
    paymentMethod: "Visa •••• 2048",
    address: "Almaty · Bostandyk 区 · Dostyk Avenue 192"
  };

  const roleLabels = { consumer: "消费者", designer: "设计师", merchant: "商家", agent: "区域代理", ops: "平台运营" };
  const roleDescriptions = {
    consumer: "灵感、AI设计、商城与订单",
    designer: "客户、方案、案例与佣金",
    merchant: "商品、履约、租金与数据",
    agent: "招商、区域增长与分成",
    ops: "规则、权限、审核与结算"
  };

  function locale() {
    return store.getState().session.locale;
  }

  function roleInitial(role) {
    if (locale() === "zh") return roleLabels[role].slice(0, 1);
    return { consumer: "C", designer: "D", merchant: "S", agent: "A", ops: "O" }[role] || "N";
  }

  function applyLocale(root) {
    i18n.localizeDom(root, locale());
  }

  function escapeHtml(value) {
    return String(value ?? "").replace(/[&<>'"]/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", "\"": "&quot;" }[char]));
  }

  function parseRoute() {
    const raw = location.hash.replace(/^#\/?/, "") || (store.getState().session.loggedIn ? selectors.roleHome(store.getState().session.role) : "login");
    const [name, query = ""] = raw.split("?");
    return { name: data.routes.includes(name) ? name : selectors.roleHome(store.getState().session.role), params: new URLSearchParams(query) };
  }

  function navigate(target) {
    location.hash = `#/${target}`;
  }

  function t(key) {
    const locale = store.getState().session.locale;
    return data.translations[locale]?.[key] || data.translations.zh[key] || key;
  }

  function currencyMeta(code = store.getState().session.currency) {
    return data.currencies[code] || data.currencies.KZT;
  }

  function currencyAmount(value, code = store.getState().session.currency) {
    return Number(value) / currencyMeta(code).kztPerUnit;
  }

  function baseCurrencyAmount(value, code = store.getState().session.currency) {
    return Math.round(Number(value) * currencyMeta(code).kztPerUnit);
  }

  function formatMoney(value, code = store.getState().session.currency, targetLocale = locale()) {
    const meta = currencyMeta(code);
    const formatLocale = { zh: "zh-CN", en: "en-US", ru: "ru-RU" }[targetLocale] || "en-US";
    const amount = new Intl.NumberFormat(formatLocale, {
      minimumFractionDigits: meta.fractionDigits,
      maximumFractionDigits: meta.fractionDigits
    }).format(currencyAmount(value, code));
    return meta.symbolPosition === "prefix" ? `${meta.symbol}${amount}` : `${amount} ${meta.symbol}`;
  }

  function money(value) {
    return formatMoney(value);
  }

  function currencyInputValue(value) {
    const meta = currencyMeta();
    return currencyAmount(value).toFixed(meta.fractionDigits);
  }

  function number(value) {
    const formatLocale = { zh: "zh-CN", en: "en-US", ru: "ru-RU" }[locale()];
    return new Intl.NumberFormat(formatLocale).format(value);
  }

  function icon(name, size = 20) {
    const paths = {
      home: '<path d="m3 11 9-8 9 8v9a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1Z"/>',
      spark: '<path d="m12 2 1.8 5.2L19 9l-5.2 1.8L12 16l-1.8-5.2L5 9l5.2-1.8Z"/><path d="m19 15 .9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9Z"/>',
      shop: '<path d="M4 8h16l-1 13H5Z"/><path d="M8 8a4 4 0 0 1 8 0"/>',
      user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
      heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.7-7.5 1.1-1.1a5.5 5.5 0 0 0 0-7.8Z"/>',
      bell: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"/><path d="M10 21h4"/>',
      message: '<path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4Z"/>',
      search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
      arrow: '<path d="m9 18 6-6-6-6"/>',
      back: '<path d="m15 18-6-6 6-6"/>',
      check: '<path d="m4 12 5 5L20 6"/>',
      upload: '<path d="M12 3v12m0-12 4 4m-4-4L8 7"/><path d="M4 15v5h16v-5"/>',
      cart: '<path d="M3 3h2l2.4 11.2a2 2 0 0 0 2 1.6h7.8a2 2 0 0 0 2-1.6L21 7H6"/><circle cx="10" cy="20" r="1"/><circle cx="18" cy="20" r="1"/>',
      star: '<path d="m12 2.5 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.1l6.2-.9Z"/>',
      filter: '<path d="M4 6h16M7 12h10M10 18h4"/>',
      more: '<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',
      globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18"/>',
      camera: '<path d="M4 7h3l2-3h6l2 3h3v13H4Z"/><circle cx="12" cy="13" r="4"/>',
      box: '<path d="m3 7 9-4 9 4-9 4Z"/><path d="m3 7 9 4 9-4v10l-9 4-9-4Z"/><path d="M12 11v10"/>',
      chart: '<path d="M4 20V10m6 10V4m6 16v-7m5 7H2"/>',
      users: '<circle cx="9" cy="8" r="4"/><path d="M2 21a7 7 0 0 1 14 0M17 4a4 4 0 0 1 0 8m1 3a6 6 0 0 1 4 6"/>',
      wallet: '<path d="M4 6h15a2 2 0 0 1 2 2v11H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h13"/><path d="M16 11h5v5h-5a2.5 2.5 0 0 1 0-5Z"/>',
      settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-2.8 2.8-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.6v.2h-4V21a1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1L4.2 17l.1-.1a1.7 1.7 0 0 0 .3-1.9A1.7 1.7 0 0 0 3 14H2.8v-4H3a1.7 1.7 0 0 0 1.6-1 1.7 1.7 0 0 0-.3-1.9L4.2 7 7 4.2l.1.1a1.7 1.7 0 0 0 1.9.3A1.7 1.7 0 0 0 10 3V2.8h4V3a1.7 1.7 0 0 0 1 1.6 1.7 1.7 0 0 0 1.9-.3l.1-.1L19.8 7l-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.6 1h.2v4H21a1.7 1.7 0 0 0-1.6 1Z"/>',
      play: '<path d="m8 5 11 7-11 7Z"/>',
      close: '<path d="m5 5 14 14M19 5 5 19"/>',
      plus: '<path d="M12 5v14M5 12h14"/>',
      minus: '<path d="M5 12h14"/>',
      calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/>',
      pin: '<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>'
    };
    return `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${paths[name] || paths.more}</svg>`;
  }

  function button(label, action, options = {}) {
    const kind = options.kind || "primary";
    const iconHtml = options.icon ? icon(options.icon, 18) : "";
    return `<button class="${kind}-btn ${options.className || ""}" ${action.startsWith("route:") ? `data-route="${escapeHtml(action.slice(6))}"` : `data-action="${escapeHtml(action)}"`} ${options.disabled ? "disabled" : ""}>${iconHtml}<span>${escapeHtml(label)}</span></button>`;
  }

  function status(label, tone = "neutral") {
    return `<span class="status status-${tone}"><span></span>${escapeHtml(label)}</span>`;
  }

  function progress(value, label) {
    return `<div class="progress-wrap"><div class="progress-meta"><span>${escapeHtml(label || "进度")}</span><strong>${Math.round(value)}%</strong></div><div class="progress"><i style="width:${Math.max(0, Math.min(100, value))}%"></i></div></div>`;
  }

  function pageHead(title, subtitle, actions = "") {
    return `<header class="page-head"><div><p class="eyebrow">NOMAD HOME · CENTRAL ASIA</p><h1>${escapeHtml(title)}</h1>${subtitle ? `<p>${escapeHtml(subtitle)}</p>` : ""}</div>${actions ? `<div class="page-actions">${actions}</div>` : ""}</header>`;
  }

  function metric(label, value, detail, tone = "") {
    return `<article class="metric-card ${tone}"><span>${escapeHtml(label)}</span><strong>${escapeHtml(value)}</strong><small>${escapeHtml(detail)}</small></article>`;
  }

  function emptyState(title, body, action = "") {
    return `<section class="card empty-state"><div class="empty-icon">${icon("spark", 28)}</div><h2>${escapeHtml(title)}</h2><p>${escapeHtml(body)}</p>${action}</section>`;
  }

  function caseCard(item, compact = false) {
    const state = store.getState();
    const saved = state.favorites.includes(item.id);
    return `<article class="media-card case-card ${compact ? "compact" : ""}">
      <button class="media-link" data-route="case-detail?id=${item.id}" aria-label="查看 ${escapeHtml(item.title)}">
        <img src="${item.image}" alt="${escapeHtml(item.title)}" loading="lazy">
        <span class="media-gradient"></span>
        <span class="media-copy"><small>${escapeHtml(item.city)} · ${escapeHtml(item.type)}</small><strong>${escapeHtml(item.title)}</strong><em>${escapeHtml(item.area)}㎡ · ${escapeHtml(item.style)}</em></span>
      </button>
      <button class="floating-action ${saved ? "active" : ""}" data-action="favorite" data-id="${item.id}" aria-label="${saved ? "取消收藏" : "收藏"}">${icon("heart", 19)}</button>
    </article>`;
  }

  function productCard(item, compact = false) {
    return `<article class="product-card ${compact ? "compact" : ""}">
      <button class="product-image" data-route="product-detail?id=${item.id}" aria-label="查看 ${escapeHtml(item.name)}"><img src="${item.image}" alt="${escapeHtml(item.name)}" loading="lazy"><span>${escapeHtml(item.badge)}</span></button>
      <div class="product-copy"><small>${escapeHtml(item.category)} · ★ ${item.rating}</small><button class="text-link" data-route="product-detail?id=${item.id}"><strong>${escapeHtml(item.name)}</strong></button><div class="price-row"><b>${money(item.price)}</b><del>${money(item.oldPrice)}</del></div></div>
    </article>`;
  }

  function personAvatar(item, extraClass = "") {
    const classes = ["avatar", item.image ? "avatar-photo" : item.tone ? `avatar-${item.tone}` : "", extraClass].filter(Boolean).join(" ");
    const content = item.image ? `<img src="${escapeHtml(item.image)}" alt="" loading="lazy">` : escapeHtml(item.initials || "");
    return `<span class="${classes}">${content}</span>`;
  }

  function designerCard(item) {
    return `<article class="designer-card card"><button class="designer-main" data-route="designer-detail?id=${item.id}">${personAvatar(item)}<span><small>${escapeHtml(item.city)} · ★ ${item.rating}</small><strong>${escapeHtml(item.name)}</strong><em>${escapeHtml(item.styles.join(" · "))}</em></span></button><div class="designer-foot"><span>${number(item.projects)} 个项目</span><button class="mini-btn" data-route="designer-detail?id=${item.id}">${t("more")}</button></div></article>`;
  }

  function loginView() {
    return `<main id="main-content" class="login-page">
      <section class="login-visual"><img src="assets/realistic/hero-living.webp" alt="暖色山景客厅"><div class="login-visual-copy"><p>ALMATY · 2026 COLLECTION</p><h2>Design. Match. Live.</h2><span>AI 设计与本地供应链组成一个可落地的家。</span></div></section>
      <section class="login-panel">
        <div class="login-inner"><div class="brand-lockup"><span class="brand-mark">N</span><div><strong>NOMAD HOME</strong><small>AI HOME COMMERCE</small></div></div>
        <div class="login-copy"><p class="eyebrow">CENTRAL ASIA EDITION</p><h1>空间灵感，<br>现在可以直接下单。</h1><p>浏览真实案例、生成 AI 方案，并从本地商家完成交付。</p></div>
        <div class="login-actions"><button class="auth-btn" data-action="login" data-role="consumer"><span class="auth-symbol">G</span><b>使用 Google 继续</b></button><button class="auth-btn dark" data-action="login" data-role="consumer"><span class="auth-symbol">M</span><b>使用 META 继续</b></button></div>
        <button class="secondary-link" data-action="open-role-sheet">以其他演示身份进入</button>
        <div class="language-row"><span>${icon("globe", 16)} 中亚语言适配</span><button data-action="locale">${store.getState().session.locale.toUpperCase()}</button></div>
        <small class="legal">继续即表示您同意演示版服务条款与隐私说明。此页面不连接真实账号。</small></div>
      </section>
    </main>`;
  }

  function topbar(route) {
    const state = store.getState();
    const unread = selectors.unreadCount(state);
    return `<header class="topbar">
      <button class="brand" data-route="${selectors.roleHome(state.session.role)}" aria-label="返回工作台"><span class="brand-mark">N</span><span class="brand-text">NOMAD HOME</span></button>
      <nav class="desktop-nav" aria-label="桌面主导航">${state.session.role === "consumer" ? [["home",t("home")],["cases",t("cases")],["ai-studio",t("ai")],["shop",t("shop")],["designers",t("designers")]].map(([id,label]) => `<button class="${route === id ? "active" : ""}" data-route="${id}">${escapeHtml(label)}</button>`).join("") : `<span class="workspace-label">${escapeHtml(roleLabels[state.session.role])} WORKSPACE</span>`}</nav>
      <div class="top-actions"><button class="icon-btn cart-top" data-route="cart" aria-label="购物清单">${icon("cart")}<span>${state.cart.reduce((sum,item)=>sum+item.quantity,0)}</span></button><button class="icon-btn" data-route="messages" aria-label="消息">${icon("message")}</button><button class="icon-btn" data-route="notifications" aria-label="通知">${icon("bell")}${unread ? `<i>${unread}</i>` : ""}</button><button class="role-chip" data-action="open-role-sheet">${state.session.role === "designer" ? personAvatar(data.designers[0], "avatar-mini") : `<span class="avatar avatar-mini">${escapeHtml(roleInitial(state.session.role))}</span>`}<span>${escapeHtml(roleLabels[state.session.role])}</span>${icon("more",16)}</button></div>
    </header>`;
  }

  const sideItems = {
    designer: [["designer-dashboard","chart","概览"],["designer-projects","spark","客户方案"],["designer-clients","users","客户"],["designer-earnings","wallet","佣金"],["designer-publish","plus","发布案例"],["designer-profile-edit","user","公开主页"]],
    merchant: [["merchant-dashboard","chart","概览"],["merchant-products","box","商品"],["merchant-orders","cart","子订单"],["merchant-billing","wallet","平台租金"],["merchant-analytics","chart","经营分析"]],
    agent: [["agent-dashboard","chart","区域概览"],["agent-leads","users","招商线索"],["agent-referrals","spark","推广邀请"],["agent-earnings","wallet","区域分成"],["agent-settlements","check","结算提现"],["agent-analytics","chart","区域分析"]],
    ops: [["ops-dashboard","chart","平台总览"],["ops-users","users","账号权限"],["ops-rules","settings","统一规则"],["ops-settlements","wallet","结算"],["ops-review","check","内容审核"],["ops-analytics","chart","全域数据"]]
  };

  function sideNav(role, route) {
    return `<aside class="side-nav"><div><p>${escapeHtml(roleLabels[role])}</p><small>${escapeHtml(roleDescriptions[role])}</small></div><nav>${sideItems[role].map(([id,ic,label]) => `<button class="${route===id?"active":""}" data-route="${id}">${icon(ic,19)}<span>${escapeHtml(label)}</span></button>`).join("")}</nav><button class="side-help" data-route="messages">${icon("message",18)}<span>联系平台支持</span></button></aside>`;
  }

  function bottomNav(route) {
    return `<nav class="bottom-nav" aria-label="移动端主导航">${[["home","home",t("home")],["ai-studio","spark",t("ai")],["shop","shop",t("shop")],["profile","user",t("profile")]].map(([id,ic,label]) => `<button class="${route===id?"active":""}" data-route="${id}">${icon(ic,19)}<span>${escapeHtml(label)}</span></button>`).join("")}</nav>`;
  }

  function homeView() {
    const featured = data.cases.slice(0,6);
    return `<section class="home-view">
      <section class="hero"><img src="assets/realistic/hero-living.webp" alt="阿拉木图山景暖棕灰客厅"><div class="hero-shade"></div><div class="hero-copy"><p>AI CURATED · ALMATY</p><h1>${escapeHtml(t("welcome"))}</h1><span>从一张房屋照片，到可下单的完整方案。</span><div>${button("探索案例","route:cases",{kind:"light"})}${button("上传房屋照片","route:ai-studio",{kind:"glass",icon:"spark"})}</div></div><div class="hero-meta"><span>168㎡</span><span>现代轻奢</span><span>12 件匹配商品</span></div></section>
      <section class="content-section"><div class="section-head"><div><p class="eyebrow">CURATED SPACES</p><h2>为中亚生活方式精选</h2></div><button class="text-arrow" data-route="cases">${t("viewAll")}${icon("arrow",17)}</button></div><div class="case-grid">${featured.map((item) => caseCard(item)).join("")}</div></section>
      <section class="ai-banner card"><div class="ai-orb">${icon("spark",32)}</div><div><p class="eyebrow">NOMAD AI STUDIO</p><h2>空间识别、风格生成与商品匹配，自动完成。</h2><p>上传实景照片，约 10 秒获得一套可落地、可调整、可直接加入清单的方案。</p></div>${button("开始 AI 设计","route:ai-studio",{icon:"upload"})}</section>
      <section class="content-section"><div class="section-head"><div><p class="eyebrow">SHOP THE LOOK</p><h2>把灵感带回家</h2></div><button class="text-arrow" data-route="shop">${t("viewAll")}${icon("arrow",17)}</button></div><div class="product-grid">${data.products.slice(0,5).map((item) => productCard(item)).join("")}</div></section>
      <section class="designer-feature"><div><p class="eyebrow">DESIGNER SERVICE</p><h2>需要更完整的全案？</h2><p>签约设计师使用同一套 AI 工具，为您的户型、预算和本地供应链定制方案。</p>${button("浏览设计师","route:designers",{kind:"light"})}</div><div class="designer-stack">${data.designers.slice(0,4).map((item) => `<button data-route="designer-detail?id=${item.id}" class="avatar avatar-photo" aria-label="${escapeHtml(item.name)}"><img src="${escapeHtml(item.image)}" alt="" loading="lazy"></button>`).join("")}<span>4.9<br><small>平均评分</small></span></div></section>
    </section>`;
  }

  function casesView() {
    const styles = ["全部", ...new Set(data.cases.map((item) => item.style))];
    const types = ["全部", ...new Set(data.cases.map((item) => item.type))];
    const filtered = data.cases.filter((item) => (ui.caseStyle === "全部" || item.style === ui.caseStyle) && (ui.caseType === "全部" || item.type === ui.caseType));
    return `${pageHead("空间灵感","效果图、全景和改造案例均绑定真实演示商品。",button("AI 设计同款","route:ai-studio",{icon:"spark"}))}
      <div class="filter-row"><div class="chip-scroll">${styles.map((item) => `<button class="chip ${ui.caseStyle===item?"active":""}" data-action="case-style" data-value="${escapeHtml(item)}">${escapeHtml(item)}</button>`).join("")}</div><div class="segmented">${types.map((item) => `<button class="${ui.caseType===item?"active":""}" data-action="case-type" data-value="${escapeHtml(item)}">${escapeHtml(item)}</button>`).join("")}</div></div>
      <div class="case-grid large">${filtered.map((item) => caseCard(item)).join("")}</div>`;
  }

  function caseDetailView(params) {
    const item = data.cases.find((entry) => entry.id === params.get("id")) || data.cases[0];
    const designer = data.designers.find((entry) => entry.id === item.designerId);
    const products = item.productIds.map((id) => selectors.product(id)).filter(Boolean);
    const saved = store.getState().favorites.includes(item.id);
    return `<button class="back-link" data-route="cases">${icon("back",18)}案例</button><section class="detail-hero"><img src="${item.image}" alt="${escapeHtml(item.title)}"><div class="detail-overlay"><div><p>${escapeHtml(item.city)} · ${escapeHtml(item.type)}</p><h1>${escapeHtml(item.title)}</h1><span>${item.area}㎡ · ${escapeHtml(item.rooms)} · ${escapeHtml(item.style)}</span></div><div><button class="round-action ${saved?"active":""}" data-action="favorite" data-id="${item.id}">${icon("heart")}</button><button class="round-action" data-route="panorama?id=${item.id}">${icon("globe")}</button></div></div></section>
      <div class="detail-layout"><article class="story card"><p class="eyebrow">DESIGN STORY</p><h2>在温润和克制之间，保留生活的尺度。</h2><p>${escapeHtml(item.story)}</p><div class="tag-row">${item.tags.map((tag) => `<span>${escapeHtml(tag)}</span>`).join("")}</div><dl><div><dt>空间</dt><dd>${escapeHtml(item.rooms)}</dd></div><div><dt>面积</dt><dd>${item.area}㎡</dd></div><div><dt>城市</dt><dd>${escapeHtml(item.city)}</dd></div><div><dt>风格</dt><dd>${escapeHtml(item.style)}</dd></div></dl></article>
      <aside class="designer-aside card">${personAvatar(designer)}<div><small>本案设计师 · ★ ${designer.rating}</small><h3>${escapeHtml(designer.name)}</h3><p>${escapeHtml(designer.bio)}</p></div>${button("查看主页",`route:designer-detail?id=${designer.id}`,{kind:"ghost"})}</aside></div>
      <section class="content-section"><div class="section-head"><div><p class="eyebrow">SHOP THIS SPACE</p><h2>本案使用的商品</h2></div>${button("整套加入清单",`bundle:${item.productIds.join(",")}`,{icon:"cart"})}</div><div class="product-grid">${products.map((product) => productCard(product)).join("")}</div></section>`;
  }

  function panoramaView(params) {
    const item = data.cases.find((entry) => entry.id === params.get("id")) || data.cases[1];
    return `<section class="panorama-page"><header><button class="round-action light" data-route="case-detail?id=${item.id}">${icon("back")}</button><div><small>拖动查看空间</small><strong>${escapeHtml(item.title)}</strong></div><button class="round-action light" data-action="panorama-reset">${icon("globe")}</button></header><div class="panorama-stage" data-panorama style="--pan-x:50%"><img src="${item.image}" alt="${escapeHtml(item.title)} 全景演示"><div class="panorama-hint">${icon("globe",18)}按住并左右拖动</div><button class="hotspot" style="left:32%;top:60%" data-route="product-detail?id=${item.productIds[0]}"><span>1</span><em>${escapeHtml(selectors.product(item.productIds[0]).name)}</em></button><button class="hotspot" style="left:68%;top:48%" data-route="product-detail?id=${item.productIds[1]}"><span>2</span><em>${escapeHtml(selectors.product(item.productIds[1]).name)}</em></button></div></section>`;
  }

  const aiStages = { idle: "等待上传", recognizing: "识别空间边界与采光", planning: "生成布局与材质方案", matching: "匹配本地在售商品", rendering: "渲染最终效果图", complete: "方案已完成" };

  function aiStudioView() {
    const state = store.getState();
    const ai = state.ai;
    if (ai.stage !== "idle") {
      const preview = ui.uploadPreview || "assets/realistic/ai-before.webp";
      return `${pageHead("AI 设计工作室","系统会自动识别房间、生成方案并匹配商品。",button("重新开始","reset-ai",{kind:"ghost"}))}<section class="ai-processing card"><div class="ai-preview"><img src="${preview}" alt="上传的房间"><span class="scan-line"></span><div class="corner top-left"></div><div class="corner top-right"></div><div class="corner bottom-left"></div><div class="corner bottom-right"></div></div><div class="ai-status"><div class="ai-orb large">${icon(ai.stage === "complete" ? "check" : "spark",34)}</div><p class="eyebrow">NOMAD AI</p><h2>${escapeHtml(aiStages[ai.stage])}</h2><p>${ai.stage === "complete" ? "空间、风格和商品清单已经准备完成。" : "请保持页面打开，所有步骤将在本地演示中自动完成。"}</p>${progress(ai.progress, "生成进度")}<ol class="step-list">${[["recognizing","空间识别"],["planning","布局与材质"],["matching","商品匹配"],["rendering","效果图生成"]].map(([id,label],index) => `<li class="${ai.progress >= [8,32,58,82][index] ? "done" : ""}"><span>${ai.progress >= [8,32,58,82][index] ? icon("check",15) : index+1}</span>${label}</li>`).join("")}</ol>${ai.stage === "complete" ? button("查看完整方案","route:ai-result",{icon:"arrow"}) : ""}</div></section>`;
    }
    return `${pageHead("AI 设计工作室","只需一张房屋照片，其余步骤自动完成。")}
      <section class="ai-upload-layout"><label class="upload-card card" for="ai-upload"><input id="ai-upload" type="file" accept="image/jpeg,image/png,image/webp" hidden><div class="upload-icon">${icon("camera",30)}</div><p class="eyebrow">UPLOAD YOUR SPACE</p><h2>上传房屋照片</h2><p>支持 JPG、PNG、WebP。建议拍摄完整墙面、地面和窗户。</p><span class="primary-btn fake-button">${icon("upload",18)}选择照片</span><small>照片仅在本设备预览，不会上传。</small></label>
      <div class="ai-guide"><div class="guide-image"><img src="assets/realistic/ai-before.webp" alt="空房拍摄示例"><span>拍摄示例</span></div><div><p class="eyebrow">AUTO WORKFLOW</p><h2>从识别到清单，约 10 秒。</h2><ul><li><span>01</span><div><strong>识别空间</strong><p>解析采光、边界和功能场景。</p></div></li><li><span>02</span><div><strong>生成方案</strong><p>应用中亚温润极简风格。</p></div></li><li><span>03</span><div><strong>匹配商品</strong><p>只使用平台可售商品形成清单。</p></div></li></ul><div class="style-selector"><small>首选风格</small><div>${["现代轻奢","自然现代","柔和极简"].map((style) => `<button class="chip ${ui.aiStyle===style?"active":""}" data-action="ai-style" data-value="${style}">${style}</button>`).join("")}</div></div>${button("使用示例房间演示","sample-ai",{kind:"ghost",icon:"spark"})}</div></div></section>`;
  }

  function aiResultView() {
    const products = ["p1","p2","p4","p5"].map(selectors.product);
    return `${pageHead("AI 方案 · 山景暖木客厅","空间尺度、风格和本地商品已匹配完成。",button("保存方案","save-plan",{kind:"ghost",icon:"heart"}) + button("整套加入清单",`bundle:${products.map((p)=>p.id).join(",")}`,{icon:"cart"}))}
      <section class="compare-card card" style="--compare:${ui.compare}%"><div class="compare-layer before"><img src="assets/realistic/ai-before.webp" alt="改造前空房"><span>改造前</span></div><div class="compare-layer after"><img src="assets/realistic/ai-after.webp" alt="AI改造后客厅"><span>AI 方案</span></div><input id="compare-range" type="range" min="10" max="90" value="${ui.compare}" aria-label="比较改造前后"><i></i></section>
      <div class="result-summary"><article class="card"><p class="eyebrow">SPACE INSIGHT</p><h3>54㎡ · 西南采光 · 3.1m 层高</h3><p>保留窗边通道，采用低矮家具扩大山景视野；暖石材与胡桃木控制在 2:1。</p><div class="tag-row"><span>现代轻奢</span><span>暖棕灰</span><span>适合家庭聚会</span></div></article><article class="card cost-card"><small>方案商品预估</small><strong>${money(products.reduce((sum,p)=>sum+p.price,0))}</strong><span>4 件商品 · 3 个商家 · 配送安装另计</span></article></div>
      <section class="content-section"><div class="section-head"><div><p class="eyebrow">MATCHED PRODUCTS</p><h2>方案购物清单</h2></div><span class="confidence">AI 匹配度 94%</span></div><div class="product-grid">${products.map((item)=>productCard(item)).join("")}</div></section>`;
  }

  function shopView() {
    const categories = ["全部", ...new Set(data.products.map((item)=>item.category))];
    const term = ui.search.trim().toLowerCase();
    const products = data.products.filter((item) => (ui.productCategory === "全部" || item.category === ui.productCategory) && (!term || `${item.name}${item.category}${item.material}`.toLowerCase().includes(term)));
    return `${pageHead("家居商城","所有商品对应已入驻商家，可用于 AI 和设计师方案。",button(t("cart"),"route:cart",{kind:"ghost",icon:"cart"}))}
      <div class="shop-tools"><label class="search-box">${icon("search",19)}<input id="shop-search" type="search" value="${escapeHtml(ui.search)}" placeholder="搜索家具、主材、灯具…"><kbd>⌘ K</kbd></label><div class="chip-scroll">${categories.map((item)=>`<button class="chip ${ui.productCategory===item?"active":""}" data-action="product-category" data-value="${item}">${item}</button>`).join("")}</div></div>
      ${products.length ? `<div class="product-grid large">${products.map((item)=>productCard(item)).join("")}</div>` : emptyState("没有找到相关商品","尝试更换分类或搜索关键词。",button("清除筛选","clear-shop",{kind:"ghost"}))}`;
  }

  function productDetailView(params) {
    const item = selectors.product(params.get("id")) || data.products[0];
    const merchant = selectors.merchant(item.merchantId);
    return `<button class="back-link" data-route="shop">${icon("back",18)}商城</button><section class="product-detail"><div class="product-gallery card"><img src="${item.image}" alt="${escapeHtml(item.name)}"><span>${escapeHtml(item.badge)}</span></div><div class="product-info"><p class="eyebrow">${escapeHtml(item.category)} · ${escapeHtml(merchant.name)}</p><h1>${escapeHtml(item.name)}</h1><div class="rating-line">${icon("star",17)} <b>${item.rating}</b><span>${item.reviews} 条评价</span><span>库存 ${item.stock}</span></div><div class="detail-price"><strong>${money(item.price)}</strong><del>${money(item.oldPrice)}</del></div><p class="product-lead">适配中亚住宅尺度与暖色材质体系，可直接用于 AI 方案和设计师清单。</p><dl class="spec-list"><div><dt>颜色</dt><dd>${escapeHtml(item.color)}</dd></div><div><dt>材质</dt><dd>${escapeHtml(item.material)}</dd></div><div><dt>规格</dt><dd>${escapeHtml(item.size)}</dd></div><div><dt>履约</dt><dd>${escapeHtml(merchant.city)} · ${escapeHtml(merchant.delivery)}</dd></div></dl><div class="quantity-row"><span>数量</span><div class="stepper"><button data-action="product-qty-minus">${icon("minus",16)}</button><b>${ui.productQuantity}</b><button data-action="product-qty-plus">${icon("plus",16)}</button></div></div><div class="detail-actions">${button("加入方案清单",`add-cart:${item.id}`,{icon:"cart"})}${button("咨询商家","route:chat?id=chat2",{kind:"ghost",icon:"message"})}</div><div class="merchant-note">${status("平台认证商家","success")}<span>平台不抽取订单交易佣金</span></div></div></section>
      <section class="content-section"><div class="section-head"><h2>搭配建议</h2></div><div class="product-grid">${data.products.filter((p)=>p.id!==item.id).slice(0,4).map((p)=>productCard(p)).join("")}</div></section>`;
  }

  function designersView() {
    const styles = ["全部", ...new Set(data.designers.flatMap((item) => item.styles))];
    const list = data.designers.filter((item)=>ui.designerStyle==="全部" || item.styles.includes(ui.designerStyle));
    return `${pageHead("签约设计师","使用平台 AI 工具制作方案，服务报价和佣金规则公开透明。")}<div class="chip-scroll filter-row">${styles.map((item)=>`<button class="chip ${ui.designerStyle===item?"active":""}" data-action="designer-style" data-value="${item}">${item}</button>`).join("")}</div><div class="designer-grid">${list.map(designerCard).join("")}</div>`;
  }

  function designerDetailView(params) {
    const item = data.designers.find((entry)=>entry.id===params.get("id")) || data.designers[0];
    const cases = item.caseIds.map((id)=>data.cases.find((entry)=>entry.id===id)).filter(Boolean);
    return `<button class="back-link" data-route="designers">${icon("back",18)}设计师</button><section class="designer-profile card">${personAvatar(item, "avatar-xl")}<div class="designer-profile-copy"><p>${escapeHtml(item.city)} · 平台签约设计师</p><h1>${escapeHtml(item.name)}</h1><div class="rating-line">${icon("star",17)}<b>${item.rating}</b><span>${item.projects} 个已完成项目</span></div><p>${escapeHtml(item.bio)}</p><div class="tag-row">${item.styles.map((style)=>`<span>${escapeHtml(style)}</span>`).join("")}</div></div><div class="designer-price"><small>全案服务起</small><strong>${money(item.price)}</strong><span>${escapeHtml(item.response)}</span>${button("预约设计服务",`route:booking?id=${item.id}`,{icon:"calendar"})}${button("先聊一聊","route:chat?id=chat1",{kind:"ghost",icon:"message"})}</div></section><section class="content-section"><div class="section-head"><div><p class="eyebrow">SELECTED WORK</p><h2>代表案例</h2></div></div><div class="case-grid">${cases.map((entry)=>caseCard(entry)).join("")}</div></section>`;
  }

  function bookingView(params) {
    const designer = data.designers.find((entry)=>entry.id===params.get("id")) || data.designers[0];
    return `${pageHead("预约设计服务","提交后设计师会在 2 小时内确认时间。")}<div class="form-layout"><form id="booking-form" class="card form-card" data-designer="${designer.id}"><div class="selected-designer">${personAvatar(designer)}<div><small>您正在预约</small><strong>${escapeHtml(designer.name)}</strong><span>${escapeHtml(designer.styles.join(" · "))}</span></div></div><label><span>希望沟通日期</span><input name="date" type="date" value="2026-08-08" required></label><fieldset><legend>时间段</legend><div class="choice-grid"><label><input type="radio" name="slot" value="10:00–11:00" checked><span>10:00–11:00</span></label><label><input type="radio" name="slot" value="14:00–15:00"><span>14:00–15:00</span></label><label><input type="radio" name="slot" value="19:00–20:00"><span>19:00–20:00</span></label></div></fieldset><label><span>空间与需求</span><textarea name="note" rows="5" placeholder="${escapeHtml(`例如：168㎡新房，希望客厅保留山景视线，预算约 ${money(12000000)}。`)}"></textarea></label><button class="primary-btn" type="submit">${icon("calendar",18)}确认预约</button></form><aside class="card service-summary"><p class="eyebrow">SERVICE SUMMARY</p><h2>全案设计服务</h2><ul><li>${icon("check",17)}1 对 1 需求沟通</li><li>${icon("check",17)}AI 户型识别与商品匹配</li><li>${icon("check",17)}完整效果图与购物清单</li><li>${icon("check",17)}两轮方案调整</li></ul><div><span>服务起价</span><strong>${money(designer.price)}</strong></div><small>本次仅提交预约，不会产生真实费用。</small></aside></div>`;
  }

  function favoritesView() {
    const state = store.getState();
    const cases = data.cases.filter((item)=>state.favorites.includes(item.id));
    return `${pageHead("我的收藏","保存的案例与灵感会在本设备保留。")}${cases.length ? `<div class="case-grid large">${cases.map((item)=>caseCard(item)).join("")}</div>` : emptyState("还没有收藏","从案例页保存喜欢的空间。",button("浏览案例","route:cases"))}`;
  }

  function cartView() {
    const state = store.getState();
    const details = selectors.cartDetails(state);
    if (!details.length) return `${pageHead("方案购物清单","按商家自动分组，支付后生成独立子订单。")}${emptyState("清单还是空的","从 AI 方案、案例或商城加入商品。",button("浏览商城","route:shop"))}`;
    const groups = new Map();
    details.forEach((line)=>{ if(!groups.has(line.product.merchantId)) groups.set(line.product.merchantId,[]); groups.get(line.product.merchantId).push(line); });
    const total = selectors.cartTotal(state);
    return `${pageHead("方案购物清单","商品已按供应商分组，结算时会自动拆单。",button("清空","clear-cart",{kind:"ghost"}))}<div class="cart-layout"><div class="cart-groups">${[...groups.entries()].map(([merchantId,lines])=>{const merchant=selectors.merchant(merchantId); return `<section class="cart-group card"><header><div><small>供应商</small><strong>${escapeHtml(merchant.name)}</strong></div>${status(merchant.delivery,"info")}</header>${lines.map((line)=>`<article class="cart-line"><img src="${line.product.image}" alt="${escapeHtml(line.product.name)}"><div><small>${escapeHtml(line.product.category)}</small><strong>${escapeHtml(line.product.name)}</strong><span>${money(line.product.price)}</span></div><div class="stepper"><button data-action="cart-minus" data-id="${line.productId}">${icon("minus",15)}</button><b>${line.quantity}</b><button data-action="cart-plus" data-id="${line.productId}">${icon("plus",15)}</button></div></article>`).join("")}</section>`;}).join("")}</div><aside class="cart-summary card"><p class="eyebrow">ORDER SUMMARY</p><div><span>商品小计</span><b>${money(total)}</b></div><div><span>配送与安装</span><b>结算时确认</b></div><div><span>平台交易佣金</span><b class="success-text">${money(0)}</b></div><hr><div class="total"><span>预计合计</span><strong>${money(total)}</strong></div>${button("确认选购","route:checkout",{icon:"arrow"})}<small>将生成 ${groups.size} 个商家子订单</small></aside></div>`;
  }

  function checkoutView() {
    const state = store.getState();
    if (!state.cart.length) return cartView();
    const total = selectors.cartTotal(state);
    const merchantCount = new Set(selectors.cartDetails(state).map((line)=>line.product.merchantId)).size;
    return `${pageHead("确认订单","核对地址和支付方式后完成模拟支付。")}<div class="checkout-layout"><div class="checkout-main"><section class="card checkout-card"><header><span>${icon("pin",20)}</span><div><small>配送地址</small><strong>${escapeHtml(ui.address)}</strong><p>+7 777 118 2026 · Amina K.</p></div><button class="mini-btn" data-action="toggle-address">更换</button></header></section><section class="card checkout-card"><header><span>${icon("wallet",20)}</span><div><small>支付方式</small><strong>${escapeHtml(ui.paymentMethod)}</strong><p>支持国际银行卡与本地支付演示</p></div><button class="mini-btn" data-action="toggle-payment">更换</button></header></section><section class="card order-preview"><h3>拆单预览</h3><p>本次订单将按商品所属商家自动拆分。</p>${data.merchants.filter((m)=>selectors.cartDetails(state).some((line)=>line.product.merchantId===m.id)).map((m)=>`<div><span class="avatar avatar-mini">${m.name.slice(0,1)}</span><span><strong>${escapeHtml(m.name)}</strong><small>${selectors.cartDetails(state).filter((line)=>line.product.merchantId===m.id).length} 件商品 · ${m.delivery}</small></span>${status("独立履约","neutral")}</div>`).join("")}</section></div><aside class="cart-summary card"><p class="eyebrow">PAYMENT</p><div><span>商品合计</span><b>${money(total)}</b></div><div><span>商家子订单</span><b>${merchantCount} 个</b></div><div><span>平台抽成</span><b class="success-text">0%</b></div><hr><div class="total"><span>应付</span><strong>${money(total)}</strong></div>${button("立即支付","pay-order",{icon:"wallet"})}<small>点击后仅生成本地演示订单</small></aside></div>`;
  }

  function paymentSuccessView(params) {
    const id = params.get("id") || store.getState().orders[0]?.id;
    const order = store.getState().orders.find((item)=>item.id===id) || store.getState().orders[0];
    return `<section class="success-page"><div class="success-icon">${icon("check",38)}</div><p class="eyebrow">PAYMENT COMPLETE</p><h1>支付成功</h1><p>主订单已按供应商自动拆分，商家将分别完成备货、配送和安装。</p><div class="success-order card"><div><span>主订单</span><strong>${escapeHtml(order.id)}</strong></div><div><span>支付金额</span><strong>${money(order.total)}</strong></div><div><span>子订单</span><strong>${order.suborders.length} 个</strong></div></div><div>${button("查看订单",`route:order-detail?id=${order.id}`,{icon:"box"})}${button("返回首页","route:home",{kind:"ghost"})}</div></section>`;
  }

  function ordersView() {
    const orders = store.getState().orders;
    return `${pageHead("我的订单","主订单与不同商家的履约进度分层展示。")}<div class="order-list">${orders.map((order)=>`<article class="order-card card"><header><div><small>${escapeHtml(order.createdAt)}</small><strong>${escapeHtml(order.id)}</strong></div>${status(order.status,order.status==="已支付"?"success":"info")}</header><div class="order-images">${order.items.slice(0,4).map((line)=>{const p=selectors.product(line.productId);return `<img src="${p.image}" alt="${escapeHtml(p.name)}">`;}).join("")}</div><footer><div><span>${order.items.length} 件商品 · ${order.suborders.length} 个商家</span><strong>${money(order.total)}</strong></div><button class="ghost-btn" data-route="order-detail?id=${order.id}">查看详情${icon("arrow",16)}</button></footer></article>`).join("")}</div>`;
  }

  function orderDetailView(params) {
    const order = store.getState().orders.find((item)=>item.id===params.get("id")) || store.getState().orders[0];
    return `<button class="back-link" data-route="orders">${icon("back",18)}订单</button>${pageHead(order.id,"每个商家只处理自己的商品和履约状态。",status(order.status,"success"))}<section class="order-overview card"><div><span>支付金额</span><strong>${money(order.total)}</strong></div><div><span>配送地址</span><strong>${escapeHtml(order.address)}</strong></div><div><span>支付方式</span><strong>${escapeHtml(order.payment)}</strong></div></section><div class="suborder-list">${order.suborders.map((sub)=>{const m=selectors.merchant(sub.merchantId); const items=sub.itemIds.map(selectors.product); return `<article class="suborder card"><header><div><small>${escapeHtml(sub.id)}</small><h3>${escapeHtml(m.name)}</h3></div>${status(sub.status,sub.progress>60?"success":"info")}</header>${progress(sub.progress,sub.eta)}<div class="suborder-items">${items.map((p)=>`<div><img src="${p.image}" alt="${escapeHtml(p.name)}"><span><strong>${escapeHtml(p.name)}</strong><small>${money(p.price)}</small></span></div>`).join("")}</div><footer><span>${icon("message",16)}由 ${escapeHtml(m.city)} 商家独立履约</span><button class="mini-btn" data-route="chat?id=chat2">联系商家</button></footer></article>`;}).join("")}</div>`;
  }

  function profileView() {
    const state = store.getState();
    return `<section class="profile-hero"><div class="avatar avatar-xl avatar-sage">AK</div><div><p>消费者账号</p><h1>Amina K.</h1><span>Almaty · ${state.session.currency} · ${state.session.locale.toUpperCase()}</span></div><button class="ghost-btn" data-route="settings">${icon("settings",18)}设置</button></section><div class="profile-metrics">${metric("收藏",String(state.favorites.length),"空间案例")}${metric("进行中",String(state.orders.filter((o)=>o.status!=="已完成").length),"订单")}${metric("预约",String(state.bookings.length),"设计服务")}</div><section class="profile-menu card">${[["orders","box","我的订单","查看主订单与拆单履约"],["favorites","heart","收藏灵感","保存的案例和方案"],["messages","message","即时沟通","设计师、商家和平台"],["notifications","bell","通知中心","订单、方案和权限提醒"],["settings","settings","偏好设置","语言、币种和数据重置"]].map(([route,ic,title,sub])=>`<button data-route="${route}">${icon(ic,20)}<span><strong>${title}</strong><small>${sub}</small></span>${icon("arrow",18)}</button>`).join("")}</section><section class="role-promo card"><div><p class="eyebrow">BUSINESS WORKSPACES</p><h2>切换身份演示完整平台</h2><p>设计师、商家、代理商与运营后台共享订单、商品和结算逻辑。</p></div>${button("切换演示身份","open-role-sheet",{kind:"ghost"})}</section>`;
  }

  function settingsView() {
    const state = store.getState();
    return `${pageHead("偏好设置","语言、演示身份和本地数据。")}<section class="settings-list card"><div class="setting-row"><div>${icon("globe",20)}<span><strong>界面语言</strong><small>验证中亚多语言长文本布局</small></span></div><div class="segmented">${i18n.supportedLocales.map((locale)=>`<button class="${state.session.locale===locale?"active":""}" data-action="set-locale" data-value="${locale}">${i18n.localeMeta[locale].label}</button>`).join("")}</div></div><div class="setting-row"><div>${icon("wallet",20)}<span><strong>价格与币种</strong><small>当前区域：Kazakhstan</small><small>固定演示汇率：1 USD = 500 KZT；商品、订单与结算金额仍以 KZT 保存。</small></span></div><div class="segmented" role="group" aria-label="价格与币种">${Object.values(data.currencies).map((currency)=>`<button class="${state.session.currency===currency.code?"active":""}" type="button" data-action="set-currency" data-value="${currency.code}" aria-pressed="${state.session.currency===currency.code}">${currency.code} · ${currency.symbol}</button>`).join("")}</div></div><div class="setting-row"><div>${icon("user",20)}<span><strong>演示身份</strong><small>${escapeHtml(roleLabels[state.session.role])}</small></span></div><button class="mini-btn" data-action="open-role-sheet">切换</button></div><div class="setting-row danger"><div>${icon("settings",20)}<span><strong>重置演示数据</strong><small>清除收藏、购物车、订单和后台操作</small></span></div><button class="mini-btn" data-action="reset-demo">重置</button></div></section>`;
  }

  function notificationsView() {
    const state = store.getState();
    return `${pageHead("通知中心","订单、AI方案、消息与权限状态。",button("全部已读","mark-all",{kind:"ghost"}))}<div class="notification-list">${state.notifications.map((item)=>`<button class="notification card ${item.read?"":"unread"}" data-action="mark-notification" data-id="${item.id}"><span class="notification-dot ${item.tone}"></span><span><strong>${escapeHtml(item.title)}</strong><p>${escapeHtml(item.body)}</p><small>${escapeHtml(item.createdAt)}</small></span>${icon("arrow",18)}</button>`).join("")}</div>`;
  }

  function messagesView() {
    return `${pageHead("即时沟通","设计方案、商品和订单链接可以在会话中共享。")}<div class="conversation-list">${data.conversations.map((item)=>`<button class="conversation card" data-route="chat?id=${item.id}">${personAvatar(item, "avatar-mini")}<span><small>${escapeHtml(item.role)}</small><strong>${escapeHtml(item.name)}</strong><p>${escapeHtml(item.preview)}</p></span><span><time>${escapeHtml(item.time)}</time>${item.unread?`<i>${item.unread}</i>`:""}</span></button>`).join("")}</div>`;
  }

  function chatView(params) {
    const chatId = params.get("id") || "chat1";
    const conversation = data.conversations.find((item)=>item.id===chatId) || data.conversations[0];
    const messages = store.getState().messages[chatId] || [];
    return `<section class="chat-page"><header><button class="round-action" data-route="messages">${icon("back")}</button>${personAvatar(conversation, "avatar-mini")}<div><strong>${escapeHtml(conversation.name)}</strong><small>${escapeHtml(conversation.role)} · 在线</small></div><button class="round-action">${icon("more")}</button></header><div class="chat-body"><div class="chat-day">今天</div>${messages.map((message)=>`<div class="bubble ${message.from === "me" ? "mine" : "theirs"}"><p ${message.from === "me" ? "translate=\"no\"" : ""}>${escapeHtml(message.text)}</p><small>${escapeHtml(message.time)}</small></div>`).join("")}</div><form id="chat-form" class="chat-input" data-chat="${chatId}"><button type="button" aria-label="添加附件">${icon("plus")}</button><label><span class="sr-only">输入消息</span><input name="message" autocomplete="off" placeholder="输入消息…" required></label><button class="send-btn" type="submit">${icon("arrow")}</button></form></section>`;
  }

  function workspaceHead(title, subtitle, action) {
    return pageHead(title, subtitle, action || `<span class="live-badge"><i></i>演示数据已同步</span>`);
  }

  function designerDashboardView() {
    const projects = data.dashboard.designerProjects;
    return `${workspaceHead("下午好，Aigerim","3 个项目需要关注，今日有 2 条新消息。",button("新建设计方案","route:designer-projects",{icon:"plus"}))}<div class="metric-grid">${metric("本月成交",money(6840000),"较上月 +18%","accent")}${metric("待结算佣金",money(547200),"12 笔订单")}${metric("活跃客户","18","3 个等待反馈")}${metric("方案转化率","31.6%","行业前 12%")}</div><div class="workspace-grid"><section class="card panel"><div class="panel-head"><h2>进行中的方案</h2><button data-route="designer-projects">全部${icon("arrow",16)}</button></div><div class="project-list">${projects.map((p)=>`<button data-route="designer-project?id=${p.id}"><img src="${p.image}" alt="${escapeHtml(p.title)}"><span><small>${escapeHtml(p.client)} · ${escapeHtml(p.updated)}</small><strong>${escapeHtml(p.title)}</strong>${progress(p.progress,p.stage)}</span></button>`).join("")}</div></section><section class="card panel"><div class="panel-head"><h2>收益趋势</h2><span>近 6 个月</span></div>${barChart([38,52,46,68,72,86],["3月","4月","5月","6月","7月","8月"])}<div class="panel-note">${icon("spark",18)}AI 方案商品转化贡献了本月 64% 佣金</div></section></div>`;
  }

  function designerProjectsView() {
    return `${workspaceHead("客户方案","所有方案自动关联消费者账号和商品清单。",button("发布案例","route:designer-publish",{icon:"plus"}))}<div class="project-table card"><header><span>项目</span><span>阶段</span><span>预算</span><span>更新</span></header>${data.dashboard.designerProjects.map((p)=>`<button data-route="designer-project?id=${p.id}"><span class="project-name"><img src="${p.image}" alt=""><span><strong>${escapeHtml(p.title)}</strong><small>${escapeHtml(p.client)}</small></span></span><span>${status(p.stage,p.progress>70?"success":"info")}</span><b>${money(p.budget)}</b><small>${escapeHtml(p.updated)}</small></button>`).join("")}</div>`;
  }

  function designerProjectView(params) {
    const project = data.dashboard.designerProjects.find((p)=>p.id===params.get("id")) || data.dashboard.designerProjects[0];
    return `<button class="back-link" data-route="designer-projects">${icon("back",18)}客户方案</button>${workspaceHead(project.title,`${project.client} · 预算 ${money(project.budget)}`,button("同步给客户","sync-project",{icon:"check"}))}<div class="project-detail-grid"><section class="card project-canvas"><img src="${project.image}" alt="${escapeHtml(project.title)}"><div class="canvas-toolbar"><button>${icon("spark",17)}风格</button><button>${icon("box",17)}商品</button><button>${icon("more",17)}调整</button></div></section><aside class="card project-steps"><h3>方案进度</h3>${progress(project.progress,project.stage)}<ol><li class="done"><span>${icon("check",14)}</span>需求与户型确认</li><li class="done"><span>${icon("check",14)}</span>AI 空间识别</li><li class="done"><span>${icon("check",14)}</span>效果图生成</li><li class="active"><span>4</span>客户确认与调整</li><li><span>5</span>商品清单下单</li></ol><button class="ghost-btn" data-route="chat?id=chat1">${icon("message",17)}联系客户</button></aside></div><section class="content-section"><div class="section-head"><h2>已匹配商品</h2><span class="confidence">预计佣金 ${money(312000)}</span></div><div class="product-grid">${data.products.slice(0,4).map((p)=>productCard(p,true)).join("")}</div></section>`;
  }

  function designerClientsView() {
    const clients = data.dashboard.designerClients;
    return `${workspaceHead("客户管理","集中查看沟通、方案和订单状态。")}<div class="client-grid">${clients.map((c)=>`<article class="client-card card"><div><span class="avatar">${c.initials}</span><span><strong>${c.name}</strong><small>${c.project}</small></span>${status(c.stage,"info")}</div><p>${c.value?`预计商品金额 ${money(c.value)}`:"尚未建立预算"}</p><div><button class="mini-btn" data-route="chat?id=chat1">沟通</button><button class="mini-btn" data-route="designer-projects">查看方案</button></div></article>`).join("")}</div>`;
  }

  function designerEarningsView() {
    const rows = data.dashboard.designerCommissions.map((item) => [item.orderId, item.merchant, item.content, money(item.amount), item.status]);
    return `${workspaceHead("佣金收益","佣金比例由平台统一配置，设计师无权单独修改。",button("导出明细","export-demo",{kind:"ghost"}))}<div class="metric-grid">${metric("可提现",money(327400),"已过冻结期","accent")}${metric("待结算",money(547200),"12 笔订单")}${metric("本月已结算",money(486000),"8 笔订单")}${metric("统一佣金比例","8%","平台规则")}</div><section class="card data-panel"><div class="panel-head"><h2>佣金明细</h2><span>2026年8月</span></div>${table(rows,["关联订单","商家","内容","佣金","状态"])}</section>`;
  }

  function designerPublishView() {
    const published = store.getState().publishedCases;
    return `${workspaceHead("发布案例","案例发布后进入平台内容审核。")}<div class="form-layout"><form id="publish-form" class="card form-card"><label><span>案例标题</span><input name="title" required placeholder="例如：Medeu 山景公寓"></label><label><span>设计风格</span><select name="style"><option>现代轻奢</option><option>自然现代</option><option>柔和极简</option><option>国际轻奢</option></select></label><label><span>案例说明</span><textarea rows="5" placeholder="说明空间、材质、预算和设计策略"></textarea></label><div class="upload-mini">${icon("upload",24)}<span><strong>上传效果图或视频</strong><small>DEMO 使用现有案例素材</small></span></div><button class="primary-btn" type="submit">${icon("plus",17)}提交审核</button></form><aside class="card panel"><h3>最近提交</h3>${published.length?published.map((p)=>`<div class="simple-row"><span><strong>${escapeHtml(p.title)}</strong><small>${escapeHtml(p.style)} · ${p.createdAt}</small></span>${status(p.status,"warning")}</div>`).join(""):`<p class="muted">尚未提交新案例。</p>`}</aside></div>`;
  }

  function designerProfileEditView() {
    return `${workspaceHead("公开主页维护","客户将在设计师列表和方案中看到这些信息。")}<form class="card profile-editor" id="profile-form"><div class="profile-edit-head">${personAvatar(data.designers[0], "avatar-xl")}<button type="button" class="mini-btn">更换头像</button></div><div class="form-grid"><label><span>显示名称</span><input value="Aigerim S."></label><label><span>所在城市</span><input value="Almaty"></label><label class="wide"><span>个人简介</span><textarea rows="4">擅长以天然材料和克制细节连接国际极简与中亚家庭生活。</textarea></label><label><span>全案服务起价</span><input value="480000"></label><label><span>平均回复时间</span><input value="12 分钟"></label></div><button class="primary-btn" type="submit">保存主页</button></form>`;
  }

  function merchantDashboardView() {
    const merchantState=store.getState().merchant;
    return `${workspaceHead("Arman Living 商家中心","免费体验期剩余 12 天，3 个子订单需要处理。",button("上传商品","route:merchant-product-edit",{icon:"plus"}))}<div class="metric-grid">${metric("本月成交",money(18640000),"28 个子订单","accent")}${metric("待履约","3","1 个今日配送")}${metric("在售 SKU",String(Object.values(merchantState.productStatus).filter(Boolean).length+merchantState.imported),"商品状态正常")}${metric("平台租金",merchantState.rentPaid?"已续费":"12天到期",merchantState.rentPaid?"年度服务":"体验期")}</div><div class="workspace-grid"><section class="card panel"><div class="panel-head"><h2>待处理子订单</h2><button data-route="merchant-orders">全部${icon("arrow",16)}</button></div>${store.getState().orders.flatMap((order)=>order.suborders).slice(0,4).map((sub)=>{const m=selectors.merchant(sub.merchantId);return `<button class="order-row" data-route="merchant-order?id=${sub.id}"><span><small>${sub.id} · ${m.name}</small><strong>${sub.itemIds.length} 件商品</strong></span>${status(store.getState().merchant.orderStatus[sub.id]||sub.status,"info")}${icon("arrow",16)}</button>`;}).join("")}</section><section class="card panel"><div class="panel-head"><h2>商品曝光</h2><span>近 7 天</span></div>${barChart([58,72,66,82,74,92,88],["周三","周四","周五","周六","周日","周一","今天"])}<div class="panel-note">${icon("spark",18)}AI 方案带来的商品访问占 42%</div></section></div>`;
  }

  function merchantProductsView() {
    const state=store.getState();
    return `${workspaceHead("商品管理",`在售 ${Object.values(state.merchant.productStatus).filter(Boolean).length+state.merchant.imported} 个 SKU。`,button("批量导入","route:merchant-import",{kind:"ghost",icon:"upload"})+button("新建商品","route:merchant-product-edit",{icon:"plus"}))}<div class="product-admin-grid">${data.products.filter((p)=>p.merchantId==="m1").map((p)=>{const active=state.merchant.productStatus[p.id];return `<article class="admin-product card"><img src="${p.image}" alt="${escapeHtml(p.name)}"><div><small>${escapeHtml(p.category)} · 库存 ${p.stock}</small><strong>${escapeHtml(p.name)}</strong><span>${money(p.price)}</span></div><div>${status(active?"在售":"已下架",active?"success":"neutral")}<button class="switch ${active?"on":""}" data-action="toggle-product" data-id="${p.id}" aria-label="切换上下架"><i></i></button></div></article>`;}).join("")}</div>`;
  }

  function merchantProductEditView() {
    const meta = currencyMeta();
    return `${workspaceHead("新建商品","创建的 SKU 可被 AI 和设计师方案匹配。")}<form id="product-form" class="card form-card wide-form"><div class="product-upload"><img src="assets/realistic/product-sofa.webp" alt="商品图示例"><button type="button" class="mini-btn">更换图片</button></div><div class="form-grid"><label class="wide"><span>商品名称</span><input required value="Ayla 弧形三人沙发"></label><label><span>分类</span><select><option>家具</option><option>主材</option><option>灯具</option><option>软装</option></select></label><label><span>价格（${meta.code}）</span><input type="number" step="${meta.fractionDigits?"0.01":"1"}" value="${currencyInputValue(1280000)}"></label><label><span>库存</span><input type="number" value="12"></label><label><span>交付周期</span><input value="3–5天"></label><label><span>颜色</span><input value="燕麦米"></label><label><span>材质</span><input value="羊毛混纺"></label><label class="wide"><span>商品说明</span><textarea rows="4">适合大尺度客厅的低靠背弧形沙发，保留窗景视线。</textarea></label></div><button class="primary-btn" type="submit">保存并上架</button></form>`;
  }

  function merchantImportView() {
    const imported=store.getState().merchant.imported;
    return `${workspaceHead("Excel 批量导入","使用标准模板批量创建商品 SKU。",button("下载模板","export-demo",{kind:"ghost"}))}<section class="import-card card"><div class="upload-icon">${icon("upload",30)}</div><h2>拖入商品表格</h2><p>支持 XLSX / CSV，自动校验分类、价格、库存、图片链接和规格字段。</p><button class="primary-btn" data-action="import-products">选择演示表格</button><small>演示不会读取真实文件，将模拟导入 24 个 SKU。</small></section>${imported?`<section class="card import-result"><div class="success-icon small">${icon("check",24)}</div><div><h3>最近导入完成</h3><p>${imported} 个 SKU 已创建，22 个直接上架，2 个等待补充图片。</p></div>${button("查看商品","route:merchant-products",{kind:"ghost"})}</section>`:""}`;
  }

  function merchantOrdersView() {
    const state=store.getState();
    const subs=state.orders.flatMap((order)=>order.suborders.map((sub)=>({...sub,parent:order.id}))).filter((sub)=>sub.merchantId==="m1" || sub.merchantId==="m3");
    return `${workspaceHead("子订单管理","商家只接收属于自己的商品订单。")}<div class="project-table order-admin card"><header><span>子订单</span><span>状态</span><span>商品</span><span>预计交付</span></header>${subs.map((sub)=>`<button data-route="merchant-order?id=${sub.id}"><span><strong>${escapeHtml(sub.id)}</strong><small>主订单 ${escapeHtml(sub.parent)}</small></span><span>${status(state.merchant.orderStatus[sub.id]||sub.status,"info")}</span><b>${sub.itemIds.length} 件</b><small>${escapeHtml(sub.eta)}</small></button>`).join("")}</div>`;
  }

  function merchantOrderView(params) {
    const state=store.getState(); let found;
    for(const order of state.orders){const sub=order.suborders.find((item)=>item.id===params.get("id"));if(sub){found={sub,order};break;}}
    found=found||{sub:state.orders[0].suborders[0],order:state.orders[0]};
    const current=state.merchant.orderStatus[found.sub.id]||found.sub.status;
    return `<button class="back-link" data-route="merchant-orders">${icon("back",18)}子订单</button>${workspaceHead(found.sub.id,`来自主订单 ${found.order.id}`,status(current,"info"))}<div class="order-admin-detail"><section class="card panel"><h2>商品清单</h2>${found.sub.itemIds.map((id)=>{const p=selectors.product(id);return `<div class="cart-line"><img src="${p.image}" alt="${escapeHtml(p.name)}"><div><small>${p.category}</small><strong>${escapeHtml(p.name)}</strong><span>${money(p.price)}</span></div><b>×1</b></div>`;}).join("")}</section><aside class="card fulfillment"><h3>推进履约</h3><p>每次更新会同步到消费者订单详情。</p>${["等待接单","备货中","备货完成","配送中","安装中","已完成"].map((s,index)=>`<button class="${current===s?"active":""}" data-action="suborder-status" data-id="${found.sub.id}" data-status="${s}" data-progress="${[12,28,48,72,88,100][index]}"><span>${current===s?icon("check",14):index+1}</span>${s}</button>`).join("")}</aside></div>`;
  }

  function merchantBillingView() {
    const paid=store.getState().merchant.rentPaid;
    const history = data.dashboard.billingHistory.map((item, index) => [item.date, item.plan, money(item.amount), index === 0 && paid ? "已结束" : item.status]);
    return `${workspaceHead("平台租金","平台唯一收入来源，不收取订单交易抽成。")}${paid?`<section class="success-card card"><div class="success-icon">${icon("check",32)}</div><div><p class="eyebrow">ANNUAL PLAN ACTIVE</p><h2>年度服务已开通</h2><p>有效期至 2027年8月4日，全部商家权限正常。</p></div></section>`:`<section class="billing-hero card"><div><p class="eyebrow">FREE TRIAL</p><h2>免费体验剩余 12 天</h2><p>体验期结束后选择月付或年付，付款成功自动续期开通全部权限。</p>${progress(60,"体验期进度")}</div><div class="plan-card"><span>年度方案</span><strong>${money(7200000)}</strong><small>相当于 ${money(600000)} / 月</small><ul><li>${icon("check",15)}商品无限上架</li><li>${icon("check",15)}订单与 IM</li><li>${icon("check",15)}AI 方案匹配</li></ul><button class="primary-btn" data-action="pay-rent">开通年度服务</button></div></section>`}<section class="card data-panel"><div class="panel-head"><h2>缴费记录</h2></div>${table(history,["开始日期","方案","金额","状态"])}</section>`;
  }

  function merchantAnalyticsView() { return analyticsView("店铺经营分析",["访客","商品曝光","加购率","成交额"],["18,420","126,800","12.4%",money(18640000)]); }

  function agentDashboardView() {
    return `${workspaceHead("Almaty 区域运营","本月新增 12 家商家，租金分成保持增长。",button("新增招商线索","route:agent-leads",{icon:"plus"}))}<div class="metric-grid">${metric("区域付费商家","128","本月 +12","accent")}${metric("本月租金收入",money(92160000),"平台统一计费")}${metric("预计区域分成",money(16588800),"统一比例 18%")}${metric("活跃设计师","84","本月 +7")}</div><div class="workspace-grid"><section class="card panel"><div class="panel-head"><h2>招商进度</h2><button data-route="agent-leads">全部${icon("arrow",16)}</button></div>${store.getState().agent.leads.slice(0,4).map((lead)=>`<div class="lead-row"><span><small>${escapeHtml(lead.city)} · ${escapeHtml(lead.contact)}</small><strong>${escapeHtml(lead.company)}</strong></span>${status(lead.stage,"info")}<b>${money(lead.value)}</b></div>`).join("")}</section><section class="card panel"><div class="panel-head"><h2>区域增长</h2><span>近 6 个月</span></div>${barChart([34,44,52,61,73,86],["3月","4月","5月","6月","7月","8月"])}<div class="panel-note">${icon("spark",18)}线上推广贡献 31% 新增商家</div></section></div>`;
  }

  function agentLeadsView() {
    const leads=store.getState().agent.leads;
    return `${workspaceHead("招商线索","跟踪商家从接触、审核、体验到付费的全过程。",button("新建线索","open-lead-form",{icon:"plus"}))}<div class="lead-board">${["新线索","资料审核","体验中","待签约"].map((stage)=>`<section class="lead-column"><header><strong>${stage}</strong><span>${leads.filter((l)=>l.stage===stage).length}</span></header>${leads.filter((l)=>l.stage===stage).map((lead)=>`<article class="lead-card card"><small>${escapeHtml(lead.city)}</small><h3>${escapeHtml(lead.company)}</h3><p>联系人：${escapeHtml(lead.contact)}</p><div><span>${money(lead.value)}</span><em>${escapeHtml(lead.next)}</em></div></article>`).join("") || `<div class="empty-column">暂无</div>`}</section>`).join("")}</div>`;
  }

  function agentReferralsView() {
    const copied=store.getState().agent.copiedReferral;
    return `${workspaceHead("推广邀请","通过专属邀请链接追踪线上招商与长期营销分佣。")}<section class="referral-card card"><div><p class="eyebrow">YOUR PARTNER LINK</p><h2>邀请本地商家加入 NOMAD HOME</h2><p>成功入驻并持续缴纳平台租金后，推广人按统一规则获得长期营销分佣。</p><div class="referral-link"><code>nomadhome.demo/join/ALM-2048</code><button data-action="copy-referral">${copied?icon("check",17):icon("plus",17)}${copied?"已复制":"复制"}</button></div></div><div class="qr-demo"><i></i><span>ALM-2048</span></div></section><div class="metric-grid three">${metric("链接访问","2,860","近30天")}${metric("提交资料","126","转化 4.4%")}${metric("付费商家","18","持续分佣")}</div>`;
  }

  function agentEarningsView() {
    const rows = data.dashboard.agentEarnings.map((item) => [item.source, String(item.merchants), money(item.income), item.rate, money(item.earnings)]);
    return `${workspaceHead("区域分成","所有比例由平台统一配置，数据按月自动结算。")}<div class="metric-grid">${metric("本月预计",money(16588800),"租金分成","accent")}${metric("营销分佣",money(3240000),"线上拉新")}${metric("待结算",money(12860000),"8月31日")}${metric("统一分成比例","18%","区域租金")}</div><section class="card data-panel">${table(rows,["来源","付费商家","租金收入","比例","预计收益"])}</section>`;
  }

  function agentSettlementsView() {
    const requested=store.getState().agent.withdrawalRequested;
    const rows = data.dashboard.agentSettlements.map((item, index) => [item.id, item.period, money(item.amount), index === 0 && requested ? "提现中" : item.status]);
    return `${workspaceHead("结算与提现","周期结算后可申请提现，完整明细留存。")}<section class="settlement-hero card"><div><small>可提现余额</small><strong>${money(8420000)}</strong><span>最近结算：2026年7月31日</span></div>${requested?status("提现审核中","warning"):button("申请提现","withdraw",{icon:"wallet"})}</section><section class="card data-panel">${table(rows,["结算单","周期","金额","状态"])}</section>`;
  }

  function agentAnalyticsView() { return analyticsView("区域数据分析",["消费者","入驻商家","签约设计师","月租金"],["48,260","146","84",money(92160000)]); }

  function opsDashboardView() {
    const pending=Object.values(store.getState().ops.reviews).filter((v)=>v==="待审核").length;
    return `${workspaceHead("平台运营总览","全域用户、商家、订单、租金与结算状态。",button("运行月度结算","run-settlement",{icon:"wallet"}))}<div class="metric-grid">${metric("注册用户","248,620","本月 +8.4%","accent")}${metric("付费商家","1,284","月度 / 年度租金")}${metric("本月租金收入",money(924480000),"平台唯一收入")}${metric("待审核内容",String(pending),"案例与商品")}</div><div class="workspace-grid"><section class="card panel"><div class="panel-head"><h2>全域增长</h2><span>近 6 个月</span></div>${barChart([42,51,58,66,78,91],["3月","4月","5月","6月","7月","8月"])}<div class="panel-note">${icon("spark",18)}AI 设计完成率 92.6%</div></section><section class="card panel"><div class="panel-head"><h2>需要处理</h2></div>${[["内容审核",pending,"ops-review"],["账号权限",3,"ops-users"],["待执行结算",1,"ops-settlements"],["商家体验到期",18,"ops-users"]].map(([label,count,route])=>`<button class="task-row" data-route="${route}"><span>${label}</span><b>${count}</b>${icon("arrow",16)}</button>`).join("")}</section></div>`;
  }

  function opsUsersView() {
    const state=store.getState();
    return `${workspaceHead("账号与权限","开通或暂停商家、设计师和代理商权限。")}<div class="project-table user-table card"><header><span>账号</span><span>角色</span><span>区域</span><span>权限</span></header>${data.dashboard.users.map((user)=>{const current=state.ops.userStatus[user.id]||user.status;return `<div><span><strong>${escapeHtml(user.name)}</strong><small>${escapeHtml(user.plan)}</small></span><b>${escapeHtml(user.role)}</b><small>${escapeHtml(user.region)}</small><span><span>${status(current,current==="暂停"?"warning":"success")}</span><button class="switch ${current!=="暂停"?"on":""}" data-action="toggle-user" data-id="${user.id}"><i></i></button></span></div>`;}).join("")}</div>`;
  }

  function opsRulesView() {
    const state=store.getState();
    const rules=state.ops.rules;
    const meta=currencyMeta();
    const definitions=[["monthlyRent","商家月度租金",meta.code,currencyInputValue(rules.monthlyRent),meta.fractionDigits?"0.01":"1","金额规则按 KZT 保存，当前按所选币种换算"],["designerCommission","设计师佣金比例","%",rules.designerCommission,"1","平台统一标准，单个账号不可修改"],["agentShare","代理商租金分成","%",rules.agentShare,"1","平台统一标准，单个账号不可修改"],["marketingShare","线上营销分佣","%",rules.marketingShare,"1","平台统一标准，单个账号不可修改"],["trialDays","商家免费体验","天",rules.trialDays,"1","平台统一标准，单个账号不可修改"]];
    return `${workspaceHead("统一规则配置","所有租金、佣金、分成和体验周期全局生效。")}<form id="rules-form" class="rule-grid">${definitions.map(([key,label,unit,value,step,note])=>`<label class="rule-card card"><span>${label}</span><div><input name="${key}" type="number" step="${step}" value="${value}"><b>${unit}</b></div><small>${note}</small></label>`).join("")}<button class="primary-btn" type="submit">保存并全局生效</button></form>`;
  }

  function opsSettlementsView() {
    const run=store.getState().ops.settlementRun;
    const rows = data.dashboard.opsSettlements.map((item) => [item.period, item.type, money(item.amount), item.period === "2026-08" && run ? "已执行" : item.status]);
    return `${workspaceHead("全平台结算","统一管控设计师佣金、代理商分成和营销分佣。",run?status("本月结算已执行","success"):button("执行月度结算","run-settlement",{icon:"wallet"}))}<div class="metric-grid three">${metric("设计师佣金",money(68420000),"1,248 笔")}${metric("代理商分成",money(166406400),"12 个区域")}${metric("营销分佣",money(42860000),"3,640 个推广关系")}</div><section class="card data-panel">${table(rows,["周期","类型","金额","状态"])}</section>`;
  }

  function opsReviewView() {
    const state=store.getState();
    return `${workspaceHead("内容审核","审核设计案例、视频、全景内容和商城商品。")}<div class="review-grid">${data.dashboard.reviewQueue.map((item)=>{const s=state.ops.reviews[item.id];return `<article class="review-card card"><img src="${item.image}" alt="${escapeHtml(item.title)}"><div><small>${escapeHtml(item.type)} · ${escapeHtml(item.owner)}</small><h3>${escapeHtml(item.title)}</h3><div>${status(s,s==="已通过"?"success":s==="已驳回"?"warning":"info")}</div>${s==="待审核"?`<div class="review-actions"><button class="ghost-btn" data-action="review" data-id="${item.id}" data-status="已驳回">驳回</button><button class="primary-btn" data-action="review" data-id="${item.id}" data-status="已通过">通过</button></div>`:""}</div></article>`;}).join("")}</div>`;
  }

  function opsAnalyticsView() { return analyticsView("全域经营分析",["月活用户","AI方案","订单金额","付费商家"],["186K","42,680",money(2840000000),"1,284"]); }

  function analyticsView(title, labels, values) {
    return `${workspaceHead(title,"演示数据用于展示布局和交互，不代表真实经营结果。",button("导出报告","export-demo",{kind:"ghost"}))}<div class="metric-grid">${labels.map((label,index)=>metric(label,values[index],["近30天 +8.4%","转化稳定","同比 +16%","续费率 91%"][index],index===0?"accent":"")).join("")}</div><div class="workspace-grid"><section class="card panel"><div class="panel-head"><h2>趋势</h2><span>近 12 周</span></div>${barChart([38,44,42,51,56,59,64,61,70,74,81,88],["1","2","3","4","5","6","7","8","9","10","11","12"])}<div class="legend"><span><i class="brand"></i>当前周期</span><span><i></i>上周期</span></div></section><section class="card panel"><div class="panel-head"><h2>渠道构成</h2></div><div class="donut"><div><strong>42%</strong><span>AI 方案</span></div></div><div class="channel-list"><span><i style="--c:#4a4642"></i>AI 方案 <b>42%</b></span><span><i style="--c:#7a9d96"></i>内容案例 <b>28%</b></span><span><i style="--c:#c88b6e"></i>设计师服务 <b>18%</b></span><span><i style="--c:#94a3b8"></i>自然商城 <b>12%</b></span></div></section></div>`;
  }

  function barChart(values, labels) {
    const max=Math.max(...values);
    return `<div class="bar-chart">${values.map((value,index)=>`<div><i style="height:${Math.round(value/max*100)}%"></i><span>${escapeHtml(labels[index])}</span></div>`).join("")}</div>`;
  }

  function table(rows, headers) {
    return `<div class="data-table"><header>${headers.map((h)=>`<span>${escapeHtml(h)}</span>`).join("")}</header>${rows.map((row)=>`<div>${row.map((cell,index)=>`<span class="${index===0?"primary-cell":""}">${escapeHtml(cell)}</span>`).join("")}</div>`).join("")}</div>`;
  }

  const renderers = {
    home: homeView, cases: casesView, "case-detail": caseDetailView, panorama: panoramaView,
    "ai-studio": aiStudioView, "ai-result": aiResultView, shop: shopView, "product-detail": productDetailView,
    designers: designersView, "designer-detail": designerDetailView, booking: bookingView, favorites: favoritesView,
    cart: cartView, checkout: checkoutView, "payment-success": paymentSuccessView, orders: ordersView,
    "order-detail": orderDetailView, profile: profileView, settings: settingsView, notifications: notificationsView,
    messages: messagesView, chat: chatView,
    "designer-dashboard": designerDashboardView, "designer-projects": designerProjectsView, "designer-project": designerProjectView,
    "designer-clients": designerClientsView, "designer-earnings": designerEarningsView, "designer-publish": designerPublishView,
    "designer-profile-edit": designerProfileEditView,
    "merchant-dashboard": merchantDashboardView, "merchant-products": merchantProductsView, "merchant-product-edit": merchantProductEditView,
    "merchant-import": merchantImportView, "merchant-orders": merchantOrdersView, "merchant-order": merchantOrderView,
    "merchant-billing": merchantBillingView, "merchant-analytics": merchantAnalyticsView,
    "agent-dashboard": agentDashboardView, "agent-leads": agentLeadsView, "agent-referrals": agentReferralsView,
    "agent-earnings": agentEarningsView, "agent-settlements": agentSettlementsView, "agent-analytics": agentAnalyticsView,
    "ops-dashboard": opsDashboardView, "ops-users": opsUsersView, "ops-rules": opsRulesView, "ops-settlements": opsSettlementsView,
    "ops-review": opsReviewView, "ops-analytics": opsAnalyticsView
  };

  window.__HomeApp = {
    routeNames: Object.keys(renderers),
    roleHomes: Object.fromEntries(Object.keys(roleLabels).map((role) => [role, selectors.roleHome(role)])),
    formatMoney,
    currencyAmount,
    baseCurrencyAmount,
    renderRoute(name, query = "", targetLocale = "zh") {
      return i18n.translateText(renderers[name](new URLSearchParams(query)), targetLocale);
    }
  };

  function render() {
    const state=store.getState();
    if (!state.session.loggedIn) {
      app.innerHTML=loginView();
      applyLocale(app);
      document.title=i18n.translateText("NOMAD HOME — 登录", state.session.locale);
      document.documentElement.lang=i18n.localeMeta[state.session.locale].htmlLang;
      return;
    }
    const route=parseRoute();
    const body=(renderers[route.name]||homeView)(route.params);
    const workspace=state.session.role!=="consumer";
    app.innerHTML=`<div class="app-shell">${topbar(route.name)}<div class="app-body ${workspace?"workspace":"consumer"}">${workspace?sideNav(state.session.role,route.name):""}<main id="main-content" class="page ${route.name}-page">${body}</main></div>${state.session.role==="consumer"?bottomNav(route.name):""}</div>`;
    applyLocale(app);
    document.title=i18n.translateText(`${data.routeTitles[route.name]||"NOMAD HOME"} — NOMAD HOME`, state.session.locale);
    document.documentElement.lang=i18n.localeMeta[state.session.locale].htmlLang;
    bindPanorama();
  }

  function toast(message) {
    const node=document.createElement("div"); node.className="toast"; node.innerHTML=`${icon("check",17)}<span>${escapeHtml(i18n.translateText(message,locale()))}</span>`; toastRoot.appendChild(node); setTimeout(()=>node.remove(),2600);
  }

  function openRoleSheet() {
    const current=store.getState().session.role;
    overlayRoot.innerHTML=`<div class="overlay" data-action="close-overlay"><section class="sheet" role="dialog" aria-modal="true" aria-labelledby="role-title"><header><div><p class="eyebrow">DEMO WORKSPACES</p><h2 id="role-title">切换演示身份</h2></div><button class="round-action" data-action="close-overlay">${icon("close")}</button></header><div class="role-list">${Object.keys(roleLabels).map((role)=>`<button class="${current===role?"active":""}" data-action="set-role" data-role="${role}"><span class="avatar">${roleInitial(role)}</span><span><strong>${roleLabels[role]}</strong><small>${roleDescriptions[role]}</small></span>${current===role?icon("check",18):icon("arrow",18)}</button>`).join("")}</div><small>切换身份不会清除购物车、订单或后台演示操作。</small></section></div>`;
    applyLocale(overlayRoot);
    setTimeout(()=>overlayRoot.querySelector(".sheet button")?.focus(),0);
  }

  function openLeadForm() {
    overlayRoot.innerHTML=`<div class="overlay"><form id="lead-form" class="sheet compact" role="dialog" aria-modal="true"><header><div><p class="eyebrow">NEW LEAD</p><h2>新增招商线索</h2></div><button type="button" class="round-action" data-action="close-overlay">${icon("close")}</button></header><label><span>商家名称</span><input name="company" required placeholder="例如：Almaty Stone Lab"></label><label><span>所在城市</span><input name="city" required value="Almaty"></label><label><span>联系人</span><input name="contact" required placeholder="姓名"></label><button class="primary-btn" type="submit">保存线索</button></form></div>`;
    applyLocale(overlayRoot);
  }

  function closeOverlay() { overlayRoot.innerHTML=""; }

  function startAi(source) {
    ui.aiTimers.forEach(clearTimeout); ui.aiTimers=[];
    store.dispatch({type:"AI_START",source,style:ui.aiStyle});
    navigate("ai-studio");
    const steps=[[1200,"planning",32],[2700,"matching",58],[4300,"rendering",82],[6200,"complete",100]];
    steps.forEach(([delay,stage,progress])=>ui.aiTimers.push(setTimeout(()=>{
      if(stage==="complete") { store.dispatch({type:"AI_COMPLETE"}); toast("AI 方案已生成"); setTimeout(()=>navigate("ai-result"),500); }
      else store.dispatch({type:"AI_PROGRESS",stage,progress});
    },delay)));
  }

  function handleClick(event) {
    const routeTarget=event.target.closest("[data-route]");
    if(routeTarget){ navigate(routeTarget.dataset.route); return; }
    const target=event.target.closest("[data-action]");
    if(!target) return;
    const action=target.dataset.action;
    if(action==="login"){ store.dispatch({type:"LOGIN",role:target.dataset.role||"consumer"}); navigate(selectors.roleHome(target.dataset.role||"consumer")); toast("欢迎进入 NOMAD HOME 演示"); }
    else if(action==="logout"){ store.dispatch({type:"LOGOUT"}); navigate("login"); }
    else if(action==="locale"){ const locales=i18n.supportedLocales;const current=store.getState().session.locale;store.dispatch({type:"SET_LOCALE",locale:locales[(locales.indexOf(current)+1)%locales.length]}); }
    else if(action==="set-locale"){ store.dispatch({type:"SET_LOCALE",locale:target.dataset.value}); }
    else if(action==="set-currency"){ store.dispatch({type:"SET_CURRENCY",currency:target.dataset.value});toast(`价格显示已切换为 ${target.dataset.value}`); }
    else if(action==="open-role-sheet"){ openRoleSheet(); }
    else if(action==="close-overlay"){ if(event.target===target || target.closest(".sheet")) closeOverlay(); }
    else if(action==="set-role"){ store.dispatch({type:"SET_ROLE",role:target.dataset.role}); closeOverlay(); navigate(selectors.roleHome(target.dataset.role)); toast(`已切换为${roleLabels[target.dataset.role]}`); }
    else if(action==="favorite"){ store.dispatch({type:"TOGGLE_FAVORITE",id:target.dataset.id}); toast("收藏状态已更新"); }
    else if(action.startsWith("bundle:")){ store.dispatch({type:"ADD_BUNDLE",productIds:action.slice(7).split(",")}); toast("整套商品已加入方案清单"); }
    else if(action.startsWith("add-cart:")){ store.dispatch({type:"ADD_CART",productId:action.slice(9),quantity:ui.productQuantity}); toast("商品已加入方案清单"); }
    else if(action==="product-qty-minus"){ ui.productQuantity=Math.max(1,ui.productQuantity-1);render(); }
    else if(action==="product-qty-plus"){ ui.productQuantity+=1;render(); }
    else if(action==="cart-minus" || action==="cart-plus"){ const line=store.getState().cart.find((i)=>i.productId===target.dataset.id);store.dispatch({type:"SET_CART_QUANTITY",productId:target.dataset.id,quantity:line.quantity+(action==="cart-plus"?1:-1)}); }
    else if(action==="clear-cart"){ store.dispatch({type:"CLEAR_CART"});toast("清单已清空"); }
    else if(action==="pay-order"){ try{const id=store.dispatch({type:"PLACE_ORDER",address:ui.address,payment:ui.paymentMethod});navigate(`payment-success?id=${id}`);}catch(error){toast(error.message);} }
    else if(action==="toggle-address"){ ui.address=ui.address.includes("Dostyk")?"Astana · Yesil 区 · Turkistan Street 18":"Almaty · Bostandyk 区 · Dostyk Avenue 192";render();toast("配送地址已切换"); }
    else if(action==="toggle-payment"){ ui.paymentMethod=ui.paymentMethod.startsWith("Visa")?"Kaspi Pay · Demo":"Visa •••• 2048";render();toast("支付方式已切换"); }
    else if(action==="sample-ai"){ ui.uploadPreview="assets/realistic/ai-before.webp";startAi("sample"); }
    else if(action==="reset-ai"){ ui.aiTimers.forEach(clearTimeout);store.dispatch({type:"AI_RESET"});navigate("ai-studio"); }
    else if(action==="ai-style"){ ui.aiStyle=target.dataset.value;render(); }
    else if(action==="save-plan"){ toast("方案已保存到个人中心"); }
    else if(action==="case-style"){ ui.caseStyle=target.dataset.value;render(); }
    else if(action==="case-type"){ ui.caseType=target.dataset.value;render(); }
    else if(action==="product-category"){ ui.productCategory=target.dataset.value;render(); }
    else if(action==="designer-style"){ ui.designerStyle=target.dataset.value;render(); }
    else if(action==="clear-shop"){ ui.search="";ui.productCategory="全部";render(); }
    else if(action==="mark-notification"){ store.dispatch({type:"MARK_NOTIFICATION",id:target.dataset.id}); }
    else if(action==="mark-all"){ store.dispatch({type:"MARK_ALL_NOTIFICATIONS"});toast("通知已全部标记为已读"); }
    else if(action==="toggle-product"){ store.dispatch({type:"TOGGLE_PRODUCT_STATUS",productId:target.dataset.id});toast("商品状态已更新"); }
    else if(action==="import-products"){ store.dispatch({type:"IMPORT_PRODUCTS",count:24});toast("24 个 SKU 已完成演示导入"); }
    else if(action==="suborder-status"){ store.dispatch({type:"UPDATE_SUBORDER",orderId:target.dataset.id,status:target.dataset.status,progress:Number(target.dataset.progress)});toast("履约状态已同步给消费者"); }
    else if(action==="pay-rent"){ store.dispatch({type:"PAY_RENT"});toast("年度服务已开通"); }
    else if(action==="open-lead-form"){ openLeadForm(); }
    else if(action==="copy-referral"){ store.dispatch({type:"COPY_REFERRAL"}); if(navigator.clipboard) navigator.clipboard.writeText("nomadhome.demo/join/ALM-2048").catch(()=>{});toast("推广邀请已复制"); }
    else if(action==="withdraw"){ store.dispatch({type:"REQUEST_WITHDRAWAL"});toast("提现申请已提交审核"); }
    else if(action==="toggle-user"){ store.dispatch({type:"TOGGLE_USER_STATUS",userId:target.dataset.id});toast("账号权限已更新"); }
    else if(action==="review"){ store.dispatch({type:"REVIEW_CONTENT",reviewId:target.dataset.id,status:target.dataset.status});toast(`内容${target.dataset.status}`); }
    else if(action==="run-settlement"){ store.dispatch({type:"RUN_SETTLEMENT"});toast("月度结算演示已执行"); }
    else if(action==="reset-demo"){ store.reset();ui.uploadPreview=null;navigate("login");toast("演示数据已重置"); }
    else if(action==="sync-project"){ toast("最新方案已同步到消费者账号"); }
    else if(action==="export-demo"){ toast("演示报告已准备（真实下载不在本轮范围）"); }
    else if(action==="panorama-reset"){ const stage=document.querySelector("[data-panorama]");if(stage)stage.style.setProperty("--pan-x","50%"); }
  }

  function handleInput(event) {
    if(event.target.id==="shop-search"){ ui.search=event.target.value; render(); const input=document.getElementById("shop-search");if(input){input.focus();input.setSelectionRange(ui.search.length,ui.search.length);} }
    if(event.target.id==="compare-range"){ ui.compare=Number(event.target.value); const card=event.target.closest(".compare-card");if(card)card.style.setProperty("--compare",`${ui.compare}%`); }
  }

  function handleChange(event) {
    if(event.target.id==="ai-upload" && event.target.files?.[0]){
      const file=event.target.files[0];
      if(!/^image\/(jpeg|png|webp)$/.test(file.type)){toast("请选择 JPG、PNG 或 WebP 图片");return;}
      if(ui.uploadPreview?.startsWith("blob:")) URL.revokeObjectURL(ui.uploadPreview);
      ui.uploadPreview=URL.createObjectURL(file);startAi("upload");
    }
  }

  function handleSubmit(event) {
    event.preventDefault(); const form=event.target; const values=new FormData(form);
    if(form.id==="booking-form"){ store.dispatch({type:"BOOK_DESIGNER",designerId:form.dataset.designer,date:values.get("date"),slot:values.get("slot"),note:values.get("note")});toast("预约已提交");navigate("messages"); }
    else if(form.id==="chat-form"){ const text=String(values.get("message")||"").trim();if(text){store.dispatch({type:"SEND_MESSAGE",chatId:form.dataset.chat,text});form.reset();requestAnimationFrame(()=>document.querySelector(".chat-body")?.scrollTo(0,99999));} }
    else if(form.id==="lead-form"){ store.dispatch({type:"ADD_LEAD",company:values.get("company"),city:values.get("city"),contact:values.get("contact")});closeOverlay();toast("招商线索已创建"); }
    else if(form.id==="rules-form"){ for(const [key,value] of values.entries())store.dispatch({type:"UPDATE_RULE",key,value:key==="monthlyRent"?baseCurrencyAmount(value):value});toast("统一规则已保存并全局生效"); }
    else if(form.id==="publish-form"){ store.dispatch({type:"PUBLISH_CASE",title:values.get("title"),style:values.get("style")});form.reset();toast("案例已提交平台审核"); }
    else { toast("演示信息已保存"); }
  }

  function handleImageError(event) {
    const image=event.target;
    if(!image || image.tagName!=="IMG" || image.dataset.imageFallback) return;
    const source=image.getAttribute("src")||"";
    if(!/\.webp(?:[?#].*)?$/i.test(source)) return;
    image.dataset.imageFallback="jpg";
    image.src=source.replace(/\.webp(?=([?#]|$))/i,".jpg");
  }

  function bindPanorama() {
    const stage=document.querySelector("[data-panorama]"); if(!stage) return;
    let dragging=false,startX=0,startValue=50;
    stage.addEventListener("pointerdown",(event)=>{if(event.target.closest("button"))return;dragging=true;startX=event.clientX;startValue=parseFloat(getComputedStyle(stage).getPropertyValue("--pan-x"))||50;stage.setPointerCapture(event.pointerId);});
    stage.addEventListener("pointermove",(event)=>{if(!dragging)return;const delta=(event.clientX-startX)/stage.clientWidth*50;stage.style.setProperty("--pan-x",`${Math.max(12,Math.min(88,startValue-delta))}%`);});
    stage.addEventListener("pointerup",()=>{dragging=false;});
  }

  document.addEventListener("click",handleClick);
  document.addEventListener("input",handleInput);
  document.addEventListener("change",handleChange);
  document.addEventListener("submit",handleSubmit);
  document.addEventListener("error",handleImageError,true);
  document.addEventListener("keydown",(event)=>{if(event.key==="Escape")closeOverlay();if((event.ctrlKey||event.metaKey)&&event.key.toLowerCase()==="k"){event.preventDefault();navigate("shop");setTimeout(()=>document.getElementById("shop-search")?.focus(),100);}});
  window.addEventListener("hashchange",()=>{render();window.scrollTo(0,0);});
  store.subscribe(()=>render());
  if(store.recovered) setTimeout(()=>toast("本地数据异常，已恢复演示状态"),300);
  render();
})();
