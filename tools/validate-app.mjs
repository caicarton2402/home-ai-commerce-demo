import fs from "node:fs";
import vm from "node:vm";

const storage = new Map();
const elements = new Map();
function element(id) {
  if (!elements.has(id)) elements.set(id, { id, innerHTML: "", appendChild() {}, querySelector() { return null; } });
  return elements.get(id);
}
const document = {
  title: "",
  documentElement: { lang: "zh-CN" },
  getElementById: element,
  addEventListener() {},
  createElement() { return { className: "", innerHTML: "", textContent: "", remove() {} }; },
  querySelector() { return null; }
};
const localStorage = {
  getItem: (key) => storage.get(key) ?? null,
  setItem: (key, value) => storage.set(key, String(value)),
  removeItem: (key) => storage.delete(key)
};
const window = {
  localStorage,
  addEventListener() {},
  scrollTo() {},
  location: { hash: "" },
  URL: { createObjectURL() { return "blob:demo"; }, revokeObjectURL() {} }
};
const context = {
  window,
  document,
  localStorage,
  location: window.location,
  navigator: {},
  URLSearchParams,
  URL: window.URL,
  Intl,
  Date,
  structuredClone,
  setTimeout,
  clearTimeout,
  requestAnimationFrame(callback) { callback(); }
};
context.globalThis = context;
vm.createContext(context);
for (const file of ["data.js", "i18n.js", "store.js", "app.js"]) {
  vm.runInContext(fs.readFileSync(file, "utf8"), context, { filename: file });
}

const appData = context.window.HomeData;
if (!appData || !Array.isArray(appData.routes) || appData.routes.length < 40) throw new Error("Complete route catalog is missing");
if (JSON.stringify(Object.keys(appData.translations).sort()) !== JSON.stringify(["en", "ru", "zh"])) throw new Error("Supported locales must be zh, en, and ru");
if (!context.window.HomeI18n) throw new Error("HomeI18n is missing");
if (typeof context.window.HomeStore?.create !== "function") throw new Error("HomeStore.create is missing");
if (JSON.stringify(Object.keys(appData.currencies).sort()) !== JSON.stringify(["KZT", "USD"])) throw new Error("Supported currencies must be KZT and USD");
if (appData.currencies.USD.kztPerUnit !== 500) throw new Error("USD demo rate must be 1 USD = 500 KZT");
if (context.window.__HomeApp.formatMoney(1280000, "KZT", "en") !== "1,280,000 ₸") throw new Error("KZT formatting is invalid");
if (context.window.__HomeApp.formatMoney(1280000, "USD", "en") !== "$2,560.00") throw new Error("USD formatting is invalid");
if (context.window.__HomeApp.currencyAmount(720000, "USD") !== 1440) throw new Error("KZT to USD conversion is invalid");
if (context.window.__HomeApp.baseCurrencyAmount(1440, "USD") !== 720000) throw new Error("USD rule input must convert back to KZT");
const sampleMinimums = [
  ["cases", appData.cases, 10],
  ["products", appData.products, 14],
  ["designers", appData.designers, 8],
  ["conversations", appData.conversations, 6],
  ["designer projects", appData.dashboard.designerProjects, 6],
  ["designer clients", appData.dashboard.designerClients, 8],
  ["agent leads", appData.dashboard.leads, 7],
  ["operations users", appData.dashboard.users, 8],
  ["review items", appData.dashboard.reviewQueue, 6]
];
for (const [label, collection, minimum] of sampleMinimums) {
  if (!Array.isArray(collection) || collection.length < minimum) throw new Error(`Insufficient ${label} samples: expected ${minimum}`);
}
const merchantIds = new Set(appData.merchants.map((item) => item.id));
const productIds = new Set(appData.products.map((item) => item.id));
const designerIds = new Set(appData.designers.map((item) => item.id));
const caseIds = new Set(appData.cases.map((item) => item.id));
for (const product of appData.products) if (!merchantIds.has(product.merchantId)) throw new Error(`Unknown merchant for product: ${product.id}`);
for (const item of appData.cases) {
  if (!designerIds.has(item.designerId)) throw new Error(`Unknown designer for case: ${item.id}`);
  if (item.productIds.some((id) => !productIds.has(id))) throw new Error(`Unknown product for case: ${item.id}`);
}
for (const designer of appData.designers) if (designer.caseIds.some((id) => !caseIds.has(id))) throw new Error(`Unknown case for designer: ${designer.id}`);
const seeded = appData.seed();
if (seeded.orders.length < 3 || seeded.notifications.length < 6 || Object.keys(seeded.messages).length < 6) throw new Error("Seeded consumer samples are incomplete");
const declared = new Set(appData.routes.filter((route) => route !== "login"));
const rendered = new Set(context.window.__HomeApp?.routeNames || []);
const missing = [...declared].filter((route) => !rendered.has(route));
const unknown = [...rendered].filter((route) => !declared.has(route));
if (missing.length) throw new Error(`Routes without renderers: ${missing.join(", ")}`);
if (unknown.length) throw new Error(`Renderers without routes: ${unknown.join(", ")}`);
for (const role of ["consumer", "designer", "merchant", "agent", "ops"]) {
  const home = context.window.__HomeApp.roleHomes[role];
  if (!declared.has(home)) throw new Error(`Invalid home route for ${role}: ${home}`);
}
for (const route of rendered) {
  const html = context.window.__HomeApp.renderRoute(route);
  if (typeof html !== "string" || html.length < 80) throw new Error(`Renderer produced insufficient output: ${route}`);
  if (/\bundefined\b|\bNaN\b/.test(html)) throw new Error(`Renderer contains invalid output: ${route}`);
}
const settingsHtml = context.window.__HomeApp.renderRoute("settings");
if (!settingsHtml.includes('data-action="set-currency"') || !settingsHtml.includes('data-value="KZT"') || !settingsHtml.includes('data-value="USD"')) {
  throw new Error("Currency selector is incomplete");
}
for (const locale of ["en", "ru"]) {
  context.window.HomeI18n.resetDiagnostics(locale);
  for (const route of rendered) {
    const html = context.window.__HomeApp.renderRoute(route, "", locale);
    if (/[\u3400-\u9fff]/.test(html)) throw new Error(`${locale} renderer still contains CJK content: ${route}`);
  }
  const untranslated = context.window.HomeI18n.getMissing(locale);
  if (untranslated.length) throw new Error(`${locale} missing translations: ${untranslated.join(" | ")}`);
}

const assets = new Set();
for (const designer of appData.designers) {
  if (!designer.image) throw new Error(`Designer portrait is missing: ${designer.id}`);
}
for (const collection of [appData.cases, appData.products, appData.designers, appData.dashboard.reviewQueue]) {
  for (const item of collection) if (item.image) assets.add(item.image);
}
const assetPattern = /assets\/[A-Za-z0-9_./-]+\.(?:webp|png|jpe?g|avif|svg)/gi;
for (const file of ["data.js", "app.js"]) {
  for (const asset of fs.readFileSync(file, "utf8").match(assetPattern) || []) assets.add(asset);
}
for (const asset of assets) {
  if (/\/generated\/|\.svg$/i.test(asset)) throw new Error(`Placeholder media is still referenced: ${asset}`);
  if (!/\.(?:webp|png|jpe?g|avif)$/i.test(asset)) throw new Error(`Referenced media is not a raster asset: ${asset}`);
  if (!fs.existsSync(asset)) throw new Error(`Referenced asset is missing: ${asset}`);
  const bytes = fs.readFileSync(asset);
  if (asset.endsWith(".webp") && (bytes.subarray(0, 4).toString() !== "RIFF" || bytes.subarray(8, 12).toString() !== "WEBP")) {
    throw new Error(`Invalid WebP signature: ${asset}`);
  }
  if (asset.endsWith(".webp")) {
    const fallback = asset.replace(/\.webp$/i, ".jpg");
    if (!fs.existsSync(fallback)) throw new Error(`JPEG fallback is missing: ${fallback}`);
    const fallbackBytes = fs.readFileSync(fallback);
    if (fallbackBytes[0] !== 0xff || fallbackBytes[1] !== 0xd8) throw new Error(`Invalid JPEG signature: ${fallback}`);
  }
}
if (!element("app").innerHTML.includes("NOMAD HOME")) throw new Error("Application did not render the login shell");
process.stdout.write(`VALIDATE PASS: ${appData.routes.length} routes, ${rendered.size} rendered pages, ${assets.size} referenced assets\n`);
