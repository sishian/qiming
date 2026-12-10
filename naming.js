/**
 * 姓名生成算法（整合版）
 * 流程：八字排盘 → 二十八宿值日 → 弱五行 → 精选现成词 + 单字随机组合 → 五格/音韵评分 → 随机化
 */
import {  computeBazi, formatBazi, STEMS, BRANCHES  } from './bazi.js';
import {  CLASSICS, byGender  } from './classics.js';
import {  CHARS, CHAR_GENDER, NON_COMBINABLE  } from './characters.js';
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
  return p[0] !== p[1] ? 3 : 2;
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

// 加权随机采样（不放回），并限制同一出处最多 maxPerSource 次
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

// 精选现成词（有完整出处寓意的整词）
function sampleCurated(surname, gender, weak, sStrokes, surnameOk, count) {
  const classicCands = byGender(gender);
  const starCands = STAR_NAMES.filter(c => c.gender === gender || c.gender === '中');
  const candidates = [...classicCands, ...starCands];
  const surnameLast = surname[surname.length - 1];

  const weakPool = [];
  const otherPool = [];
  const seen = new Set();
  for (const c of candidates) {
    if (c.chars[0] === surnameLast) continue;
    if (seen.has(c.chars)) continue;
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

  shuffle(weakPool);
  shuffle(otherPool);
  const weightFn = c => 1 + c.toneScore + (c.wuge ? c.wuge.score / 5 : 0);
  const nWeak = Math.min(Math.ceil(count / 2), weakPool.length);
  const nOther = count - nWeak;
  const w = weightedSample(weakPool, nWeak, weightFn, 2);
  const o = weightedSample(otherPool, nOther, weightFn, 2);
  return [...w, ...o];
}

// 单字随机组合起名
function combineNames(surname, gender, weak, sStrokes, surnameOk, count) {
  const surnameLast = surname[surname.length - 1];
  // 过滤：去姓氏末字、不可组合字、性别不符字
  const pool = CHARS.filter(c => {
    if (c.c === surnameLast) return false;
    if (NON_COMBINABLE.has(c.c)) return false;
    const g = CHAR_GENDER[c.c];
    if (gender === '女' && g === '男') return false;
    if (gender === '男' && g === '女') return false;
    return true;
  });
  const weakChars = pool.filter(c => weak.includes(c.el));
  const otherChars = pool.filter(c => !weak.includes(c.el));

  const results = [];
  const seen = new Set();
  let attempts = 0;
  while (results.length < count && attempts < 400) {
    attempts++;

    // 首字：约 60% 取弱五行字（保补缺），否则随机
    let c1;
    if (weakChars.length && (Math.random() < 0.6 || !otherChars.length)) {
      c1 = weakChars[Math.floor(Math.random() * weakChars.length)];
    } else {
      c1 = otherChars[Math.floor(Math.random() * otherChars.length)];
    }

    // 次字：与首字不同、声母不同（避免拗口）
    const pool2 = pool.filter(c => c.c !== c1.c && c.py[0] !== c1.py[0]);
    if (!pool2.length) continue;
    let c2;
    const weakPool2 = pool2.filter(c => weak.includes(c.el));
    if (weakPool2.length && Math.random() < 0.5) {
      c2 = weakPool2[Math.floor(Math.random() * weakPool2.length)];
    } else {
      c2 = pool2[Math.floor(Math.random() * pool2.length)];
    }

    const name2 = c1.c + c2.c;
    if (seen.has(name2)) continue;
    seen.add(name2);

    // 平仄检查
    const [t1] = tonesOf(c1.py);
    const [t2] = tonesOf(c2.py);
    const toneOk = isPing(t1) !== isPing(t2);

    const wuge = surnameOk ? calcWuge(sStrokes, [c1.st, c2.st]) : null;

    results.push({
      chars: name2,
      fullName: surname + name2,
      source: c1.src + ' · ' + c2.src,
      text: '',
      meaning: `${c1.mean}、${c2.mean}`,
      element: c1.el,
      gender: '中',
      py: c1.py + ' ' + c2.py,
      wuge,
      fills: weak.includes(c1.el) ? c1.el : (weak.includes(c2.el) ? c2.el : null),
      common: isCommon(name2),
      combined: true,
    });
  }
  return results;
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

  const yearStemIdx = STEMS.indexOf(bazi.pillars[0].stem);
  const hourBranchIdx = BRANCHES.indexOf(bazi.pillars[3].branch);
  const ziwei = computeZiwei(yearStemIdx, hourBranchIdx, year, month, day);

  const sStrokes = [...surname].map(ch => SURNAME_STROKES[ch]);
  const surnameOk = sStrokes.every(s => s != null);

  // 精选现成词 3 个 + 单字随机组合 5 个
  const curated = sampleCurated(surname, gender, weak, sStrokes, surnameOk, 3);
  const combined = combineNames(surname, gender, weak, sStrokes, surnameOk, 5);

  const selected = shuffle([...curated, ...combined]);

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
