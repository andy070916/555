/* 四縣腔拼音與多國擬音為創作參考；不同地區與語境的讀音可能有差異。 */
const HAKKA_DICTIONARY = [
{id:'mountain',category:'自然風景',hakka:'山',mandarin:'山、山巒',pinyin:'sanˊ',phoneticGuides:{en:'sahn',ja:'サン',ko:'산'},usageTip:'適合放在副歌開頭，拉長「山」字做開闊感。'},
{id:'wind',category:'自然風景',hakka:'風',mandarin:'風',pinyin:'fungˊ',phoneticGuides:{en:'foong',ja:'フン',ko:'풍'},usageTip:'可寫成吹過、帶走或回來的風，連結場景與心情。'},
{id:'sky',category:'自然風景',hakka:'天光',mandarin:'天空、天色',pinyin:'tienˊ gongˊ',phoneticGuides:{en:'tyen gong',ja:'ティエン ゴン',ko:'티엔 공'},usageTip:'以天光轉亮象徵新的開始，適合放在副歌收尾。'},
{id:'moon',category:'自然風景',hakka:'月光',mandarin:'月光',pinyin:'ngiedˋ gongˊ',phoneticGuides:{en:'nyet gong',ja:'ニェッ ゴン',ko:'녜트 공'},usageTip:'放慢拍點、留白一拍，營造夜晚的畫面。'},
{id:'garden',category:'自然風景',hakka:'花園',mandarin:'花園',pinyin:'faˊ ienˇ',phoneticGuides:{en:'fah yen',ja:'ファー イェン',ko:'파 옌'},usageTip:'可以接桐花、野花等意象，寫出季節的顏色。'},
{id:'paulownia',category:'自然風景',hakka:'桐花',mandarin:'油桐花',pinyin:'tungˇ faˊ',phoneticGuides:{en:'toong fah',ja:'トゥン ファー',ko:'퉁 파'},usageTip:'適合描寫初夏、白色花瓣或沿路飄落的景象。'},
{id:'heart',category:'情感日常',hakka:'心肝',mandarin:'心、心肝（親暱稱呼）',pinyin:'simˊ gonˊ',phoneticGuides:{en:'sim gon',ja:'シム ゴン',ko:'심 곤'},usageTip:'親密而溫柔的稱呼，適合情歌或家人對唱。'},
{id:'worry',category:'情感日常',hakka:'毋使愁',mandarin:'不用煩惱、別擔心',pinyin:'mˇ siiˊ seuˇ',phoneticGuides:{en:'m-see seu',ja:'ム シー セウ',ko:'음 시 세우'},usageTip:'用作副歌安慰句，重複兩次會有陪伴感。'},
{id:'miss',category:'情感日常',hakka:'想你',mandarin:'想念你',pinyin:'xiongˋ ngiˇ',phoneticGuides:{en:'shyong ngi',ja:'ション ギ',ko:'시옹 응이'},usageTip:'把想念寫得日常一點，例如在路上或飯桌邊想起你。'},
{id:'cherish',category:'情感日常',hakka:'惜',mandarin:'珍惜、疼惜',pinyin:'xiagˋ',phoneticGuides:{en:'shyak',ja:'シャク',ko:'샤크'},usageTip:'短促有力的一字，可作歌詞句尾或情緒落點。'},
{id:'sun',category:'節氣生活',hakka:'日頭',mandarin:'太陽、白天',pinyin:'ngidˋ teuˇ',phoneticGuides:{en:'nyit teu',ja:'ニッ テウ',ko:'닛 테우'},usageTip:'描寫曬衣、田間工作或午後日常，帶出生活溫度。'},
{id:'rain',category:'節氣生活',hakka:'落雨',mandarin:'下雨',pinyin:'logˋ iˋ',phoneticGuides:{en:'lok ee',ja:'ロッ イー',ko:'록 이'},usageTip:'適合用規律鼓點模仿雨聲，襯托等候與思念。'},
{id:'meal',category:'節氣生活',hakka:'食飯',mandarin:'吃飯',pinyin:'siidˋ ponˊ',phoneticGuides:{en:'sit pon',ja:'シッ ポン',ko:'싯 폰'},usageTip:'從一頓飯寫起，讓歌曲落在餐桌與團聚的細節。'},
{id:'newyear',category:'節氣生活',hakka:'過年',mandarin:'過年、新年',pinyin:'goˋ ngienˇ',phoneticGuides:{en:'goh nyen',ja:'ゴー ニェン',ko:'고 녠'},usageTip:'可搭配返鄉、圍爐、拜年等聲音與畫面。'},
{id:'hello',category:'聚落問候',hakka:'你好',mandarin:'你好',pinyin:'ngiˇ hoˋ',phoneticGuides:{en:'ngi ho',ja:'ギ ホー',ko:'응이 호'},usageTip:'用問候開場，像在巷口相遇，讓歌曲有故事起點。'},
{id:'home',category:'聚落問候',hakka:'屋下',mandarin:'家裡、家',pinyin:'vugˋ haˊ',phoneticGuides:{en:'vook hah',ja:'ヴッ ハー',ko:'북 하'},usageTip:'「轉屋下」能帶出歸途、故鄉與安定的情緒。'},
{id:'friend',category:'聚落問候',hakka:'朋友',mandarin:'朋友',pinyin:'penˇ iuˊ',phoneticGuides:{en:'pen yoh',ja:'ペン ヨー',ko:'펜 요'},usageTip:'適合寫青春同行的段落，節奏可以輕快明亮。'},
{id:'street',category:'聚落問候',hakka:'行街',mandarin:'逛街、在街上走',pinyin:'hangˇ gieˊ',phoneticGuides:{en:'hang gye',ja:'ハン ギェ',ko:'항 계'},usageTip:'加上街燈、店家或腳步聲，描寫聚落夜晚。'}
];
const SONG_TEMPLATES = {
themes:[
{id:'mountain-home',name:'山城歸途',mood:'溫暖、懷念、踏實',verseLines:4,chorusLines:4,suggestedWords:['山','風','屋下','想你']},
{id:'paulownia-summer',name:'初夏桐花',mood:'清新、明亮、帶點悸動',verseLines:4,chorusLines:4,suggestedWords:['桐花','花園','天光','朋友']},
{id:'village-breeze',name:'聚落晚風',mood:'慵懶、親切、微微感傷',verseLines:4,chorusLines:4,suggestedWords:['風','月光','行街','你好']},
{id:'youth-begins',name:'青春啟程',mood:'輕快、勇敢、充滿期待',verseLines:4,chorusLines:4,suggestedWords:['朋友','天光','山','毋使愁']},
{id:'table-lantern',name:'燈下團圓',mood:'溫馨、安心、家常',verseLines:4,chorusLines:4,suggestedWords:['食飯','屋下','心肝','過年']}
],
genres:[
{id:'indie-folk',name:'溫暖民謠 Indie Folk',bpm:88,sunoStyleTags:'warm indie folk, acoustic guitar, intimate vocal, organic percussion, heartfelt'},
{id:'city-pop',name:'復古都會 City Pop',bpm:108,sunoStyleTags:'retro city pop, groovy bass, electric piano, nostalgic synth, smooth vocal'},
{id:'acoustic-ballad',name:'木吉他抒情 Acoustic Ballad',bpm:76,sunoStyleTags:'acoustic ballad, fingerpicked guitar, emotional vocal, gentle strings, heartfelt'},
{id:'indie-pop',name:'輕快流行 Indie Pop',bpm:112,sunoStyleTags:'upbeat indie pop, bright guitar, catchy chorus, youthful vocal, handclaps'},
{id:'lofi-chill',name:'電子氛圍 Lo-fi Chill',bpm:82,sunoStyleTags:'lo-fi chill, mellow electronic, dusty beat, ambient texture, soft vocal'},
{id:'hakka-folk',name:'山歌新編 Hakka Folk Fusion',bpm:96,sunoStyleTags:'Hakka folk fusion, acoustic strings, pentatonic melody, warm ensemble vocal, modern folk'}
]};
