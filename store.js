(function () {
  "use strict";

  const STORAGE_KEY = "nomad-home-demo-v3";
  const LEGACY_STORAGE_KEY = "nomad-home-demo-v2";
  const roles = ["consumer", "designer", "merchant", "agent", "ops"];

  function clone(value) {
    return JSON.parse(JSON.stringify(value));
  }

  function mergeMap(base, value) {
    return { ...base, ...(value && typeof value === "object" ? value : {}) };
  }

  function mergeById(base, value) {
    const current = Array.isArray(value) ? value : [];
    const currentById = new Map(current.filter((item) => item && item.id).map((item) => [item.id, item]));
    const merged = base.map((item) => currentById.get(item.id) || item);
    const baseIds = new Set(base.map((item) => item.id));
    return [...merged, ...current.filter((item) => !item?.id || !baseIds.has(item.id))];
  }

  function normalize(value) {
    const base = window.HomeData.seed();
    if (!value || ![2, base.version].includes(value.version)) return base;
    const migrated = value.version === 2 ? {
      ...value,
      version: base.version,
      session: { ...(value.session || {}), locale: value.session?.locale === "kk" ? "en" : value.session?.locale }
    } : value;
    const session = mergeMap(base.session, migrated.session);
    if (!Object.hasOwn(window.HomeData.currencies, session.currency)) session.currency = base.session.currency;
    return {
      ...base,
      ...migrated,
      session,
      ai: mergeMap(base.ai, migrated.ai),
      merchant: {
        ...base.merchant,
        ...(migrated.merchant || {}),
        productStatus: mergeMap(base.merchant.productStatus, migrated.merchant?.productStatus),
        orderStatus: mergeMap(base.merchant.orderStatus, migrated.merchant?.orderStatus)
      },
      agent: { ...base.agent, ...(migrated.agent || {}), leads: mergeById(base.agent.leads, migrated.agent?.leads) },
      ops: {
        ...base.ops,
        ...(migrated.ops || {}),
        rules: mergeMap(base.ops.rules, migrated.ops?.rules),
        userStatus: mergeMap(base.ops.userStatus, migrated.ops?.userStatus),
        reviews: mergeMap(base.ops.reviews, migrated.ops?.reviews)
      },
      favorites: Array.isArray(migrated.favorites) ? migrated.favorites : base.favorites,
      cart: Array.isArray(migrated.cart) ? migrated.cart : [],
      orders: mergeById(base.orders, migrated.orders),
      bookings: Array.isArray(migrated.bookings) ? migrated.bookings : [],
      notifications: mergeById(base.notifications, migrated.notifications),
      messages: mergeMap(base.messages, migrated.messages),
      publishedCases: Array.isArray(migrated.publishedCases) ? migrated.publishedCases : []
    };
  }

  function product(id) {
    return window.HomeData.products.find((item) => item.id === id);
  }

  function merchant(id) {
    return window.HomeData.merchants.find((item) => item.id === id);
  }

  function roleHome(role) {
    return {
      consumer: "home",
      designer: "designer-dashboard",
      merchant: "merchant-dashboard",
      agent: "agent-dashboard",
      ops: "ops-dashboard"
    }[role] || "home";
  }

  function cartDetails(state) {
    return state.cart.map((line) => ({ ...line, product: product(line.productId) })).filter((line) => line.product);
  }

  function cartTotal(state) {
    return cartDetails(state).reduce((sum, line) => sum + line.product.price * line.quantity, 0);
  }

  function create(storage) {
    let state;
    let recovered = false;
    try {
      const current = storage.getItem(STORAGE_KEY);
      const legacy = current ? null : storage.getItem(LEGACY_STORAGE_KEY);
      state = normalize(JSON.parse(current || legacy || "null"));
    } catch (_error) {
      state = window.HomeData.seed();
      recovered = true;
    }
    const listeners = new Set();

    function persist() {
      storage.setItem(STORAGE_KEY, JSON.stringify(state));
    }

    function getState() {
      return clone(state);
    }

    function notify(meta) {
      persist();
      const snapshot = getState();
      for (const listener of listeners) listener(snapshot, meta || {});
    }

    function update(mutator, meta) {
      const next = clone(state);
      const result = mutator(next);
      state = normalize(next);
      notify(meta);
      return result;
    }

    function dispatch(action) {
      switch (action.type) {
        case "LOGIN":
          return update((next) => {
            next.session.loggedIn = true;
            if (roles.includes(action.role)) next.session.role = action.role;
            next.demo.lastAction = "login";
          }, action);
        case "LOGOUT":
          return update((next) => { next.session.loggedIn = false; next.demo.lastAction = "logout"; }, action);
        case "SET_ROLE":
          if (!roles.includes(action.role)) throw new Error(`Unknown role: ${action.role}`);
          return update((next) => { next.session.role = action.role; next.session.loggedIn = true; next.demo.lastAction = `role:${action.role}`; }, action);
        case "SET_LOCALE":
          if (!["zh", "en", "ru"].includes(action.locale)) throw new Error(`Unknown locale: ${action.locale}`);
          return update((next) => { next.session.locale = action.locale; }, action);
        case "SET_CURRENCY":
          if (!Object.hasOwn(window.HomeData.currencies, action.currency)) throw new Error(`Unknown currency: ${action.currency}`);
          return update((next) => { next.session.currency = action.currency; }, action);
        case "TOGGLE_FAVORITE":
          return update((next) => {
            const index = next.favorites.indexOf(action.id);
            if (index >= 0) next.favorites.splice(index, 1);
            else next.favorites.push(action.id);
          }, action);
        case "ADD_CART":
          if (!product(action.productId)) throw new Error(`Unknown product: ${action.productId}`);
          return update((next) => {
            const quantity = Math.max(1, Number(action.quantity) || 1);
            const line = next.cart.find((item) => item.productId === action.productId);
            if (line) line.quantity += quantity;
            else next.cart.push({ productId: action.productId, quantity });
          }, action);
        case "ADD_BUNDLE":
          return update((next) => {
            for (const productId of action.productIds || []) {
              if (!product(productId)) continue;
              const line = next.cart.find((item) => item.productId === productId);
              if (line) line.quantity += 1;
              else next.cart.push({ productId, quantity: 1 });
            }
          }, action);
        case "SET_CART_QUANTITY":
          return update((next) => {
            const line = next.cart.find((item) => item.productId === action.productId);
            if (!line) return;
            line.quantity = Math.max(0, Number(action.quantity) || 0);
            next.cart = next.cart.filter((item) => item.quantity > 0);
          }, action);
        case "CLEAR_CART":
          return update((next) => { next.cart = []; }, action);
        case "PLACE_ORDER":
          if (!state.cart.length) throw new Error("Cart is empty");
          return update((next) => {
            const groups = new Map();
            for (const line of cartDetails(next)) {
              const merchantId = line.product.merchantId;
              if (!groups.has(merchantId)) groups.set(merchantId, []);
              groups.get(merchantId).push(line.productId);
            }
            const stamp = Date.now().toString().slice(-8);
            const order = {
              id: `NH-${stamp}`,
              createdAt: new Date().toLocaleString("zh-CN", { hour12: false }),
              status: "已支付",
              total: cartTotal(next),
              address: action.address || "Almaty · Bostandyk 区 · Dostyk Avenue 192",
              payment: action.payment || "Visa •••• 2048",
              items: clone(next.cart),
              suborders: [...groups.entries()].map(([merchantId, itemIds], index) => ({
                id: `SO-${stamp}-${String.fromCharCode(65 + index)}`,
                merchantId,
                status: "等待接单",
                progress: 12,
                itemIds,
                eta: "待商家确认"
              }))
            };
            next.orders.unshift(order);
            next.cart = [];
            next.notifications.unshift({ id: `n-${stamp}`, title: "支付成功，订单已自动拆分", body: `主订单 ${order.id} 已拆分为 ${order.suborders.length} 个商家子订单。`, read: false, createdAt: "刚刚", tone: "success" });
            next.demo.lastAction = `order:${order.id}`;
            return order.id;
          }, action);
        case "AI_START":
          return update((next) => { next.ai = { stage: "recognizing", progress: 8, style: action.style || next.ai.style, source: action.source || "sample", completedAt: null }; }, action);
        case "AI_PROGRESS":
          return update((next) => { next.ai.stage = action.stage || next.ai.stage; next.ai.progress = Math.max(next.ai.progress, Number(action.progress) || 0); }, action);
        case "AI_COMPLETE":
          return update((next) => { next.ai.stage = "complete"; next.ai.progress = 100; next.ai.completedAt = new Date().toISOString(); }, action);
        case "AI_RESET":
          return update((next) => { next.ai = clone(window.HomeData.seed().ai); }, action);
        case "BOOK_DESIGNER":
          return update((next) => {
            const booking = { id: `bk-${Date.now()}`, designerId: action.designerId, date: action.date, slot: action.slot, note: action.note || "", status: "待确认" };
            next.bookings.unshift(booking);
            next.notifications.unshift({ id: `n-${booking.id}`, title: "预约已提交", body: "设计师将在 2 小时内确认时间。", read: false, createdAt: "刚刚", tone: "brand" });
            return booking.id;
          }, action);
        case "SEND_MESSAGE":
          return update((next) => {
            const chatId = action.chatId || "chat1";
            if (!next.messages[chatId]) next.messages[chatId] = [];
            next.messages[chatId].push({ id: `msg-${Date.now()}`, from: action.from || "me", text: action.text, time: "刚刚" });
          }, action);
        case "MARK_NOTIFICATION":
          return update((next) => {
            const item = next.notifications.find((entry) => entry.id === action.id);
            if (item) item.read = true;
          }, action);
        case "MARK_ALL_NOTIFICATIONS":
          return update((next) => { next.notifications.forEach((entry) => { entry.read = true; }); }, action);
        case "TOGGLE_PRODUCT_STATUS":
          return update((next) => { next.merchant.productStatus[action.productId] = !next.merchant.productStatus[action.productId]; }, action);
        case "IMPORT_PRODUCTS":
          return update((next) => { next.merchant.imported += Number(action.count) || 24; next.demo.lastAction = "merchant-import"; }, action);
        case "UPDATE_SUBORDER":
          return update((next) => {
            next.merchant.orderStatus[action.orderId] = action.status;
            for (const order of next.orders) {
              const sub = order.suborders.find((item) => item.id === action.orderId);
              if (sub) { sub.status = action.status; sub.progress = action.progress || sub.progress; }
            }
          }, action);
        case "PAY_RENT":
          return update((next) => { next.merchant.rentPaid = true; }, action);
        case "ADD_LEAD":
          return update((next) => { next.agent.leads.unshift({ id: `l-${Date.now()}`, company: action.company, city: action.city, contact: action.contact, stage: "新线索", value: 720000, next: "待跟进" }); }, action);
        case "COPY_REFERRAL":
          return update((next) => { next.agent.copiedReferral = true; }, action);
        case "REQUEST_WITHDRAWAL":
          return update((next) => { next.agent.withdrawalRequested = true; }, action);
        case "UPDATE_RULE":
          return update((next) => { next.ops.rules[action.key] = Number(action.value); }, action);
        case "TOGGLE_USER_STATUS":
          return update((next) => { next.ops.userStatus[action.userId] = next.ops.userStatus[action.userId] === "暂停" ? "已开通" : "暂停"; }, action);
        case "REVIEW_CONTENT":
          return update((next) => { next.ops.reviews[action.reviewId] = action.status; }, action);
        case "RUN_SETTLEMENT":
          return update((next) => { next.ops.settlementRun = true; }, action);
        case "PUBLISH_CASE":
          return update((next) => { next.publishedCases.unshift({ id: `pc-${Date.now()}`, title: action.title, style: action.style, status: "审核中", createdAt: "刚刚" }); }, action);
        case "RESET":
          state = window.HomeData.seed();
          notify(action);
          return undefined;
        default:
          throw new Error(`Unknown action: ${action.type}`);
      }
    }

    return {
      getState,
      dispatch,
      subscribe(listener) { listeners.add(listener); return () => listeners.delete(listener); },
      reset() { dispatch({ type: "RESET" }); },
      storageKey: STORAGE_KEY,
      recovered
    };
  }

  window.HomeStore = {
    create,
    selectors: {
      cartDetails,
      cartTotal,
      roleHome,
      product,
      merchant,
      unreadCount: (state) => state.notifications.filter((item) => !item.read).length
    }
  };
})();
