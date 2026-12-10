/**
 * 姓名生成算法（整合版）
 * 流程：八字排盘 → 二十八宿值日 → 弱五行 → 典籍+星辰库筛选 → 五格数理 + 音韵评分 → 排序
 */
import {  computeBazi, formatBazi, STEMS, BRANCHES  } from './bazi.js';
import {  CLASSICS, byGender  } from './classics.js';
import {  getXiu, STAR_NAMES  } from './stars.js';
import {  SURNAME_STROKES, calcWuge  } from './wuge.js';
import {  computeZiwei  } from './ziwei.js';

// 常见名字用字（重名提示）
const COMMON_CHARS = new Set([
  '伟', '强', '静', '敏', '芳', '婷', '洁', '娟', '涛', '军', '勇', '磊', '洋',
  '杰', '超', '浩', '晨', '雪', '娜', '宇', '鑫', '欣', '蕾', '鹏', '涵', '文',
]);

// 从拼音串提取声调数组
function tonesOf(py) {
  return py.split(/\s+/).map(s => {
    const m = s.match(/\d/);
    return m ? parseInt(m[0], 10) : 0;
  });
}

// 平仄：1、2 平，3、4 仄，0 轻声为平
function isPing(tone) {
  return tone === 0 || tone === 1 || tone === 2;
}

// 二字名音韵得分
function toneScore(chars) {
  const t = tonesOf(chars.py);
  if (t.length < 2) return 1;
  const p = t.map(isPing);
  return p[0] !== p[1] ? 3 : 2; // 平仄交错最佳
}

// 重名提示
function isCommon(chars) {
  return [...chars].some(c => COMMON_CHARS.has(c));
}

// 洗牌（Fisher-Yates）
function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

// 加权随机采样（不放回），并限制同一出处最多出现 maxPerSource 次
function weightedSample(arr, count, weightFn, maxPerSource) {
  const pool = arr.slice();
  const result = [];
  const sourceCount = {};
  while (result.length < count && pool.length > 0) {
    const weights = pool.map(x => {
      const sc = sourceCount[x.source] || 0;
      return sc >= maxPerSource ? 0 : weightFn(x);
    });
    const total = weights.reduce((a, b) => a + b, 0);
    if (total <= 0) break;
    let r = Math.random() * total;
    let idx = 0;
    for (let i = 0; i < pool.length; i++) {
      r -= weights[i];
      if (r <= 0) { idx = i; break; }
    }
    const picked = pool.splice(idx, 1)[0];
    result.push(picked);
    sourceCount[picked.source] = (sourceCount[picked.source] || 0) + 1;
  }
  return result;
}

/**
 * 生成姓名
 * @param {object} opt { surname, gender, year, month, day, hour }
 */
function generateNames(opt) {
  const { surname, gender, year, month, day, hour } = opt;

  const bazi = computeBazi(year, month, day, hour);
  const baziText = formatBazi(bazi);
  const xiu = getXiu(year, month, day);
  const weak = bazi.weakElements;

  // 紫微斗数排盘（年干 + 时支 + 公历）
  const yearStemIdx = STEMS.indexOf(bazi.pillars[0].stem);
  const hourBranchIdx = BRANCHES.indexOf(bazi.pillars[3].branch);
  const ziwei = computeZiwei(yearStemIdx, hourBranchIdx, year, month, day);

  // 候选：典籍 + 星辰，按性别过滤
  const classicCands = byGender(gender);
  const starCands = STAR_NAMES.filter(c => c.gender === gender || c.gender === '中');
  const candidates = [...classicCands, ...starCands];

  const surnameLast = surname[surname.length - 1];
  const sStrokes = [...surname].map(ch => SURNAME_STROKES[ch]);
  const surnameOk = sStrokes.every(s => s != null);

  const weakPool = [];
  const otherPool = [];
  const seen = new Set();
  for (const c of candidates) {
    if (c.chars[0] === surnameLast) continue;
    if (seen.has(c.chars)) continue; // 去重（望舒等典籍与星辰库重复）
    seen.add(c.chars);
    const givenStrokes = c.strokes || null;
    const wuge = surnameOk && givenStrokes ? calcWuge(sStrokes, givenStrokes) : null;
    const item = {
      ...c,
      fullName: surname + c.chars,
      toneScore: toneScore(c),
      wuge,
      fills: weak.includes(c.element) ? c.element : null,
      common: isCommon(c.chars),
    };
    if (weak.includes(c.element)) weakPool.push(item);
    else otherPool.push(item);
  }

  // 随机化 + 加权采样，避免固定名字反复霸榜
  shuffle(weakPool);
  shuffle(otherPool);

  // 权重：音韵 + 五格（保留质量倾向，但不再确定性取前几名）
  const weightFn = c => 1 + c.toneScore + (c.wuge ? c.wuge.score / 5 : 0);

  // 弱五行占约一半（4 个），其余从其他五行随机补足；同一出处最多出现 2 次
  const nWeak = Math.min(4, weakPool.length);
  const nOther = 8 - nWeak;
  const selectedWeak = weightedSample(weakPool, nWeak, weightFn, 2);
  const selectedOther = weightedSample(otherPool, nOther, weightFn, 2);

  const selected = shuffle([...selectedWeak, ...selectedOther]);

  return {
    surname,
    gender,
    birth: { year, month, day, hour },
    bazi,
    baziText,
    xiu,
    ziwei,
    weak,
    names: selected,
  };
}

export {
  generateNames,
  tonesOf,
  isCommon,
};
