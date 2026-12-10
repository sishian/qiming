/**
 * 典籍取名库（扩充版）
 * 字段：chars 名字用字 / source 出处 / text 原文 / meaning 释义 /
 *       element 五行 / gender 性别倾向 / py 拼音声调 / strokes 康熙笔画[首字,次字]
 *
 * 五行、笔画为姓名学通行取法（传统民俗文化，非科学界定），供参考。
 */

const CLASSICS = [
  // ===================== 诗经（女诗经） =====================
  { chars: '静姝', source: '《诗经·邶风·静女》', text: '静女其姝，俟我于城隅。', meaning: '娴静而美好', element: '金', gender: '女', py: 'jing4 shu1', strokes: [16, 9] },
  { chars: '燕婉', source: '《诗经·邶风·新台》', text: '燕婉之求，籧篨不鲜。', meaning: '温婉和顺', element: '土', gender: '女', py: 'yan4 wan3', strokes: [16, 11] },
  { chars: '淑慎', source: '《诗经·邶风·燕燕》', text: '终温且惠，淑慎其身。', meaning: '贤淑而谨慎', element: '水', gender: '女', py: 'shu1 shen4', strokes: [11, 13] },
  { chars: '令仪', source: '《诗经·小雅·湛露》', text: '岂弟君子，莫不令仪。', meaning: '仪容美好、举止得体', element: '木', gender: '中', py: 'ling4 yi2', strokes: [5, 15] },
  { chars: '文茵', source: '《诗经·秦风·小戎》', text: '文茵畅毂，驾我骐馵。', meaning: '文雅如茵', element: '水', gender: '女', py: 'wen2 yin1', strokes: [4, 9] },
  { chars: '未央', source: '《诗经·小雅·庭燎》', text: '夜如何其？夜未央。', meaning: '绵长无尽', element: '木', gender: '中', py: 'wei4 yang1', strokes: [5, 5] },
  { chars: '如月', source: '《诗经·鄘风·君子偕老》', text: '如山如河，如月之恒。', meaning: '如月皎洁', element: '木', gender: '女', py: 'ru2 yue4', strokes: [6, 4] },
  { chars: '采薇', source: '《诗经·小雅·采薇》', text: '采薇采薇，薇亦作止。', meaning: '清新朴素', element: '木', gender: '女', py: 'cai3 wei1', strokes: [8, 19] },
  { chars: '灵雨', source: '《诗经·鄘风·定之方中》', text: '灵雨既零，命彼倌人。', meaning: '好雨知时', element: '水', gender: '女', py: 'ling2 yu3', strokes: [24, 8] },
  { chars: '清扬', source: '《诗经·郑风·野有蔓草》', text: '有美一人，清扬婉兮。', meaning: '眉目清秀', element: '水', gender: '中', py: 'qing1 yang2', strokes: [12, 12] },
  { chars: '白露', source: '《诗经·秦风·蒹葭》', text: '蒹葭苍苍，白露为霜。', meaning: '纯净灵动', element: '水', gender: '女', py: 'bai2 lu4', strokes: [5, 21] },
  { chars: '思齐', source: '《诗经·大雅·思齐》', text: '思齐大任，文王之母。', meaning: '见贤思齐', element: '金', gender: '中', py: 'si1 qi2', strokes: [9, 14] },
  { chars: '徽音', source: '《诗经·大雅·思齐》', text: '大姒嗣徽音，则百斯男。', meaning: '美好的声誉', element: '土', gender: '女', py: 'hui1 yin1', strokes: [17, 9] },
  { chars: '蓁蓁', source: '《诗经·周南·桃夭》', text: '桃之夭夭，其叶蓁蓁。', meaning: '草木繁茂', element: '木', gender: '女', py: 'zhen1 zhen1', strokes: [14, 14] },
  { chars: '灼华', source: '《诗经·周南·桃夭》', text: '桃之夭夭，灼灼其华。', meaning: '光彩照人', element: '火', gender: '女', py: 'zhuo2 hua2', strokes: [7, 14] },
  { chars: '依依', source: '《诗经·小雅·采薇》', text: '昔我往矣，杨柳依依。', meaning: '轻柔依恋', element: '土', gender: '女', py: 'yi1 yi1', strokes: [8, 8] },
  { chars: '静嘉', source: '《诗经·周颂·既醉》', text: '其告维何？笾豆静嘉。', meaning: '洁净美好', element: '金', gender: '女', py: 'jing4 jia1', strokes: [16, 14] },
  { chars: '燕燕', source: '《诗经·邶风·燕燕》', text: '燕燕于飞，差池其羽。', meaning: '轻盈自在', element: '土', gender: '女', py: 'yan4 yan4', strokes: [16, 16] },
  { chars: '宛丘', source: '《诗经·陈风·宛丘》', text: '子之汤兮，宛丘之上兮。', meaning: '高远之地', element: '土', gender: '中', py: 'wan3 qiu1', strokes: [8, 5] },
  { chars: '既明', source: '《诗经·大雅·烝民》', text: '既明且哲，以保其身。', meaning: '明智通达', element: '水', gender: '男', py: 'ji4 ming2', strokes: [9, 8] },
  { chars: '绿衣', source: '《诗经·邶风·绿衣》', text: '绿兮衣兮，绿衣黄里。', meaning: '清新雅致', element: '木', gender: '女', py: 'lv4 yi1', strokes: [14, 6] },
  { chars: '椒聊', source: '《诗经·唐风·椒聊》', text: '椒聊之实，蕃衍盈升。', meaning: '繁盛绵延', element: '木', gender: '中', py: 'jiao1 liao2', strokes: [12, 11] },
  { chars: '桃夭', source: '《诗经·周南·桃夭》', text: '桃之夭夭，灼灼其华。', meaning: '青春美好', element: '木', gender: '女', py: 'tao2 yao1', strokes: [10, 4] },
  { chars: '蒹葭', source: '《诗经·秦风·蒹葭》', text: '蒹葭苍苍，白露为霜。', meaning: '水边芦苇，清逸', element: '木', gender: '女', py: 'jian1 jia1', strokes: [16, 15] },
  { chars: '灵犀', source: '《诗经·周南·卷耳》', text: '采采卷耳，不盈顷筐。', meaning: '心有灵犀', element: '火', gender: '中', py: 'ling2 xi1', strokes: [24, 12] },
  { chars: '慧心', source: '《诗经·大雅·灵台》', text: '经始灵台，经之营之。', meaning: '聪慧之心', element: '火', gender: '女', py: 'hui4 xin1', strokes: [15, 4] },
  { chars: '婉如', source: '《诗经·郑风·野有蔓草》', text: '有美一人，婉如清扬。', meaning: '温婉美好', element: '土', gender: '女', py: 'wan3 ru2', strokes: [11, 6] },
  { chars: '子衿', source: '《诗经·郑风·子衿》', text: '青青子衿，悠悠我心。', meaning: '青衿学子的风雅', element: '木', gender: '中', py: 'zi3 jin1', strokes: [3, 9] },
  { chars: '攸宁', source: '《诗经·小雅·斯干》', text: '君子攸宁。', meaning: '安宁祥和', element: '金', gender: '中', py: 'you1 ning2', strokes: [7, 14] },
  { chars: '思成', source: '《诗经·周颂·思文》', text: '思文后稷，克配彼天。', meaning: '思有所成', element: '金', gender: '男', py: 'si1 cheng2', strokes: [9, 7] },
  { chars: '穆清', source: '《诗经·大雅·烝民》', text: '吉甫作诵，穆如清风。', meaning: '清和如风', element: '水', gender: '中', py: 'mu4 qing1', strokes: [16, 12] },
  { chars: '景行', source: '《诗经·小雅·车舝》', text: '高山仰止，景行行止。', meaning: '品行高尚', element: '木', gender: '男', py: 'jing3 xing2', strokes: [12, 6] },
  { chars: '既济', source: '《周易》卦名', text: '水火既济。', meaning: '事业有成', element: '水', gender: '男', py: 'ji4 ji4', strokes: [9, 18] },
  { chars: '维桢', source: '《诗经·大雅·文王》', text: '王国克生，维周之桢。', meaning: '栋梁之材', element: '木', gender: '男', py: 'wei2 zhen1', strokes: [14, 13] },

  // ===================== 楚辞（男楚辞） =====================
  { chars: '正则', source: '《楚辞·离骚》', text: '名余曰正则兮，字余曰灵均。', meaning: '公平有法则', element: '金', gender: '男', py: 'zheng4 ze2', strokes: [5, 9] },
  { chars: '灵均', source: '《楚辞·离骚》', text: '名余曰正则兮，字余曰灵均。', meaning: '灵善均调', element: '土', gender: '男', py: 'ling2 jun1', strokes: [24, 7] },
  { chars: '望舒', source: '《楚辞·离骚》', text: '前望舒使先驱兮，后飞廉使奔属。', meaning: '为月驾车之神', element: '水', gender: '中', py: 'wang4 shu1', strokes: [11, 12] },
  { chars: '羲和', source: '《楚辞·离骚》', text: '吾令羲和弭节兮。', meaning: '太阳之神', element: '火', gender: '中', py: 'xi1 he2', strokes: [16, 8] },
  { chars: '陆离', source: '《楚辞·离骚》', text: '长余佩之陆离。', meaning: '光彩绚烂', element: '火', gender: '中', py: 'lu4 li2', strokes: [16, 19] },
  { chars: '怀瑾', source: '《楚辞·九章·怀沙》', text: '怀瑾握瑜兮，穷不知所示。', meaning: '怀抱美玉', element: '火', gender: '男', py: 'huai2 jin3', strokes: [20, 16] },
  { chars: '嘉名', source: '《楚辞·离骚》', text: '肇锡余以嘉名。', meaning: '美好的名字', element: '木', gender: '中', py: 'jia1 ming2', strokes: [14, 6] },
  { chars: '修远', source: '《楚辞·离骚》', text: '路漫漫其修远兮。', meaning: '志存高远', element: '金', gender: '男', py: 'xiu1 yuan3', strokes: [10, 17] },
  { chars: '兰若', source: '《楚辞·九歌·湘夫人》', text: '沅有芷兮澧有兰。', meaning: '兰草杜若，高洁', element: '木', gender: '女', py: 'lan2 ruo4', strokes: [23, 11] },
  { chars: '承宇', source: '《楚辞·九章·涉江》', text: '云霏霏而承宇。', meaning: '胸襟开阔', element: '土', gender: '男', py: 'cheng2 yu3', strokes: [8, 6] },
  { chars: '杜若', source: '《楚辞·九歌·湘君》', text: '采芳洲兮杜若。', meaning: '香草高洁', element: '木', gender: '中', py: 'du4 ruo4', strokes: [7, 11] },
  { chars: '伯庸', source: '《楚辞·离骚》', text: '朕皇考曰伯庸。', meaning: '刚健中正', element: '水', gender: '男', py: 'bo2 yong1', strokes: [7, 11] },
  { chars: '湘君', source: '《楚辞·九歌·湘君》', text: '君不行兮夷犹。', meaning: '湘水之神', element: '水', gender: '中', py: 'xiang1 jun1', strokes: [13, 7] },
  { chars: '灵修', source: '《楚辞·离骚》', text: '夫唯灵修之故也。', meaning: '神明有德', element: '火', gender: '男', py: 'ling2 xiu1', strokes: [24, 10] },
  { chars: '若英', source: '《楚辞·九歌·云中君》', text: '华采衣兮若英。', meaning: '如花般华美', element: '木', gender: '女', py: 'ruo4 ying1', strokes: [11, 11] },
  { chars: '云中', source: '《楚辞·九歌·云中君》', text: '灵连蜷兮既留，烂昭昭兮未央。', meaning: '云端高远', element: '水', gender: '中', py: 'yun2 zhong1', strokes: [12, 4] },
  { chars: '少司命', source: '《楚辞·九歌·少司命》', text: '夫人兮自有美子。', meaning: '司命之神，福佑', element: '水', gender: '中', py: 'shao4 si1 ming4', strokes: [4, 8] },
  { chars: '嘉树', source: '《楚辞·九章·橘颂》', text: '后皇嘉树，橘徕服兮。', meaning: '美好的树木', element: '木', gender: '男', py: 'jia1 shu4', strokes: [14, 16] },
  { chars: '昭华', source: '《楚辞·九思》', text: '昭华衣兮楚楚。', meaning: '光明华美', element: '火', gender: '中', py: 'zhao1 hua2', strokes: [9, 14] },
  { chars: '辰良', source: '《楚辞·九歌·东皇太一》', text: '吉日兮辰良。', meaning: '良辰吉日', element: '金', gender: '中', py: 'chen2 liang2', strokes: [7, 7] },

  // ===================== 论语/大学/中庸/孟子（儒家） =====================
  { chars: '学而', source: '《论语·学而》', text: '学而时习之，不亦说乎？', meaning: '好学上进', element: '水', gender: '中', py: 'xue2 er2', strokes: [16, 6] },
  { chars: '里仁', source: '《论语·里仁》', text: '里仁为美。', meaning: '近仁向善', element: '火', gender: '中', py: 'li3 ren2', strokes: [7, 4] },
  { chars: '温故', source: '《论语·为政》', text: '温故而知新。', meaning: '温习旧知', element: '土', gender: '男', py: 'wen1 gu4', strokes: [13, 9] },
  { chars: '知新', source: '《论语·为政》', text: '温故而知新。', meaning: '不断求新', element: '火', gender: '中', py: 'zhi1 xin1', strokes: [8, 13] },
  { chars: '敏行', source: '《论语·里仁》', text: '讷于言而敏于行。', meaning: '行动勤勉', element: '水', gender: '男', py: 'min3 xing2', strokes: [11, 6] },
  { chars: '慎独', source: '《礼记·中庸》', text: '君子必慎其独也。', meaning: '独处自律', element: '金', gender: '中', py: 'shen4 du2', strokes: [13, 16] },
  { chars: '有朋', source: '《论语·学而》', text: '有朋自远方来。', meaning: '以诚交友', element: '水', gender: '男', py: 'you3 peng2', strokes: [6, 8] },
  { chars: '三省', source: '《论语·学而》', text: '吾日三省吾身。', meaning: '时常反省', element: '金', gender: '男', py: 'san1 xing3', strokes: [3, 9] },
  { chars: '弘毅', source: '《论语·泰伯》', text: '士不可以不弘毅。', meaning: '志远意坚', element: '水', gender: '男', py: 'hong2 yi4', strokes: [5, 15] },
  { chars: '致远', source: '《诫子书》', text: '非宁静无以致远。', meaning: '追求远大', element: '土', gender: '中', py: 'zhi4 yuan3', strokes: [9, 17] },
  { chars: '思齐', source: '《论语·里仁》', text: '见贤思齐焉。', meaning: '见贤思齐', element: '金', gender: '中', py: 'si1 qi2', strokes: [9, 14] },
  { chars: '博文', source: '《论语·雍也》', text: '君子博学于文。', meaning: '博学多才', element: '水', gender: '男', py: 'bo2 wen2', strokes: [12, 4] },
  { chars: '约礼', source: '《论语·雍也》', text: '约之以礼。', meaning: '知礼守约', element: '火', gender: '中', py: 'yue1 li3', strokes: [9, 18] },
  { chars: '安仁', source: '《论语·里仁》', text: '仁者安仁。', meaning: '安于仁德', element: '土', gender: '男', py: 'an1 ren2', strokes: [6, 4] },
  { chars: '知仁', source: '《论语·里仁》', text: '知者乐水，仁者乐山。', meaning: '知仁兼备', element: '火', gender: '中', py: 'zhi1 ren2', strokes: [8, 4] },
  { chars: '诚明', source: '《中庸》', text: '自诚明，谓之性。', meaning: '真诚明达', element: '金', gender: '中', py: 'cheng2 ming2', strokes: [14, 8] },
  { chars: '至善', source: '《大学》', text: '止于至善。', meaning: '追求至善', element: '金', gender: '中', py: 'zhi4 shan4', strokes: [6, 12] },
  { chars: '明德', source: '《大学》', text: '在明明德。', meaning: '光明之德', element: '水', gender: '中', py: 'ming2 de2', strokes: [8, 15] },
  { chars: '新民', source: '《大学》', text: '在亲民。', meaning: '日新其德', element: '金', gender: '中', py: 'xin1 min2', strokes: [13, 5] },
  { chars: '格物', source: '《大学》', text: '致知在格物。', meaning: '穷究事理', element: '木', gender: '男', py: 'ge2 wu4', strokes: [10, 8] },
  { chars: '致知', source: '《大学》', text: '致知在格物。', meaning: '穷理致知', element: '火', gender: '中', py: 'zhi4 zhi1', strokes: [9, 8] },
  { chars: '修身', source: '《大学》', text: '修身齐家治国平天下。', meaning: '修养身心', element: '金', gender: '男', py: 'xiu1 shen1', strokes: [10, 7] },
  { chars: '浩然', source: '《孟子·公孙丑上》', text: '我善养吾浩然之气。', meaning: '正气浩然', element: '水', gender: '男', py: 'hao4 ran2', strokes: [11, 12] },
  { chars: '思诚', source: '《孟子·离娄上》', text: '思诚者，人之道也。', meaning: '真诚为本', element: '金', gender: '中', py: 'si1 cheng2', strokes: [9, 14] },
  { chars: '知言', source: '《孟子·公孙丑上》', text: '我知言，我善养吾浩然之气。', meaning: '明辨言辞', element: '火', gender: '中', py: 'zhi1 yan2', strokes: [8, 7] },

  // ===================== 道德经/庄子（道家） =====================
  { chars: '上善', source: '《道德经》', text: '上善若水。', meaning: '至善之德', element: '金', gender: '中', py: 'shang4 shan4', strokes: [3, 12] },
  { chars: '若水', source: '《道德经》', text: '上善若水。', meaning: '利万物而不争', element: '木', gender: '中', py: 'ruo4 shui3', strokes: [11, 4] },
  { chars: '玄德', source: '《道德经》', text: '是谓玄德。', meaning: '深远之德', element: '火', gender: '男', py: 'xuan2 de2', strokes: [5, 15] },
  { chars: '守静', source: '《道德经》', text: '守静笃。', meaning: '内心宁静', element: '金', gender: '中', py: 'shou3 jing4', strokes: [6, 16] },
  { chars: '知白', source: '《道德经》', text: '知其白，守其黑。', meaning: '明知而谦', element: '水', gender: '男', py: 'zhi1 bai2', strokes: [8, 5] },
  { chars: '素朴', source: '《道德经》', text: '见素抱朴。', meaning: '质朴纯真', element: '木', gender: '中', py: 'su4 pu3', strokes: [10, 16] },
  { chars: '希夷', source: '《道德经》', text: '视之不见名曰夷。', meaning: '超然玄妙', element: '土', gender: '男', py: 'xi1 yi2', strokes: [7, 6] },
  { chars: '致虚', source: '《道德经》', text: '致虚极。', meaning: '虚静守中', element: '火', gender: '中', py: 'zhi4 xu1', strokes: [9, 12] },
  { chars: '知足', source: '《道德经》', text: '知足者富。', meaning: '知足常乐', element: '火', gender: '中', py: 'zhi1 zu2', strokes: [8, 7] },
  { chars: '守拙', source: '《道德经》', text: '大巧若拙。', meaning: '大巧若拙', element: '金', gender: '中', py: 'shou3 zhuo1', strokes: [6, 9] },
  { chars: '和光', source: '《道德经》', text: '和其光，同其尘。', meaning: '含藏光华', element: '水', gender: '中', py: 'he2 guang1', strokes: [8, 6] },
  { chars: '若愚', source: '《道德经》', text: '大智若愚。', meaning: '大智若愚', element: '木', gender: '中', py: 'ruo4 yu2', strokes: [11, 13] },
  { chars: '逍遥', source: '《庄子·逍遥游》', text: '逍遥乎寝卧其下。', meaning: '自在逍遥', element: '金', gender: '中', py: 'xiao1 yao2', strokes: [13, 13] },
  { chars: '大鹏', source: '《庄子·逍遥游》', text: '鲲之大，不知其几千里也。', meaning: '志在千里', element: '火', gender: '男', py: 'da4 peng2', strokes: [3, 19] },
  { chars: '若谷', source: '《道德经》', text: '虚怀若谷。', meaning: '胸怀宽广', element: '木', gender: '中', py: 'ruo4 gu3', strokes: [11, 7] },
  { chars: '守中', source: '《道德经》', text: '多言数穷，不如守中。', meaning: '持守中道', element: '金', gender: '中', py: 'shou3 zhong1', strokes: [6, 4] },

  // ===================== 周易 =====================
  { chars: '自强', source: '《周易·乾卦》', text: '天行健，君子以自强不息。', meaning: '奋发图强', element: '木', gender: '男', py: 'zi4 qiang2', strokes: [6, 12] },
  { chars: '厚德', source: '《周易·坤卦》', text: '地势坤，君子以厚德载物。', meaning: '宽厚仁德', element: '水', gender: '中', py: 'hou4 de2', strokes: [9, 15] },
  { chars: '载物', source: '《周易·坤卦》', text: '厚德载物。', meaning: '包容博大', element: '金', gender: '中', py: 'zai4 wu4', strokes: [13, 8] },
  { chars: '谦谦', source: '《周易·谦卦》', text: '谦谦君子，卑以自牧。', meaning: '谦逊有礼', element: '木', gender: '男', py: 'qian1 qian1', strokes: [17, 17] },
  { chars: '元吉', source: '《周易·坤卦》', text: '黄裳元吉。', meaning: '大吉大利', element: '木', gender: '中', py: 'yuan2 ji2', strokes: [4, 6] },
  { chars: '大有', source: '《周易·大有卦》', text: '火在天上，大有。', meaning: '丰盛富足', element: '火', gender: '男', py: 'da4 you3', strokes: [3, 6] },
  { chars: '同人', source: '《周易·同人卦》', text: '同人于野，亨。', meaning: '和同共济', element: '火', gender: '中', py: 'tong2 ren2', strokes: [6, 2] },
  { chars: '安贞', source: '《周易·坤卦》', text: '安贞吉。', meaning: '安宁贞正', element: '土', gender: '女', py: 'an1 zhen1', strokes: [6, 9] },
  { chars: '天行', source: '《周易·乾卦》', text: '天行健。', meaning: '刚健不息', element: '火', gender: '男', py: 'tian1 xing2', strokes: [4, 6] },
  { chars: '文明', source: '《周易·贲卦》', text: '文明以止，人文也。', meaning: '文采光明', element: '水', gender: '中', py: 'wen2 ming2', strokes: [4, 8] },
  { chars: '晋如', source: '《周易·晋卦》', text: '晋如摧如。', meaning: '前进向上', element: '火', gender: '中', py: 'jin4 ru2', strokes: [10, 6] },
  { chars: '泰然', source: '《周易·泰卦》', text: '天地交，泰。', meaning: '安泰自若', element: '火', gender: '中', py: 'tai4 ran2', strokes: [9, 12] },

  // ===================== 尚书/春秋 =====================
  { chars: '协和', source: '《尚书·尧典》', text: '协和万邦。', meaning: '协和安邦', element: '水', gender: '中', py: 'xie2 he2', strokes: [8, 8] },
  { chars: '钦明', source: '《尚书·尧典》', text: '钦明文思安安。', meaning: '恭敬明达', element: '金', gender: '中', py: 'qin1 ming2', strokes: [12, 8] },
  { chars: '文思', source: '《尚书·尧典》', text: '钦明文思安安。', meaning: '文思敏捷', element: '水', gender: '中', py: 'wen2 si1', strokes: [4, 9] },
  { chars: '允恭', source: '《尚书·尧典》', text: '允恭克让。', meaning: '诚信恭敬', element: '土', gender: '男', py: 'yun3 gong1', strokes: [4, 10] },
  { chars: '克明', source: '《尚书·尧典》', text: '克明俊德。', meaning: '能明大德', element: '木', gender: '中', py: 'ke4 ming2', strokes: [7, 8] },
  { chars: '俊德', source: '《尚书·尧典》', text: '克明俊德。', meaning: '才俊有德', element: '火', gender: '男', py: 'jun4 de2', strokes: [9, 15] },
  { chars: '安邦', source: '《尚书》', text: '协和万邦。', meaning: '安定邦国', element: '土', gender: '男', py: 'an1 bang1', strokes: [6, 11] },
  { chars: '思文', source: '《尚书·舜典》', text: '浚哲文明。', meaning: '文思深远', element: '金', gender: '中', py: 'si1 wen2', strokes: [9, 4] },
  { chars: '浚哲', source: '《尚书·舜典》', text: '浚哲文明，温恭允塞。', meaning: '深邃明智', element: '水', gender: '男', py: 'jun4 zhe2', strokes: [11, 10] },
  { chars: '明允', source: '《尚书·舜典》', text: '明允笃诚。', meaning: '明察诚信', element: '水', gender: '中', py: 'ming2 yun3', strokes: [8, 4] },
  { chars: '笃诚', source: '《尚书·舜典》', text: '明允笃诚。', meaning: '笃实真诚', element: '木', gender: '中', py: 'du3 cheng2', strokes: [16, 14] },

  // ===================== 唐诗宋词 =====================
  { chars: '清照', source: '李清照', text: '常记溪亭日暮。', meaning: '清丽婉约', element: '水', gender: '女', py: 'qing1 zhao4', strokes: [12, 13] },
  { chars: '若初', source: '纳兰性德《木兰花令》', text: '人生若只如初见。', meaning: '如初见般美好', element: '木', gender: '女', py: 'ruo4 chu1', strokes: [11, 7] },
  { chars: '明月', source: '苏轼《水调歌头》', text: '明月几时有？把酒问青天。', meaning: '光明皎洁', element: '水', gender: '中', py: 'ming2 yue4', strokes: [8, 4] },
  { chars: '一诺', source: '《史记·季布列传》', text: '得黄金百斤，不如得季布一诺。', meaning: '重信守诺', element: '火', gender: '中', py: 'yi1 nuo4', strokes: [1, 16] },
  { chars: '静思', source: '李白《静夜思》', text: '床前明月光。', meaning: '宁静善思', element: '金', gender: '女', py: 'jing4 si1', strokes: [16, 9] },
  { chars: '知秋', source: '《淮南子·说山训》', text: '见一叶落而知岁之将暮。', meaning: '洞察先机', element: '火', gender: '中', py: 'zhi1 qiu1', strokes: [8, 9] },
  { chars: '云帆', source: '李白《行路难》', text: '长风破浪会有时，直挂云帆济沧海。', meaning: '乘风破浪', element: '水', gender: '男', py: 'yun2 fan1', strokes: [12, 6] },
  { chars: '长歌', source: '李白', text: '长歌行。', meaning: '纵情高歌', element: '火', gender: '中', py: 'chang2 ge1', strokes: [8, 14] },
  { chars: '鹤鸣', source: '《诗经·小雅·鹤鸣》', text: '鹤鸣于九皋，声闻于天。', meaning: '声名远扬', element: '水', gender: '中', py: 'he4 ming2', strokes: [21, 14] },
  { chars: '松韵', source: '古典诗词', text: '松风清韵。', meaning: '清雅如松', element: '木', gender: '中', py: 'song1 yun4', strokes: [8, 19] },
  { chars: '兰亭', source: '王羲之《兰亭集序》', text: '会于会稽山阴之兰亭。', meaning: '文人雅集', element: '木', gender: '中', py: 'lan2 ting2', strokes: [23, 9] },
  { chars: '清和', source: '古典诗词', text: '天朗气清，惠风和畅。', meaning: '清朗平和', element: '水', gender: '中', py: 'qing1 he2', strokes: [12, 8] },
  { chars: '沐晴', source: '古典诗词', text: '雨过天晴，沐光而行。', meaning: '如沐暖阳', element: '水', gender: '女', py: 'mu4 qing2', strokes: [8, 12] },
  { chars: '望舒', source: '《楚辞·离骚》', text: '前望舒使先驱兮。', meaning: '为月驾车之神', element: '水', gender: '中', py: 'wang4 shu1', strokes: [11, 12] },
  { chars: '亦辰', source: '古典诗词', text: '吉日兮辰良。', meaning: '美好辰光', element: '金', gender: '中', py: 'yi4 chen2', strokes: [6, 7] },
  { chars: '书瑶', source: '古典诗词', text: '瑶琴书卷。', meaning: '书香如玉', element: '金', gender: '女', py: 'shu1 yao2', strokes: [10, 15] },
  { chars: '墨轩', source: '古典诗词', text: '笔墨轩昂。', meaning: '文墨轩昂', element: '水', gender: '男', py: 'mo4 xuan1', strokes: [15, 10] },
  { chars: '子墨', source: '《墨子》', text: '子墨子见染丝者而叹。', meaning: '文墨之才', element: '水', gender: '男', py: 'zi3 mo4', strokes: [3, 15] },
  { chars: '语嫣', source: '古典诗词', text: '笑语嫣然。', meaning: '巧笑嫣然', element: '木', gender: '女', py: 'yu3 yan1', strokes: [14, 14] },
  { chars: '静宜', source: '古典诗词', text: '静女其娈。', meaning: '安静宜人', element: '金', gender: '女', py: 'jing4 yi2', strokes: [16, 8] },
  { chars: '清瑶', source: '古典诗词', text: '清澈瑶池。', meaning: '清雅如玉', element: '水', gender: '女', py: 'qing1 yao2', strokes: [12, 15] },
  { chars: '思源', source: '《朱子家训》', text: '饮水思源。', meaning: '不忘本源', element: '金', gender: '中', py: 'si1 yuan2', strokes: [9, 14] },
  { chars: '承志', source: '古典诗词', text: '承前启后，继往开来。', meaning: '继承志向', element: '金', gender: '男', py: 'cheng2 zhi4', strokes: [8, 7] },
  { chars: '博远', source: '古典诗词', text: '博观而约取。', meaning: '博学致远', element: '水', gender: '男', py: 'bo2 yuan3', strokes: [12, 17] },
  { chars: '睿思', source: '古典诗词', text: '聪明睿智。', meaning: '睿智深思', element: '金', gender: '中', py: 'rui4 si1', strokes: [14, 9] },
  { chars: '彦博', source: '古典诗词', text: '俊彦博学。', meaning: '才俊博学', element: '木', gender: '男', py: 'yan4 bo2', strokes: [9, 12] },
  { chars: '晨曦', source: '古典诗词', text: '晨光熹微。', meaning: '清晨阳光', element: '火', gender: '中', py: 'chen2 xi1', strokes: [11, 20] },
  { chars: '昕然', source: '古典诗词', text: '昕昕然，日将出。', meaning: '晨光初现', element: '火', gender: '女', py: 'xin1 ran2', strokes: [8, 12] },
  { chars: '昊然', source: '古典诗词', text: '昊天罔极。', meaning: '广阔无边', element: '火', gender: '男', py: 'hao4 ran2', strokes: [8, 12] },
  { chars: '锦程', source: '古典诗词', text: '锦绣前程。', meaning: '前程似锦', element: '金', gender: '中', py: 'jin3 cheng2', strokes: [16, 12] },
  { chars: '瑞雪', source: '古典诗词', text: '瑞雪兆丰年。', meaning: '祥瑞之雪', element: '金', gender: '女', py: 'rui4 xue3', strokes: [14, 11] },
  { chars: '安宁', source: '古典诗词', text: '安之若素。', meaning: '安然宁静', element: '土', gender: '女', py: 'an1 ning2', strokes: [6, 14] },
  { chars: '悦心', source: '古典诗词', text: '心悦诚服。', meaning: '喜悦舒心', element: '金', gender: '女', py: 'yue4 xin1', strokes: [11, 4] },
  { chars: '婉清', source: '古典诗词', text: '清扬婉兮。', meaning: '温婉清丽', element: '土', gender: '女', py: 'wan3 qing1', strokes: [11, 12] },
  { chars: '子涵', source: '古典诗词', text: '涵养子德。', meaning: '涵养深厚', element: '水', gender: '中', py: 'zi3 han2', strokes: [3, 12] },
  { chars: '嘉懿', source: '《尚书》', text: '嘉言懿行。', meaning: '美好德行', element: '木', gender: '中', py: 'jia1 yi4', strokes: [14, 22] },
  { chars: '泽宇', source: '古典诗词', text: '润泽广宇。', meaning: '恩泽广布', element: '水', gender: '男', py: 'ze2 yu3', strokes: [17, 6] },
  { chars: '沐恩', source: '古典诗词', text: '沐浴皇恩。', meaning: '蒙受恩泽', element: '水', gender: '中', py: 'mu4 en1', strokes: [8, 10] },
  { chars: '书妍', source: '古典诗词', text: '书卷妍华。', meaning: '书香妍丽', element: '金', gender: '女', py: 'shu1 yan2', strokes: [10, 7] },

  // ===================== 诗经·续 =====================
  { chars: '静女', source: '《诗经·邶风·静女》', text: '静女其姝，俟我于城隅。', meaning: '娴静美好', element: '金', gender: '女', py: 'jing4 nv3', strokes: [16, 3] },
  { chars: '斯年', source: '《诗经·大雅·下武》', text: '於万斯年，受天之祜。', meaning: '岁月绵长', element: '金', gender: '中', py: 'si1 nian2', strokes: [12, 6] },
  { chars: '有匪', source: '《诗经·卫风·淇奥》', text: '有匪君子，如切如磋。', meaning: '文采斐然', element: '土', gender: '中', py: 'you3 fei3', strokes: [6, 10] },
  { chars: '云汉', source: '《诗经·大雅·云汉》', text: '倬彼云汉，昭回于天。', meaning: '天河高远', element: '水', gender: '中', py: 'yun2 han4', strokes: [12, 15] },
  { chars: '琴瑟', source: '《诗经·周南·关雎》', text: '琴瑟友之。', meaning: '和谐美好', element: '木', gender: '女', py: 'qin2 se4', strokes: [13, 13] },
  { chars: '清婉', source: '《诗经·郑风·野有蔓草》', text: '清扬婉兮。', meaning: '清丽温婉', element: '水', gender: '女', py: 'qing1 wan3', strokes: [12, 11] },
  { chars: '鸣珂', source: '《诗经·小雅·彤弓》', text: '钟鼓既设，一朝飨之。', meaning: '玉佩鸣响，雅贵', element: '水', gender: '中', py: 'ming2 ke1', strokes: [14, 10] },
  { chars: '采采', source: '《诗经·周南·卷耳》', text: '采采卷耳，不盈顷筐。', meaning: '繁盛采摘', element: '火', gender: '女', py: 'cai3 cai3', strokes: [8, 8] },
  { chars: '静淑', source: '《诗经·邶风·燕燕》', text: '终温且惠，淑慎其身。', meaning: '娴静贤淑', element: '金', gender: '女', py: 'jing4 shu1', strokes: [16, 11] },
  { chars: '思柔', source: '《诗经·大雅·抑》', text: '温温恭人，维德之基。', meaning: '温柔善思', element: '金', gender: '女', py: 'si1 rou2', strokes: [9, 9] },

  // ===================== 楚辞·续 =====================
  { chars: '江离', source: '《楚辞·离骚》', text: '扈江离与辟芷兮。', meaning: '香草名，高洁', element: '水', gender: '中', py: 'jiang1 li2', strokes: [7, 19] },
  { chars: '辟芷', source: '《楚辞·离骚》', text: '扈江离与辟芷兮。', meaning: '幽香之芷草', element: '木', gender: '女', py: 'pi4 zhi3', strokes: [13, 10] },
  { chars: '秋兰', source: '《楚辞·离骚》', text: '纫秋兰以为佩。', meaning: '秋日兰花，高洁', element: '木', gender: '女', py: 'qiu1 lan2', strokes: [9, 23] },
  { chars: '木兰', source: '《楚辞·离骚》', text: '朝饮木兰之坠露兮。', meaning: '木兰高洁', element: '木', gender: '女', py: 'mu4 lan2', strokes: [4, 23] },
  { chars: '云旗', source: '《楚辞·离骚》', text: '载云旗之委蛇。', meaning: '云为旗帜，气势', element: '水', gender: '中', py: 'yun2 qi2', strokes: [12, 14] },
  { chars: '芳泽', source: '《楚辞·离骚》', text: '芳与泽其杂糅兮。', meaning: '芬芳润泽', element: '木', gender: '女', py: 'fang1 ze2', strokes: [10, 17] },
  { chars: '昭明', source: '《楚辞·九歌》', text: '昭昭明兮。', meaning: '光明磊落', element: '火', gender: '中', py: 'zhao1 ming2', strokes: [9, 8] },
  { chars: '若华', source: '《楚辞·天问》', text: '羲和之未扬，若华何光？', meaning: '若木之花，光华', element: '木', gender: '女', py: 'ruo4 hua2', strokes: [11, 14] },
  { chars: '秉德', source: '《楚辞·九章·橘颂》', text: '秉德无私，参天地兮。', meaning: '秉持德行', element: '水', gender: '男', py: 'bing3 de2', strokes: [8, 15] },

  // ===================== 四书·续 =====================
  { chars: '敏思', source: '《论语·里仁》', text: '讷于言而敏于行。', meaning: '聪敏善思', element: '水', gender: '中', py: 'min3 si1', strokes: [11, 9] },
  { chars: '行健', source: '《周易·乾卦》', text: '天行健。', meaning: '刚健有力', element: '水', gender: '男', py: 'xing2 jian4', strokes: [6, 11] },
  { chars: '敬之', source: '《论语·学而》', text: '敬事而信。', meaning: '恭敬诚信', element: '木', gender: '中', py: 'jing4 zhi1', strokes: [13, 4] },
  { chars: '思远', source: '《论语·卫灵公》', text: '人无远虑，必有近忧。', meaning: '深谋远虑', element: '金', gender: '中', py: 'si1 yuan3', strokes: [9, 17] },
  { chars: '好学', source: '《论语·公冶长》', text: '敏而好学。', meaning: '勤学好问', element: '水', gender: '中', py: 'hao4 xue2', strokes: [6, 16] },
  { chars: '知礼', source: '《论语·尧曰》', text: '不知礼，无以立也。', meaning: '知书达礼', element: '火', gender: '中', py: 'zhi1 li3', strokes: [8, 18] },
  { chars: '仁厚', source: '《论语·学而》', text: '泛爱众，而亲仁。', meaning: '仁德宽厚', element: '金', gender: '男', py: 'ren2 hou4', strokes: [4, 9] },
  { chars: '义方', source: '《左传》', text: '爱子教之以义方。', meaning: '行义有方', element: '木', gender: '男', py: 'yi4 fang1', strokes: [13, 4] },

  // ===================== 道家·续 =====================
  { chars: '玄同', source: '《道德经》', text: '和光同尘，是谓玄同。', meaning: '玄妙大同', element: '水', gender: '中', py: 'xuan2 tong2', strokes: [5, 6] },
  { chars: '常德', source: '《道德经》', text: '常德不离，复归于婴儿。', meaning: '恒久之德', element: '火', gender: '中', py: 'chang2 de2', strokes: [11, 15] },
  { chars: '大盈', source: '《道德经》', text: '大盈若冲，其用不穷。', meaning: '充盈谦冲', element: '火', gender: '中', py: 'da4 ying2', strokes: [3, 9] },
  { chars: '长生', source: '《道德经》', text: '长生久视之道。', meaning: '长久安泰', element: '金', gender: '中', py: 'chang2 sheng1', strokes: [8, 5] },

  // ===================== 周易·续 =====================
  { chars: '中正', source: '《周易·乾卦》', text: '大哉乾元，中正以观天下。', meaning: '中正不偏', element: '金', gender: '男', py: 'zhong1 zheng4', strokes: [4, 5] },
  { chars: '履霜', source: '《周易·坤卦》', text: '履霜坚冰至。', meaning: '见微知著', element: '水', gender: '中', py: 'lv3 shuang1', strokes: [15, 17] },
  { chars: '贞吉', source: '《周易》', text: '贞吉，悔亡。', meaning: '贞正吉祥', element: '木', gender: '中', py: 'zhen1 ji2', strokes: [9, 6] },
  { chars: '利贞', source: '《周易·乾卦》', text: '元亨利贞。', meaning: '顺利贞正', element: '火', gender: '中', py: 'li4 zhen1', strokes: [7, 9] },
  { chars: '谦益', source: '《周易·谦卦》', text: '天道亏盈而益谦。', meaning: '谦逊受益', element: '木', gender: '中', py: 'qian1 yi4', strokes: [17, 10] },

  // ===================== 唐诗宋词·续 =====================
  { chars: '疏影', source: '林逋《山园小梅》', text: '疏影横斜水清浅。', meaning: '清雅疏朗', element: '木', gender: '女', py: 'shu1 ying3', strokes: [12, 15] },
  { chars: '暗香', source: '林逋《山园小梅》', text: '暗香浮动月黄昏。', meaning: '幽香浮动', element: '土', gender: '女', py: 'an4 xiang1', strokes: [13, 9] },
  { chars: '听雨', source: '蒋捷《虞美人》', text: '少年听雨歌楼上。', meaning: '宁静致远', element: '水', gender: '中', py: 'ting1 yu3', strokes: [22, 8] },
  { chars: '云舒', source: '《菜根谭》', text: '去留无意，漫随天外云卷云舒。', meaning: '从容自在', element: '水', gender: '中', py: 'yun2 shu1', strokes: [12, 12] },
  { chars: '静好', source: '《诗经·郑风》', text: '琴瑟在御，莫不静好。', meaning: '岁月静好', element: '金', gender: '女', py: 'jing4 hao3', strokes: [16, 6] },
  { chars: '皓轩', source: '古典诗词', text: '皓月轩昂。', meaning: '光明轩昂', element: '水', gender: '男', py: 'hao4 xuan1', strokes: [12, 10] },
  { chars: '清辉', source: '古典诗词', text: '清辉洒落。', meaning: '清澈光辉', element: '水', gender: '中', py: 'qing1 hui1', strokes: [12, 15] },
  { chars: '嘉禾', source: '《诗经·大雅·生民》', text: '天降嘉禾。', meaning: '丰收吉祥', element: '木', gender: '中', py: 'jia1 he2', strokes: [14, 5] },
  { chars: '瑞霖', source: '古典诗词', text: '瑞雨霖霖。', meaning: '祥瑞甘霖', element: '金', gender: '中', py: 'rui4 lin2', strokes: [14, 16] },
  { chars: '芷若', source: '《楚辞》', text: '沅有芷兮澧有兰。', meaning: '芷草与杜若', element: '木', gender: '女', py: 'zhi3 ruo4', strokes: [10, 11] },
  { chars: '兰心', source: '古典诗词', text: '蕙质兰心。', meaning: '如兰之心', element: '木', gender: '女', py: 'lan2 xin1', strokes: [23, 4] },
  { chars: '蕙质', source: '古典诗词', text: '蕙质兰心。', meaning: '蕙草之质', element: '木', gender: '女', py: 'hui4 zhi4', strokes: [18, 15] },
  { chars: '芳华', source: '《楚辞·九章》', text: '芳与泽其杂糅兮。', meaning: '芬芳年华', element: '木', gender: '女', py: 'fang1 hua2', strokes: [10, 14] },
  { chars: '锦绣', source: '古典诗词', text: '锦绣河山。', meaning: '华美如锦', element: '金', gender: '女', py: 'jin3 xiu4', strokes: [16, 10] },
  { chars: '思彤', source: '古典诗词', text: '彤管有炜。', meaning: '红火温暖', element: '火', gender: '女', py: 'si1 tong2', strokes: [9, 7] },
  { chars: '雨桐', source: '古典诗词', text: '梧桐更兼细雨。', meaning: '清雅如桐', element: '水', gender: '女', py: 'yu3 tong2', strokes: [8, 10] },
  { chars: '若萱', source: '古典诗词', text: '萱草忘忧。', meaning: '如萱忘忧', element: '木', gender: '女', py: 'ruo4 xuan1', strokes: [11, 15] },
  { chars: '书瑶', source: '古典诗词', text: '瑶琴书卷。', meaning: '书香如玉', element: '金', gender: '女', py: 'shu1 yao2', strokes: [10, 15] },
  { chars: '皓月', source: '古典诗词', text: '皓月当空。', meaning: '皎洁明月', element: '水', gender: '中', py: 'hao4 yue4', strokes: [12, 4] },
  { chars: '长宁', source: '古典诗词', text: '长乐安宁。', meaning: '长久安宁', element: '火', gender: '女', py: 'chang2 ning2', strokes: [8, 14] },
  { chars: '安然', source: '古典诗词', text: '安然处之。', meaning: '安稳泰然', element: '土', gender: '女', py: 'an1 ran2', strokes: [6, 12] },
  { chars: '悦宁', source: '古典诗词', text: '心悦宁静。', meaning: '喜悦安宁', element: '金', gender: '女', py: 'yue4 ning2', strokes: [11, 14] },
  { chars: '清越', source: '古典诗词', text: '清越之声。', meaning: '清亮超群', element: '水', gender: '中', py: 'qing1 yue4', strokes: [12, 12] },
  { chars: '望月', source: '古典诗词', text: '举头望明月。', meaning: '高远明朗', element: '水', gender: '中', py: 'wang4 yue4', strokes: [11, 4] },
];

// 按五行分组
function byElement() {
  const map = {};
  for (const c of CLASSICS) {
    (map[c.element] = map[c.element] || []).push(c);
  }
  return map;
}

// 按性别过滤
function byGender(gender) {
  if (gender === '男') return CLASSICS.filter(c => c.gender === '男' || c.gender === '中');
  if (gender === '女') return CLASSICS.filter(c => c.gender === '女' || c.gender === '中');
  return CLASSICS.slice();
}

export {
  CLASSICS,
  byElement,
  byGender,
};
