/**
 * 紫微斗数排盘模块
 * 命宫/身宫 → 十二宫 → 五行局（纳音）→ 安紫微/天府 → 十四主星
 * 算法据《紫微斗数全书》安星诀，已用「三月亥时命巳身卯」等样例校验。
 */
import {  solarToLunar  } from './lunar.js';

const STEMS = ['甲', '乙', '丙', '丁', '戊', '己', '庚', '辛', '壬', '癸'];
const BRANCHES = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥'];

// 十二宫（从命宫起，逆行）
const PALACES = ['命宫', '兄弟', '夫妻', '子女', '财帛', '疾厄', '迁移', '交友', '官禄', '田宅', '福德', '父母'];

// 六十甲子纳音五行（30 对，每对两柱）
const NAYIN = ['金', '火', '木', '土', '金', '火', '水', '土', '金', '木', '水', '土', '火', '木', '水',
  '金', '火', '木', '土', '金', '火', '水', '土', '金', '木', '水', '土', '火', '木', '水'];

const JU_MAP = { 水: 2, 木: 3, 金: 4, 土: 5, 火: 6 };
const JU_LABEL = { 2: '水二局', 3: '木三局', 4: '金四局', 5: '土五局', 6: '火六局' };

function ganzhiIndex(stem, branch) {
  for (let i = 0; i < 60; i++) if (i % 10 === stem && i % 12 === branch) return i;
  return -1;
}

// 命宫/身宫：寅起正月顺数至生月，该宫起子时，逆数至生时为命宫、顺数为身宫
function mingShenGong(lunarMonth, hourBranch) {
  const ming = (((lunarMonth + 1 - hourBranch) % 12) + 12) % 12;
  const shen = (((lunarMonth + 1 + hourBranch) % 12) + 12) % 12;
  return { ming, shen };
}

// 安紫微星：生日除局商，奇退偶进
function ziweiBranch(ju, day) {
  let k = 0;
  while ((day + k) % ju !== 0) k++;
  const shang = (day + k) / ju;
  const base = (shang + 1) % 12;
  return ((k % 2 === 0 ? base + k : base - k) % 12 + 12) % 12;
}

// 安天府星：紫府以寅申为轴镜像（天府 = 4 - 紫微，mod 12）
function tianfuBranch(ziwei) {
  return ((4 - ziwei) % 12 + 12) % 12;
}

/**
 * 紫微斗数排盘
 * @param {number} yearStem 年干索引 0-9
 * @param {number} hourBranch 时支索引 0-11
 * @param {number} year/month/day 公历
 */
function computeZiwei(yearStem, hourBranch, year, month, day) {
  const lunar = solarToLunar(year, month, day);
  let lm = lunar.lunarMonth;
  if (lunar.isLeap) lm += 1; // 闰月按下一月推算

  const { ming, shen } = mingShenGong(lm, hourBranch);

  // 命宫天干（五虎遁：年干起寅）
  const yinStem = [2, 4, 6, 8, 0][yearStem % 5];
  const mingStem = ((yinStem + (ming - 2)) % 10 + 10) % 10;

  // 五行局（命宫干支纳音）
  const gi = ganzhiIndex(mingStem, ming);
  const naying = NAYIN[Math.floor(gi / 2)];
  const ju = JU_MAP[naying];

  // 安紫微、天府
  const ziwei = ziweiBranch(ju, lunar.lunarDay);
  const tianfu = tianfuBranch(ziwei);

  // 十四主星：紫微星系（逆行）+ 天府星系（顺行）
  const stars = {};
  const ziweiFamily = [['紫微', 0], ['天机', -1], ['太阳', -3], ['武曲', -4], ['天同', -5], ['廉贞', -8]];
  const tianfuFamily = [['天府', 0], ['太阴', 1], ['贪狼', 2], ['巨门', 3], ['天相', 4], ['天梁', 5], ['七杀', 6], ['破军', 10]];
  for (const [n, off] of ziweiFamily) stars[n] = ((ziwei + off) % 12 + 12) % 12;
  for (const [n, off] of tianfuFamily) stars[n] = ((tianfu + off) % 12 + 12) % 12;

  // 十二宫 + 各宫主星
  const palaces = PALACES.map((name, i) => {
    const branch = ((ming - i) % 12 + 12) % 12;
    const here = Object.entries(stars).filter(([, b]) => b === branch).map(([n]) => n);
    return { name, branch: BRANCHES[branch], stars: here };
  });

  return {
    lunar: { year: lunar.lunarYear, month: lunar.lunarMonth, day: lunar.lunarDay, isLeap: lunar.isLeap },
    mingGong: BRANCHES[ming],
    shenGong: BRANCHES[shen],
    mingGanzhi: STEMS[mingStem] + BRANCHES[ming],
    naying,
    ju: JU_LABEL[ju],
    ziwei: BRANCHES[ziwei],
    tianfu: BRANCHES[tianfu],
    mingStars: palaces[0].stars,
    palaces,
  };
}

export {
  computeZiwei,
  mingShenGong,
  ziweiBranch,
  tianfuBranch,
  PALACES,
  BRANCHES,
};
