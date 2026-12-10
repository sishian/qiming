/**
 * 八字排盘模块（纯函数，无外部依赖，小程序端直接运行）
 *
 * 说明：
 * - 年柱以「立春」为界（不是农历春节，也不是公历 1 月 1 日）
 * - 月柱以「节」为界（立春、惊蛰…小寒，共 12 个节）
 * - 日柱以 1900-01-01 = 甲戌日（序数 10，0 起为甲子）为锚点推算
 * - 时柱以五鼠遁（日干起时）推算
 *
 * 节气日期采用近似值（精确到 ±1 天），对起名场景足够；
 * 若出生恰逢节气当日，精确到时辰需天文计算，此处不做。
 */

const STEMS = ['甲', '乙', '丙', '丁', '戊', '己', '庚', '辛', '壬', '癸'];
const BRANCHES = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥'];

// 天干五行：甲乙木 丙丁火 戊己土 庚辛金 壬癸水
const STEM_ELEMENT = ['木', '木', '火', '火', '土', '土', '金', '金', '水', '水'];
// 地支主气五行
const BRANCH_ELEMENT = ['水', '土', '木', '木', '土', '火', '火', '土', '金', '金', '土', '水'];

// 地支藏干（本气、中气、余气），用于五行更精细的参考
const BRANCH_HIDDEN = {
  子: ['癸'],
  丑: ['己', '癸', '辛'],
  寅: ['甲', '丙', '戊'],
  卯: ['乙'],
  辰: ['戊', '乙', '癸'],
  巳: ['丙', '戊', '庚'],
  午: ['丁', '己'],
  未: ['己', '丁', '乙'],
  申: ['庚', '壬', '戊'],
  酉: ['辛'],
  戌: ['戊', '辛', '丁'],
  亥: ['壬', '甲'],
};

// 五行相生相克（用于喜用神参考，简单版）
const SHENG = { 木: '火', 火: '土', 土: '金', 金: '水', 水: '木' };
const KE = { 木: '土', 土: '水', 水: '火', 火: '金', 金: '木' };

const ELEMENTS = ['金', '木', '水', '火', '土'];

/**
 * 公历日期 → 日干支索引（0 起 = 甲子）
 * 锚点：1900-01-01 = 甲戌（索引 10）
 */
function dayIndexFromDate(y, m, d) {
  const base = Date.UTC(1900, 0, 1);
  const target = Date.UTC(y, m - 1, d);
  const dayDiff = Math.round((target - base) / 86400000);
  return ((10 + dayDiff) % 60 + 60) % 60;
}

/**
 * 返回某日期所在的月支信息
 * 节（12 个）：小寒→丑、立春→寅、惊蛰→卯、清明→辰、立夏→巳、芒种→午、
 *            小暑→未、立秋→申、白露→酉、寒露→戌、立冬→亥、大雪→子
 * @returns {{branch:number, pos:number}} branch 为地支索引(0=子)，pos 为月序(0=寅月)
 */
function getMonthInfo(y, m, d) {
  const md = m * 100 + d;
  // [节气月日, 地支索引, 月序(寅=0)]
  const JIE = [
    [106, 1, 11],    // 小寒 Jan 6  → 丑
    [204, 2, 0],     // 立春 Feb 4  → 寅
    [306, 3, 1],     // 惊蛰 Mar 6  → 卯
    [405, 4, 2],     // 清明 Apr 5  → 辰
    [506, 5, 3],     // 立夏 May 6  → 巳
    [606, 6, 4],     // 芒种 Jun 6  → 午
    [707, 7, 5],     // 小暑 Jul 7  → 未
    [808, 8, 6],     // 立秋 Aug 8  → 申
    [908, 9, 7],     // 白露 Sep 8  → 酉
    [1008, 10, 8],   // 寒露 Oct 8  → 戌
    [1107, 11, 9],   // 立冬 Nov 7  → 亥
    [1207, 0, 10],   // 大雪 Dec 7  → 子
  ];
  let result = { branch: 0, pos: 10 }; // 默认子月（12/7 ~ 次年 1/5）
  for (const [jmd, branch, pos] of JIE) {
    if (md >= jmd) result = { branch, pos };
  }
  return result;
}

/**
 * 计算八字四柱 + 五行
 * @param {number} year  公历年
 * @param {number} month 公历月 1-12
 * @param {number} day   公历日
 * @param {number} hour  小时 0-23
 * @returns 完整八字信息
 */
function computeBazi(year, month, day, hour) {
  const md = month * 100 + day;

  // 1) 年柱：以立春为界
  const baziYear = md < 204 ? year - 1 : year;
  const yearIndex = ((baziYear - 4) % 60 + 60) % 60;
  const yearStem = yearIndex % 10;
  const yearBranch = yearIndex % 12;

  // 2) 月柱：五虎遁（年干起寅月）
  const mi = getMonthInfo(year, month, day);
  const monthBranch = mi.branch;
  const monthPos = mi.pos; // 寅=0
  const monthStartStem = [2, 4, 6, 8, 0][yearStem % 5]; // 甲己丙 乙庚戊 丙辛庚 丁壬壬 戊癸甲
  const monthStem = (monthStartStem + monthPos) % 10;

  // 3) 日柱
  const dayIndex = dayIndexFromDate(year, month, day);
  const dayStem = dayIndex % 10;
  const dayBranch = dayIndex % 12;

  // 4) 时柱：五鼠遁（日干起子时）
  const hourBranch = Math.floor((hour + 1) / 2) % 12;
  const hourStartStem = [0, 2, 4, 6, 8][dayStem % 5]; // 甲己甲 乙庚丙 丙辛戊 丁壬庚 戊癸壬
  const hourStem = (hourStartStem + hourBranch) % 10;

  const pillars = [
    { name: '年柱', stem: STEMS[yearStem], branch: BRANCHES[yearBranch], stemEl: STEM_ELEMENT[yearStem], branchEl: BRANCH_ELEMENT[yearBranch] },
    { name: '月柱', stem: STEMS[monthStem], branch: BRANCHES[monthBranch], stemEl: STEM_ELEMENT[monthStem], branchEl: BRANCH_ELEMENT[monthBranch] },
    { name: '日柱', stem: STEMS[dayStem], branch: BRANCHES[dayBranch], stemEl: STEM_ELEMENT[dayStem], branchEl: BRANCH_ELEMENT[dayBranch] },
    { name: '时柱', stem: STEMS[hourStem], branch: BRANCHES[hourBranch], stemEl: STEM_ELEMENT[hourStem], branchEl: BRANCH_ELEMENT[hourBranch] },
  ];

  // 五行统计（天干 + 地支主气）
  const counts = { 金: 0, 木: 0, 水: 0, 火: 0, 土: 0 };
  for (const p of pillars) {
    counts[p.stemEl]++;
    counts[p.branchEl]++;
  }

  // 藏干（参考信息）
  const hiddenStems = pillars.map(p => BRANCH_HIDDEN[p.branch]);

  // 缺/弱五行：主气统计里最少的（多个并列）
  const min = Math.min(...ELEMENTS.map(e => counts[e]));
  const weakElements = ELEMENTS.filter(e => counts[e] === min);

  return {
    year, month, day, hour,
    baziYear,
    pillars,
    counts,
    weakElements,
    hiddenStems,
    dayMaster: STEMS[dayStem] + BRANCHES[dayBranch], // 日柱（日主）
  };
}

/**
 * 生成八字可读文本
 */
function formatBazi(bazi) {
  const p = bazi.pillars;
  return {
    fourPillars: `${p[0].stem}${p[0].branch} ${p[1].stem}${p[1].branch} ${p[2].stem}${p[2].branch} ${p[3].stem}${p[3].branch}`,
    pillars: p.map(x => `${x.name} ${x.stem}${x.branch}（${x.stemEl}${x.branchEl}）`),
    counts: ELEMENTS.map(e => `${e}${bazi.counts[e]}`).join(' '),
    weak: bazi.weakElements.join('、'),
  };
}

export {
  STEMS,
  BRANCHES,
  STEM_ELEMENT,
  BRANCH_ELEMENT,
  BRANCH_HIDDEN,
  ELEMENTS,
  SHENG,
  KE,
  computeBazi,
  formatBazi,
  dayIndexFromDate,
};
