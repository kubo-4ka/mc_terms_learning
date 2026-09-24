const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const state = {
  current: null,
  voice: null,
  voices: [],
  quiz: [],
  qIndex: 0,
  answers: [],
};
const categoryOrder = [
  "ブロック（木材・植物）",
  "ブロック（石材・鉱物）",
  "ブロック（建築部材）",
  "ブロック（機能・装置）",
  "ブロック（装飾・色材）",
  "ブロック（自然・特殊）",
  "アイテム（装備・道具）",
  "アイテム（素材・消耗品）",
  "アイテム（その他）",
  "モブ",
  "ストラクチャー",
  "バイオーム",
  "ワールド・環境",
  "エンチャント",
  "ステータス効果",
  "ゲームシステム",
  "コマンド",
  "エディション・技術",
];
const learningAreaOrder = ["ゲーム本体", "遊び方・システム", "発展・技術"];
const subcategoryOrderMap = {
  "ブロック（建築部材）": [
    "ドア・フェンス",
    "階段・ハーフブロック・壁",
    "看板・窓・格子・足場",
  ],
  "ブロック（装飾・色材）": [
    "装飾・内装",
    "ガラス・テラコッタ",
    "色材・布・コンクリート",
    "その他の装飾材",
  ],
  コマンド: [
    "基本・共通コマンド",
    "構文・セレクター",
    "Bedrock固有・Creator",
    "Java固有・技術",
  ],
  "エディション・技術": [
    "エディション・サービス・更新",
    "Creator・Add-On・API",
    "データ・プログラミング",
    "実行環境・デバッグ",
    "サーバー・ネットワーク",
  ],
};
const categoryAreaMap = {
  "ブロック（木材・植物）": "ゲーム本体",
  "ブロック（石材・鉱物）": "ゲーム本体",
  "ブロック（建築部材）": "ゲーム本体",
  "ブロック（装飾・色材）": "ゲーム本体",
  "ブロック（機能・装置）": "ゲーム本体",
  "ブロック（自然・特殊）": "ゲーム本体",
  "アイテム（装備・道具）": "ゲーム本体",
  "アイテム（素材・消耗品）": "ゲーム本体",
  "アイテム（その他）": "ゲーム本体",
  モブ: "ゲーム本体",
  ストラクチャー: "ゲーム本体",
  バイオーム: "ゲーム本体",
  "ワールド・環境": "ゲーム本体",
  エンチャント: "ゲーム本体",
  ステータス効果: "ゲーム本体",
  ゲームシステム: "遊び方・システム",
  コマンド: "遊び方・システム",
  "エディション・技術": "発展・技術",
};

const survivalPathIds = [
  "oak-log",
  "oak-planks",
  "crafting-table",
  "wooden-pickaxe",
  "cobblestone",
  "stone-pickaxe",
  "coal-ore",
  "torch",
  "iron-ore",
  "furnace",
  "iron-ingot",
];

const woodFamilies = [
  ["オーク", "Oak", /\bOak\b/i, /(\bDark Oak\b|\bPale Oak\b)/i],
  ["トウヒ", "Spruce", /\bSpruce\b/i, null],
  ["シラカバ", "Birch", /\bBirch\b/i, null],
  ["ジャングル", "Jungle", /\bJungle\b/i, null],
  ["アカシア", "Acacia", /\bAcacia\b/i, null],
  ["ダークオーク", "Dark Oak", /\bDark Oak\b/i, null],
  ["マングローブ", "Mangrove", /\bMangrove\b/i, null],
  ["サクラ", "Cherry", /\bCherry\b/i, null],
  ["ペールオーク", "Pale Oak", /\bPale Oak\b/i, null],
  ["竹", "Bamboo", /\bBamboo\b/i, null],
  ["真紅", "Crimson", /\bCrimson\b/i, null],
  ["歪んだ", "Warped", /\bWarped\b/i, null],
];

const stoneFamilies = [
  [
    "石・丸石",
    "Stone / Cobblestone",
    /^(Stone(?:\b| )|Smooth Stone\b|Stone Bricks?\b|Cracked Stone Bricks?\b|Chiseled Stone Bricks?\b|Cobblestone\b|Mossy Cobblestone\b)/i,
  ],
  ["花崗岩", "Granite", /\bGranite\b/i],
  ["閃緑岩", "Diorite", /\bDiorite\b/i],
  ["安山岩", "Andesite", /\bAndesite\b/i],
  ["深層岩", "Deepslate", /\bDeepslate\b/i],
  ["凝灰岩", "Tuff", /\bTuff\b/i],
  ["方解石", "Calcite", /\bCalcite\b/i],
  ["鍾乳石", "Dripstone", /\bDripstone\b/i],
  ["砂岩", "Sandstone", /\bSandstone\b/i, /Red Sandstone/i],
  ["赤い砂岩", "Red Sandstone", /\bRed Sandstone\b/i],
  ["プリズマリン", "Prismarine", /\bPrismarine\b/i],
  ["黒曜石", "Obsidian", /\bObsidian\b/i],
  ["ネザーラック", "Netherrack", /\bNetherrack\b/i],
  ["ブラックストーン", "Blackstone", /\bBlackstone\b/i],
  ["玄武岩", "Basalt", /\bBasalt\b/i],
  ["ネザーレンガ", "Nether Bricks", /\bNether Brick/i],
  ["エンドストーン", "End Stone", /\bEnd Stone\b/i],
];

const resourceFamilies = [
  ["石炭", "Coal", ["Coal Ore", "Deepslate Coal Ore", "Coal", "Block of Coal"]],
  [
    "鉄",
    "Iron",
    [
      "Iron Ore",
      "Deepslate Iron Ore",
      "Raw Iron",
      "Block of Raw Iron",
      "Iron Ingot",
      "Block of Iron",
    ],
  ],
  [
    "銅",
    "Copper",
    [
      "Copper Ore",
      "Deepslate Copper Ore",
      "Raw Copper",
      "Block of Raw Copper",
      "Copper Ingot",
      "Block of Copper",
    ],
  ],
  [
    "金",
    "Gold",
    [
      "Gold Ore",
      "Deepslate Gold Ore",
      "Nether Gold Ore",
      "Raw Gold",
      "Block of Raw Gold",
      "Gold Ingot",
      "Block of Gold",
    ],
  ],
  [
    "レッドストーン",
    "Redstone",
    ["Redstone Ore", "Deepslate Redstone Ore", "Redstone", "Block of Redstone"],
  ],
  [
    "ラピスラズリ",
    "Lapis Lazuli",
    [
      "Lapis Lazuli Ore",
      "Deepslate Lapis Lazuli Ore",
      "Lapis Lazuli",
      "Lapis Lazuli Block",
    ],
  ],
  [
    "ダイヤモンド",
    "Diamond",
    ["Diamond Ore", "Deepslate Diamond Ore", "Diamond", "Block of Diamond"],
  ],
  [
    "エメラルド",
    "Emerald",
    ["Emerald Ore", "Deepslate Emerald Ore", "Emerald", "Block of Emerald"],
  ],
  [
    "ネザークォーツ",
    "Nether Quartz",
    ["Nether Quartz Ore", "Nether Quartz", "Block of Quartz"],
  ],
  [
    "ネザライト",
    "Netherite",
    [
      "Ancient Debris",
      "Netherite Scrap",
      "Netherite Ingot",
      "Block of Netherite",
    ],
  ],
];

const toolMaterials = [
  ["木", "Wooden", /^Wooden /i],
  ["石", "Stone", /^Stone /i],
  ["銅", "Copper", /^Copper /i],
  ["鉄", "Iron", /^Iron /i],
  ["金", "Golden", /^Golden /i],
  ["ダイヤモンド", "Diamond", /^Diamond /i],
  ["ネザライト", "Netherite", /^Netherite /i],
];
const themeNames = [
  "chicken",
  "pig",
  "creeper",
  "calcite",
  "iron",
  "lapis",
  "redstone",
  "diamond",
  "coal",
];
const FEMALE_VOICE_HINTS = [
  "samantha",
  "ava",
  "zira",
  "susan",
  "hazel",
  "karen",
  "victoria",
  "moira",
  "fiona",
  "tessa",
  "serena",
  "aria",
  "jenny",
  "emma",
  "sonia",
  "natasha",
  "female",
];
const MEANING_READINGS = {
  森林地帯: "しんりんちたい",
  大邸宅: "だいていたく",
  忍び寄る: "しのびよる",
  金剛石: "こんごうせき",
  地下: "ちか",
  下方: "かほう",
  骨格: "こっかく",
  骸骨: "がいこつ",
  区画: "くかく",
  塊: "かたまり",
  命令: "めいれい",
  指揮: "しき",
  生存: "せいぞん",
  創造的: "そうぞうてき",
  経験: "けいけん",
  座標: "ざひょう",
  鉱石: "こうせき",
  石炭: "せきたん",
  砂利: "じゃり",
  小石: "こいし",
  寝床: "ねどこ",
  収納箱: "しゅうのうばこ",
  本棚: "ほんだな",
  棚: "たな",
  金床: "かなとこ",
  標識灯: "ひょうしきとう",
  爆薬: "ばくやく",
  火打石: "ひうちいし",
  方位磁針: "ほういじしん",
  羅針盤: "らしんばん",
  回復: "かいふく",
  前翅: "ぜんし",
  盾: "たて",
  三叉槍: "さんさそう",
  真珠: "しんじゅ",
  人工的: "じんこうてき",
  人形: "にんぎょう",
  伝承: "でんしょう",
  雌牛: "めうし",
  牛: "うし",
  羊: "ひつじ",
  狼: "おおかみ",
  蜂: "はち",
  蜘蛛: "くも",
  粘液: "ねんえき",
  炎: "ほのお",
  幽霊: "ゆうれい",
  豚: "ぶた",
  蛙: "かえる",
  廃坑: "はいこう",
  鉱山: "こうざん",
  採掘: "さいくつ",
  縦坑: "たてこう",
  坑道: "こうどう",
  海洋: "かいよう",
  記念建造物: "きねんけんぞうぶつ",
  難破: "なんぱ",
  残骸: "ざんがい",
  砦: "とりで",
  要塞: "ようさい",
  遺物: "いぶつ",
  都市: "とし",
  密林: "みつりん",
  沼地: "ぬまち",
  湿地: "しっち",
  河川: "かせん",
  在庫: "ざいこ",
  所持品一覧: "しょじひんいちらん",
  目録: "もくろく",
  工芸: "こうげい",
  技能: "ぎのう",
  製作: "せいさく",
  精錬: "せいれん",
  製錬: "せいれん",
  魔法: "まほう",
  魅惑: "みわく",
  効果: "こうか",
  道具: "どうぐ",
  防具: "ぼうぐ",
  武器: "ぶき",
  装備: "そうび",
  建築: "けんちく",
  材料: "ざいりょう",
  宝石: "ほうせき",
  緑柱石: "りょくちゅうせき",
  標識: "ひょうしき",
  方角: "ほうがく",
  物質: "ぶっしつ",
  恐ろしい: "おそろしい",
  不気味: "ぶきみ",
  森林: "しんりん",
  深層岩: "しんそうがん",
  銅鉱石: "どうこうせき",
  紫水晶: "むらさきすいしょう",
  凝灰岩: "ぎょうかいがん",
  苔: "こけ",
  泥: "どろ",
  原木: "げんぼく",
  板材: "いたざい",
  心臓: "しんぞう",
  粘土: "ねんど",
  羊毛: "ようもう",
  氷塊: "ひょうかい",
  干草: "ほしくさ",
  俵: "たわら",
  斧: "おの",
  鍬: "くわ",
  鋼: "はがね",
  釣竿: "つりざお",
  名札: "なふだ",
  鞍: "くら",
  地図: "ちず",
  時計: "とけい",
  望遠鏡: "ぼうえんきょう",
  試練: "しれん",
  鍵: "かぎ",
  不吉: "ふきつ",
  瓶: "びん",
  花火: "はなび",
  熱帯魚: "ねったいぎょ",
  行商人: "ぎょうしょうにん",
  魔女: "まじょ",
  暗い森: "くらいもり",
  花の森: "はなのもり",
  斜面: "しゃめん",
  山頂: "さんちょう",
  樹氷: "じゅひょう",
  暖かい海: "あたたかいうみ",
  冷たい海: "つめたいうみ",
  深海: "しんかい",
  繁茂: "はんも",
  鍾乳洞: "しょうにゅうどう",
  真紅: "しんく",
  砂漠: "さばく",
  寺院: "じいん",
  前哨基地: "ぜんしょうきち",
  小屋: "こや",
  荒廃: "こうはい",
  埋もれた宝: "うもれたたから",
  旅路: "たびじ",
  遺跡: "いせき",
  海底: "かいてい",
  化石: "かせき",
  体力: "たいりょく",
  満腹度: "まんぷくど",
  難易度: "なんいど",
  明るさ: "あかるさ",
  耐久値: "たいきゅうち",
  状態: "じょうたい",
  醸造: "じょうぞう",
  取引: "とりひき",
  襲撃: "しゅうげき",
  群衆: "ぐんしゅう",
  実体: "じったい",
  世界: "せかい",
  原生林: "げんせいりん",
  高原: "こうげん",
  荒地: "あれち",
  海岸: "かいがん",
  砂浜: "すなはま",
  凍った川: "こおったかわ",
  深い海: "ふかいうみ",
  内陸: "ないりく",
  小島: "こじま",
  向日葵: "ひまわり",
  侵食: "しんしょく",
  守護者: "しゅごしゃ",
  略奪者: "りゃくだつしゃ",
  召喚: "しょうかん",
  復讐者: "ふくしゅうしゃ",
  行商: "ぎょうしょう",
  騎手: "きしゅ",
  銅: "どう",
  人形: "にんぎょう",
  雪像: "せつぞう",
  亡霊: "ぼうれい",
  貝: "かい",
  槍: "やり",
  棚: "たな",
  鎖: "くさり",
  鉄格子: "てつごうし",
  避雷針: "ひらいしん",
  感圧板: "かんあつばん",
  投下装置: "とうかそうち",
  発射装置: "はっしゃそうち",
  観察者: "かんさつしゃ",
  反復装置: "はんぷくそうち",
  比較器: "ひかくき",
  日照センサー: "にっしょうせんさー",
  鍛冶台: "かじだい",
  石切台: "いしきりだい",
  機織り機: "はたおりき",
  製図台: "せいずだい",
  醸造台: "じょうぞうだい",
  大釜: "おおがま",
  樽: "たる",
  足場: "あしば",
  植木鉢: "うえきばち",
  額縁: "がくぶち",
  防具立て: "ぼうぐたて",
  荷車: "にぐるま",
  舟: "ふね",
  火薬: "かやく",
  骨粉: "こっぷん",
  糸: "いと",
  革: "かわ",
  羽根: "はね",
  腐った肉: "くさったにく",
  生魚: "なまざかな",
  卵: "たまご",
  種: "たね",
  甘い実: "あまいみ",
  水入り瓶: "みずいりびん",
  防具: "ぼうぐ",
  兜: "かぶと",
  胸当て: "むねあて",
  脚甲: "きゃっこう",
  靴: "くつ",
  馬鎧: "うまよろい",
  難破船: "なんぱせん",
  要塞跡: "ようさいあと",
  塔: "とう",
  井戸: "いど",
  図書室: "としょしつ",
  宝物庫: "ほうもつこ",
  監獄: "かんごく",
  地形生成: "ちけいせいせい",
  天候: "てんこう",
  昼夜: "ちゅうや",
  落下: "らっか",
  採掘: "さいくつ",
  精緻: "せいち",
  花崗岩: "かこうがん",
  閃緑岩: "せんりょくがん",
  安山岩: "あんざんがん",
  石英: "せきえい",
  天然磁石: "てんねんじしゃく",
  地衣類: "ちいるい",
  海草: "かいそう",
  欠片: "かけら",
  残響: "ざんきょう",
  鋳塊: "ちゅうかい",
  木炭: "もくたん",
  原材料: "げんざいりょう",
  火成岩: "かせいがん",
  堆積岩: "たいせきがん",
  結晶: "けっしょう",
  蜂蜜: "はちみつ",
  甲羅: "こうら",
  硬い板状組織: "かたいいたじょうそしき",
  六角形構造: "ろっかくけいこうぞう",
  彫刻: "ちょうこく",
  亀裂: "きれつ",
  粉末: "ふんまつ",
  火山岩: "かざんがん",
  青金石: "せいきんせき",
  瑠璃: "るり",
  未加工: "みかこう",
  砂糖: "さとう",
  樹脂: "じゅし",
  豚肉: "ぶたにく",
  羊肉: "ようにく",
  有毒: "ゆうどく",
  胞子: "ほうし",
  低木: "ていぼく",
  階段: "かいだん",
  樹皮: "じゅひ",
  正午: "しょうご",
  真夜中: "まよなか",
  日没: "にちぼつ",
  太陽: "たいよう",
  月相: "げっそう",
  雷鳴: "らいめい",
  稲妻: "いなづま",
  晴天: "せいてん",
  地平線: "ちへいせん",
  高度: "こうど",
  境界: "きょうかい",
  粉雪: "こなゆき",
  溶岩: "ようがん",
  羽根ペン: "はねぺん",
  絵画: "かいが",
  堆肥: "たいひ",
  砥石: "といし",
  溶鉱炉: "ようこうろ",
  燻製器: "くんせいき",
  発酵: "はっこう",
  破片: "はへん",
  進捗: "しんちょく",
  実績: "じっせき",
  攻撃: "こうげき",
  速度: "そくど",
  窒息: "ちっそく",
  耐性: "たいせい",
  呼吸: "こきゅう",
  霧: "きり",
  奈落: "ならく",
  海面: "かいめん",
  描画: "びょうが",
  距離: "きょり",
  限界: "げんかい",
  半径: "はんけい",
  専用: "せんよう",
  試験: "しけん",
  機能: "きのう",
  貨物: "かもつ",
  呼気: "こき",
};

function init() {
  initServiceWorker();
  initTabs();
  initThemes();
  initSearchSettings();
  initAudio();
  populateCategories();
  renderRandom();
  renderTree();
  renderTerms();
  renderSentences();
  renderSources();
  if ($("#sourceSearch"))
    $("#sourceSearch").addEventListener("input", renderSources);
  renderCoverage();
  renderRoadmap();
  initFilters();
  initPractice();
  finishBoot();
}

function activateTab(tabId, smooth = true) {
  $$(".tab").forEach((x) =>
    x.classList.toggle("active", x.dataset.tab === tabId)
  );
  $$(".panel").forEach((x) => x.classList.toggle("active", x.id === tabId));
  if (smooth) window.scrollTo({ top: 0, behavior: "smooth" });
}

function initTabs() {
  $$(".tab").forEach((b) => (b.onclick = () => activateTab(b.dataset.tab)));
}

function syncThemeChrome() {
  const bg = getComputedStyle(document.body).getPropertyValue("--bg").trim();
  const meta = document.querySelector('meta[name="theme-color"]');
  if (bg && meta) meta.setAttribute("content", bg);
  if (bg) document.documentElement.style.backgroundColor = bg;
}

function applyTheme(theme) {
  document.body.dataset.theme = theme;
  syncThemeChrome();
}

function initThemes() {
  let saved = localStorage.getItem("mcstudy-theme") || "chicken";
  if (!themeNames.includes(saved)) saved = "chicken";
  applyTheme(saved);
  $("#themeSelect").value = saved;
  $("#themeSelect").onchange = (e) => {
    applyTheme(e.target.value);
    localStorage.setItem("mcstudy-theme", e.target.value);
  };
}

function initServiceWorker() {
  if (!("serviceWorker" in navigator)) return;
  if (
    location.protocol !== "https:" &&
    location.hostname !== "localhost" &&
    location.hostname !== "127.0.0.1"
  )
    return;
  window.addEventListener(
    "load",
    () => {
      navigator.serviceWorker.register("./service-worker.js").catch((err) => {
        console.warn("Service Worker registration failed:", err);
      });
    },
    { once: true }
  );
}

function finishBoot() {
  const overlay = $("#bootOverlay");
  if (!overlay) {
    document.body.classList.remove("is-booting");
    return;
  }
  const started = Number(window.__mcBootStartedAt) || performance.now();
  const wait = Math.max(0, 420 - (performance.now() - started));
  window.setTimeout(() => {
    overlay.classList.add("is-hiding");
    document.body.classList.remove("is-booting");
    window.setTimeout(() => overlay.remove(), 240);
  }, wait);
}

function searchTextForTerm(t, scope = "name") {
  const names = [t.en, t.ja, t.reading || ""];
  if (scope === "name") return names.join(" ").toLowerCase();
  return [
    ...names,
    t.meaning,
    t.wordMeaning,
    t.etymology,
    t.kanjiMeaning || "",
    t.added,
    t.category,
    t.subcategory || "",
    t.sentence,
    t.sentenceJa,
    termArea(t),
    editionMeta(t)?.label || "",
    editionMeta(t)?.note || "",
  ]
    .join(" ")
    .toLowerCase();
}

function updateSearchPlaceholders(scope) {
  const namesOnly = scope === "name";
  if ($("#termSearch"))
    $("#termSearch").placeholder = namesOnly
      ? "英語・日本語名で検索"
      : "名称・意味・説明・短文などを検索";
  if ($("#treeSearch"))
    $("#treeSearch").placeholder = namesOnly
      ? "ツリー内を英語・日本語名で検索"
      : "ツリー内を名称・説明などから検索";
}

function setSearchScope(scope, rerender = true) {
  const value = scope === "all" ? "all" : "name";
  ["termSearchScope", "treeSearchScope"].forEach((id) => {
    const el = $("#" + id);
    if (el) el.value = value;
  });
  try {
    localStorage.setItem("mcstudy-search-scope", value);
  } catch (_) {}
  updateSearchPlaceholders(value);
  if (rerender) {
    renderTerms();
    renderTreeSearch();
  }
}

function initSearchSettings() {
  let saved = "name";
  try {
    saved = localStorage.getItem("mcstudy-search-scope") || "name";
  } catch (_) {}
  if (!["name", "all"].includes(saved)) saved = "name";
  setSearchScope(saved, false);
  ["termSearchScope", "treeSearchScope"].forEach((id) => {
    const el = $("#" + id);
    if (el)
      el.addEventListener("change", (e) =>
        setSearchScope(e.target.value, true)
      );
  });
}

function categoryRank(category) {
  const n = categoryOrder.indexOf(category);
  return n < 0 ? 999 : n;
}

function termArea(t) {
  return categoryAreaMap[t?.category] || "ゲーム本体";
}

function subcategoryRank(category, subcategory) {
  const order = subcategoryOrderMap[category] || [];
  const n = order.indexOf(subcategory);
  return n < 0 ? 999 : n;
}

function categoriesForArea(area = "all") {
  return categoryOrder.filter(
    (cat) => area === "all" || categoryAreaMap[cat] === area
  );
}

function updateCategoryOptions(areaId, categoryId, subcategoryId) {
  const areaEl = $("#" + areaId),
    catEl = $("#" + categoryId);
  if (!areaEl || !catEl) return;
  const current = catEl.value || "all";
  const area = areaEl.value || "all";
  const cats = categoriesForArea(area).filter((cat) =>
    TERMS.some((t) => t.category === cat)
  );
  let html = '<option value="all">すべてのカテゴリ</option>';
  if (area === "all") {
    for (const learningArea of learningAreaOrder) {
      const groupCats = cats.filter(
        (cat) => categoryAreaMap[cat] === learningArea
      );
      if (!groupCats.length) continue;
      html +=
        `<optgroup label="${escapeAttr(learningArea)}">` +
        groupCats
          .map(
            (cat) =>
              `<option value="${escapeAttr(cat)}">${escapeHtml(cat)}</option>`
          )
          .join("") +
        "</optgroup>";
    }
  } else {
    html += cats
      .map(
        (cat) =>
          `<option value="${escapeAttr(cat)}">${escapeHtml(cat)}</option>`
      )
      .join("");
  }
  catEl.innerHTML = html;
  catEl.value = cats.includes(current) ? current : "all";
  updateSubcategoryOptions(categoryId, subcategoryId, areaId);
}

function populateCategories() {
  updateCategoryOptions("areaFilter", "categoryFilter", "subcategoryFilter");
  updateCategoryOptions(
    "sentenceArea",
    "sentenceCategory",
    "sentenceSubcategory"
  );
  updateCategoryOptions(
    "practiceArea",
    "practiceCategory",
    "practiceSubcategory"
  );
}

function updateSubcategoryOptions(categoryId, subcategoryId, areaId = null) {
  const catEl = $("#" + categoryId),
    subEl = $("#" + subcategoryId);
  if (!catEl || !subEl) return;
  const current = subEl.value || "all";
  const cat = catEl.value || "all";
  const area =
    areaId && $("#" + areaId) ? $("#" + areaId).value || "all" : "all";
  const eligibleCategories = cat === "all" ? categoriesForArea(area) : [cat];
  const byCategory = [];
  for (const category of eligibleCategories) {
    const subs = [
      ...new Set(
        TERMS.filter((t) => t.category === category)
          .map((t) => t.subcategory)
          .filter(Boolean)
      ),
    ].sort(
      (a, b) =>
        subcategoryRank(category, a) - subcategoryRank(category, b) ||
        a.localeCompare(b, "ja")
    );
    if (subs.length) byCategory.push([category, subs]);
  }
  const allSubs = byCategory.flatMap(([, subs]) => subs);
  let html = '<option value="all">すべてのサブカテゴリ</option>';
  if (byCategory.length === 1) {
    html += byCategory[0][1]
      .map((x) => `<option value="${escapeAttr(x)}">${escapeHtml(x)}</option>`)
      .join("");
  } else {
    for (const [category, subs] of byCategory) {
      const label = `${categoryAreaMap[category] || "ゲーム本体"}｜${category}`;
      html +=
        `<optgroup label="${escapeAttr(label)}">` +
        subs
          .map(
            (x) => `<option value="${escapeAttr(x)}">${escapeHtml(x)}</option>`
          )
          .join("") +
        "</optgroup>";
    }
  }
  subEl.innerHTML = html;
  subEl.value = allSubs.includes(current) ? current : "all";
}

function treeEligibleMaterialTerm(t) {
  return (
    t &&
    (t.category.startsWith("ブロック（") || t.category.startsWith("アイテム（"))
  );
}

function treeTermButton(t) {
  if (!t) return "";
  return `<button class="tree-term-btn" type="button" data-open-term="${escapeAttr(
    t.id
  )}"><span class="tree-term-en">${escapeHtml(
    t.en
  )}</span><span class="tree-term-ja">${escapeHtml(t.ja)}</span></button>`;
}

function woodStage(t) {
  const n = t.en;
  if (
    /\b(Leaves|Sapling|Propagule|Roots|Fungus)\b/i.test(n) ||
    /^Bamboo$/i.test(n)
  )
    return "自然の姿";
  if (/\b(Log|Stem|Block of Bamboo)\b/i.test(n) && !/^Stripped /i.test(n))
    return "原木・幹";
  if (/^Stripped /i.test(n) || /\b(Wood|Hyphae|Planks|Mosaic)\b/i.test(n))
    return "加工材・板材";
  if (/\b(Stairs|Slab|Door|Trapdoor|Fence|Fence Gate)\b/i.test(n))
    return "建築部材";
  if (/\b(Button|Pressure Plate|Sign|Hanging Sign)\b/i.test(n))
    return "操作・表示";
  if (/\b(Boat|Raft)\b/i.test(n)) return "乗り物";
  return "そのほか";
}

function stoneStage(t) {
  const n = t.en;
  if (/\b(Stairs|Slab|Wall)\b/i.test(n)) return "階段・ハーフブロック・壁";
  if (/\b(Polished|Chiseled|Bricks?|Tiles?|Cut|Smooth|Cracked)\b/i.test(n))
    return "加工・装飾";
  return "基本素材";
}

function toolStage(t) {
  const n = t.en;
  if (/\b(Pickaxe|Axe|Shovel|Hoe)\b/i.test(n)) return "採掘・作業";
  if (/\b(Sword|Spear|Mace|Bow|Crossbow|Trident)\b/i.test(n)) return "武器";
  if (/\b(Helmet|Chestplate|Leggings|Boots)\b/i.test(n)) return "防具";
  return "そのほか";
}

function renderStageGroups(terms, stageFn) {
  const order = [];
  const groups = new Map();
  for (const t of terms) {
    const stage = stageFn(t);
    if (!groups.has(stage)) {
      groups.set(stage, []);
      order.push(stage);
    }
    groups.get(stage).push(t);
  }
  return order
    .map((stage) => {
      const arr = groups.get(stage);
      return `<div class="tree-stage"><h5>${escapeHtml(stage)} <small>${
        arr.length
      }語</small></h5><div class="tree-term-grid">${arr
        .map(treeTermButton)
        .join("")}</div></div>`;
    })
    .join("");
}

function woodFamilyTerms(includeRe, excludeRe) {
  return TERMS.filter(
    (t) =>
      treeEligibleMaterialTerm(t) &&
      includeRe.test(t.en) &&
      !(excludeRe && excludeRe.test(t.en))
  ).sort((a, b) => {
    const ranks = {
      自然の姿: 0,
      "原木・幹": 1,
      "加工材・板材": 2,
      建築部材: 3,
      "操作・表示": 4,
      乗り物: 5,
      そのほか: 6,
    };
    return (
      (ranks[woodStage(a)] ?? 9) - (ranks[woodStage(b)] ?? 9) ||
      a.en.localeCompare(b.en, "en")
    );
  });
}

function stoneFamilyTerms(includeRe, excludeRe) {
  return TERMS.filter(
    (t) =>
      treeEligibleMaterialTerm(t) &&
      includeRe.test(t.en) &&
      !/\bOre\b/i.test(t.en) &&
      !(excludeRe && excludeRe.test(t.en))
  ).sort((a, b) => {
    const ranks = {
      基本素材: 0,
      "加工・装飾": 1,
      "階段・ハーフブロック・壁": 2,
    };
    return (
      (ranks[stoneStage(a)] ?? 9) - (ranks[stoneStage(b)] ?? 9) ||
      a.en.localeCompare(b.en, "en")
    );
  });
}

const WOOD_BASIC_TREE = `木材（代表例）
├─ 樹木
│  ├─ オーク（Oak）
│  ├─ シラカバ（Birch）
│  ├─ トウヒ（Spruce）
│  ├─ ジャングル（Jungle）
│  ├─ アカシア（Acacia）
│  ├─ ダークオーク（Dark Oak）
│  ├─ マングローブ（Mangrove）
│  ├─ サクラ（Cherry）
│  └─ ペールオーク（Pale Oak）
├─ 木材系の別素材
│  ├─ 竹（Bamboo）
│  ├─ 真紅（Crimson）
│  └─ 歪んだ（Warped）
├─ 自然の姿
│  ├─ 原木（Log）
│  ├─ 幹（Stem）
│  ├─ 葉（Leaves）
│  ├─ 苗木（Sapling）
│  ├─ 繁殖体（Propagule）
│  └─ 菌（Fungus）
├─ 加工
│  ├─ 樹皮を剥いだ原木（Stripped Log）
│  ├─ 樹皮を剥いだ幹（Stripped Stem）
│  ├─ 木（Wood）
│  ├─ 菌糸（Hyphae）
│  └─ 板材（Planks）
└─ 板材などから作るもの
   ├─ 作業台（Crafting Table）
   ├─ 棒（Stick）
   ├─ 階段（Stairs）
   ├─ ハーフブロック（Slab）
   ├─ ドア（Door）
   ├─ トラップドア（Trapdoor）
   ├─ フェンス（Fence）
   ├─ フェンスゲート（Fence Gate）
   ├─ ボタン（Button）
   ├─ 感圧板（Pressure Plate）
   ├─ 看板（Sign）
   ├─ 吊り看板（Hanging Sign）
   ├─ ボート（Boat）
   └─ いかだ（Raft）`;

const STONE_BASIC_TREE = `石材（代表例）
├─ 石の基本
│  ├─ 石（Stone）
│  ├─ 丸石（Cobblestone）
│  ├─ 滑らかな石（Smooth Stone）
│  └─ 石レンガ（Stone Bricks）
├─ オーバーワールドで見つかる主な石材
│  ├─ 花崗岩（Granite）
│  ├─ 閃緑岩（Diorite）
│  ├─ 安山岩（Andesite）
│  ├─ 凝灰岩（Tuff）
│  ├─ 方解石（Calcite）
│  ├─ 鍾乳石（Pointed Dripstone）
│  └─ 深層岩（Deepslate）
├─ ネザーへ進む
│  ├─ 黒曜石（Obsidian）
│  ├─ ネザーラック（Netherrack）
│  ├─ ブラックストーン（Blackstone）
│  ├─ 玄武岩（Basalt）
│  └─ ネザーレンガ（Nether Bricks）
├─ 加工形
│  ├─ 磨かれた○○（Polished ...）
│  ├─ 滑らかな○○（Smooth ...）
│  ├─ ○○レンガ（... Bricks）
│  ├─ ○○タイル（... Tiles）
│  ├─ ○○の階段（... Stairs）
│  ├─ ○○のハーフブロック（... Slab）
│  └─ ○○の塀（... Wall）
└─ 鉱石・資源
   ├─ 石炭（Coal）
   ├─ 鉄（Iron）
   ├─ 銅（Copper）
   ├─ 金（Gold）
   ├─ レッドストーン（Redstone）
   ├─ ラピスラズリ（Lapis Lazuli）
   ├─ ダイヤモンド（Diamond）
   ├─ エメラルド（Emerald）
   ├─ ネザークォーツ（Nether Quartz）
   └─ ネザライト（Netherite）`;

function basicConceptTree(title, text) {
  return `<div class="basic-concept-tree"><div class="basic-concept-tree-head"><strong>${escapeHtml(
    title
  )}</strong><span>代表例</span></div><pre>${escapeHtml(text)}</pre></div>`;
}

function renderMaterialTree() {
  const woodHtml = woodFamilies
    .map(([ja, en, inc, exc], i) => {
      const arr = woodFamilyTerms(inc, exc);
      return `<details class="tree-branch"><summary><span>${escapeHtml(
        ja
      )} <small>${escapeHtml(en)}</small></span><strong>${
        arr.length
      }語</strong></summary><div class="tree-branch-body">${renderStageGroups(
        arr,
        woodStage
      )}</div></details>`;
    })
    .join("");

  const stoneHtml = stoneFamilies
    .map(([ja, en, inc, exc], i) => {
      const arr = stoneFamilyTerms(inc, exc);
      return `<details class="tree-branch"><summary><span>${escapeHtml(
        ja
      )} <small>${escapeHtml(en)}</small></span><strong>${
        arr.length
      }語</strong></summary><div class="tree-branch-body">${renderStageGroups(
        arr,
        stoneStage
      )}</div></details>`;
    })
    .join("");

  const resourceHtml = resourceFamilies
    .map(([ja, en, names], i) => {
      const wanted = new Set(names);
      const arr = TERMS.filter((t) => wanted.has(t.en));
      return `<details class="tree-branch"><summary><span>${escapeHtml(
        ja
      )} <small>${escapeHtml(en)}</small></span><strong>${
        arr.length
      }語</strong></summary><div class="tree-branch-body"><div class="tree-term-grid">${arr
        .map(treeTermButton)
        .join("")}</div></div></details>`;
    })
    .join("");

  const toolHtml = toolMaterials
    .map(([ja, en, re], i) => {
      const arr = TERMS.filter(
        (t) => t.category === "アイテム（装備・道具）" && re.test(t.en)
      ).sort((a, b) => {
        const ranks = { "採掘・作業": 0, 武器: 1, 防具: 2, そのほか: 3 };
        return (
          (ranks[toolStage(a)] ?? 9) - (ranks[toolStage(b)] ?? 9) ||
          a.en.localeCompare(b.en, "en")
        );
      });
      return `<details class="tree-branch"><summary><span>${escapeHtml(
        ja
      )} <small>${escapeHtml(en)}</small></span><strong>${
        arr.length
      }語</strong></summary><div class="tree-branch-body">${renderStageGroups(
        arr,
        toolStage
      )}</div></details>`;
    })
    .join("");

  $("#materialTree").innerHTML = `
    <details class="tree-root"><summary><span>🌳 木材の広がり</span><strong>${woodFamilies.length}種類</strong></summary><div class="tree-root-body"><p class="tree-guide">原木・幹 → 板材 → 建築部材・看板・ボートへ。樹種による色や入手場所の違いも単語カードで確認できます。</p>${woodHtml}</div></details>
    <details class="tree-root"><summary><span>石材の広がり</span><strong>${stoneFamilies.length}系統</strong></summary><div class="tree-root-body"><p class="tree-guide">石、自然石、黒曜石、ネザーラック、ブラックストーンなどを系統ごとに確認できます。</p>${stoneHtml}</div></details>
    <details class="tree-root"><summary><span>⛏️ 鉱石・資源の広がり</span><strong>${resourceFamilies.length}系統</strong></summary><div class="tree-root-body"><p class="tree-guide">鉱石 → 原石・素材 → インゴットやブロックなど、採掘後の姿をまとめて確認します。</p>${resourceHtml}</div></details>
    <details class="tree-root"><summary><span>🛠️ 道具・装備の素材</span><strong>${toolMaterials.length}段階</strong></summary><div class="tree-root-body"><p class="tree-guide">木 → 石 → 銅 → 鉄 → 金 → ダイヤモンド → ネザライト。素材が変わると使える道具や性能も変わります。</p>${toolHtml}</div></details>`;
}

function categoryTreeTerms(category, subcategory) {
  return TERMS.filter(
    (t) =>
      t.category === category &&
      (subcategory === null ? !t.subcategory : t.subcategory === subcategory)
  ).sort((a, b) => a.en.localeCompare(b.en, "en"));
}

function renderCategoryTree() {
  $("#categoryTree").innerHTML = learningAreaOrder
    .map((area, ai) => {
      const cats = categoryOrder.filter(
        (c) =>
          categoryAreaMap[c] === area && TERMS.some((t) => t.category === c)
      );
      const count = TERMS.filter((t) => termArea(t) === area).length;
      const catHtml = cats
        .map((cat, ci) => {
          const catTerms = TERMS.filter((t) => t.category === cat);
          const orderedSubs = [
            ...new Set(catTerms.map((t) => t.subcategory).filter(Boolean)),
          ].sort(
            (a, b) =>
              subcategoryRank(cat, a) - subcategoryRank(cat, b) ||
              a.localeCompare(b, "ja")
          );
          const blank = catTerms.filter((t) => !t.subcategory);
          let body = "";
          if (blank.length) {
            body += `<details class="tree-subbranch"><summary><span>基本・その他</span><strong>${
              blank.length
            }語</strong></summary><div class="tree-term-grid">${blank
              .sort((a, b) => a.en.localeCompare(b.en, "en"))
              .map(treeTermButton)
              .join("")}</div></details>`;
          }
          body += orderedSubs
            .map((sub) => {
              const arr = categoryTreeTerms(cat, sub);
              return `<details class="tree-subbranch"><summary><span>${escapeHtml(
                sub
              )}</span><strong>${
                arr.length
              }語</strong></summary><div class="tree-term-grid">${arr
                .map(treeTermButton)
                .join("")}</div></details>`;
            })
            .join("");
          return `<details class="tree-branch"><summary><span>${escapeHtml(
            cat
          )}</span><strong>${
            catTerms.length
          }語</strong></summary><div class="tree-branch-body">${body}</div></details>`;
        })
        .join("");
      return `<details class="tree-root"><summary><span>${escapeHtml(
        area
      )}</span><strong>${count}語</strong></summary><div class="tree-root-body">${catHtml}</div></details>`;
    })
    .join("");
}

function renderSurvivalPath() {
  const arr = survivalPathIds
    .map((id) => TERMS.find((t) => t.id === id))
    .filter(Boolean);
  const rows = [];
  for (let i = 0; i < arr.length; i += 3) rows.push(arr.slice(i, i + 3));
  $("#survivalPath").innerHTML = rows
    .map(
      (row, rowIndex) =>
        `<div class="survival-path-row">${row
          .map(
            (t, i) =>
              `<div class="survival-step"><span class="survival-step-no">${
                rowIndex * 3 + i + 1
              }</span>${treeTermButton(t)}</div>`
          )
          .join("")}</div>`
    )
    .join("");
  const count = $("#survivalPathCount");
  if (count) count.textContent = `${arr.length}ステップ`;
}

function commandTreeTermLabel(t) {
  return `${t.ja}（${t.en}）`;
}

function commandTreeGroupLines(entries, prefix, showTerms) {
  const lines = [];
  entries.forEach(([label, terms], index) => {
    const last = index === entries.length - 1;
    const branch = last ? "└─ " : "├─ ";
    lines.push(`${prefix}${branch}${label} (${terms.length}語)`);
    if (showTerms) {
      const childPrefix = prefix + (last ? "   " : "│  ");
      const sorted = [...terms].sort((a, b) => a.en.localeCompare(b.en, "en"));
      sorted.forEach((t, ti) => {
        lines.push(
          `${childPrefix}${
            ti === sorted.length - 1 ? "└─ " : "├─ "
          }${commandTreeTermLabel(t)}`
        );
      });
    }
  });
  return lines;
}

function commandTreeArea(showTerms) {
  const lines = [`Minecraftことば学習帳 (${TERMS.length.toLocaleString()}語)`];
  learningAreaOrder.forEach((area, ai) => {
    const areaTerms = TERMS.filter((t) => termArea(t) === area);
    const areaLast = ai === learningAreaOrder.length - 1;
    lines.push(`${areaLast ? "└─ " : "├─ "}${area} (${areaTerms.length}語)`);
    const ap = areaLast ? "   " : "│  ";
    const cats = categoryOrder.filter(
      (cat) =>
        categoryAreaMap[cat] === area &&
        areaTerms.some((t) => t.category === cat)
    );
    cats.forEach((cat, ci) => {
      const catTerms = areaTerms.filter((t) => t.category === cat);
      const catLast = ci === cats.length - 1;
      lines.push(
        `${ap}${catLast ? "└─ " : "├─ "}${cat} (${catTerms.length}語)`
      );
      const cp = ap + (catLast ? "   " : "│  ");
      const groups = [];
      const blank = catTerms.filter((t) => !t.subcategory);
      if (blank.length) groups.push(["基本・その他", blank]);
      const subs = [
        ...new Set(catTerms.map((t) => t.subcategory).filter(Boolean)),
      ].sort(
        (a, b) =>
          subcategoryRank(cat, a) - subcategoryRank(cat, b) ||
          a.localeCompare(b, "ja")
      );
      subs.forEach((sub) =>
        groups.push([sub, catTerms.filter((t) => t.subcategory === sub)])
      );
      if (groups.length) {
        lines.push(...commandTreeGroupLines(groups, cp, showTerms));
      } else if (showTerms) {
        const sorted = [...catTerms].sort((a, b) =>
          a.en.localeCompare(b.en, "en")
        );
        sorted.forEach((t, ti) =>
          lines.push(
            `${cp}${
              ti === sorted.length - 1 ? "└─ " : "├─ "
            }${commandTreeTermLabel(t)}`
          )
        );
      }
    });
  });
  return lines.join("\n");
}

const commandEditionLabels = {
  "": "Java / Bedrock 共通・未指定",
  "java-only": "Java限定",
  "bedrock-only": "Bedrock限定",
  "java-tech": "Java技術系",
  "bedrock-tech": "Bedrock技術系",
  "bedrock-creator": "Bedrock Creator系",
};
const commandEditionOrder = [
  "",
  "java-only",
  "bedrock-only",
  "java-tech",
  "bedrock-tech",
  "bedrock-creator",
];

function commandTreeEdition(showTerms) {
  const lines = [`Editionから見る (${TERMS.length.toLocaleString()}語)`];
  commandEditionOrder.forEach((edition, ei) => {
    const terms = TERMS.filter((t) => (t.edition || "") === edition);
    if (!terms.length) return;
    const remaining = commandEditionOrder
      .slice(ei + 1)
      .some((x) => TERMS.some((t) => (t.edition || "") === x));
    const last = !remaining;
    lines.push(
      `${last ? "└─ " : "├─ "}${commandEditionLabels[edition]} (${
        terms.length
      }語)`
    );
    const prefix = last ? "   " : "│  ";
    const cats = categoryOrder.filter((cat) =>
      terms.some((t) => t.category === cat)
    );
    const groups = cats.map((cat) => [
      cat,
      terms.filter((t) => t.category === cat),
    ]);
    lines.push(...commandTreeGroupLines(groups, prefix, showTerms));
  });
  return lines.join("\n");
}

function termKanjiStudyLevel(t) {
  if (!Array.isArray(t.kanji) || !t.kanji.length) return "漢字を含まない名称";
  let max = 0,
    outside = false;
  for (const ch of t.kanji) {
    const grade = KANJI_GRADES[ch];
    if (typeof grade === "number") max = Math.max(max, grade);
    else outside = true;
  }
  if (outside) return "小学校配当表外の漢字を含む";
  return max ? `小学校${max}年までの漢字` : "学年情報なし";
}

function commandTreeKanji(showTerms) {
  const order = [
    "漢字を含まない名称",
    "小学校1年までの漢字",
    "小学校2年までの漢字",
    "小学校3年までの漢字",
    "小学校4年までの漢字",
    "小学校5年までの漢字",
    "小学校6年までの漢字",
    "小学校配当表外の漢字を含む",
    "学年情報なし",
  ];
  const buckets = new Map(order.map((x) => [x, []]));
  TERMS.forEach((t) => {
    const k = termKanjiStudyLevel(t);
    if (!buckets.has(k)) buckets.set(k, []);
    buckets.get(k).push(t);
  });
  const entries = [...buckets.entries()].filter(([, arr]) => arr.length);
  const lines = [
    `日本語名の漢字学習段階から見る (${TERMS.length.toLocaleString()}語)`,
  ];
  entries.forEach(([label, terms], i) => {
    const last = i === entries.length - 1;
    lines.push(`${last ? "└─ " : "├─ "}${label} (${terms.length}語)`);
    const prefix = last ? "   " : "│  ";
    const cats = categoryOrder.filter((cat) =>
      terms.some((t) => t.category === cat)
    );
    lines.push(
      ...commandTreeGroupLines(
        cats.map((cat) => [cat, terms.filter((t) => t.category === cat)]),
        prefix,
        showTerms
      )
    );
  });
  return lines.join("\n");
}

function commandTreeInitial(showTerms) {
  const buckets = new Map();
  TERMS.forEach((t) => {
    const c = (t.en || "").trim().charAt(0).toUpperCase();
    const key = /[A-Z]/.test(c) ? c : "#";
    if (!buckets.has(key)) buckets.set(key, []);
    buckets.get(key).push(t);
  });
  const keys = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
    .split("")
    .filter((k) => buckets.has(k));
  if (buckets.has("#")) keys.push("#");
  const lines = [`英語名の頭文字から見る (${TERMS.length.toLocaleString()}語)`];
  keys.forEach((key, i) => {
    const terms = buckets.get(key);
    const last = i === keys.length - 1;
    const label = key === "#" ? "A-Z以外" : key;
    lines.push(`${last ? "└─ " : "├─ "}${label} (${terms.length}語)`);
    const prefix = last ? "   " : "│  ";
    const cats = categoryOrder.filter((cat) =>
      terms.some((t) => t.category === cat)
    );
    lines.push(
      ...commandTreeGroupLines(
        cats.map((cat) => [cat, terms.filter((t) => t.category === cat)]),
        prefix,
        showTerms
      )
    );
  });
  return lines.join("\n");
}

function commandTreeBasic(text) {
  return String(text || "");
}

function renderCommandTree() {
  const out = $("#commandTreeOutput");
  if (!out) return;
  const perspective = $("#commandTreePerspective")?.value || "wood-basic";
  const showTerms = $("#commandTreeShowTerms")?.checked === true;
  const renderers = {
    "wood-basic": () => commandTreeBasic(WOOD_BASIC_TREE),
    "stone-basic": () => commandTreeBasic(STONE_BASIC_TREE),
    area: commandTreeArea,
    edition: commandTreeEdition,
    kanji: commandTreeKanji,
    initial: commandTreeInitial,
  };
  const basic = perspective === "wood-basic" || perspective === "stone-basic";
  const checkbox = $("#commandTreeShowTerms");
  if (checkbox) {
    checkbox.disabled = basic;
    checkbox.closest("label")?.classList.toggle("is-disabled", basic);
  }
  out.textContent = (renderers[perspective] || commandTreeArea)(showTerms);
}

function renderTreeSearch() {
  const el = $("#treeSearchResults");
  const q = ($("#treeSearch")?.value || "").trim().toLowerCase();
  if (!q) {
    el.classList.add("hidden");
    el.innerHTML = "";
    return;
  }
  const scope = $("#treeSearchScope")?.value || "name";
  const arr = TERMS.filter((t) =>
    searchTextForTerm(t, scope).includes(q)
  ).slice(0, 120);
  el.classList.remove("hidden");
  const scopeLabel = scope === "name" ? "名称のみ" : "名称・説明など";
  el.innerHTML = `<div class="tree-search-head"><strong>${arr.length}${
    arr.length === 120 ? "件以上" : "件"
  }見つかりました</strong><span>検索対象: ${scopeLabel}。検索結果から直接、単語カードへ移動できます。</span></div><div class="tree-term-grid">${arr
    .map(treeTermButton)
    .join("")}</div>`;
}

function renderTree() {
  if (!$("#materialTree")) return;
  const perspectiveSelect = $("#commandTreePerspective");
  const perspectiveCount = $("#commandTreePerspectiveCount");
  if (perspectiveSelect && perspectiveCount)
    perspectiveCount.textContent = `${perspectiveSelect.options.length}観点`;
  renderSurvivalPath();
  renderMaterialTree();
  renderCategoryTree();
  $("#treeSearch")?.addEventListener("input", renderTreeSearch);
  $("#tree")?.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-open-term]");
    if (btn) openTermInList(btn.dataset.openTerm);
  });
  const commandPanel = $("#commandTreePanel");
  commandPanel?.addEventListener("toggle", () => {
    if (commandPanel.open) renderCommandTree();
  });
  $("#commandTreePerspective")?.addEventListener("change", renderCommandTree);
  $("#commandTreeShowTerms")?.addEventListener("change", renderCommandTree);
}

function openTermInList(id) {
  const t = TERMS.find((x) => x.id === id);
  if (!t) return;
  $("#areaFilter").value = "all";
  updateCategoryOptions("areaFilter", "categoryFilter", "subcategoryFilter");
  $("#categoryFilter").value = "all";
  updateSubcategoryOptions("categoryFilter", "subcategoryFilter", "areaFilter");
  $("#subcategoryFilter").value = "all";
  $("#editionFilter").value = "all";
  $("#sortSelect").value = "category";
  $("#termSearch").value = t.en;
  renderTerms();
  activateTab("terms", false);
  requestAnimationFrame(() => {
    const card = [...document.querySelectorAll("#termList .term-card")].find(
      (x) => x.dataset.termId === id
    );
    if (card) card.scrollIntoView({ behavior: "smooth", block: "start" });
  });
}

function escapeRegExp(v) {
  return String(v ?? "").replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function englishNounForms(word) {
  const raw = String(word || "");
  if (!raw) return [raw];
  const lower = raw.toLowerCase();
  const matchCase = (form) => {
    if (raw === raw.toUpperCase()) return form.toUpperCase();
    if (raw[0] === raw[0].toUpperCase())
      return form[0].toUpperCase() + form.slice(1);
    return form;
  };
  const irregular = {
    leaf: "leaves",
    wolf: "wolves",
    knife: "knives",
    life: "lives",
    shelf: "shelves",
    child: "children",
    person: "people",
    man: "men",
    woman: "women",
    mouse: "mice",
    goose: "geese",
    tooth: "teeth",
    foot: "feet",
    potato: "potatoes",
    tomato: "tomatoes",
    hero: "heroes",
  };
  const reverse = Object.fromEntries(
    Object.entries(irregular).map(([a, b]) => [b, a])
  );
  const forms = new Set([raw]);
  const add = (x) => {
    if (x) forms.add(matchCase(x));
  };
  if (irregular[lower]) add(irregular[lower]);
  if (reverse[lower]) add(reverse[lower]);
  if (/[^aeiou]y$/i.test(raw)) add(raw.slice(0, -1).toLowerCase() + "ies");
  else if (/(?:s|x|z|ch|sh)$/i.test(raw) && !/(?:ss)$/i.test(raw))
    add(raw.toLowerCase() + "es");
  else if (/fe$/i.test(raw)) add(raw.slice(0, -2).toLowerCase() + "ves");
  else if (/f$/i.test(raw)) add(raw.slice(0, -1).toLowerCase() + "ves");
  else if (!/s$/i.test(raw)) add(raw.toLowerCase() + "s");
  if (/ies$/i.test(raw)) add(raw.slice(0, -3).toLowerCase() + "y");
  else if (/ves$/i.test(raw)) {
    add(raw.slice(0, -3).toLowerCase() + "f");
    add(raw.slice(0, -3).toLowerCase() + "fe");
  } else if (/(?:ches|shes|xes|zes)$/i.test(raw))
    add(raw.slice(0, -2).toLowerCase());
  else if (/s$/i.test(raw) && !/(?:ss|us|is)$/i.test(raw))
    add(raw.slice(0, -1).toLowerCase());
  return [...forms];
}

function englishPhraseVariants(target) {
  const words = String(target || "")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (!words.length) return [];
  const out = new Set([words.join(" ")]);
  const addWithChangedWord = (index, forms) =>
    forms.forEach((form) => {
      const copy = [...words];
      copy[index] = form;
      out.add(copy.join(" "));
    });
  addWithChangedWord(
    words.length - 1,
    englishNounForms(words[words.length - 1])
  );
  const ofIndex = words.findIndex((w) => w.toLowerCase() === "of");
  if (ofIndex > 0)
    addWithChangedWord(ofIndex - 1, englishNounForms(words[ofIndex - 1]));
  return [...out].sort((a, b) => b.length - a.length);
}

function highlightTargetPhrase(text, phrase) {
  const raw = String(text ?? ""),
    target = String(phrase ?? "").trim();
  if (!target) return escapeHtml(raw);
  const ascii = /^[\x20-\x7E]+$/.test(target);
  const variants = ascii ? englishPhraseVariants(target) : [target];
  const pattern = variants
    .map((v) => escapeRegExp(v).replace(/\s+/g, "\\s+"))
    .join("|");
  const re = new RegExp(
    ascii ? `\\b(?:${pattern})\\b` : `(?:${pattern})`,
    "ig"
  );
  let out = "",
    last = 0,
    m,
    matched = false;
  while ((m = re.exec(raw))) {
    matched = true;
    out +=
      escapeHtml(raw.slice(last, m.index)) +
      `<strong class="sentence-target">${escapeHtml(m[0])}</strong>`;
    last = re.lastIndex;
    if (m[0].length === 0) re.lastIndex++;
  }
  return matched ? out + escapeHtml(raw.slice(last)) : escapeHtml(raw);
}

function randomTerm() {
  const pool = TERMS.filter((t) => termArea(t) !== "発展・技術");
  return pool[Math.floor(Math.random() * pool.length)];
}
function renderRandom(term = randomTerm()) {
  state.current = term;
  $("#randomEnglish").textContent = term.en;
  $("#randomJapanese").textContent = readingText(term);
  $("#randomDetails").innerHTML = detailHTML(term);
}

function addMeaningReadings(text) {
  const keys = Object.keys(MEANING_READINGS).sort(
    (a, b) => b.length - a.length
  );
  if (!keys.length) return String(text ?? "");
  const pattern = new RegExp(
    keys.map((k) => k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|"),
    "g"
  );
  return String(text ?? "").replace(
    pattern,
    (m) => `${m}（${MEANING_READINGS[m]}）`
  );
}

function readingText(t) {
  return hasJapaneseKanji(t) ? `${t.ja}（${t.reading}）` : t.ja;
}

function sourceLinkHTML(t, label = "この用語を扱う公式資料 ↗") {
  if (!t?.source) return "";
  return `<a href="${escapeAttr(
    t.source
  )}" target="_blank" rel="noopener">${escapeHtml(label)}</a>`;
}

function gradeText(ch) {
  const g = KANJI_GRADES[ch];
  if (g === undefined) return "小学校の学年別漢字配当表には掲載されません";
  if (typeof g === "number") return `${g}年生`;
  return String(g);
}

function kanjiHTML(t) {
  if (!t.kanji?.length)
    return '<p class="muted">この日本語名には、学年を示す漢字はありません。</p>';
  return `<div class="kanji-line">${t.kanji
    .map(
      (ch) =>
        `<div class="kanji-chip"><div class="kanji-char">${escapeHtml(
          ch
        )}</div><div class="kanji-meta">${escapeHtml(
          gradeText(ch)
        )}</div></div>`
    )
    .join("")}</div>`;
}

const EDITION_LABELS = {
  "java-only": "Java限定",
  "bedrock-only": "Bedrock限定",
  "java-tech": "Java技術系",
  "bedrock-tech": "Bedrock技術系",
  "bedrock-creator": "Bedrock Creator系",
};
function editionMeta(t) {
  if (t?.edition)
    return {
      kind: t.edition,
      label: EDITION_LABELS[t.edition] || t.edition,
      note: t.editionNote || "",
    };
  if (typeof EDITION_INFO !== "undefined" && EDITION_INFO[t?.id])
    return EDITION_INFO[t.id];
  if (
    t?.category === "エディション・技術" &&
    /learn\.microsoft\.com\/.*minecraft\/creator/i.test(t?.source || "")
  )
    return {
      kind: "bedrock-creator",
      label: "Bedrock Creator系",
      note: "Bedrock向けMinecraft Creator公式資料の文脈。",
    };
  return null;
}
function editionBadgeHTML(t) {
  const e = editionMeta(t);
  if (!e) return "";
  return `<span class="edition-badge ${escapeAttr(e.kind)}" title="${escapeAttr(
    e.note || e.label
  )}">${escapeHtml(e.label || EDITION_LABELS[e.kind] || e.kind)}</span>`;
}
function editionDetailHTML(t) {
  const e = editionMeta(t);
  if (!e) return "";
  return `<p class="edition-note"><strong>エディション:</strong> ${escapeHtml(
    e.label || EDITION_LABELS[e.kind] || e.kind
  )}${e.note ? ` — ${escapeHtml(e.note)}` : ""}</p>`;
}
function matchesEdition(t, value) {
  if (!value || value === "all") return true;
  const e = editionMeta(t);
  if (value === "unmarked") return !e;
  return e?.kind === value;
}

function detailHTML(t) {
  return `<div class="meta-row"><span class="area-badge">${escapeHtml(
    termArea(t)
  )}</span><span class="category-badge">${escapeHtml(t.category)}</span>${
    t.subcategory
      ? `<span class="subcategory-badge">${escapeHtml(t.subcategory)}</span>`
      : ""
  }<span class="grade-badge">${escapeHtml(t.added)}</span>${editionBadgeHTML(
    t
  )}</div>
  ${editionDetailHTML(t)}
  <div class="detail-grid">
    <div class="detail-box"><h4>Minecraftでの意味</h4><p>${escapeHtml(
      t.meaning
    )}</p><p><strong>英語の意味:</strong> ${escapeHtml(
    addMeaningReadings(t.wordMeaning)
  )}</p></div>
    <div class="detail-box"><h4>日本語・漢字</h4>${
      t.kanjiMeaning
        ? `<p><strong>漢字で意味を表すと:</strong> ${escapeHtml(
            t.kanjiMeaning
          )}</p>`
        : ""
    }${kanjiHTML(t)}</div>
    <div class="detail-box"><h4>語源・ことばメモ</h4><p>${escapeHtml(
      t.etymology
    )}</p></div>
    <div class="detail-box"><h4>短文</h4><p><strong>${escapeHtml(
      t.sentence
    )}</strong></p><p>${escapeHtml(t.sentenceJa)}</p>${
    sourceLinkHTML(t) ? `<p>${sourceLinkHTML(t)}</p>` : ""
  }</div>
  </div>`;
}

$("#randomizeBtn").onclick = () => renderRandom();
$("#speakWordBtn").onclick = () =>
  state.current && speak(state.current.en, "word");
$("#speakSentenceBtn").onclick = () =>
  state.current && speak(state.current.sentence, "sentence");

function initFilters() {
  [
    "termSearch",
    "areaFilter",
    "categoryFilter",
    "subcategoryFilter",
    "editionFilter",
    "sortSelect",
  ].forEach((id) => $("#" + id).addEventListener("input", renderTerms));
  [
    "sentenceSearch",
    "sentenceArea",
    "sentenceCategory",
    "sentenceSubcategory",
    "sentenceEdition",
    "sentenceSort",
  ].forEach((id) => $("#" + id).addEventListener("input", renderSentences));
  $("#areaFilter").addEventListener("change", () => {
    updateCategoryOptions("areaFilter", "categoryFilter", "subcategoryFilter");
    renderTerms();
  });
  $("#categoryFilter").addEventListener("change", () => {
    updateSubcategoryOptions(
      "categoryFilter",
      "subcategoryFilter",
      "areaFilter"
    );
    renderTerms();
  });
  $("#sentenceArea").addEventListener("change", () => {
    updateCategoryOptions(
      "sentenceArea",
      "sentenceCategory",
      "sentenceSubcategory"
    );
    renderSentences();
  });
  $("#sentenceCategory").addEventListener("change", () => {
    updateSubcategoryOptions(
      "sentenceCategory",
      "sentenceSubcategory",
      "sentenceArea"
    );
    renderSentences();
  });
  $("#practiceArea").addEventListener("change", () =>
    updateCategoryOptions(
      "practiceArea",
      "practiceCategory",
      "practiceSubcategory"
    )
  );
  $("#practiceCategory").addEventListener("change", () =>
    updateSubcategoryOptions(
      "practiceCategory",
      "practiceSubcategory",
      "practiceArea"
    )
  );
}

function parseAddedKey(text) {
  const s = String(text || "");
  const match = s.match(
    /((?:19|20)\d{2})(?:[-\/.年 ](\d{1,2}))?(?:[-\/.月 ](\d{1,2}))?/
  );
  if (match) {
    const year = Number(match[1]);
    const month = Number(match[2] || 1);
    const day = Number(match[3] || 1);
    return year * 10000 + month * 100 + day;
  }
  if (/最初期|Classic|Survival Test|初期からの主要世界/.test(s))
    return 20090517;
  if (/Indev/.test(s)) return 20100101;
  if (/初期/.test(s)) return 20100101;
  return 99991231;
}

function sortTerms(arr, sort) {
  const out = [...arr];
  out.sort((a, b) => {
    if (sort === "english") return a.en.localeCompare(b.en, "en");
    if (sort === "japanese") return a.ja.localeCompare(b.ja, "ja");
    if (sort === "dateAsc")
      return (
        parseAddedKey(a.added) - parseAddedKey(b.added) ||
        a.en.localeCompare(b.en, "en")
      );
    if (sort === "dateDesc")
      return (
        parseAddedKey(b.added) - parseAddedKey(a.added) ||
        a.en.localeCompare(b.en, "en")
      );
    return (
      categoryRank(a.category) - categoryRank(b.category) ||
      a.en.localeCompare(b.en, "en")
    );
  });
  return out;
}

function renderTerms() {
  const q = $("#termSearch").value.trim().toLowerCase();
  const scope = $("#termSearchScope")?.value || "name";
  const area = $("#areaFilter")?.value || "all";
  const cat = $("#categoryFilter").value;
  const sub = $("#subcategoryFilter")?.value || "all";
  const edition = $("#editionFilter")?.value || "all";
  const sort = $("#sortSelect").value;
  let arr = TERMS.filter(
    (t) =>
      (area === "all" || termArea(t) === area) &&
      (cat === "all" || t.category === cat) &&
      (sub === "all" || t.subcategory === sub) &&
      matchesEdition(t, edition) &&
      (!q || searchTextForTerm(t, scope).includes(q))
  );
  arr = sortTerms(arr, sort);
  $(
    "#termCountText"
  ).textContent = `${arr.length} / ${TERMS.length}語を表示（全${TERMS.length}語）`;
  $("#termList").innerHTML =
    arr.map(termCard).join("") ||
    '<div class="notice">条件に合う用語はありません。</div>';
  $$("#termList [data-speak]").forEach(
    (b) =>
      (b.onclick = () =>
        speak(TERMS.find((t) => t.id === b.dataset.speak).en, "word"))
  );
  $$("#termList [data-sentence]").forEach(
    (b) =>
      (b.onclick = () =>
        speak(
          TERMS.find((t) => t.id === b.dataset.sentence).sentence,
          "sentence"
        ))
  );
}

function termCard(t) {
  return `<article class="term-card" data-term-id="${escapeAttr(t.id)}">
    <div class="term-top"><div><div class="term-en">${escapeHtml(
      t.en
    )}</div><div class="term-ja">${escapeHtml(t.ja)}${
    hasJapaneseKanji(t)
      ? ` <span class="muted">（${escapeHtml(t.reading)}）</span>`
      : ""
  }</div><div class="meta-row"><span class="area-badge">${escapeHtml(
    termArea(t)
  )}</span><span class="category-badge">${escapeHtml(t.category)}</span>${
    t.subcategory
      ? `<span class="subcategory-badge">${escapeHtml(t.subcategory)}</span>`
      : ""
  }<span class="grade-badge">${escapeHtml(t.added)}</span>${editionBadgeHTML(
    t
  )}</div></div>
    <div class="term-actions"><button class="small-btn" data-speak="${escapeAttr(
      t.id
    )}">▶ 単語</button><button class="small-btn secondary" data-sentence="${escapeAttr(
    t.id
  )}">🐢 短文</button></div></div>
    <p>${escapeHtml(t.meaning)}</p>
    <details><summary>英語・漢字・語源を詳しく見る</summary>${editionDetailHTML(
      t
    )}<p><strong>英語の意味:</strong> ${escapeHtml(
    addMeaningReadings(t.wordMeaning)
  )}</p><p><strong>語源・メモ:</strong> ${escapeHtml(t.etymology)}</p>${
    t.kanjiMeaning
      ? `<p><strong>漢字で意味を表すと:</strong> ${escapeHtml(
          t.kanjiMeaning
        )}</p>`
      : ""
  }${kanjiHTML(t)}<p><strong>例文:</strong> ${escapeHtml(
    t.sentence
  )}<br>${escapeHtml(t.sentenceJa)}</p>${sourceLinkHTML(t)}</details>
  </article>`;
}

function renderSentences() {
  const q = $("#sentenceSearch").value.trim().toLowerCase();
  const area = $("#sentenceArea")?.value || "all";
  const cat = $("#sentenceCategory").value;
  const sub = $("#sentenceSubcategory")?.value || "all";
  const edition = $("#sentenceEdition")?.value || "all";
  const sort = $("#sentenceSort").value;
  let arr = SENTENCES.map((s) => ({
    ...s,
    term: TERMS.find((t) => t.id === s.termId),
  })).filter((x) => x.term);
  arr = arr.filter(
    (x) =>
      (area === "all" || termArea(x.term) === area) &&
      (cat === "all" || x.term.category === cat) &&
      (sub === "all" || x.term.subcategory === sub) &&
      matchesEdition(x.term, edition) &&
      (!q ||
        [
          x.en,
          x.ja,
          x.term.en,
          x.term.ja,
          x.term.category,
          x.term.subcategory || "",
          termArea(x.term),
        ]
          .join(" ")
          .toLowerCase()
          .includes(q))
  );
  arr.sort((a, b) => {
    if (sort === "english") return a.en.localeCompare(b.en, "en");
    if (sort === "term") return a.term.en.localeCompare(b.term.en, "en");
    if (sort === "dateAsc")
      return (
        parseAddedKey(a.term.added) - parseAddedKey(b.term.added) ||
        a.term.en.localeCompare(b.term.en, "en")
      );
    if (sort === "dateDesc")
      return (
        parseAddedKey(b.term.added) - parseAddedKey(a.term.added) ||
        a.term.en.localeCompare(b.term.en, "en")
      );
    return (
      categoryRank(a.term.category) - categoryRank(b.term.category) ||
      a.term.en.localeCompare(b.term.en, "en")
    );
  });
  $(
    "#sentenceCountText"
  ).textContent = `${arr.length} / ${SENTENCES.length}文を表示（全${SENTENCES.length}文）`;
  $("#sentenceList").innerHTML =
    arr
      .map(
        (x, i) => `<article class="sentence-card">
    <button type="button" class="sentence-term-focus" data-open-term="${escapeAttr(
      x.term.id
    )}" title="この単語を単語一覧で見る"><span>対象語</span><strong>${escapeHtml(
          x.term.en
        )}</strong><small>${escapeHtml(x.term.ja)}</small></button>
    <div class="meta-row"><span class="area-badge">${escapeHtml(
      termArea(x.term)
    )}</span><span class="category-badge">${escapeHtml(
          x.term.category
        )}</span>${
          x.term.subcategory
            ? `<span class="subcategory-badge">${escapeHtml(
                x.term.subcategory
              )}</span>`
            : ""
        }<span class="grade-badge">${escapeHtml(
          x.term.added
        )}</span>${editionBadgeHTML(x.term)}</div>
    <p class="sentence-en">${highlightTargetPhrase(
      x.en,
      x.term.en
    )}</p><p class="sentence-ja">${highlightTargetPhrase(x.ja, x.term.ja)}</p>
    <div class="sentence-footer"><button class="small-btn sentence-play" data-term="${escapeAttr(
      x.term.id
    )}">🐢 ゆっくり読む</button>${sourceLinkHTML(x.term)}</div>
  </article>`
      )
      .join("") || '<div class="notice">条件に合う短文はありません。</div>';
  $$(".sentence-play").forEach(
    (b) =>
      (b.onclick = () =>
        speak(TERMS.find((t) => t.id === b.dataset.term).sentence, "sentence"))
  );
  $$("#sentenceList [data-open-term]").forEach(
    (b) => (b.onclick = () => openTermInList(b.dataset.openTerm))
  );
}

function renderCoverage() {
  const total = TERMS.length;
  const pEl = $("#coveragePercent"),
    sum = $("#coverageSummary"),
    cats = $("#coverageCategories"),
    note = $("#coverageNote"),
    comp = $("#coverageComposition");
  const areaCounts = TERMS.reduce((acc, t) => {
    const k = termArea(t);
    acc[k] = (acc[k] || 0) + 1;
    return acc;
  }, {});
  if (pEl) pEl.textContent = `${total.toLocaleString()}語`;
  if (comp) {
    const segments = learningAreaOrder
      .map((area, i) => {
        const count = areaCounts[area] || 0;
        const pct = total ? (count / total) * 100 : 0;
        return `<span class="composition-segment area-${
          i + 1
        }" style="width:${pct.toFixed(2)}%" title="${escapeAttr(
          area
        )}: ${count.toLocaleString()}語 / ${pct.toFixed(1)}%"></span>`;
      })
      .join("");
    const legend = learningAreaOrder
      .map((area, i) => {
        const count = areaCounts[area] || 0;
        const pct = total ? (count / total) * 100 : 0;
        return `<span><i class="composition-dot area-${
          i + 1
        }"></i><strong>${escapeHtml(
          area
        )}</strong> ${count.toLocaleString()}語 <small>${pct.toFixed(
          1
        )}%</small></span>`;
      })
      .join("");
    comp.innerHTML = `<div class="composition-track">${segments}</div><div class="composition-legend">${legend}</div>`;
  }
  if (sum) {
    sum.innerHTML =
      `<div><span>総収録数</span><strong>${total.toLocaleString()}語</strong></div>` +
      learningAreaOrder
        .map(
          (area) =>
            `<div><span>${escapeHtml(area)}</span><strong>${(
              areaCounts[area] || 0
            ).toLocaleString()}語</strong></div>`
        )
        .join("") +
      `<div><span>カテゴリ</span><strong>${categoryOrder.length}分類</strong></div>`;
  }
  if (cats) {
    const counts = TERMS.reduce((acc, t) => {
      acc[t.category] = (acc[t.category] || 0) + 1;
      return acc;
    }, {});
    const grouped = learningAreaOrder
      .map((area) => {
        const rows = categoryOrder
          .filter((cat) => categoryAreaMap[cat] === area)
          .map((cat) => {
            const cur = counts[cat] || 0;
            const share = total ? (cur / total) * 100 : 0;
            return `<div class="coverage-count-row"><strong>${escapeHtml(
              cat
            )}</strong><span>${cur.toLocaleString()}語</span><small>${share.toFixed(
              1
            )}%</small></div>`;
          })
          .join("");
        return `<section class="coverage-area-group"><h4>${escapeHtml(
          area
        )}</h4><div class="coverage-count-list">${rows}</div></section>`;
      })
      .join("");
    const subCategories = [
      "ブロック（建築部材）",
      "ブロック（装飾・色材）",
      "コマンド",
      "エディション・技術",
    ];
    const subHtml = subCategories
      .map((category) => {
        const obj = TERMS.filter(
          (t) => t.category === category && t.subcategory
        ).reduce((acc, t) => {
          acc[t.subcategory] = (acc[t.subcategory] || 0) + 1;
          return acc;
        }, {});
        const entries = Object.entries(obj).sort(
          (x, y) =>
            subcategoryRank(category, x[0]) - subcategoryRank(category, y[0]) ||
            x[0].localeCompare(y[0], "ja")
        );
        if (!entries.length) return "";
        return `<details class="coverage-sub"><summary>${escapeHtml(
          category
        )}の内訳</summary><div>${entries
          .map(
            ([k, v]) => `<span><strong>${escapeHtml(k)}</strong> ${v}語</span>`
          )
          .join("")}</div></details>`;
      })
      .join("");
    cats.innerHTML = grouped + subHtml;
  }
  if (note && typeof COVERAGE_PLAN !== "undefined")
    note.textContent = COVERAGE_PLAN.note;

  const core = $("#coreCoverage"),
    coreNote = $("#coreCoverageNote");
  if (core && typeof CORE_REFERENCE !== "undefined") {
    const blockCats = categoryOrder.filter((c) => c.startsWith("ブロック（"));
    const itemCats = categoryOrder.filter((c) => c.startsWith("アイテム（"));
    const appCounts = {
      blocks: TERMS.filter((t) => blockCats.includes(t.category)).length,
      items: TERMS.filter((t) => itemCats.includes(t.category)).length,
      mobs: TERMS.filter((t) => t.category === "モブ").length,
    };
    core.innerHTML = CORE_REFERENCE.items
      .map(
        (x) =>
          `<div class="core-coverage-item"><div class="core-coverage-title"><strong>${escapeHtml(
            x.label
          )}</strong><span class="coverage-status">${escapeHtml(
            x.status
          )}</span></div><div class="core-coverage-numbers"><div><span>ゲーム全体の目安</span><strong>${escapeHtml(
            x.game
          )}</strong></div><div><span>このアプリ</span><strong>${(
            appCounts[x.key] || 0
          ).toLocaleString()}語</strong></div></div><p>${escapeHtml(
            x.note
          )}</p></div>`
      )
      .join("");
    if (coreNote)
      coreNote.textContent = `${CORE_REFERENCE.checked} 時点の参考表示です。${CORE_REFERENCE.note}`;
  }
}

function renderRoadmap() {
  if (typeof CONTENT_POLICY === "undefined") return;
  const estimate = $("#roadmapEstimate"),
    root = $("#roadmapPhases"),
    note = $("#roadmapNote");
  if (estimate) estimate.textContent = "";
  if (root)
    root.innerHTML = CONTENT_POLICY.items
      .map(
        (p, i) =>
          `<div class="roadmap-phase done"><div class="roadmap-step">${
            i + 1
          }</div><div><div class="roadmap-phase-head"><strong>${escapeHtml(
            p.label
          )}</strong></div><p>${escapeHtml(p.note)}</p></div></div>`
      )
      .join("");
  if (note) note.textContent = CONTENT_POLICY.summary;
}

function sourceDateHTML(s) {
  if (s.published)
    return `<span class="source-date">公開: ${escapeHtml(s.published)}</span>`;
  if (s.dateNote)
    return `<span class="source-date">${escapeHtml(s.dateNote)}</span>`;
  return "";
}

function sourceCardHTML(s) {
  return `<article class="source-card"><div class="source-card-head"><a href="${escapeAttr(
    s.url
  )}" target="_blank" rel="noopener">${escapeHtml(
    s.title
  )} ↗</a>${sourceDateHTML(s)}</div><p>${escapeHtml(s.note)}</p></article>`;
}

function renderSources() {
  const root = $("#sourceList");
  if (!root) return;
  const q = ($("#sourceSearch")?.value || "").trim().toLowerCase();
  const filtered = SOURCES.filter(
    (s) =>
      !q ||
      `${s.title} ${s.note} ${s.group || ""} ${s.published || ""} ${
        s.dateNote || ""
      }`
        .toLowerCase()
        .includes(q)
  );
  const kanji = filtered.filter((s) => s.section === "kanji");
  const minecraft = filtered.filter((s) => s.section !== "kanji");
  const groups = [
    "基本説明・歴史・遊び方",
    "アップデート・Game Drop",
    "モブ・バイオーム特集",
    "用語・ブロック・アイテム特集",
    "技術・Creator資料",
  ];
  const details = (title, items, open = false, inner = "") =>
    `<details class="source-section"${
      open ? " open" : ""
    }><summary><span>${escapeHtml(title)}</span><strong>${
      items.length
    }件</strong></summary><div class="source-section-body">${
      inner || items.map(sourceCardHTML).join("")
    }</div></details>`;
  let minecraftInner = "";
  groups.forEach((g) => {
    let items = minecraft.filter((s) => s.group === g);
    if (g === "アップデート・Game Drop")
      items = [...items].sort(
        (a, b) =>
          (b.published || "").localeCompare(a.published || "") ||
          a.title.localeCompare(b.title, "ja")
      );
    else
      items = [...items].sort((a, b) => a.title.localeCompare(b.title, "ja"));
    if (items.length) minecraftInner += details(g, items, false);
  });
  root.innerHTML =
    details("漢字資料", kanji, true) +
    details("Minecraft資料", minecraft, true, minecraftInner);
  if ($("#sourceCount"))
    $(
      "#sourceCount"
    ).textContent = `表示 ${filtered.length} / ${SOURCES.length}件`;
}

function initAudio() {
  const d = $("#audioDialog");
  $("#audioSettingsBtn").onclick = () => d.showModal();
  const storedWord = localStorage.getItem("mc-wordRate");
  const storedSentence = localStorage.getItem("mc-sentenceRate");
  const storedPitch = localStorage.getItem("mc-pitch");
  const vals = {
    wordRate: storedWord === null ? 0.7 : +storedWord,
    sentenceRate: storedSentence === null ? 0.5 : +storedSentence,
    pitch: storedPitch === null ? 1.0 : +storedPitch,
  };
  ["wordRate", "sentenceRate", "pitch"].forEach((id) => {
    const el = $("#" + id),
      out = $("#" + id + "Out");
    el.value = vals[id];
    out.value = Number(vals[id]).toFixed(2);
    el.oninput = () => {
      out.value = Number(el.value).toFixed(2);
      localStorage.setItem("mc-" + id, el.value);
    };
  });

  function loadVoices() {
    const voices = speechSynthesis
      .getVoices()
      .filter((v) => /^en[-_]/i.test(v.lang));
    state.voices = voices;
    const sel = $("#voiceSelect");
    const savedName = localStorage.getItem("mc-voice");
    sel.innerHTML = voices.length
      ? voices
          .map(
            (v, i) =>
              `<option value="${i}">${escapeHtml(v.name)} — ${escapeHtml(
                v.lang
              )}${v.default ? "（端末の既定）" : ""}</option>`
          )
          .join("")
      : "<option>英語音声を取得中...</option>";
    if (!voices.length) return;
    let idx = voices.findIndex((v) => v.name === savedName);
    if (idx < 0) {
      idx = voices.findIndex(
        (v) =>
          FEMALE_VOICE_HINTS.some((h) => v.name.toLowerCase().includes(h)) &&
          /en[-_]US/i.test(v.lang)
      );
      if (idx < 0)
        idx = voices.findIndex((v) =>
          FEMALE_VOICE_HINTS.some((h) => v.name.toLowerCase().includes(h))
        );
      if (idx < 0) idx = voices.findIndex((v) => v.default);
      if (idx < 0) idx = voices.findIndex((v) => /en[-_]US/i.test(v.lang));
      if (idx < 0) idx = 0;
    }
    sel.value = String(idx);
    state.voice = voices[idx];
    sel.onchange = () => {
      state.voice = voices[Number(sel.value)];
      if (state.voice) localStorage.setItem("mc-voice", state.voice.name);
    };
  }
  loadVoices();
  speechSynthesis.onvoiceschanged = loadVoices;
  $("#testVoice").onclick = () =>
    speak("Welcome to Minecraft word study.", "sentence");
}

function normalizeSpeechText(text) {
  return String(text || "")
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/[_]+/g, " ");
}

function speak(text, type = "word") {
  if (!("speechSynthesis" in window))
    return alert("このブラウザでは音声読み上げを利用できません。");
  if (!text) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(normalizeSpeechText(text));
  u.lang = state.voice?.lang || "en-US";
  if (state.voice) u.voice = state.voice;
  u.rate = +(type === "sentence"
    ? $("#sentenceRate").value
    : $("#wordRate").value);
  u.pitch = +$("#pitch").value;
  speechSynthesis.speak(u);
}

function hasJapaneseKanji(t) {
  return /[\u3400-\u9FFF]/.test(t.ja);
}
function initPractice() {
  $("#startPractice").onclick = startPractice;
}

function startPractice() {
  const selectedArea = $("#practiceArea")?.value || "all";
  const selectedCategory = $("#practiceCategory").value;
  const selectedSubcategory = $("#practiceSubcategory")?.value || "all";
  const mode = $("#practiceMode").value;
  const selectedEdition = $("#practiceEdition")?.value || "all";
  let pool =
    selectedCategory === "all"
      ? TERMS
      : TERMS.filter((t) => t.category === selectedCategory);
  pool = pool.filter(
    (t) =>
      (selectedArea === "all" || termArea(t) === selectedArea) &&
      (selectedSubcategory === "all" ||
        t.subcategory === selectedSubcategory) &&
      matchesEdition(t, selectedEdition)
  );
  if (mode === "reading") pool = pool.filter(hasJapaneseKanji);
  if (pool.length < 2) {
    alert(
      "この設定では出題できる用語が足りません。カテゴリまたは出題モードを変更してください。"
    );
    return;
  }
  pool = shuffle([...pool]);
  const countSetting = $("#questionCount").value;
  const n =
    countSetting === "all" ? pool.length : Math.min(+countSetting, pool.length);
  state.quiz = pool.slice(0, n).map((t) => makeQuestion(t, mode, pool));
  state.qIndex = 0;
  state.answers = [];
  $("#practiceSetup").classList.add("hidden");
  $("#practiceResult").classList.add("hidden");
  $("#practiceGame").classList.remove("hidden");
  showQuestion();
}

function makeQuestion(t, mode, pool) {
  let m = mode;
  if (mode === "mixed") {
    const modes = ["enToJa", "jaToEn"];
    if (hasJapaneseKanji(t)) modes.push("reading");
    m = modes[Math.floor(Math.random() * modes.length)];
  }
  let question,
    correct,
    field,
    label,
    wrongPool = pool;
  if (m === "enToJa") {
    question = t.en;
    correct = t.ja;
    field = "ja";
    label = "この英語のMinecraft用語は？";
  } else if (m === "jaToEn") {
    question = t.ja;
    correct = t.en;
    field = "en";
    label = "この日本語名の英語表記は？";
  } else {
    question = t.ja;
    correct = t.reading;
    field = "reading";
    label = "この漢字を含む用語の読みは？";
    wrongPool = pool.filter(hasJapaneseKanji);
  }
  const wrong = shuffle(
    wrongPool
      .filter((x) => x.id !== t.id)
      .map((x) => x[field])
      .filter((v, i, a) => v && v !== correct && a.indexOf(v) === i)
  ).slice(0, 3);
  return {
    term: t,
    mode: m,
    label,
    question,
    correct,
    choices: shuffle([correct, ...wrong]),
  };
}

function showQuestion() {
  const q = state.quiz[state.qIndex];
  $(
    "#practiceGame"
  ).innerHTML = `<article class="quiz-card"><div class="quiz-progress"><span>${
    state.qIndex + 1
  } / ${state.quiz.length}</span><span>${escapeHtml(
    termArea(q.term)
  )} / ${escapeHtml(q.term.category)}</span></div><p class="muted">${escapeHtml(
    q.label
  )}</p><div class="quiz-question">${escapeHtml(q.question)}</div>${
    q.mode === "enToJa"
      ? '<button id="quizSpeak" class="small-btn secondary">▶ 発音を聞く</button>'
      : ""
  }<div class="choices">${q.choices
    .map(
      (c) =>
        `<button class="choice" data-choice="${escapeAttr(
          encodeURIComponent(c)
        )}">${escapeHtml(c)}</button>`
    )
    .join("")}</div><div id="quizFeedback"></div></article>`;
  if ($("#quizSpeak")) $("#quizSpeak").onclick = () => speak(q.term.en, "word");
  $$(".choice").forEach(
    (b) =>
      (b.onclick = () =>
        answerQuestion(decodeURIComponent(b.dataset.choice), b))
  );
}

function answerQuestion(ans, btn) {
  const q = state.quiz[state.qIndex];
  $$(".choice").forEach((b) => {
    b.disabled = true;
    if (decodeURIComponent(b.dataset.choice) === q.correct)
      b.classList.add("correct");
  });
  if (ans !== q.correct) btn.classList.add("wrong");
  state.answers.push({ q, ans, ok: ans === q.correct });
  $("#quizFeedback").innerHTML = `<div class="feedback"><strong>${
    ans === q.correct ? "正解！" : "正解は " + escapeHtml(q.correct)
  }</strong><br>${escapeHtml(q.term.en)} — ${escapeHtml(
    readingText(q.term)
  )}<br><span class="muted">${escapeHtml(
    addMeaningReadings(q.term.wordMeaning)
  )}</span><p><button id="nextQ">${
    state.qIndex + 1 === state.quiz.length ? "結果を見る" : "次へ"
  }</button></p></div>`;
  $("#nextQ").onclick = () => {
    state.qIndex++;
    state.qIndex < state.quiz.length ? showQuestion() : showResult();
  };
}

function showResult() {
  const ok = state.answers.filter((a) => a.ok).length;
  const pct = Math.round((ok / state.answers.length) * 100);
  $("#practiceGame").classList.add("hidden");
  $("#practiceResult").classList.remove("hidden");
  $(
    "#practiceResult"
  ).innerHTML = `<article class="result-card"><div class="result-score">${pct}%</div><p style="text-align:center"><strong>${ok} / ${
    state.answers.length
  }問 正解</strong></p><div class="result-actions"><button id="retry">同じ設定でもう一度</button><button id="backSetup" class="secondary">設定へ戻る</button></div><div class="result-list">${state.answers
    .map(
      (a, i) =>
        `<div class="result-item"><strong>${i + 1}. ${
          a.ok ? "○" : "×"
        } ${escapeHtml(a.q.question)}</strong><br>正解: ${escapeHtml(
          a.q.correct
        )}${
          a.ok ? "" : ` / あなた: ${escapeHtml(a.ans)}`
        }<br><span class="muted">${escapeHtml(a.q.term.en)} — ${escapeHtml(
          a.q.term.ja
        )}</span></div>`
    )
    .join("")}</div></article>`;
  $("#retry").onclick = startPractice;
  $("#backSetup").onclick = () => {
    $("#practiceResult").classList.add("hidden");
    $("#practiceSetup").classList.remove("hidden");
  };
}

function shuffle(a) {
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
function escapeHtml(v) {
  return String(v ?? "").replace(
    /[&<>"]/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c])
  );
}
function escapeAttr(v) {
  return escapeHtml(v).replace(/'/g, "&#39;");
}

document.addEventListener("DOMContentLoaded", init);
