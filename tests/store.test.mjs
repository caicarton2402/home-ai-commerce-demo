import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";

function load(existingMap = new Map()) {
  const localStorage = {
    getItem: (key) => existingMap.get(key) ?? null,
    setItem: (key, value) => existingMap.set(key, String(value)),
    removeItem: (key) => existingMap.delete(key)
  };
  const context = { window: {}, localStorage, structuredClone, setTimeout, clearTimeout, Date, Intl };
  context.globalThis = context;
  vm.createContext(context);
  vm.runInContext(fs.readFileSync("data.js", "utf8"), context, { filename: "data.js" });
  vm.runInContext(fs.readFileSync("store.js", "utf8"), context, { filename: "store.js" });
  return { store: context.window.HomeStore.create(localStorage), map: existingMap, context };
}

test("initializes a recoverable consumer session", () => {
  const { store } = load();
  assert.equal(store.getState().version, 3);
  assert.equal(store.getState().session.role, "consumer");
  assert.equal(store.getState().session.loggedIn, false);
});

test("persists locale and role state", () => {
  const { store, map } = load();
  store.dispatch({ type: "SET_LOCALE", locale: "ru" });
  store.dispatch({ type: "SET_ROLE", role: "merchant" });
  const persisted = JSON.parse(map.get(store.storageKey));
  assert.equal(persisted.session.locale, "ru");
  assert.equal(persisted.session.role, "merchant");
});

test("persists supported display currencies and rejects unknown codes", () => {
  const { store, map } = load();
  store.dispatch({ type: "SET_CURRENCY", currency: "USD" });
  assert.equal(store.getState().session.currency, "USD");
  assert.equal(JSON.parse(map.get(store.storageKey)).session.currency, "USD");
  assert.throws(() => store.dispatch({ type: "SET_CURRENCY", currency: "EUR" }), /Unknown currency/);
  assert.equal(store.getState().session.currency, "USD");
});

test("supports exactly Chinese, English, and Russian locales", () => {
  const { store } = load();
  for (const locale of ["zh", "en", "ru"]) {
    store.dispatch({ type: "SET_LOCALE", locale });
    assert.equal(store.getState().session.locale, locale);
  }
  assert.throws(() => store.dispatch({ type: "SET_LOCALE", locale: "kk" }), /Unknown locale/);
});

test("migrates legacy Kazakh locale to English without losing state", () => {
  const legacy = {
    version: 2,
    session: { loggedIn: true, role: "merchant", locale: "kk", currency: "KZT" },
    favorites: ["c1", "c3"],
    cart: [{ productId: "p1", quantity: 2 }]
  };
  const map = new Map([["nomad-home-demo-v2", JSON.stringify(legacy)]]);
  const { store } = load(map);
  assert.equal(store.getState().version, 3);
  assert.equal(store.getState().session.locale, "en");
  assert.equal(store.getState().session.currency, "KZT");
  assert.equal(store.getState().session.role, "merchant");
  assert.equal(store.getState().cart[0].quantity, 2);
  assert.equal(store.getState().favorites.join(","), "c1,c3");
});

test("backfills new demo samples without overwriting saved records", () => {
  const saved = {
    version: 3,
    session: { loggedIn: true, role: "consumer", locale: "zh", currency: "KZT" },
    orders: [{ id: "NH-20260801-0824", createdAt: "saved", status: "已完成", total: 1, items: [], suborders: [] }],
    notifications: [{ id: "n1", title: "saved", body: "saved", read: true, createdAt: "saved", tone: "brand" }],
    messages: { chat1: [{ id: "saved-message", from: "me", text: "saved", time: "now" }] },
    agent: { leads: [{ id: "l1", company: "Saved lead", city: "Almaty", contact: "Saved", stage: "新线索", value: 1, next: "saved" }] }
  };
  const map = new Map([["nomad-home-demo-v3", JSON.stringify(saved)]]);
  const { store } = load(map);
  const state = store.getState();
  assert.equal(state.orders.find((item) => item.id === "NH-20260801-0824").createdAt, "saved");
  assert.ok(state.orders.some((item) => item.id === "NH-20260724-1742"));
  assert.equal(state.notifications.find((item) => item.id === "n1").read, true);
  assert.ok(state.notifications.some((item) => item.id === "n6"));
  assert.equal(state.messages.chat1[0].id, "saved-message");
  assert.ok(state.messages.chat4.length > 0);
  assert.equal(state.agent.leads.find((item) => item.id === "l1").company, "Saved lead");
  assert.ok(state.agent.leads.some((item) => item.id === "l7"));
  assert.equal(state.session.currency, "KZT");
});

test("falls back to KZT when persisted currency is unsupported", () => {
  const saved = { version: 3, session: { loggedIn: true, role: "consumer", locale: "zh", currency: "EUR" } };
  const { store } = load(new Map([["nomad-home-demo-v3", JSON.stringify(saved)]]));
  assert.equal(store.getState().session.currency, "KZT");
});

test("adds a bundle and updates cart quantities", () => {
  const { store } = load();
  store.dispatch({ type: "ADD_BUNDLE", productIds: ["p1", "p2", "p5"] });
  store.dispatch({ type: "ADD_CART", productId: "p1", quantity: 2 });
  assert.equal(store.getState().cart.length, 3);
  assert.equal(store.getState().cart.find((line) => line.productId === "p1").quantity, 3);
  store.dispatch({ type: "SET_CART_QUANTITY", productId: "p2", quantity: 0 });
  assert.equal(store.getState().cart.length, 2);
});

test("creates a main order split by merchant and clears cart", () => {
  const { store } = load();
  store.dispatch({ type: "ADD_BUNDLE", productIds: ["p1", "p2", "p3"] });
  const orderId = store.dispatch({ type: "PLACE_ORDER", address: "Test address", payment: "Demo card" });
  const order = store.getState().orders.find((item) => item.id === orderId);
  assert.ok(order);
  assert.equal(order.suborders.length, 3);
  assert.equal(order.address, "Test address");
  assert.equal(store.getState().cart.length, 0);
});

test("moves AI session through progress to completion", () => {
  const { store } = load();
  store.dispatch({ type: "AI_START", source: "sample", style: "现代轻奢" });
  store.dispatch({ type: "AI_PROGRESS", stage: "matching", progress: 58 });
  store.dispatch({ type: "AI_COMPLETE" });
  assert.equal(store.getState().ai.stage, "complete");
  assert.equal(store.getState().ai.progress, 100);
});

test("merchant updates propagate into consumer suborders", () => {
  const { store } = load();
  store.dispatch({ type: "UPDATE_SUBORDER", orderId: "SO-824-A", status: "安装中", progress: 88 });
  const suborder = store.getState().orders[0].suborders.find((item) => item.id === "SO-824-A");
  assert.equal(suborder.status, "安装中");
  assert.equal(suborder.progress, 88);
});

test("operations review and global rules persist", () => {
  const { store } = load();
  store.dispatch({ type: "REVIEW_CONTENT", reviewId: "r1", status: "已通过" });
  store.dispatch({ type: "UPDATE_RULE", key: "agentShare", value: 20 });
  assert.equal(store.getState().ops.reviews.r1, "已通过");
  assert.equal(store.getState().ops.rules.agentShare, 20);
});

test("recovers from corrupt storage", () => {
  const map = new Map([["nomad-home-demo-v3", "not-json"]]);
  const { store } = load(map);
  assert.equal(store.getState().version, 3);
  assert.equal(store.recovered, true);
});
