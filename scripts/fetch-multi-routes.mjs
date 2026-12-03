import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PROJECT_ROOT = path.resolve(__dirname, '..');
const LEGACY_CACHE_DIR = path.join(__dirname, '.cache');
const CACHE_DIR = path.join(__dirname, '.cache', 'multi');
const OUT_ROUTES_DIR = path.join(PROJECT_ROOT, 'public', 'routes');

const EARTH_RADIUS_M = 6378137;
const ORIGIN = { lat: 35.4658, lon: 139.6210 };
const BBOX = { south: 35.455, west: 139.568, north: 35.515, east: 139.628 };

const OVERPASS_ENDPOINTS = [
  'https://maps.mail.ru/osm/tools/overpass/api/interpreter',
  'https://overpass-api.de/api/interpreter',
  'https://lz4.overpass-api.de/api/interpreter',
  'https://overpass.kumi.systems/api/interpreter',
];

const GSI_ELEVATION_URL = 'https://cyberjapandata2.gsi.go.jp/general/dem/scripts/getelevation.php';

const HAMA7_OUTBOUND_FILE = path.join(PROJECT_ROOT, 'public', 'data', 'route-hama7.json');
const HAMA7_INBOUND_FILE = path.join(PROJECT_ROOT, 'public', 'data', 'route_inbound.json');

// 浜7との分岐・合流に使う共通区間インデックス（末尾の停留所・信号が一切動かない余裕位置）
const H7_OUT_KATAKURA_SPLICE = 551; // 横浜駅西口..片倉町入口(wp546) を無改変コピー
const H7_OUT_PARK_SPLICE = 445; // 横浜駅西口..三ツ沢公園自由広場(wp396) を無改変コピー（三ツ沢西町分岐手前）
const H7_IN_KATAKURA_SPLICE = 105; // 片倉町入口(wp110)..横浜駅西口(wp635) を無改変コピー
const H7_IN_PARK_SPLICE = 193; // 三ツ沢公園自由広場(wp250)..横浜駅西口(wp635) を無改変コピー

// 各停留所の参照座標（実測OSM座標 & aliases）
const STOP_ANCHORS = {
  // === 浜7共通停留所 ===
  yokohama_west: {
    id: 'yokohama_west',
    name: '横浜駅西口',
    reading: 'よこはまえきにしぐち',
    lat: 35.46669,
    lon: 139.62128,
    aliases: ['横浜駅西口'],
  },
  okanomachi: {
    id: 'okanomachi',
    name: '岡野町',
    reading: 'おかのまち',
    lat: 35.4648,
    lon: 139.6152,
    aliases: ['岡野町'],
  },
  sengenshita: {
    id: 'sengenshita',
    name: '浅間下',
    reading: 'せんげんした',
    lat: 35.4657,
    lon: 139.6111,
    aliases: ['浅間下'],
  },
  kitakaruizawa: {
    id: 'kitakaruizawa',
    name: '北軽井沢',
    reading: 'きたかるいざわ',
    lat: 35.46848,
    lon: 139.60916,
    aliases: ['北軽井沢'],
  },
  mitsuzawa_ground: {
    id: 'mitsuzawa_ground',
    name: '三ツ沢総合グランド入口',
    reading: 'みつざわそうごうぐらんどいりぐち',
    lat: 35.4718,
    lon: 139.6042,
    aliases: ['三ツ沢総合グランド入口', '三ツ沢総合グラウンド入口'],
  },
  mitsuzawa_park: {
    id: 'mitsuzawa_park',
    name: '三ツ沢公園自由広場',
    reading: 'みつざわこうえんじゆうひろば',
    lat: 35.47289,
    lon: 139.60287,
    aliases: ['三ツ沢公園自由広場'],
  },
  katakuracho: {
    id: 'katakuracho',
    name: '片倉町入口',
    reading: 'かたくらちょういりぐち',
    lat: 35.48068,
    lon: 139.60082,
    aliases: ['片倉町入口'],
  },

  // === 浜1（片倉町入口 〜 西菅田団地） ===
  minesawa_danchi: {
    id: 'minesawa_danchi',
    name: '峰沢団地前',
    reading: 'みねさわだんちまえ',
    lat: 35.48262,
    lon: 139.59843,
    aliases: ['峰沢団地前'],
  },
  sanmaicho: {
    id: 'sanmaicho',
    name: '三枚町',
    reading: 'さんまいちょう',
    lat: 35.48623,
    lon: 139.59422,
    aliases: ['三枚町'],
    exactCoord: true,
  },
  sanmaicho_in: {
    id: 'sanmaicho',
    name: '三枚町',
    reading: 'さんまいちょう',
    lat: 35.48654,
    lon: 139.59432,
    aliases: ['三枚町'],
    exactCoord: true,
  },
  hazawa_danchi: {
    id: 'hazawa_danchi',
    name: '羽沢団地前',
    reading: 'はざわだんちまえ',
    lat: 35.48944,
    lon: 139.59042,
    aliases: ['羽沢団地前'],
  },
  tosenji: {
    id: 'tosenji',
    name: '東泉寺前',
    reading: 'とうせんじまえ',
    lat: 35.49155,
    lon: 139.58864,
    aliases: ['東泉寺前'],
  },
  sugeta_chu: {
    id: 'sugeta_chu',
    name: '菅田中学校前',
    reading: 'すげたちゅうがっこうまえ',
    lat: 35.49359,
    lon: 139.58764,
    aliases: ['菅田中学校前'],
  },
  sugeta_sho: {
    id: 'sugeta_sho',
    name: '菅田の丘小学校下',
    reading: 'すげたのおかしょうがっこうした',
    lat: 35.49538,
    lon: 139.58653,
    aliases: ['菅田の丘小学校下'],
  },
  nishi_sugeta: {
    id: 'nishi_sugeta',
    name: '西菅田団地',
    reading: 'にしすげただんち',
    lat: 35.49535,
    lon: 139.57625,
    aliases: ['西菅田団地'],
    exactCoord: true,
    preferMajor: true,
  },

  // === 浜1延長：小机駅・新横浜駅系統（15〜25停） ===
  sugeta_undojo: {
    id: 'sugeta_undojo',
    name: '菅田運動場入口',
    reading: 'すげたうんどうじょういりぐち',
    lat: 35.49645,
    lon: 139.58130,
    aliases: ['菅田運動場入口'],
    exactCoord: true,
    preferMajor: true,
  },
  ogawabashi: {
    id: 'ogawabashi',
    name: '小川橋',
    reading: 'おがわばし',
    lat: 35.50059,
    lon: 139.58271,
    aliases: ['小川橋'],
  },
  dorohi: {
    id: 'dorohi',
    name: '道路碑',
    reading: 'どうろひ',
    lat: 35.50104,
    lon: 139.58458,
    aliases: ['道路碑', '道路碑前'],
    exactNameOnly: true,
  },
  sugeta_heights: {
    id: 'sugeta_heights',
    name: '菅田ハイツ入口',
    reading: 'すげたはいついりぐち',
    lat: 35.50384,
    lon: 139.58629,
    aliases: ['菅田ハイツ入口'],
  },
  shiroyama_chu: {
    id: 'shiroyama_chu',
    name: '城郷中学校',
    reading: 'しろさとちゅうがっこう',
    lat: 35.50635,
    lon: 139.58805,
    aliases: ['城郷中学校'],
    exactCoord: true,
    preferMajor: false,
  },
  sengokuji: {
    id: 'sengokuji',
    name: '泉谷寺前',
    reading: 'せんごくじまえ',
    lat: 35.50836,
    lon: 139.59174,
    aliases: ['泉谷寺前'],
    exactNameOnly: true,
  },
  kozukue_tsuji: {
    id: 'kozukue_tsuji',
    name: '小机辻',
    reading: 'こづくえつじ',
    lat: 35.50812,
    lon: 139.59674,
    aliases: ['小机辻'],
  },
  kozukue_eki: {
    id: 'kozukue_eki',
    name: '小机駅',
    reading: 'こづくええき',
    lat: 35.50809,
    lon: 139.59990,
    aliases: ['小机駅', '小机駅前'],
    exactCoord: true,
    preferMajor: true,
  },
  toriyama: {
    id: 'toriyama',
    name: '鳥山',
    reading: 'とりやま',
    lat: 35.50538,
    lon: 139.60419,
    aliases: ['鳥山', '烏山'],
    exactNameOnly: true,
  },
  mataguchibashi: {
    id: 'mataguchibashi',
    name: '又口橋',
    reading: 'またぐちばし',
    lat: 35.50234,
    lon: 139.60800,
    aliases: ['又口橋'],
  },
  shinyokohama_eki: {
    id: 'shinyokohama_eki',
    name: '新横浜駅',
    reading: 'しんよこはまえき',
    lat: 35.50779,
    lon: 139.61673,
    aliases: ['新横浜駅'],
    exactCoord: true,
    preferMajor: false,
  },

  // === 浜10（三ツ沢西町 〜 国大循環） ===
  mitsuzawa_nishimachi: {
    id: 'mitsuzawa_nishimachi',
    name: '三ツ沢西町',
    reading: 'みつざわにしまち',
    lat: 35.47575,
    lon: 139.60209,
    aliases: ['三ツ沢西町'],
  },
  okazawa_shita: {
    id: 'okazawa_shita',
    name: '岡沢下',
    reading: 'おかざわした',
    lat: 35.47362,
    lon: 139.59868,
    aliases: ['岡沢下'],
  },
  okazawacho: {
    id: 'okazawacho',
    name: '岡沢町',
    reading: 'おかざわちょう',
    lat: 35.47173,
    lon: 139.59677,
    aliases: ['岡沢町'],
  },
  ynu_seimon: {
    id: 'ynu_seimon',
    name: '横浜国立大学正門前',
    reading: 'よこはまこくりつだいがくせいもんまえ',
    lat: 35.47196,
    lon: 139.59576,
    aliases: ['横浜国立大学正門前'],
    preferMajor: false,
  },
  kokudai_chuo: {
    id: 'kokudai_chuo',
    name: '国大中央',
    reading: 'こくだいちゅうおう',
    lat: 35.47411,
    lon: 139.59279,
    aliases: ['国大中央'],
    preferMajor: false,
  },
  kokudai_kita: {
    id: 'kokudai_kita',
    name: '国大北',
    reading: 'こくだいきた',
    lat: 35.47472,
    lon: 139.59031,
    aliases: ['国大北'],
    preferMajor: false,
  },
  kokudai_nishi: {
    id: 'kokudai_nishi',
    name: '国大西',
    reading: 'こくだいにし',
    lat: 35.47378,
    lon: 139.58635,
    aliases: ['国大西'],
    preferMajor: false,
  },
  daigaku_kaikan: {
    id: 'daigaku_kaikan',
    name: '大学会館前',
    reading: 'だいがくかいかんまえ',
    lat: 35.47222,
    lon: 139.59298,
    aliases: ['大学会館前'],
    preferMajor: false,
  },
  kokudai_nanmon: {
    id: 'kokudai_nanmon',
    name: '国大南門',
    reading: 'こくだいなんもん',
    lat: 35.47145,
    lon: 139.58940,
    aliases: ['国大南門'],
    preferMajor: false,
  },
  tokiwadai_jutaku: {
    id: 'tokiwadai_jutaku',
    name: '常盤台住宅',
    reading: 'ときわだいじゅうたく',
    lat: 35.47056,
    lon: 139.59081,
    aliases: ['常盤台住宅'],
    preferMajor: false,
  },
  yokohama_shindo: {
    id: 'yokohama_shindo',
    name: '横浜新道',
    reading: 'よこはましんどう',
    lat: 35.47048,
    lon: 139.59336,
    aliases: ['横浜新道'],
    preferMajor: false,
  },

  // === 浜11（峰沢町 〜 上星川駅 / 中央病院） ===
  minesawacho: {
    id: 'minesawacho',
    name: '峰沢町',
    reading: 'みねさわちょう',
    lat: 35.47723,
    lon: 139.60014,
    aliases: ['峰沢町'],
  },
  mitsuzawa_ike: {
    id: 'mitsuzawa_ike',
    name: '三ツ沢池',
    reading: 'みつざわいけ',
    lat: 35.47936,
    lon: 139.59406,
    aliases: ['三ツ沢池'],
  },
  hijirigaoka: {
    id: 'hijirigaoka',
    name: 'ひじりが丘',
    reading: 'ひじりがおか',
    lat: 35.47697,
    lon: 139.58908,
    aliases: ['ひじりが丘'],
  },
  nishi_kamadai: {
    id: 'nishi_kamadai',
    name: '西釜台',
    reading: 'にしかまだい',
    lat: 35.47593,
    lon: 139.58550,
    aliases: ['西釜台'],
    preferMajor: false,
  },
  kamadai_1: {
    id: 'kamadai_1',
    name: '釜台住宅第1',
    reading: 'かまだいじゅうたくだい1',
    lat: 35.47405,
    lon: 139.58497,
    aliases: ['釜台住宅第一', '釜台住宅第1'],
    preferMajor: false,
  },
  kamadai_2: {
    id: 'kamadai_2',
    name: '釜台住宅第2',
    reading: 'かまだいじゅうたくだい2',
    lat: 35.47230,
    lon: 139.58495,
    aliases: ['釜台住宅第2', '釜台住宅第二'],
    preferMajor: false,
  },
  kamadai_2_pre: {
    id: 'kamadai_2',
    name: '釜台住宅第2',
    reading: 'かまだいじゅうたくだい2',
    lat: 35.47198,
    lon: 139.58495,
    aliases: ['釜台住宅第2', '釜台住宅第二'],
    exactCoord: true,
  },
  kamadai_2_post: {
    id: 'kamadai_2',
    name: '釜台住宅第2',
    reading: 'かまだいじゅうたくだい2',
    lat: 35.47262,
    lon: 139.58495,
    aliases: ['釜台住宅第2', '釜台住宅第二'],
    exactCoord: true,
  },
  hodogaya_hospital: {
    id: 'hodogaya_hospital',
    name: '横浜保土ケ谷中央病院',
    reading: 'よこはまほどがやちゅうおうびょういん',
    lat: 35.47243,
    lon: 139.58386,
    aliases: ['横浜保土ケ谷中央病院', '保土ケ谷中央病院'],
    preferMajor: false,
    exactCoord: true,
  },
  kamadai_3: {
    id: 'kamadai_3',
    name: '釜台住宅第3',
    reading: 'かまだいじゅうたくだい3',
    lat: 35.47053,
    lon: 139.58468,
    aliases: ['釜台住宅第3', '釜台住宅第三'],
    preferMajor: false,
  },
  tokiwaen_iriguchi: {
    id: 'tokiwaen_iriguchi',
    name: '常盤園入口',
    reading: 'ときわえんいりぐち',
    lat: 35.46589,
    lon: 139.58559,
    aliases: ['常盤園入口'],
    preferMajor: false,
  },
  hodogaya_chu: {
    id: 'hodogaya_chu',
    name: '保土ケ谷中学校前',
    reading: 'ほどがやちゅうがっこうまえ',
    lat: 35.46621,
    lon: 139.58286,
    aliases: ['保土ヶ谷中学校前', '保土ケ谷中学校前'],
    preferMajor: false,
  },
  kamihoshikawa_eki: {
    id: 'kamihoshikawa_eki',
    name: '上星川駅',
    reading: 'かみほしかわえき',
    lat: 35.46765,
    lon: 139.58035,
    aliases: ['上星川駅'],
    preferMajor: false,
  },

  // === 浜13（三枚町 〜 羽沢 〜 上星川駅） ===
  hazawa: {
    id: 'hazawa',
    name: '羽沢',
    reading: 'はざわ',
    lat: 35.48643,
    lon: 139.58853,
    aliases: ['羽沢'],
    exactNameOnly: true,
  },
  shorenji: {
    id: 'shorenji',
    name: '青蓮寺前',
    reading: 'しょうれんじまえ',
    lat: 35.48661,
    lon: 139.58544,
    aliases: ['青蓮寺前'],
  },
  sakashita: {
    id: 'sakashita',
    name: '坂下',
    reading: 'さかした',
    lat: 35.48356,
    lon: 139.58133,
    aliases: ['坂下'],
    exactNameOnly: true,
  },
  shichirizeki: {
    id: 'shichirizeki',
    name: '七里堰',
    reading: 'しちりぜき',
    lat: 35.48132,
    lon: 139.57711,
    aliases: ['七里堰'],
  },
  ikenoyato: {
    id: 'ikenoyato',
    name: '池の谷戸',
    reading: 'いけのやと',
    lat: 35.47756,
    lon: 139.57659,
    aliases: ['池の谷戸'],
  },
  kawashima_jutaku: {
    id: 'kawashima_jutaku',
    name: '川島住宅',
    reading: 'かわしまじゅうたく',
    lat: 35.47549,
    lon: 139.57616,
    aliases: ['川島住宅'],
  },
  sugiyama_jinja: {
    id: 'sugiyama_jinja',
    name: '杉山神社前',
    reading: 'すぎやまじんじゃまえ',
    lat: 35.47081,
    lon: 139.57671,
    aliases: ['杉山神社前'],
  },

  // === 浜83（東泉寺前 〜 羽沢相原 〜 上菅田東部公園） ===
  hazawa_aihara: {
    id: 'hazawa_aihara',
    name: '羽沢相原',
    reading: 'はざわあいはら',
    lat: 35.49124,
    lon: 139.58560,
    aliases: ['羽沢相原'],
  },
  shakado: {
    id: 'shakado',
    name: '釈迦堂前',
    reading: 'しゃかどうまえ',
    lat: 35.49043,
    lon: 139.58189,
    aliases: ['釈迦堂前'],
  },
  hazawa_yochien: {
    id: 'hazawa_yochien',
    name: '羽沢幼稚園入口',
    reading: 'はざわようちえんいりぐち',
    lat: 35.49028,
    lon: 139.57912,
    aliases: ['羽沢幼稚園入口'],
  },
  jinbozakai: {
    id: 'jinbozakai',
    name: '神保境',
    reading: 'じんぼざかい',
    lat: 35.48868,
    lon: 139.57460,
    aliases: ['神保境'],
    preferMajor: false,
  },
  kamisugeta_tobu_park: {
    id: 'kamisugeta_tobu_park',
    name: '上菅田東部公園',
    reading: 'かみすげたとぶこうえん',
    lat: 35.48688,
    lon: 139.57510,
    aliases: ['上菅田東部公園'],
    preferMajor: false,
  },
};

const ROUTE_SPECS = [
  {
    id: 'hama1',
    routeNo: '浜1',
    outboundName: '相鉄バス 浜1系統 往路（横浜駅西口 → 西菅田団地）',
    inboundName: '相鉄バス 浜1系統 復路（西菅田団地 → 横浜駅西口）',
    outFile: 'hama1_outbound.json',
    inFile: 'hama1_inbound.json',
  },
  {
    id: 'hama10',
    routeNo: '浜10',
    outboundName: '相鉄バス 浜10系統 国大循環（横浜駅西口 ⇔ 横浜国大）',
    inboundName: '相鉄バス 浜10系統 復路（国大西 → 横浜駅西口）',
    outFile: 'hama10_outbound.json',
    inFile: 'hama10_inbound.json',
  },
  {
    id: 'hama11',
    routeNo: '浜11',
    outboundName: '相鉄バス 浜11系統 往路（横浜駅西口 → 上星川駅）',
    inboundName: '相鉄バス 浜11系統 復路（上星川駅 → 横浜保土ケ谷中央病院 → 横浜駅西口）',
    outFile: 'hama11_outbound.json',
    inFile: 'hama11_inbound.json',
  },
  {
    id: 'hama13',
    routeNo: '浜13',
    outboundName: '相鉄バス 浜13系統 往路（横浜駅西口 → 羽沢 → 上星川駅）',
    inboundName: '相鉄バス 浜13系統 復路（上星川駅 → 羽沢 → 横浜駅西口）',
    outFile: 'hama13_outbound.json',
    inFile: 'hama13_inbound.json',
  },
  {
    id: 'hama83',
    routeNo: '浜83',
    outboundName: '相鉄バス 浜83系統 往路（横浜駅西口 → 上菅田東部公園）',
    inboundName: '相鉄バス 浜83系統 復路（上菅田東部公園 → 横浜駅西口）',
    outFile: 'hama83_outbound.json',
    inFile: 'hama83_inbound.json',
  },
  {
    id: 'hama11_kamadai3',
    routeNo: '浜11',
    outboundName: '相鉄バス 浜11系統 区間便 往路（横浜駅西口 → 釜台住宅第3）',
    inboundName: '相鉄バス 浜11系統 区間便 復路（釜台住宅第3 → 横浜保土ケ谷中央病院 → 横浜駅西口）',
    outFile: 'hama11_kamadai3_outbound.json',
    inFile: 'hama11_kamadai3_inbound.json',
  },
  {
    id: 'hama1_kozukue',
    routeNo: '浜1',
    outboundName: '相鉄バス 浜1系統 往路（横浜駅西口 → 西菅田団地 → 小机駅）',
    inboundName: '相鉄バス 浜1系統 復路（小机駅 → 西菅田団地 → 横浜駅西口）',
    outFile: 'hama1_kozukue_outbound.json',
    inFile: 'hama1_kozukue_inbound.json',
  },
  {
    id: 'hama1_shinyokohama',
    routeNo: '浜1',
    outboundName: '相鉄バス 浜1系統 往路（横浜駅西口 → 小机駅 → 新横浜駅）',
    inboundName: '相鉄バス 浜1系統 復路（新横浜駅 → 小机駅 → 横浜駅西口）',
    outFile: 'hama1_shinyokohama_outbound.json',
    inFile: 'hama1_shinyokohama_inbound.json',
  },
];

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function latLonToXZ(lat, lon) {
  const rad = Math.PI / 180;
  const x = (lon - ORIGIN.lon) * rad * EARTH_RADIUS_M * Math.cos(ORIGIN.lat * rad);
  const z = -(lat - ORIGIN.lat) * rad * EARTH_RADIUS_M;
  return [x, z];
}

function xzToLatLon(x, z) {
  const rad = Math.PI / 180;
  const lat = ORIGIN.lat - z / (rad * EARTH_RADIUS_M);
  const lon = ORIGIN.lon + x / (rad * EARTH_RADIUS_M * Math.cos(ORIGIN.lat * rad));
  return [lat, lon];
}

function haversineMeters(lat1, lon1, lat2, lon2) {
  const [x1, z1] = latLonToXZ(lat1, lon1);
  const [x2, z2] = latLonToXZ(lat2, lon2);
  return Math.hypot(x2 - x1, z2 - z1);
}

async function readJsonCache(filePath) {
  try {
    const raw = await fs.readFile(filePath, 'utf-8');
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

async function writeJsonCache(filePath, data) {
  await fs.mkdir(path.dirname(filePath), { recursive: true });
  await fs.writeFile(filePath, JSON.stringify(data), 'utf-8');
}

async function queryOverpass(query, cacheFile, label, options = {}) {
  const cached = await readJsonCache(cacheFile);
  if (cached?.elements?.length > 0) {
    console.log(`[Overpass:${label}] Loaded ${cached.elements.length} elements from cache.`);
    return cached;
  }

  const rounds = options.rounds ?? 2;
  const timeoutMs = options.timeoutMs ?? 24000;
  let lastErr = null;

  for (let round = 0; round < rounds; round++) {
    if (round > 0) await sleep(1500);
    for (const endpoint of OVERPASS_ENDPOINTS) {
      try {
        console.log(`[Overpass:${label}] Fetching from ${endpoint}...`);
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), timeoutMs);
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8',
            Accept: 'application/json',
            'User-Agent': 'sotetsu-bus-sim/1.0 (https://localhost)',
          },
          body: `data=${encodeURIComponent(query)}`,
          signal: controller.signal,
        });
        clearTimeout(timer);

        if (!res.ok) throw new Error(`HTTP ${res.status} ${res.statusText}`);
        const json = await res.json();
        if (!Array.isArray(json?.elements)) throw new Error('Invalid Overpass response');
        await writeJsonCache(cacheFile, json);
        console.log(`[Overpass:${label}] Fetched ${json.elements.length} elements.`);
        return json;
      } catch (err) {
        lastErr = err;
        console.warn(`[Overpass:${label}] Endpoint failed (${endpoint}): ${err.message}`);
        await sleep(500);
      }
    }
  }
  throw new Error(`[Overpass:${label}] All endpoints failed: ${lastErr?.message}`);
}

function parseRoadAttributes(tags = {}) {
  const hw = tags.highway || 'unclassified';
  let lanes = parseInt(tags.lanes, 10);
  if (!Number.isFinite(lanes) || lanes <= 0) {
    lanes = hw === 'trunk' || hw === 'primary' ? 4 : 2;
  }

  let width = parseFloat(String(tags.width || '').replace(/[^\d.]/g, ''));
  if (!Number.isFinite(width) || width < 4) {
    if (lanes >= 4) width = 14.0;
    else if (lanes === 3) width = 11.5;
    else if (hw === 'trunk' || hw === 'primary') width = 10.5;
    else if (hw === 'secondary') width = 9.2;
    else if (hw === 'tertiary') width = 8.4;
    else width = 7.6;
  }
  width = Math.max(7.4, Math.min(18.0, width));

  const name = tags.name || tags.ref || (hw === 'primary' ? '主要地方道' : '市道');
  const isMajor = hw === 'trunk' || hw === 'primary' || hw === 'secondary' || hw === 'tertiary';
  const isBridge = Boolean(tags.bridge && tags.bridge !== 'no');
  const parsedLayer = parseInt(tags.layer, 10);
  const layer = Number.isFinite(parsedLayer) ? parsedLayer : 0;
  const weightPenalty =
    hw === 'trunk' || hw === 'primary'
      ? 1.0
      : hw === 'secondary'
        ? 1.08
        : hw === 'tertiary'
          ? 1.16
          : hw.endsWith('_link')
            ? 1.35
            : hw === 'unclassified'
              ? 1.9
              : hw === 'residential'
                ? 2.8
                : 8.0;

  return { highway: hw, lanes, width, name, isMajor, isBridge, layer, weightPenalty, oneway: tags.oneway === 'yes' };
}

function buildRoadGraph(elements) {
  const nodes = new Map();
  const ways = [];
  const busStops = [];
  const trafficSignals = [];
  const routeRelations = [];

  for (const el of elements) {
    if (el.type === 'node') {
      const [x, z] = latLonToXZ(el.lat, el.lon);
      nodes.set(el.id, { id: el.id, lat: el.lat, lon: el.lon, x, z, tags: el.tags || {} });
      if (el.tags?.highway === 'bus_stop' || el.tags?.public_transport === 'platform') {
        busStops.push({ id: el.id, lat: el.lat, lon: el.lon, x, z, name: el.tags.name || '' });
      }
      if (el.tags?.highway === 'traffic_signals') {
        trafficSignals.push({ id: el.id, lat: el.lat, lon: el.lon, x, z });
      }
    } else if (el.type === 'way' && Array.isArray(el.nodes) && el.nodes.length >= 2) {
      ways.push(el);
    } else if (el.type === 'relation' && el.tags?.route === 'bus') {
      routeRelations.push(el);
    }
  }

  const adj = new Map();
  const majorNodeIds = new Set();

  for (const way of ways) {
    const attr = parseRoadAttributes(way.tags);
    const wNodes = way.nodes;
    for (const nid of wNodes) {
      if (nodes.has(nid) && attr.isMajor) majorNodeIds.add(nid);
    }
    for (let i = 0; i < wNodes.length - 1; i++) {
      const aId = wNodes[i];
      const bId = wNodes[i + 1];
      const a = nodes.get(aId);
      const b = nodes.get(bId);
      if (!a || !b) continue;
      const dist = Math.hypot(b.x - a.x, b.z - a.z);
      if (dist < 0.05) continue;

      if (!adj.has(aId)) adj.set(aId, []);
      if (!adj.has(bId)) adj.set(bId, []);

      const fwdCost = dist * attr.weightPenalty;
      const revCost = dist * attr.weightPenalty * (attr.oneway ? 4.5 : 1.0);
      adj.get(aId).push({ to: bId, dist, cost: fwdCost, attr, wayId: way.id, isReverseOneway: false });
      adj.get(bId).push({ to: aId, dist, cost: revCost, attr, wayId: way.id, isReverseOneway: attr.oneway });
    }
  }

  return { nodes, ways, adj, majorNodeIds, busStops, trafficSignals, routeRelations };
}

function resolveStopsList(graph, stopKeys) {
  return stopKeys.map((key) => {
    const anchor = STOP_ANCHORS[key];
    if (!anchor) throw new Error(`Unknown stop anchor key: ${key}`);
    if (anchor.exactCoord) {
      return {
        ...anchor,
        osmStopId: null,
        osmName: anchor.name,
        matchedOsm: true,
      };
    }
    let bestStop = null;
    let bestScore = Infinity;
    for (const st of graph.busStops) {
      const dist = haversineMeters(anchor.lat, anchor.lon, st.lat, st.lon);
      if (dist > 400) continue;
      const exactAlias = anchor.aliases.some((a) =>
        anchor.exactNameOnly ? st.name === a : st.name && st.name.includes(a)
      );
      if (anchor.exactNameOnly && !exactAlias) continue;
      if (!exactAlias && dist > 120) continue;
      const score = exactAlias ? dist * 0.2 : dist + 250;
      if (score < bestScore) {
        bestScore = score;
        bestStop = st;
      }
    }
    return {
      ...anchor,
      lat: bestStop ? bestStop.lat : anchor.lat,
      lon: bestStop ? bestStop.lon : anchor.lon,
      osmStopId: bestStop ? bestStop.id : null,
      osmName: bestStop ? bestStop.name : anchor.name,
      matchedOsm: Boolean(bestStop),
    };
  });
}

function findNearestGraphNode(graph, lat, lon, preferMajor = true, avoidNodeSet = null) {
  const [tx, tz] = latLonToXZ(lat, lon);
  let bestMajor = null;
  let bestMajorD = Infinity;
  let bestAny = null;
  let bestAnyD = Infinity;

  for (const [nid] of graph.adj) {
    if (avoidNodeSet && avoidNodeSet.has(nid)) continue;
    const n = graph.nodes.get(nid);
    if (!n) continue;
    const d = Math.hypot(n.x - tx, n.z - tz);
    if (d < bestAnyD) {
      bestAnyD = d;
      bestAny = nid;
    }
    if (preferMajor && graph.majorNodeIds.has(nid) && d < bestMajorD) {
      bestMajorD = d;
      bestMajor = nid;
    }
  }
  if (preferMajor && bestMajor !== null && bestMajorD < 160) return bestMajor;
  return bestAny;
}

function dijkstra(graph, startId, goalId, options = {}) {
  const allowService = Boolean(options.allowService);
  const dist = new Map([[startId, 0]]);
  const prev = new Map();
  const heap = [[0, startId]];

  const push = (item) => {
    heap.push(item);
    let idx = heap.length - 1;
    while (idx > 0) {
      const parent = (idx - 1) >> 1;
      if (heap[parent][0] <= heap[idx][0]) break;
      [heap[parent], heap[idx]] = [heap[idx], heap[parent]];
      idx = parent;
    }
  };
  const pop = () => {
    const top = heap[0];
    const last = heap.pop();
    if (heap.length > 0) {
      heap[0] = last;
      let idx = 0;
      while (true) {
        let smallest = idx;
        const l = idx * 2 + 1;
        const r = idx * 2 + 2;
        if (l < heap.length && heap[l][0] < heap[smallest][0]) smallest = l;
        if (r < heap.length && heap[r][0] < heap[smallest][0]) smallest = r;
        if (smallest === idx) break;
        [heap[idx], heap[smallest]] = [heap[smallest], heap[idx]];
        idx = smallest;
      }
    }
    return top;
  };

  while (heap.length > 0) {
    const [d, u] = pop();
    if (u === goalId) break;
    if (d > (dist.get(u) ?? Infinity)) continue;
    for (const edge of graph.adj.get(u) || []) {
      const stepCost =
        allowService && edge.attr.highway === 'service'
          ? edge.dist * 1.15 * (edge.isReverseOneway ? 4.5 : 1.0)
          : edge.cost;
      const nd = d + stepCost;
      if (nd < (dist.get(edge.to) ?? Infinity)) {
        dist.set(edge.to, nd);
        prev.set(edge.to, { nodeId: u, edge });
        push([nd, edge.to]);
      }
    }
  }

  if (!prev.has(goalId) && startId !== goalId) return null;
  const pathNodes = [];
  let cur = goalId;
  while (cur !== undefined) {
    const p = prev.get(cur);
    pathNodes.push({ nodeId: cur, edge: p ? p.edge : null });
    if (cur === startId) break;
    cur = p?.nodeId;
  }
  pathNodes.reverse();
  return pathNodes;
}

function computeSegmentTangents(pts) {
  const n = pts.length;
  const out = new Array(n);
  for (let i = 0; i < n; i++) {
    const a = pts[Math.max(0, i - 1)];
    const b = pts[Math.min(n - 1, i + 1)];
    const dx = b.x - a.x;
    const dz = b.z - a.z;
    const len = Math.hypot(dx, dz) || 1;
    out[i] = { tx: dx / len, tz: dz / len };
  }
  return out;
}

function trimPolylineEnd(pts, trimMeters, keepMin = 4) {
  let end = pts.length;
  let cut = 0;
  while (end > keepMin && cut < trimMeters) {
    cut += Math.hypot(pts[end - 1].x - pts[end - 2].x, pts[end - 1].z - pts[end - 2].z);
    end--;
  }
  return pts.slice(0, Math.max(keepMin, end));
}

function trimPolylineStart(pts, trimMeters, keepMin = 4) {
  let start = 0;
  let cut = 0;
  while (pts.length - start > keepMin && cut < trimMeters) {
    cut += Math.hypot(pts[start + 1].x - pts[start].x, pts[start + 1].z - pts[start].z);
    start++;
  }
  return pts.slice(start);
}

/**
 * 2点間（進入方向 tIn → 退出方向 tOut）を最小曲率半径 R >= radius で結ぶ転回ロータリー点列を生成する
 * 戻り値: { pts, apexLocalIdx }
 */
function buildTurnaroundArc(inPt, tIn, outPt, tOut, options = {}) {
  const radius = options.radius ?? 14.0;
  const spacing = options.spacing ?? 6.0;
  const width = options.width ?? 8.5;

  const baseLen = Math.hypot(tIn.tx, tIn.tz) || 1;
  const F = { x: tIn.tx / baseLen, z: tIn.tz / baseLen };
  const R = { x: -F.z, z: F.x }; // Three.js (+X=左, +Z=前) での右法線

  const dx = outPt.x - inPt.x;
  const dz = outPt.z - inPt.z;
  const gapLat = dx * R.x + dz * R.z;
  const gapFwd = dx * F.x + dz * F.z;
  const side = Math.abs(gapLat) >= 2.0 ? Math.sign(gapLat) : 1; // 既定は右側へ膨らみ左折Uターン

  // 半円弧中心: 中点の横側・奥側へ配置し、直径 >= 2 * radius を確保
  const latHalf = Math.max(radius, Math.abs(gapLat) * 0.5);
  const centerLat = (dx * R.x + dz * R.z) * 0.5;
  const centerFwd = Math.max(18.0, gapFwd * 0.5 + radius * 1.15);

  const cx = inPt.x + R.x * centerLat + F.x * centerFwd;
  const cz = inPt.z + R.z * centerLat + F.z * centerFwd;

  const arcPts = [];
  const arcSteps = 10;
  // θ = 0 (横入口側) -> π/2 (最奥頂点) -> π (横出口側)
  // 進行方向側(inPt)が -side * R 側なら theta=0 を -side*R にして F 方向へ進ませる
  for (let k = 0; k <= arcSteps; k++) {
    const th = (k / arcSteps) * Math.PI;
    const uLat = -side * Math.cos(th) * latHalf;
    const uFwd = Math.sin(th) * latHalf;
    const px = cx + R.x * uLat + F.x * uFwd;
    const pz = cz + R.z * uLat + F.z * uFwd;
    const [lat, lon] = xzToLatLon(px, pz);
    arcPts.push({
      x: px,
      z: pz,
      lat,
      lon,
      width,
      lanes: 2,
      roadName: inPt.roadName || '転回場ロータリー',
      highway: 'service',
      isBridge: false,
      layer: 0,
    });
  }

  // 入口(inPt) → arcPts[0] の導入緩和点、arcPts[last] → 出口(outPt) の退出緩和点
  const extraOut = Math.max(0, latHalf - Math.abs(gapLat) * 0.5);
  const ctrl = [];
  const pPre = {
    x: inPt.x + F.x * (centerFwd * 0.5) - R.x * side * extraOut * 0.45,
    z: inPt.z + F.z * (centerFwd * 0.5) - R.z * side * extraOut * 0.45,
  };
  const [preLat, preLon] = xzToLatLon(pPre.x, pPre.z);
  const tOutLen = Math.hypot(tOut.tx, tOut.tz) || 1;
  const Fo = { x: tOut.tx / tOutLen, z: tOut.tz / tOutLen };
  const pPost = {
    x: outPt.x - Fo.x * (centerFwd * 0.5) + R.x * side * extraOut * 0.45,
    z: outPt.z - Fo.z * (centerFwd * 0.5) + R.z * side * extraOut * 0.45,
  };
  const [postLat, postLon] = xzToLatLon(pPost.x, pPost.z);

  ctrl.push({ ...inPt, width });
  ctrl.push({ ...inPt, x: pPre.x, z: pPre.z, lat: preLat, lon: preLon, width });
  ctrl.push(...arcPts);
  ctrl.push({ ...outPt, x: pPost.x, z: pPost.z, lat: postLat, lon: postLon, width });
  ctrl.push({ ...outPt, width });

  const smoothed = smoothArcWithoutPruning(ctrl, spacing);
  // 最奥頂点（arcPts 中央点に最も近い点）を停留所アンカー候補として特定
  const topRef = arcPts[Math.floor(arcPts.length / 2)];
  let apexLocalIdx = Math.floor(smoothed.length / 2);
  let bestD = Infinity;
  for (let i = 2; i < smoothed.length - 2; i++) {
    const d = Math.hypot(smoothed[i].x - topRef.x, smoothed[i].z - topRef.z);
    if (d < bestD) {
      bestD = d;
      apexLocalIdx = i;
    }
  }
  return { pts: smoothed, apexLocalIdx };
}

/**
 * 転回ロータリー用：Uターン短絡（sanitizePolylineGeometry）を行わず Catmull-Rom + 等間隔化 + 軽い位置平滑化のみ実施
 */
function smoothArcWithoutPruning(ctrl, spacing = 6.0) {
  if (ctrl.length < 3) return ctrl.map((p) => ({ ...p }));
  const splinePts = [];
  const padded = [ctrl[0], ...ctrl, ctrl[ctrl.length - 1]];
  for (let i = 1; i < padded.length - 2; i++) {
    const p0 = padded[i - 1];
    const p1 = padded[i];
    const p2 = padded[i + 1];
    const p3 = padded[i + 2];

    const segLen = Math.hypot(p2.x - p1.x, p2.z - p1.z);
    const subSteps = Math.max(2, Math.ceil(segLen / 3.0));
    const d01 = Math.pow(Math.max(0.1, Math.hypot(p1.x - p0.x, p1.z - p0.z)), 0.5);
    const d12 = Math.pow(Math.max(0.1, segLen), 0.5);
    const d23 = Math.pow(Math.max(0.1, Math.hypot(p3.x - p2.x, p3.z - p2.z)), 0.5);
    const t0 = 0;
    const t1 = t0 + d01;
    const t2 = t1 + d12;
    const t3 = t2 + d23;

    for (let s = 0; s < subSteps; s++) {
      const u = s / subSteps;
      const t = t1 + u * (t2 - t1);
      splinePts.push({
        x: catmullRomValue(p0.x, p1.x, p2.x, p3.x, t, t0, t1, t2, t3),
        z: catmullRomValue(p0.z, p1.z, p2.z, p3.z, t, t0, t1, t2, t3),
        lat: catmullRomValue(p0.lat, p1.lat, p2.lat, p3.lat, t, t0, t1, t2, t3),
        lon: catmullRomValue(p0.lon, p1.lon, p2.lon, p3.lon, t, t0, t1, t2, t3),
        width: u < 0.5 ? p1.width : p2.width,
        lanes: u < 0.5 ? p1.lanes : p2.lanes,
        roadName: u < 0.5 ? p1.roadName : p2.roadName,
        highway: u < 0.5 ? p1.highway : p2.highway,
        isBridge: u < 0.5 ? Boolean(p1.isBridge) : Boolean(p2.isBridge),
        layer: u < 0.5 ? (p1.layer || 0) : (p2.layer || 0),
      });
    }
  }
  splinePts.push(ctrl[ctrl.length - 1]);

  let out = resampleUniform(splinePts, spacing);
  for (let pass = 0; pass < 2; pass++) {
    const src = out.map((p) => ({ x: p.x, z: p.z, lat: p.lat, lon: p.lon }));
    for (let i = 1; i < out.length - 1; i++) {
      out[i].x = src[i - 1].x * 0.22 + src[i].x * 0.56 + src[i + 1].x * 0.22;
      out[i].z = src[i - 1].z * 0.22 + src[i].z * 0.56 + src[i + 1].z * 0.22;
      out[i].lat = src[i - 1].lat * 0.22 + src[i].lat * 0.56 + src[i + 1].lat * 0.22;
      out[i].lon = src[i - 1].lon * 0.22 + src[i].lon * 0.56 + src[i + 1].lon * 0.22;
    }
  }
  return resampleUniform(out, spacing);
}

function pointAttrFromH7(rawPt) {
  const [lat, lon] = xzToLatLon(rawPt.x, rawPt.z);
  return {
    x: rawPt.x,
    z: rawPt.z,
    y: rawPt.y,
    lat,
    lon,
    width: Math.max(8.5, Number(rawPt.width) || 10.0),
    lanes: rawPt.lanes || 2,
    roadName: rawPt.roadName || '新横浜通り',
    highway: rawPt.highway || 'secondary',
    isBridge: Boolean(rawPt.isBridge),
    layer: rawPt.layer || 0,
  };
}

function buildH7Slice(h7Json, startWp, endWpInclusive) {
  const pts = h7Json.waypoints.slice(startWp, endWpInclusive + 1).map(pointAttrFromH7);
  const stops = (h7Json.stops || [])
    .filter((st) => st.waypointIndex >= startWp && st.waypointIndex <= endWpInclusive)
    .map((st) => ({
      ...st,
      localWpIdx: st.waypointIndex - startWp,
      isFrozenH7: true,
    }));
  const intersections = (h7Json.intersections || [])
    .filter((it) => it.waypointIndex >= startWp && it.waypointIndex <= endWpInclusive)
    .map((it) => ({
      ...it,
      localWpIdx: it.waypointIndex - startWp,
      isFrozenH7: true,
    }));
  return { pts, stops, intersections };
}

/**
 * 指定された停留所キー列（＋任意の前方/後方スプライス端）を Dijkstra で結び、6m 等間隔＆標高付与して返す
 */
async function buildCustomLeg(graph, stopKeys, options = {}) {
  const {
    startAnchor = null, // { x, z, lat, lon, tx, tz, width, ... }
    endAnchor = null,
    useEndTangentGuide = false,
    allowService = false,
    baseElevation = 1.7,
    trimStartM = 0,
    trimEndM = 0,
  } = options;

  const resolvedStops = resolveStopsList(graph, stopKeys);
  const avoidSet = new Set();
  const routeNodeSeq = [];

  if (startAnchor) {
    const startSearchLatLon =
      startAnchor.tx !== undefined
        ? xzToLatLon(startAnchor.x + startAnchor.tx * 12.0, startAnchor.z + startAnchor.tz * 12.0)
        : [startAnchor.lat, startAnchor.lon];
    const sid = findNearestGraphNode(graph, startSearchLatLon[0], startSearchLatLon[1], true);
    if (sid !== null) routeNodeSeq.push(sid);
  }

  for (const st of resolvedStops) {
    const nid = findNearestGraphNode(graph, st.lat, st.lon, st.preferMajor !== false);
    if (nid !== null) {
      if (routeNodeSeq.length === 0 || routeNodeSeq[routeNodeSeq.length - 1] !== nid) {
        routeNodeSeq.push(nid);
      }
    }
  }

  if (endAnchor) {
    const endSearchLatLon =
      endAnchor.tx !== undefined
        ? xzToLatLon(endAnchor.x - endAnchor.tx * 12.0, endAnchor.z - endAnchor.tz * 12.0)
        : [endAnchor.lat, endAnchor.lon];
    const eid = findNearestGraphNode(graph, endSearchLatLon[0], endSearchLatLon[1], true, avoidSet);
    if (eid !== null && (routeNodeSeq.length === 0 || routeNodeSeq[routeNodeSeq.length - 1] !== eid)) {
      routeNodeSeq.push(eid);
    }
  }

  const rawPts = [];
  const usedWayIds = new Set();
  const routeNodeIds = new Set();

  if (startAnchor) {
    rawPts.push({ ...startAnchor });
  }

  for (let i = 0; i < routeNodeSeq.length - 1; i++) {
    const a = routeNodeSeq[i];
    const b = routeNodeSeq[i + 1];
    if (a === b) continue;
    const seg = dijkstra(graph, a, b, { allowService });
    if (!seg || seg.length === 0) {
      throw new Error(`Dijkstra failed between node ${a} and ${b} (stops=${stopKeys.join('->')})`);
    }
    const skipFirst = startAnchor || i > 0 ? 1 : 0;
    for (let k = skipFirst; k < seg.length; k++) {
      const item = seg[k];
      const n = graph.nodes.get(item.nodeId);
      if (!n) continue;
      routeNodeIds.add(item.nodeId);
      if (item.edge?.wayId) usedWayIds.add(item.edge.wayId);
      const attr = item.edge?.attr || {
        width: 9.2,
        lanes: 2,
        name: '市道',
        highway: 'secondary',
        isBridge: false,
        layer: 0,
      };
      rawPts.push({
        x: n.x,
        z: n.z,
        lat: n.lat,
        lon: n.lon,
        width: Math.max(8.5, attr.width),
        lanes: attr.lanes,
        roadName: attr.name,
        highway: attr.highway,
        isBridge: Boolean(attr.isBridge),
        layer: attr.layer || 0,
      });
    }
  }

  if (endAnchor) {
    rawPts.push({ ...endAnchor });
    if (useEndTangentGuide && endAnchor.tx !== undefined) {
      for (const distAhead of [12.0, 24.0]) {
        const gx = endAnchor.x + endAnchor.tx * distAhead;
        const gz = endAnchor.z + endAnchor.tz * distAhead;
        const [glat, glon] = xzToLatLon(gx, gz);
        rawPts.push({ ...endAnchor, x: gx, z: gz, lat: glat, lon: glon });
      }
    }
  }

  let wps = resampleAndSmoothPolyline(rawPts, 6.0);
  if (endAnchor && useEndTangentGuide && endAnchor.tx !== undefined) {
    let bestIdx = wps.length - 1;
    let bestD = Infinity;
    for (let i = Math.max(3, wps.length - 30); i < wps.length; i++) {
      const d = Math.hypot(wps[i].x - endAnchor.x, wps[i].z - endAnchor.z);
      if (d < bestD) {
        bestD = d;
        bestIdx = i;
      }
    }
    wps = wps.slice(0, Math.max(4, bestIdx + 1));
  }
  if (trimStartM > 0) wps = trimPolylineStart(wps, trimStartM, 4);
  if (trimEndM > 0) wps = trimPolylineEnd(wps, trimEndM, 4);

  await fetchRouteElevations(wps, baseElevation);

  return { wps, resolvedStops, usedWayIds, routeNodeIds };
}

/**
 * OpenStreetMap バス路線リレーション（way メンバー順序）から単一の連続中心線を構築し、
 * startAnchor / endAnchor と滑らかに接続する（浜13など側道回避が必要な幹線ルート向け）
 */
async function buildLegFromOsmRelation(graph, relationId, stopKeys, options = {}) {
  const {
    startAnchor = null,
    endAnchor = null,
    useEndTangentGuide = false,
    baseElevation = 1.7,
  } = options;

  const rel = (graph.routeRelations || []).find((r) => r.id === relationId);
  if (!rel) {
    console.warn(`[OSM Relation] relation ${relationId} not found, falling back to buildCustomLeg`);
    return buildCustomLeg(graph, stopKeys, options);
  }

  const wayMap = new Map(graph.ways.map((w) => [w.id, w]));
  const wayMembers = (rel.members || []).filter((m) => m.type === 'way' && wayMap.has(m.ref));
  if (wayMembers.length === 0) {
    return buildCustomLeg(graph, stopKeys, options);
  }

  const chained = []; // { nodeId, wayId, attr }
  const usedWayIds = new Set();
  const routeNodeIds = new Set();

  for (let wi = 0; wi < wayMembers.length; wi++) {
    const way = wayMap.get(wayMembers[wi].ref);
    const attr = parseRoadAttributes(way.tags);
    usedWayIds.add(way.id);
    const nds = [...way.nodes];

    if (chained.length === 0) {
      if (wi + 1 < wayMembers.length) {
        const nextSet = new Set(wayMap.get(wayMembers[wi + 1].ref).nodes);
        if (nextSet.has(nds[0]) && !nextSet.has(nds[nds.length - 1])) {
          nds.reverse();
        }
      }
      for (const nid of nds) chained.push({ nodeId: nid, wayId: way.id, attr });
    } else {
      const lastId = chained[chained.length - 1].nodeId;
      let startOff = 0;
      if (nds[0] === lastId) {
        startOff = 1;
      } else if (nds[nds.length - 1] === lastId) {
        nds.reverse();
        startOff = 1;
      } else {
        const ln = graph.nodes.get(lastId);
        const n0 = graph.nodes.get(nds[0]);
        const n1 = graph.nodes.get(nds[nds.length - 1]);
        if (ln && n0 && n1) {
          const d0 = Math.hypot(n0.x - ln.x, n0.z - ln.z);
          const d1 = Math.hypot(n1.x - ln.x, n1.z - ln.z);
          if (d1 < d0) nds.reverse();
        }
      }
      for (let k = startOff; k < nds.length; k++) {
        chained.push({ nodeId: nds[k], wayId: way.id, attr });
      }
    }
  }

  // スプライス端 (startAnchor / endAnchor) で正確にトリミング
  let sliceFrom = 0;
  let sliceTo = chained.length - 1;

  if (startAnchor) {
    let bestI = 0;
    let bestD = Infinity;
    for (let i = 0; i < chained.length; i++) {
      const n = graph.nodes.get(chained[i].nodeId);
      if (!n) continue;
      const d = Math.hypot(n.x - startAnchor.x, n.z - startAnchor.z);
      if (d < bestD) {
        bestD = d;
        bestI = i;
      }
    }
    sliceFrom = bestI;
    if (startAnchor.tx !== undefined) {
      while (sliceFrom < chained.length - 2) {
        const n = graph.nodes.get(chained[sliceFrom].nodeId);
        if (!n) {
          sliceFrom++;
          continue;
        }
        const fwdDot = (n.x - startAnchor.x) * startAnchor.tx + (n.z - startAnchor.z) * startAnchor.tz;
        if (fwdDot >= 6.0) break;
        sliceFrom++;
      }
    }
  }

  if (endAnchor) {
    let bestI = chained.length - 1;
    let bestD = Infinity;
    for (let i = 0; i < chained.length; i++) {
      const n = graph.nodes.get(chained[i].nodeId);
      if (!n) continue;
      const d = Math.hypot(n.x - endAnchor.x, n.z - endAnchor.z);
      if (d < bestD) {
        bestD = d;
        bestI = i;
      }
    }
    sliceTo = bestI;
    if (endAnchor.tx !== undefined) {
      while (sliceTo > sliceFrom + 1) {
        const n = graph.nodes.get(chained[sliceTo].nodeId);
        if (!n) {
          sliceTo--;
          continue;
        }
        const backDot = (endAnchor.x - n.x) * endAnchor.tx + (endAnchor.z - n.z) * endAnchor.tz;
        if (backDot >= 6.0) break;
        sliceTo--;
      }
    }
  }

  const rawPts = [];
  if (startAnchor) rawPts.push({ ...startAnchor });

  for (let i = sliceFrom; i <= sliceTo; i++) {
    const item = chained[i];
    const n = graph.nodes.get(item.nodeId);
    if (!n) continue;
    routeNodeIds.add(item.nodeId);
    const attr = item.attr || {
      width: 9.2,
      lanes: 2,
      name: '市道',
      highway: 'secondary',
      isBridge: false,
      layer: 0,
    };
    rawPts.push({
      x: n.x,
      z: n.z,
      lat: n.lat,
      lon: n.lon,
      width: Math.max(8.5, attr.width),
      lanes: attr.lanes,
      roadName: attr.name,
      highway: attr.highway,
      isBridge: Boolean(attr.isBridge),
      layer: attr.layer || 0,
    });
  }

  if (endAnchor) {
    rawPts.push({ ...endAnchor });
    if (useEndTangentGuide && endAnchor.tx !== undefined) {
      for (const distAhead of [12.0, 24.0]) {
        const gx = endAnchor.x + endAnchor.tx * distAhead;
        const gz = endAnchor.z + endAnchor.tz * distAhead;
        const [glat, glon] = xzToLatLon(gx, gz);
        rawPts.push({ ...endAnchor, x: gx, z: gz, lat: glat, lon: glon });
      }
    }
  }

  let wps = resampleAndSmoothPolyline(rawPts, 6.0);
  if (endAnchor && useEndTangentGuide && endAnchor.tx !== undefined) {
    let bestIdx = wps.length - 1;
    let bestD = Infinity;
    for (let i = Math.max(3, wps.length - 30); i < wps.length; i++) {
      const d = Math.hypot(wps[i].x - endAnchor.x, wps[i].z - endAnchor.z);
      if (d < bestD) {
        bestD = d;
        bestIdx = i;
      }
    }
    wps = wps.slice(0, Math.max(4, bestIdx + 1));
  }

  await fetchRouteElevations(wps, baseElevation);

  // リレーション上のバス停ノード座標を優先して停留所座標を解決（実車側へ正確投影）
  const relBusStops = (rel.members || [])
    .filter((m) => m.type === 'node')
    .map((m) => graph.nodes.get(m.ref))
    .filter(Boolean)
    .map((n) => ({
      id: n.id,
      lat: n.lat,
      lon: n.lon,
      x: n.x,
      z: n.z,
      name: n.tags?.name || '',
    }));

  const relGraph = { ...graph, busStops: relBusStops.length > 0 ? relBusStops : graph.busStops };
  const resolvedStops = resolveStopsList(relGraph, stopKeys);

  return { wps, resolvedStops, usedWayIds, routeNodeIds };
}

/**
 * 複数の整形済み区間（浜7固定区間 + 新規区間 + ロータリー）を継ぎ目だけ緩和して1本に結合する
 * segments: Array<{ pts, frozen?: boolean, stops?: [], intersections?: [], legStopsToProject?: [] }>
 */
function stitchRouteSegments(segments, sharedBaseElev = 1.7) {
  const combinedPts = [];
  const frozenMask = [];
  const boundaryIndices = [];
  const allStops = [];
  const allIntersections = [];

  for (let sIdx = 0; sIdx < segments.length; sIdx++) {
    const seg = segments[sIdx];
    const pts = seg.pts;
    if (!pts || pts.length === 0) continue;

    let sliceStart = 0;
    if (combinedPts.length > 0) {
      const prevLast = combinedPts[combinedPts.length - 1];
      if (Math.hypot(pts[0].x - prevLast.x, pts[0].z - prevLast.z) < 2.5) {
        sliceStart = 1;
      }
      boundaryIndices.push(combinedPts.length - 1);
    }

    const segOffset = combinedPts.length - sliceStart;
    for (let i = sliceStart; i < pts.length; i++) {
      combinedPts.push({ ...pts[i] });
      frozenMask.push(Boolean(seg.frozen));
    }

    // この区間上の既存ストップ（浜7区間またはロータリー頂点ストップ）
    if (Array.isArray(seg.stops)) {
      for (const st of seg.stops) {
        const gIdx = Math.max(0, Math.min(combinedPts.length - 1, segOffset + st.localWpIdx));
        allStops.push({ ...st, waypointIndex: gIdx });
      }
    }

    // この区間上で投影すべき新規ストップ
    if (Array.isArray(seg.legStopsToProject) && seg.legStopsToProject.length > 0) {
      const proj = projectStopsOntoRoute(seg.legStopsToProject, pts);
      for (const st of proj) {
        const gIdx = Math.max(0, Math.min(combinedPts.length - 1, segOffset + st.waypointIndex));
        allStops.push({ ...st, waypointIndex: gIdx });
      }
    }

    if (Array.isArray(seg.intersections)) {
      for (const it of seg.intersections) {
        const gIdx = Math.max(0, Math.min(combinedPts.length - 1, segOffset + it.localWpIdx));
        allIntersections.push({ ...it, waypointIndex: gIdx });
      }
    }
  }

  // 境界付近のみの標高連続スムージング & 非凍結頂点の局所 Ribbon-Fold-Free 緩和
  const n = combinedPts.length;
  for (const bIdx of boundaryIndices) {
    for (let k = Math.max(1, bIdx - 8); k <= Math.min(n - 2, bIdx + 8); k++) {
      if (!frozenMask[k]) continue;
      const nearH7Stop = allStops.some((st) => st.isFrozenH7 && Math.abs(k - st.waypointIndex) <= 10);
      const nearH7Int = allIntersections.some((it) => it.isFrozenH7 && Math.abs(k - it.waypointIndex) <= 5);
      if (!nearH7Stop && !nearH7Int) {
        frozenMask[k] = false;
      }
    }
  }
  for (const bIdx of boundaryIndices) {
    const lo = Math.max(0, bIdx - 5);
    const hi = Math.min(n - 1, bIdx + 5);
    const yStart = combinedPts[lo].y ?? 0;
    const yEnd = combinedPts[hi].y ?? 0;
    for (let k = lo; k <= hi; k++) {
      if (frozenMask[k]) continue;
      const t = (k - lo) / Math.max(1, hi - lo);
      combinedPts[k].y = Number((yStart + (yEnd - yStart) * t).toFixed(3));
    }
  }

  // 非凍結点の道路幅員急変（交差点で 10.5m → 14.0m になる等）によるエッジ逆転を防ぐため2パス平滑化
  for (let wpPass = 0; wpPass < 2; wpPass++) {
    const wSrc = combinedPts.map((p) => p.width || 10);
    for (let i = 1; i < n - 1; i++) {
      if (frozenMask[i]) continue;
      combinedPts[i].width = wSrc[i - 1] * 0.25 + wSrc[i] * 0.5 + wSrc[i + 1] * 0.25;
    }
  }

  // 最終 Ribbon-Fold チェック：問題のある近傍（非凍結点優先、やむを得ない場合のみ境界近傍）を局所緩和
  for (let pass = 0; pass < 80; pass++) {
    const tangents = computePlanarTangents(combinedPts);
    const relax = new Uint8Array(n);
    let hasIssue = false;

    for (let i = 0; i < n - 1; i++) {
      const a = combinedPts[i];
      const b = combinedPts[i + 1];
      const ta = tangents[i];
      const tb = tangents[i + 1];
      const hwA = (a.width || 10) * 0.5;
      const hwB = (b.width || 10) * 0.5;

      let minDot = Infinity;
      for (const side of [-1, 1]) {
        const p0x = a.x - ta.tz * side * hwA;
        const p0z = a.z + ta.tx * side * hwA;
        const p1x = b.x - tb.tz * side * hwB;
        const p1z = b.z + tb.tx * side * hwB;
        const dot = (p1x - p0x) * ta.tx + (p1z - p0z) * ta.tz;
        if (dot < minDot) minDot = dot;
      }
      const cosTurn = Math.max(-1, Math.min(1, ta.tx * tb.tx + ta.tz * tb.tz));
      const turnDeg = (Math.acos(cosTurn) * 180) / Math.PI;
      const nonFrozenPair = !frozenMask[i] || !frozenMask[i + 1];
      if ((nonFrozenPair && minDot <= 0.5) || minDot <= 0.1 || (pass < 15 && turnDeg > 38 && nonFrozenPair)) {
        hasIssue = true;
        for (let k = Math.max(1, i - 2); k <= Math.min(n - 2, i + 3); k++) {
          if (!frozenMask[k] || minDot <= 0.1) {
            relax[k] = 1;
          }
        }
      }
    }

    if (!hasIssue) break;
    const src = combinedPts.map((p) => ({ x: p.x, z: p.z, y: p.y, lat: p.lat, lon: p.lon }));
    let moved = false;
    for (let i = 1; i < n - 1; i++) {
      if (!relax[i]) continue;
      // 浜7凍結点上にある停留所/信号は絶対に保護（ただし凍結点のうち境界直近以外は relax が立たない）
      if (frozenMask[i]) {
        const nearAnyBoundary = boundaryIndices.some((b) => Math.abs(b - i) <= 4);
        if (!nearAnyBoundary) continue;
      }
      combinedPts[i].x = src[i - 1].x * 0.25 + src[i].x * 0.5 + src[i + 1].x * 0.25;
      combinedPts[i].z = src[i - 1].z * 0.25 + src[i].z * 0.5 + src[i + 1].z * 0.25;
      combinedPts[i].y = src[i - 1].y * 0.25 + src[i].y * 0.5 + src[i + 1].y * 0.25;
      moved = true;
    }
    if (!moved) break;

    // 緩和ウィンドウの頂点密集（segLen縮小）を防ぐため頂点数不変で弧長再配分
    let rIdx = 1;
    while (rIdx < n - 1) {
      if (!relax[rIdx] || frozenMask[rIdx]) {
        rIdx++;
        continue;
      }
      const runStart = rIdx;
      while (rIdx < n - 1 && relax[rIdx] && !frozenMask[rIdx]) rIdx++;
      const runEnd = rIdx - 1;

      let u = runStart;
      for (let step = 0; step < 4 && u > 0 && !frozenMask[u - 1]; step++) u--;
      let v = runEnd;
      for (let step = 0; step < 4 && v < n - 1 && !frozenMask[v + 1]; step++) v++;

      if (v - u >= 2) {
        const winPts = [];
        for (let k = u; k <= v; k++) winPts.push({ ...combinedPts[k] });
        const cum = [0];
        for (let k = 1; k < winPts.length; k++) {
          cum.push(cum[k - 1] + Math.hypot(winPts[k].x - winPts[k - 1].x, winPts[k].z - winPts[k - 1].z));
        }
        const winLen = cum[cum.length - 1];
        if (winLen > 1e-3) {
          let seg = 0;
          for (let k = u + 1; k < v; k++) {
            if (frozenMask[k]) continue;
            const target = ((k - u) / (v - u)) * winLen;
            while (seg < cum.length - 2 && cum[seg + 1] < target) seg++;
            const sl = Math.max(1e-6, cum[seg + 1] - cum[seg]);
            const t = Math.max(0, Math.min(1, (target - cum[seg]) / sl));
            const a = winPts[seg];
            const b = winPts[seg + 1];
            combinedPts[k].x = a.x + (b.x - a.x) * t;
            combinedPts[k].z = a.z + (b.z - a.z) * t;
            combinedPts[k].y = (a.y ?? 0) + ((b.y ?? 0) - (a.y ?? 0)) * t;
            const [lat, lon] = xzToLatLon(combinedPts[k].x, combinedPts[k].z);
            combinedPts[k].lat = lat;
            combinedPts[k].lon = lon;
          }
        }
      }
    }
  }

  // 全距離 s・勾配 grade を厳密再計算
  let totalS = 0;
  let minE = Infinity;
  let maxE = -Infinity;
  for (let i = 0; i < n; i++) {
    if (i > 0) {
      totalS += Math.hypot(combinedPts[i].x - combinedPts[i - 1].x, combinedPts[i].z - combinedPts[i - 1].z);
    }
    combinedPts[i].s = Number(totalS.toFixed(2));
    const elev = Number.isFinite(combinedPts[i].elevation)
      ? combinedPts[i].elevation
      : sharedBaseElev + (combinedPts[i].y || 0);
    combinedPts[i].elevation = Number(elev.toFixed(2));
    combinedPts[i].y = Number((combinedPts[i].y || 0).toFixed(3));
    minE = Math.min(minE, elev);
    maxE = Math.max(maxE, elev);
  }
  for (let i = 0; i < n; i++) {
    const i0 = Math.max(0, i - 1);
    const i1 = Math.min(n - 1, i + 1);
    const ds = Math.max(0.5, combinedPts[i1].s - combinedPts[i0].s);
    combinedPts[i].grade = Number(((combinedPts[i1].y - combinedPts[i0].y) / ds).toFixed(4));
  }

  // 停留所・交差点データを最終ウェイポイントへ同期
  const finalStops = allStops.map((st) => {
    const wpIdx = Math.max(0, Math.min(n - 1, st.waypointIndex));
    const wp = combinedPts[wpIdx];
    const [lat, lon] = xzToLatLon(wp.x, wp.z);
    const nextPt = combinedPts[Math.min(n - 1, wpIdx + 1)];
    const prevPt = combinedPts[Math.max(0, wpIdx - 1)];
    const tx = nextPt.x - prevPt.x;
    const tz = nextPt.z - prevPt.z;
    const len = Math.max(1e-5, Math.hypot(tx, tz));
    return {
      id: st.id,
      name: st.name,
      reading: st.reading,
      lat: Number(lat.toFixed(6)),
      lon: Number(lon.toFixed(6)),
      x: st.isFrozenH7 ? st.x : Number(wp.x.toFixed(2)),
      y: wp.y,
      z: st.isFrozenH7 ? st.z : Number(wp.z.toFixed(2)),
      s: wp.s,
      waypointIndex: wpIdx,
      heading: st.isFrozenH7 ? st.heading : Number(Math.atan2(tx / len, tz / len).toFixed(4)),
      roadWidth: wp.width,
      matchedOsm: st.matchedOsm ?? true,
    };
  });

  const finalIntersections = allIntersections
    .map((it) => {
      const wpIdx = Math.max(0, Math.min(n - 1, it.waypointIndex));
      const wp = combinedPts[wpIdx];
      return {
        s: wp.s,
        x: it.isFrozenH7 ? it.x : Number(wp.x.toFixed(2)),
        y: wp.y,
        z: it.isFrozenH7 ? it.z : Number(wp.z.toFixed(2)),
        waypointIndex: wpIdx,
        crossRoadName: it.crossRoadName,
        hasSignal: Boolean(it.hasSignal),
      };
    })
    .sort((a, b) => a.s - b.s);

  return {
    wps: combinedPts,
    stops: finalStops,
    intersections: finalIntersections,
    elevMeta: {
      baseElevation: Number(sharedBaseElev.toFixed(2)),
      minElevation: Number(minE.toFixed(2)),
      maxElevation: Number(maxE.toFixed(2)),
      totalLength: Number(totalS.toFixed(1)),
    },
  };
}

function catmullRomValue(p0, p1, p2, p3, t, t0, t1, t2, t3) {
  const lerp = (a, b, ta, tb, tc) => {
    const denom = Math.max(1e-5, tb - ta);
    return ((tb - tc) / denom) * a + ((tc - ta) / denom) * b;
  };
  const A1 = lerp(p0, p1, t0, t1, t);
  const A2 = lerp(p1, p2, t1, t2, t);
  const A3 = lerp(p2, p3, t2, t3, t);
  const B1 = lerp(A1, A2, t0, t2, t);
  const B2 = lerp(A2, A3, t1, t3, t);
  return lerp(B1, B2, t1, t2, t);
}

function filletSharpCorners(pts, minTurnDeg = 32, targetRadius = 13.0) {
  if (pts.length < 3) return pts;
  const out = [pts[0]];

  for (let i = 1; i < pts.length - 1; i++) {
    const prev = pts[i - 1];
    const cur = pts[i];
    const next = pts[i + 1];

    const vInX = prev.x - cur.x;
    const vInZ = prev.z - cur.z;
    const vOutX = next.x - cur.x;
    const vOutZ = next.z - cur.z;
    const lIn = Math.hypot(vInX, vInZ);
    const lOut = Math.hypot(vOutX, vOutZ);

    if (lIn < 1.0 || lOut < 1.0) {
      out.push(cur);
      continue;
    }

    const fwdInX = -vInX / lIn;
    const fwdInZ = -vInZ / lIn;
    const fwdOutX = vOutX / lOut;
    const fwdOutZ = vOutZ / lOut;
    const dot = Math.max(-1, Math.min(1, fwdInX * fwdOutX + fwdInZ * fwdOutZ));
    const turnRad = Math.acos(dot);
    const turnDeg = (turnRad * 180) / Math.PI;

    if (turnDeg < minTurnDeg) {
      out.push(cur);
      continue;
    }

    const trim = Math.min(targetRadius * Math.tan(turnRad * 0.5), lIn * 0.44, lOut * 0.44);
    if (trim < 2.0) {
      out.push(cur);
      continue;
    }

    const rIn = trim / lIn;
    const rOut = trim / lOut;
    const pIn = {
      x: cur.x + vInX * rIn,
      z: cur.z + vInZ * rIn,
      lat: cur.lat + (prev.lat - cur.lat) * rIn,
      lon: cur.lon + (prev.lon - cur.lon) * rIn,
    };
    const pOut = {
      x: cur.x + vOutX * rOut,
      z: cur.z + vOutZ * rOut,
      lat: cur.lat + (next.lat - cur.lat) * rOut,
      lon: cur.lon + (next.lon - cur.lon) * rOut,
    };

    const steps = Math.max(6, Math.min(14, Math.ceil((trim * 2) / 2.2)));
    for (let s = 0; s <= steps; s++) {
      const t = s / steps;
      const omt = 1 - t;
      out.push({
        x: omt * omt * pIn.x + 2 * omt * t * cur.x + t * t * pOut.x,
        z: omt * omt * pIn.z + 2 * omt * t * cur.z + t * t * pOut.z,
        lat: omt * omt * pIn.lat + 2 * omt * t * cur.lat + t * t * pOut.lat,
        lon: omt * omt * pIn.lon + 2 * omt * t * cur.lon + t * t * pOut.lon,
        width: cur.width,
        lanes: cur.lanes,
        roadName: cur.roadName,
        highway: cur.highway,
        isBridge: Boolean(cur.isBridge),
        layer: cur.layer || 0,
      });
    }
  }

  out.push(pts[pts.length - 1]);
  return out;
}

/**
 * 終点・経由地のロータリー折り返し（往復重複ループ・近接並走による道路自己干渉）を除去
 */
function sanitizePolylineGeometry(rawPts) {
  if (rawPts.length < 3) return rawPts;

  // 1) 近接重複頂点の除去 (3.2m 未満)
  const dedup = [rawPts[0]];
  for (let i = 1; i < rawPts.length; i++) {
    const prev = dedup[dedup.length - 1];
    const isLast = i === rawPts.length - 1;
    const dist = Math.hypot(rawPts[i].x - prev.x, rawPts[i].z - prev.z);
    if (dist >= 3.2 || isLast) {
      if (isLast && dist < 1.5 && dedup.length > 1) {
        dedup[dedup.length - 1] = rawPts[i];
      } else {
        dedup.push(rawPts[i]);
      }
    }
  }

  // 2) ループ・往復短絡 & 鋭角スパイク除去を反復（最大8ラウンド）
  let list = dedup;
  for (let round = 0; round < 8; round++) {
    let changed = false;

    // 2a) ループ・短い往復 (A -> B -> A)・上下分離道路のUターンヒゲ短絡
    const cumLen = new Float64Array(list.length);
    for (let k = 1; k < list.length; k++) {
      cumLen[k] = cumLen[k - 1] + Math.hypot(list[k].x - list[k - 1].x, list[k].z - list[k - 1].z);
    }

    const pruned = [];
    let i = 0;
    const maxJump = Math.max(12, Math.floor(list.length * 0.15));
    while (i < list.length) {
      pruned.push(list[i]);
      let jumpTo = -1;
      const maxLook = Math.min(list.length - 1, i + 120);
      const upper = Math.min(maxLook, i + maxJump);
      for (let j = upper; j >= i + 2; j--) {
        const d = Math.hypot(list[i].x - list[j].x, list[i].z - list[j].z);
        const pathLen = cumLen[j] - cumLen[i];
        const roadW = Math.max(list[i].width || 10, list[j].width || 10);
        const isTightLoop = d < 9.0;
        const isDualCarriagewayUTurn = d < Math.max(15.0, roadW * 1.15) && pathLen > Math.max(24.0, d * 2.4);
        if (isTightLoop || isDualCarriagewayUTurn) {
          jumpTo = j;
          break;
        }
      }
      if (jumpTo !== -1) {
        changed = true;
        i = jumpTo;
      } else {
        i += 1;
      }
    }
    if (pruned[pruned.length - 1] !== list[list.length - 1]) {
      pruned.push(list[list.length - 1]);
    }
    list = pruned;
    if (list.length < 3) break;

    // 2b) 120度超の異常な折り返し（ヘアピン）・スパイク・往復先端除去
    const nextList = [list[0]];
    for (let k = 1; k < list.length - 1; k++) {
      const a = nextList[nextList.length - 1];
      const b = list[k];
      const c = list[k + 1];
      const abx = b.x - a.x;
      const abz = b.z - a.z;
      const bcx = c.x - b.x;
      const bcz = c.z - b.z;
      const lab = Math.hypot(abx, abz);
      const lbc = Math.hypot(bcx, bcz);
      if (lab > 0.1 && lbc > 0.1) {
        const dot = Math.max(-1, Math.min(1, (abx * bcx + abz * bcz) / (lab * lbc)));
        const deg = (Math.acos(dot) * 180) / Math.PI;
        if (deg > 120 || (deg > 110 && Math.min(lab, lbc) < 80)) {
          changed = true;
          continue;
        }
      }
      nextList.push(b);
    }
    nextList.push(list[list.length - 1]);
    list = nextList;

    if (!changed || list.length < 3) break;
  }

  return list;
}

function resampleUniform(pts, spacing) {
  if (pts.length < 2) return pts.map((p) => ({ ...p }));
  const cum = [0];
  for (let i = 1; i < pts.length; i++) {
    cum.push(cum[i - 1] + Math.hypot(pts[i].x - pts[i - 1].x, pts[i].z - pts[i - 1].z));
  }
  const totalLen = cum[cum.length - 1];
  const count = Math.max(2, Math.round(totalLen / spacing));
  const out = [];

  let segIdx = 0;
  for (let k = 0; k <= count; k++) {
    const targetS = (k / count) * totalLen;
    while (segIdx < cum.length - 2 && cum[segIdx + 1] < targetS) {
      segIdx++;
    }
    const segLen = Math.max(1e-5, cum[segIdx + 1] - cum[segIdx]);
    const t = Math.max(0, Math.min(1, (targetS - cum[segIdx]) / segLen));
    const a = pts[segIdx];
    const b = pts[segIdx + 1];
    out.push({
      x: a.x + (b.x - a.x) * t,
      z: a.z + (b.z - a.z) * t,
      lat: a.lat + (b.lat - a.lat) * t,
      lon: a.lon + (b.lon - a.lon) * t,
      width: t < 0.5 ? a.width : b.width,
      lanes: t < 0.5 ? a.lanes : b.lanes,
      roadName: t < 0.5 ? a.roadName : b.roadName,
      highway: t < 0.5 ? a.highway : b.highway,
      isBridge: t < 0.5 ? Boolean(a.isBridge) : Boolean(b.isBridge),
      layer: t < 0.5 ? (a.layer || 0) : (b.layer || 0),
    });
  }
  return out;
}

function computePlanarTangents(pts) {
  const n = pts.length;
  const tangents = new Array(n);
  for (let i = 0; i < n; i++) {
    let dx = 0;
    let dz = 0;
    if (i === 0) {
      dx = pts[1].x - pts[0].x;
      dz = pts[1].z - pts[0].z;
    } else if (i === n - 1) {
      dx = pts[n - 1].x - pts[n - 2].x;
      dz = pts[n - 1].z - pts[n - 2].z;
    } else {
      dx = pts[i + 1].x - pts[i - 1].x;
      dz = pts[i + 1].z - pts[i - 1].z;
    }
    const len = Math.hypot(dx, dz) || 1;
    const tx = dx / len;
    const tz = dz / len;
    tangents[i] = { tx, tz, rx: -tz, rz: tx };
  }
  return tangents;
}

function resampleAndSmoothPolyline(rawPts, spacing = 6.0) {
  if (rawPts.length < 2) return rawPts;
  const noSpikes = sanitizePolylineGeometry(rawPts);
  if (noSpikes.length < 3) return noSpikes;

  const clean = filletSharpCorners(noSpikes, 24, 16.0);

  const splinePts = [];
  const padded = [clean[0], ...clean, clean[clean.length - 1]];
  for (let i = 1; i < padded.length - 2; i++) {
    const p0 = padded[i - 1];
    const p1 = padded[i];
    const p2 = padded[i + 1];
    const p3 = padded[i + 2];

    const segLen = Math.hypot(p2.x - p1.x, p2.z - p1.z);
    const subSteps = Math.max(2, Math.ceil(segLen / 3.0));

    const d01 = Math.pow(Math.max(0.1, Math.hypot(p1.x - p0.x, p1.z - p0.z)), 0.5);
    const d12 = Math.pow(Math.max(0.1, segLen), 0.5);
    const d23 = Math.pow(Math.max(0.1, Math.hypot(p3.x - p2.x, p3.z - p2.z)), 0.5);
    const t0 = 0;
    const t1 = t0 + d01;
    const t2 = t1 + d12;
    const t3 = t2 + d23;

    for (let s = 0; s < subSteps; s++) {
      const u = s / subSteps;
      const t = t1 + u * (t2 - t1);
      splinePts.push({
        x: catmullRomValue(p0.x, p1.x, p2.x, p3.x, t, t0, t1, t2, t3),
        z: catmullRomValue(p0.z, p1.z, p2.z, p3.z, t, t0, t1, t2, t3),
        lat: catmullRomValue(p0.lat, p1.lat, p2.lat, p3.lat, t, t0, t1, t2, t3),
        lon: catmullRomValue(p0.lon, p1.lon, p2.lon, p3.lon, t, t0, t1, t2, t3),
        width: u < 0.5 ? p1.width : p2.width,
        lanes: u < 0.5 ? p1.lanes : p2.lanes,
        roadName: u < 0.5 ? p1.roadName : p2.roadName,
        highway: u < 0.5 ? p1.highway : p2.highway,
        isBridge: u < 0.5 ? Boolean(p1.isBridge) : Boolean(p2.isBridge),
        layer: u < 0.5 ? (p1.layer || 0) : (p2.layer || 0),
      });
    }
  }
  splinePts.push(clean[clean.length - 1]);

  let smoothed = resampleUniform(splinePts, spacing);
  for (let pass = 0; pass < 2; pass++) {
    const src = smoothed.map((p) => ({ x: p.x, z: p.z, lat: p.lat, lon: p.lon }));
    for (let i = 1; i < smoothed.length - 1; i++) {
      smoothed[i].x = src[i - 1].x * 0.22 + src[i].x * 0.56 + src[i + 1].x * 0.22;
      smoothed[i].z = src[i - 1].z * 0.22 + src[i].z * 0.56 + src[i + 1].z * 0.22;
      smoothed[i].lat = src[i - 1].lat * 0.22 + src[i].lat * 0.56 + src[i + 1].lat * 0.22;
      smoothed[i].lon = src[i - 1].lon * 0.22 + src[i].lon * 0.56 + src[i + 1].lon * 0.22;
    }
  }

  // 道路幅員急変を滑らかにしてコーナー内側のリボン反転を防止
  for (let wpPass = 0; wpPass < 2; wpPass++) {
    const wSrc = smoothed.map((p) => p.width || 10);
    for (let i = 1; i < smoothed.length - 1; i++) {
      smoothed[i].width = wSrc[i - 1] * 0.25 + wSrc[i] * 0.5 + wSrc[i + 1] * 0.25;
    }
  }

  // 局所曲率緩和（Ribbon-Fold-Free）ループ
  for (let pass = 0; pass < 80; pass++) {
    const n = smoothed.length;
    if (n < 4) break;
    const tangents = computePlanarTangents(smoothed);
    const relax = new Uint8Array(n);
    let flagged = false;

    for (let i = 0; i < n - 1; i++) {
      const a = smoothed[i];
      const b = smoothed[i + 1];
      const ta = tangents[i];
      const tb = tangents[i + 1];
      const hwA = (a.width || 10) * 0.5;
      const hwB = (b.width || 10) * 0.5;

      let minDot = Infinity;
      for (const side of [-1, 1]) {
        const p0x = a.x + ta.rx * side * hwA;
        const p0z = a.z + ta.rz * side * hwA;
        const p1x = b.x + tb.rx * side * hwB;
        const p1z = b.z + tb.rz * side * hwB;
        const dot = (p1x - p0x) * ta.tx + (p1z - p0z) * ta.tz;
        if (dot < minDot) minDot = dot;
      }

      const cosTurn = Math.max(-1, Math.min(1, ta.tx * tb.tx + ta.tz * tb.tz));
      const turnDeg = (Math.acos(cosTurn) * 180) / Math.PI;
      if (minDot < 1.5 || turnDeg > 35) {
        flagged = true;
        for (let k = Math.max(1, i - 2); k <= Math.min(n - 2, i + 3); k++) {
          relax[k] = 1;
        }
      }
    }

    if (!flagged) break;

    const src = smoothed.map((p) => ({ x: p.x, z: p.z, lat: p.lat, lon: p.lon }));
    for (let i = 1; i < n - 1; i++) {
      if (!relax[i]) continue;
      smoothed[i].x = src[i - 1].x * 0.28 + src[i].x * 0.44 + src[i + 1].x * 0.28;
      smoothed[i].z = src[i - 1].z * 0.28 + src[i].z * 0.44 + src[i + 1].z * 0.28;
      smoothed[i].lat = src[i - 1].lat * 0.28 + src[i].lat * 0.44 + src[i + 1].lat * 0.28;
      smoothed[i].lon = src[i - 1].lon * 0.28 + src[i].lon * 0.44 + src[i + 1].lon * 0.28;
    }
    smoothed = resampleUniform(smoothed, spacing);
  }

  return smoothed;
}

async function fetchRouteElevations(points, fixedBaseElevation = null) {
  const cacheFile = path.join(LEGACY_CACHE_DIR, 'elevation.json');
  const cached = (await readJsonCache(cacheFile)) || {};

  const sampleIndices = [0];
  let accum = 0;
  for (let i = 1; i < points.length; i++) {
    accum += Math.hypot(points[i].x - points[i - 1].x, points[i].z - points[i - 1].z);
    if (accum >= 50 || i === points.length - 1) {
      sampleIndices.push(i);
      accum = 0;
    }
  }

  const cachedEntries = Object.entries(cached).map(([k, v]) => {
    const [la, lo] = k.split(',').map(Number);
    return { lat: la, lon: lo, elev: Number(v) };
  });

  console.log(`[Elevation] Sampling ${sampleIndices.length} points (GSI DEM + cache)...`);
  const samples = [];
  let fetchedNow = 0;
  let consecutiveFailures = 0;

  for (const idx of sampleIndices) {
    const p = points[idx];
    const key = `${p.lat.toFixed(5)},${p.lon.toFixed(5)}`;
    let elev = cached[key];
    if ((elev === undefined || elev === null) && consecutiveFailures < 4) {
      try {
        const url = `${GSI_ELEVATION_URL}?lon=${p.lon.toFixed(6)}&lat=${p.lat.toFixed(6)}&outtype=JSON`;
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), 4000);
        const res = await fetch(url, { signal: controller.signal });
        clearTimeout(timer);
        if (res.ok) {
          const data = await res.json();
          const val = Number(data?.elevation);
          if (Number.isFinite(val)) {
            elev = val;
            cached[key] = elev;
            cachedEntries.push({ lat: p.lat, lon: p.lon, elev });
            fetchedNow++;
            consecutiveFailures = 0;
          } else {
            elev = null;
          }
        } else {
          elev = null;
          consecutiveFailures++;
        }
      } catch {
        elev = null;
        consecutiveFailures++;
      }
      await sleep(80);
    }

    if ((elev === undefined || elev === null) && cachedEntries.length > 0) {
      // 近傍キャッシュから逆距離加重でフォールバック
      let wSum = 0;
      let vSum = 0;
      for (const ce of cachedEntries) {
        const d = haversineMeters(p.lat, p.lon, ce.lat, ce.lon);
        if (d < 450) {
          const w = 1 / (d * d + 25);
          wSum += w;
          vSum += w * ce.elev;
        }
      }
      if (wSum > 0) elev = vSum / wSum;
    }

    samples.push({ idx, elev: Number.isFinite(elev) ? elev : null });
  }

  if (fetchedNow > 0) {
    await writeJsonCache(cacheFile, cached);
  }

  let lastValid = -1;
  for (let i = 0; i < samples.length; i++) {
    if (samples[i].elev !== null && Number.isFinite(samples[i].elev)) {
      if (lastValid === -1 && i > 0) {
        for (let j = 0; j < i; j++) samples[j].elev = samples[i].elev;
      } else if (lastValid !== -1 && i - lastValid > 1) {
        const startE = samples[lastValid].elev;
        const endE = samples[i].elev;
        for (let j = lastValid + 1; j < i; j++) {
          const t = (j - lastValid) / (i - lastValid);
          samples[j].elev = startE + (endE - startE) * t;
        }
      }
      lastValid = i;
    }
  }
  if (lastValid >= 0 && lastValid < samples.length - 1) {
    for (let j = lastValid + 1; j < samples.length; j++) {
      samples[j].elev = samples[lastValid].elev;
    }
  }
  if (lastValid === -1) {
    samples.forEach((s, i) => {
      s.elev = 4 + 28 * Math.sin((i / Math.max(1, samples.length - 1)) * Math.PI * 0.72);
    });
  }

  const rawElev = new Array(points.length).fill(0);
  for (let k = 0; k < samples.length - 1; k++) {
    const a = samples[k];
    const b = samples[k + 1];
    const span = Math.max(1, b.idx - a.idx);
    for (let i = a.idx; i <= b.idx; i++) {
      const t = (i - a.idx) / span;
      rawElev[i] = a.elev + (b.elev - a.elev) * t;
    }
  }

  const smoothElev = new Array(points.length).fill(0);
  for (let pass = 0; pass < 3; pass++) {
    const src = pass === 0 ? rawElev : [...smoothElev];
    for (let i = 0; i < points.length; i++) {
      let sum = 0;
      let cnt = 0;
      for (let d = -2; d <= 2; d++) {
        const j = Math.max(0, Math.min(points.length - 1, i + d));
        sum += src[j];
        cnt++;
      }
      smoothElev[i] = sum / cnt;
    }
  }

  const baseElevation = fixedBaseElevation !== null ? fixedBaseElevation : smoothElev[0];
  let minE = Infinity;
  let maxE = -Infinity;
  let totalS = 0;

  for (let i = 0; i < points.length; i++) {
    if (i > 0) {
      totalS += Math.hypot(points[i].x - points[i - 1].x, points[i].z - points[i - 1].z);
    }
    const y = smoothElev[i] - baseElevation;
    minE = Math.min(minE, smoothElev[i]);
    maxE = Math.max(maxE, smoothElev[i]);
    points[i].s = Number(totalS.toFixed(2));
    points[i].y = Number(y.toFixed(3));
    points[i].elevation = Number(smoothElev[i].toFixed(2));
  }

  for (let i = 0; i < points.length; i++) {
    const i0 = Math.max(0, i - 1);
    const i1 = Math.min(points.length - 1, i + 1);
    const ds = Math.max(0.5, points[i1].s - points[i0].s);
    points[i].grade = Number(((points[i1].y - points[i0].y) / ds).toFixed(4));
  }

  return {
    baseElevation: Number(baseElevation.toFixed(2)),
    minElevation: Number(minE.toFixed(2)),
    maxElevation: Number(maxE.toFixed(2)),
    totalLength: Number(totalS.toFixed(1)),
  };
}

function projectStopsOntoRoute(resolvedStops, points) {
  let searchFrom = 0;
  return resolvedStops.map((stop) => {
    const [sx, sz] = latLonToXZ(stop.lat, stop.lon);
    let bestIdx = searchFrom;
    let bestD = Infinity;
    for (let i = searchFrom; i < points.length; i++) {
      const d = Math.hypot(points[i].x - sx, points[i].z - sz);
      if (d < bestD) {
        bestD = d;
        bestIdx = i;
      }
    }
    searchFrom = Math.min(points.length - 2, bestIdx + 2);
    const pt = points[bestIdx];
    const nextPt = points[Math.min(points.length - 1, bestIdx + 1)];
    const prevPt = points[Math.max(0, bestIdx - 1)];
    const tx = nextPt.x - prevPt.x;
    const tz = nextPt.z - prevPt.z;
    const len = Math.max(1e-5, Math.hypot(tx, tz));
    const heading = Math.atan2(tx / len, tz / len);

    return {
      id: stop.id,
      name: stop.name,
      reading: stop.reading,
      lat: Number(pt.lat.toFixed(6)),
      lon: Number(pt.lon.toFixed(6)),
      x: Number(pt.x.toFixed(2)),
      y: pt.y,
      z: Number(pt.z.toFixed(2)),
      s: pt.s,
      waypointIndex: bestIdx,
      heading: Number(heading.toFixed(4)),
      roadWidth: pt.width,
      matchedOsm: stop.matchedOsm,
    };
  });
}

function extractSideRoadsAndIntersections(graph, points, usedWayIds, routeNodeIds = new Set(), options = {}) {
  const sideRoads = [];
  const intersections = [];
  const seenIntPos = [];
  const sMin = options.sMin ?? -Infinity;
  const sMax = options.sMax ?? Infinity;
  const indexStart = Math.max(0, options.indexStart ?? 0);
  const indexEnd = Math.min(points.length - 1, options.indexEnd ?? points.length - 1);

  const findNearestRoutePt = (x, z) => {
    let bestIdx = -1;
    let bestD = Infinity;
    for (let i = indexStart; i <= indexEnd; i += 2) {
      const d = Math.hypot(points[i].x - x, points[i].z - z);
      if (d < bestD) {
        bestD = d;
        bestIdx = i;
      }
    }
    return { bestIdx, bestD };
  };

  for (const way of graph.ways) {
    if (usedWayIds.has(way.id)) continue;
    const attr = parseRoadAttributes(way.tags);
    if (attr.highway === 'service') continue;

    const wPts = [];
    for (const nid of way.nodes) {
      const n = graph.nodes.get(nid);
      if (n) wPts.push({ x: n.x, z: n.z, id: nid });
    }
    if (wPts.length < 2) continue;

    let minRouteD = Infinity;
    let nearestRoutePtIdx = 0;
    let anchorWIdx = 0;
    for (let i = 0; i < wPts.length; i++) {
      const { bestIdx, bestD } = findNearestRoutePt(wPts[i].x, wPts[i].z);
      if (bestD < minRouteD) {
        minRouteD = bestD;
        nearestRoutePtIdx = bestIdx;
        anchorWIdx = i;
      }
    }

    if (minRouteD > 26) continue;

    const clipped = [];
    for (let i = 0; i < wPts.length; i++) {
      const dFromAnchor = Math.hypot(wPts[i].x - wPts[anchorWIdx].x, wPts[i].z - wPts[anchorWIdx].z);
      if (dFromAnchor <= 75) {
        const { bestIdx } = findNearestRoutePt(wPts[i].x, wPts[i].z);
        clipped.push({
          x: Number(wPts[i].x.toFixed(2)),
          y: Number((points[bestIdx]?.y ?? 0).toFixed(3)),
          z: Number(wPts[i].z.toFixed(2)),
        });
      }
    }
    if (clipped.length >= 2 && sideRoads.length < 180) {
      sideRoads.push({
        name: attr.name,
        width: Number(Math.min(13, attr.width).toFixed(1)),
        highway: attr.highway,
        points: clipped,
      });
    }

    if ((attr.isMajor || attr.highway === 'unclassified') && minRouteD <= 14) {
      const rp = points[nearestRoutePtIdx];
      const rpElevated = Boolean(rp.isBridge) || (rp.layer || 0) > 0;
      const waySharesRouteNode = way.nodes.some((nid) => routeNodeIds.has(nid));
      const layerMismatch = (rp.layer || 0) !== (attr.layer || 0);

      // 高架道路(bridge=yes / layer>0)上への地上信号・交差点誤配置を除外
      if (rpElevated && (!waySharesRouteNode || layerMismatch)) {
        continue;
      }

      const tooClose = seenIntPos.some((p) => Math.hypot(p.x - rp.x, p.z - rp.z) < 65);
      if (!tooClose && rp.s >= sMin && rp.s <= sMax && rp.s > 35 && rp.s < points[points.length - 1].s - 35) {
        const hasSignal = graph.trafficSignals.some((sig) => {
          if (Math.hypot(sig.x - rp.x, sig.z - rp.z) >= 38) return false;
          if (rpElevated && !routeNodeIds.has(sig.id)) return false;
          return true;
        });
        if (hasSignal || attr.highway === 'trunk' || attr.highway === 'primary' || attr.highway === 'secondary') {
          seenIntPos.push({ x: rp.x, z: rp.z });
          intersections.push({
            s: rp.s,
            x: Number(rp.x.toFixed(2)),
            y: rp.y,
            z: Number(rp.z.toFixed(2)),
            waypointIndex: nearestRoutePtIdx,
            crossRoadName: attr.name,
            hasSignal,
          });
        }
      }
    }
  }

  intersections.sort((a, b) => a.s - b.s);
  return { sideRoads, intersections };
}

function pointToSegmentInfo(px, pz, ax, az, bx, bz) {
  const vx = bx - ax;
  const vz = bz - az;
  const len2 = vx * vx + vz * vz;
  const t = len2 > 1e-8 ? Math.max(0, Math.min(1, ((px - ax) * vx + (pz - az) * vz) / len2)) : 0;
  const cx = ax + vx * t;
  const cz = az + vz * t;
  const dx = px - cx;
  const dz = pz - cz;
  return { dist: Math.hypot(dx, dz), dx, dz };
}

function buildRoadSegmentIndex(outboundPts, inboundPts, sideRoads) {
  const segments = [];
  const addPolyline = (pts, defaultWidth) => {
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i];
      const b = pts[i + 1];
      segments.push({ ax: a.x, az: a.z, bx: b.x, bz: b.z, halfW: (a.width || defaultWidth) * 0.5 });
    }
  };
  addPolyline(outboundPts, 10.5);
  addPolyline(inboundPts, 10.5);
  for (const sr of sideRoads) {
    if (sr.points?.length >= 2) {
      addPolyline(sr.points.map((p) => ({ ...p, width: sr.width || 7.5 })), sr.width || 7.5);
    }
  }

  const cellSize = 50;
  const grid = new Map();
  segments.forEach((seg, idx) => {
    const minGx = Math.floor((Math.min(seg.ax, seg.bx) - 25) / cellSize);
    const maxGx = Math.floor((Math.max(seg.ax, seg.bx) + 25) / cellSize);
    const minGz = Math.floor((Math.min(seg.az, seg.bz) - 25) / cellSize);
    const maxGz = Math.floor((Math.max(seg.az, seg.bz) + 25) / cellSize);
    for (let gx = minGx; gx <= maxGx; gx++) {
      for (let gz = minGz; gz <= maxGz; gz++) {
        const key = `${gx},${gz}`;
        if (!grid.has(key)) grid.set(key, []);
        grid.get(key).push(idx);
      }
    }
  });
  return { segments, grid, cellSize };
}

function getBuildingSamplePoints(cx, cz, w, d, rot) {
  const hw = w * 0.5;
  const hd = d * 0.5;
  const cosR = Math.cos(rot);
  const sinR = Math.sin(rot);
  const localPts = [
    [0, 0], [-hw, -hd], [hw, -hd], [hw, hd], [-hw, hd],
    [0, -hd], [0, hd], [-hw, 0], [hw, 0],
  ];
  return localPts.map(([lx, lz]) => [cx + lx * cosR + lz * sinR, cz - lx * sinR + lz * cosR]);
}

function checkBuildingRoadClearance(cx, cz, w, d, rot, segIndex, marginTotal = 5.8) {
  const pts9 = getBuildingSamplePoints(cx, cz, w, d, rot);
  const tested = new Set();
  const nearbySegs = [];
  for (const [px, pz] of pts9) {
    const gx = Math.floor(px / segIndex.cellSize);
    const gz = Math.floor(pz / segIndex.cellSize);
    for (let ox = -1; ox <= 1; ox++) {
      for (let oz = -1; oz <= 1; oz++) {
        const bucket = segIndex.grid.get(`${gx + ox},${gz + oz}`);
        if (!bucket) continue;
        for (const sIdx of bucket) {
          if (!tested.has(sIdx)) {
            tested.add(sIdx);
            nearbySegs.push(segIndex.segments[sIdx]);
          }
        }
      }
    }
  }

  let worstViolation = null;
  let maxDeficit = 0;
  for (const [px, pz] of pts9) {
    for (const seg of nearbySegs) {
      const info = pointToSegmentInfo(px, pz, seg.ax, seg.az, seg.bx, seg.bz);
      const req = seg.halfW + marginTotal;
      const deficit = req - info.dist;
      if (deficit > maxDeficit) {
        maxDeficit = deficit;
        worstViolation = { info, req, deficit };
      }
    }
  }
  return worstViolation;
}

function estimateBuildingData(way, nodesMap, points, segIndex) {
  const ring = [];
  if (Array.isArray(way.geometry) && way.geometry.length >= 3) {
    for (const pt of way.geometry) {
      if (pt && Number.isFinite(pt.lat) && Number.isFinite(pt.lon)) {
        ring.push(latLonToXZ(pt.lat, pt.lon));
      }
    }
  } else if (Array.isArray(way.nodes) && nodesMap.size > 0) {
    for (const nid of way.nodes) {
      const n = nodesMap.get(nid);
      if (n) ring.push([n.x, n.z]);
    }
  }
  if (ring.length < 3 && way.center && Number.isFinite(way.center.lat) && Number.isFinite(way.center.lon)) {
    ring.length = 0;
    const [cx, cz] = latLonToXZ(way.center.lat, way.center.lon);
    ring.push([cx - 6.5, cz - 5.5], [cx + 6.5, cz - 5.5], [cx + 6.5, cz + 5.5], [cx - 6.5, cz + 5.5]);
  }
  if (ring.length < 3) return null;
  if (ring.length > 3 && Math.hypot(ring[0][0] - ring[ring.length - 1][0], ring[0][1] - ring[ring.length - 1][1]) < 0.2) {
    ring.pop();
  }
  if (ring.length < 3) return null;

  let cx = 0;
  let cz = 0;
  for (const [x, z] of ring) {
    cx += x;
    cz += z;
  }
  cx /= ring.length;
  cz /= ring.length;

  let minD = Infinity;
  let nearestIdx = 0;
  for (let i = 0; i < points.length; i += 3) {
    const d = Math.hypot(points[i].x - cx, points[i].z - cz);
    if (d < minD) {
      minD = d;
      nearestIdx = i;
    }
  }
  if (minD > 115) return null;

  const rp = points[nearestIdx];
  const dx = ring[1][0] - ring[0][0];
  const dz = ring[1][1] - ring[0][1];
  const angle = Math.atan2(dz, dx);
  const cosA = Math.cos(-angle);
  const sinA = Math.sin(-angle);
  let minU = Infinity, maxU = -Infinity, minV = Infinity, maxV = -Infinity;
  for (const [x, z] of ring) {
    const rx = x - cx;
    const rz = z - cz;
    const u = rx * cosA - rz * sinA;
    const v = rx * sinA + rz * cosA;
    minU = Math.min(minU, u);
    maxU = Math.max(maxU, u);
    minV = Math.min(minV, v);
    maxV = Math.max(maxV, v);
  }
  const w = Math.max(3.5, Math.min(80, maxU - minU));
  const d = Math.max(3.5, Math.min(80, maxV - minV));
  const rot = Number((-angle).toFixed(4));
  const area = w * d;

  const SIDEWALK_PLUS_MARGIN = 2.6 + 3.2;
  const violation = checkBuildingRoadClearance(cx, cz, w, d, rot, segIndex, SIDEWALK_PLUS_MARGIN);
  if (violation) {
    const pushAmt = violation.deficit + 0.6;
    if (pushAmt > 8.0 || violation.info.dist < 0.1) return null;
    cx += (violation.info.dx / violation.info.dist) * pushAmt;
    cz += (violation.info.dz / violation.info.dist) * pushAmt;
    if (checkBuildingRoadClearance(cx, cz, w, d, rot, segIndex, SIDEWALK_PLUS_MARGIN)) return null;
  }

  const tags = way.tags || {};
  const btype = (tags.building || 'yes').toLowerCase();
  const hash01 = ((Math.abs(way.id) * 2654435761) % 1000) / 1000;

  let height = 7.5;
  if (tags.height) {
    const h = parseFloat(String(tags.height));
    if (Number.isFinite(h) && h > 2) height = Math.min(110, h);
  } else if (tags['building:levels']) {
    const lv = parseFloat(String(tags['building:levels']));
    if (Number.isFinite(lv) && lv > 0) height = Math.min(100, lv * 3.3);
  } else if (btype === 'apartments') {
    height = area > 450 ? 18 + hash01 * 8 : 11 + hash01 * 5;
  } else if (btype === 'commercial' || btype === 'retail' || btype === 'office' || btype === 'public' || btype === 'school') {
    height = area > 700 ? 18 + hash01 * 12 : 10 + hash01 * 6;
  } else if (btype === 'house' || btype === 'detached') {
    height = 6.2 + hash01 * 2.2;
  } else {
    height = area > 700 ? 15 + hash01 * 9 : area > 220 ? 10 + hash01 * 4 : 6.8 + hash01 * 2.4;
  }

  let style = 3;
  if (height >= 28) style = 0;
  else if (btype === 'commercial' || btype === 'retail' || btype === 'office') style = 1;
  else if (btype === 'apartments' || height >= 12.5) style = 2;
  else if (btype === 'industrial' || btype === 'warehouse' || btype === 'garage') style = 5;
  else style = way.id % 2 === 0 ? 3 : 4;

  return {
    x: Number(cx.toFixed(2)),
    y: rp.y,
    z: Number(cz.toFixed(2)),
    w: Number(w.toFixed(2)),
    d: Number(d.toFixed(2)),
    h: Number(height.toFixed(2)),
    rot: Number((-angle).toFixed(4)),
    style,
  };
}

async function fetchCorridorBuildings(waypointsList) {
  const merged = new Map();

  // 1) 既存キャッシュ（buildings.json および multi/ 内の既存キャッシュ）をすべて事前ロード
  const preloadedMain = await readJsonCache(path.join(LEGACY_CACHE_DIR, 'buildings.json'));
  for (const el of preloadedMain?.elements || []) {
    merged.set(`${el.type}:${el.id}`, el);
  }
  try {
    for (const dir of [LEGACY_CACHE_DIR, CACHE_DIR]) {
      const files = await fs.readdir(dir);
      for (const f of files) {
        if (f.startsWith('buildings_') && f.endsWith('.json')) {
          const d = await readJsonCache(path.join(dir, f));
          for (const el of d?.elements || []) {
            const key = `${el.type}:${el.id}`;
            if (!merged.has(key)) merged.set(key, el);
          }
        }
      }
    }
  } catch {
    // ignore
  }
  console.log(`[Overpass:buildings] Preloaded ${merged.size} building elements from local cache.`);

  // 2) 未カバーの北・北東・西エリアをわずか3つの軽量 out center クエリで取得
  const extraZones = [
    { id: 'zone_north_sugeta', south: 35.482, west: 139.566, north: 35.512, east: 139.615 },
    { id: 'zone_matsumoto_shimo', south: 35.472, west: 139.600, north: 35.492, east: 139.626 },
    { id: 'zone_west_kokudai_kamadai', south: 35.456, west: 139.578, north: 35.483, east: 139.602 },
    { id: 'zone_far_west_kawashima', south: 35.465, west: 139.566, north: 35.484, east: 139.582 },
  ];

  for (const z of extraZones) {
    const cacheFile = path.join(CACHE_DIR, `buildings_${z.id}.json`);
    const q = `[out:json][timeout:30];way["building"](${z.south},${z.west},${z.north},${z.east});out center;`;
    try {
      const data = await queryOverpass(q, cacheFile, z.id, { rounds: 1, timeoutMs: 32000 });
      for (const el of data.elements) {
        const key = `${el.type}:${el.id}`;
        if (!merged.has(key)) merged.set(key, el);
      }
    } catch (err) {
      console.warn(`[Overpass:buildings] Zone ${z.id} skipped (${err.message}), continuing with preloaded buildings.`);
    }
    await sleep(500);
  }

  console.log(`[Overpass:buildings] Total merged unique buildings: ${merged.size}`);
  return Array.from(merged.values());
}

function makeSpliceAnchor(waypoints, idx) {
  const n = waypoints.length;
  const p = waypoints[idx];
  const a = waypoints[Math.max(0, idx - 1)];
  const b = waypoints[Math.min(n - 1, idx + 1)];
  const dx = b.x - a.x;
  const dz = b.z - a.z;
  const len = Math.hypot(dx, dz) || 1;
  return {
    ...pointAttrFromH7(p),
    tx: dx / len,
    tz: dz / len,
  };
}

function interpolateTurnaroundElevation(turnPts, inPt, outPt, baseElev) {
  const y0 = inPt.y ?? 0;
  const y1 = outPt.y ?? 0;
  const e0 = inPt.elevation ?? baseElev + y0;
  const e1 = outPt.elevation ?? baseElev + y1;
  const n = turnPts.length;
  for (let i = 0; i < n; i++) {
    const t = i / Math.max(1, n - 1);
    turnPts[i].y = Number((y0 + (y1 - y0) * t).toFixed(3));
    turnPts[i].elevation = Number((e0 + (e1 - e0) * t).toFixed(2));
  }
}

function filterParallelSideRoadsForExport(sideRoads, wps, maxDistM = 12.0, parallelDotMin = 0.50) {
  if (!Array.isArray(sideRoads) || sideRoads.length === 0 || !Array.isArray(wps) || wps.length < 2) {
    return sideRoads || [];
  }
  const mainSegs = [];
  for (let i = 0; i < wps.length - 1; i++) {
    const a = wps[i];
    const b = wps[i + 1];
    const dx = b.x - a.x;
    const dz = b.z - a.z;
    const len = Math.hypot(dx, dz) || 1;
    mainSegs.push({ ax: a.x, az: a.z, bx: b.x, bz: b.z, tx: dx / len, tz: dz / len });
  }
  const out = [];
  for (const sr of sideRoads) {
    const pts = sr?.points;
    if (!pts || pts.length < 2) continue;
    let run = [];
    const flush = () => {
      if (run.length >= 2) out.push({ ...sr, points: run });
      run = [];
    };
    for (let k = 0; k < pts.length - 1; k++) {
      const a = pts[k];
      const b = pts[k + 1];
      const dx = b.x - a.x;
      const dz = b.z - a.z;
      const len = Math.hypot(dx, dz) || 1;
      const sx = dx / len;
      const sz = dz / len;
      const mx = (a.x + b.x) * 0.5;
      const mz = (a.z + b.z) * 0.5;
      let minMid = Infinity;
      let minA = Infinity;
      let minB = Infinity;
      let overlap = false;
      for (const s of mainSegs) {
        const dMid = pointToSegmentInfo(mx, mz, s.ax, s.az, s.bx, s.bz).dist;
        const dA = pointToSegmentInfo(a.x, a.z, s.ax, s.az, s.bx, s.bz).dist;
        const dB = pointToSegmentInfo(b.x, b.z, s.ax, s.az, s.bx, s.bz).dist;
        if (dMid < minMid) minMid = dMid;
        if (dA < minA) minA = dA;
        if (dB < minB) minB = dB;
        const absDot = Math.abs(sx * s.tx + sz * s.tz);
        if ((dMid <= maxDistM && absDot >= parallelDotMin) || (dMid <= 14.5 && absDot >= 0.72)) {
          overlap = true;
          break;
        }
      }
      if (overlap || (minA <= maxDistM && minB <= maxDistM && minMid <= maxDistM)) {
        flush();
      } else {
        if (run.length === 0) run.push(a);
        run.push(b);
      }
    }
    flush();
  }
  return out;
}

function mergeEnvironmentData(graph, wps, baseIntersections, h7SideRoads, usedWayIds, routeNodeIds, extractRanges) {
  const extraSideRoads = [];
  const mergedInts = [...baseIntersections];

  for (const range of extractRanges) {
    const env = extractSideRoadsAndIntersections(graph, wps, usedWayIds, routeNodeIds, range);
    for (const sr of env.sideRoads) {
      if (extraSideRoads.length < 140) extraSideRoads.push(sr);
    }
    for (const it of env.intersections) {
      const dup = mergedInts.some((e) => Math.hypot(e.x - it.x, e.z - it.z) < 55 && Math.abs(e.s - it.s) < 120);
      if (!dup) mergedInts.push(it);
    }
  }
  mergedInts.sort((a, b) => a.s - b.s);

  const combinedSideRoads = [...extraSideRoads];
  for (const sr of h7SideRoads || []) {
    if (combinedSideRoads.length >= 180) break;
    combinedSideRoads.push(sr);
  }
  const filteredSideRoads = filterParallelSideRoadsForExport(combinedSideRoads, wps);
  return { sideRoads: filteredSideRoads, intersections: mergedInts };
}

function countRibbonFolds(pts) {
  const tangents = computeSegmentTangents(pts);
  let folds = 0;
  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[i];
    const b = pts[i + 1];
    const ta = tangents[i];
    const tb = tangents[i + 1];
    const rxA = -ta.tz, rzA = ta.tx;
    const rxB = -tb.tz, rzB = tb.tx;
    const wA = (a.width || 10) * 0.5;
    const wB = (b.width || 10) * 0.5;
    for (const side of [-1, 1]) {
      const p0x = a.x + rxA * side * wA;
      const p0z = a.z + rzA * side * wA;
      const p1x = b.x + rxB * side * wB;
      const p1z = b.z + rzB * side * wB;
      if ((p1x - p0x) * ta.tx + (p1z - p0z) * ta.tz <= 0) folds++;
    }
  }
  return folds;
}

async function main() {
  const h7Out = JSON.parse(await fs.readFile(HAMA7_OUTBOUND_FILE, 'utf-8'));
  const h7In = JSON.parse(await fs.readFile(HAMA7_INBOUND_FILE, 'utf-8'));
  const SHARED_BASE_ELEV = Number(h7Out.meta?.baseElevation ?? 1.7);

  const roadQuery = `
    [out:json][timeout:60];
    (
      way["highway"~"^(trunk|primary|secondary|tertiary|unclassified|residential|trunk_link|primary_link|secondary_link|service)$"](${BBOX.south},${BBOX.west},${BBOX.north},${BBOX.east});
      node["highway"="bus_stop"](${BBOX.south},${BBOX.west},${BBOX.north},${BBOX.east});
      node["public_transport"="platform"](${BBOX.south},${BBOX.west},${BBOX.north},${BBOX.east});
      node["highway"="traffic_signals"](${BBOX.south},${BBOX.west},${BBOX.north},${BBOX.east});
      relation["route"="bus"]["ref"~"浜"](${BBOX.south},${BBOX.west},${BBOX.north},${BBOX.east});
    );
    (._;>;);
    out body;
  `;

  const roadData = await queryOverpass(
    roadQuery,
    path.join(CACHE_DIR, 'roads_multi.json'),
    'roads_multi'
  );
  const graph = buildRoadGraph(roadData.elements);
  console.log(
    `[Graph] Nodes: ${graph.nodes.size}, Ways: ${graph.ways.length}, BusStops: ${graph.busStops.length}, Signals: ${graph.trafficSignals.length}, BusRelations: ${graph.routeRelations.length}`
  );

  await fs.mkdir(OUT_ROUTES_DIR, { recursive: true });

  const builtRoutes = [];

  // =========================================================
  // 1) 浜1系統：横浜駅西口 ⇔ 西菅田団地（往路14停・復路14停）
  // =========================================================
  let h1OutStitched;
  let h1InStitched;
  let h1OutEnv;
  let h1InEnv;
  let h1NishiTurn;
  let h1OutApproachAnchor;
  {
    const spec = ROUTE_SPECS[0];
    const h1OutSlice = buildH7Slice(h7Out, 0, H7_OUT_KATAKURA_SPLICE);
    const h1OutAnchor = makeSpliceAnchor(h7Out.waypoints, H7_OUT_KATAKURA_SPLICE);
    const h1OutLeg = await buildCustomLeg(
      graph,
      ['minesawa_danchi', 'sanmaicho', 'hazawa_danchi', 'tosenji', 'sugeta_chu', 'sugeta_sho', 'nishi_sugeta'],
      { startAnchor: h1OutAnchor, allowService: true, baseElevation: SHARED_BASE_ELEV, trimEndM: 32 }
    );

    const h1InAnchor = makeSpliceAnchor(h7In.waypoints, H7_IN_KATAKURA_SPLICE);
    const h1InLeg = await buildCustomLeg(
      graph,
      ['nishi_sugeta', 'sugeta_sho', 'sugeta_chu', 'tosenji', 'hazawa_danchi', 'sanmaicho_in', 'minesawa_danchi'],
      { endAnchor: h1InAnchor, allowService: true, baseElevation: SHARED_BASE_ELEV, trimStartM: 32 }
    );

    const tNishiIn = computeSegmentTangents(h1OutLeg.wps).at(-1);
    const tNishiOut = computeSegmentTangents(h1InLeg.wps)[0];
    const nishiTurn = buildTurnaroundArc(h1OutLeg.wps.at(-1), tNishiIn, h1InLeg.wps[0], tNishiOut, {
      radius: 13.5,
      spacing: 6.0,
    });
    interpolateTurnaroundElevation(nishiTurn.pts, h1OutLeg.wps.at(-1), h1InLeg.wps[0], SHARED_BASE_ELEV);
    const nishiAnchor = resolveStopsList(graph, ['nishi_sugeta'])[0];
    const nishiEntryHalf = nishiTurn.pts.slice(0, nishiTurn.apexLocalIdx + 1).map((p) => ({ ...p }));
    const nishiExitHalf = nishiTurn.pts.slice(nishiTurn.apexLocalIdx).map((p) => ({ ...p }));
    h1NishiTurn = { entryHalf: nishiEntryHalf, exitHalf: nishiExitHalf };
    h1OutApproachAnchor = makeSpliceAnchor(h1OutLeg.wps, h1OutLeg.wps.length - 1);

    const outStitched = stitchRouteSegments(
      [
        {
          pts: h1OutSlice.pts,
          frozen: true,
          stops: h1OutSlice.stops,
          intersections: h1OutSlice.intersections,
        },
        {
          pts: h1OutLeg.wps,
          frozen: false,
          legStopsToProject: h1OutLeg.resolvedStops.slice(0, -1),
        },
        {
          pts: nishiEntryHalf,
          frozen: true,
          stops: [{ ...nishiAnchor, localWpIdx: nishiEntryHalf.length - 1, isFrozenH7: false }],
        },
      ],
      SHARED_BASE_ELEV
    );

    const h1InSlice = buildH7Slice(h7In, H7_IN_KATAKURA_SPLICE, h7In.waypoints.length - 1);
    const inStitched = stitchRouteSegments(
      [
        {
          pts: nishiExitHalf,
          frozen: true,
          stops: [{ ...nishiAnchor, localWpIdx: 0, isFrozenH7: false }],
        },
        {
          pts: h1InLeg.wps,
          frozen: false,
          legStopsToProject: h1InLeg.resolvedStops.slice(1),
        },
        {
          pts: h1InSlice.pts,
          frozen: true,
          stops: h1InSlice.stops,
          intersections: h1InSlice.intersections,
        },
      ],
      SHARED_BASE_ELEV
    );

    const usedIds = new Set([...h1OutLeg.usedWayIds, ...h1InLeg.usedWayIds]);
    const outEnv = mergeEnvironmentData(
      graph,
      outStitched.wps,
      outStitched.intersections,
      h7Out.sideRoads,
      usedIds,
      h1OutLeg.routeNodeIds,
      [{ indexStart: h1OutSlice.pts.length - 1, indexEnd: outStitched.wps.length - 1 }]
    );
    const inEnv = mergeEnvironmentData(
      graph,
      inStitched.wps,
      inStitched.intersections,
      h7In.sideRoads,
      usedIds,
      h1InLeg.routeNodeIds,
      [{ indexStart: 0, indexEnd: nishiExitHalf.length + h1InLeg.wps.length }]
    );

    h1OutStitched = outStitched;
    h1InStitched = inStitched;
    h1OutEnv = outEnv;
    h1InEnv = inEnv;

    console.log(
      `[浜1] out (${outStitched.wps.length} pts, ${outStitched.elevMeta.totalLength}m, ${outStitched.stops.length} stops, ${outEnv.intersections.filter((i) => i.hasSignal).length} sigs, folds=${countRibbonFolds(outStitched.wps)})`
    );
    console.log(
      `[浜1] in  (${inStitched.wps.length} pts, ${inStitched.elevMeta.totalLength}m, ${inStitched.stops.length} stops, ${inEnv.intersections.filter((i) => i.hasSignal).length} sigs, folds=${countRibbonFolds(inStitched.wps)})`
    );

    builtRoutes.push({
      spec,
      outWps: outStitched.wps,
      inWps: inStitched.wps,
      outElev: outStitched.elevMeta,
      inElev: inStitched.elevMeta,
      outStops: outStitched.stops,
      inStops: inStitched.stops,
      outEnv,
      inEnv,
    });
  }


  // =========================================================
  // 2) 浜10系統：横浜駅西口 ⇔ 横浜国立大学（国大循環28停 / 復路16停）
  // =========================================================
  {
    const spec = ROUTE_SPECS[1];
    const h10OutSlice = buildH7Slice(h7Out, 0, H7_OUT_PARK_SPLICE);
    const h10OutAnchor = makeSpliceAnchor(h7Out.waypoints, H7_OUT_PARK_SPLICE);
    const h10LegOut = await buildCustomLeg(
      graph,
      ['mitsuzawa_nishimachi', 'okazawa_shita', 'okazawacho', 'ynu_seimon', 'kokudai_chuo', 'kokudai_kita', 'kokudai_nishi'],
      { startAnchor: h10OutAnchor, allowService: true, baseElevation: SHARED_BASE_ELEV, trimEndM: 14.0 }
    );

    const h10InAnchor = makeSpliceAnchor(h7In.waypoints, H7_IN_PARK_SPLICE);
    const h10LegIn = await buildCustomLeg(
      graph,
      [
        'kokudai_nishi',
        'kokudai_kita',
        'kokudai_chuo',
        'daigaku_kaikan',
        'kokudai_nanmon',
        'tokiwadai_jutaku',
        'yokohama_shindo',
        'okazawacho',
        'okazawa_shita',
        'mitsuzawa_nishimachi',
      ],
      { endAnchor: h10InAnchor, allowService: true, baseElevation: SHARED_BASE_ELEV, trimStartM: 14.0 }
    );

    const tOutLast = computeSegmentTangents(h10LegOut.wps).at(-1);
    const tInFirst = computeSegmentTangents(h10LegIn.wps)[0];
    const kokudaiTurn = buildTurnaroundArc(h10LegOut.wps.at(-1), tOutLast, h10LegIn.wps[0], tInFirst, {
      radius: 14.0,
      spacing: 6.0,
    });
    interpolateTurnaroundElevation(kokudaiTurn.pts, h10LegOut.wps.at(-1), h10LegIn.wps[0], SHARED_BASE_ELEV);

    const kokudaiNishiAnchor = resolveStopsList(graph, ['kokudai_nishi'])[0];
    const kokudaiNishiStopLoop = {
      ...kokudaiNishiAnchor,
      localWpIdx: kokudaiTurn.apexLocalIdx,
      isFrozenH7: false,
    };

    const h10InSlice = buildH7Slice(h7In, H7_IN_PARK_SPLICE, h7In.waypoints.length - 1);

    const outStitched = stitchRouteSegments(
      [
        {
          pts: h10OutSlice.pts,
          frozen: true,
          stops: h10OutSlice.stops,
          intersections: h10OutSlice.intersections,
        },
        {
          pts: h10LegOut.wps,
          frozen: false,
          legStopsToProject: h10LegOut.resolvedStops.slice(0, 6), // 三ツ沢西町..国大北 (6停)
        },
        {
          pts: kokudaiTurn.pts,
          frozen: false,
          stops: [kokudaiNishiStopLoop], // 国大西 (1停)
        },
        {
          pts: h10LegIn.wps,
          frozen: false,
          legStopsToProject: h10LegIn.resolvedStops.slice(1), // 国大北..三ツ沢西町 (9停)
        },
        {
          pts: h10InSlice.pts,
          frozen: true,
          stops: h10InSlice.stops,
          intersections: h10InSlice.intersections,
        },
      ],
      SHARED_BASE_ELEV
    );

    // 浜10 復路（国大西 → 横浜駅西口、全16停）：ロータリー頂点の少し手前から開始し、国大西停車枠＋進行方向正立で発車
    const leadIdx = Math.max(0, kokudaiTurn.apexLocalIdx - 2);
    const inStartTurnPts = kokudaiTurn.pts.slice(leadIdx);
    const kokudaiNishiOriginStop = {
      ...kokudaiNishiAnchor,
      localWpIdx: kokudaiTurn.apexLocalIdx - leadIdx,
      isFrozenH7: false,
    };

    const inStitched = stitchRouteSegments(
      [
        {
          pts: inStartTurnPts,
          frozen: false,
          stops: [kokudaiNishiOriginStop], // 国大西 (1停)
        },
        {
          pts: h10LegIn.wps,
          frozen: false,
          legStopsToProject: h10LegIn.resolvedStops.slice(1), // 国大北..三ツ沢西町 (9停)
        },
        {
          pts: h10InSlice.pts,
          frozen: true,
          stops: h10InSlice.stops,
          intersections: h10InSlice.intersections,
        },
      ],
      SHARED_BASE_ELEV
    );

    const usedIds = new Set([...h10LegOut.usedWayIds, ...h10LegIn.usedWayIds]);
    const h10OutLoopStart = h10OutSlice.pts.length - 1;
    const h10OutLoopEnd = h10OutLoopStart + h10LegOut.wps.length + kokudaiTurn.pts.length + h10LegIn.wps.length;
    const outEnv = mergeEnvironmentData(
      graph,
      outStitched.wps,
      outStitched.intersections,
      [...(h7Out.sideRoads || []), ...(h7In.sideRoads || [])],
      usedIds,
      new Set([...h10LegOut.routeNodeIds, ...h10LegIn.routeNodeIds]),
      [{ indexStart: h10OutLoopStart, indexEnd: h10OutLoopEnd }]
    );
    const inEnv = mergeEnvironmentData(
      graph,
      inStitched.wps,
      inStitched.intersections,
      h7In.sideRoads,
      usedIds,
      h10LegIn.routeNodeIds,
      [{ indexStart: 0, indexEnd: inStartTurnPts.length + h10LegIn.wps.length }]
    );

    console.log(
      `[浜10] out (${outStitched.wps.length} pts, ${outStitched.elevMeta.totalLength}m, ${outStitched.stops.length} stops, ${outEnv.intersections.filter((i) => i.hasSignal).length} sigs, folds=${countRibbonFolds(outStitched.wps)})`
    );
    console.log(
      `[浜10] in  (${inStitched.wps.length} pts, ${inStitched.elevMeta.totalLength}m, ${inStitched.stops.length} stops, ${inEnv.intersections.filter((i) => i.hasSignal).length} sigs, folds=${countRibbonFolds(inStitched.wps)})`
    );

    builtRoutes.push({
      spec,
      outWps: outStitched.wps,
      inWps: inStitched.wps,
      outElev: outStitched.elevMeta,
      inElev: inStitched.elevMeta,
      outStops: outStitched.stops,
      inStops: inStitched.stops,
      outEnv,
      inEnv,
    });
  }


  // =========================================================
  // 3) 浜11系統：横浜駅西口 ⇔ 上星川駅（往路17停・復路19停 中央病院経由）
  // =========================================================
  let h11OutStitched;
  let h11InStitched;
  let h11OutEnv;
  let h11InEnv;
  {
    const spec = ROUTE_SPECS[2];
    const h11OutSlice = buildH7Slice(h7Out, 0, H7_OUT_PARK_SPLICE);
    const h11OutAnchor = makeSpliceAnchor(h7Out.waypoints, H7_OUT_PARK_SPLICE);
    const h11OutLeg = await buildCustomLeg(
      graph,
      [
        'mitsuzawa_nishimachi',
        'minesawacho',
        'mitsuzawa_ike',
        'hijirigaoka',
        'nishi_kamadai',
        'kamadai_1',
        'kamadai_2',
        'kamadai_3',
        'tokiwaen_iriguchi',
        'hodogaya_chu',
        'kamihoshikawa_eki',
      ],
      { startAnchor: h11OutAnchor, allowService: true, baseElevation: SHARED_BASE_ELEV }
    );
    const outStitched = stitchRouteSegments(
      [
        {
          pts: h11OutSlice.pts,
          frozen: true,
          stops: h11OutSlice.stops,
          intersections: h11OutSlice.intersections,
        },
        {
          pts: h11OutLeg.wps,
          frozen: false,
          legStopsToProject: h11OutLeg.resolvedStops,
        },
      ],
      SHARED_BASE_ELEV
    );

    // 浜11復路：上星川駅 → 病院アクセス路(5/19 釜台住宅第2：病院側へ+18m千鳥) → 横浜保土ケ谷中央病院 → 戻りアクセス路(7/19 釜台住宅第2：対面) → 横浜駅西口
    const h11InAnchor = makeSpliceAnchor(h7In.waypoints, H7_IN_PARK_SPLICE);
    const h11LegToHosp = await buildCustomLeg(
      graph,
      ['kamihoshikawa_eki', 'hodogaya_chu', 'tokiwaen_iriguchi', 'kamadai_3', 'kamadai_2_pre', 'hodogaya_hospital'],
      { allowService: true, baseElevation: SHARED_BASE_ELEV, trimEndM: 14.0 }
    );

    // 病院末尾から遡って大池道路とのT字分岐 (x <= -3280 の開始点) を特定し、往復同一中心線にする
    let toHospStemStart = h11LegToHosp.wps.length - 1;
    while (toHospStemStart > 2 && h11LegToHosp.wps[toHospStemStart].x <= -3280) {
      toHospStemStart--;
    }
    toHospStemStart = Math.min(h11LegToHosp.wps.length - 3, toHospStemStart + 1);
    const stemPts = h11LegToHosp.wps.slice(toHospStemStart);
    const returnStemWps = [...stemPts].reverse().map((p) => ({ ...p }));

    // 対面・約18m千鳥配置の釜台住宅第2アンカーを単一アクセス路直線部（T字分岐から十分離れた位置）に算出
    const fromIdxOnStem = Math.min(stemPts.length - 6, Math.max(3, 5)); // T字分岐から ~30m 西
    const toIdxOnStem = Math.min(stemPts.length - 3, fromIdxOnStem + 3); // さらに病院側(進行方向)へ +18m 先
    const toStemPt = stemPts[toIdxOnStem];
    const fromStemPt = stemPts[fromIdxOnStem];
    const kamadai2ToHospStop = {
      ...STOP_ANCHORS.kamadai_2,
      lat: toStemPt.lat,
      lon: toStemPt.lon,
      exactCoord: true,
      matchedOsm: true,
    };
    const kamadai2FromHospStop = {
      ...STOP_ANCHORS.kamadai_2,
      lat: fromStemPt.lat,
      lon: fromStemPt.lon,
      exactCoord: true,
      matchedOsm: true,
    };

    // 戻りルートは 大池道路T字交差点北側 (-3269.5, -727.3) → kamadai_1 へ素直に北進
    const h11MainStartAnchor = {
      x: -3269.5,
      z: -727.3,
      lat: 35.47233,
      lon: 139.58494,
      width: 8.5,
      lanes: 2,
      roadName: '大池道路',
      highway: 'tertiary',
      isBridge: false,
      layer: 0,
    };
    const h11LegMainReturn = await buildCustomLeg(
      graph,
      ['kamadai_1', 'nishi_kamadai', 'hijirigaoka', 'mitsuzawa_ike', 'minesawacho', 'mitsuzawa_nishimachi'],
      {
        startAnchor: h11MainStartAnchor,
        endAnchor: h11InAnchor,
        allowService: true,
        baseElevation: SHARED_BASE_ELEV,
      }
    );

    const tHospIn = computeSegmentTangents(h11LegToHosp.wps).at(-1);
    const tHospOut = computeSegmentTangents(returnStemWps)[0];
    const hospTurn = buildTurnaroundArc(h11LegToHosp.wps.at(-1), tHospIn, returnStemWps[0], tHospOut, {
      radius: 13.5,
      spacing: 6.0,
    });
    interpolateTurnaroundElevation(hospTurn.pts, h11LegToHosp.wps.at(-1), returnStemWps[0], SHARED_BASE_ELEV);

    const hospAnchor = resolveStopsList(graph, ['hodogaya_hospital'])[0];
    const hospStop = {
      ...hospAnchor,
      localWpIdx: hospTurn.apexLocalIdx,
      isFrozenH7: false,
    };

    const h11InSlice = buildH7Slice(h7In, H7_IN_PARK_SPLICE, h7In.waypoints.length - 1);
    const inStitched = stitchRouteSegments(
      [
        {
          pts: h11LegToHosp.wps,
          frozen: false,
          legStopsToProject: [...h11LegToHosp.resolvedStops.slice(0, 4), kamadai2ToHospStop], // 上星川駅..釜台住宅第3, 釜台住宅第2(5/19 病院行き)
        },
        {
          pts: hospTurn.pts,
          frozen: false,
          stops: [hospStop], // 横浜保土ケ谷中央病院 (6/19)
        },
        {
          pts: returnStemWps,
          frozen: false,
          legStopsToProject: [kamadai2FromHospStop], // 釜台住宅第2(7/19 病院発 対面)
        },
        {
          pts: h11LegMainReturn.wps,
          frozen: false,
          legStopsToProject: h11LegMainReturn.resolvedStops, // 釜台住宅第1..三ツ沢西町 (6停)
        },
        {
          pts: h11InSlice.pts,
          frozen: true,
          stops: h11InSlice.stops,
          intersections: h11InSlice.intersections,
        },
      ],
      SHARED_BASE_ELEV
    );

    const usedIds = new Set([...h11OutLeg.usedWayIds, ...h11LegToHosp.usedWayIds, ...h11LegMainReturn.usedWayIds]);
    const outEnv = mergeEnvironmentData(
      graph,
      outStitched.wps,
      outStitched.intersections,
      h7Out.sideRoads,
      usedIds,
      h11OutLeg.routeNodeIds,
      [{ indexStart: h11OutSlice.pts.length - 1, indexEnd: outStitched.wps.length - 1 }]
    );
    const inNewEnd = h11LegToHosp.wps.length + hospTurn.pts.length + returnStemWps.length + h11LegMainReturn.wps.length;
    const inEnv = mergeEnvironmentData(
      graph,
      inStitched.wps,
      inStitched.intersections,
      h7In.sideRoads,
      usedIds,
      new Set([...h11LegToHosp.routeNodeIds, ...h11LegMainReturn.routeNodeIds]),
      [{ indexStart: 0, indexEnd: inNewEnd }]
    );

    h11OutStitched = outStitched;
    h11InStitched = inStitched;
    h11OutEnv = outEnv;
    h11InEnv = inEnv;

    console.log(
      `[浜11] out (${outStitched.wps.length} pts, ${outStitched.elevMeta.totalLength}m, ${outStitched.stops.length} stops, ${outEnv.intersections.filter((i) => i.hasSignal).length} sigs, folds=${countRibbonFolds(outStitched.wps)})`
    );
    console.log(
      `[浜11] in  (${inStitched.wps.length} pts, ${inStitched.elevMeta.totalLength}m, ${inStitched.stops.length} stops, ${inEnv.intersections.filter((i) => i.hasSignal).length} sigs, folds=${countRibbonFolds(inStitched.wps)})`
    );

    builtRoutes.push({
      spec,
      outWps: outStitched.wps,
      inWps: inStitched.wps,
      outElev: outStitched.elevMeta,
      inElev: inStitched.elevMeta,
      outStops: outStitched.stops,
      inStops: inStitched.stops,
      outEnv,
      inEnv,
    });
  }


  const buildStitchedSlice = (stitched, intersections, startWp, endWpInclusive) => {
    const pts = stitched.wps.slice(startWp, endWpInclusive + 1).map((p) => {
      const [lat, lon] = xzToLatLon(p.x, p.z);
      return { ...p, lat, lon };
    });
    const stops = stitched.stops
      .filter((st) => st.waypointIndex >= startWp && st.waypointIndex <= endWpInclusive)
      .map((st) => ({ ...st, localWpIdx: st.waypointIndex - startWp, isFrozenH7: true }));
    const slicedInts = (intersections || [])
      .filter((it) => it.waypointIndex >= startWp && it.waypointIndex <= endWpInclusive)
      .map((it) => ({ ...it, localWpIdx: it.waypointIndex - startWp, isFrozenH7: true }));
    return { pts, stops, intersections: slicedInts };
  };

  // =========================================================
  // 4) 浜13系統：横浜駅西口 ⇔ 上星川駅（羽沢経由・往路17停・復路17停）
  //    OSMバス路線リレーション（rel 11641041 / 11641040）から片倉町入口以西を再構築
  // =========================================================
  {
    const spec = ROUTE_SPECS[3];
    const h13OutSlice = buildH7Slice(h7Out, 0, H7_OUT_KATAKURA_SPLICE);
    const h13OutAnchor = makeSpliceAnchor(h7Out.waypoints, H7_OUT_KATAKURA_SPLICE);
    const h13OutLeg = await buildLegFromOsmRelation(
      graph,
      11641041,
      ['minesawa_danchi', 'sanmaicho', 'hazawa', 'shorenji', 'sakashita', 'shichirizeki', 'ikenoyato', 'kawashima_jutaku', 'sugiyama_jinja', 'kamihoshikawa_eki'],
      { startAnchor: h13OutAnchor, allowService: true, baseElevation: SHARED_BASE_ELEV }
    );
    const outStitched = stitchRouteSegments(
      [
        {
          pts: h13OutSlice.pts,
          frozen: true,
          stops: h13OutSlice.stops,
          intersections: h13OutSlice.intersections,
        },
        {
          pts: h13OutLeg.wps,
          frozen: false,
          legStopsToProject: h13OutLeg.resolvedStops,
        },
      ],
      SHARED_BASE_ELEV
    );

    const h13InAnchor = makeSpliceAnchor(h7In.waypoints, H7_IN_KATAKURA_SPLICE);
    const h13InLeg = await buildLegFromOsmRelation(
      graph,
      11641040,
      ['kamihoshikawa_eki', 'sugiyama_jinja', 'kawashima_jutaku', 'ikenoyato', 'shichirizeki', 'sakashita', 'shorenji', 'hazawa', 'sanmaicho_in', 'minesawa_danchi'],
      { endAnchor: h13InAnchor, useEndTangentGuide: true, allowService: true, baseElevation: SHARED_BASE_ELEV }
    );
    const h13InSlice = buildH7Slice(h7In, H7_IN_KATAKURA_SPLICE, h7In.waypoints.length - 1);
    const inStitched = stitchRouteSegments(
      [
        {
          pts: h13InLeg.wps,
          frozen: false,
          legStopsToProject: h13InLeg.resolvedStops,
        },
        {
          pts: h13InSlice.pts,
          frozen: true,
          stops: h13InSlice.stops,
          intersections: h13InSlice.intersections,
        },
      ],
      SHARED_BASE_ELEV
    );

    const usedIds = new Set([...h13OutLeg.usedWayIds, ...h13InLeg.usedWayIds]);
    const outEnv = mergeEnvironmentData(
      graph,
      outStitched.wps,
      outStitched.intersections,
      h7Out.sideRoads,
      usedIds,
      h13OutLeg.routeNodeIds,
      [{ indexStart: h13OutSlice.pts.length - 1, indexEnd: outStitched.wps.length - 1 }]
    );
    const inEnv = mergeEnvironmentData(
      graph,
      inStitched.wps,
      inStitched.intersections,
      h7In.sideRoads,
      usedIds,
      h13InLeg.routeNodeIds,
      [{ indexStart: 0, indexEnd: h13InLeg.wps.length }]
    );

    console.log(
      `[浜13] out (${outStitched.wps.length} pts, ${outStitched.elevMeta.totalLength}m, ${outStitched.stops.length} stops, ${outEnv.intersections.filter((i) => i.hasSignal).length} sigs, folds=${countRibbonFolds(outStitched.wps)})`
    );
    console.log(
      `[浜13] in  (${inStitched.wps.length} pts, ${inStitched.elevMeta.totalLength}m, ${inStitched.stops.length} stops, ${inEnv.intersections.filter((i) => i.hasSignal).length} sigs, folds=${countRibbonFolds(inStitched.wps)})`
    );

    builtRoutes.push({
      spec,
      outWps: outStitched.wps,
      inWps: inStitched.wps,
      outElev: outStitched.elevMeta,
      inElev: inStitched.elevMeta,
      outStops: outStitched.stops,
      inStops: inStitched.stops,
      outEnv,
      inEnv,
    });
  }


  // =========================================================
  // 5) 浜83系統：横浜駅西口 ⇔ 上菅田東部公園（往路16停・復路16停）
  // =========================================================
  {
    const spec = ROUTE_SPECS[4];
    const tosenjiOutStop = h1OutStitched.stops.find((s) => s.name === '東泉寺前');
    const h83OutSpliceIdx = Math.min(h1OutStitched.wps.length - 1, tosenjiOutStop.waypointIndex + 4);
    const h83OutSlice = buildStitchedSlice(h1OutStitched, h1OutEnv.intersections, 0, h83OutSpliceIdx);
    const h83OutAnchor = makeSpliceAnchor(h1OutStitched.wps, h83OutSpliceIdx);
    const h83OutLeg = await buildCustomLeg(
      graph,
      ['hazawa_aihara', 'shakado', 'hazawa_yochien', 'jinbozakai', 'kamisugeta_tobu_park'],
      { startAnchor: h83OutAnchor, allowService: true, baseElevation: SHARED_BASE_ELEV }
    );
    const outStitched = stitchRouteSegments(
      [
        {
          pts: h83OutSlice.pts,
          frozen: true,
          stops: h83OutSlice.stops,
          intersections: h83OutSlice.intersections,
        },
        {
          pts: h83OutLeg.wps,
          frozen: false,
          legStopsToProject: h83OutLeg.resolvedStops,
        },
      ],
      SHARED_BASE_ELEV
    );

    const tosenjiInStop = h1InStitched.stops.find((s) => s.name === '東泉寺前');
    const h83InSpliceIdx = Math.max(0, tosenjiInStop.waypointIndex - 4);
    const h83InAnchor = makeSpliceAnchor(h1InStitched.wps, h83InSpliceIdx);
    const h83InLeg = await buildCustomLeg(
      graph,
      ['kamisugeta_tobu_park', 'jinbozakai', 'hazawa_yochien', 'shakado', 'hazawa_aihara'],
      { endAnchor: h83InAnchor, allowService: true, baseElevation: SHARED_BASE_ELEV }
    );
    const h83InSlice = buildStitchedSlice(
      h1InStitched,
      h1InEnv.intersections,
      h83InSpliceIdx,
      h1InStitched.wps.length - 1
    );
    const inStitched = stitchRouteSegments(
      [
        {
          pts: h83InLeg.wps,
          frozen: false,
          legStopsToProject: h83InLeg.resolvedStops,
        },
        {
          pts: h83InSlice.pts,
          frozen: true,
          stops: h83InSlice.stops,
          intersections: h83InSlice.intersections,
        },
      ],
      SHARED_BASE_ELEV
    );

    const usedIds = new Set([...h83OutLeg.usedWayIds, ...h83InLeg.usedWayIds]);
    const outEnv = mergeEnvironmentData(
      graph,
      outStitched.wps,
      outStitched.intersections,
      h1OutEnv.sideRoads,
      usedIds,
      h83OutLeg.routeNodeIds,
      [{ indexStart: h83OutSlice.pts.length - 1, indexEnd: outStitched.wps.length - 1 }]
    );
    const inEnv = mergeEnvironmentData(
      graph,
      inStitched.wps,
      inStitched.intersections,
      h1InEnv.sideRoads,
      usedIds,
      h83InLeg.routeNodeIds,
      [{ indexStart: 0, indexEnd: h83InLeg.wps.length }]
    );

    console.log(
      `[浜83] out (${outStitched.wps.length} pts, ${outStitched.elevMeta.totalLength}m, ${outStitched.stops.length} stops, ${outEnv.intersections.filter((i) => i.hasSignal).length} sigs, folds=${countRibbonFolds(outStitched.wps)})`
    );
    console.log(
      `[浜83] in  (${inStitched.wps.length} pts, ${inStitched.elevMeta.totalLength}m, ${inStitched.stops.length} stops, ${inEnv.intersections.filter((i) => i.hasSignal).length} sigs, folds=${countRibbonFolds(inStitched.wps)})`
    );

    builtRoutes.push({
      spec,
      outWps: outStitched.wps,
      inWps: inStitched.wps,
      outElev: outStitched.elevMeta,
      inElev: inStitched.elevMeta,
      outStops: outStitched.stops,
      inStops: inStitched.stops,
      outEnv,
      inEnv,
    });
  }

  // =========================================================
  // 6) 浜11（区間便）：横浜駅西口 ⇔ 釜台住宅第3（往路14停・復路16停）
  //    構築済み浜11のデータをスライスして作成（病院ループ＆対面千鳥配置を継承）
  // =========================================================
  {
    const spec = ROUTE_SPECS[5];
    const sliceDirection = (stitched, env, startWp, endWpInclusive, minStopIdx, maxStopIdx) => {
      const slicedWps = stitched.wps.slice(startWp, endWpInclusive + 1).map((p) => ({ ...p }));
      const baseS = slicedWps[0]?.s || 0;
      let minE = Infinity;
      let maxE = -Infinity;
      for (const wp of slicedWps) {
        wp.s = Number(((wp.s || 0) - baseS).toFixed(2));
        const el = Number.isFinite(wp.elevation) ? wp.elevation : SHARED_BASE_ELEV + (wp.y || 0);
        if (el < minE) minE = el;
        if (el > maxE) maxE = el;
      }
      const slicedStops = stitched.stops
        .filter((st, idx) => idx >= minStopIdx && idx <= maxStopIdx)
        .map((st) => {
          const newIdx = Math.max(0, Math.min(slicedWps.length - 1, st.waypointIndex - startWp));
          return {
            ...st,
            waypointIndex: newIdx,
            s: slicedWps[newIdx].s,
          };
        });
      const slicedInts = (env.intersections || [])
        .filter((it) => it.waypointIndex >= startWp && it.waypointIndex <= endWpInclusive)
        .map((it) => {
          const newIdx = Math.max(0, Math.min(slicedWps.length - 1, it.waypointIndex - startWp));
          return {
            ...it,
            waypointIndex: newIdx,
            s: slicedWps[newIdx].s,
          };
        });
      const filteredSr = filterParallelSideRoadsForExport(env.sideRoads, slicedWps);
      return {
        wps: slicedWps,
        stops: slicedStops,
        env: { sideRoads: filteredSr, intersections: slicedInts },
        elevMeta: {
          baseElevation: Number(SHARED_BASE_ELEV.toFixed(2)),
          minElevation: Number(minE.toFixed(2)),
          maxElevation: Number(maxE.toFixed(2)),
          totalLength: slicedWps[slicedWps.length - 1]?.s || 0,
        },
      };
    };

    const k3OutIdx = h11OutStitched.stops.findIndex((s) => s.name === '釜台住宅第3');
    const outEndWp = Math.min(h11OutStitched.wps.length - 1, h11OutStitched.stops[k3OutIdx].waypointIndex + 4);
    const outSliced = sliceDirection(h11OutStitched, h11OutEnv, 0, outEndWp, 0, k3OutIdx);

    const k3InIdx = h11InStitched.stops.findIndex((s) => s.name === '釜台住宅第3');
    const inStartWp = Math.max(0, h11InStitched.stops[k3InIdx].waypointIndex - 2);
    const inSliced = sliceDirection(
      h11InStitched,
      h11InEnv,
      inStartWp,
      h11InStitched.wps.length - 1,
      k3InIdx,
      h11InStitched.stops.length - 1
    );

    console.log(
      `[浜11区間] out (${outSliced.wps.length} pts, ${outSliced.elevMeta.totalLength}m, ${outSliced.stops.length} stops, ${outSliced.env.intersections.filter((i) => i.hasSignal).length} sigs, folds=${countRibbonFolds(outSliced.wps)})`
    );
    console.log(
      `[浜11区間] in  (${inSliced.wps.length} pts, ${inSliced.elevMeta.totalLength}m, ${inSliced.stops.length} stops, ${inSliced.env.intersections.filter((i) => i.hasSignal).length} sigs, folds=${countRibbonFolds(inSliced.wps)})`
    );

    builtRoutes.push({
      spec,
      outWps: outSliced.wps,
      inWps: inSliced.wps,
      outElev: outSliced.elevMeta,
      inElev: inSliced.elevMeta,
      outStops: outSliced.stops,
      inStops: inSliced.stops,
      outEnv: outSliced.env,
      inEnv: inSliced.env,
    });
  }

  // =========================================================
  // 7) 浜1（小机系統）：横浜駅西口 ⇔ 小机駅（往路22停・復路22停）
  //    既存浜1（1〜14停 西菅田団地）の先を小机駅まで延長
  // =========================================================
  let h1KozOutStitched;
  let h1KozInStitched;
  let h1KozOutEnv;
  let h1KozInEnv;
  {
    const spec = ROUTE_SPECS[6];
    const h1KozOutSlice = buildStitchedSlice(
      h1OutStitched,
      h1OutEnv.intersections,
      0,
      h1OutStitched.wps.length - 1
    );
    const nishiExitArc = h1NishiTurn.exitHalf.slice(1).map((p) => ({ ...p }));
    const h1KozOutAnchor = makeSpliceAnchor(nishiExitArc, nishiExitArc.length - 1);
    const h1KozOutLeg = await buildCustomLeg(
      graph,
      ['sugeta_undojo', 'ogawabashi', 'dorohi', 'sugeta_heights', 'shiroyama_chu', 'sengokuji', 'kozukue_tsuji', 'kozukue_eki'],
      { startAnchor: h1KozOutAnchor, allowService: true, baseElevation: SHARED_BASE_ELEV }
    );
    const outStitched = stitchRouteSegments(
      [
        {
          pts: h1KozOutSlice.pts,
          frozen: true,
          stops: h1KozOutSlice.stops,
          intersections: h1KozOutSlice.intersections,
        },
        {
          pts: nishiExitArc,
          frozen: true,
        },
        {
          pts: h1KozOutLeg.wps,
          frozen: false,
          legStopsToProject: h1KozOutLeg.resolvedStops,
        },
      ],
      SHARED_BASE_ELEV
    );

    const h1KozInAnchor = h1OutApproachAnchor;
    const h1KozInLeg = await buildCustomLeg(
      graph,
      ['kozukue_eki', 'kozukue_tsuji', 'sengokuji', 'shiroyama_chu', 'sugeta_heights', 'dorohi', 'ogawabashi', 'sugeta_undojo'],
      { endAnchor: h1KozInAnchor, useEndTangentGuide: true, allowService: true, baseElevation: SHARED_BASE_ELEV }
    );
    const nishiEntryArc = h1NishiTurn.entryHalf.slice(0, h1NishiTurn.entryHalf.length - 1).map((p) => ({ ...p }));
    const h1KozInSlice = buildStitchedSlice(
      h1InStitched,
      h1InEnv.intersections,
      0,
      h1InStitched.wps.length - 1
    );
    const inStitched = stitchRouteSegments(
      [
        {
          pts: h1KozInLeg.wps,
          frozen: false,
          legStopsToProject: h1KozInLeg.resolvedStops,
        },
        {
          pts: nishiEntryArc,
          frozen: true,
        },
        {
          pts: h1KozInSlice.pts,
          frozen: true,
          stops: h1KozInSlice.stops,
          intersections: h1KozInSlice.intersections,
        },
      ],
      SHARED_BASE_ELEV
    );

    const usedIds = new Set([...h1KozOutLeg.usedWayIds, ...h1KozInLeg.usedWayIds]);
    const outEnv = mergeEnvironmentData(
      graph,
      outStitched.wps,
      outStitched.intersections,
      h1OutEnv.sideRoads,
      usedIds,
      h1KozOutLeg.routeNodeIds,
      [{ indexStart: h1KozOutSlice.pts.length - 1, indexEnd: outStitched.wps.length - 1 }]
    );
    const inEnv = mergeEnvironmentData(
      graph,
      inStitched.wps,
      inStitched.intersections,
      h1InEnv.sideRoads,
      usedIds,
      h1KozInLeg.routeNodeIds,
      [{ indexStart: 0, indexEnd: h1KozInLeg.wps.length + nishiEntryArc.length }]
    );

    h1KozOutStitched = outStitched;
    h1KozInStitched = inStitched;
    h1KozOutEnv = outEnv;
    h1KozInEnv = inEnv;

    console.log(
      `[浜1小机] out (${outStitched.wps.length} pts, ${outStitched.elevMeta.totalLength}m, ${outStitched.stops.length} stops, ${outEnv.intersections.filter((i) => i.hasSignal).length} sigs, folds=${countRibbonFolds(outStitched.wps)})`
    );
    console.log(
      `[浜1小机] in  (${inStitched.wps.length} pts, ${inStitched.elevMeta.totalLength}m, ${inStitched.stops.length} stops, ${inEnv.intersections.filter((i) => i.hasSignal).length} sigs, folds=${countRibbonFolds(inStitched.wps)})`
    );

    builtRoutes.push({
      spec,
      outWps: outStitched.wps,
      inWps: inStitched.wps,
      outElev: outStitched.elevMeta,
      inElev: inStitched.elevMeta,
      outStops: outStitched.stops,
      inStops: inStitched.stops,
      outEnv,
      inEnv,
    });
  }

  // =========================================================
  // 8) 浜1（新横浜系統）：横浜駅西口 ⇔ 新横浜駅（往路25停・復路25停）
  //    上記 浜1（小机系統 1〜22停）の先を鳥山・又口橋経由で新横浜駅まで延長
  // =========================================================
  {
    const spec = ROUTE_SPECS[7];
    const h1ShinOutSlice = buildStitchedSlice(
      h1KozOutStitched,
      h1KozOutEnv.intersections,
      0,
      h1KozOutStitched.wps.length - 1
    );
    const h1ShinOutAnchor = makeSpliceAnchor(h1KozOutStitched.wps, h1KozOutStitched.wps.length - 1);
    const h1ShinOutLeg = await buildCustomLeg(
      graph,
      ['toriyama', 'mataguchibashi', 'shinyokohama_eki'],
      { startAnchor: h1ShinOutAnchor, allowService: true, baseElevation: SHARED_BASE_ELEV }
    );
    const outStitched = stitchRouteSegments(
      [
        {
          pts: h1ShinOutSlice.pts,
          frozen: true,
          stops: h1ShinOutSlice.stops,
          intersections: h1ShinOutSlice.intersections,
        },
        {
          pts: h1ShinOutLeg.wps,
          frozen: false,
          legStopsToProject: h1ShinOutLeg.resolvedStops,
        },
      ],
      SHARED_BASE_ELEV
    );

    const h1ShinInAnchor = makeSpliceAnchor(h1KozInStitched.wps, 0);
    const h1ShinInLeg = await buildCustomLeg(
      graph,
      ['shinyokohama_eki', 'mataguchibashi', 'toriyama'],
      { endAnchor: h1ShinInAnchor, useEndTangentGuide: true, allowService: true, baseElevation: SHARED_BASE_ELEV }
    );
    const h1ShinInSlice = buildStitchedSlice(
      h1KozInStitched,
      h1KozInEnv.intersections,
      0,
      h1KozInStitched.wps.length - 1
    );
    const inStitched = stitchRouteSegments(
      [
        {
          pts: h1ShinInLeg.wps,
          frozen: false,
          legStopsToProject: h1ShinInLeg.resolvedStops,
        },
        {
          pts: h1ShinInSlice.pts,
          frozen: true,
          stops: h1ShinInSlice.stops,
          intersections: h1ShinInSlice.intersections,
        },
      ],
      SHARED_BASE_ELEV
    );

    const usedIds = new Set([...h1ShinOutLeg.usedWayIds, ...h1ShinInLeg.usedWayIds]);
    const outEnv = mergeEnvironmentData(
      graph,
      outStitched.wps,
      outStitched.intersections,
      h1KozOutEnv.sideRoads,
      usedIds,
      h1ShinOutLeg.routeNodeIds,
      [{ indexStart: h1ShinOutSlice.pts.length - 1, indexEnd: outStitched.wps.length - 1 }]
    );
    const inEnv = mergeEnvironmentData(
      graph,
      inStitched.wps,
      inStitched.intersections,
      h1KozInEnv.sideRoads,
      usedIds,
      h1ShinInLeg.routeNodeIds,
      [{ indexStart: 0, indexEnd: h1ShinInLeg.wps.length }]
    );

    console.log(
      `[浜1新横] out (${outStitched.wps.length} pts, ${outStitched.elevMeta.totalLength}m, ${outStitched.stops.length} stops, ${outEnv.intersections.filter((i) => i.hasSignal).length} sigs, folds=${countRibbonFolds(outStitched.wps)})`
    );
    console.log(
      `[浜1新横] in  (${inStitched.wps.length} pts, ${inStitched.elevMeta.totalLength}m, ${inStitched.stops.length} stops, ${inEnv.intersections.filter((i) => i.hasSignal).length} sigs, folds=${countRibbonFolds(inStitched.wps)})`
    );

    builtRoutes.push({
      spec,
      outWps: outStitched.wps,
      inWps: inStitched.wps,
      outElev: outStitched.elevMeta,
      inElev: inStitched.elevMeta,
      outStops: outStitched.stops,
      inStops: inStitched.stops,
      outEnv,
      inEnv,
    });
  }

  // 全追加路線コリドーに沿った建物をまとめて取得
  const allPolyPts = builtRoutes.flatMap((r) => [r.outWps, r.inWps]);
  const bldgElements = await fetchCorridorBuildings(allPolyPts);
  const bldgNodes = new Map();
  const bldgWays = [];
  for (const el of bldgElements) {
    if (el.type === 'node') {
      const [x, z] = latLonToXZ(el.lat, el.lon);
      bldgNodes.set(el.id, { x, z });
    } else if (el.type === 'way' && el.tags?.building && (Array.isArray(el.geometry) || Array.isArray(el.nodes) || el.center)) {
      bldgWays.push(el);
    }
  }

  const serializePts = (pts) =>
    pts.map((p) => ({
      x: Number(p.x.toFixed(2)),
      y: p.y,
      z: Number(p.z.toFixed(2)),
      s: p.s,
      grade: p.grade,
      width: Number((p.width || 10).toFixed(1)),
      lanes: p.lanes || 2,
      roadName: p.roadName || '',
      highway: p.highway || 'secondary',
      isBridge: Boolean(p.isBridge),
      layer: p.layer || 0,
    }));

  for (const r of builtRoutes) {
    const allSideRoads = [...r.outEnv.sideRoads, ...r.inEnv.sideRoads];
    const segIndex = buildRoadSegmentIndex(r.outWps, r.inWps, allSideRoads);
    const refPts = [...r.outWps, ...r.inWps];
    let refMinX = Infinity, refMaxX = -Infinity, refMinZ = Infinity, refMaxZ = -Infinity;
    for (const p of refPts) {
      if (p.x < refMinX) refMinX = p.x;
      if (p.x > refMaxX) refMaxX = p.x;
      if (p.z < refMinZ) refMinZ = p.z;
      if (p.z > refMaxZ) refMaxZ = p.z;
    }

    const candidates = [];
    for (const bw of bldgWays) {
      if (!Array.isArray(bw.geometry) && bw.center) {
        const [cx, cz] = latLonToXZ(bw.center.lat, bw.center.lon);
        if (cx < refMinX - 125 || cx > refMaxX + 125 || cz < refMinZ - 125 || cz > refMaxZ + 125) {
          continue;
        }
      }
      const b = estimateBuildingData(bw, bldgNodes, refPts, segIndex);
      if (b) candidates.push(b);
    }

    // 全ルート沿道（起点〜末端まで）に均等分布するよう空間グリッド間引き（最大2200棟）
    const cellM = 24;
    const cellBuckets = new Map();
    for (const b of candidates) {
      const k = `${Math.floor(b.x / cellM)},${Math.floor(b.z / cellM)}`;
      const existing = cellBuckets.get(k);
      if (!existing || b.w * b.d > existing.w * existing.d) {
        cellBuckets.set(k, b);
      }
    }
    let buildings = Array.from(cellBuckets.values());
    if (buildings.length > 2200) {
      const stride = buildings.length / 2200;
      const sampled = [];
      for (let i = 0; i < 2200; i++) {
        sampled.push(buildings[Math.floor(i * stride)]);
      }
      buildings = sampled;
    }

    // 建物データの空白区間（OSM未収録エリア）がある場合は沿道補助建物を補完
    for (let wi = 6; wi < refPts.length - 6; wi += 10) {
      const wp = refPts[wi];
      const hasNearby = buildings.some(
        (b) => Math.abs(b.x - wp.x) < 110 && Math.abs(b.z - wp.z) < 110
      );
      if (!hasNearby) {
        const nx = -(refPts[Math.min(refPts.length - 1, wi + 1)].z - refPts[Math.max(0, wi - 1)].z);
        const nz = refPts[Math.min(refPts.length - 1, wi + 1)].x - refPts[Math.max(0, wi - 1)].x;
        const nLen = Math.hypot(nx, nz) || 1;
        const rx = nx / nLen;
        const rz = nz / nLen;
        const rot = Number(Math.atan2(rx, rz).toFixed(4));
        for (const side of [-1, 1]) {
          const offset = side * ((wp.width || 10) * 0.5 + 16.0);
          const bx = Number((wp.x + rx * offset).toFixed(2));
          const bz = Number((wp.z + rz * offset).toFixed(2));
          if (!checkBuildingRoadClearance(bx, bz, 11.0, 9.0, rot, segIndex, 5.8)) {
            buildings.push({
              x: bx,
              y: wp.y,
              z: bz,
              w: 11.0,
              d: 9.0,
              h: 7.5 + ((wi + (side > 0 ? 3 : 0)) % 4) * 2.2,
              rot,
              style: (wi + (side > 0 ? 1 : 0)) % 2 === 0 ? 3 : 4,
            });
          }
        }
      }
    }

    const makePayload = (direction, routeName, elevMeta, stops, wps, env) => ({
      meta: {
        routeId: `sotetsu-${r.spec.id}-${direction}`,
        routeNo: r.spec.routeNo,
        direction,
        routeName,
        origin: ORIGIN,
        ...elevMeta,
        stopCount: stops.length,
        waypointCount: wps.length,
        buildingCount: buildings.length,
        sideRoadCount: env.sideRoads.length,
        intersectionCount: env.intersections.length,
        generatedAt: new Date().toISOString(),
      },
      stops,
      waypoints: serializePts(wps),
      intersections: env.intersections,
      sideRoads: env.sideRoads,
      buildings,
    });

    const outJson = makePayload('outbound', r.spec.outboundName, r.outElev, r.outStops, r.outWps, r.outEnv);
    const inJson = makePayload('inbound', r.spec.inboundName, r.inElev, r.inStops, r.inWps, r.inEnv);

    await fs.writeFile(path.join(OUT_ROUTES_DIR, r.spec.outFile), JSON.stringify(outJson), 'utf-8');
    await fs.writeFile(path.join(OUT_ROUTES_DIR, r.spec.inFile), JSON.stringify(inJson), 'utf-8');
    console.log(
      `[Saved] ${r.spec.outFile} & ${r.spec.inFile} (buildings=${buildings.length})`
    );
  }
}

main().catch((err) => {
  console.error('[fetch-multi-routes Error]', err);
  process.exit(1);
});
