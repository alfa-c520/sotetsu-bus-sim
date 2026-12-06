export const ROUTE_CATALOG = [
  {
    id: 'hama7',
    routeNo: '浜7',
    title: '浜7系統（横浜駅西口 ⇔ 横浜車庫）',
    via: '岡野町・浅間下・北軽井沢・三ツ沢公園経由',
    outbound: {
      file: './data/route-hama7.json',
      destText: '横浜車庫',
      sub: '三ツ沢公園経由',
      dirTitle: '往路：横浜駅西口 → 横浜車庫',
      dirSub: '岡野町・浅間下・北軽井沢・三ツ沢公園 経由（上り坂基調）',
    },
    inbound: {
      file: './data/route_inbound.json',
      destText: '横浜駅西口',
      sub: '浅間下・岡野町経由',
      dirTitle: '復路：横浜車庫 → 横浜駅西口',
      dirSub: '片倉町入口・三ツ沢公園・北軽井沢・浅間下 経由（下り坂基調）',
    },
  },
  {
    id: 'hama1',
    routeNo: '浜1',
    title: '浜1系統（横浜駅西口 ⇔ 西菅田団地）',
    via: '岡野町・三ツ沢公園・片倉町入口・三枚町・羽沢団地前経由',
    outbound: {
      file: './routes/hama1_outbound.json',
      destText: '西菅田団地',
      sub: '片倉町入口・羽沢団地経由',
      dirTitle: '往路：横浜駅西口 → 西菅田団地（14停）',
      dirSub: '岡野町・北軽井沢・三ツ沢公園・片倉町入口・三枚町・羽沢団地前 経由',
    },
    inbound: {
      file: './routes/hama1_inbound.json',
      destText: '横浜駅西口',
      sub: '羽沢団地・三ツ沢公園経由',
      dirTitle: '復路：西菅田団地 → 横浜駅西口（14停）',
      dirSub: '菅田の丘小学校下・羽沢団地前・片倉町入口・三ツ沢公園・岡野町 経由',
    },
  },
  {
    id: 'hama1_kozukue',
    routeNo: '浜1',
    title: '浜1系統（横浜駅西口 ⇔ 小机駅）',
    via: '岡野町・片倉町入口・西菅田団地・菅田ハイツ入口・泉谷寺前経由',
    outbound: {
      file: './routes/hama1_kozukue_outbound.json',
      destText: '小机駅',
      viaBadge: '',
      sub: '西菅田団地・小川橋経由',
      dirTitle: '往路：横浜駅西口 → 西菅田団地 → 小机駅（22停）',
      dirSub: '片倉町入口・羽沢団地前・西菅田団地・小川橋・城郷中学校・小机辻 経由',
    },
    inbound: {
      file: './routes/hama1_kozukue_inbound.json',
      destText: '横浜駅西口',
      viaBadge: '',
      sub: '小机辻・西菅田団地経由',
      dirTitle: '復路：小机駅 → 西菅田団地 → 横浜駅西口（22停）',
      dirSub: '小机辻・泉谷寺前・菅田ハイツ入口・西菅田団地・羽沢団地前・片倉町入口 経由',
    },
  },
  {
    id: 'hama1_shinyokohama',
    routeNo: '浜1',
    title: '浜1系統（横浜駅西口 ⇔ 新横浜駅）',
    via: '岡野町・西菅田団地・小机駅・鳥山・又口橋経由',
    outbound: {
      file: './routes/hama1_shinyokohama_outbound.json',
      destText: '新横浜駅',
      viaBadge: '',
      sub: '西菅田団地・小机駅経由',
      dirTitle: '往路：横浜駅西口 → 小机駅 → 新横浜駅（25停）',
      dirSub: '片倉町入口・西菅田団地・小机駅・鳥山・又口橋 経由',
    },
    inbound: {
      file: './routes/hama1_shinyokohama_inbound.json',
      destText: '横浜駅西口',
      viaBadge: '',
      sub: '小机駅・西菅田団地経由',
      dirTitle: '復路：新横浜駅 → 小机駅 → 横浜駅西口（25停）',
      dirSub: '又口橋・鳥山・小机駅・西菅田団地・片倉町入口・岡野町 経由',
    },
  },
  {
    id: 'hama10',
    routeNo: '浜10',
    hidden: true,
    title: '浜10系統（横浜駅西口 ⇔ 横浜国立大学・国大循環）',
    via: '岡野町・三ツ沢公園・三ツ沢西町・岡沢町・国大構内循環',
    outbound: {
      file: './routes/hama10_outbound.json',
      destText: '横浜国大（循環）',
      viaBadge: '',
      sub: '三ツ沢公園・国大構内循環',
      dirTitle: '通し循環：横浜駅西口 → 国大循環 → 横浜駅西口（28停）',
      dirSub: '三ツ沢公園・岡沢町・正門前・国大西・大学会館・常盤台住宅・横浜駅西口',
    },
    inbound: {
      file: './routes/hama10_inbound.json',
      destText: '横浜駅西口',
      viaBadge: '',
      sub: '大学会館・三ツ沢公園経由',
      dirTitle: '復路：国大西 → 横浜駅西口（16停）',
      dirSub: '国大北・国大中央・大学会館前・国大南門・常盤台住宅・三ツ沢公園 経由',
    },
  },
  {
    id: 'hama11',
    routeNo: '浜11',
    title: '浜11系統（横浜駅西口 ⇔ 上星川駅・釜台経由）',
    via: '岡野町・三ツ沢公園・三ツ沢西町・釜台住宅第3経由',
    outbound: {
      file: './routes/hama11_outbound.json',
      destText: '上星川',
      viaBadge: '釜台',
      sub: '釜台・三ツ沢公園経由',
      dirTitle: '往路：横浜駅西口 → 上星川駅（17停）',
      dirSub: '三ツ沢公園・三ツ沢西町・峰沢町・ひじりが丘・釜台住宅第1〜3 経由',
    },
    inbound: {
      file: './routes/hama11_inbound.json',
      destText: '横浜駅西口',
      viaBadge: '',
      sub: '保土ケ谷中央病院・釜台経由',
      dirTitle: '復路：上星川駅 → 横浜駅西口（19停・中央病院経由）',
      dirSub: '釜台住宅第3・横浜保土ケ谷中央病院・釜台住宅第2〜1・三ツ沢公園 経由',
    },
  },
  {
    id: 'hama11_kamadai3',
    routeNo: '浜11',
    title: '浜11系統 区間便（横浜駅西口 ⇔ 釜台住宅第3）',
    via: '岡野町・三ツ沢公園・三ツ沢西町・ひじりが丘・釜台住宅経由',
    outbound: {
      file: './routes/hama11_kamadai3_outbound.json',
      destText: '釜台住宅第3',
      viaBadge: '',
      sub: 'ひじりが丘・釜台住宅経由',
      dirTitle: '往路：横浜駅西口 → 釜台住宅第3（14停）',
      dirSub: '三ツ沢公園・三ツ沢西町・峰沢町・ひじりが丘・釜台住宅第1〜3 経由',
    },
    inbound: {
      file: './routes/hama11_kamadai3_inbound.json',
      destText: '横浜駅西口',
      viaBadge: '',
      sub: '保土ケ谷中央病院・釜台経由',
      dirTitle: '復路：釜台住宅第3 → 横浜駅西口（16停・中央病院経由）',
      dirSub: '釜台住宅第3・釜台住宅第2・横浜保土ケ谷中央病院・三ツ沢公園 経由',
    },
  },
  {
    id: 'hama13',
    routeNo: '浜13',
    title: '浜13系統（横浜駅西口 ⇔ 上星川駅・羽沢経由）',
    via: '岡野町・三ツ沢公園・片倉町入口・三枚町・羽沢経由',
    outbound: {
      file: './routes/hama13_outbound.json',
      destText: '上星川',
      viaBadge: '羽沢',
      sub: '羽沢・三枚町経由',
      dirTitle: '往路：横浜駅西口 → 上星川駅（17停）',
      dirSub: '岡野町・三ツ沢公園・片倉町入口・三枚町・羽沢・川島住宅 経由',
    },
    inbound: {
      file: './routes/hama13_inbound.json',
      destText: '横浜駅西口',
      viaBadge: '',
      sub: '羽沢・三ツ沢公園経由',
      dirTitle: '復路：上星川駅 → 横浜駅西口（17停）',
      dirSub: '杉山神社前・川島住宅・羽沢・三枚町・片倉町入口・三ツ沢公園 経由',
    },
  },
  {
    id: 'hama83',
    routeNo: '浜83',
    title: '浜83系統（横浜駅西口 ⇔ 上菅田東部公園）',
    via: '岡野町・三ツ沢公園・片倉町入口・羽沢団地前・東泉寺前経由',
    outbound: {
      file: './routes/hama83_outbound.json',
      destText: '上菅田東部公園',
      viaBadge: '',
      sub: '羽沢団地・神保境経由',
      dirTitle: '往路：横浜駅西口 → 上菅田東部公園（16停）',
      dirSub: '岡野町・三ツ沢公園・片倉町入口・羽沢団地前・東泉寺前・神保境 経由',
    },
    inbound: {
      file: './routes/hama83_inbound.json',
      destText: '横浜駅西口',
      viaBadge: '',
      sub: '東泉寺前・三ツ沢公園経由',
      dirTitle: '復路：上菅田東部公園 → 横浜駅西口（16停）',
      dirSub: '神保境・羽沢幼稚園入口・東泉寺前・羽沢団地前・片倉町入口 経由',
    },
  },
  {
    id: 'hama17',
    routeNo: '浜17',
    title: '浜17：東戸塚駅西口 ⇔ 星川ランプ（循環）',
    via: '品濃町・横浜ゴルフ場下・今井町［横浜新道］・藤塚町・星川ランプ経由',
    isLoop: true,
    autoSwitchDestAfterStopIndex: 8,
    outbound: {
      file: './routes/hama17.json',
      destText: '星川ランプ',
      viaBadge: '',
      sub: '横浜新道・藤塚町経由',
      dirTitle: '循環：東戸塚駅西口 → 星川ランプ → 東戸塚駅西口（14停）',
      dirSub: '品濃町・横浜ゴルフ場下・今井町［横浜新道］・藤塚町・星川ランプ・横浜新道 経由（全区間60km/h制限）',
    },
    inbound: {
      file: './routes/hama17.json',
      destText: '東戸塚駅西口',
      viaBadge: '',
      sub: '横浜新道・今井町経由',
      dirTitle: '復路幕：浜17 東戸塚駅西口',
      dirSub: '星川ランプ通過後に自動で「浜17 東戸塚駅西口」へ切り替わります',
    },
  },
];

export function getVisibleRoutes() {
  return ROUTE_CATALOG.filter((r) => !r.hidden);
}

export function getRouteById(routeId) {
  return ROUTE_CATALOG.find((r) => r.id === routeId) || ROUTE_CATALOG[0];
}

export function formatDestDisplayText(dest) {
  if (!dest) return '回送';
  if (dest.id === 'kaisou') return '回送';
  if (dest.id === 'sotetsu') return '相鉄バス';
  if (dest.viaBadge) return `${dest.routeNo} ${dest.viaBadge} ${dest.text}`;
  return `${dest.routeNo} ${dest.text}`;
}

export function getDestinationOptionsForRoute(routeEntry) {
  const r = routeEntry || ROUTE_CATALOG[0];
  return [
    {
      id: `${r.id}_outbound`,
      emissiveKey: 'outbound',
      routeNo: r.routeNo,
      viaBadge: r.outbound.viaBadge || '',
      text: r.outbound.destText,
      sub: r.outbound.sub,
      isNonService: false,
    },
    {
      id: `${r.id}_inbound`,
      emissiveKey: 'inbound',
      routeNo: r.routeNo,
      viaBadge: r.inbound.viaBadge || '',
      text: r.inbound.destText,
      sub: r.inbound.sub,
      isNonService: false,
    },
    { id: 'kaisou', emissiveKey: 'kaisou', routeNo: '回送', viaBadge: '', text: '回　送', sub: 'Out of Service', isNonService: true },
    { id: 'sotetsu', emissiveKey: 'sotetsu', routeNo: '相鉄', viaBadge: '', text: '相鉄バス', sub: 'SOTETSU BUS', isNonService: true },
  ];
}
