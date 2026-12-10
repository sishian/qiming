import { generateNames } from './naming.js';

const form = document.getElementById('form');
const inputView = document.getElementById('input-view');
const resultView = document.getElementById('result-view');
const resultContent = document.getElementById('result-content');
const backBtn = document.getElementById('back-btn');

// 初始化日期上限（今天）
(function initDate() {
  const dateInput = document.getElementById('birth-date');
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  dateInput.max = `${y}-${m}-${d}`;
})();

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const surname = document.getElementById('surname').value.trim();
  const gender = document.querySelector('input[name="gender"]:checked').value;
  const date = document.getElementById('birth-date').value;
  const time = document.getElementById('birth-time').value;

  if (!surname || !/^[一-龥]{1,2}$/.test(surname)) {
    alert('请输入 1-2 个汉字的姓氏');
    return;
  }
  if (!date || !time) {
    alert('请选择出生日期和时间');
    return;
  }

  const [year, month, day] = date.split('-').map(Number);
  const [hour] = time.split(':').map(Number);

  const result = generateNames({ surname, gender, year, month, day, hour });
  renderResult(result);

  inputView.hidden = true;
  resultView.hidden = false;
  window.scrollTo(0, 0);
});

backBtn.addEventListener('click', () => {
  resultView.hidden = true;
  inputView.hidden = false;
  window.scrollTo(0, 0);
});

function renderResult(r) {
  const { bazi, baziText, xiu, ziwei, weak, names } = r;

  // 八字四柱
  const pillarsHtml = bazi.pillars.map(p => `
    <div class="pillar">
      <div class="pillar-label">${p.name}</div>
      <div class="pillar-text">${p.stem}${p.branch}</div>
      <div class="pillar-el">${p.stemEl}${p.branchEl}</div>
    </div>`).join('');

  // 五行
  const maxCount = Math.max(...Object.values(bazi.counts));
  const countsHtml = Object.entries(bazi.counts).map(([el, n]) => `
    <div class="count-row">
      <span class="count-el">${el}</span>
      <span class="count-bar"><span class="count-fill" style="width:${maxCount ? Math.round(n / maxCount * 100) : 0}%"></span></span>
      <span class="count-n">${n}</span>
    </div>`).join('');

  // 星宿
  const xiuHtml = xiu ? `
    <div class="tip tip-xiu">值日星宿：<strong>${xiu.fullName}</strong>（${xiu.quadrant}）</div>` : '';

  // 紫微
  let ziweiHtml = '';
  if (ziwei) {
    const palacesHtml = ziwei.palaces.map(p => `
      <div class="palace">
        <div class="palace-name">${p.name}</div>
        <div class="palace-branch">${p.branch}</div>
        <div class="palace-star">${p.stars.join('、') || '—'}</div>
      </div>`).join('');
    ziweiHtml = `
      <div class="card">
        <div class="section-title">紫微斗数</div>
        <div class="ziwei-head">
          <div class="ziwei-item"><span class="ziwei-label">命宫</span><span class="ziwei-val">${ziwei.mingGong}</span></div>
          <div class="ziwei-item"><span class="ziwei-label">身宫</span><span class="ziwei-val">${ziwei.shenGong}</span></div>
          <div class="ziwei-item"><span class="ziwei-label">命宫干支</span><span class="ziwei-val">${ziwei.mingGanzhi}</span></div>
          <div class="ziwei-item"><span class="ziwei-label">五行局</span><span class="ziwei-val">${ziwei.ju}</span></div>
        </div>
        <div class="ziwei-ming">命宫主星：<span class="highlight">${ziwei.mingStars.join('、') || '无'}</span></div>
        <div class="ziwei-lunar">农历 ${ziwei.lunar.year}年${ziwei.lunar.month}月${ziwei.lunar.day}日${ziwei.lunar.isLeap ? '（闰）' : ''}</div>
        <div class="palace-grid">${palacesHtml}</div>
      </div>`;
  }

  // 名字
  const namesHtml = names.map(n => {
    const wugeHtml = n.wuge ? `
      <div class="wuge">
        <div class="wuge-score">五格数理 ${n.wuge.scoreText}</div>
        <div class="wuge-grids">
          ${n.wuge.grids.map(g => `
            <div class="wuge-grid">
              <div class="wuge-label">${g.label}</div>
              <div class="wuge-value">${g.value}</div>
              <div class="wuge-luck luck-${g.luck}">${g.luck}</div>
            </div>`).join('')}
        </div>
      </div>` : '';
    const commonHtml = n.common ? '<div class="common-tip">此名用字较常见，重名概率偏高。</div>' : '';
    return `
      <div class="card name-card">
        <div class="name-head">
          <span class="name-full">${n.fullName}</span>
          <span class="badge badge-el">${n.element}</span>
          ${n.fills ? '<span class="badge badge-fill">补五行</span>' : ''}
          ${n.common ? '<span class="badge badge-common">常见</span>' : ''}
          ${n.combined ? '<span class="badge badge-combo">组合</span>' : ''}
        </div>
        <div class="name-chars">名「${n.chars}」 · ${n.py}</div>
        <div class="name-meaning">${n.meaning}</div>
        <div class="name-source">${n.source}</div>
        ${n.text ? `<div class="name-text">${n.text}</div>` : ''}
        ${wugeHtml}${commonHtml}
      </div>`;
  }).join('');

  resultContent.innerHTML = `
    <div class="card">
      <div class="section-title">生辰八字</div>
      <div class="four-pillars">${pillarsHtml}</div>
      ${countsHtml}
      ${weak.length ? `<div class="tip tip-weak">八字中较弱的五行：<span class="highlight">${weak.join('、')}</span>，以下名字优先补此五行。</div>` : ''}
      ${xiuHtml}
    </div>
    ${ziweiHtml}
    <div class="section-title name-title">推荐姓名</div>
    ${namesHtml}`;
}
