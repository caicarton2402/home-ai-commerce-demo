(function () {
  "use strict";

  const supportedLocales = ["zh", "en", "ru"];
  const localeMeta = {
    zh: { htmlLang: "zh-CN", label: "中文", short: "中" },
    en: { htmlLang: "en", label: "English", short: "EN" },
    ru: { htmlLang: "ru", label: "Русский", short: "RU" }
  };

  const phrases = [
    ["面向中亚市场的家居建材 AI 设计内容电商平台演示", "AI-powered home design and building-material commerce demo for Central Asia", "Демо платформы AI-дизайна и продажи товаров для дома в Центральной Азии"],
    ["正在准备家居灵感与 AI 设计体验…", "Preparing home inspiration and the AI design studio…", "Готовим идеи для дома и AI-студию дизайна…"],
    ["此演示需要启用 JavaScript。", "This demo requires JavaScript.", "Для работы демо требуется JavaScript."],
    ["跳到主要内容", "Skip to main content", "Перейти к основному содержимому"],
    ["空间灵感，现在可以直接下单。", "Interior inspiration you can order today.", "Интерьерные идеи, которые можно заказать сегодня."],
    ["浏览真实案例、生成 AI 方案，并从本地商家完成交付。", "Explore real interiors, generate an AI concept, and order from local suppliers.", "Смотрите реальные интерьеры, создавайте AI-концепцию и заказывайте у местных поставщиков."],
    ["AI 设计与本地供应链组成一个可落地的家。", "AI design and local supply come together in a home you can actually build.", "AI-дизайн и местные поставки складываются в интерьер, который можно реализовать."],
    ["使用 Google 继续", "Continue with Google", "Продолжить с Google"],
    ["使用 META 继续", "Continue with META", "Продолжить с META"],
    ["以其他演示身份进入", "Enter with another demo role", "Войти под другой демо-ролью"],
    ["中亚语言适配", "Central Asia language support", "Языки Центральной Азии"],
    ["继续即表示您同意演示版服务条款与隐私说明。此页面不连接真实账号。", "By continuing, you accept the demo terms and privacy notice. No real account is connected.", "Продолжая, вы принимаете условия демо и уведомление о конфиденциальности. Реальный аккаунт не подключается."],
    ["从一张房屋照片，到可下单的完整方案。", "From one room photo to a complete, order-ready design.", "От одной фотографии комнаты до готового к заказу проекта."],
    ["为中亚生活方式精选", "Curated for Central Asian living", "Подобрано для жизни в Центральной Азии"],
    ["空间识别、风格生成与商品匹配，自动完成。", "Space analysis, style generation, and product matching—automatically.", "Анализ пространства, подбор стиля и товаров — автоматически."],
    ["上传实景照片，约 10 秒获得一套可落地、可调整、可直接加入清单的方案。", "Upload a real room photo and get an editable, order-ready concept in about 10 seconds.", "Загрузите фото комнаты и примерно за 10 секунд получите редактируемый проект с товарами."],
    ["把灵感带回家", "Bring the look home", "Воплотите образ дома"],
    ["需要更完整的全案？", "Need a complete interior plan?", "Нужен полный дизайн-проект?"],
    ["签约设计师使用同一套 AI 工具，为您的户型、预算和本地供应链定制方案。", "Verified designers use the same AI toolkit to tailor a plan to your layout, budget, and local supply.", "Проверенные дизайнеры используют те же AI-инструменты и адаптируют проект под планировку, бюджет и местные поставки."],
    ["效果图、全景和改造案例均绑定真实演示商品。", "Renders, panoramas, and makeovers are linked to real demo products.", "Визуализации, панорамы и проекты обновления связаны с реальными демо-товарами."],
    ["在温润和克制之间，保留生活的尺度。", "Warmth, restraint, and room for real life.", "Тепло, сдержанность и пространство для реальной жизни."],
    ["本案使用的商品", "Products used in this interior", "Товары из этого интерьера"],
    ["拖动查看空间", "Drag to explore the room", "Перетаскивайте, чтобы осмотреть комнату"],
    ["按住并左右拖动", "Hold and drag left or right", "Удерживайте и перемещайте влево или вправо"],
    ["AI 设计工作室", "AI Design Studio", "AI-студия дизайна"],
    ["系统会自动识别房间、生成方案并匹配商品。", "The system analyzes the room, generates a concept, and matches products automatically.", "Система автоматически анализирует комнату, создаёт концепцию и подбирает товары."],
    ["只需一张房屋照片，其余步骤自动完成。", "One room photo is all you need—the rest is automatic.", "Нужна только одна фотография комнаты — остальное выполняется автоматически."],
    ["支持 JPG、PNG、WebP。建议拍摄完整墙面、地面和窗户。", "Supports JPG, PNG, and WebP. Include full walls, floor, and windows.", "Поддерживаются JPG, PNG и WebP. Снимите стены, пол и окна целиком."],
    ["照片仅在本设备预览，不会上传。", "The photo is previewed only on this device and is not uploaded.", "Фото просматривается только на этом устройстве и не загружается."],
    ["从识别到清单，约 10 秒。", "From analysis to shopping list in about 10 seconds.", "От анализа до списка покупок примерно за 10 секунд."],
    ["解析采光、边界和功能场景。", "Analyze daylight, boundaries, and room function.", "Анализ освещения, границ и назначения комнаты."],
    ["应用中亚温润极简风格。", "Apply a warm Central Asian minimal style.", "Применение тёплого центральноазиатского минимализма."],
    ["只使用平台可售商品形成清单。", "Build the list only from products available on the platform.", "Список формируется только из доступных на платформе товаров."],
    ["使用示例房间演示", "Try the sample room", "Попробовать демо-комнату"],
    ["请保持页面打开，所有步骤将在本地演示中自动完成。", "Keep this page open while the local demo completes every step.", "Не закрывайте страницу: локальное демо автоматически выполнит все этапы."],
    ["空间、风格和商品清单已经准备完成。", "The space, style, and product list are ready.", "Пространство, стиль и список товаров готовы."],
    ["空间尺度、风格和本地商品已匹配完成。", "Room proportions, style, and local products are fully matched.", "Пропорции комнаты, стиль и местные товары подобраны."],
    ["保留窗边通道，采用低矮家具扩大山景视野；暖石材与胡桃木控制在 2:1。", "A clear window-side path and low furniture preserve the mountain view; warm stone and walnut are balanced at 2:1.", "Свободный проход у окна и низкая мебель сохраняют вид на горы; тёплый камень и орех сбалансированы в пропорции 2:1."],
    ["方案商品预估", "Estimated products", "Оценка товаров проекта"],
    ["4 件商品 · 3 个商家 · 配送安装另计", "4 products · 3 sellers · delivery and installation quoted separately", "4 товара · 3 продавца · доставка и монтаж рассчитываются отдельно"],
    ["家居商城", "Home Marketplace", "Магазин для дома"],
    ["所有商品对应已入驻商家，可用于 AI 和设计师方案。", "Every product comes from a verified seller and can be used in AI or designer plans.", "Все товары представлены проверенными продавцами и доступны для AI- и дизайнерских проектов."],
    ["搜索家具、主材、灯具…", "Search furniture, finishes, lighting…", "Поиск мебели, отделки, освещения…"],
    ["没有找到相关商品", "No matching products", "Подходящих товаров нет"],
    ["尝试更换分类或搜索关键词。", "Try another category or search term.", "Выберите другую категорию или поисковый запрос."],
    ["适配中亚住宅尺度与暖色材质体系，可直接用于 AI 方案和设计师清单。", "Sized for Central Asian homes and a warm material palette, ready for AI and designer specifications.", "Подходит для масштаба домов Центральной Азии и тёплой палитры материалов; можно сразу добавить в AI- или дизайнерский проект."],
    ["平台不抽取订单交易佣金", "The platform charges no order commission", "Платформа не взимает комиссию с заказа"],
    ["签约设计师", "Verified Designers", "Проверенные дизайнеры"],
    ["使用平台 AI 工具制作方案，服务报价和佣金规则公开透明。", "Designers use the platform AI toolkit with transparent service prices and commission rules.", "Дизайнеры используют AI-инструменты платформы; цены и правила комиссий прозрачны."],
    ["提交后设计师会在 2 小时内确认时间。", "The designer will confirm the time within two hours.", "Дизайнер подтвердит время в течение двух часов."],
    ["本次仅提交预约，不会产生真实费用。", "This creates a demo booking only; no real charge is made.", "Это только демо-бронирование; реальная оплата не производится."],
    ["保存的案例与灵感会在本设备保留。", "Saved interiors and ideas stay on this device.", "Сохранённые интерьеры и идеи останутся на этом устройстве."],
    ["还没有收藏", "No saved interiors yet", "Пока нет избранного"],
    ["从案例页保存喜欢的空间。", "Save a space you love from the case gallery.", "Сохраните понравившийся интерьер из галереи."],
    ["按商家自动分组，支付后生成独立子订单。", "Products are grouped by seller and become separate fulfillment orders after payment.", "Товары группируются по продавцам и после оплаты создают отдельные заказы на исполнение."],
    ["从 AI 方案、案例或商城加入商品。", "Add products from an AI plan, interior case, or the marketplace.", "Добавьте товары из AI-проекта, кейса или магазина."],
    ["商品已按供应商分组，结算时会自动拆单。", "Products are grouped by supplier and split automatically at checkout.", "Товары сгруппированы по поставщикам и автоматически разделятся при оформлении."],
    ["核对地址和支付方式后完成模拟支付。", "Confirm the address and payment method to complete the demo payment.", "Проверьте адрес и способ оплаты, затем завершите демо-платёж."],
    ["本次订单将按商品所属商家自动拆分。", "This order will be split automatically by product seller.", "Заказ будет автоматически разделён по продавцам товаров."],
    ["点击后仅生成本地演示订单", "Clicking creates a local demo order only", "Нажатие создаст только локальный демо-заказ"],
    ["主订单已按供应商自动拆分，商家将分别完成备货、配送和安装。", "The main order is split by supplier; each seller handles preparation, delivery, and installation.", "Основной заказ разделён по поставщикам; каждый продавец отдельно выполняет подготовку, доставку и монтаж."],
    ["主订单与不同商家的履约进度分层展示。", "Track the main order and each seller’s fulfillment separately.", "Отслеживайте основной заказ и исполнение каждого продавца отдельно."],
    ["每个商家只处理自己的商品和履约状态。", "Each seller manages only its own products and fulfillment status.", "Каждый продавец управляет только своими товарами и статусом исполнения."],
    ["消费者账号", "Customer account", "Аккаунт покупателя"],
    ["切换身份演示完整平台", "Switch roles to explore the full platform", "Переключайте роли, чтобы изучить всю платформу"],
    ["设计师、商家、代理商与运营后台共享订单、商品和结算逻辑。", "Designer, seller, regional agent, and operations workspaces share the same order, product, and settlement logic.", "Кабинеты дизайнера, продавца, регионального агента и оператора используют общую логику заказов, товаров и расчётов."],
    ["语言、演示身份和本地数据。", "Language, demo role, and local data.", "Язык, демо-роль и локальные данные."],
    ["验证中亚多语言长文本布局", "Test multilingual Central Asian layouts", "Проверка длинного многоязычного текста"],
    ["当前区域：Kazakhstan", "Region: Kazakhstan", "Регион: Казахстан"],
    ["固定演示汇率：1 USD = 500 KZT；商品、订单与结算金额仍以 KZT 保存。", "Fixed demo rate: 1 USD = 500 KZT. Products, orders, and settlements remain stored in KZT.", "Фиксированный демо-курс: 1 USD = 500 KZT. Товары, заказы и расчёты по-прежнему хранятся в KZT."],
    ["清除收藏、购物车、订单和后台操作", "Clear favorites, cart, orders, and workspace actions", "Очистить избранное, корзину, заказы и действия кабинетов"],
    ["集中查看沟通、方案和订单状态。", "See conversations, design plans, and order status in one place.", "Просматривайте сообщения, проекты и статусы заказов в одном месте."],
    ["设计方案、商品和订单链接可以在会话中共享。", "Designs, products, and order links can be shared in the conversation.", "В переписке можно делиться проектами, товарами и ссылками на заказы."],
    ["所有方案自动关联消费者账号和商品清单。", "Every plan is linked automatically to the customer account and product list.", "Каждый проект автоматически связан с аккаунтом клиента и списком товаров."],
    ["创建的 SKU 可被 AI 和设计师方案匹配。", "New SKUs can be matched to AI and designer plans.", "Новые SKU можно подбирать для AI- и дизайнерских проектов."],
    ["使用标准模板批量创建商品 SKU。", "Create product SKUs in bulk with the standard template.", "Создавайте SKU товаров массово по стандартному шаблону."],
    ["支持 XLSX / CSV，自动校验分类、价格、库存、图片链接和规格字段。", "Supports XLSX and CSV with automatic validation of categories, prices, stock, image links, and specifications.", "Поддерживаются XLSX и CSV с автоматической проверкой категорий, цен, остатков, ссылок на изображения и характеристик."],
    ["演示不会读取真实文件，将模拟导入 24 个 SKU。", "The demo does not read a real file; it simulates importing 24 SKUs.", "Демо не читает реальный файл, а имитирует импорт 24 SKU."],
    ["商家只接收属于自己的商品订单。", "Sellers receive only orders for their own products.", "Продавцы получают только заказы на свои товары."],
    ["每次更新会同步到消费者订单详情。", "Every update is synchronized to the customer order view.", "Каждое обновление синхронизируется с заказом покупателя."],
    ["平台唯一收入来源，不收取订单交易抽成。", "Platform rent is the only platform revenue; no order commission is charged.", "Аренда платформы — единственный доход платформы; комиссия с заказов не взимается."],
    ["本月新增 12 家商家，租金分成保持增长。", "Twelve sellers joined this month and the regional rent share continues to grow.", "В этом месяце подключились 12 продавцов, а доля региональной аренды продолжает расти."],
    ["跟踪商家从接触、审核、体验到付费的全过程。", "Track sellers from first contact through review, trial, and payment.", "Отслеживайте продавцов от первого контакта до проверки, пробного периода и оплаты."],
    ["通过专属邀请链接追踪线上招商与长期营销分佣。", "Track online seller acquisition and recurring referral commission with a dedicated link.", "Отслеживайте онлайн-привлечение продавцов и долгосрочную реферальную комиссию по персональной ссылке."],
    ["成功入驻并持续缴纳平台租金后，推广人按统一规则获得长期营销分佣。", "When an invited seller joins and keeps paying platform rent, the referrer earns recurring commission under the global rules.", "После подключения приглашённого продавца и регулярной оплаты аренды реферер получает постоянную комиссию по единым правилам."],
    ["所有比例由平台统一配置，数据按月自动结算。", "All rates are configured centrally and settled automatically each month.", "Все ставки настраиваются централизованно и рассчитываются автоматически каждый месяц."],
    ["周期结算后可申请提现，完整明细留存。", "Withdrawals can be requested after settlement, with a complete audit trail.", "После расчёта можно запросить вывод средств; полная детализация сохраняется."],
    ["全域用户、商家、订单、租金与结算状态。", "A complete view of users, sellers, orders, rent, and settlements.", "Общий обзор пользователей, продавцов, заказов, аренды и расчётов."],
    ["开通或暂停商家、设计师和代理商权限。", "Enable or suspend seller, designer, and agent access.", "Включайте или приостанавливайте доступ продавцов, дизайнеров и агентов."],
    ["所有租金、佣金、分成和体验周期全局生效。", "Rent, commission, revenue-share, and trial rules apply globally.", "Правила аренды, комиссий, долей и пробного периода действуют глобально."],
    ["平台统一标准，单个账号不可修改", "Global platform standard; individual accounts cannot override it", "Единый стандарт платформы; отдельный аккаунт не может его изменить"],
    ["金额规则按 KZT 保存，当前按所选币种换算", "Amount rules are stored in KZT and converted to the selected display currency", "Денежные правила хранятся в KZT и пересчитываются в выбранную валюту отображения"],
    ["统一管控设计师佣金、代理商分成和营销分佣。", "Centrally manage designer commission, agent share, and marketing referrals.", "Централизованное управление комиссиями дизайнеров, долями агентов и маркетинговыми выплатами."],
    ["审核设计案例、视频、全景内容和商城商品。", "Review design cases, videos, panoramas, and marketplace products.", "Проверяйте дизайн-кейсы, видео, панорамы и товары магазина."],
    ["演示数据用于展示布局和交互，不代表真实经营结果。", "Demo data illustrates layout and interaction and is not a real business result.", "Демо-данные показывают интерфейс и взаимодействия и не являются реальными бизнес-результатами."],
    ["山景公寓 · 温润极简", "Mountain View Apartment · Warm Minimal", "Квартира с видом на горы · Тёплый минимализм"],
    ["雪岭晨光 · 岩板厨房", "Snow Ridge Morning · Stone Kitchen", "Утро у снежных вершин · Каменная кухня"],
    ["沙丘套房 · 安静睡眠", "Dune Suite · Quiet Sleep", "Спальня в песочных тонах · Тихий сон"],
    ["石与雾 · SPA 浴室", "Stone and Mist · Spa Bathroom", "Камень и туман · SPA-ванная"],
    ["长桌之家 · 家庭餐厅", "The Long Table · Family Dining", "Дом длинного стола · Семейная столовая"],
    ["AI 焕新 · 旧房新生", "AI Refresh · A New Life for an Old Room", "AI-обновление · Новая жизнь старой комнаты"],
    ["以阿拉木图山景为画框，用石材、胡桃木和羊毛织物建立温暖而克制的居住氛围。", "The Almaty mountain view becomes a living frame, balanced by stone, walnut, and wool in a warm, restrained interior.", "Вид на горы Алматы становится живой картиной, а камень, орех и шерсть создают тёплый и сдержанный интерьер."],
    ["深木柜体与浅岩板形成稳定对比，双向动线适合家庭聚会与日常烹饪。", "Dark wood cabinetry and pale stone create a grounded contrast, with two-way circulation for daily cooking and family gatherings.", "Тёмное дерево и светлый камень создают спокойный контраст, а двусторонний проход удобен для готовки и семейных встреч."],
    ["对称灯光和低饱和织物构成安静包裹感，减少视觉信息以改善睡眠。", "Symmetrical lighting and muted textiles create a quiet cocoon with less visual noise for better sleep.", "Симметричный свет и приглушённый текстиль создают спокойный кокон и уменьшают визуальный шум для лучшего сна."],
    ["连续石材纹理、弧形山景窗和柔和间接光，让日常洗浴接近酒店 SPA 体验。", "Continuous stone grain, an arched mountain window, and soft indirect light turn the everyday bath into a hotel-spa ritual.", "Непрерывный рисунок камня, арочное окно с видом на горы и мягкий отражённый свет создают атмосферу гостиничного SPA."],
    ["为多代家庭聚餐设计的长桌空间，传统纹样只保留在地毯和器物的细节中。", "A long-table room for multi-generational meals, with traditional motifs reserved for the rug and small objects.", "Пространство с длинным столом для семейных встреч нескольких поколений; традиционные мотивы остаются в ковре и деталях."],
    ["从空房照片自动识别采光与尺度，匹配在售商品并生成可直接下单的完整软装方案。", "AI reads light and proportions from an empty-room photo, matches in-stock products, and creates a complete order-ready furnishing plan.", "AI определяет освещение и масштаб по фото пустой комнаты, подбирает товары в наличии и создаёт готовый к заказу интерьер."],
    ["Ayla 弧形三人沙发", "Ayla Curved Three-seat Sofa", "Трёхместный изогнутый диван Ayla"],
    ["Alatau 落地灯", "Alatau Floor Lamp", "Торшер Alatau"],
    ["Saryarka 云纹岩板", "Saryarka Cloud-vein Sintered Stone", "Керамогранит Saryarka с облачным рисунком"],
    ["Tumar 胡桃木餐桌", "Tumar Walnut Dining Table", "Обеденный стол Tumar из ореха"],
    ["Steppe 手织羊毛地毯", "Steppe Handwoven Wool Rug", "Шерстяной ковёр Steppe ручной работы"],
    ["Orda 台上盆组合", "Orda Countertop Basin Set", "Комплект накладной раковины Orda"],
    ["Barys 岩板岛台模块", "Barys Stone Kitchen Island", "Кухонный остров Barys из камня"],
    ["Samal 软包床", "Samal Upholstered Bed", "Мягкая кровать Samal"],
    ["Medeu 石材边几", "Medeu Travertine Side Table", "Приставной столик Medeu из травертина"],
    ["Dala 餐椅两件套", "Dala Dining Chair Pair", "Комплект из двух стульев Dala"],
    ["高密度海绵 / 羊毛混纺", "High-density foam / wool blend", "Пена высокой плотности / шерстяная смесь"],
    ["金属 / 亚麻灯罩", "Metal / linen shade", "Металл / льняной абажур"],
    ["暖白云纹", "Warm white cloud vein", "Тёплый белый с облачными прожилками"],
    ["烧结岩板", "Sintered stone", "Спечённый камень"],
    ["FSC 胡桃木", "FSC walnut", "Орех FSC"],
    ["新西兰羊毛", "New Zealand wool", "Новозеландская шерсть"],
    ["陶瓷 / 拉丝镍", "Ceramic / brushed nickel", "Керамика / матовый никель"],
    ["岩板 / 胡桃木", "Sintered stone / walnut", "Спечённый камень / орех"],
    ["亚麻混纺 / 实木", "Linen blend / solid wood", "Льняная смесь / массив дерева"],
    ["白蜡木 / 皮革", "Ash wood / leather", "Ясень / кожа"],
    ["擅长以天然材料和克制细节连接国际极简与中亚家庭生活。", "She connects international minimalism with Central Asian family life through natural materials and restrained detail.", "Она соединяет международный минимализм с бытом центральноазиатской семьи через натуральные материалы и сдержанные детали."],
    ["空间规划与 AI 商品匹配专家，关注预算、采光和真实落地。", "A specialist in space planning and AI product matching, focused on budget, daylight, and buildability.", "Специалист по планировке и AI-подбору товаров с вниманием к бюджету, свету и реализуемости."],
    ["用光线、织物和安静比例营造长期舒适的居住空间。", "She uses light, textiles, and calm proportions to create lasting comfort.", "С помощью света, текстиля и спокойных пропорций она создаёт долговременный комфорт."],
    ["专注天然石材、卫浴和精品住宅的细节设计。", "Focused on natural stone, bathrooms, and finely detailed residences.", "Специализируется на натуральном камне, ванных и детально проработанных жилых интерьерах."],
    ["我已经根据您的采光调整了客厅材质。", "I adjusted the living-room materials to suit your daylight.", "Я скорректировала материалы гостиной с учётом вашего освещения."],
    ["您好，我看过您收藏的山景公寓案例。", "Hello, I reviewed the mountain-view apartment you saved.", "Здравствуйте, я посмотрела сохранённый вами проект квартиры с видом на горы."],
    ["沙发可以安排本周六送达。", "The sofa can be delivered this Saturday.", "Диван можно доставить в эту субботу."],
    ["您的订单已完成自动拆单。", "Your order has been split automatically.", "Ваш заказ автоматически разделён."],
    ["AI 灵感周已上线", "AI Inspiration Week is live", "Неделя AI-вдохновения уже началась"],
    ["上传房间照片即可生成可下单方案。", "Upload a room photo to generate an order-ready design.", "Загрузите фото комнаты, чтобы создать готовый к заказу проект."],
    ["子订单配送更新", "Fulfillment update", "Обновление доставки"],
    ["Arman Living 已完成备货并交付配送。", "Arman Living has prepared the order and handed it to delivery.", "Arman Living подготовил заказ и передал его в доставку."],
    ["设计师回复了您", "Your designer replied", "Дизайнер ответил вам"],
    ["Aigerim 已更新客厅材质方案。", "Aigerim updated the living-room material concept.", "Айгерим обновила концепцию материалов гостиной."],
    ["现代轻奢", "Modern Refined", "Современная элегантность"],
    ["自然现代", "Natural Modern", "Современный природный"],
    ["柔和极简", "Soft Minimal", "Мягкий минимализм"],
    ["国际轻奢", "International Refined", "Международная элегантность"],
    ["中亚当代", "Contemporary Central Asian", "Современный центральноазиатский"],
    ["AI快速改造", "Rapid AI Makeover", "Быстрое AI-обновление"],
    ["酒店式住宅", "Hotel-inspired Residence", "Резиденция в стиле отеля"],
    ["石材空间", "Stone Interiors", "Каменные интерьеры"],
    ["暖棕灰", "Warm taupe", "Тёплый тауп"], ["山景", "Mountain view", "Вид на горы"], ["木饰面", "Wood veneer", "Деревянная отделка"],
    ["岩板", "Sintered stone", "Спечённый камень"], ["深木色", "Dark wood", "Тёмное дерево"], ["岛台", "Kitchen island", "Кухонный остров"],
    ["低照度", "Low ambient light", "Мягкое освещение"], ["织物", "Textiles", "Текстиль"], ["对称", "Symmetry", "Симметрия"],
    ["天然石", "Natural stone", "Натуральный камень"], ["弧形窗", "Arched window", "Арочное окно"], ["水疗", "Spa", "SPA"],
    ["长桌", "Long table", "Длинный стол"], ["暖光", "Warm light", "Тёплый свет"], ["聚会", "Gathering", "Встречи"],
    ["AI方案", "AI concept", "AI-проект"], ["快速改造", "Quick makeover", "Быстрое обновление"], ["可下单", "Order-ready", "Готово к заказу"],
    ["家具", "Furniture", "Мебель"], ["主材", "Finishes", "Отделочные материалы"], ["灯具", "Lighting", "Освещение"], ["软装", "Decor", "Декор"], ["卫浴", "Bathroom", "Ванная"], ["厨房", "Kitchen", "Кухня"],
    ["燕麦米", "Oatmeal", "Овсяно-бежевый"], ["拉丝暖铜", "Brushed warm brass", "Тёплая шлифованная латунь"], ["深胡桃", "Dark walnut", "Тёмный орех"],
    ["沙岩棕", "Sandstone brown", "Песочно-коричневый"], ["哑光暖白", "Matte warm white", "Матовый тёплый белый"], ["石灰岩灰", "Limestone gray", "Серый известняк"],
    ["暖沙色", "Warm sand", "Тёплый песочный"], ["洞石米", "Travertine beige", "Бежевый травертин"], ["烟熏木", "Smoked wood", "Копчёное дерево"],
    ["AI精选", "AI pick", "Выбор AI"], ["热卖", "Bestseller", "Хит"], ["每㎡", "per m²", "за м²"], ["手工", "Handmade", "Ручная работа"],
    ["本地工艺", "Local craft", "Местное ремесло"], ["套装", "Set", "Комплект"], ["定制", "Made to order", "На заказ"], ["舒睡", "Sleep comfort", "Комфортный сон"], ["组合", "Pair", "Комплект"],
    ["平均 12 分钟回复", "Usually replies in 12 minutes", "Обычно отвечает за 12 минут"], ["平均 20 分钟回复", "Usually replies in 20 minutes", "Обычно отвечает за 20 минут"],
    ["1 小时内回复", "Replies within 1 hour", "Отвечает в течение 1 часа"], ["2 小时内回复", "Replies within 2 hours", "Отвечает в течение 2 часов"],
    ["3–5天", "3–5 days", "3–5 дней"], ["5–8天", "5–8 days", "5–8 дней"], ["2–4天", "2–4 days", "2–4 дня"],
    ["履约中", "In fulfillment", "В исполнении"], ["配送中", "In delivery", "Доставляется"], ["备货完成", "Ready to ship", "Готово к отправке"],
    ["等待接单", "Awaiting acceptance", "Ожидает принятия"], ["备货中", "Preparing", "Подготовка"], ["安装中", "Installing", "Монтаж"], ["已完成", "Completed", "Завершено"],
    ["已支付", "Paid", "Оплачено"], ["待商家确认", "Awaiting seller", "Ожидает продавца"], ["待审核", "Pending review", "На проверке"], ["已通过", "Approved", "Одобрено"], ["已驳回", "Rejected", "Отклонено"],
    ["资料审核", "Document review", "Проверка документов"], ["体验中", "On trial", "Пробный период"], ["待签约", "Awaiting contract", "Ожидает договора"], ["新线索", "New lead", "Новый лид"],
    ["已开通", "Active", "Активен"], ["已认证", "Verified", "Проверен"], ["审核中", "Under review", "На проверке"], ["暂停", "Suspended", "Приостановлен"],
    ["年度", "Annual", "Годовой"], ["签约", "Contracted", "По договору"], ["体验", "Trial", "Пробный"],
    ["设计案例", "Design case", "Дизайн-кейс"], ["视频案例", "Video case", "Видео-кейс"], ["商品", "Product", "Товар"],
    ["等待上传", "Waiting for upload", "Ожидание загрузки"], ["识别空间边界与采光", "Reading room boundaries and daylight", "Анализ границ комнаты и освещения"],
    ["生成布局与材质方案", "Generating layout and materials", "Создание планировки и материалов"], ["匹配本地在售商品", "Matching locally available products", "Подбор местных товаров в наличии"],
    ["渲染最终效果图", "Rendering the final image", "Рендер финального изображения"], ["方案已完成", "Design complete", "Проект готов"],
    ["识别空间", "Analyze space", "Анализ пространства"], ["生成方案", "Generate concept", "Создание проекта"], ["匹配商品", "Match products", "Подбор товаров"], ["效果图生成", "Render image", "Создание визуализации"],
    ["首页", "Home", "Главная"], ["案例", "Cases", "Проекты"], ["AI设计", "AI Design", "AI-дизайн"], ["商城", "Shop", "Магазин"], ["设计师", "Designers", "Дизайнеры"],
    ["订单", "Orders", "Заказы"], ["我的", "Profile", "Профиль"], ["消息", "Messages", "Сообщения"], ["通知", "Notifications", "Уведомления"], ["清单", "List", "Список"],
    ["消费者", "Customer", "Покупатель"], ["商家", "Seller", "Продавец"], ["区域代理", "Regional agent", "Региональный агент"], ["代理商", "Agent", "Агент"], ["平台运营", "Operations", "Оператор платформы"],
    ["概览", "Overview", "Обзор"], ["客户方案", "Client plans", "Проекты клиентов"], ["客户", "Clients", "Клиенты"], ["佣金", "Commission", "Комиссия"], ["发布案例", "Publish case", "Опубликовать кейс"], ["公开主页", "Public profile", "Публичный профиль"],
    ["商品管理", "Products", "Товары"], ["子订单", "Seller orders", "Заказы продавца"], ["平台租金", "Platform rent", "Аренда платформы"], ["经营分析", "Analytics", "Аналитика"],
    ["区域概览", "Region overview", "Обзор региона"], ["招商线索", "Seller leads", "Лиды продавцов"], ["推广邀请", "Referrals", "Приглашения"], ["区域分成", "Regional share", "Региональная доля"], ["结算提现", "Settlements", "Расчёты"], ["区域分析", "Regional analytics", "Аналитика региона"],
    ["平台总览", "Platform overview", "Обзор платформы"], ["账号权限", "Accounts & access", "Аккаунты и доступ"], ["统一规则", "Global rules", "Единые правила"], ["结算", "Settlements", "Расчёты"], ["内容审核", "Content review", "Проверка контента"], ["全域数据", "Global analytics", "Общая аналитика"],
    ["联系平台支持", "Contact platform support", "Связаться с поддержкой"], ["返回工作台", "Back to workspace", "Вернуться в кабинет"], ["购物清单", "Shopping list", "Список покупок"],
    ["探索案例", "Explore cases", "Смотреть проекты"], ["上传房屋照片", "Upload room photo", "Загрузить фото комнаты"], ["开始 AI 设计", "Start AI design", "Начать AI-дизайн"], ["浏览设计师", "Browse designers", "Смотреть дизайнеров"],
    ["空间灵感", "Interior Inspiration", "Идеи интерьера"], ["AI 设计同款", "Design this look with AI", "Создать такой интерьер с AI"], ["查看全部", "View all", "Смотреть все"],
    ["设计故事", "Design story", "История проекта"], ["本案设计师", "Project designer", "Дизайнер проекта"], ["查看主页", "View profile", "Открыть профиль"], ["整套加入清单", "Add full set", "Добавить весь комплект"],
    ["重新开始", "Start over", "Начать заново"], ["上传房屋照片", "Upload a room photo", "Загрузить фото комнаты"], ["选择照片", "Choose photo", "Выбрать фото"], ["拍摄示例", "Photo example", "Пример фото"], ["首选风格", "Preferred style", "Предпочитаемый стиль"],
    ["查看完整方案", "View full design", "Открыть полный проект"], ["保存方案", "Save design", "Сохранить проект"], ["改造前", "Before", "До"], ["AI 方案", "AI Design", "AI-проект"], ["比较改造前后", "Compare before and after", "Сравнить до и после"],
    ["方案购物清单", "Design shopping list", "Список товаров проекта"], ["AI 匹配度", "AI match", "Совпадение AI"], ["清除筛选", "Clear filters", "Сбросить фильтры"],
    ["条评价", " reviews", " отзывов"], ["库存", "Stock", "В наличии"], ["颜色", "Color", "Цвет"], ["材质", "Material", "Материал"], ["规格", "Size", "Размер"], ["履约", "Fulfillment", "Исполнение"], ["数量", "Quantity", "Количество"],
    ["加入方案清单", "Add to design list", "Добавить в проект"], ["咨询商家", "Ask seller", "Написать продавцу"], ["平台认证商家", "Verified seller", "Проверенный продавец"], ["搭配建议", "Styling suggestions", "Рекомендации по сочетанию"],
    ["预约设计服务", "Book design service", "Заказать дизайн"], ["全案服务起", "Full-service design from", "Полный дизайн от"], ["个已完成项目", " completed projects", " завершённых проектов"], ["先聊一聊", "Message first", "Сначала написать"],
    ["例如：168㎡新房，希望客厅保留山景视线，预算约", "Example: a 168m² new home that preserves the mountain view, with a budget of", "Например: новый дом 168 м² с сохранением вида на горы и бюджетом"],
    ["希望沟通日期", "Preferred consultation date", "Желаемая дата консультации"], ["时间段", "Time slot", "Время"], ["空间与需求", "Space and requirements", "Пространство и задачи"], ["确认预约", "Confirm booking", "Подтвердить запись"],
    ["全案设计服务", "Full interior design", "Полный дизайн интерьера"], ["1 对 1 需求沟通", "One-to-one brief", "Индивидуальное обсуждение"], ["AI 户型识别与商品匹配", "AI layout analysis and product matching", "AI-анализ планировки и подбор товаров"], ["完整效果图与购物清单", "Complete renders and shopping list", "Полные визуализации и список товаров"], ["两轮方案调整", "Two revision rounds", "Два раунда правок"], ["服务起价", "Service from", "Стоимость от"],
    ["我的收藏", "My Favorites", "Избранное"], ["浏览案例", "Browse cases", "Смотреть проекты"], ["清单还是空的", "Your list is empty", "Список пока пуст"], ["浏览商城", "Browse shop", "Открыть магазин"], ["清空", "Clear", "Очистить"],
    ["供应商", "Supplier", "Поставщик"], ["商品小计", "Product subtotal", "Сумма товаров"], ["配送与安装", "Delivery and installation", "Доставка и монтаж"], ["平台交易佣金", "Platform transaction fee", "Комиссия платформы"], ["预计合计", "Estimated total", "Итого"], ["确认选购", "Continue to checkout", "Перейти к оформлению"],
    ["确认订单", "Review order", "Проверка заказа"], ["配送地址", "Delivery address", "Адрес доставки"], ["支付方式", "Payment method", "Способ оплаты"], ["更换", "Change", "Изменить"], ["拆单预览", "Order split preview", "Предпросмотр разделения заказа"], ["独立履约", "Separate fulfillment", "Отдельное исполнение"], ["商品合计", "Products", "Товары"], ["商家子订单", "Seller orders", "Заказы продавцов"], ["平台抽成", "Platform fee", "Комиссия платформы"], ["应付", "Total due", "К оплате"], ["立即支付", "Pay now", "Оплатить"],
    ["支付成功", "Payment successful", "Оплата прошла"], ["主订单", "Main order", "Основной заказ"], ["支付金额", "Amount paid", "Сумма оплаты"], ["查看订单", "View order", "Открыть заказ"], ["返回首页", "Back home", "На главную"],
    ["我的订单", "My Orders", "Мои заказы"], ["查看详情", "View details", "Подробнее"], ["订单详情", "Order details", "Детали заказа"], ["联系商家", "Contact seller", "Связаться с продавцом"],
    ["个人中心", "Profile", "Профиль"], ["进行中", "In progress", "В работе"], ["预约", "Bookings", "Записи"], ["收藏灵感", "Saved inspiration", "Сохранённые идеи"], ["即时沟通", "Messages", "Сообщения"], ["通知中心", "Notification center", "Центр уведомлений"], ["偏好设置", "Preferences", "Настройки"],
    ["界面语言", "Interface language", "Язык интерфейса"], ["价格与币种", "Pricing and currency", "Цены и валюта"], ["演示身份", "Demo role", "Демо-роль"], ["重置演示数据", "Reset demo data", "Сбросить демо-данные"], ["切换", "Switch", "Сменить"], ["重置", "Reset", "Сбросить"],
    ["价格显示已切换为", "Display currency changed to", "Валюта отображения изменена на"],
    ["全部已读", "Mark all read", "Прочитать все"], ["输入消息", "Type a message", "Введите сообщение"], ["添加附件", "Add attachment", "Добавить вложение"], ["发送", "Send", "Отправить"],
    ["设计师工作台", "Designer Workspace", "Кабинет дизайнера"], ["客户管理", "Client Management", "Клиенты"], ["佣金收益", "Commission Earnings", "Комиссионный доход"], ["主页维护", "Profile Editor", "Редактор профиля"],
    ["商家工作台", "Seller Workspace", "Кабинет продавца"], ["商品编辑", "Product Editor", "Редактор товара"], ["批量导入", "Bulk Import", "Массовый импорт"], ["子订单管理", "Seller Orders", "Заказы продавца"], ["履约详情", "Fulfillment Details", "Детали исполнения"],
    ["区域运营台", "Regional Workspace", "Региональный кабинет"], ["结算与提现", "Settlements & Withdrawals", "Расчёты и вывод"], ["区域数据分析", "Regional Analytics", "Аналитика региона"],
    ["平台运营总览", "Platform Operations", "Операционный обзор"], ["账号与权限", "Accounts & Permissions", "Аккаунты и права"], ["统一规则配置", "Global Rules", "Единые правила"], ["全平台结算", "Platform Settlements", "Расчёты платформы"], ["全域经营分析", "Global Business Analytics", "Общая бизнес-аналитика"],
    ["新建商品", "New product", "Новый товар"], ["商品名称", "Product name", "Название товара"], ["分类", "Category", "Категория"], ["价格", "Price", "Цена"], ["交付周期", "Lead time", "Срок поставки"], ["商品说明", "Product description", "Описание товара"], ["保存并上架", "Save and publish", "Сохранить и опубликовать"],
    ["下载模板", "Download template", "Скачать шаблон"], ["拖入商品表格", "Drop a product spreadsheet", "Перетащите таблицу товаров"], ["选择演示表格", "Choose demo spreadsheet", "Выбрать демо-таблицу"], ["最近导入完成", "Latest import completed", "Последний импорт завершён"], ["查看商品", "View products", "Открыть товары"],
    ["推进履约", "Advance fulfillment", "Обновить исполнение"], ["商品清单", "Product list", "Список товаров"], ["年度服务已开通", "Annual service is active", "Годовой тариф активен"], ["免费体验剩余 12 天", "12 trial days remaining", "Осталось 12 дней пробного периода"], ["开通年度服务", "Activate annual service", "Подключить годовой тариф"],
    ["新增招商线索", "Add seller lead", "Добавить лид продавца"], ["招商进度", "Acquisition pipeline", "Воронка привлечения"], ["区域增长", "Regional growth", "Рост региона"], ["新建线索", "New lead", "Новый лид"], ["商家名称", "Seller name", "Название продавца"], ["所在城市", "City", "Город"], ["联系人", "Contact", "Контакт"], ["保存线索", "Save lead", "Сохранить лид"],
    ["邀请本地商家加入 NOMAD HOME", "Invite local sellers to NOMAD HOME", "Пригласите местных продавцов в NOMAD HOME"], ["复制", "Copy", "Копировать"], ["已复制", "Copied", "Скопировано"], ["链接访问", "Link visits", "Переходы по ссылке"], ["提交资料", "Applications", "Заявки"],
    ["本月预计", "Estimated this month", "Ожидается в этом месяце"], ["营销分佣", "Referral commission", "Реферальная комиссия"], ["待结算", "Pending settlement", "К расчёту"], ["统一分成比例", "Global share rate", "Единая ставка доли"], ["可提现余额", "Available balance", "Доступный баланс"], ["申请提现", "Request withdrawal", "Запросить вывод"], ["提现审核中", "Withdrawal under review", "Вывод на проверке"],
    ["运行月度结算", "Run monthly settlement", "Выполнить месячный расчёт"], ["注册用户", "Registered users", "Зарегистрированные пользователи"], ["付费商家", "Paying sellers", "Платящие продавцы"], ["本月租金收入", "Rent revenue this month", "Доход от аренды за месяц"], ["待审核内容", "Content to review", "Контент на проверке"], ["全域增长", "Platform growth", "Рост платформы"], ["需要处理", "Needs attention", "Требует внимания"],
    ["商家月度租金", "Monthly seller rent", "Месячная аренда продавца"], ["设计师佣金比例", "Designer commission rate", "Ставка комиссии дизайнера"], ["代理商租金分成", "Agent rent share", "Доля агента от аренды"], ["线上营销分佣", "Online referral commission", "Онлайн-реферальная комиссия"], ["商家免费体验", "Seller free trial", "Бесплатный период продавца"], ["保存并全局生效", "Save and apply globally", "Сохранить и применить глобально"],
    ["设计师佣金", "Designer commission", "Комиссия дизайнеров"], ["代理商分成", "Agent share", "Доля агентов"], ["执行月度结算", "Run monthly settlement", "Выполнить месячный расчёт"], ["本月结算已执行", "This month is settled", "Расчёт за месяц выполнен"],
    ["驳回", "Reject", "Отклонить"], ["通过", "Approve", "Одобрить"], ["导出报告", "Export report", "Экспортировать отчёт"], ["趋势", "Trend", "Динамика"], ["渠道构成", "Channel mix", "Структура каналов"], ["当前周期", "Current period", "Текущий период"], ["上周期", "Previous period", "Предыдущий период"],
    ["查看", "View", "Открыть"], ["全部", "All", "Все"], ["更多", "More", "Ещё"], ["返回", "Back", "Назад"], ["收藏", "Save", "Сохранить"], ["取消收藏", "Remove from favorites", "Удалить из избранного"], ["设置", "Settings", "Настройки"],
    ["空间", "Space", "Пространство"], ["面积", "Area", "Площадь"], ["城市", "City", "Город"], ["风格", "Style", "Стиль"], ["效果图", "Render", "Визуализация"], ["全景", "Panorama", "Панорама"], ["视频", "Video", "Видео"], ["改造", "Makeover", "Обновление"],
    ["进度", "Progress", "Прогресс"], ["生成进度", "Generation progress", "Прогресс создания"], ["布局与材质", "Layout & materials", "Планировка и материалы"], ["商品匹配", "Product matching", "Подбор товаров"], ["完成", "Complete", "Готово"],
    ["件商品", " products", " товара"], ["个商家", " sellers", " продавца"], ["个项目", " projects", " проектов"], ["个子订单", " seller orders", " заказов продавцов"], ["个区域", " regions", " регионов"], ["笔", " transactions", " операций"],
    ["刚刚", "Just now", "Только что"], ["昨天", "Yesterday", "Вчера"], ["小时前", " hours ago", " часов назад"], ["分钟前", " minutes ago", " минут назад"], ["周一", "Monday", "Понедельник"], ["周二", "Tuesday", "Вторник"], ["周六", "Saturday", "Суббота"],
    ["今天", "Today", "Сегодня"], ["天", " days", " дней"], ["月", "month", "месяц"], ["年", "year", "год"],
    ["近 6 个月", "Last 6 months", "Последние 6 месяцев"], ["近 12 周", "Last 12 weeks", "Последние 12 недель"], ["近30天", "Last 30 days", "Последние 30 дней"],
    ["本地数据异常，已恢复演示状态", "Local data was invalid; demo state has been restored", "Локальные данные повреждены; демо-состояние восстановлено"], ["演示数据已重置", "Demo data reset", "Демо-данные сброшены"], ["演示数据已同步", "Demo data synced", "Демо-данные синхронизированы"],
    ["收藏状态已更新", "Favorite updated", "Избранное обновлено"], ["商品已加入方案清单", "Product added to the design list", "Товар добавлен в список проекта"], ["整套商品已加入方案清单", "Full set added to the design list", "Весь комплект добавлен в список проекта"], ["清单已清空", "List cleared", "Список очищен"],
    ["支付成功，订单已自动拆分", "Payment successful; the order was split automatically", "Оплата прошла; заказ автоматически разделён"], ["预约已提交", "Booking submitted", "Запись отправлена"], ["设计师将在 2 小时内确认时间。", "The designer will confirm the time within two hours.", "Дизайнер подтвердит время в течение двух часов."],
    ["通知已全部标记为已读", "All notifications marked as read", "Все уведомления отмечены как прочитанные"], ["推广邀请已复制", "Referral link copied", "Ссылка-приглашение скопирована"], ["招商线索已创建", "Seller lead created", "Лид продавца создан"],
    ["统一规则已保存并全局生效", "Global rules saved and applied", "Единые правила сохранены и применены"], ["月度结算演示已执行", "Monthly demo settlement completed", "Демо-расчёт за месяц выполнен"], ["账号权限已更新", "Account permissions updated", "Права аккаунта обновлены"], ["商品状态已更新", "Product status updated", "Статус товара обновлён"], ["履约状态已同步给消费者", "Fulfillment status synchronized to the customer", "Статус исполнения синхронизирован с покупателем"],
    ["案例已提交平台审核", "Case submitted for platform review", "Кейс отправлен на проверку платформы"], ["演示信息已保存", "Demo information saved", "Демо-информация сохранена"], ["提现申请已提交审核", "Withdrawal request submitted for review", "Запрос на вывод отправлен на проверку"], ["演示报告已准备（真实下载不在本轮范围）", "Demo report prepared (real download is outside this demo)", "Демо-отчёт готов (реальная загрузка не входит в демо)"],
    ["请选择 JPG、PNG 或 WebP 图片", "Choose a JPG, PNG, or WebP image", "Выберите изображение JPG, PNG или WebP"], ["欢迎进入 NOMAD HOME 演示", "Welcome to the NOMAD HOME demo", "Добро пожаловать в демо NOMAD HOME"],
    ["已切换为", "Switched to", "Роль изменена на"], ["已拆分为", "Split into", "Разделено на"], ["状态", "Status", "Статус"], ["方案", "Design", "Проект"], ["预算", "Budget", "Бюджет"], ["项目", "Project", "Проект"], ["角色", "Role", "Роль"], ["权限", "Access", "Доступ"], ["区域", "Region", "Регион"],
    ["为真实生活设计的家", "A home designed for real life", "Дом, созданный для реальной жизни"], ["下午好", "Good afternoon", "Добрый день"], ["主卧焕新", "Primary bedroom refresh", "Обновление главной спальни"], ["主卧", "Primary bedroom", "Главная спальня"], ["全屋", "Whole home", "Весь дом"],
    ["个人简介", "Bio", "О себе"], ["保存主页", "Save profile", "Сохранить профиль"], ["保存的", "Saved", "Сохранённые"], ["显示名称", "Display name", "Отображаемое имя"], ["更换头像", "Change avatar", "Сменить аватар"],
    ["使用现有案例素材", "Use an existing case image", "Использовать изображение из существующего кейса"], ["上传效果图或视频", "Upload a render or video", "Загрузить визуализацию или видео"], ["案例标题", "Case title", "Название кейса"], ["案例说明", "Case description", "Описание кейса"], ["案例发布后进入平台内容审核。", "Published cases enter platform review.", "Опубликованные кейсы проходят проверку платформы."],
    ["例如：Medeu 山景公寓", "Example: Medeu Mountain View Apartment", "Например: квартира Medeu с видом на горы"], ["说明空间、材质、预算和设计策略", "Describe the space, materials, budget, and design strategy", "Опишите пространство, материалы, бюджет и дизайн-стратегию"], ["提交审核", "Submit for review", "Отправить на проверку"],
    ["进行中的方案", "Active designs", "Активные проекты"], ["待确认", "Awaiting confirmation", "Ожидает подтверждения"], ["等待反馈", "Awaiting feedback", "Ожидает обратной связи"], ["方案确认", "Design confirmation", "Подтверждение проекта"], ["方案详情", "Design details", "Детали проекта"], ["方案进度", "Design progress", "Прогресс проекта"], ["客户确认与调整", "Client review and revisions", "Согласование и правки клиента"], ["需求与户型确认", "Brief and layout confirmed", "Задача и планировка подтверждены"], ["需求沟通", "Brief discussion", "Обсуждение задачи"], ["联系客户", "Contact client", "Связаться с клиентом"], ["同步给客户", "Sync to client", "Синхронизировать клиенту"],
    ["活跃客户", "Active clients", "Активные клиенты"], ["新咨询", "New inquiries", "Новые обращения"], ["待跟进", "Follow-up needed", "Требует связи"], ["关联订单", "Linked order", "Связанный заказ"], ["尚未建立预算", "Budget not set", "Бюджет не задан"], ["方案带来的商品访问占 42%", "Design-led product visits account for 42%", "42% просмотров товаров приходит из проектов"],
    ["待结算佣金", "Commission pending", "Комиссия к расчёту"], ["本月已结算", "Settled this month", "Рассчитано в этом месяце"], ["方案转化率", "Design conversion", "Конверсия проектов"], ["行业前 12%", "Top 12% in category", "Топ-12% в категории"], ["方案商品转化贡献了本月 64% 佣金", "Design-product conversion generated 64% of this month’s commission", "Конверсия товаров из проектов принесла 64% комиссии за месяц"], ["佣金比例由平台统一配置，设计师无权单独修改。", "Commission rates are set globally and cannot be changed by an individual designer.", "Ставки комиссии задаются платформой и не могут изменяться отдельным дизайнером."], ["佣金明细", "Commission details", "Детализация комиссии"], ["导出明细", "Export details", "Экспортировать детали"],
    ["在售 SKU", "Active SKUs", "Активные SKU"], ["待处理子订单", "Seller orders to process", "Заказы продавца к обработке"], ["本月成交", "Sales this month", "Продажи за месяц"], ["商品状态正常", "Products are healthy", "Товары в норме"], ["免费体验期剩余 12 天，3 个子订单需要处理。", "Twelve trial days remain and three seller orders need attention.", "Осталось 12 дней пробного периода; три заказа требуют обработки."], ["新建商品", "Create product", "Создать товар"], ["上下架", "Availability", "Публикация"], ["在售", "Active", "В продаже"], ["已下架", "Inactive", "Снято с продажи"], ["商品图示例", "Product image example", "Пример изображения товара"], ["更换图片", "Change image", "Сменить изображение"], ["适合大尺度客厅的低靠背弧形沙发，保留窗景视线。", "A low-back curved sofa for generous living rooms that keeps the window view open.", "Низкий изогнутый диван для просторной гостиной, сохраняющий вид из окна."],
    ["缴费记录", "Billing history", "История платежей"], ["开始日期", "Start date", "Дата начала"], ["年度方案", "Annual plan", "Годовой тариф"], ["免费体验", "Free trial", "Пробный период"], ["已结束", "Ended", "Завершён"], ["可提现", "Available", "Доступно"], ["已到账", "Paid out", "Выплачено"], ["已过冻结期", "Cleared", "Разблокировано"],
    ["区域付费商家", "Regional paying sellers", "Платящие продавцы региона"], ["预计区域分成", "Estimated regional share", "Ожидаемая доля региона"], ["活跃设计师", "Active designers", "Активные дизайнеры"], ["线上推广贡献 31% 新增商家", "Online referrals contributed 31% of new sellers", "Онлайн-рекомендации привели 31% новых продавцов"], ["招商、区域增长与分成", "Seller acquisition, regional growth, and revenue share", "Привлечение продавцов, рост региона и распределение дохода"],
    ["最近结算", "Latest settlement", "Последний расчёт"], ["结算单", "Settlement", "Расчёт"], ["周期", "Period", "Период"], ["来源", "Source", "Источник"], ["比例", "Rate", "Ставка"], ["预计收益", "Estimated earnings", "Ожидаемый доход"], ["预计交付", "Estimated delivery", "Ожидаемая доставка"], ["金额", "Amount", "Сумма"], ["阶段", "Stage", "Этап"],
    ["月活用户", "Monthly active users", "Активные пользователи за месяц"], ["订单金额", "Order value", "Сумма заказов"], ["平台唯一收入", "Platform-only revenue", "Единственный доход платформы"], ["平台统一计费", "Central platform billing", "Единый биллинг платформы"], ["平台规则", "Platform rules", "Правила платформы"], ["账号", "Account", "Аккаунт"], ["内容", "Content", "Контент"], ["类型", "Type", "Тип"], ["服务", "Service", "Услуга"],
    ["访客", "Visitors", "Посетители"], ["商品曝光", "Product impressions", "Показы товаров"], ["加购率", "Add-to-list rate", "Добавление в список"], ["成交额", "Revenue", "Оборот"], ["转化稳定", "Stable conversion", "Стабильная конверсия"], ["同比", "YoY", "Год к году"], ["续费率", "Renewal rate", "Продление"], ["收益趋势", "Earnings trend", "Динамика дохода"], ["平均评分", "Average rating", "Средняя оценка"], ["平均回复时间", "Average response time", "Среднее время ответа"],
    ["待处理", "Pending", "Ожидает"], ["待执行", "Pending", "Ожидает выполнения"], ["待履约", "Awaiting fulfillment", "Ожидает исполнения"], ["待确认", "Awaiting confirmation", "Ожидает подтверждения"], ["待", "Pending", "Ожидает"], ["确认与调整", "Review and revisions", "Согласование и правки"], ["确认", "Confirm", "Подтвердить"],
    ["公寓", "Apartment", "Квартира"], ["湖畔度假屋", "Lakeside retreat", "Дом у озера"], ["天然洞石边几", "Natural travertine side table", "Столик из натурального травертина"], ["厨房改造", "Kitchen makeover", "Обновление кухни"], ["暖木客厅", "Warm wood living room", "Гостиная в тёплом дереве"], ["改造后客厅", "Redesigned living room", "Гостиная после обновления"], ["空房", "Empty room", "Пустая комната"], ["客厅", "Living room", "Гостиная"], ["餐厅", "Dining room", "Столовая"], ["主卫", "Primary bathroom", "Главная ванная"], ["开放式", "Open plan", "Открытая планировка"],
    ["保留窗景视线", "Preserve the window view", "Сохранить вид из окна"], ["西南采光", "Southwest daylight", "Юго-западное освещение"], ["层高", "ceiling height", "высота потолка"], ["适合家庭聚会", "Good for family gatherings", "Для семейных встреч"], ["例如", "Example", "Например"], ["新房", "new home", "новый дом"], ["阿拉木图", "Almaty", "Алматы"],
    ["上传", "Upload", "Загрузить"], ["下单", "Order", "Заказать"], ["发布", "Publish", "Опубликовать"], ["调整", "Adjust", "Настроить"], ["更新", "Update", "Обновить"], ["新增", "New", "Новый"], ["新建", "Create", "Создать"], ["维护", "Manage", "Управление"], ["识别", "Analyze", "Анализ"], ["匹配", "Match", "Подбор"], ["推荐", "Recommended", "Рекомендуется"],
    ["已到账", "Paid", "Выплачено"], ["已", "", ""], ["付或", "monthly or annual", "месячный или годовой"], ["付款成功自动续期开通", "access renews automatically after payment", "доступ автоматически продлевается после оплаты"], ["免费", "Free", "Бесплатно"], ["入驻", "Onboarded", "Подключено"], ["在线", "Online", "Онлайн"], ["正常", "Normal", "Норма"],
    ["例如", "Example", "Например"], ["支持", "Support", "Поддержка"], ["演示", "Demo", "Демо"], ["素材", "media", "медиа"], ["图示例", "image example", "пример изображения"], ["图片", "image", "изображение"], ["标题", "title", "название"], ["列表和", "list and", "список и"],
    ["来自", "From", "Из"], ["由", "by", "от"], ["的", "", ""], ["与", "and", "и"], ["和", "and", "и"], ["或", "or", "или"], ["中", "in", "в"], ["本", "this", "этот"], ["最近", "Latest", "Последний"], ["当前", "Current", "Текущий"], ["今日", "Today", "Сегодня"], ["到期", "expires", "истекает"],
    ["个今日配送", " delivered today", " доставлено сегодня"], ["个推广关系", " referral relationships", " реферальных связей"], ["个等待反馈", " awaiting feedback", " ожидают ответа"], ["个", "", ""], ["件", "", ""], ["条新", " new", " новых"], ["万", "M", "млн"], ["价", "price", "цена"], ["单", "order", "заказ"], ["厅", " living areas", " гостиных зон"], ["室", " bedrooms", " спален"], ["区", " District", " район"], ["度", "", ""], ["日", "", ""], ["约", "about ", "около "], ["近", "Last ", "Последние "], ["较上", "vs previous ", "к предыдущему "],
    ["中心", "Center", "Центр"], ["中文", "Chinese", "Китайский"], ["币种和数据", "currency and data", "валюта и данные"], ["平台", "Platform", "Платформа"], ["设计", "Design", "Дизайн"], ["运营", "Operations", "Операции"], ["店铺", "Store", "Магазин"], ["自然", "Organic", "Органический"], ["联系", "Contact", "Связаться"], ["访问占", "share of visits", "доля посещений"], ["转化贡献了本", "conversion contributed this", "конверсия дала в этом"], ["带来的", "driven", "получено"], ["视线", "view", "вид"], ["说明", "Description", "Описание"], ["需求", "Requirements", "Задачи"], ["需要关注", "need attention", "требуют внимания"], ["预计", "Estimated", "Ожидается"], ["统一", "Global", "Единый"], ["租金分成", "Rent share", "Доля аренды"], ["租金收入", "Rent revenue", "Доход от аренды"], ["租金", "Rent", "Аренда"], ["成交", "Sales", "Продажи"], ["可提现", "Withdrawable", "Доступно к выводу"], ["比例由平台统一配置", "rate set by the platform", "ставка задаётся платформой"], ["无权单独修改", "cannot be changed individually", "нельзя изменить отдельно"], ["无限上架", "unlimited listings", "неограниченные публикации"], ["羊毛混纺", "wool blend", "шерстяная смесь"],
    ["保留", "Keep", "Сохранить"], ["希望", "Preferred", "Желаемый"], ["您正在", "You are", "Вы"], ["看到这些信息", "see this information", "видят эту информацию"], ["代表", "Representative", "Избранные"], ["分钟", " minutes", " минут"], ["周三", "Wednesday", "Среда"], ["周四", "Thursday", "Четверг"], ["周五", "Friday", "Пятница"], ["周", "week", "неделя"],
    ["将在", "will", "будет"], ["尚未提交新", "No new", "Новых нет"], ["暂无", "None yet", "Пока нет"], ["提交", "Submit", "Отправить"], ["提醒", "alerts", "напоминания"], ["数据同步", "data sync", "синхронизация данных"], ["沟通", "communication", "общение"],
    ["晨光联排 · 城市极简", "Morning Row House · Urban Minimalism", "Утренний таунхаус · городской минимализм"],
    ["丝路会客厅 · 当代东方", "Silk Road Salon · Contemporary East", "Гостиная Шёлкового пути · современный Восток"],
    ["河岸小宅 · AI 焕新", "Riverside Home · AI Refresh", "Дом у реки · обновление с AI"],
    ["庭院之家 · 家庭餐叙", "Courtyard Home · Family Dining", "Дом с двором · семейные ужины"],
    ["晨光", "Morning light", "Утренний свет"], ["洞石", "Travertine", "Травертин"], ["城市住宅", "Urban home", "Городское жильё"],
    ["纹样", "Pattern", "Орнамент"], ["软装", "Soft furnishings", "Декор"], ["暖木", "Warm wood", "Тёплое дерево"], ["庭院", "Courtyard", "Двор"], ["家族聚会", "Family gathering", "Семейная встреча"],
    ["用低矮家具和连续木饰面放大采光，让紧凑联排住宅保持开阔而安静。", "Low furniture and continuous wood surfaces amplify daylight, keeping the compact row house open and calm.", "Низкая мебель и непрерывная деревянная отделка усиливают свет и сохраняют компактный таунхаус просторным и спокойным."],
    ["以克制纹样、胡桃木和羊毛织物连接正式会客与日常家庭起居。", "Restrained patterns, walnut, and wool connect formal hosting with everyday family life.", "Сдержанные орнаменты, орех и шерсть соединяют парадный приём гостей с повседневной семейной жизнью."],
    ["围绕庭院入口组织长桌和储物，让多代家庭聚餐拥有清晰动线与温暖仪式感。", "A long table and storage are organized around the courtyard entry for clear circulation and warm multigenerational meals.", "Длинный стол и хранение организованы у входа во двор, создавая удобный маршрут и тёплую атмосферу для большой семьи."],
    ["Kok-Tobe 胡桃木边柜", "Kok-Tobe Walnut Sideboard", "Ореховый комод Kok-Tobe"],
    ["Turan 几何羊毛挂毯", "Turan Geometric Wool Tapestry", "Геометрический шерстяной гобелен Turan"],
    ["Samarkand 青玉台盆", "Samarkand Jade-Glaze Basin", "Раковина Samarkand с нефритовой глазурью"],
    ["Ala-Too 早餐岛台", "Ala-Too Breakfast Island", "Кухонный остров Ala-Too"], ["青灰釉", "Blue-gray glaze", "Сине-серая глазурь"],
    ["擅长城市住宅改造，以清晰收纳、自然光和耐用材料提升长期居住体验。", "Specializes in urban renovations, using clear storage, daylight, and durable materials for long-term living.", "Специализируется на городских реконструкциях, используя продуманное хранение, дневной свет и долговечные материалы."],
    ["关注当代东方语境中的色彩、织物和待客空间，让地域元素自然融入现代住宅。", "Uses color, textiles, and hosting spaces to bring regional character naturally into contemporary homes.", "Работает с цветом, текстилем и гостевыми пространствами, естественно вписывая региональные мотивы в современный дом."],
    ["专注庭院住宅和多代家庭空间，通过动线与软装平衡聚会和日常生活。", "Focuses on courtyard homes and multigenerational spaces, balancing gatherings and daily life through circulation and furnishings.", "Проектирует дома с дворами и пространства для нескольких поколений, сочетая семейные встречи и повседневную жизнь."],
    ["擅长紧凑户型和年轻家庭预算控制，把 AI 概念快速转换为可采购清单。", "Specializes in compact homes and young-family budgets, turning AI concepts into purchasable specifications.", "Специализируется на компактных квартирах и бюджетах молодых семей, быстро превращая AI-концепции в списки покупок."],
    ["已为您的会客厅准备了两套材质方案。", "Two material options are ready for your salon.", "Для вашей гостиной подготовлены два варианта материалов."],
    ["洞石边几明天完成出库。", "The travertine side table will ship tomorrow.", "Столик из травертина будет отправлен завтра."],
    ["本周新增三家软装商家进入体验。", "Three new decor sellers entered trial this week.", "На этой неделе к пробному периоду подключились три продавца декора."],
    ["Tashkent 120㎡ 会客厅", "Tashkent 120㎡ Salon", "Гостиная 120 м² в Ташкенте"], ["120㎡ 会客厅", "120㎡ salon", "гостиная 120 м²"],
    ["Almaty 76㎡ 城市公寓", "Almaty 76㎡ Urban Apartment", "Городская квартира 76 м² в Алматы"], ["76㎡ 城市公寓", "76㎡ urban apartment", "городская квартира 76 м²"],
    ["Dushanbe 庭院餐厅", "Dushanbe Courtyard Dining Room", "Столовая с двором в Душанбе"], ["庭院餐厅", "Courtyard dining room", "Столовая с двором"],
    ["新设计师已加入", "A new designer has joined", "Присоединился новый дизайнер"], ["Leyla M. 的当代东方案例已上线。", "Leyla M.'s contemporary Eastern project is now live.", "Проект Leyla M. в современном восточном стиле опубликован."],
    ["收藏案例有新商品", "New products in a saved case", "Новые товары в сохранённом проекте"], ["您收藏的山景公寓新增两件可售商品。", "Two available products were added to your saved mountain-view apartment.", "В сохранённый проект квартиры с видом на горы добавлены два доступных товара."],
    ["区域活动提醒", "Regional event reminder", "Напоминание о региональном событии"], ["Almaty 家居设计周将于本周末开放预约。", "Almaty Home Design Week opens booking this weekend.", "Запись на Almaty Home Design Week откроется в эти выходные."],
    ["已执行", "Executed", "Выполнено"],
    ["期结束后选择", "after the trial choose", "после пробного периода выберите"], ["期", "period", "период"], ["新家", "new home", "новый дом"], ["焕新", "refresh", "обновление"], ["沙发", "sofa", "диван"], ["线上拉新", "online acquisition", "онлайн-привлечение"], ["线上推广", "online referrals", "онлайн-продвижение"], ["持续分佣", "recurring commission", "постоянная комиссия"], ["相当于", "Equivalent to", "Эквивалентно"], ["语言", "Language", "Язык"], ["转化", "Conversion", "Конверсия"], ["率", "rate", "ставка"], ["拆", "split", "разделение"], ["有", "has", "есть"], ["付", "pay", "оплата"]
  ];

  const lookup = { en: new Map(), ru: new Map() };
  for (const [zh, en, ru] of phrases) {
    lookup.en.set(zh, en);
    lookup.ru.set(zh, ru);
  }
  const ordered = {
    en: [...lookup.en.entries()].sort((a, b) => b[0].length - a[0].length),
    ru: [...lookup.ru.entries()].sort((a, b) => b[0].length - a[0].length)
  };
  const missing = { en: new Set(), ru: new Set() };

  function escapeRegExp(value) {
    return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  function translateText(value, locale) {
    const text = String(value ?? "");
    if (locale === "zh" || !supportedLocales.includes(locale) || !/[\u3400-\u9fff]/.test(text)) return text;
    const exact = lookup[locale].get(text.trim());
    if (exact && text.trim() === text) return exact;
    let output = text;
    for (const [source, target] of ordered[locale]) {
      if (output.includes(source)) output = output.replace(new RegExp(escapeRegExp(source), "g"), target);
    }
    output = output.replace(/(\d+)月(\d+)日/g, locale === "ru" ? "$2.$1" : "$1/$2");
    output = output.replace(/(\d+)年(\d+)月(\d+)日/g, locale === "ru" ? "$3.$2.$1" : "$1-$2-$3");
    output = output.replace(/[\u3400-\u9fff]+/g, (segment) => {
      missing[locale].add(segment);
      return locale === "ru" ? "Детали" : "Details";
    });
    return output;
  }

  function localizeDom(root, locale) {
    if (!root || locale === "zh") return;
    const documentRef = root.ownerDocument || document;
    if (typeof documentRef.createTreeWalker !== "function" || typeof root.querySelectorAll !== "function") return;
    const walker = documentRef.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const textNodes = [];
    while (walker.nextNode()) textNodes.push(walker.currentNode);
    for (const node of textNodes) {
      if (node.parentElement?.matches("script, style") || node.parentElement?.closest("[translate='no']")) continue;
      const translated = translateText(node.nodeValue, locale);
      if (translated !== node.nodeValue) node.nodeValue = translated;
    }
    for (const element of root.querySelectorAll("[aria-label], [placeholder], [title], [alt], [value]")) {
      for (const attr of ["aria-label", "placeholder", "title", "alt", "value"]) {
        if (element.hasAttribute(attr)) element.setAttribute(attr, translateText(element.getAttribute(attr), locale));
      }
    }
  }

  function resetDiagnostics(locale) {
    if (missing[locale]) missing[locale].clear();
  }

  function getMissing(locale) {
    return missing[locale] ? [...missing[locale]].sort() : [];
  }

  window.HomeI18n = { supportedLocales, localeMeta, translateText, localizeDom, resetDiagnostics, getMissing };
})();
