// 预设主题词汇库
const VOCAB_DB = {
  "超市": {
    core: ["shōu yín yuán 收银员", "huò jià 货架", "tuī chē 推车", "shōu yín tái 收银台"],
    items: ["píng guǒ 苹果", "niú nǎi 牛奶", "miàn bāo 面包", "jī dàn 鸡蛋", "shū cài 蔬菜", "shuǐ guǒ 水果", "bǐng gān 饼干"],
    env: ["chū kǒu 出口", "rù kǒu 入口", "dēng 灯", "biāo jià 标价", "gòu wù dài 购物袋"]
  },
  "医院": {
    core: ["yī shēng 医生", "hù shi 护士", "bìng rén 病人", "zhù yuàn bù 住院部"],
    items: ["tīng zhěn qì 听诊器", "zhù shè qì 注射器", "yào pǐn 药品", "bēng dài 绷带", "wēn dù jì 温度计", "xuè yā jì 血压计"],
    env: ["hòu zhěn shì 候诊室", "zhěn shì 诊室", "zǒu láng 走廊", "chuāng 窗", "chuáng 床"]
  },
  "公园": {
    core: ["xiǎo péng yǒu 小朋友", "lǎo rén 老人", "gōng yuán guǎn lǐ yuán 公园管理员"],
    items: ["qiū qiān 秋千", "huá tī 滑梯", "zì xíng chē 自行车", "fēng zhēng 风筝", "qì qiú 气球", "bīng qí lín 冰淇淋"],
    env: ["cǎo dì 草地", "hú 湖", "shù 树", "huā 花", "xiǎo lù 小路", "cháng páng 长椅"]
  },
  "学校": {
    core: ["lǎo shī 老师", "tóng xué 同学", "xiào zhǎng 校长"],
    items: ["shū bāo 书包", "jiào kē shū 教科书", "bǐ 笔", "chǐ 尺", "xiàng pí 橡皮", "hēi bǎn 黑板", "fěn bǐ 粉笔"],
    env: ["jiào shì 教室", "cāo chǎng 操场", "tú shū guǎn 图书馆", "zǒu láng 走廊", "chuāng hù 窗户"]
  },
  "厨房": {
    core: ["chú shī 厨师", "māma 妈妈"],
    items: ["guō 锅", "wǎn 碗", "kuài zi 筷子", "cài dāo 菜刀", "mǐ 米", "yóu 油", "yán 盐", "jiàng yóu 酱油"],
    env: ["zào tái 灶台", "bīng xiāng 冰箱", "chú guì 橱柜", "shuǐ lóng tóu 水龙头", "chuāng 窗"]
  },
  "动物园": {
    core: ["sì yǎng yuán 饲养员", "yóu kè 游客", "jiǎng jiě yuán 讲解员"],
    items: ["shí wù 食物", "shuǐ tǒng 水桶", "zhào xiàng jī 照相机", "dì tú 地图"],
    env: ["lǎo hǔ 老虎", "dà xiàng 大象", "cháng jǐng lù 长颈鹿", "xióng māo 熊猫", "hóu zi 猴子", "lóng zi 笼子", "wéi lán 围栏"]
  }
};
