/**
 * 五格数理（五格剖象法）
 * 天格、人格、地格、外格、总格，由姓名各字的康熙笔画推算，配 81 数理断吉凶。
 * 说明：笔画按康熙字典传统计数，不同流派可能有细微差异，供参考。
 */

// 81 数理：index 0 占位，1..81 为 { name, luck }
// luck: 吉 / 半吉 / 凶
const SHULI = [
  null,
  { name: '太极', luck: '吉' },      // 1
  { name: '两仪', luck: '凶' },      // 2
  { name: '三才', luck: '吉' },      // 3
  { name: '四象', luck: '凶' },      // 4
  { name: '五行', luck: '吉' },      // 5
  { name: '六爻', luck: '吉' },      // 6
  { name: '七政', luck: '吉' },      // 7
  { name: '八卦', luck: '吉' },      // 8
  { name: '大成', luck: '凶' },      // 9
  { name: '终结', luck: '凶' },      // 10
  { name: '旱苗逢雨', luck: '吉' },  // 11
  { name: '掘井无泉', luck: '凶' },  // 12
  { name: '春日牡丹', luck: '吉' },  // 13
  { name: '破兆', luck: '凶' },      // 14
  { name: '福寿', luck: '吉' },      // 15
  { name: '厚重', luck: '吉' },      // 16
  { name: '刚强', luck: '半吉' },    // 17
  { name: '铁镜重磨', luck: '半吉' },// 18
  { name: '多难', luck: '凶' },      // 19
  { name: '屋下藏金', luck: '凶' },  // 20
  { name: '明月中天', luck: '吉' },  // 21
  { name: '秋草逢霜', luck: '凶' },  // 22
  { name: '壮丽', luck: '吉' },      // 23
  { name: '掘藏得金', luck: '吉' },  // 24
  { name: '荣俊', luck: '吉' },      // 25
  { name: '变怪', luck: '半吉' },    // 26
  { name: '增长', luck: '半吉' },    // 27
  { name: '阔水浮萍', luck: '凶' },  // 28
  { name: '智谋', luck: '吉' },      // 29
  { name: '非运', luck: '半吉' },    // 30
  { name: '春日花开', luck: '吉' },  // 31
  { name: '宝马金鞍', luck: '吉' },  // 32
  { name: '旭日升天', luck: '吉' },  // 33
  { name: '破家', luck: '凶' },      // 34
  { name: '高楼望月', luck: '吉' },  // 35
  { name: '波澜', luck: '凶' },      // 36
  { name: '猛虎出林', luck: '吉' },  // 37
  { name: '磨铁成针', luck: '半吉' },// 38
  { name: '富贵荣华', luck: '吉' },  // 39
  { name: '退安', luck: '凶' },      // 40
  { name: '有德', luck: '吉' },      // 41
  { name: '寒蝉在柳', luck: '凶' },  // 42
  { name: '散财', luck: '凶' },      // 43
  { name: '烦闷', luck: '凶' },      // 44
  { name: '顺风扬帆', luck: '吉' },  // 45
  { name: '浪里淘金', luck: '凶' },  // 46
  { name: '点石成金', luck: '吉' },  // 47
  { name: '古松立鹤', luck: '吉' },  // 48
  { name: '转变', luck: '凶' },      // 49
  { name: '小舟入海', luck: '凶' },  // 50
  { name: '沉浮', luck: '半吉' },    // 51
  { name: '达眼', luck: '吉' },      // 52
  { name: '曲卷难星', luck: '凶' },  // 53
  { name: '石上栽花', luck: '凶' },  // 54
  { name: '善恶', luck: '半吉' },    // 55
  { name: '浪里行舟', luck: '凶' },  // 56
  { name: '日照春松', luck: '半吉' },// 57
  { name: '晚行遇月', luck: '半吉' },// 58
  { name: '寒蝉悲风', luck: '凶' },  // 59
  { name: '无谋', luck: '凶' },      // 60
  { name: '牡丹芙蓉', luck: '吉' },  // 61
  { name: '衰败', luck: '凶' },      // 62
  { name: '繁荣', luck: '吉' },      // 63
  { name: '非命', luck: '凶' },      // 64
  { name: '寿世', luck: '吉' },      // 65
  { name: '进退失据', luck: '凶' },  // 66
  { name: '通达', luck: '吉' },      // 67
  { name: '发明', luck: '吉' },      // 68
  { name: '非业', luck: '凶' },      // 69
  { name: '残菊逢霜', luck: '凶' },  // 70
  { name: '石上金花', luck: '半吉' },// 71
  { name: '劳苦', luck: '半吉' },    // 72
  { name: '志高力微', luck: '半吉' },// 73
  { name: '残花经霜', luck: '凶' },  // 74
  { name: '退守', luck: '半吉' },    // 75
  { name: '离散', luck: '凶' },      // 76
  { name: '半吉', luck: '半吉' },    // 77
  { name: '晚福', luck: '半吉' },    // 78
  { name: '云头望月', luck: '凶' },  // 79
  { name: '遁世', luck: '凶' },      // 80
  { name: '万物回春', luck: '吉' },  // 81
];

// 常见姓氏康熙笔画
const SURNAME_STROKES = {
  李: 7, 王: 4, 张: 11, 刘: 15, 陈: 16, 杨: 13, 赵: 14, 黄: 12, 周: 8, 吴: 7,
  徐: 10, 孙: 10, 胡: 11, 朱: 6, 高: 10, 林: 8, 何: 7, 郭: 15, 马: 10, 罗: 20,
  梁: 11, 宋: 7, 郑: 19, 谢: 17, 韩: 17, 唐: 10, 冯: 12, 于: 3, 董: 15, 萧: 18,
  程: 12, 曹: 11, 袁: 10, 邓: 19, 许: 11, 傅: 12, 沈: 8, 曾: 12, 彭: 12, 吕: 7,
  苏: 22, 卢: 16, 蒋: 17, 蔡: 17, 贾: 13, 丁: 2, 魏: 18, 薛: 19, 叶: 15, 阎: 16,
  余: 7, 潘: 16, 杜: 7, 戴: 17, 夏: 10, 钟: 17, 汪: 8, 田: 5, 任: 6, 姜: 9,
  范: 11, 方: 4, 石: 5, 姚: 9, 谭: 19, 廖: 14, 邹: 17, 熊: 14, 金: 8, 陆: 16,
  郝: 14, 孔: 4, 白: 5, 崔: 11, 康: 11, 毛: 4, 邱: 12, 秦: 10, 江: 7, 史: 5,
  顾: 21, 侯: 9, 邵: 12, 孟: 8, 龙: 16, 万: 15, 段: 9, 雷: 13, 钱: 16, 汤: 12,
  尹: 4, 黎: 15, 易: 8, 常: 11, 武: 8, 乔: 12, 贺: 12, 赖: 16, 龚: 22, 文: 4,
  // 复姓用字
  欧: 15, 阳: 17, 司: 5, 上: 3, 官: 8, 诸: 15, 葛: 15, 东: 8, 皇: 9, 甫: 7,
  尉: 11, 迟: 18, 公: 4, 慕: 14, 容: 10, 徒: 10, 长: 8, 宇: 6, 文: 4,
};

// 取数理（>81 减 80 循环）
function shuliOf(n) {
  let v = n;
  while (v > 81) v -= 80;
  return SHULI[v];
}

/**
 * 计算五格
 * @param {number[]} surnameStrokes 姓氏各字康熙笔画（1或2个）
 * @param {number[]} givenStrokes   名字各字康熙笔画（1或2个）
 * @returns 五格明细 + 综合评分；若缺笔画则返回 null
 */
function calcWuge(surnameStrokes, givenStrokes) {
  if (!surnameStrokes || !givenStrokes) return null;
  if (surnameStrokes.some(s => s == null) || givenStrokes.some(s => s == null)) return null;

  const isCompound = surnameStrokes.length === 2;
  const [g1, g2 = 0] = givenStrokes;

  let tiange, renge, dige, waige, zongge;
  if (isCompound) {
    const [s1, s2] = surnameStrokes;
    tiange = s1 + s2;
    renge = s2 + g1;
    dige = g1 + g2;
    waige = s1 + g2;
    zongge = s1 + s2 + g1 + g2;
  } else {
    const [s1] = surnameStrokes;
    tiange = s1 + 1;
    renge = s1 + g1;
    dige = g1 + g2;
    waige = (g2 || g1) + 1;
    zongge = s1 + g1 + g2;
  }

  const grids = [
    { label: '天格', value: tiange },
    { label: '人格', value: renge },
    { label: '地格', value: dige },
    { label: '外格', value: waige },
    { label: '总格', value: zongge },
  ].map(g => {
    const s = shuliOf(g.value);
    return { ...g, shuli: s.name, luck: s.luck };
  });

  // 综合评分：吉=2 半吉=1 凶=0，满分 10
  const scoreMap = { 吉: 2, 半吉: 1, 凶: 0 };
  const score = grids.reduce((sum, g) => sum + scoreMap[g.luck], 0);

  return { grids, score, scoreText: `${score}/10` };
}

export {
  SHULI,
  SURNAME_STROKES,
  shuliOf,
  calcWuge,
};
