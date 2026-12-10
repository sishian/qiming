/**
 * 星辰模块
 * 1. 二十八宿值日（据《协纪辨方书》七元甲子法：宿序号 = (23 + A) % 28，A 为距公元1年1月1日的天数）
 * 2. 星辰取名库（二十八宿、北斗七星、紫微星官、天文词汇）
 * 3. 紫微十四主星（文化参考）
 */

// 二十八宿（顺序：角亢氐房心尾箕 / 斗牛女虚危室壁 / 奎娄胃昴毕觜参 / 井鬼柳星张翼轸）
// element 取宿名中的五行（角木、亢金…），日/月为特例
const XIU = [
  { char: '角', element: '木', animal: '蛟', quadrant: '东方苍龙' },
  { char: '亢', element: '金', animal: '龙', quadrant: '东方苍龙' },
  { char: '氐', element: '土', animal: '貉', quadrant: '东方苍龙' },
  { char: '房', element: '日', animal: '兔', quadrant: '东方苍龙' },
  { char: '心', element: '月', animal: '狐', quadrant: '东方苍龙' },
  { char: '尾', element: '火', animal: '虎', quadrant: '东方苍龙' },
  { char: '箕', element: '水', animal: '豹', quadrant: '东方苍龙' },
  { char: '斗', element: '木', animal: '獬', quadrant: '北方玄武' },
  { char: '牛', element: '金', animal: '牛', quadrant: '北方玄武' },
  { char: '女', element: '土', animal: '蝠', quadrant: '北方玄武' },
  { char: '虚', element: '日', animal: '鼠', quadrant: '北方玄武' },
  { char: '危', element: '月', animal: '燕', quadrant: '北方玄武' },
  { char: '室', element: '火', animal: '猪', quadrant: '北方玄武' },
  { char: '壁', element: '水', animal: '貐', quadrant: '北方玄武' },
  { char: '奎', element: '木', animal: '狼', quadrant: '西方白虎' },
  { char: '娄', element: '金', animal: '狗', quadrant: '西方白虎' },
  { char: '胃', element: '土', animal: '雉', quadrant: '西方白虎' },
  { char: '昴', element: '日', animal: '鸡', quadrant: '西方白虎' },
  { char: '毕', element: '月', animal: '乌', quadrant: '西方白虎' },
  { char: '觜', element: '火', animal: '猴', quadrant: '西方白虎' },
  { char: '参', element: '水', animal: '猿', quadrant: '西方白虎' },
  { char: '井', element: '木', animal: '犴', quadrant: '南方朱雀' },
  { char: '鬼', element: '金', animal: '羊', quadrant: '南方朱雀' },
  { char: '柳', element: '土', animal: '獐', quadrant: '南方朱雀' },
  { char: '星', element: '日', animal: '马', quadrant: '南方朱雀' },
  { char: '张', element: '月', animal: '鹿', quadrant: '南方朱雀' },
  { char: '翼', element: '火', animal: '蛇', quadrant: '南方朱雀' },
  { char: '轸', element: '水', animal: '蚓', quadrant: '南方朱雀' },
];

/**
 * 计算某公历日期的值日二十八宿
 * 锚点：1984-05-23 = 轸宿（索引 27），按 28 日一轮推算
 * @returns {object} { char, element, animal, quadrant, fullName }
 */
function getXiu(year, month, day) {
  const anchor = Date.UTC(1984, 4, 23); // 轸宿（0-based index 27）
  const target = Date.UTC(year, month - 1, day);
  const diff = Math.round((target - anchor) / 86400000);
  const idx = ((27 + diff) % 28 + 28) % 28;
  const x = XIU[idx];
  return { ...x, fullName: `${x.char}${x.element}${x.animal}` };
}

// 北斗七星（可作名字）
const BEIDOU = [
  { chars: '天枢', meaning: '北斗第一星，枢机之要', element: '木', gender: '中', py: 'tian1 shu1', source: '北斗七星' },
  { chars: '天璇', meaning: '北斗第二星，美玉之璇', element: '火', gender: '女', py: 'tian1 xuan2', source: '北斗七星' },
  { chars: '天玑', meaning: '北斗第三星，珠玉之玑', element: '火', gender: '中', py: 'tian1 ji1', source: '北斗七星' },
  { chars: '天权', meaning: '北斗第四星，权衡之权', element: '木', gender: '男', py: 'tian1 quan2', source: '北斗七星' },
  { chars: '玉衡', meaning: '北斗第五星，如衡之玉', element: '金', gender: '中', py: 'yu4 heng2', source: '北斗七星' },
  { chars: '开阳', meaning: '北斗第六星，开朗向阳', element: '火', gender: '男', py: 'kai1 yang2', source: '北斗七星' },
  { chars: '摇光', meaning: '北斗第七星，光彩摇曳', element: '火', gender: '中', py: 'yao2 guang1', source: '北斗七星' },
];

// 紫微十四主星（文化参考 + 取名用字）
const ZIWEI_STARS = [
  { name: '紫微', meaning: '帝星，尊贵中枢', element: '土' },
  { name: '天机', meaning: '智慧机敏之星', element: '木' },
  { name: '太阳', meaning: '光明磊落之星', element: '火' },
  { name: '武曲', meaning: '刚毅果决之星', element: '金' },
  { name: '天同', meaning: '福泽和顺之星', element: '水' },
  { name: '廉贞', meaning: '廉明忠贞之星', element: '火' },
  { name: '天府', meaning: '富足稳重之星', element: '土' },
  { name: '太阴', meaning: '温婉内敛之星', element: '水' },
  { name: '贪狼', meaning: '多才外向之星', element: '木' },
  { name: '巨门', meaning: '口才雄辩之星', element: '水' },
  { name: '天相', meaning: '辅佐祥和之星', element: '水' },
  { name: '天梁', meaning: '荫庇稳重之星', element: '土' },
  { name: '七杀', meaning: '果敢决断之星', element: '金' },
  { name: '破军', meaning: '破旧立新之星', element: '水' },
];

// 星辰取名库（并入起名候选）
const STAR_NAMES = [
  { chars: '星野', source: '天文', text: '星垂平野阔，月涌大江流。', meaning: '星辰遍野，心胸开阔', element: '金', gender: '中', py: 'xing1 ye3', strokes: [9, 11] },
  { chars: '星汉', source: '曹操《观沧海》', text: '星汉灿烂，若出其里。', meaning: '星河灿烂', element: '金', gender: '男', py: 'xing1 han4', strokes: [9, 15] },
  { chars: '启明', source: '《诗经·小雅·大东》', text: '东有启明，西有长庚。', meaning: '启明星，晨光之始', element: '木', gender: '男', py: 'qi3 ming2', strokes: [11, 8] },
  { chars: '长庚', source: '《诗经·小雅·大东》', text: '东有启明，西有长庚。', meaning: '长庚星（金星），恒久', element: '金', gender: '男', py: 'chang2 geng1', strokes: [8, 8] },
  { chars: '璇玑', source: '《尚书·舜典》', text: '在璇玑玉衡，以齐七政。', meaning: '北斗星斗，喻枢纽', element: '火', gender: '女', py: 'xuan2 ji1', strokes: [16, 17] },
  { chars: '瑶光', source: '北斗七星', text: '瑶光者，北斗第七星。', meaning: '美玉般的光辉', element: '火', gender: '女', py: 'yao2 guang1', strokes: [15, 6] },
  { chars: '辰光', source: '天文', text: '吉日良辰，清光普照。', meaning: '晨光与星辰', element: '金', gender: '中', py: 'chen2 guang1', strokes: [7, 6] },
  { chars: '北辰', source: '《论语·为政》', text: '为政以德，譬如北辰，居其所而众星共之。', meaning: '众星拱卫的北极星', element: '水', gender: '男', py: 'bei3 chen2', strokes: [5, 7] },
  { chars: '奎光', source: '天文·奎宿', text: '奎主文章，奎光焕发。', meaning: '文星奎宿之光', element: '木', gender: '男', py: 'kui2 guang1', strokes: [9, 6] },
  { chars: '心月', source: '二十八宿·心宿', text: '心宿，东方苍龙之心。', meaning: '心月狐，灵秀之心', element: '月', gender: '女', py: 'xin1 yue4', strokes: [4, 4] },
  { chars: '张宿', source: '二十八宿·张宿', text: '张宿，南方朱雀之喉。', meaning: '张月鹿，舒展宏阔', element: '月', gender: '中', py: 'zhang1 su4', strokes: [11, 11] },
];

export {
  XIU,
  BEIDOU,
  ZIWEI_STARS,
  STAR_NAMES,
  getXiu,
};
