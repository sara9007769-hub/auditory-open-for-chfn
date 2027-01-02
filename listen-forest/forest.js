(()=>{
'use strict';
const lexicon=`
#餐具
湯匙 🥄 他是一種餐具。 他常放在桌上。 他前面圓圓的。 他可以舀湯喝。
叉子 叉 他是一種餐具。 他常放在餐桌上。 他有幾根尖齒。 他可以叉起水果。
筷子 🥢 他是一種餐具。 他兩根成一雙。 他細細長長的。 他可以夾菜。
碗 碗 他是一種餐具。 他常放在飯桌上。 他圓圓深深的。 他可以裝飯和湯。
盤子 盤 他是一種餐具。 他常放在飯桌上。 他圓圓扁扁的。 他可以裝菜。
杯子 杯 他是一種餐具。 他常放在桌上。 他的開口圓圓的。 他可以裝水喝。
吸管 吸 他是一種餐具。 他常插在飲料裡。 他細細長長的。 他可以吸飲料。
鍋子 🍲 他是一種廚房用具。 他常放在爐子上。 他可以裝很多水。 他可以煮湯。
飯匙 匙 他是一種餐具。 他常放在電鍋旁。 他前面寬寬扁扁的。 他可以盛飯。
水壺 壺 他可以裝水。 他有一個蓋子。 他常有一條背帶。 他能帶去上學。
#電器
電視 📺 他是一種電器。 他常放在客廳。 他有大大的螢幕。 他可以播放卡通。
冰箱 冰 他是一種電器。 他常放在廚房。 他裡面冰冰的。 他可以保存食物。
電風扇 扇 他是一種電器。 他夏天常出現。 他的葉片會轉。 他會吹出涼風。
冷氣 冷 他是一種電器。 他常裝在牆上。 他會吹出冷風。 他可以讓房間變涼。
洗衣機 洗 他是一種電器。 他常放在陽台。 他裡面會轉動。 他可以洗衣服。
電鍋 鍋 他是一種電器。 他常放在廚房。 他圓圓的有蓋子。 他可以煮飯。
吸塵器 塵 他是一種電器。 他常用來打掃。 他會發出嗡嗡聲。 他可以吸走灰塵。
吹風機 吹 他是一種電器。 他常在洗澡後用。 他會吹出暖風。 他可以吹乾頭髮。
微波爐 微 他是一種電器。 他常放在廚房。 他有門和按鈕。 他可以加熱食物。
檯燈 燈 他是一種電器。 他常放在書桌上。 他按一下就會亮。 他能照亮書本。
#日常用品
牙刷 🪥 他是日常用品。 他放在洗手台旁。 他有細細的刷毛。 他可以清潔牙齒。
漱口杯 漱 他是日常用品。 他常放在洗手台旁。 他可以裝水。 他在刷牙時用來漱口。
衛生紙 🧻 他是日常用品。 他常放在桌上。 他薄薄軟軟的。 他可以擦嘴巴。
梳子 梳 他是日常用品。 他有一排小齒。 他常放在鏡子旁。 他能理順頭髮。
毛巾 巾 他是日常用品。 他常掛在浴室。 他摸起來軟軟的。 他可以擦乾臉。
雨傘 ☂️ 他是日常用品。 他下雨時會用到。 他打開像大蘑菇。 他可以擋住雨水。
肥皂 🧼 他是日常用品。 他放在洗手台旁。 他摸起來滑滑的。 他搓一搓會起泡。
剪刀 ✂️ 他是日常用品。 他常放在抽屜裡。 他有兩片刀刃。 他可以剪紙。
時鐘 🕒 他是日常用品。 他常掛在牆上。 他有長短指針。 他會告訴你幾點。
枕頭 枕 他是日常用品。 他常放在床上。 他摸起來軟軟的。 他可以讓頭靠著睡覺。
#食物
白飯 🍚 他是一種食物。 他常裝在碗裡。 他白白的一粒粒。 他是用米煮的。
麵條 🍜 他是一種食物。 他常泡在湯裡。 他細細長長的。 他吃起來滑滑的。
雞蛋 🥚 他是一種食物。 他常放在冰箱裡。 他是橢圓形的。 他有硬硬的外殼。
麵包 🍞 他是一種食物。 他常在早餐時吃。 他有香香的外皮。 他是用麵粉烤成的。
披薩 🍕 他是一種食物。 他常裝在大紙盒裡。 他常切成三角形。 他上面常有起司。
餃子 🥟 他是一種食物。 他外皮薄薄的。 他裡面包著餡。 他長得像元寶。
優格 優 他是一種食物。 他常冰在冰箱裡。 他吃起來酸酸甜甜。 他可以用湯匙挖。
玉米 🌽 他是一種食物。 他常放進火鍋。 他有一排排小顆粒。 他咬起來甜甜的。
豆腐 豆 他是一種食物。 他常放在湯裡。 他白白方方的。 他是用黃豆做成的。
包子 包 他是一種食物。 他可以用電鍋蒸。 他圓圓胖胖的。 他裡面包著餡。
牛奶 🥛 他是一種飲料。 他常放在冰箱裡。 他白白的。 他來自乳牛。
蛋糕 🍰 他是一種點心。 他吃起來甜甜的。 他上面有奶油。 他上面能插蠟燭。
#水果
蘋果 🍎 他是一種水果。 他長在樹上。 他圓圓紅紅的。 他咬起來脆脆的。
香蕉 🍌 他是一種水果。 他長成一整串。 他黃黃彎彎的。 他要剝皮才能吃。
西瓜 🍉 他是一種水果。 他又大又圓。 他外皮是綠色的。 他裡面常常紅紅的。
草莓 🍓 他是一種水果。 他長得靠近地面。 他紅紅的像愛心。 他外面有小小的籽。
葡萄 🍇 他是一種水果。 他一串一串長著。 他小小圓圓的。 他常是紫色或綠色。
橘子 🍊 他是一種水果。 他冬天常吃得到。 他圓圓橘橘的。 他剝開後一瓣一瓣的。
鳳梨 🍍 他是一種水果。 他長在地面附近。 他頭上有綠葉。 他外皮粗粗刺刺的。
芭樂 芭 他是一種水果。 他外皮常是綠色的。 他果肉常是白色的。 他咬起來脆脆的。
芒果 🥭 他是一種水果。 他夏天常吃得到。 他果肉黃黃香香的。 他中間有一顆大種子。
奇異果 🥝 他是一種水果。 他外皮咖啡色。 他外皮毛毛的。 他切開有很多小黑籽。
#動物
狗狗 🐶 他是一種動物。 他常陪人一起生活。 他會搖尾巴。 他會汪汪叫。
貓咪 🐱 他是一種動物。 他喜歡曬太陽。 他有長長的鬍鬚。 他會喵喵叫。
大象 🐘 他是一種動物。 他身體大大的。 他耳朵大大的。 他有長長的鼻子。
長頸鹿 🦒 他是一種動物。 他常住在草原。 他身上有斑塊。 他有長長的脖子。
兔子 🐰 他是一種動物。 他喜歡吃草。 他有長長的耳朵。 他會蹦蹦跳跳。
獅子 🦁 他是一種動物。 他住在草原上。 他像一隻大貓。 他會大聲吼叫。
猴子 🐵 他是一種動物。 他常在樹上活動。 他很會爬樹。 他可以用手拿東西吃。
企鵝 🐧 他是一種動物。 他走路搖搖擺擺。 他肚子白白的。 他會游泳卻不會飛。
青蛙 🐸 他是一種動物。 他常住在池塘邊。 他會跳得很遠。 他會呱呱叫。
烏龜 🐢 他是一種動物。 他有四隻腳。 他背上有硬硬的殼。 他可以把頭縮進去。
魚兒 🐟 他是一種動物。 他住在水裡。 他身上有鱗片。 他會擺尾巴游泳。
恐龍 🦖 他是一種動物。 他活在很久以前。 他有長長的尾巴。 他可以比房子大。
#交通工具
公車 🚌 他是交通工具。 他在馬路上開。 他有很多座位。 他會在站牌停車。
火車 🚂 他是交通工具。 他在鐵軌上跑。 他有一節節車廂。 他可以載人到遠方。
捷運 🚇 他是交通工具。 他在城市裡跑。 他有時在地下跑。 他到站會開門。
飛機 ✈️ 他是交通工具。 他在天空中飛。 他有大大的翅膀。 他可以載人出國。
輪船 🚢 他是交通工具。 他在水面上。 他可以載很多人。 他能帶人過海。
消防車 🚒 他是交通工具。 他常常是紅色的。 他會載著消防員。 他可以幫忙滅火。
救護車 🚑 他是交通工具。 他有警示燈。 他會發出警笛聲。 他可以送病人去醫院。
警車 🚓 他是交通工具。 他有閃閃的警示燈。 他載著警察。 他可以幫警察巡邏。
垃圾車 🚛 他是交通工具。 他常開到巷口。 他會播放音樂。 他會收走垃圾。
挖土機 挖 他是工程車。 他常出現在工地。 他有長長的手臂。 他可以挖泥土。
腳踏車 🚲 他是交通工具。 他有兩個輪子。 他有兩個踏板。 他要用腳踩才會動。
汽車 🚗 他是交通工具。 他在馬路上開。 他通常有四個輪子。 他可以載全家出門。
#穿戴
帽子 🧢 他是穿戴用品。 他有各種顏色。 他戴在頭上。 他可以遮太陽。
襪子 🧦 他是成雙的。 他軟軟的。 他穿在腳上。 他穿在鞋子裡。
鞋子 👟 他是成雙的。 他有厚厚的底。 他穿在腳上。 他能保護小腳。
外套 🧥 他是一件衣服。 他穿在最外面。 他常有拉鍊。 他能幫你擋風。
褲子 👖 他是一件衣服。 他穿在腰上。 他有兩條褲管。 他讓雙腳穿過去。
手套 🧤 他是成雙的。 他套在手上。 他能包住手指。 他讓手暖暖的。
眼鏡 👓 他有兩片鏡片。 他有兩隻細腳。 他架在鼻子上。 他能幫你看清楚。
書包 🎒 他是一個袋子。 他有兩條背帶。 他常背在肩上。 他可以裝課本。
#玩具
積木 🧱 他是一種玩具。 他有好多形狀。 他一塊一塊的。 他可以疊成高塔。
氣球 🎈 他可以拿來玩。 他有很多顏色。 他吹氣會變大。 他破掉會砰一聲。
足球 ⚽ 他是一種球。 他圓圓的。 他在草地上滾。 他可以踢進球門。
拼圖 🧩 他是一種玩具。 他有好多小片。 他邊邊凹凹凸凸。 他拼好是一張圖。
風箏 🪁 他是一種玩具。 他有一條長線。 他喜歡有風的天氣。 他可以飛上天空。
小熊 🧸 他是一個玩偶。 他摸起來毛毛的。 他有圓圓的耳朵。 他可以抱著睡覺。
畫筆 🖌️ 他是畫畫的工具。 他有細長的柄。 他前面有軟毛。 他可以沾顏料。
鼓 🥁 他是一種樂器。 他圓圓的。 他可以用棒子敲。 他會咚咚響。
#大自然
太陽 ☀️ 他在天上。 他白天會出現。 他又亮又熱。 他讓大地暖暖的。
月亮 🌙 他在天上。 他晚上常出現。 他有時圓圓的。 他有時彎彎的。
星星 ⭐ 他在天上。 他晚上看得見。 他小小亮亮的。 他會一閃一閃。
彩虹 🌈 他在天空中。 他下雨後會出現。 他有好多顏色。 他彎彎的像座橋。
雲朵 ☁️ 他在天空中。 他白白的像棉花。 他會隨風飄。 他會變成不同形狀。
雨 🌧️ 他從天上落下。 他一滴一滴的。 他會滴答響。 他會弄濕衣服。
花朵 🌷 他長在花園裡。 他有很多顏色。 他有一片片花瓣。 他會吸引蜜蜂。
大樹 🌳 他長在土裡。 他有粗粗的樹幹。 他有好多葉子。 他能讓人乘涼。
`;
const words=[], categories=[];
for(const row of lexicon.trim().split('\n')){
if(row.startsWith('#')){categories.push(row.slice(1));continue}
const [name,art,...clues]=row.split(' ');
words.push({name,art,cat:categories.at(-1),clues});
}
const pairs=[
['牛奶','🥛','牛腩','🥩'],['兔子','🐰','肚子','肚'],['帽子','🧢','襪子','🧦'],['包子','包','刀子','🔪'],
['山','⛰️','三','3️⃣'],['魚','🐟','雨','🌧️'],['小狗','🐶','小手','🖐️'],['書包','🎒','麵包','🍞'],
['水餃','🥟','睡覺','😴'],['梨子','🍐','椅子','🪑'],null,['貓','🐱','帽','🧢'],
['雞','🐔','七','7️⃣'],['湯','🍲','糖','🍬'],['船','sound:11','床','sound:10'],['桃子','🍑','猴子','🐵'],
["藍","sound:0","狼","sound:1"],
["裡","sound:2","米","sound:3","你","sound:4"],
["梨","sound:5","泥","sound:6","迷","sound:7"],
["饅","sound:8","藍","sound:0","男","sound:9"],
["盤","sound:12","螃","sound:13"],
["妹","sound:14","內","sound:15","累","sound:16"],
["糕","sound:17","包","sound:18","刀","sound:19"],
["肚","sound:20","兔","sound:21","褲","sound:22"],
["老","sound:23","好","sound:24","飽","sound:25"],
["飛","sound:26","杯","sound:27"],
["豬","sound:28","書","sound:29"]
];
function phoneticKey(value){
const symbols=String(value??'').normalize('NFC').trim()
.replace(/[\u200b-\u200d\ufeff]/gu,'').replace(/[ˉ¯\u0304]/gu,'')
.replace(/[´\u0301]/gu,'ˊ').replace(/\u030c/gu,'ˇ').replace(/[`\u0300]/gu,'ˋ')
.replace(/[·•\u0307]/gu,'˙');
if(!symbols)return '';
const key=symbols.split(/[\s、，,／/|-]+/u).map(s=>s.replace(/˙([ㄅ-ㄩ]+)$/u,'$1˙')).join('');
return /^[ㄅ-ㄩˊˇˋ˙]+$/u.test(key)&&/[ㄅ-ㄩ]/u.test(key)?key:'';
}
function taiwanVoices(list){
const lang=v=>String(v.lang||'').toLowerCase().replace(/_/g,'-');
const rank=v=>(v.localService?8:0)+(/premium|頂級|特選/i.test(v.name)?4:/enhanced|natural|增強|進階|高品質|自然/i.test(v.name)?3:0)+(v.default?1:0);
return Array.from(list||[]).filter(v=>/^(?:zh|cmn|zh-cmn)(?:-hant)?-tw(?:-|$)/.test(lang(v)))
.sort((a,b)=>rank(b)-rank(a));
}
function setMandarin(u,voice,rate,clear,short,slow=false){
u.lang=voice&&!taiwanVoices([voice]).length?voice.lang.replaceAll('_','-'):'zh-TW';
if(voice)u.voice=voice;
u.pitch=1;u.volume=1;
const speed=Math.min(1.2,Math.max(.6,Number(rate)||.82));
u.rate=Math.max(.5,Math.round(speed*(clear&&short ? .93 : 1)*(slow ? .76 : 1)*100)/100);
}
const readings={
"藍":"ㄌㄢˊ","狼":"ㄌㄤˊ","裡":"ㄌㄧˇ","米":"ㄇㄧˇ","你":"ㄋㄧˇ","梨":"ㄌㄧˊ","泥":"ㄋㄧˊ","迷":"ㄇㄧˊ","饅":"ㄇㄢˊ","男":"ㄋㄢˊ","盤":"ㄆㄢˊ","螃":"ㄆㄤˊ","妹":"ㄇㄟˋ","內":"ㄋㄟˋ","累":"ㄌㄟˋ","糕":"ㄍㄠ","包":"ㄅㄠ","刀":"ㄉㄠ","肚":"ㄉㄨˋ","兔":"ㄊㄨˋ","褲":"ㄎㄨˋ","老":"ㄌㄠˇ","好":"ㄏㄠˇ","飽":"ㄅㄠˇ","飛":"ㄈㄟ","杯":"ㄅㄟ","豬":"ㄓㄨ","書":"ㄕㄨ","熊":"ㄒㄩㄥˊ","紅":"ㄏㄨㄥˊ","桃":"ㄊㄠˊ","門":"ㄇㄣˊ","狗":"ㄍㄡˇ","鞋":"ㄒㄧㄝˊ","車":"ㄔㄜ","花":"ㄏㄨㄚ",
'牛奶':'ㄋㄧㄡˊ ㄋㄞˇ','牛腩':'ㄋㄧㄡˊ ㄋㄢˇ','兔子':'ㄊㄨˋ ˙ㄗ','肚子':'ㄉㄨˋ ˙ㄗ',
'帽子':'ㄇㄠˋ ˙ㄗ','襪子':'ㄨㄚˋ ˙ㄗ','包子':'ㄅㄠ ˙ㄗ','刀子':'ㄉㄠ ˙ㄗ',
'山':'ㄕㄢ','三':'ㄙㄢ','魚':'ㄩˊ','雨':'ㄩˇ','小狗':'ㄒㄧㄠˇ ㄍㄡˇ','小手':'ㄒㄧㄠˇ ㄕㄡˇ',
'書包':'ㄕㄨ ㄅㄠ','麵包':'ㄇㄧㄢˋ ㄅㄠ','水餃':'ㄕㄨㄟˇ ㄐㄧㄠˇ','睡覺':'ㄕㄨㄟˋ ㄐㄧㄠˋ',
'梨子':'ㄌㄧˊ ˙ㄗ','椅子':'ㄧˇ ˙ㄗ','貓':'ㄇㄠ','帽':'ㄇㄠˋ','雞':'ㄐㄧ','七':'ㄑㄧ',
'湯':'ㄊㄤ','糖':'ㄊㄤˊ','船':'ㄔㄨㄢˊ','床':'ㄔㄨㄤˊ','桃子':'ㄊㄠˊ ˙ㄗ','猴子':'ㄏㄡˊ ˙ㄗ'
};
const meanings={"藍":"藍色","狼":"狼","裡":"盒子裡面","米":"米粒","你":"指向你","梨":"梨子","泥":"泥巴","迷":"迷路","饅":"饅頭","男":"男孩","床":"床","船":"船","盤":"盤子","螃":"螃蟹","妹":"妹妹","內":"門內","累":"很累","糕":"蛋糕","包":"包包","刀":"刀子","肚":"肚子","兔":"兔子","褲":"褲子","老":"老人","好":"好棒","飽":"吃飽","飛":"飛起來","杯":"杯子","豬":"豬","書":"書","牛奶":"牛奶","牛腩":"牛腩","牛肉":"牛肉","牛排":"牛排","牛油":"牛油","牛筋":"牛筋","魚":"魚","雨":"雨","熊":"熊","紅":"紅色","帽":"帽子","桃":"桃子","門":"門","狗":"狗","貓":"貓","鞋":"鞋子","車":"車","花":"花"};
function distinctPair(p){
if(!p||p.length<4||p.length%2)return false;
const keys=p.filter((_,i)=>i%2===0).map(w=>phoneticKey(readings[w]));
return keys.every(Boolean)&&new Set(keys).size===keys.length
}
const pairIds=pairs.map((_,i)=>i).filter(i=>distinctPair(pairs[i]));
function sidesOf(i){
const list=Array.from({length:pairs[i].length/2},(_,j)=>2*j);
return i===14?list.reverse():list
}
const pairTitle=i=>sidesOf(i).map(j=>pairs[i][j]).join('／');
function playableQuestion(q){
if(winterDeck(q))return q.week===winterStart&&Number.isInteger(q.idx)&&!!winterDeck(q).pool[q.idx];
if(q.m===2&&q.seq&&!q.opts)return Array.isArray(q.seq)&&q.seq.length>0&&q.seq.length<=4&&new Set(q.seq).size===q.seq.length&&
 q.seq.every(n=>words.some(w=>w.name===n)||db.user.some(w=>w.name===n));
if(modeFor(q)===6)return q.week===week&&q.topic==='noise'&&Number.isInteger(q.idx)&&!!scenes[q.idx]&&
 (!q.name||q.name===scenes[q.idx].name);
if(q.m===4){
if(isNewWord(q.topic))return q.week===week&&!!wordAt(q);
const t=q.topic==='feeling'?moodById(q.idx):q.topic==='unit'?units[q.idx]:shops[q.idx];
return q.week===week&&Object.hasOwn(topics,q.topic)&&!!t&&(q.topic!=='sort'||!!t.items[q.item]&&
 (!q.name?.includes(' · ')||q.name.startsWith(t.items[q.item].name+' · ')))
}
if(q.m===5)return q.week===week&&!!stems[q.idx];
if(q.m!==1)return true;
const p=pairs[q.pair];
return pairIds.includes(q.pair)&&sidesOf(q.pair).includes(q.side)&&
(!q.answer||q.answer[0]===p[q.side])&&(!q.name||q.name===p[q.side])&&
(!q.opts||sidesOf(q.pair).every(j=>q.opts.some(x=>x[0]===p[j])))
}
function cleanSavedRun(run){
if(!run)return null;
const index=run.qs.slice(0,run.i).filter(playableQuestion).length;
const qs=run.qs.filter(playableQuestion);
const c=run.config;
if(c?.m===1){
 delete c.soundForm;
 c.n=limited(c.n);c.sets=limited(c.sets,1);
 if(c.pair>=0)c.sets=1;
 const counts=new Map();
 for(let i=0;i<qs.length;i++){
  const p=qs[i].pair,n=counts.get(p)||0;
  if(i>=index&&!(i===index&&qs[i].outcome)&&(n>=5||(!n&&counts.size>=5))){qs.splice(i--,1);continue}
  counts.set(p,n+1)
 }
}
if(c&&(c.m===5||c.topic==='queue')){
 delete c.directExtra;delete c.activity
}
if(index>=qs.length)return null;
for(const q of qs.slice(index)){
 if(gameOf(q)===5){
  if(q.plus?.game===5)delete q.plus;
  if(q.directExtra){
   delete q.directExtra;
   if(!q.outcome){delete q.skill;q.plays=0;q.hints=0;q.selected=[]}
  }
 }
 if(q.m===1&&q.inSentence){
  delete q.inSentence;delete q.phraseIndex;
  if(q.answer)q.cues=q.answer.slice();
  if(!q.outcome){q.plays=0;q.miss=false;q.selected=[];delete q.currentReader;delete q.heardBy}
 }
 refreshPlaces(q);
 if(q.topic==='find3'&&!q.outcome)q.threeVoice='fixed';
 if(fourTask(q)&&q.answer&&!q.outcome&&q.cues?.some(c=>/比薩|敲一敲/.test(c))){
  prepareWinter(q);q.plays=0;q.tries=0;q.selected=[];q.manual=q.miss=q.slow=false;q.hints=0;
  delete q.currentReader;delete q.heardBy;delete q.introduced
 }
 if(q.topic==='feeling'&&q.answer&&!q.outcome)q.modelLine=expressions.find(t=>t.id===q.idx).sample;
 if(q.m===5&&q.answer&&!q.outcome&&q.modelLine!==stems[q.idx].example){
  prepareWeekly(q);q.plays=0;q.selected=[];q.miss=false;q.manual=false;
  delete q.currentReader;delete q.heardBy
 }
 if(q.m===6&&q.answer&&!q.outcome&&((q.pairVersion!==1&&q.selected?.length>0)||q.stage>=3&&(!validPairing(q)||![scenes[q.idx].a,scenes[q.idx].b].includes(q.askId)))){
  q.selected=[];q.pairVersion=1;resetExtras(q)
 }
if(q.m===6&&q.answer)refreshFoodCards(q);
 if(q.m===6&&q.answer&&q.opts?.length!==10){
  q.art=scenes[q.idx].art;q.opts=sceneCards(scenes[q.idx]);q.selected=[]
 }
 if(q.topic==='feeling'&&[q.opts,q.deck].some(list=>list?.some(x=>x[1]==='feeling:11'))){
  q.deck=vocabCards('feeling',moodById(q.idx));
  if(q.opts)q.opts=q.deck
 }
 if(q.m!==1)continue;
 if(q.deck)q.deck=soundCards(q.pair,q.deck);
 if(q.opts)q.opts=soundCards(q.pair,q.opts);
}
if(run.config?.recorded)run.config.recorded=run.config.recorded.filter(playableQuestion);
return {...run,qs,i:index};
}
const tales=[
['摘蘋果','誰在樹下？','牠想把什麼放進籃子？','小松鼠在果園裡摘蘋果。'],
['一起野餐','小松鼠和誰在一起？','牠們在分享什麼？','小松鼠把蘋果分給小兔子。'],
['下雨了','天氣變得怎麼樣？','牠們怎麼走回家？','下雨了，小松鼠和小兔子一起撐傘回家。'],
['睡前故事','兩個好朋友在哪裡？','牠們睡覺前在做什麼？','晚上，小松鼠和小兔子坐在窗邊一起看書。']
];
// Per story: title, cover, middle scene for the three-card game, sequencing prompt.
const books=[
 ['松鼠的一天',1,1,'小松鼠的一天，從哪張圖開始？'],
 ['小兔種花',3,2,'小兔怎麼種出花來？請按順序點圖。'],
 ['小熊堆雪人',3,1,'小熊先做什麼，才堆好雪人？'],
 ['小貓過生日',1,2,'小貓過生日，先做了什麼？'],
 ['小狗踩泥巴',1,2,'小狗去玩了，哪張圖最先發生？'],
 ['小象疊高高',2,2,'小象怎麼疊積木？請按順序點圖。'],
 ['小白熊釣魚',2,2,'小白熊去釣魚，哪一張要排在前面？'],
 ['毛毛蟲變身',1,1,'蝴蝶怎麼長大？請從最早的樣子開始。'],
 ['狐狸的草莓汁',3,2,'小狐狸做果汁，第一步要做什麼？'],
 ['紅氣球飛走了',2,2,'小灰兔玩氣球，哪件事先發生？']
].map(([title,cover,middle,intro])=>({title,cover,middle,intro}));
tales.push(
 ['放種子','小兔手上拿著什麼？','種子要放在哪裡？','小兔把種子種進土裡。'],
 ['澆澆水','小兔正在做什麼？','水從哪裡流出來？','小兔拿著水壺澆水。'],
 ['發芽了','土裡冒出什麼？','小芽有幾片葉子？','過了幾天，種子發芽了。'],
 ['向日葵開了','花是什麼顏色？','小兔為什麼這麼開心？','向日葵開了，比小兔還高！'],

 ['滾雪球','小熊在推什麼？','雪球越滾會變得怎麼樣？','小熊在雪地上滾雪球。'],
 ['放上小雪球','哪一顆雪球比較大？','小雪球要放在哪裡？','小熊把小雪球放在大雪球上。'],
 ['做鼻子','小熊手裡拿著什麼？','紅蘿蔔變成了什麼？','小熊用紅蘿蔔做雪人的鼻子。'],
 ['雪人的帽子','雪人頭上戴著什麼？','小熊想跟雪人說什麼？','雪人戴上藍色的帽子，笑了！'],

 ['插蠟燭','小貓拿著什麼？','蠟燭要插在哪裡？','小貓要把蠟燭插在蛋糕上。'],
 ['許願','蠟燭上面亮亮的是什麼？','你想許什麼願望？','蠟燭亮了，小貓許了一個願。'],
 ['吹蠟燭','小貓的嘴巴怎麼了？','火焰還在嗎？','呼！小貓把蠟燭吹熄了。'],
 ['吃蛋糕','小貓用什麼吃蛋糕？','你猜蛋糕是什麼味道？','小貓吃了一口甜甜的蛋糕。'],

 ['跑向泥坑','小狗往哪裡跑？','你猜等一下會發生什麼事？','小狗朝泥坑跑過去。'],
 ['全身都是泥','小狗坐在哪裡？','小狗怎麼弄髒的？','噗通！小狗濺得滿身都是泥。'],
 ['泡泡澡','小狗在哪裡洗澡？','小狗為什麼要洗澡？','小狗在浴缸裡洗泡泡澡。'],
 ['擦乾身體','小狗身上裹著什麼？','洗完澡的小狗看起來怎麼樣？','小狗用浴巾擦乾身體，又乾淨了。'],

 ['拿起積木','小象用哪裡拿積木？','拿起來的是什麼顏色？','小象用長鼻子拿起紅積木。'],
 ['疊積木','小象把黃積木放在哪裡？','現在疊了幾塊？','小象把積木一塊一塊疊起來。'],
 ['積木高塔','小象疊出了什麼？','最高的那塊是什麼形狀？','積木塔疊好了，塔頂尖尖的。'],
 ['高塔倒了','積木怎麼了？','你會怎麼安慰小象？','哎呀！積木塔倒下來了。'],

 ['湖邊等魚','小白熊坐在哪裡？','牠在等什麼？','小白熊坐在湖邊等魚上鉤。'],
 ['用力拉','釣竿怎麼彎了？','小白熊為什麼這麼用力？','水花濺起來，小白熊用力拉。'],
 ['魚上鉤了','小白熊釣到了什麼？','魚是什麼顏色？','一條橘色的魚被拉出水面。'],
 ['水桶裡的魚','魚現在在哪裡？','水桶裡為什麼要有水？','小白熊把魚放進裝了水的桶子裡。'],

 ['葉子上的卵','葉子上有什麼？','這些小小的卵像什麼？','綠葉上有幾顆小小的卵。'],
 ['毛毛蟲吃葉子','誰在吃葉子？','葉子上怎麼有洞？','毛毛蟲孵出來，大口吃葉子。'],
 ['變成蛹','樹枝下掛著什麼？','你猜蛹裡面有什麼變化？','毛毛蟲變成蛹，掛在樹枝下。'],
 ['蝴蝶飛出來','誰飛到花朵旁邊？','翅膀上有哪些顏色？','蝴蝶從蛹裡飛出來了！'],

 ['洗草莓','小狐狸在洗什麼？','為什麼要先洗水果？','小狐狸把草莓洗乾淨。'],
 ['放進果汁機','草莓要放進哪裡？','草莓是什麼顏色？','小狐狸把草莓放進果汁機。'],
 ['打果汁','果汁機裡有什麼變化？','果汁機轉起來有什麼聲音？','果汁機轉呀轉，草莓變成果汁。'],
 ['喝草莓汁','小狐狸用什麼喝果汁？','你覺得果汁好喝嗎？','小狐狸用吸管喝草莓汁。'],

 ['扁扁的氣球','小灰兔拿著什麼？','要怎麼讓氣球鼓起來？','小灰兔拿著扁扁的紅氣球。'],
 ['幫氣球打氣','小灰兔正在做什麼？','氣球有什麼變化？','小灰兔用打氣筒幫氣球打氣。'],
 ['牽著氣球','小灰兔抓住了什麼？','如果放手，氣球會怎麼樣？','小灰兔拉著線，氣球飄起來了。'],
 ['氣球飛走了','氣球飛到哪裡去了？','小灰兔為什麼哭了？','紅氣球飛走了，小灰兔好難過。']
);
books.forEach((b,i)=>{tales[i*4][4]=b.intro});
// Keep IDs 0–39 and their recording keys stable. Each book gets two new
// scenes, inserted at the indicated positions in the six-card version only.
const extraScenes=[
 [[0,'提著空籃子','小松鼠提著什麼？','籃子裡有東西嗎？','小松鼠提著空籃子，走進果園。'],
  [5,'睡著了','誰睡著了？','睡前看的書在哪裡？','書闔起來了，兩個好朋友睡著了。']],
 [[0,'裝泥土','小兔拿著什麼工具？','小兔把土放進哪裡？','小兔把土鏟進花盆裡。'],
  [4,'長出花苞','莖上長出了什麼？','花苞打開了嗎？','小芽越長越高，長出了花苞。']],
 [[0,'接雪花','天上飄下什麼？','小熊伸出手做什麼？','下雪了，小熊伸手接雪花。'],
  [4,'樹枝做手','小熊拿著什麼？','樹枝變成雪人的什麼？','小熊用樹枝做雪人的手。']],
 [[0,'放上草莓','小貓拿著什麼？','草莓要放在哪裡？','小貓把草莓放在蛋糕上。'],
  [5,'吃飽了','盤子裡還有蛋糕嗎？','小貓臉上沾了什麼？','蛋糕吃完了，小貓摸摸肚子。']],
 [[2,'泥腳印','地上有什麼？','是誰留下的腳印？','小狗走進浴室，留下一串泥腳印。'],
  [4,'沖掉泡泡','水從哪裡灑下來？','小狗身上的泡泡怎麼了？','小狗用水把泡泡沖掉。']],
 [[1,'疊成兩層','小象疊了幾塊積木？','紅積木下面是什麼顏色？','小象把紅積木疊在藍積木上。'],
  [3,'放上紫積木','小象又加了哪一塊？','地上還有哪一塊？','小象又疊上綠色和紫色的積木。']],
 [[0,'出發釣魚','小白熊提著什麼？','牠要去哪裡？','小白熊帶著釣竿和水桶去湖邊。'],
  [5,'小魚回家','小白熊把水桶怎麼了？','小魚游回哪裡？','小白熊把小魚放回湖裡。']],
 [[1,'從卵裡探頭','誰從卵裡探出頭？','旁邊的卵破了嗎？','小毛毛蟲從卵裡探出頭。'],
  [4,'蝴蝶鑽出蛹','誰從蛹裡鑽出來？','牠的翅膀張開了嗎？','蝴蝶鑽出蛹，翅膀還合著。']],
 [[0,'摘草莓','小狐狸在摘什麼？','摘下來的草莓放在哪裡？','小狐狸摘了一籃紅草莓。'],
  [4,'倒草莓汁','小狐狸在倒什麼？','果汁倒進哪裡？','小狐狸把草莓汁倒進杯子裡。']],
 [[2,'綁上白線','小灰兔在綁什麼？','為什麼要綁線？','小灰兔在氣球上綁了一條白線。'],
  [5,'朋友的擁抱','誰來抱抱小灰兔？','你會怎麼安慰小灰兔？','小白兔抱抱牠，小灰兔笑了。']]
];
const baseSceneCount=tales.length;
books.forEach((b,i)=>{
 b.full=Array.from({length:4},(_,j)=>i*4+j);
 for(const [at,...scene] of extraScenes[i]){
  b.full.splice(at,0,tales.length);
  tales.push(scene)
 }
});


// Four-panel editions are appended after the original 60 scenes. Each listening
// edition has its own text and three [category, spoken prompt, parent key] rows.
const newBooks=[
 ['小鴨的紙船',2,'小鴨怎麼做出紙船？',[
  ['拿紅紙','小鴨拿著什麼？','紙是什麼顏色？','小鴨拿出一張紅紙。'],
  ['做紙船','小鴨把紙放在哪裡？','你猜牠想做什麼？','小鴨在桌上做紙船。'],
  ['紙船下水','小鴨在池塘邊做什麼？','紙船放在哪裡？','小鴨把紙船放到水面上。'],
  ['跟船揮手','紙船往哪裡去？','你想跟紙船說什麼？','紙船越飄越遠，小鴨跟它說再見。']
 ],{
  30:['早上，小鴨在池塘邊用紅紙做了一艘小船。牠把小船放進水裡，船就飄走了。',[
   ['誰','誰做了小船？','小鴨'],['哪裡','小鴨在哪裡做船？','池塘邊'],['什麼','小鴨用什麼做船？','紅紙']
  ]],
  50:['早上，小鴨坐在池塘邊的木頭椅子上，用紅紙做了一艘小船。牠把紙船放進水裡，風吹來了，小紙船就跟著風飄到一朵花旁邊。',[
   ['何時','小鴨什麼時候做紙船？','早上'],['什麼','小鴨坐在什麼上面？','木頭椅子'],['哪裡','紙船最後飄到哪裡？','一朵花旁邊']
  ]]
 }],
 ['熊貓的早餐',2,'小熊貓怎麼做早餐？',[
  ['準備吐司','盤子裡放了什麼？','有幾片吐司？','小熊貓在盤子裡放了兩片吐司。'],
  ['放生菜','綠色的是什麼？','生菜要放在哪裡？','小熊貓把生菜放在吐司上。'],
  ['加番茄','生菜上多了什麼？','你還想放什麼？','小熊貓又放上幾片紅紅的蔬菜。'],
  ['吃三明治','早餐做好了嗎？','你想跟誰一起吃？','小熊貓張大嘴巴，準備吃三明治。']
 ],{
  30:['早上，小熊貓在廚房裡做早餐。牠把綠色的生菜夾進吐司裡，做成了三明治。',[
   ['誰','誰在做早餐？','小熊貓'],['哪裡','小熊貓在哪裡做早餐？','廚房'],['什麼','小熊貓做了什麼早餐？','三明治']
  ]],
  50:['早上，小熊貓走進廚房，把兩片吐司放在白色的盤子裡。牠先放上生菜，再蓋上第二片吐司，做成了三明治，開心地咬了一大口。',[
   ['什麼','盤子是什麼顏色？','白色'],['先後','小熊貓先在吐司上放了什麼？','生菜'],['做什麼','做好三明治以後，小熊貓做了什麼？','吃了一大口']
  ]]
 }],
 ['狐狸放風箏',1,'小狐狸怎麼放風箏？',[
  ['拿風箏','小狐狸拿著什麼？','風箏是什麼顏色？','小狐狸帶著黃色的風箏到草地上。'],
  ['跑起來','小狐狸怎麼跑？','風箏怎麼了？','小狐狸在草地上跑，風箏飛起來了。'],
  ['飛得真高','小狐狸往哪裡看？','牠的手抓著什麼？','小狐狸拉著線，風箏越飛越高。'],
  ['一起看風箏','誰來了？','你覺得牠們的心情怎麼樣？','小白兔和小狐狸一起看風箏。']
 ],{
  30:['下午，小狐狸跑到公園放黃色的風箏。風箏飛得好高，小白兔也跑來一起看。',[
   ['何時','小狐狸什麼時候去公園？','下午'],['做什麼','小狐狸去公園做什麼？','放風箏'],['誰','誰跑來一起看？','小白兔']
  ]],
  50:['下午，小狐狸帶著黃色的風箏到公園玩。風一吹，牠就拉著風箏線往前跑，風箏飛得比樹還高。小白兔看見了，開心得跳了起來。',[
   ['哪裡','小狐狸在哪裡放風箏？','公園'],['什麼','風箏飛得比什麼還高？','樹'],['做什麼','小白兔開心的時候做了什麼？','跳起來']
  ]]
 }],
 ['刺蝟的紅葉',1,'小刺蝟怎麼把葉子帶回家？',[
  ['樹葉飄下來','小刺蝟看見了什麼？','葉子從哪裡飄下來？','紅色的葉子從樹上飄下來。'],
  ['撿一片葉子','小刺蝟拿起了什麼？','你會選哪一片？','小刺蝟拿起一片紅葉。'],
  ['放進書裡','小刺蝟打開什麼？','葉子要放在哪裡？','小刺蝟把葉子放進書裡。'],
  ['打開來看','書裡多了什麼？','你想把這本書給誰看？','小刺蝟打開書，給大家看紅葉。']
 ],{
  30:['早上，小刺蝟去公園玩。牠看見紅葉從樹上飄下來，就拿起了一片夾在書裡。',[
   ['誰','誰去公園玩？','小刺蝟'],['什麼','葉子是什麼顏色？','紅色'],['哪裡','小刺蝟把葉子夾在哪裡？','書裡']
  ]],
  50:['早上，小刺蝟在公園裡走走，一片紅色的葉子剛好落在牠的腳邊。牠把葉子帶回家，打開最喜歡的故事書，把紅葉夾在書裡面。',[
   ['何時','小刺蝟什麼時候去公園？','早上'],['哪裡','紅葉落在小刺蝟的哪裡？','腳邊'],['做什麼','回家以後，小刺蝟怎麼收好紅葉？','把紅葉夾在故事書裡']
  ]]
 }],
 ['小狗堆沙堡',3,'小狗怎麼堆出沙堡？',[
  ['到海邊','小狗到了哪裡？','牠帶了什麼？','小狗帶著水桶和鏟子到海邊。'],
  ['把沙裝滿','小狗用什麼挖沙？','沙要放在哪裡？','小狗把沙裝進藍色的水桶裡。'],
  ['水桶倒過來','水桶怎麼了？','拿起水桶會看到什麼？','小狗把水桶倒過來，做出一座小塔。'],
  ['沙堡蓋好了','沙堡上面有什麼？','你還想蓋什麼？','小狗在沙堡上插了一面小紅旗。']
 ],{
  30:['下午，小狗帶著藍色的水桶去海邊玩。牠用鏟子挖了好多沙，堆出一座沙堡。',[
   ['誰','誰去海邊？','小狗'],['什麼','水桶是什麼顏色？','藍色'],['做什麼','小狗用沙堆出了什麼？','沙堡']
  ]],
  50:['下午，小狗帶著水桶和鏟子到海邊玩。牠先把沙裝進藍色的水桶裡，再把水桶倒過來，堆出了一座沙堡，最後插上一面小紅旗。',[
   ['哪裡','小狗去哪裡玩？','海邊'],['先後','小狗先把沙裝進什麼裡面？','水桶'],['什麼','沙堡上最後插了什麼？','小紅旗']
  ]]
 }],
 ['小貓吹泡泡',2,'小貓怎麼吹出泡泡？',[
  ['拿泡泡水','小貓手上有什麼？','你猜牠要玩什麼？','小貓拿出一瓶泡泡水。'],
  ['吹一吹','小貓的嘴巴怎麼了？','牠吹出了什麼？','小貓輕輕一吹，吹出一個泡泡。'],
  ['飛上天','泡泡往哪裡飛？','你覺得泡泡像什麼？','一個又一個泡泡飛上天空。'],
  ['碰碰泡泡','小貓想做什麼？','摸到泡泡會怎麼樣？','小貓伸手一摸，泡泡就破了。']
 ],{
  30:['下午，小貓在花園裡吹泡泡。一個大泡泡飄到牠面前，牠伸手一摸，泡泡破了。',[
   ['哪裡','小貓在哪裡玩？','花園'],['做什麼','小貓在玩什麼？','吹泡泡'],['結果','小貓摸到泡泡，泡泡怎麼了？','破了']
  ]],
  50:['下午，小貓帶著一瓶泡泡水到花園玩。牠對著小圈圈吹了一口氣，好多泡泡飛起來。一個大泡泡飄到鼻子前面，一下子就破了。',[
   ['何時','小貓什麼時候去花園？','下午'],['什麼','小貓帶了什麼去花園？','泡泡水'],['哪裡','大泡泡飛到哪裡才破掉？','鼻子前面']
  ]]
 }],
 ['星星餅乾',3,'小白兔怎麼做星星餅乾？',[
  ['把麵糰壓平','小白兔在做什麼？','麵糰變成什麼樣子？','小白兔把麵糰壓得扁扁的。'],
  ['壓出星星','這是什麼形狀？','你還想做什麼形狀？','小白兔在麵糰上壓出星星。'],
  ['等餅乾','餅乾在哪裡？','你猜聞起來怎麼樣？','小白兔看著烤箱裡的餅乾。'],
  ['餅乾出爐','盤子裡有什麼？','你想把餅乾分給誰？','一盤香香的星星餅乾做好了。']
 ],{
  30:['早上，小白兔在廚房做星星餅乾。餅乾烤好了，牠把餅乾放在白色的盤子裡。',[
   ['誰','誰在做餅乾？','小白兔'],['什麼','餅乾是什麼形狀？','星星'],['哪裡','小白兔把餅乾放在哪裡？','白色的盤子裡']
  ]],
  50:['下午，小白兔想做個點心。牠在廚房裡把麵糰壓平，再壓出一顆顆星星。媽媽幫忙把餅乾放進烤箱，香香的星星餅乾就烤好了。',[
   ['何時','小白兔什麼時候做點心？','下午'],['誰','誰幫小白兔烤餅乾？','媽媽'],['哪裡','媽媽把餅乾放進哪裡？','烤箱']
  ]]
 }],
 ['小花臉洗襪子',1,'小花臉怎麼把襪子洗乾淨？',[
  ['襪子髒了','小花臉拿著什麼？','襪子上面怎麼了？','小花臉的紅襪子沾到了泥巴。'],
  ['搓一搓','小花臉在做什麼？','水盆裡有什麼？','小花臉用肥皂搓洗襪子。'],
  ['曬襪子','小花臉把襪子掛在哪裡？','為什麼要掛起來？','小花臉把襪子掛起來曬太陽。'],
  ['穿上襪子','襪子變得怎麼樣？','牠的心情怎麼樣？','小花臉穿上了乾淨的紅襪子。']
 ],{
  30:['早上，小花臉的紅襪子沾了泥巴。牠就在院子裡洗好襪子，再掛起來曬太陽。',[
   ['誰','誰的襪子髒了？','小花臉'],['什麼','襪子沾到了什麼？','泥巴'],['哪裡','小花臉在哪裡洗襪子？','院子裡']
  ]],
  50:['早上，小花臉在院子裡玩，紅襪子沾到了泥巴。牠用肥皂把紅襪子搓洗乾淨，再把紅襪子掛起來曬太陽。到了下午，襪子就乾了。',[
   ['什麼','小花臉用什麼洗襪子？','肥皂'],['做什麼','洗好襪子以後，小花臉做了什麼？','掛起來曬太陽'],['何時','襪子什麼時候乾了？','下午']
  ]]
 }],
 ['小象來澆水',2,'小象怎麼幫助小花？',[
  ['小花低頭','小花怎麼了？','小象在想什麼？','小象看見小花低著頭。'],
  ['吸水','小象用什麼吸水？','水在哪裡？','小象用長鼻子吸起桶子裡的水。'],
  ['噴水','小象在做什麼？','水從哪裡噴出來？','小象把水噴在小花上。'],
  ['抬起頭','小花有什麼變化？','小象為什麼笑了？','小花抬起頭，小象開心地笑了。']
 ],{
  30:['下午，小象在花園看見小花低著頭。牠用長鼻子幫小花澆水，小花抬起頭了。',[
   ['誰','誰幫小花澆水？','小象'],['哪裡','小花在哪裡？','花園裡'],['什麼','小象用什麼澆水？','長鼻子']
  ]],
  50:['下午，太陽好大，小象在花園裡看到花盆裡的小花低著頭。牠用長鼻子吸起藍色水桶裡的水，幫小花澆水。小花又抬起頭來了。',[
   ['何時','小象什麼時候看見小花低著頭？','下午'],['哪裡','小象從哪裡吸水？','藍色的水桶'],['結果','澆水以後，小花怎麼了？','抬起頭來']
  ]]
 }],
 ['帽子飛走了',1,'小松鼠的帽子怎麼回來了？',[
  ['戴帽子出門','誰出門了？','牠戴了什麼？','小松鼠戴著藍色的帽子出門。'],
  ['風好大','帽子怎麼了？','小松鼠會怎麼想？','大風吹來，把小松鼠的帽子吹走了。'],
  ['朋友來幫忙','誰來幫忙？','牠帶來了什麼？','好朋友幫小松鼠把帽子送回來了。'],
  ['謝謝你','帽子回到哪裡了？','你會跟朋友說什麼？','小松鼠戴好帽子，跟好朋友說謝謝。']
 ],{
  30:['早上，小松鼠出門玩。風吹走了牠的藍色帽子，好朋友幫牠把帽子送回來了。',[
   ['何時','小松鼠什麼時候出門？','早上'],['什麼','風把什麼吹走了？','帽子'],['誰','誰幫忙把帽子送回來？','好朋友']
  ]],
  50:['早上，小松鼠戴著藍帽子去公園。風把帽子吹到樹上，小松鼠急得快哭了。好朋友飛過來把帽子送給牠，小松鼠開心地說謝謝。',[
   ['哪裡','風把帽子吹到哪裡？','樹上'],['心情','帽子飛走時，小松鼠的心情怎麼樣？','很著急，快哭了'],['說什麼','拿回帽子以後，小松鼠說了什麼？','謝謝']
  ]]
 }]
];
const newSceneStart=tales.length,newBookStart=books.length;
books.forEach((book,i)=>book.first=i*4);
for(const [title,cover,intro,panels,audio] of newBooks){
 const first=tales.length;
 const full=panels.map(panel=>tales.push(panel)-1);
 tales[first][4]=intro;
 books.push({title,cover,intro,middle:1,first,full,audio})
}

const path=(d,f='none',more='')=>'<path d="'+d+'" fill="'+f+'" '+more+'/>';
const rect=(x,y,w,h,c,r=4)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+c+'" rx="'+r+'"/>';
const oval=(x,y,w,h,c)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+w+'" ry="'+h+'" fill="'+c+'"/>';
const round=(x,y,r,c)=>oval(x,y,r,r,c);
const sky='#88d4eb',milk='#fff8e1',white='white',pink='#ff9a83',red='#df6244',yellow='#ffcc55',blue='#3a86a7',sage='#77c482',gray='#d0e0e6';
const images={
叉:'<g transform="rotate(27 50 50)">'+path("M32 7V33Q32 45 45 46L43 88Q50 96 57 88L55 46Q68 45 68 33V7L63 31H58L56 7L52 31H48L44 7L42 31H37Z",gray)+'</g>',
枕:path("M7 19Q2 10 20 16Q50 24 80 16Q98 10 93 24L91 31Q96 51 91 67Q102 90 82 83C65 78 39 77 19 83Q1 91 9 69Q4 45 10 32Z",sky)+path("M19 29Q50 36 81 29Q78 50 81 70Q50 65 19 70Q22 49 19 29",white),
杯:path("M21 18H79L71 86Q50 95 29 86Z","#e0f7ff")+path("M25 42Q50 51 75 42L70 83Q50 90 30 83Z",sky)+oval(50,17,29,7,"#f5fcff"),
碗:path("M8 35Q14 82 50 82Q86 82 92 35Z",sky)+oval(50,35,42,13,white)+oval(50,36,35,8,"#dfedff")+path("M16 55Q50 74 84 55","none",'stroke="white" stroke-width="5"'),
盤:oval(50,54,46,28,sky)+oval(50,51,46,27,white)+oval(50,51,34,18,'#d9f5ff')+oval(50,52,29,14,white),
吸:path("M30 87 L60 26 L85 16 L81 7 L52 18 L20 83Z",pink)+path("M51 26l8 3m-14 8 8 3m-14 8 8 3m-14 8 8 3m-14 8 8 3",'none','stroke="white" stroke-width="4"'),
匙:'<g transform="rotate(35 50 50)">'+rect(44,35,12,61,milk,6)+oval(50,30,22,27,milk)+oval(50,31,16,20,'#f8daac')+'</g>',
壺:path('M65 25Q94 19 89 52T67 73','none','stroke-width="7" stroke="#497e9c"')+rect(19,20,52,74,sky,14)+rect(22,10,46,16,blue)+rect(32,6,26,10,yellow)+rect(20,41,50,29,milk)+round(45,56,8,yellow),
冰:rect(19,6,62,89,blue,8)+rect(18,4,60,33,'#baf0ea',7)+rect(18,38,60,55,'#dcfbf8',7)+path("M28 20v10m0 16v14",'none','stroke-width="4"')+rect(52,14,13,11,yellow),
扇:rect(45,54,10,35,blue)+rect(22,83,56,11,sky)+round(50,40,36,'#ecfcff')+[0,120,240].map(n=>'<g transform="rotate('+n+' 50 40)">'+path("M49 40Q22 12 50 10Q71 15 49 40",sky)+'</g>').join('')+round(50,40,7,yellow),
冷:rect(4,18,92,42,'#dceafe',10)+rect(4,17,92,32,'white',9)+rect(16,48,68,10,blue)+round(82,32,3,sage)+path('M30 64q0 18-15 18m34-18v26m17-26q0 18 15 18','none','stroke="#39b3d5" stroke-width="5"'),
洗:rect(14,6,72,89,'#d4ecf1',8)+rect(15,6,70,20,white)+round(27,16,5,red)+rect(52,12,25,7,blue)+round(50,58,28,blue)+round(50,58,22,sky)+path('M30 60q9-9 19 0t21 0q-5 32-33 11Z','#e4fcff'),
鍋:rect(4,43,92,12,gray)+rect(14,31,72,55,sage,14)+rect(37,47,26,28,white)+rect(43,58,14,8,pink)+rect(38,12,24,13,blue)+path('M12 32q8-24 76 0z',gray)+rect(9,31,82,6,gray),
塵:path("M24 69 Q-8 -2 42 12 Q62 11 66 37",'none','stroke-width="7"')+rect(7,54,47,32,red,13)+round(20,79,12,blue)+round(20,79,5,gray)+path('M62 29l17 51','none','stroke-width="6"')+rect(58,78,38,10,blue),
吹:path('M29 49l5 34q2 8 14 3L49 45',pink)+path("M47 82Q45 99 64 90t29 0")+path("M22 18L78 29V49L26 60Q-3 50 7 31Q11 19 22 18",pink)+round(27,39,15,milk)+path('M21 31v16m6-18v20m6-18v16M83 29l10-4m-10 14h13M83 49l10 4'),
微:rect(4,19,92,65,gray,9)+rect(11,26,60,50,blue)+rect(16,32,49,38,'#315e77')+path("M22 60h37l-6 7H28Z",milk)+path("M33 53q-6-4 0-13m13 13q-6-4 0-13","none",'stroke="white"')+round(83,39,6,white)+round(83,61,6,pink),
燈:path('M29 85L54 60L31 27L59 16','none','stroke-width="7"')+round(49,60,6,sky)+oval(31,88,24,6,sky)+round(75,46,12,yellow)+path('M38 37Q65 -17 85 25L92 43Z',red),
漱:path('M43 57L31 7L22 9L33 59Z',pink)+rect(14,6,18,20,white)+path("M17 12h10m-10 5h11")+path("M64 61Q99 28 91 62Q85 81 61 79",milk)+path("M12 40H76L68 92H22Z",sky)+round(44,64,10,yellow),
梳:rect(7,18,86,19,pink,7)+Array.from({length:10},(_,i)=>rect(10+i*8,31,6,46,pink,3)).join(''),
巾:rect(4,13,92,7,gray)+path("M18 18Q22 6 32 10H76Q83 10 83 25L80 85H24Z",sky)+path("M30 10L24 85M24 68H81M24 77H81",'none','stroke="#fff" stroke-width="4"'),
優:path('M19 31H81L70 89H30Z',sky)+oval(50,31,38,10,white)+oval(50,29,29,6,milk)+path('M58 29L85 4','none','stroke-width="5"')+rect(24,48,52,24,white)+round(49,60,8,pink),
豆:oval(50,76,46,17,sky)+path('M13 36L42 18L84 27L86 69L53 80L13 69Z',milk)+path('M13 36L52 47L84 27L42 18Z',white)+path('M52 47L53 80L86 69L84 27Z','#f1d9af')+path('M27 51l1 1m12 9l1 1m-14 5l1 1'),
包:path('M13 76Q-4 46 33 28Q37 14 47 20Q56 12 64 25Q104 40 88 74Q73 93 13 76Z',milk)+path('M21 53Q25 37 44 30M44 50L50 30M73 48L58 30M36 24Q51 37 65 24','none','stroke="#d99853" stroke-width="4"'),
芭:path('M45 24Q15 27 12 61T52 91Q89 87 89 54Q84 22 45 24',sage)+path('M47 28Q38 2 18 8Q22 23 47 28','#51ab57')+oval(64,63,30,33,'#edffc4')+oval(64,63,16,20,milk)+path('M56 63l1 1m10-11l1 1m5 10l1 1m-10 8l1 1'),
挖:rect(6,74,63,17,'#4b6266',8)+rect(17,79,42,7,gray)+rect(6,54,56,19,yellow)+rect(18,25,30,31,yellow)+rect(24,30,17,20,sky)+path('M49 48L66 13L91 51','none','stroke="#e59919" stroke-width="10"')+path('M95 48Q101 86 69 73L84 49Z',yellow),
肚:path('M23 15Q10 42 17 82H83Q91 50 77 15','#ffcfac')+path('M22 5H78L83 32Q50 40 17 32Z',pink)+path('M15 75Q50 82 85 75L83 95H17Z',sky)+path('M47 56q3 5 6 0','none','stroke="#ad6650" stroke-width="4"')
};
function pic(a){
const moment=/^context:(\d+)$/.exec(a);
if(moment){
 const i=Number(moment[1]);
 return `<span aria-hidden="true" class="picture artSheet art-context${Math.floor(i/6)}" style="background-position:${i%3*50}% ${i%6<3?0:100}%"></span>`
}
const pair=/^duo:(\d+),(\d+)$/.exec(a);
if(pair)return '<span class="duo">'+clausePic(+pair[1])+clausePic(+pair[2])+'</span>';
const tokenCard=/^(listen|ride|food|places):(\d)$/.exec(a);
if(tokenCard){
 const [,key,num]=tokenCard,i=Number(num),cols=key==='places'?3:5;
 return `<span class="picture artSheet art-${key}" style="background-position:${i%cols*100/(cols-1)}% ${i<cols?0:100}%" aria-hidden="true"></span>`
}
const square=/^(actions|counting|everyday|town[0-4]):(\d+)$/.exec(a);
if(square){
 const i=Number(square[2]);
 return `<span aria-hidden="true" class="picture artSheet squareArt art-${square[1]}" style="background-position:${i%4*100/3}% ${Math.floor(i/4)*100/3}%"></span>`
}
const spriteCode=/^(shop|item|feeling|end|because|sound|touch|compare|weather|friends|kitchen):([0-9]+)$/.exec(a);
if(spriteCode){
const i=Number(spriteCode[2]),sheet=spriteCode[1],col=i%4,row=Math.floor(i%12/4);
const key=sheet+(['item','sound'].includes(sheet)?Math.floor(i/12):'');
return `<span class="picture artSheet art-${key}" style="background-position:${col*100/3}% ${row*50}%" aria-hidden="true"></span>`
}
return Object.hasOwn(images,a)?'<svg class="picture" viewBox="0 0 100 100" fill="none" stroke="#435251" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+images[a]+'</svg>':'<span class="picture" aria-hidden="true">'+esc(a)+'</span>'
}
'use strict';
const $=s=>document.querySelector(s), app=$('#app'), modal=$('#modal');
const icons={
play:'<path d="M6 4Q6 2 8 3L21 11Q22 12 21 13L8 21Q6 22 6 20Z" fill="currentColor" stroke="none"/>',
gear:'<path d="m10 2-.5 2.3-2 .9L5.3 4 2.8 8l2 1.6v4.8l-2 1.6 2.5 4 2.2-1.2 2 .9L10 22h4l.5-2.3 2-.9 2.2 1.2 2.5-4-2-1.6V9.6l2-1.6-2.5-4-2.2 1.2-2-.9L14 2Z"/><circle cx="12" cy="12" r="3.3"/>',
chart:'<rect x="3" y="12" width="4" height="9" rx="1.2"/><rect x="10" y="4" width="4" height="17" rx="1.2"/><rect x="17" y="8" width="4" height="13" rx="1.2"/>',
bag:'<path d="M4 20V10a8 6 0 0 1 16 0v10q0 2-2 2H6q-2 0-2-2ZM9 4V3q0-2 6-1v2M8 10h8M8 22v-6a2 2 0 0 1 2-2h4q2 0 2 2v6"/>',
cards:'<path d="m15 4 4 1q3 1 2 4l-3 11q-.5 2-3 1l-5-1"/><rect x="3" y="3" width="12" height="16" rx="2" transform="rotate(-8 9 11)"/><path d="M6 11h6M9 8v6"/>',
x:'<path d="M6 6l12 12M6 18 18 6"/>',
home:'<path d="M2 11 12 3l10 8m-17-2v12h5v-7h4v7h5V9"/>',
sound:'<path d="M11 4 5 9H2v6h3l6 5ZM15 8q4 4 0 8m3-11q7 7 0 14"/>',
mic:'<rect x="9" y="2" width="6" height="13" rx="3"/><path d="M5 11q0 7 7 7t7-7m-7 7v4m-4 0h8"/>',
check:'<path d="m4 12 5 5L20 6"/>',
book:'<path d="M12 6Q8 2 2 4v15q6-2 10 1 4-3 10-1V4q-6-2-10 2v14"/>',
ear:'<path d="M5 10a7 7 0 1 1 12 4q-3 3-4 6c-2 4-8 2-8-2m4-7q0-6 4-4t-1 7"/>',
redo:'<path d="M3 11a9 9 0 1 1 2 7M3 5v6h6"/>'
};
const I=k=>`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[k]}</svg>`;
const esc=v=>String(v??'').replace(/[&<>"']/g,s=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[s]));
const btn=(a,t,c='',v='',attr='')=>`<button type="button" data-a="${a}" data-v="${esc(v)}" class="${c}" ${attr}>${t}</button>`;
const modes=['聽聽猜猜（聽覺描述）','相似音挑戰','聽覺記憶樂園','看圖說故事','詞彙大挑戰','句型魔法屋','專心聽挑戰','心情小劇場'];
const pairedActionsTitle='名詞+動詞+名詞+動詞';
const subtitles=['聽線索猜答案、換小朋友出題','單詞聽辨、自選最多五組','名詞、磁力片、烘焙坊','看圖說、排排看、聽故事問答','認識詞彙、生活找一找','練習接句、說出前後位置',pairedActionsTitle+'、幫我找三樣','說心情、心情小偵探'];
const themes=['green','blue','orange','purple','aqua','rose','indigo','honey'];
const acorn='<img src="acorn.svg" alt="橡實" class="nut">';
const shuffle=arr=>{let a=arr.slice();for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const day=(t=Date.now())=>{let d=new Date(t);return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')};
// This immutable legacy namespace is embedded in parent audio IDs. Calendar dates live in lessonPlans.
const week='2026-12-28';
const shops=[
['服飾店','上衣','褲子','洋裝'],['理髮店','剪刀','梳子','吹風機'],['花店','玫瑰花','花束','向日葵'],
['麵包店','吐司','可頌','法國麵包'],['水果店','西瓜','香蕉','葡萄'],['書店','故事書','旅遊書','參考書'],
['鞋店','球鞋','拖鞋','雨鞋'],['玩具店','積木','玩具車','小熊玩偶'],['眼鏡行','眼鏡','太陽眼鏡','眼鏡盒'],
['文具店','鉛筆','橡皮擦','尺'],['甜點店','蛋糕','布丁','馬卡龍'],['海產店','魚','蝦子','螃蟹']
].map(([name,...items],i)=>({name,art:'shop:'+i,items:items.map((name,j)=>({name,art:'item:'+(3*i+j)}))}));
// The first 12 places retain their original lesson indices.
const morePlaces=[
 ['加油站','加油機','加油槍','洗車場','汽車沒油了，要去哪裡加油？'],
 ['警察局','警車','警察帽','警徽','迷路時，可以去哪裡找警察？'],
 ['醫院','救護車','聽診器','病床','生病了，要去哪裡看醫生？'],
 ['超市','購物車','購物籃','貨架','哪裡能推著車買菜？'],
 ['便利商店','飯糰','茶葉蛋','關東煮','哪裡可以買點心，還能繳費？'],
 ['消防局','消防車','消防帽','消防水帶','哪裡有幫忙滅火的消防員？'],
 ['郵局','郵筒','信封','郵票','想寄信，要去哪裡？'],
 ['圖書館','圖書','借書證','還書箱','想借書，可以去哪裡？'],
 ['火車站','火車','火車票','鐵軌','要去哪裡搭火車？'],
 ['機場','飛機','行李箱','護照','要去哪裡搭飛機？'],
 ['公園','溜滑梯','鞦韆','蹺蹺板','想去戶外的遊戲場，可以去哪裡？'],
 ['游泳池','蛙鏡','泳帽','游泳圈','想學游泳，可以去哪裡？'],
 ['幼兒園','娃娃車','小書包','小桌椅','小朋友去哪裡跟老師一起上課？'],
 ['牙醫診所','牙齒','看牙椅','口腔鏡','牙齒痛，去哪裡看牙醫？'],
 ['動物醫院','頭套','獸醫',null,'小狗受傷了，要帶牠去哪裡？'],
 ['藥局','膠囊','藥錠','藥水','拿著處方箋，可以去哪裡找藥師？'],
 ['早餐店','三明治','蛋餅','豆漿','早上想吃現煎的蛋餅，去哪裡買？'],
 ['飲料店','珍珠奶茶','吸管','檸檬茶','哪裡可以選甜度，請店員搖飲料？'],
 ['自助洗衣店','洗衣機','洗衣精','洗衣籃','去哪裡投錢洗衣服？'],
 ['汽車修理廠','輪胎','扳手','千斤頂','汽車壞了，要去哪裡修？']
];
for(const [i,[name,a,b,c,question]] of morePlaces.entries()){
 const art=j=>'town'+Math.floor(i/4)+':'+(i%4*4+j);
 shops.push({name,question,art:art(0),items:[a,b,c].filter(Boolean).map((name,j)=>({name,art:art(j+1)}))})
}
// The new pictures and prompts have stable positions within each place.
for(const [i,item,picture,question,model] of [
 [5,0,0],
 [5,1,1,'想買一本介紹旅行景點的書，要去哪裡？'],
 [5,2,2,'想買一本複習功課的書，要去哪裡？'],
 [12,2,3,'哪裡可以幫車子加油，還能洗車？','這是洗車場。有些加油站也有洗車場。'],
 [26,0,4,'小狗看完病，在哪裡戴上它？','這是頭套。小狗在動物醫院戴上頭套。'],
 [26,1,5,'她在哪裡幫小動物看病？','這是獸醫。獸醫在動物醫院幫小動物看病。']
]){
 Object.assign(shops[i].items[item],{art:'places:'+picture,question,model})
}
shops[12].sample='加油站有加油機和加油槍，有的還有洗車場。';
shops[26].sample='動物醫院裡，獸醫幫小狗戴上頭套。';
const placeGroups={
 all:['全部混合',shops.map((_,i)=>i)],
 new:['新加入的場所',morePlaces.map((_,i)=>i+12)],
 daily:['生活購物',[0,1,2,5,6,7,8,9,15,16,30]],
 food:['吃吃喝喝',[3,4,10,11,28,29]],
 help:['社區服務',[13,17,18,19,24]],
 care:['醫療保健',[14,25,26,27]],
 trip:['交通與休閒',[12,20,21,22,23,31]]
};
const placePool=key=>(placeGroups[key]||placeGroups.all)[1].map(i=>shops[i]);
// In sorting questions use alternatives outside the group of related locations.
// A supermarket also sells food, a library also has books, etc.
const overlaps=[
 [0,6,30],[1,9,30],[1,26],[3,4,10,11,15,16,28,29],[5,9,19,24],[7,22,24],[8,23],[12,31],[13,17,14],
 [14,25,26,27],[15,16,18,19,27],[20,21],[22,23,24],[24,28],[9,18],[2,22],[8,25],[5,7]
];
function placeChoices(topic,t,key){
 const idx=shops.indexOf(t),pool=placePool(key);
 if(topic==='shop')return cardsFor([t],pool);
 const avoid=new Set(overlaps.filter(list=>list.includes(idx)).flat());
 if(idx<12||[18,19,24,27,30,31].includes(idx)){avoid.add(15);avoid.add(16)}
 if(idx===15||idx===16)for(let j=0;j<12;j++)avoid.add(j);
 const safe=shops.filter((o,i)=>!avoid.has(i)&&o!==t);
 return cardsFor([t],safe,pool.filter(o=>safe.includes(o)))
}
const placeTopic=q=>q.m===4&&['sort','shop'].includes(q.topic);
function placeLabel(r){
 if(!placeTopic(r)||r.week!==week||r.idx!==11)return r.name;
 return r.name.replace(/魚店$/,'海產店')
}
function refreshPlaces(q){
 if(!placeTopic(q))return;
 for(const list of [q.deck,q.opts])for(const card of list||[]){
  if(card[1]==='shop:11')card[0]=shops[11].name
 }
 if(!q.answer)return;
 if(q.topic==='sort'&&!q.outcome&&q.object?.art!==shops[q.idx].items[q.item].art){
  const same=q.object?.name===shops[q.idx].items[q.item].name;
  prepareWeekly(q);
  if(!same){
   q.plays=q.tries=q.hints=0;q.selected=[];q.miss=false;
   delete q.naming;delete q.heardBy;delete q.currentReader
  }
 }
 if(q.topic==='shop'&&[5,12,26].includes(q.idx)){
  const t=shops[q.idx];
  q.modelLine=t.sample||t.name+'有'+t.items.map(o=>o.name).join('、')+'。'
 }
 if(q.idx===11&&q.answer[0]!==shops[11].name){
  const order=q.opts;
  prepareWeekly(q);
  if(order?.length===3)q.opts=order;
  if(q.topic==='shop'&&!q.outcome)q.plays=0
 }
}

const moods=[
['開心','收到喜歡的禮物','他很開心，笑得好甜。'],
['難過','心愛的氣球飛走了','他很難過，流下眼淚。'],
['生氣','有人搶走他的玩具','他很生氣，握緊拳頭。'],
['害怕','突然打雷了','他很害怕，摀住耳朵。'],
['驚訝','打開盒子，小兔子跳出來了','他驚訝地張大嘴巴。'],
['害羞','大家都在誇獎他','他很害羞，臉紅了。'],
['緊張','第一次要上台表演','他很緊張，雙手握在一起。'],
['失望','本來想玩小汽車，卻發現車壞了','他很失望，低下頭。'],
['著急','快遲到了，還在等公車','他很著急，一直看手錶。'],
['得意','跑步比賽得了第一名','他得意地挺起胸膛。'],
['疲倦','玩了一整天，想睡覺了','他很疲倦，一直打呵欠。'],
['擔心','小狗還沒回家','他很擔心，一直望著門口。'],
['無聊','等了好久，沒事做','他好無聊，雙手托著臉。'],
['傷心','好朋友搬走了','他很傷心，拿起紙巾擦眼淚。'],
['高興','爸爸答應帶他去玩','他好高興，開心地舉起雙手。']
].map(([name,scene,sample],i)=>({name,scene,sample,id:i<11?i:i+1,art:i<11?'feeling:'+i:'actions:'+(i+1)}));
// Keep the old prompts only to identify recordings created before the sentence change.
const formerStarts=['快點出門吧','出門記得帶傘','天氣冷，要穿外套','地上的玩具要收好','睡前記得刷牙','出門要擦防曬','熱湯先吹一吹','晚上早點睡','運動後記得喝水','上學前先檢查書包','冰淇淋快點吃','鞋帶要綁好'];
const stems=[
['準時出門','會塞車',4,10],['帶雨傘出門','會淋濕',8,4],
['穿上外套','會冷得發抖',3,10],['收好地上的玩具','會被玩具絆倒',7,1],
['睡前刷牙','牙齒會蛀掉',1,9],['出門前擦防曬','皮膚會曬傷',11,4],
['先把熱湯吹涼','會燙到嘴巴',3,2],['早點睡覺','明天會很累',0,1],
['運動後喝水','會覺得口渴',11,9],['上學前檢查書包','會忘記帶課本',5,2],
['快點吃冰淇淋','冰淇淋會融化',7,0],['把鞋帶綁好','會踩到鞋帶',6,8]
].map(([action,name,...wrong],i)=>{
 const stem='應該要'+action;
 return {stem,name,wrong,lead:'應該',join:'要不然',example:stem+'，要不然'+name+'。',art:'end:'+i}
});
// Sentence indices are shared by recordings, history, review and dated plans.
// Keep previous indices stable. The last two columns are alternate picture IDs in this set.
const causeStart=stems.length;
const causes=[
 ['下雨了','他撐起雨傘',3,7],
 ['他口渴了','他喝水',2,9],
 ['天氣很冷','他穿上外套',4,8],
 ['他肚子餓了','他吃麵包',7,0],
 ['他的手髒了','他去洗手',5,11],
 ['他想睡了','他上床睡覺',9,6],
 ['太陽很大','他戴上帽子',8,7],
 ['鞋帶鬆了','他綁好鞋帶',1,11],
 ['地上有水','他拿拖把拖地',2,3],
 ['花盆裡的土乾了','他幫花澆水',5,0],
 ['頭髮濕了','他用毛巾擦頭髮',3,7],
 ['房間很暗','他打開燈',1,4]
].map(([reason,name,...other],i)=>{
 const lead='因為',join='所以',stem=lead+reason;
 return {lead,join,stem,name,wrong:other.map(j=>causeStart+j),example:stem+'，'+join+name+'。',art:'because:'+i}
});
stems.push(...causes);
const sentenceCue=t=>t.stem+'，'+t.join+'……';
const patternName=t=>t.lead+'…'+t.join+'…';
function sentence(t,ending='……'){
 return '<strong>'+esc(t.lead)+'</strong>'+esc(t.stem.slice(t.lead.length))+'，<strong>'+esc(t.join)+'</strong>'+esc(ending)
}
const topics={shop:'聽店名和場所',sort:'物品命名與歸類',feeling:'情緒表情',context:'情緒情境表達',unit:'量詞',difficulty:'簡單和難',texture:'觸覺形容詞'};
// Separate the pictured event from one possible interpretation of it.
const expressions=[
 ['他收到一份禮物','他很開心，笑得眼睛彎彎的。'],
 ['他的氣球飛走了','他很難過，眼淚掉下來了。'],
 ['有人搶他的玩具車','他很生氣，皺著眉頭。'],
 ['窗外打雷了','他很害怕，瞪大眼睛，摀住耳朵。'],
 ['盒子裡跳出一隻兔子','他很驚訝，嘴巴張得大大的。'],
 ['大家為他的畫鼓掌','他很害羞，臉紅紅的，低頭偷笑。'],
 ['他快要上台了','他很緊張，眉毛往上揚，咬緊牙齒。'],
 ['玩具車的輪子掉了','他很失望，低著頭，嘴角往下彎。'],
 ['他在等公車，快遲到了','他很著急，皺著眉頭看手錶。'],
 ['他跑步得了第一名','他很得意，笑得合不攏嘴。'],
 ['他玩了一整天','他很疲倦，瞇著眼睛打呵欠。'],
 ['他的小狗還沒回家','他很擔心，皺著眉頭往外看。'],
 ['他等了好久，沒事做','他覺得很無聊，眼皮垂下來，雙手托著臉。'],
 ['好朋友要搬家了','他很傷心，哭得眼睛都閉起來了。'],
 ['爸爸帶他去遊樂場','他很高興，張大嘴巴笑，舉起雙手。']
].map(([event,expression],i)=>({
 id:moods[i].id,name:moods[i].name,art:'context:'+i,event,expression,
 sample:event+'。'+expression,face:moods[i].art
}));
const sceneQuestions=['發生什麼事了？','他感覺怎麼樣？','他的表情怎麼樣？'];
const touchWords=['粗粗的','滑滑的','毛毛的','刺刺的'];
const textures=['砂紙','玻璃彈珠','兔子玩偶','仙人掌','樹皮','瓷碗','羽毛','榴槤殼','紅磚','絲巾','毛毯','刺蝟的背'].map((name,id)=>{
 const word=touchWords[id%4],spiky=id%4===3;
 return {id,name,word,spiky,art:'touch:'+id,
  sample:spiky?name+'上有刺，看起來刺刺的。':name+'摸起來'+word+'。'}
});
const challenges=[
 ['拼圖','哪一幅拼圖','拼這幅圖',['兩片拼圖','六片拼圖','很多片拼圖'],'只有兩片','有好多小片'],
 ['疊積木','哪一種造型','疊這個造型',['兩塊積木','積木高塔','積木城堡'],'只要疊兩塊','要用好多積木，還要排整齊'],
 ['畫圖','哪一張圖','畫這張圖',['圓圈','小房子','大城堡'],'只要畫一個圓','要畫好多扇窗戶'],
 ['串珠子','哪一串珠子','串這串珠子',['兩顆大珠','六顆珠子','很多小珠'],'只有兩顆大珠子','珠子又小又多']
].flatMap(([activity,ask,doIt,names,easy,hard],i)=>{
 const cards=names.map((name,j)=>({name,art:'compare:'+(i+4*j)}));
 return [0,2].map((j,k)=>{
  const word=k?'難':'簡單';
  return {...cards[j],id:2*i+k,word,activity,cards,ask:ask+['拼','疊','畫','串'][i]+'起來最'+word+'？',
   say:doIt+'，你覺得簡單還是難？',sample:'我覺得'+doIt+'很'+word+'，因為'+(k?hard:easy)+'。'}
 })
});
const newWords={difficulty:challenges,texture:textures,context:expressions};
const isNewWord=topic=>Object.hasOwn(newWords,topic);
const speakingWord=q=>q.m===4&&q.topic!=='noise'&&q.oral;
const wordMode=c=>field('想怎麼練？',chooser('skillMode',[['cards','理解 · 聽懂選圖'],['talk','表達 · 看圖說'],['mix','兩種都練']],c.skillMode||'cards'));
function withSpeaking(rows,c){
 if(c.skillMode!=='talk'&&c.skillMode!=='mix')return rows;
 return rows.flatMap(q=>{
  const oral={...q,oral:true};delete oral.deck;
  return c.skillMode==='mix'?[q,oral]:[oral]
 })
}
function spokenCard(q){
 if(!speakingWord(q))return;
 q.opts=[];
 if(q.topic==='shop')q.cues=['這是什麼地方？'];
 if(q.topic==='feeling')q.cues=['他現在的心情怎麼樣？'];
 if(q.topic==='unit')q.cues=['看圖說一說，一什麼呢？'];
 if(q.topic==='sort')q.cues=[q.cues[0],'在哪裡看得到？'];
}

const wordAt=q=>newWords[q.topic].find(t=>t.id===q.idx);
function wordSetup(c){
 const {topic,focus,skillMode='cards'}=c,scene=topic==='context',touch=topic==='texture';
 const pool=deckFor(c,topic,newWords[topic]);
 let h=scene?'<p class="hint">表達練習 · 看情境說一說</p>':wordMode(c);
 const tip=scene?'看圖說出發生的事、感覺和表情。也可以自己畫一畫。':
  touch?'練習粗粗的、滑滑的、毛毛的、刺刺的。可以搭配家裡的毛毯或湯匙，尖刺只看圖。':
  '比一比拼圖、疊積木、畫圖和串珠子。說說哪個簡單、哪個難，為什麼？';
 h+='<p class="hint">'+tip+'</p>'+btn('atlas',I('book')+'先看圖卡和例句','secondary');
 return h+selectField('focus',scene?'先練哪一種心情？':'先練哪一張？',[[-1,'隨機出題'],...pool.map(t=>[t.id,scene?t.name+' · '+t.event:touch?t.word+' · '+t.name:t.word+' · '+t.activity])],focus)
}
function wordRound(c){
 const {topic,focus,skillMode='cards'}=c,all=deckFor(c,topic,newWords[topic]),scene=topic==='context';
 const rounds=[],perMode=c.n*c.sets,preferred=all.find(t=>t.id===focus);
 // Use a balanced pool for the descriptive words, then vary the example within each word.
 const groups=[...new Set(all.map(t=>t.word||t.name))];
 let pending=[],pool=[];
 for(let j=0;j<perMode;j++){
  if(!pool.length)pool=shuffle(all);
  if(!pending.length)pending=shuffle(groups);
  const first=j===0&&preferred;
  const word=first?(first.word||first.name):pending[0];
  const t=first||pool.find(t=>(t.word||t.name)===word)||shuffle(all.filter(t=>(t.word||t.name)===word))[0];
  pending=pending.filter(w=>w!==word);
  pool=pool.filter(a=>a!==t);
  const spec={m:4,week,topic,idx:t.id,item:null,oral:scene||skillMode==='talk',n:1};
  rounds.push(spec);
  if(!scene&&skillMode==='mix')rounds.push({...spec,oral:true})
 }
 return rounds
}
function prepareWord(q){
 const t=wordAt(q),scene=q.topic==='context',touch=q.topic==='texture';
 if(scene)q.oral=true;
 q.n=1;q.answer=[t.name];q.art=t.art;q.modelLine=t.sample;
 q.opts=q.oral?[]:touch?distinctCards(t,textures,o=>o.word):cardsFor([t],t.cards);
 const ask=scene?sceneQuestions[0]:touch?q.oral?
  (t.spiky?'只看圖，'+t.name+'看起來怎麼樣？':t.name+'摸起來怎麼樣？'):
  (t.spiky?'只看圖，哪一個看起來刺刺的？':'哪一個摸起來'+t.word+'？'):q.oral?t.say:t.ask;
 q.cues=[ask];q.prompt=scene?t.event:(q.oral?'表達':'理解')+' · '+t.name+' · '+t.word;
 q.recordLabel=scene?t.event+' · '+t.name:t.name+' · '+t.word
}
function wordGuide(topic){
 const scene=topic==='context',items=deckFor(cfg,topic,newWords[topic]);
 const list=items.map(t=>`<section class="learnOne">
  ${btn('hearModel',pic(t.art)+'<b>'+esc(scene?t.name:t.name+' · '+t.word)+'</b>'+I('sound'),'learnHead',scene?t.name:t.word)}
  ${btn('hearModel',I('sound')+esc(t.sample),'modelBtn',t.sample)}
  ${btn('focusThis','練這張','subtle',t.id)}
 </section>`).join('');
 popup(topics[topic],`<p class="intro">${scene?'先說事情，再說感覺和表情。不同的感受也可以。':topic==='texture'?'看圖片，試著形容觸感。有尖刺的物品只看圖。':'可以有不同的想法，試著用「因為」說明原因。'}</p>
 <div class="atlas wordGuide">${list}</div><div class="cta">${dialogMic.panel()}${btn('backSetup','回到練習設定','primary')}</div>`,'wideStudy')
}
function wordPrompts(q){
 const scene=q.topic==='context',t=wordAt(q);
 return scene?sceneQuestions:[q.cues[0],q.topic==='difficulty'?'為什麼呢？':t.spiky?'你看到了什麼？':'還有什麼摸起來也像這樣？'];
}
function describeWord(q){
 if(!isNewWord(q.topic)){
  const tip={shop:'說出這個地方的名字。',sort:'說出它的名字，再說在哪裡看得到。',unit:'試著說「一＿＿＋物品名稱」。',feeling:'看看眉毛、眼睛和嘴巴，說說他的心情。'};
  return `<div class="promptObject talkPicture">${pic(q.object?.art||q.art)}<div class="talkSide"><h3>${esc(q.cues.join(''))}</h3><p class="hint">${tip[q.topic]}</p></div></div>`+answerVoice(q)+talkButtons()
 }
 const prompts=wordPrompts(q),scene=q.topic==='context',t=wordAt(q);
 const hint=scene?'看看他的眉毛、眼睛和嘴巴。':q.topic==='difficulty'?'我覺得＿＿，因為＿＿。':t.spiky?'只看圖片，不用摸。':'摸起來＿＿的。';
 return `<div class="promptObject talkPicture">
  ${pic(q.art)}
  <div class="talkSide">
   ${prompts.map((s,i)=>btn('askWord','<span>'+(i+1)+'</span>'+esc(s)+I('sound'),'prompt',i,!q.plays?'disabled':'')).join('')}
   <p class="hint">${hint}</p>
   ${scene?btn('sketch',I('cards')+'畫一畫，再說一說','secondary','',!q.plays?'disabled':''):''}
  </div></div>
  ${answerVoice(q)}${talkButtons()}`
}
function talkButtons(){
 return '<div class="row talkJudge">'+btn('right','自己說出','primary')+btn('assistRight','提示後說出','secondary')+btn('wrong','再試一次','secondary')+'</div>'
}
function askWord(q,i){
 if(!speakingWord(q)||!q.plays||q.outcome)return;
 if(i===0)return queueVoice(()=>hear());
 const text=wordPrompts(q)[i];
 if(text)previewWords([text])
}
// Sketches belong to the current question only. Do not store artwork in the log or the family vault.
const sketches=new WeakMap();
function sketch(q){
 if(!['context','weather'].includes(q?.topic)||!q.plays||q.outcome)return;
 const pens=['#234844','#df4552','#e58114','#ffcf00','#188155','#2367c8','#9558ba'];
 const strokes=sketches.get(q)||[];sketches.set(q,strokes);
 popup('畫一畫，再說一說',`<div class="drawIntro">${pic(q.art)}<div>${q.topic==='weather'?'<b>畫出你看到的天氣。</b><p>畫好後，說說看天空怎麼了。</p>':'<b>畫出他的表情，或畫一件你遇過的事。</b><p>發生了什麼事？你感覺怎麼樣？</p>'}</div></div>
 <canvas width="1080" height="690" aria-label="用手指或觸控筆畫圖"></canvas>
 <div class="inkTray">${pens.map((color,i)=>`<button type="button" style="--inkColor:${color}" aria-label="${['深綠','紅','橘','黃','綠','藍','紫'][i]}色筆" aria-pressed="${i===0}"></button>`).join('')}
 <button type="button" class="secondary undoInk">${I('redo')}上一步</button></div>
 <p class="hint">畫作只留在這一題，離開題目或重新整理就會消失。</p>
 ${dialogMic.panel()}${btn('close','畫好了，回去說說看','primary')}`,'sketchPad');
 const canvas=modal.querySelector('canvas'),ctx=canvas.getContext('2d'),undo=modal.querySelector('.undoInk');
 const buttons=[...modal.querySelectorAll('.inkTray [aria-pressed]')];
 let color=pens[0],drawing=null;
 buttons.forEach((b,i)=>b.onclick=()=>{color=pens[i];buttons.forEach(x=>x.setAttribute('aria-pressed',String(x===b)))});
 ctx.lineCap='round';ctx.lineWidth=11;
 function line(a,b,color){
  ctx.strokeStyle=color;ctx.beginPath();ctx.moveTo(...a);ctx.lineTo(...b);ctx.stroke()
 }
 function repaint(){
  ctx.clearRect(0,0,canvas.width,canvas.height);
  for(const s of strokes)s.points.forEach((p,i)=>line(s.points[i-1]||p,p,s.color));
  undo.disabled=!strokes.length
 }
 function add(e){
  if(drawing!==e.pointerId)return;
  const rect=canvas.getBoundingClientRect(),s=strokes.at(-1);
  const p=[(e.clientX-rect.left)*canvas.width/rect.width,(e.clientY-rect.top)*canvas.height/rect.height];
  line(s.points.at(-1)||p,p,s.color);s.points.push(p)
 }
 canvas.onpointerdown=e=>{
  if(drawing!==null||e.button!==0)return;
  canvas.setPointerCapture(e.pointerId);drawing=e.pointerId;
  strokes.push({color,points:[]});add(e);undo.disabled=true
 };
 canvas.onpointermove=add;
 canvas.onpointerup=canvas.onpointercancel=canvas.onlostpointercapture=e=>{
  if(drawing===e.pointerId){drawing=null;undo.disabled=false}
 };
 undo.onclick=()=>{if(drawing===null){strokes.pop();repaint()}};
 repaint()
}
const wordCompanions={湯匙:['碗','杯子','盤子'],牙刷:['漱口杯','衛生紙','梳子']};
const countCards=n=>n*2+1;
const ruleText=n=>`每題 ${n} 個答案 × 2 ＋ 1 ＝ ${countCards(n)} 張圖卡`;
function cardsFor(targets,candidates,fixed=[]){
const chosen=[],seen=new Set(),arts=new Set(),total=countCards(targets.length);
function add(t,must=false){
const key=t?.name;
if(!key||seen.has(key)||(!must&&arts.has(t.art))){
if(must)throw Error('請選擇不同的目標圖卡。');
return;
}
seen.add(key);arts.add(t.art);chosen.push([t.name,t.art]);
}
for(const t of targets)add(t,true);
for(const t of [...shuffle(fixed),...shuffle(candidates)]){
if(chosen.length===total)break;
add(t);
}
if(chosen.length!==total)throw Error('圖卡不足，請減少評估項目。');
return shuffle(chosen)
}
function guessCards(targets){
const fixed=targets.flatMap(t=>(wordCompanions[t.name]||[]).map(findWord));
const same=words.filter(w=>w.cat===targets[0].cat);
return cardsFor(targets,same.length>=countCards(targets.length)?same:words,fixed)
}
// A sound group supplies every choice. Preserve the order in saved rounds
// while dropping any extra distractor from earlier versions.
function soundCards(i,previous){
 const cards=sidesOf(i).map(j=>[pairs[i][j],pairs[i][j+1]]);
 if(Array.isArray(previous)){
  const order=previous.map(card=>card?.[0]);
  if(cards.every(([name])=>order.includes(name))){
   return cards.sort(([a],[b])=>order.indexOf(a)-order.indexOf(b))
  }
 }
 return shuffle(cards)
}
const soundOrder=[16,17,18,19,14,...pairIds.filter(i=>i>=20),...pairIds.filter(i=>i<16&&i!==14)].filter(i=>pairIds.includes(i));
const groupLimits=[1,2,3,4,5];
function limited(value,fallback=5){
 return Number.isInteger(+value)?Math.min(5,Math.max(1,+value)):fallback
}
function uniqueSounds(ids){
 return [...new Set(ids.filter(i=>pairIds.includes(i)))].slice(0,5)
}
function soundSetupForm(c){
 const manual=c.soundPick!=='random',chosen=c.chosen||[],num=manual?chosen.length:c.sets;
 const counts=(k,unit)=>chooser(k,groupLimits.map(n=>[n,n+' '+unit]),c[k]);
 let h='<div class="soundPicker">'+chooser('soundPick',[['manual','自己選組'],['random','隨機抽組']],manual?'manual':'random');
 if(manual){
  const full=chosen.length>=5;
  const grid=soundOrder.map(i=>{
   const pos=chosen.indexOf(i),on=pos!==-1;
   return btn('soundPick','<span aria-hidden="true">'+(on?pos+1:'')+'</span>'+esc(pairTitle(i)),'soundPick',i,
     'aria-pressed="'+on+'"'+(full&&!on?' disabled':''))
  }).join('');
  h+='<div class="soundLimit"><b role="status">已選 '+chosen.length+' / 5 組</b>'+
   (chosen.length?btn('clearSounds','清除選擇','subtle'):'<small>點選 1 至 5 組</small>')+'</div>'+
   '<div class="soundGrid" id="soundGrid" role="group" aria-label="相似音組合，最多選五組">'+grid+'</div>'+
   '<div class="soundList">'+(chosen.length?chosen.map(i=>btn('soundPick',esc(pairTitle(i))+' ×','removeSound',i,'aria-label="移除'+esc(pairTitle(i))+'"')).join(''):'<small>上下滑動查看各組，依點選順序練習。</small>')+'</div>';
  if(full)h+='<small>已選滿 5 組，點選已選的組別就能換一組。</small>'
 }else{
  h+=field('練習幾組？',counts('sets','組'))+'<p class="hint">每回合隨機選出不同組別。</p>'
 }
 h+=field('每組練幾題？',counts('n','題'));
 if(manual&&num){
  h+='<details class="soundAudition"'+(c.previewOpen?' open':'')+'><summary>試聽已選的單詞</summary>'+
     chosen.map(i=>soundGroupUI(i)).join('')+'</details>'
 }
 if(db.settings.longTone)h+='<p class="hint">單音會拉長播放，雙字詞維持原速。</p>';
 h+='</div><div class="cta soundStart">'+btn('go',I('play')+(num?'開始遊戲 · '+num+' 組，共 '+num*c.n+' 題':'請先選擇組別'),'primary','',num?'':'disabled')+'</div>';
 return popup(sprite(1)+'<span>'+modes[1]+'</span>',h,themes[1]+' soundDialog')
}
function toggleSound(id){
 if(cfg?.m!==1||cfg.soundPick==='random'||!modal.open)return;
 const selected=cfg.chosen||[];
 if(id===null)cfg.chosen=[];
 else if(!pairIds.includes(id))return;
 else if(selected.includes(id))cfg.chosen=selected.filter(i=>i!==id);
 else if(selected.length<5)cfg.chosen=[...selected,id];
 else return toast('最多五組，請先移除一組。');
 const y=modal.scrollTop,inside=$('#soundGrid')?.scrollTop||0;
 cfg.previewOpen=!!modal.querySelector('.soundAudition')?.open;
 soundSetupForm(cfg);modal.scrollTop=y;
 const grid=$('#soundGrid');
 if(grid){
  grid.scrollTop=inside;
  if(id!==null)grid.querySelector('[data-v="'+id+'"]')?.focus({preventScroll:true})
 }
}
// Each selected contrast has its own set of cards and one block of at most five words.
function soundRound({pair,n,sets=1,recorded,soundMode,soundPick,chosen}){
 const decks=new Map();
 function draw(pool){
  const {pair,side}=pool[Math.floor(Math.random()*pool.length)];
  if(!decks.has(pair))decks.set(pair,soundCards(pair));
  return {m:1,pair,side,deck:decks.get(pair),n:1}
 }
 const pool=recorded?.filter(playableQuestion);
 if(pool&&!pool.length)return [];
 if(soundMode==='library')return Array.from({length:limited(n)},()=>draw(pool));
 const ids=pool?[...new Set(pool.map(x=>x.pair))]:pairIds;
 const groups=soundPick==='manual'?uniqueSounds(chosen||[]):pair>=0?[+pair]:shuffle(ids).slice(0,limited(sets,1));
 return groups.filter(id=>ids.includes(id)).flatMap(id=>{
  const options=pool?pool.filter(x=>x.pair===id):sidesOf(id).map(side=>({pair:id,side}));
  return Array.from({length:limited(n,options.length)},()=>draw(options))
 })
}

function batch(pool,n,times,make,preferred){
let remaining=[],out=[];
for(let g=0;g<times;g++){
if(remaining.length<n){
const seen=new Set(remaining.map(t=>t.name));
remaining.push(...shuffle(pool.filter(t=>!seen.has(t.name))));
}
if(preferred&&g===0)remaining=[preferred,...remaining.filter(t=>t.name!==preferred.name)];
const selected=remaining.splice(0,n);
out.push(...shuffle(make(selected,g)));
}
return out;
}
// Preserve old emotion ids for recordings, saved games and reviews. Id 11 retired.
const moodById=id=>moods.find(t=>t.id===id);
const kinds=['串','件','顆','雙'];
const units=[
 ...['葡萄','糖葫蘆','香蕉','珠子','上衣','外套','洋裝','毛衣','蘋果','雞蛋','彈珠','糖果','鞋子','襪子','手套','筷子'].map((noun,i)=>[kinds[Math.floor(i/4)],noun]),
 ['本','故事書'],['張','紙'],['把','雨傘'],['支','鉛筆'],['朵','花'],['棵','樹'],['頂','帽子'],['條','魚'],
 ['輛','汽車'],['架','飛機'],['艘','帆船'],['隻','小雞'],['杯','牛奶'],['碗','白飯'],['片','吐司'],['個','書包']
].map(([unit,noun],i)=>({unit,noun,idx:i,name:'一'+unit+noun,art:(i<16?'counting:':'everyday:')+i%16}));
const unitNames=[...new Set(units.map(t=>t.unit))];
const unitSounds=u=>({'棵':'顆','隻':'支'})[u]||u;
const nearMoods=[['開心','高興','得意'],['傷心','難過','失望'],['擔心','緊張','著急','害怕'],['疲倦','無聊']];
function distinctCards(t,pool,key){
 const found=[t],seen=new Set([key(t)]);
 for(const o of shuffle(pool)){
  if(seen.has(key(o)))continue;
  seen.add(key(o));found.push(o);
  if(found.length===3)break
 }
 return cardsFor([t],found)
}
function vocabCards(topic,t){
 if(topic==='feeling')return distinctCards(t,moods,w=>nearMoods.find(g=>g.includes(w.name))||w.name);
 if(topic!=='unit')return placeChoices(topic,t);
 // Use the pictured quantity, with alternatives that don't accept the same spoken classifier.
 const safe={個:'本張輛艘棵架',條:'輛架本杯朵碗',隻:'本張碗杯棵頂',支:'本張碗杯棵頂',把:'本張輛艘棵架',片:'輛架本杯朵碗',張:'輛架碗杯棵頂',碗:'本張輛架艘頂',杯:'本張輛架艘頂',朵:'本張輛架艘頂',棵:'本張碗杯頂輛',件:'串顆雙本張輛'};
 const pool=t.idx<16?units.slice(0,16):units.slice(16).filter(w=>(safe[t.unit]||'本張把支朵棵頂條輛架艘隻杯碗片').includes(w.unit));
 return distinctCards(t,pool,w=>unitSounds(w.unit))
}
function unitPool(c,range=c.range){
 const all=deckFor(c,'unit',units);
 const subset=all.filter(t=>range==='more'?t.idx>=16:range==='all'||t.idx<16);
 return subset.length?subset:all
}
function unitRound(c){
 const pool=unitPool(c);
 const head=pool.find(t=>t.idx===c.focus);
 const targets=[],n=Math.min(pool.length,c.sets*c.n);
 // Cover all four focus classifiers before repeating, varying the noun each time.
 const bags=new Map();
 for(const w of shuffle(pool)){
  if(!bags.has(w.unit))bags.set(w.unit,[]);
  bags.get(w.unit).push(w)
 }
 if(head){
  const bag=bags.get(head.unit);bag.splice(bag.indexOf(head),1);bag.unshift(head)
 }
 while(targets.length<n){
  const order=shuffle([...bags.keys()]);
  if(head&&!targets.length)order.unshift(...order.splice(order.indexOf(head.unit),1));
  for(const k of order){
   const bag=bags.get(k);
   targets.push(bag.shift());
   if(!bag.length)bags.delete(k);
   if(targets.length===n)break
  }
 }
 return targets.map(t=>({m:4,week,topic:'unit',idx:t.idx,n:1,item:null,deck:vocabCards('unit',t)}))
}
function unitSetup(c){
 const pool=unitPool(c);
 const all=deckFor(c,'unit',units);
 return (all.some(t=>t.idx<16)&&all.some(t=>t.idx>=16)?field('量詞範圍',chooser('range',[['focus','串、件、顆、雙'],['more','生活量詞'],['all','全部混合']],c.range||'focus')):'')+
 '<p class="hint">'+(morePractice(c)?'換個地方，用這個量詞和物品說一句話。':c.skillMode==='talk'?'看圖說出量詞和物品，例如「一串葡萄」。':'聽量詞，選出合適的圖。選好後，試著把量詞和物品一起說出來。')+'</p>'+
 btn('unitGuide',I('book')+'先認識量詞','secondary')+
 selectField('focus','第一題想練什麼？',[[-1,'隨機出題'],...pool.map(t=>[t.idx,t.name])],c.focus)
}
function unitGuide(){
 const visible=deckFor(cfg,'unit',units);
 const cards=unitNames.map((u,i)=>!visible.some(t=>t.unit===u)?'':`<section class="unitBlock"><h3>一${u}${u==='艘'?'（ㄙㄠ）':''}</h3><div>${visible.filter(t=>t.unit===u).map(t=>`<div>${btn('hearModel',pic(t.art)+'<b>'+t.name+'</b>'+I('sound'),'unitWord',t.name)}${btn('unitFocus','練這張','subtle',t.idx)}</div>`).join('')}</div></section>`);
 popup('量詞圖卡',`<p>點圖片聽一聽，再跟著說。</p><h3>串、件、顆、雙</h3>${cards.slice(0,4).join('')}<h3>生活量詞</h3><div class="moreUnits">${cards.slice(4).join('')}</div><div class="cta">${dialogMic.panel()}${btn('backSetup','回到練習設定','primary')}</div>`,'wideStudy')
}
// Keep the complete original animal deck in its original order. The index is
// shared by family recordings, practice history and unfinished rounds.
const listenTopics=[
 {key:'listen',title:'動物',nouns:['貓咪','狗狗','兔子','小熊','猴子'],verbs:['刷牙','洗澡','睡覺','吃飯','喝水'],hints:['誰？','做什麼？'],prompt:'聽聽誰在做什麼',example:'貓咪刷牙，狗狗洗澡'},
 {key:'ride',title:'交通工具',nouns:['汽車','公車','卡車','警車','救護車'],verbs:['加速','停車','轉彎','倒車','加油'],hints:['哪種車？','做什麼？'],prompt:'聽聽哪種車在做什麼',example:'汽車轉彎，公車停車',slot:0},
 {key:'food',title:'食物',nouns:['蘋果','紅蘿蔔','小黃瓜','馬鈴薯','南瓜'],verbs:['清洗','削皮','切片','煮一煮','裝盤'],hints:['哪種食物？','怎麼處理？'],prompt:'聽聽食物要怎麼處理',example:'南瓜煮一煮，蘋果切片',slot:10}
];
const nounWords=listenTopics[0].nouns;
const nounOf=i=>i%5,verbOf=i=>Math.floor(i%25/5);
const topicOf=i=>listenTopics[Math.floor(i/25)];
const actions=listenTopics.flatMap(t=>t.verbs.flatMap(v=>t.nouns.map(n=>n+v)));
const scenes=[];
for(const [g,t] of listenTopics.entries()){
 const first=[],rest=[],start=g*25;
 const legacy=i=>nounOf(i)<4&&verbOf(i)<3;
 for(let a=start;a<start+25;a++)for(let b=start;b<start+25;b++){
  if(nounOf(a)===nounOf(b)||verbOf(a)===verbOf(b))continue;
  const list=g===0&&legacy(a)&&legacy(b)?first:rest;
  list.push({a,b,name:actions[a]+'，'+actions[b],art:'duo:'+a+','+b})
 }
 const offset=scenes.length;
 scenes.push(...first,...rest);
 t.ids=Array.from({length:first.length+rest.length},(_,i)=>offset+i);
 t.preview=t.ids.find(i=>scenes[i].name===t.example)??offset
}
// Keep completed answers attached to the actual words the child heard.
function pastScene(q){
 return q.m===6&&q.outcome&&q.answer?.[0]!==scenes[q.idx].name
}
function refreshFoodCards(q){
 const scene=scenes[q.idx],topic=topicOf(scene.a);
 if(topic.key!=='food'||q.outcome)return;
 if(q.answer[0]!==scene.name){
  // A changed target needs a fresh listen, without any stale taps or audio.
  prepareWeekly(q);
  q.selected=[];q.plays=q.tries=q.hints=0;q.manual=q.slow=q.miss=false;
  delete q.heardBy;delete q.currentReader;delete q.background
 }else{
  // Update distractors by picture slot without shuffling a round in progress.
  const words=topic.nouns.concat(topic.verbs);
  for(const card of q.opts||[]){
   const match=/^food:([0-9])$/.exec(card[1]);
   if(match)card[0]=words[+match[1]]
  }
 }
}
function sceneTargets({a,b}){
 const {nouns,verbs}=topicOf(a);
 return [nouns[nounOf(a)],nouns[nounOf(b)],verbs[verbOf(a)],verbs[verbOf(b)]]
}
function sceneCards(t=scenes[0]){
 const {nouns,verbs,key}=topicOf(t.a);
 return [nouns,verbs].flatMap((words,g)=>shuffle(words.map((word,i)=>[word,key+':'+(i+g*5)])))
}
function selectedTopics(c){
 const available=listeningGroups(c);
 if(c.listenTopic==='mix')return available;
 const group=available.find(t=>t.key===c.listenTopic);
 return [group||available.find(t=>t.ids.includes(c.focus))||available[0]]
}
function previewIndex(c){
 const groups=selectedTopics(c);
 return groups.some(t=>t.ids.includes(c.focus))?c.focus:groups[0].preview
}
function sceneRound(c){
 const groups=selectedTopics(c),used=new Set(),round=[];
 // Keep the two clauses within one topic. A mixed round rotates through
 // shuffled topics so a three-question round always covers all three.
 const decks=groups.map(t=>{
  const ids=shuffle(t.ids.filter(i=>i!==c.focus));
  if(t.ids.includes(c.focus))ids.push(c.focus);
  return ids
 });
 while(round.length<c.count&&decks.some(d=>d.length)){
  const order=shuffle(decks);
  if(!round.length&&c.focus>=0)order.sort((a,b)=>Number(b.at(-1)===c.focus)-Number(a.at(-1)===c.focus));
  for(const ids of order){
   while(ids.length){
    const idx=ids.pop(),key=sceneTargets(scenes[idx]).sort().join('|');
    if(used.has(key))continue;
    used.add(key);
    round.push({m:6,week,topic:'noise',idx,n:1});
    break
   }
   if(round.length>=c.count)break
  }
 }
 return round
}
const listenRows=['名詞','動詞'];

// Scene selection alternates actor and action. A pair may occur in either slot.
function validPairing(q){
 const pick=q.selected,t=scenes[q.idx];
 if(!t||!q.opts||!pick||pick.length!==4||new Set(pick).size!==4)return false;
 const words=pick.map(i=>q.opts[i]?.[0]);
 return [t.a,t.b].every(id=>{
  const {nouns,verbs}=topicOf(id);
  return [0,2].some(j=>words[j]===nouns[nounOf(id)]&&words[j+1]===verbs[verbOf(id)])
 })
}
function pairStep(q){
 return !q.plays?1:q.stage===4?4:q.stage===3?3:2
}
function pairPath(q){
 const stage=pairStep(q);
 return '<ol class="pairPath" aria-label="練習步驟">'+['聽句子','配成對','答問題','說整句'].map((v,i)=>
  `<li class="${i+1<stage?'done':''}" ${i+1===stage?'aria-current="step"':''}><b>${i+1<stage?'✓':i+1}</b>${v}</li>`).join('')+'</ol>'
}
function pairTitleLine(q){
 const group=topicOf(scenes[q.idx].a);
 if(!q.plays)return group.prompt;
 if(q.miss)return '再想想，哪一組配在一起？';
 return (q.selected.length<2?'第一組':'第二組')+' · '+group.hints[q.selected.length%2]
}
function listeningChoices(q){
 const sel=q.selected,group=topicOf(scenes[q.idx].a);
 const slot=j=>sel[j]==null?'<span class="blank">'+listenRows[j%2]+'</span>':
  '<span aria-label="'+esc(q.opts[sel[j]][0])+'">'+pic(q.opts[sel[j]][1])+'</span>';
 const tray=[0,2].map(j=>`<div class="pairSlot ${(sel.length>>1)*2===j?'now':''}"><b>${j/2+1}</b>${slot(j)}<i>→</i>${slot(j+1)}</div>`).join('');
 return `<div class="pairTray" aria-live="polite">${tray}</div><div class="hearGroups pairGroups">`+listenRows.map((title,g)=>{
  const cards=q.opts.slice(g*5,g*5+5).map(([word,art],offset)=>{
   const i=g*5+offset,n=sel.indexOf(i);
   return btn('choose',pic(art)+(db.settings.labels?'<span>'+esc(word)+'</span>':''),'choice',i,
    `aria-label="${esc(word)}" aria-pressed="${n>=0}" data-no="${n<0?'':1+(n>>1)}" ${!q.plays?'disabled':''}`)
  }).join('');
  return `<section class="hearGroup ${sel.length%2===g?'currentPick':''}" aria-labelledby="hearTitle${g}">
  <div class="hearTitle"><h3 id="hearTitle${g}"><span>${title}</span>${group.hints[g]}</h3><span class="rowMeter">${sel.length%2===g?'點這排':'已選 '+sel.filter(n=>Math.floor(n/5)===g).length+' / 2'}</span></div>
  <div class="choices listenGrid">${cards}</div></section>`
 }).join('')+'</div><div class="pairUndo">'+btn('pairBack',I('redo')+'退一張','subtle','',''+(sel.length?'':'disabled'))+'<small>先點名詞，再點它的動作。</small></div>'
}
function paintPair(q){
 save();
 const title=$('#questionTitle'),area=$('#pairBoard');
 if(!title||!area)return play();
 const focus=area.contains(document.activeElement)?document.activeElement?.dataset?.v:null;
 title.textContent=questionTitle(q);
 area.innerHTML=listeningChoices(q);
 if(focus&&/^\d$/.test(focus))area.querySelector('[data-v="'+focus+'"]')?.focus({preventScroll:true})
}
function chooseListening(q,i){
 if(!q.plays||q.outcome||q.stage>=3||!Number.isInteger(i)||!q.opts[i])return;
 q.pairVersion=1;
 const pos=q.selected.indexOf(i);
 if(pos!==-1)q.selected.length=pos;
 else if(Math.floor(i/5)!==q.selected.length%2)return toast(q.selected.length%2?'再點一個動作。':'先選一個名詞。');
 else q.selected.push(i);
 q.miss=false;
 if(q.selected.length<4)return paintPair(q);
 if(!validPairing(q)){
  q.tries++;q.selected=[];q.miss=true;
  return paintPair(q)
 }
 q.paired=q.tries||q.hints?'再試後配對':q.plays>1?'重聽後配對':'首次配對';
 q.stage=3;
 const t=scenes[q.idx];
 q.askId=t.name===listenTopics[0].example?t.a:(Math.random()<.5?t.a:t.b);
 save();play();
 if(db.settings.autoPlay)speakExtra(pairPrompt(q))
}
function pairPrompt(q){
 if(q.stage===4)return '請把剛才聽到的話完整說一次。';
 const id=q.askId,g=topicOf(id),verb=g.verbs[verbOf(id)];
 if(g.key==='food')return '哪一種食物要'+verb+'？';
 return (g.key==='ride'?'哪一輛車在':'誰在')+verb+'？'
}
function speakExtra(text){
 queueVoice(()=>say([text],false,ok=>{if(!ok)toast('這次沒有播放，請家長讀出畫面上的問題。')},false,true,true))
}
function oralStep(q){
 const stage=q.stage,who=stage===3;
 return `<section class="task spokenStep">${pairPath(q)}
 <div class="promptNest">${I(who?'sound':'mic')}<h1 id="questionTitle">${esc(pairPrompt(q))}</h1>
 <p>${who?'可以錄下答案，也可以直接說給大人聽。':'想一想，兩組都要說到喔！'}</p>
 <div class="row">${btn('askAgain',I('sound')+'聽問題','secondary')}${btn('listen','重聽含背景的原題','subtle')}</div>
 ${clarifyButton(q)}</div>
 ${childMic.panel(q)}
 ${btn('pairJudge','說完了，家長確認','primary',stage)}</section>`
}
function judgeStep(q,v){
 if(q.stage!==+v||!validPairing(q)||q.outcome)return;
 const who=q.stage===3;
 childMic.interrupt();
 const replay=childMic.judge(q);
 const target=who?topicOf(q.askId).nouns[nounOf(q.askId)]:scenes[q.idx].name;
 popup(who?'第 3 步 · 回答問題':'第 4 步 · 完整複述',`<div class="oralJudge">
 <p>${esc(pairPrompt(q))}</p><h2>${esc(target)}</h2>
 ${replay?'<div id="voiceReview">'+replay+'</div>':''}
 <p>${who?'說對名詞或用完整句回答都可以。':'請確認兩個名詞和各自的動作都說對，並照原句順序說完。'}</p>
 ${['自己說對','提示後說對','還要練習'].map((x,i)=>btn('pairResult',x,i?'secondary':'primary',v+'|'+i)).join('')}
 ${btn('pairRetry','讓孩子再試一次','subtle',v)}</div>`,'pairDialog')
}
function completeStep(q,v){
 const [step,mark]=v.split('|').map(Number);
 if(!modal.open||!modal.classList.contains('pairDialog')||q.outcome||step!==q.stage||![3,4].includes(step)||![0,1,2].includes(mark)||!validPairing(q))return;
 const field=step===3?'spokenWho':'spokenAll';
 q[field]=['自己說對','提示後說對','還要練習'][mark];
 if(q['retry'+step]&&!mark)q[field]='再試後說對';
 if(mark===1)q.hints++;
 if(step===3){
  close();q.stage=4;save();play();if(db.settings.autoPlay)speakExtra(pairPrompt(q));return
 }
 if(!mark&&(!q.expression||q.expression==='未觀察'))q.expression='完整句';
 finish(q.spokenWho==='還要練習'||q.spokenAll==='還要練習')
}
function clarifyButton(q){
 const n=(q.asked||0)+(q.prompted||0);
 return '<div class="seekRepeat">'+btn('clarify',I('sound')+'請再說一次'+(n?' · '+n:''),'secondary')+'</div>'
}
function askRepeat(){
 const q=qnow();if(!q?.plays||q.outcome||speaking||voiceWait||leadIn)return toast('請先聽完題目。');
 popup('再聽一次原題',`<p>可以練習說「請再說一次」。選好是誰提出的，就會重播原題。</p>
 ${dialogMic.panel()}<div class="row">${btn('requestAgain','孩子主動要求','primary','asked')}${btn('requestAgain','大人提醒後要求','secondary','prompted')}</div>`,'askDialog')
}
function requestAgain(q,v){
 if(!q?.plays||q.outcome||!modal.classList.contains('askDialog')||!modal.open||!['asked','prompted'].includes(v))return;
 close();q[v]=(q[v]||0)+1;if(v==='prompted')q.hints++;
 save();
 if(q.topic==='find3'&&openTrain(q)){q.cardsReady=false;play()}
 queueVoice(()=>hear())
}
function detailText(q){
 if(q.listenSize)return audioEdition(q)[1][q.ask][1]+(q.retold?' · 重聽故事 '+q.retold+' 次':'');
 return [q.paired?'配對 · '+q.paired:'',q.spokenWho?pairPrompt({...q,stage:3})+' '+q.spokenWho:'',q.spokenAll?'完整複述 · '+q.spokenAll:'',
 q.asked?'主動要求重說 '+q.asked+' 次':'',q.prompted?'提醒後要求重說 '+q.prompted+' 次':'',
 q.plusResult].filter(Boolean).join(' ／ ')
}
function resetExtras(q){
 for(const k of ['plus','plusResult','stage','askId','paired','spokenWho','spokenAll','retry3','retry4'])delete q[k];
 if(q.m===6&&q.expression)q.expression='未觀察'
}

function clausePic(i){
 const prefix=topicOf(i).key+':';
 return '<span class="clausePic">'+pic(prefix+nounOf(i))+pic(prefix+(5+verbOf(i)))+'</span>'
}
function sceneResult(t){
 return '<div class="listenResult">'+[t.a,t.b].map(i=>'<div>'+clausePic(i)+'<b>'+actions[i]+'</b></div>').join('')+'</div>'
}
function sceneSetup(c){
 const t=scenes[previewIndex(c)],groups=selectedTopics(c);
 const choices=groups.flatMap(g=>g.ids.map(idx=>[idx,scenes[idx].name]));
 const available=listeningGroups(c),categories=available.map(g=>[g.key,g.title]);
 if(available.length>1)categories.push(['mix','混合']);
 return `${field('想練哪一類？',chooser('listenTopic',categories,c.listenTopic||groups[0].key))}
 ${c.listenTopic==='mix'?'<p class="hint">各類輪流出題，每題只聽一類。</p>':''}
 <div class="exampleDuo">${pic(t.art)}<div><b>${t.name}。</b><small>誰在做什麼？先配兩組，再口答、複述</small></div></div>
 <p class="hint">${babble.custom()?'背景會播放你選的音檔。':'背景只有一位受訪者在聊種花。'}請聽清楚題目裡的兩組名詞和動詞。</p>
 <div class="testMix">${btn('testMix',I('sound')+'試聽等音量','secondary')+btn('testClean',I('sound')+'只聽原句','subtle')}</div>
 <div class="mixInfo"><b>指令與背景人聲等音量</b><span>0 dB SNR</span></div>
 <p class="hint mixDistance">請將喇叭放在距離聆聽者 <strong>1 公尺</strong> 的地方。指令和背景人聲由同一個喇叭播放。指令播放期間，兩者的平均音量相同，分貝差為 0 dB。這是音檔的混音設定，耳邊的實際分貝會受裝置和環境影響，需在現場量測。</p>
 <p class="hint">兩組都配對正確，才能進入口答。接著聽問題、回答誰在做什麼，最後完整說出原句。口答和完整複述可以分開錄音、回放，再由大人確認。</p>
 <div class="noiseInput"><b id="noiseSource">${babble.description()}</b>
 ${btn('importCrowd','選擇音檔','secondary')+btn('clearCrowd','改用內建','subtle','',babble.custom()?'':'hidden')}
 <input type="file" hidden id="crowdFile" accept="audio/*,.m4a,.mp3,.wav"></div>
 <small>也可選有使用權的單人訪談或兩人輪流對話片段（5～60 秒，最多 8 MB）。只在此分頁使用，不上傳。重新整理後恢復單人訪談。</small>
 <p class="hint audioStatus" id="audioStatus" role="status"></p>
 ${selectField('focus','指定第一句（選填）',[[-1,'隨機出題'],...choices],c.focus)}
 ${field('練習題數',chooser('count',[1,3,5,10].map(n=>[n,n+' 題']),c.count))}`
}
// Keep the existing weekly record format on the wire so older family devices can sync.
function modeFor(q){return q.topic==='noise'&&q.m===4?6:q.m}
// Keep the original content key ("week") stable for recordings and saved rounds.
// A release is a dated view of the shared decks. Add plans by Monday, never
// reindex an existing deck or move its questions when a plan expires.
// Lists of target ids freeze a week's scope as the permanent decks grow.
const idsBelow=n=>Array.from({length:n},(_,i)=>i);
const firstMoods=idsBelow(16).filter(id=>id!==11);
// Stable lesson ids are shared by weekly practice, library, recordings and retries.
const winterStart='2027-01-04';
const skyCards=['彩虹','白雲','烏雲','閃電','風','雪'].map((name,i)=>({
 name,art:'weather:'+i,model:['天上有一道彩虹。','天上有白雲。','天上都是烏雲。','天空中有閃電。','風把葉子吹走了。','外面下雪了。'][i]
}));
const friends=['小兔','小熊','小貓','小狗','小猴子','小象'].map((n,i)=>[n,'friends:'+i]);
const linesInPark=[[0,1,2],[4,5,3],[2,0,4],[1,3,5],[5,2,0],[3,4,1]].flatMap((line,i)=>
 [[0,1],[2,1],[1,-1]].map(([who,ref],j)=>({line,who:ref<0?1:i%2?1:who,ref:ref<0?-1:i%2?who:1,kind:j===2?'between':'sides'})));
// Keep the targets stable even if another category grows. Draw fresh distractors within the category.
const threePools=['湯匙 叉子 筷子 碗 盤子 杯子 吸管','蘋果 香蕉 西瓜 草莓 葡萄 橘子 鳳梨','狗狗 貓咪 大象 長頸鹿 兔子 獅子 猴子']
 .map(names=>names.split(' ').map(n=>words.find(w=>w.name===n)));
const errands=Array.from({length:6},(_,turn)=>threePools.map((pool,cat)=>({
 cat,group:pool[0].cat,targets:[[5,3,2],[0,2,6],[4,6,1],[3,0,4],[1,5,0],[2,4,3]][turn].map(i=>pool[i])
}))).flat();
const shades=['紅色','藍色','黃色'],forms=['正方形','三角形','圓形'];
const toolsForTiles=['刷一刷','洗一洗','擦一擦','噴一噴','吹一吹'];
const tiles4=[[0,0,0,1],[1,1,2,3],[2,2,4,0],[1,0,1,2],[2,1,3,0],[0,2,2,4],[2,0,4,1],[0,1,3,1],[1,2,0,2],[2,2,3,4],[1,1,1,0],[0,0,4,2]];
const treats=['餅乾','雞腿','麵包','蛋糕'].map((n,i)=>[n,'kitchen:'+(8+i)]);
const ovenOrders=[[0,3,1,2],[2,1,3,3],[1,1,2,2],[3,2,0,1],[0,2,2,3],[3,1,1,3],[1,3,0,2],[3,1,2,2],[2,1,1,3],[0,3,3,2],[2,2,0,1],[1,2,3,3]];
const winterDecks={
 weather:{game:4,title:'天氣小畫家',brief:'彩虹、白雲、烏雲、閃電、風、雪',art:'weather:0',pool:skyCards},
 queue:{game:5,title:'名詞+介係詞',brief:'說出誰在前面、後面或中間',art:'friends:0',pool:linesInPark},
 find3:{game:6,title:'幫我找三樣',brief:'開放式或閉鎖式｜七選三，玩結帳',art:'friends:7',pool:errands},
 tile4:{game:2,title:'磁力片小工坊',brief:'形容詞+名詞+兩個動詞',art:'weather:6',pool:tiles4},
 bake4:{game:2,title:'小小烘焙坊',brief:'數量詞+名詞+數量詞+名詞',art:'kitchen:2',pool:ovenOrders}
};
const winterDeck=q=>q&&q.m===4&&Object.hasOwn(winterDecks,q.topic)?winterDecks[q.topic]:null;
function soundSetup(mode){
 const mixed=mode==='mixed',twoMeters=mode==='split';
 const text=mixed?'背景只有一位受訪者在聊種花。以訪談為基準，指令音量低 6 分貝。':
  '兩台都選「兩台裝置」。手機放在 1 公尺，按「播放訪談」並保持畫面開啟。iPad 放在'+(twoMeters?' 2 公尺，利用實際距離衰減，程式不再降低指令音量。':' 1 公尺，程式會把指令降低 6 分貝來模擬距離。')+'只在 iPad 開始遊戲。';
 return field('單人訪談 1 公尺 · 內建指令 2 公尺',chooser('playPlace',[['mixed','單機合播'],['dual','兩台裝置']],mixed?'mixed':'dual'))+
 (!mixed?field('iPad 到孩子的距離',chooser('soundPlace',[['split','2 公尺（實際距離）'],['near','1 公尺（模擬 2 公尺）']],mode)):'')+
 `<div class="winterNote"><b>${mixed?'內建合音 · 指令 −6 dB':twoMeters?'實際距離 · 兩台先比對音量':'模擬距離 · 指令 −6 dB'}</b>
 <p>${text}</p>
 <div class="row">${mixed?'':btn('interview',I('sound')+'播放訪談（手機）','secondary')}${btn('testThree',I('sound')+(mixed?'試聽合播':'試聽指令（iPad）'),'secondary')}${mixed?btn('levelRef','只聽訪談','secondary')+btn('testDry','只聽指令','secondary'):''}${btn('stopInterview','停止播放','subtle')}</div>
 ${mixed?'':`<details class="levelCheck" ${cfg.trimOpen?'open':''}><summary>第一次使用，先比對兩台音量</summary>
 <p>先把兩台裝置都放在 1 公尺，從舒適的小音量開始。輪流播放同一段參考音，在孩子座位比較。若有音量計，可用相同設定比較這 5 秒的平均音量。把較大聲的那台調低，直到兩台接近。</p>
 ${btn('levelRef',I('sound')+'播放 5 秒參考音','secondary')}
 ${selectField('speakerCut','這台裝置降低多少？（只套用於幫我找三樣）',idsBelow(19).map(n=>[n,n?'降低 '+n+' dB':'維持原音量']),db.settings.speakerCut||0)}
 <p>例如手機比 iPad 大聲 3 dB，就在手機選「降低 3 dB」。調好後再依上方距離擺放。更換喇叭或音量時請重新比對。</p></details>`}
 <small id="audioStatus" role="status"></small>
 <small>音檔已比對平均音量，實際聽到的音量仍受裝置和房間影響。</small></div>`
}
const fourTask=q=>q?.topic==='tile4'||q?.topic==='bake4';
function workshopLine(q){
 return q.topic==='tile4'?'我們要整理磁力片囉！':'我們要來烤東西囉！'
}
function toolArt(i){return i===3?'kitchen:0':'weather:'+(6+i)}
function measureFood(i,n){return ['','一','兩','三'][n]+(i===1?'隻':'個')}
function firstScene(q){
 return fourTask(q)&&!q.plays&&!q.introduced&&db.run.qs[db.run.i-1]?.topic!==q.topic
}
function modelThree(onlyVoice=false){
 const q=winterSpec('find3',cfg.focus>=0?cfg.focus:Math.max(0,errands.findIndex(t=>t.group===cfg.group)));
 prepareWinter(q);q.soundPlace=onlyVoice?'near':cfg.soundPlace;
 queueVoice(()=>babble.three(q,false,onlyVoice?'dry':'preview'),'播放試聽')
}

function winterSetup(topicKey,seriesItem,plan,more=false){
 if(topicKey){
  const topic=topicKey,d=winterDecks[topic];
  cfg={m:4,topic,game:d.game,...styleSettings(d.game,more),level:'0',count:3,focus:-1,group:'all',soundPlace:'mixed',threeVoice:'fixed',trainMode:topic==='find3'?'open':'closed',skillMode:'both',series:seriesItem?.id,planId:plan?.start}
 }
 const {topic,count,focus,group,skillMode,soundPlace}=cfg,d=winterDecks[topic];
 let h=cfg.series?seriesBar(cfg):courseHeader(cfg);
 h+=`<div class="winterIntro">${pic(d.art)}<b>${d.brief}</b></div>`;
 let guide='';
 if(topic==='weather'){
  h+=activityPicker(d.game,morePractice(cfg));
  if(morePractice(cfg))return popup(sprite(d.game)+d.title,h+spokenSetup(cfg),themes[d.game]+' winterSetup')
 }
 if(topic==='weather'){
  h+=field('練習方式',chooser('skillMode',[['cards','理解 · 聽詞選圖'],['talk','表達 · 看圖說話'],['both','兩種都練']],skillMode));
  h+=selectField('focus','從哪一種天氣開始？',[[-1,'隨機'],...skyCards.map((s,i)=>[i,s.name])],focus);
  guide='理解時聽一個詞，選一張圖。表達時先讓孩子自己說，再一起畫出來。兩種成績分開記錄。'
 }
 if(topic==='queue'){
  h+=field('想練哪個位置？',chooser('group',[['sides','前面、後面'],['between','中間'],['all','混合練習']],group));
  guide='小動物排隊等著玩溜滑梯，靠近溜滑梯的是隊伍前面。先看圖說出位置，可以錄下自己的聲音，回放後再聽示範。'
 }
 if(topic==='find3'){
  h+=field('回答方式',chooser('trainMode',[['open','開放式 · 先聽完'],['closed','閉鎖式 · 先看圖']],cfg.trainMode))+
   '<p class="hint modeTip">'+(cfg.trainMode==='closed'?'先看七張圖，再聽指令。':'聽完指令，才會看到七張圖。')+'找對三樣，順序不限。答對就自動進入小松鼠的結帳台！</p>';
  h+=field('物品類別',chooser('group',[['all','輪流練習'],...threePools.map(p=>[p[0].cat,p[0].cat])],group));
  h+=soundSetup(soundPlace);
  guide=soundPlace==='mixed'?'先試聽合播，聽得到訪談和指令就可以開始。':'手機播放訪談，iPad 開始遊戲後只會讀題。'
 }
 if(fourTask(cfg)){
  h+='<p class="sceneCue">'+workshopLine(cfg)+'</p>'+field('回答方式',chooser('trainMode',[['closed','閉鎖式 · 先看圖'],['open','開放式 · 先聽完']],cfg.trainMode));
  h+=orderOption(cfg);
  guide=(cfg.trainMode==='open'?'先聽完整句，圖卡才會出現。':'先看圖，再聽完整句。')+(topic==='tile4'?
   '選一片磁力片和兩個動作，順序不限。完成整個回合就能玩磁力片拼拼樂。':
   '在兩種食物下方各選一個數字。答對就能把食物放進烤箱，烤好再餵小松鼠。')
 }
 if(['tile4','bake4','find3'].includes(topic)){
  if(fourTask(cfg)&&cfg.sequence==='ordered')guide=topic==='tile4'?'先選磁力片，再依序點兩個動作。':'按照指令先後，依序選好兩種食物的數量。';
  const pool=d.pool.map((_,i)=>i).filter(i=>topic!=='find3'||group==='all'||d.pool[i].group===group);
  const examples=pool.map(i=>{
   const q=winterSpec(topic,i);prepareWinter(q);
   return [i,q.modelLine]
  });
  h+=selectField('focus','第一題（家長選填）',[[-1,'隨機出題'],...examples],focus)
 }
 const both=topic==='weather'&&skillMode==='both';
 h+=field(both?'練習幾個詞？':'每回合題數',chooser('count',[1,3,6].map(n=>[n,both?n+' 詞 · '+2*n+' 題':n+' 題']),count));
 h+='<div class="lessonRule">'+guide+'</div><div class="cta">'+btn('go',I('play')+'開始遊戲','primary')+'</div>';
 popup(sprite(d.game)+d.title,h,themes[d.game]+' winterSetup')
}
function winterSpec(topic,idx,oral=false){
 return {m:4,topic,idx,week:winterStart,oral:topic==='queue'||oral}
}
function winterRound(c){
 const {topic,group,count,focus,skillMode}=c,d=winterDeck(c);
 let ids=idsBelow(d.pool.length);
 if(topic==='queue'&&group!=='all')ids=ids.filter(i=>d.pool[i].kind===group);
 if(topic==='find3'){
  const pools=threePools.map((pool,k)=>shuffle(ids.filter(i=>errands[i].cat===k))).filter(p=>group==='all'||errands[p[0]].group===group);
  if(focus>=0){
   const pos=pools.findIndex(p=>p.includes(focus));
   if(pos>=0){
    const first=pools.splice(pos,1)[0];
    pools.unshift([...first.filter(i=>i!==focus),focus])
   }
  }
  ids=Array.from({length:count},(_,i)=>pools[i%pools.length].pop())
 }else{
  ids=shuffle(ids);
  if(ids.includes(focus))ids=[focus,...ids.filter(i=>i!==focus)]
 }
 const first=ids.slice(0,count);
 const rows=first.map(idx=>winterSpec(topic,idx,topic==='weather'&&skillMode==='talk'));
 if(topic==='find3')for(const q of rows){q.soundPlace=c.soundPlace;q.trainMode=c.trainMode==='closed'?'closed':'open'}
 if(fourTask(c))for(const q of rows){q.trainMode=c.trainMode||'closed';if(c.sequence==='ordered')q.ordered=true}
 // Let the child name the scene before hearing the target word in comprehension.
 return topic==='weather'&&skillMode==='both'?first.map(i=>winterSpec(topic,i,true)).concat(rows):rows
}
function prepareWinter(q){
 const {topic,idx,oral}=q,d=winterDeck(q),t=d.pool[idx];
 if(fourTask(q)){q.trainMode=q.trainMode==='open'?'open':'closed';q.cardsReady=q.trainMode==='closed'}
 q.art=d.art;
 if(topic==='weather'){
  q.art=t.art;q.answer=[t.name];q.cues=[oral?'看看天空，天氣怎麼樣呢？':t.name];q.modelLine=t.model;
  q.opts=oral?[]:shuffle([t,...shuffle(skyCards.filter(s=>s!==t)).slice(0,2)]).map(s=>[s.name,s.art])
 }
 if(topic==='queue'){
  const {line,who,ref}=t,[name,art]=friends[line[who]],whoAt=i=>friends[line[i]][0];
  q.art=art;
  const place=ref<0?whoAt(0)+'和'+whoAt(2)+'中間':whoAt(ref)+'的'+(who<ref?'前面':'後面');
  q.cues=[ref<0?name+'在誰和誰的中間？':name+'在'+whoAt(ref)+'的前面還是後面？'];
  q.modelLine=name+'在'+place+'。';q.answer=[place];q.recordLabel=q.modelLine;
 }
 if(topic==='find3'){
  // Previously saved questions without a mode were always audio first.
  q.trainMode=q.trainMode==='closed'?'closed':'open';
  q.cardsReady=q.trainMode==='closed';q.soundPlace=q.soundPlace||'mixed';q.threeVoice='fixed';
  q.answer=t.targets.map(o=>o.name);q.art=t.targets[0].art;
  const others=shuffle(words.filter(w=>w.cat===t.group&&!q.answer.includes(w.name))).slice(0,4);
  q.opts=shuffle([...t.targets,...others]).map(w=>[w.name,w.art]);
  const [a,b,c]=q.answer;
  q.modelLine='請幫我找'+a+'、'+b+'和'+c+'。';q.cues=[q.modelLine]
 }
 if(topic==='tile4'){
  const [color,form,a,b]=t;
  q.answer=[shades[color],forms[form],toolsForTiles[a],toolsForTiles[b]];
  q.modelLine=q.answer[0]+q.answer[1]+'，'+q.answer[2]+'和'+q.answer[3]+'。';q.cues=[q.modelLine]
 }
 if(topic==='bake4'){
  const [a,n,b,m]=t;
  q.answer=[measureFood(a,n),treats[a][0],measureFood(b,m),treats[b][0]];
  q.modelLine=q.answer[0]+q.answer[1]+'和'+q.answer[2]+q.answer[3]+'。';q.cues=[q.modelLine]
 }
 q.n=q.answer.length
}

function winterMode(q){
 switch(q.topic){
 case 'find3':return (q.trainMode==='closed'?'閉鎖式':'開放式')+' · 七選三 · '+(q.noInterview?'僅指令':q.soundPlace==='split'?'雙機 2 公尺':(q.soundPlace==='near'?'雙機模擬':'單機合播')+(q.threeVoice==='fixed'?' −6 dB':''));
 case 'tile4':case 'bake4':return (q.trainMode==='open'?'開放式':'閉鎖式')+(q.ordered?' · 四項記憶 · 照順序':' · 四項記憶');
 default:return winterDeck(q).title+' · '+skillTitle(q)
 }
}
function winterTitle(q){
 if(q.topic==='find3'&&q.interviewError)return '再試一次，聽聽看';
 if(q.manual)return '請家長讀出題目';
 if(q.miss)return '再試試看，慢慢來！';
 if(q.topic==='find3'&&q.trainMode==='closed'&&!q.plays)return '先看圖，再聽題目';
 if(q.topic==='find3')return q.cardsReady?'找出三樣，順序不限':'聽完再找三樣東西';
 if(waitingForWords(q))return '先聽完，再看圖作答';
 if(!q.plays)return '先看圖，再聽題目';
 if(q.oral)return '看圖說一說';
 return {tile4:'選一片磁力片和兩個動作',bake4:'兩種食物，各要幾個？',weather:'你聽到哪一種天氣？'}[q.topic]
}
function lineScene(q){
 const {who,line}=linesInPark[q.idx];
 return `<div class="linePark" aria-label="靠近溜滑梯的是隊伍前面"><div class="frontSign">${pic('friends:6')}前面</div>${line.map((id,i)=>`<div class="parkPal ${i===who?'asked':''}">${pic(friends[id][1])}<b>${friends[id][0]}</b></div>`).join('')}</div>`
}
function winterSpeaking(q){
 const sky=q.topic==='weather';
 const text=`<div class="talkSide"><h3>${esc(q.cues[0])}</h3><p class="hint">${sky?'先說說看，再畫出你看到的天氣。':linesInPark[q.idx].ref<0?'試著說「在＿＿和＿＿中間」。':'靠近溜滑梯的是隊伍前面。'}</p>${sky?btn('sketch',I('cards')+'畫一畫，再說一說','secondary','',q.plays?'':'disabled'):''}</div>`;
 const h=sky?`<div class="promptObject talkPicture">${pic(q.art)}${text}</div>`:lineScene(q)+text;
 return h+answerVoice(q)+talkButtons()
}
function tileArt(id){
 const color=Math.floor(id/3),form=id%3;
 return `<svg class="tileFace" viewBox="0 0 60 60" aria-hidden="true" fill="${['#eb544f','#3686dd','#ffcf30'][color]}" stroke="${['#b22a35','#2458a5','#d49308'][color]}" stroke-width="2.2" stroke-linejoin="round">${['<rect x="6" y="6" width="48" height="48" rx="5"/>','<path d="M30 4L57 54H3Z"/>','<circle cx="30" cy="30" r="25"/>'][form]}</svg>`
}
function tileWorkshop(q){
 const face=q.selected.find(i=>i<9),actions=q.selected.filter(i=>i>=9);
 const card=(label,art,i)=>btn('winterPick',art+(i>=9&&db.settings.labels?'<span>'+label+'</span>':''),'winterPick',i,'aria-label="'+label+'" aria-pressed="'+q.selected.includes(i)+'" '+(!q.plays?'disabled':''));
 return `<div class="tileBench">
 <section><b>磁力片 · ${face!=null?1:0} / 1</b><div class="shapeSet">${idsBelow(9).map(i=>card(shades[Math.floor(i/3)]+forms[i%3],tileArt(i),i)).join('')}</div></section>
 <section class="promptObject toolGroup"><b>動作 · ${actions.length} / 2</b><div class="toolSet">${toolsForTiles.map((v,i)=>card(v,pic(toolArt(i)),i+9)).join('')}</div></section></div>
 ${btn('winterCheck',I('check')+'做好了','primary','',face==null||actions.length!==2?'disabled':'')}`
}
// Each order encodes the food and its quantity together. Zero means no selection.
function bakeTray(q){
 return `<div class="bakeTray">${[0,2,3,1].map(i=>{const [name,art]=treats[i];
  const amount=q.selected.find(v=>Math.floor(v/4)===i)%4||0;
  return `<div class="treat"><div class="treatPics" aria-hidden="true">${pic(art)}</div>
  <strong>${name}</strong>
  <div>${[1,2,3].map(n=>btn('winterPick',n,'winterPick',i*4+n,`aria-label="${measureFood(i,n)+name}" aria-pressed="${n===amount}" ${q.plays?'':'disabled'}`)).join('')}</div></div>`
 }).join('')}</div><div class="ovenRow promptObject">${btn('winterCheck','選好了 · '+q.selected.length+' / 2','primary','',q.selected.length!==2?'disabled':'')}</div><small>再點一次數字可以取消。</small>`
}
function winterPick(q,i){
 if(!q?.plays||q.outcome||!Number.isInteger(i))return;
 if(waitingForWords(q))return;
 if(speaking)return toast('先聽完，再選喔！');
 const selected=q.selected;
 if(q.ordered&&selected.includes(i))selected.splice(selected.indexOf(i));
 else if(q.ordered&&q.topic==='tile4'&&i>=9&&!selected.length)return toast('先選一片磁力片。');
 else if(q.ordered&&q.topic==='tile4'&&i<9)q.selected=[i];
 else if(selected.includes(i))selected.splice(selected.indexOf(i),1);
 else if(q.topic==='tile4'&&i>=0&&i<14){
  if(i<9)q.selected=selected.filter(k=>k>=9);
  else if(selected.filter(k=>k>=9).length>=2)return toast('已選兩個動作，先取消一個。');
  q.selected.push(i)
 }else if(q.topic==='bake4'&&i>0&&i<16&&i%4){
  if(q.ordered&&selected.some(k=>Math.floor(k/4)===Math.floor(i/4))){
   q.selected=selected.map(k=>Math.floor(k/4)===Math.floor(i/4)?i:k);
   q.miss=false;save();return play()
  }
  const prev=selected.filter(k=>Math.floor(k/4)!==Math.floor(i/4));
  if(prev.length>=2)return toast('只要兩種食物，再點一次數字就能取消。');
  q.selected=[...prev,i]
 }else return;
 q.miss=false;save();play()
}
function checkWinter(q){
 if(!q?.plays||q.outcome||speaking||waitingForWords(q)||!fourTask(q))return;
 const [a,b,c,d]=winterDeck(q).pool[q.idx];
 const expected=q.topic==='tile4'?[a*3+b,9+c,9+d]:[a*4+b,c*4+d];
 if(q.selected.length!==expected.length)return;
 if(solvedSequence(q,expected))finish();else miss()
}
function winterAnswer(q){
 if(q.topic==='queue')return lineScene(q);
 if(q.topic==='weather')return `<div class="results"><div>${pic(q.art)}<b>${q.answer[0]}</b></div></div>`;
 const [a,b,c,d]=q.topic==='find3'?[]:winterDeck(q).pool[q.idx];
 const arts=q.topic==='find3'?q.answer.map(w=>pic(q.opts.find(v=>v[0]===w)[1])):
  q.topic==='tile4'?[tileArt(a*3+b),pic(toolArt(c)),pic(toolArt(d))]:
  [pic(treats[a][1]).repeat(b),pic(treats[c][1]).repeat(d)];
 return '<div class="winterDone">'+arts.map(art=>'<div>'+art+'</div>').join('')+'</div>'
}

function hearThree(q,slow){
 q.cardsReady=!openTrain(q);q.manual=false;q.miss=false;q.interviewError=false;q.noInterview=false;q.currentReader='';save();play();
 const label=$('#listenLabel');if(label)label.textContent='仔細聽…';
 return babble.three(q,slow)
}

const lessonPlans=[
 {start:'2026-12-28',vocabulary:'場所、心情、量詞、難易與觸覺',sentence:'應該…要不然…',
  words:['shop','sort','feeling','context','unit','difficulty','texture'],
  targets:{shop:idsBelow(32),sort:idsBelow(32),feeling:firstMoods,context:firstMoods,
   unit:idsBelow(32),difficulty:idsBelow(8),texture:idsBelow(12)},
  stems:idsBelow(12),listening:['listen','ride','food']},
 {start:winterStart,words:['weather'],expression:['queue'],stems:[],listening:['find3','tile4','bake4'],listeningSummary:'找三樣、磁力片、烘焙坊'}
];
const dayMs=86400000;
const isoDate=ms=>new Date(ms).toISOString().slice(0,10);
const localMonday=(now=Date.now())=>{
 // All paired devices use the same Monday boundary in Taiwan (UTC+8).
 const d=new Date(now+8*3600000);
 return isoDate(d.getTime()-((d.getUTCDay()+6)%7)*dayMs)
};
function calendar(now=Date.now(),plans=lessonPlans){
 const monday=localMonday(now),prior=isoDate(Date.parse(monday)-7*dayMs);
 const released=plans.filter(p=>p.start<=monday).sort((a,b)=>b.start.localeCompare(a.start));
 const archived=released.filter(p=>p.start<monday);
 const upcoming=plans.filter(p=>p.start>monday).sort((a,b)=>a.start.localeCompare(b.start));
 return {monday,prior,archived,current:released[0],released,upcoming}
}
function rangeLabel(start,year=false){
 const short=s=>s.slice(5).split('-').map(Number).join('/');
 const end=isoDate(Date.parse(start)+6*dayMs);
 return (year?start.slice(0,4)+'/':'')+short(start)+' – '+(year&&start.slice(0,4)!==end.slice(0,4)?end.slice(0,4)+'/':'')+short(end)
}
const planFor=c=>c?.planId?lessonPlans.find(p=>p.start===c.planId):null;
function deckFor(c,topic,deck){
 const ids=planFor(c)?.targets?.[topic];
 return ids?deck.filter(t=>ids.includes(t.id??t.idx??shops.indexOf(t))):deck
}
const sentencePool=c=>planFor(c)?.stems||stems.map((_,i)=>i);
const patternList=c=>[...new Set(sentencePool(c).map(i=>patternName(stems[i])))];
function sentenceIds(c){
 const pool=sentencePool(c);
 const selected=pool.filter(i=>patternName(stems[i])===c.pattern);
 return selected.length?selected:pool
}
function sentenceOrder(c){
 const ids=sentenceIds(c),first=ids.includes(c.focus)?c.focus:null;
 const rest=shuffle(ids.filter(i=>i!==first));
 const out=first===null?[]:[first];
 // In a mixed round include each available pattern before drawing another of the same kind.
 const used=new Set(out.map(i=>patternName(stems[i])));
 while(rest.length){
  let j=rest.findIndex(i=>!used.has(patternName(stems[i])));
  if(j<0){used.clear();j=0}
  const [id]=rest.splice(j,1);
  used.add(patternName(stems[id]));out.push(id)
 }
 return out
}
const speechStatus='<div class="sentenceVoice hint" role="status" aria-live="polite" style="text-align:center;white-space:pre-line"></div>';
const voiceComparison=()=>btn('compareSentences',I('ear')+'試聽兩種句型','subtle');
function sentenceGuide(){
 const list=sentenceIds(cfg).map(i=>{
  const t=stems[i];
  return `<section class="learnOne">
   ${btn('hearModel',pic(t.art)+'<span>'+sentence(t,t.name+'。')+'</span>'+I('sound'),'sentenceDemo',t.example)}
   <div class="row">${btn('hearModel',I('sound')+'聽前半句','subtle',sentenceCue(t))}${btn('sentenceFocus','練這句','secondary',i)}</div>
  </section>`
 }).join('');
 popup('句型圖卡',`<p class="intro">點圖聽完整例句。也可以只聽前半句，試著自己接下去。</p>
${speechStatus} <div class="atlas sentenceCards">${list}</div><div class="cta">${dialogMic.panel()}${btn('backSetup','回到練習設定','primary')}</div>`,'wideStudy')
}
const groupsForPlan=plan=>listenTopics.filter(g=>!plan||plan.listening?.includes(g.key));
const listeningGroups=c=>groupsForPlan(planFor(c));
function initialListenTopic(plan){
 const groups=groupsForPlan(plan);
 return groups.length===1?groups[0].key:'mix'
}
const isMood=topic=>topic==='feeling'||topic==='context';
const gameOf=q=>winterDeck(q)?.game??(q.m===4&&isMood(q.topic)?7:modeFor(q));
// Each dated plan supplies the same three sections in preview, practice and history.
// Related standard decks keep their own selectors. Standalone games get one row each.
function weekGroups(p){
 const words=[...new Set(p.words||[])].filter(k=>Object.hasOwn(topics,k));
 const patterns=[...new Set((p.stems||[]).map(i=>patternName(stems[i])))];
 const listening=groupsForPlan(p);
 const groups=[
  {mode:4,label:'詞彙',art:'counting:0',keys:p.words,items:[]},
  {mode:5,label:'句型',art:'end:0',keys:p.expression,items:[]},
  {mode:6,label:'聽能',art:'actions:0',keys:p.listening,items:[]}
 ];
 function standard(group,series,title,brief){
  if(series.length)group.items.push({id:'standard',series,title,brief,art:group.art})
 }
 standard(groups[0],words,'詞彙練習',p.vocabulary||words.map(k=>topics[k]).join('、'));
 standard(groups[1],patterns,'句型接句',p.sentence||patterns.join('、'));
 if(listening.length)standard(groups[2],['noise'],pairedActionsTitle,listening.map(g=>g.title).join('、'));
 for(const group of groups){
  for(const key of new Set(group.keys||[])){
   if(!Object.hasOwn(winterDecks,key))continue;
   const {title,brief,art}=winterDecks[key];
   group.items.push({id:key,series:[key],title,brief,art})
  }
 }
 return groups
}
function weekButtons(p,compact=false){
 return weekGroups(p).map(({mode,label,art,items})=>{
  const summary=items.map(t=>t.id==='standard'?t.brief:t.title).join('、');
  const detail=compact&&mode===6&&p.listeningSummary?p.listeningSummary:summary||'尚無練習';
  const image=items[0]?.art||art;
  return btn('lesson',`<span class="weekPic">${pic(image)}</span><span><b>${label}</b><small>${esc(detail)}</small></span>`,'weekCard',p.start+'|'+mode,items.length?'':'disabled')
 }).join('')
}
function weekMenu(start){
 const {upcoming,monday}=calendar();
 const p=lessonPlans.find(x=>x.start===start)||upcoming[0];
 if(!p)return lessonBook();
 const future=p.start>monday;
 const dates=future&&upcoming.length>1?
  selectField('previewWeek','選擇週次',upcoming.map(x=>[x.start,rangeLabel(x.start,true)]),p.start):
  '<h3 class="lessonDate">'+rangeLabel(p.start,true)+'</h3>';
 const title=future?'提前練習':p.start===monday?'本週練習':'歷週練習';
 popup(I('cards')+title,dates+'<div class="planButtons">'+weekButtons(p)+'</div>','weekMenu')
}
function lessonHeader(p,group){
 const monday=localMonday();
 const label=(p.start>monday?'提前練習':p.start===monday?'本週練習':'歷週練習')+' · '+rangeLabel(p.start);
 const back=group?.items.length>1?btn('lesson','換練習','subtle',p.start+'|'+group.mode):
  p.start>monday?btn('weekMenu','換分類','subtle',p.start):btn('weeks','查看週次','subtle');
 return '<div class="courseLink"><b>'+label+'</b>'+back+'</div>'
}
function courseHeader(c){
 const p=planFor(c);
 if(!p)return '';
 const group=weekGroups(p).find(g=>winterDeck(c)?g.items.some(t=>t.id===c.topic):g.mode===c.m);
 return lessonHeader(p,group)
}
function openLesson(v){
 const [start,mode,key]=v.split('|'),p=lessonPlans.find(x=>x.start===start);
 if(!p)return lessonBook();
 const group=weekGroups(p).find(g=>g.mode===+mode);
 if(!group?.items.length)return weekMenu(start);
 const item=key?group.items.find(t=>t.id===key):group.items.length===1?group.items[0]:null;
 if(!item){
  const rows=group.items.map(t=>btn('lesson',pic(t.art)+`<span><b>${esc(t.title)}</b><small>${esc(t.brief)}</small></span>`,
    'winterLink',start+'|'+mode+'|'+t.id)).join('');
  return popup(I('cards')+group.label,lessonHeader(p)+'<div class="winterLinks">'+rows+'</div>','weekActivities')
 }
 return item.id==='standard'?setup(group.mode,false,p):winterSetup(item.id,null,p)
}
let shownMonday;
function weeklyStrip(){
 const {current:p,monday,upcoming}=calendar();
 shownMonday=monday;
 const next=upcoming[0];
 const preview=next?btn('weekMenu',I('cards')+'提前練習 · '+rangeLabel(next.start)+(upcoming.length>1?' 等 '+upcoming.length+' 週':''),'winterPreview',next.start):'';
 if(!p)return preview;
 const carry=p.start<monday;
 return `<section class="weekStrip trio" aria-label="本週練習">
 <div class="weekDate"><b>${carry?'延續練習':'本週練習'}</b><small>${carry?'沿用 '+rangeLabel(p.start):rangeLabel(monday)}</small></div>
 ${weekButtons(p,true)}</section>
 ${preview}`
}
// A series owns no copies of questions. Both library and dated practice resolve
// the existing deck IDs, including the IDs used by recordings and saved rounds.
const seriesGames=[2,4,5,6,7];
const seriesTitles={
 train:['記憶小火車','記住 2～4 個名詞，找出圖卡'],
 shop:['店家與場所','聽名稱，找出正確的地方','shop:3'],
 sort:['物品命名與歸類','說出物品，再找找在哪裡看得到','item:9'],
 unit:['生活量詞','一串、一件、一顆、一雙','counting:0'],
 difficulty:['簡單和難','比較拼圖、積木、畫圖和串珠','compare:0'],
 texture:['觸覺形容詞','粗粗的、滑滑的、毛毛的、刺刺的','touch:2'],
 feeling:['情緒表情','看表情，認識各種心情','feeling:0'],
 context:['情緒情境表達','說說發生什麼事、心情怎麼樣','context:0'],
 weather:['天氣小畫家','看圖說天氣，再動手畫一畫','weather:0'],
 find3:['幫我找三樣','從七張圖卡找出三樣物品，再去結帳','friends:7']
};
function seriesCatalog(now=Date.now(),plans=lessonPlans){
 const {monday,released,upcoming}=calendar(now,plans),index=new Map();
 function add(id,game,detail,title=id,brief='',art=''){
  const [name,hint,picture]=seriesTitles[id]||[title,brief,art];
  index.set(id,{id,game,name,hint,picture,detail,weeks:[]})
 }
 add('train',2,{level:'2'});
 for(const [topic,name] of Object.entries(topics))add(topic,isMood(topic)?7:4,{topic},name);
 for(const pattern of patternList()){
  const sample=stems.find(t=>patternName(t)===pattern);
  add(pattern,5,{pattern},pattern,sample.example,sample.art)
 }
 // The weekly selector and the library share a single noun + verb exercise.
 add('noise',6,{},pairedActionsTitle,listenTopics.map(t=>t.title).join('、'),'listen:0');
 for(const [topic,d] of Object.entries(winterDecks))add(topic,d.game,{topic},d.title,d.brief,topic==='bake4'?'kitchen:8':d.art);
 // Derive preview badges and archive membership from the same activities.
 const seriesIn=p=>weekGroups(p).flatMap(g=>g.items.flatMap(t=>t.series));
 const previews=new Set(upcoming.flatMap(seriesIn));
 for(const p of released){
  for(const id of new Set(seriesIn(p)))index.get(id)?.weeks.push(p)
 }
 for(const item of index.values()){
  const past=item.weeks.filter(p=>p.start<monday).length;
  item.status=past?'已歸檔 '+past+' 週':item.weeks.length?'本週':
   previews.has(item.id)?'可預習':'';
 }
 return index
}
function archiveTabs(byDate){
 return '<div class="archiveTabs" role="group" aria-label="練習分類">'+
  btn('history',I('cards')+'依系列','','','aria-pressed="'+!byDate+'"')+
  btn('weeks',I('book')+'依週次','','','aria-pressed="'+byDate+'"')+'</div>'
}
function seriesBook(){
 const entries=[...seriesCatalog().values()];
 const rows=seriesGames.map(game=>{
  const items=entries.filter(t=>t.game===game);
  return btn('series',sprite(game)+'<span><b>'+modes[game]+'</b><small>'+subtitles[game]+'</small></span>'+
    '<span class="seriesCount">'+items.length+' 個系列</span>','seriesGroup '+themes[game],game)
 }).join('');
 popup(I('book')+'歷週練習',archiveTabs(false)+
  '<p class="archiveTip">每週一，上一週的教材會自動收進各個系列。選好系列後，可以指定週次重練。</p>'+
  '<div class="seriesGroups">'+rows+'</div>','seriesBook')
}
function seriesMenu(game,more=false){
 const items=[...seriesCatalog().values()].filter(t=>t.game===game);
 const rows=items.map(item=>{
  const art=item.id==='tile4'?'<span class="seriesTiles">'+tileArt(4)+tileArt(0)+tileArt(8)+'</span>':
   item.picture?pic(item.picture):sprite(game);
  const status=item.status?'<span class="seriesStatus">'+item.status+'</span>':'';
  return btn('seriesPick','<span class="seriesArt">'+art+'</span><span class="seriesText"><span class="seriesName"><b>'+
   esc(item.name)+'</b>'+status+'</span><small>'+esc(item.id==='noise'?'誰在做什麼？'+item.hint+'，配對後口答與複述':item.hint)+'</small></span>','seriesCard',item.id,more?'data-more="1"':'')
 }).join('');
 popup(sprite(game)+modes[game],activityPicker(game,more,true)+'<div class="seriesHeading"><b>選一個系列</b>'+
  btn('history',I('book')+'全部系列','subtle')+'</div><div class="seriesList">'+rows+'</div>'+
  (game===5?btn('seriesMix',I('cards')+'混合練習接句','secondary seriesMix','',more?'data-more="1"':''):''),themes[game]+' seriesMenu')
}
function openSeries(id,start='',more=false){
 const item=seriesCatalog().get(id);
 if(!item)return seriesBook();
 const p=item.weeks.find(p=>p.start===start);
 if(Object.hasOwn(winterDecks,id))return winterSetup(id,item,p,more);
 return setup(item.game,false,p,item,more)
}
function seriesBar(c){
 if(c.series==='mix')return '<div class="courseLink"><b>混合練習</b>'+btn('series','換系列','subtle',c.game)+'</div>';
 const item=seriesCatalog().get(c.series);
 if(!item)return '';
 const label=winterDeck(c)?modes[item.game]:item.name;
 const heading='<div class="courseLink"><b>'+esc(label)+'</b>'+btn('series','換系列','subtle',item.game)+'</div>';
 if(!item.weeks.length)return heading;
 const monday=localMonday();
 const dates=item.weeks.map(p=>[p.start,(p.start===monday?'本週':'已歸檔')+' · '+rangeLabel(p.start,true)]);
 return heading+'<div class="seriesScope">'+selectField('seriesWeek','練習教材',[['','完整題庫'],...dates],c.planId||'')+'</div>'
}
function lessonBook(last=false){
 const {current,monday,prior,released}=calendar();
 const rows=released.filter(p=>!last||p.start===prior).map(p=>{
  const status=p.start===monday?'本週練習':p.start===prior?'上週複習':'已歸檔';
  return `<section class="pastWeek"><h3><span>${status}</span>${rangeLabel(p.start,true)}</h3>
  <div class="planButtons">${weekButtons(p)}</div></section>`
 }).join('');
 popup(I('book')+(last?'上週複習':'歷週練習'),`${last?'':archiveTabs(true)}<p class="archiveTip">選擇週次下的課程，就能重練當週的內容。</p>
 ${current?.start<monday?'<p class="carry">本週還沒有新教材，首頁會繼續顯示最近一次的練習。</p>':''}
 ${rows||'<p>目前還沒有課程。</p>'}`,'lessonBook')
}
function gameHeading(i){
 const title=modes[i],pos=title.indexOf('（');
 return pos<0?title:title.slice(0,pos)+'<span class="titleNote">'+title.slice(pos)+'</span>'
}
function libraryTiles(){
 const {archived,prior}=calendar();
 const previous=archived.some(p=>p.start===prior);
 return `<div class="libraryHead"><h2>${I('book')}森林遊戲庫</h2><div>
 ${previous?btn('lastWeek','上週複習','glass'):''}
 ${btn('history',I('redo')+'歷週練習','glass')}</div></div>
 <section class="tiles" aria-label="選擇遊戲">${modes.map((_,i)=>btn('setup',`${sprite(i)}<strong>${gameHeading(i)}</strong><span class="desc">${subtitles[i]}</span>`,'tile '+themes[i],i)).join('')}</section>`
}
// Refresh a lobby left open over midnight, without disturbing a round or a dialog.
function refreshWeek(){
 if(screen!=='home'||document.hidden||shownMonday===localMonday())return;
 if(modal.open){modal.addEventListener('close',refreshWeek,{once:true});return}
 home()
}
function nextWeek(){
 const until=Date.parse(localMonday())+7*dayMs-8*3600000-Date.now();
 setTimeout(()=>{refreshWeek();nextWeek()},Math.max(1000,until+1000))
}
if(window.location){
 window.addEventListener('pageshow',refreshWeek);
 document.addEventListener('visibilitychange',refreshWeek);
 nextWeek()
}

function weeklyRound(c){
if(winterDeck(c))return winterRound(c);
const {m,n,sets,topic}=c;
if(m===6)return sceneRound(c);
if(m===4&&isNewWord(topic))return wordRound(c);
if(topic==='unit')return withSpeaking(unitRound(c),c);
if(m===5){
return sentenceOrder(c).slice(0,c.count).flatMap(idx=>{
 const q={m,idx,week,oral:c.level==='open',n:1};
 return c.level==='both'?[q,{...q,oral:true}]:[q]
})
}
const pool=deckFor(c,topic,topic==='feeling'?moods:placePool(c.placeGroup));
return withSpeaking(batch(pool,n,sets,(selected,g)=>{

return selected.map(t=>({
 m,topic,n:1,week,idx:t.id??shops.indexOf(t),
 item:topic==='sort'?(g===0&&shops[c.focus]===t&&t.items[c.focusItem]?c.focusItem:Math.floor(Math.random()*t.items.length)):null,
 deck:topic==='feeling'?vocabCards(topic,t):placeChoices(topic,t,c.placeGroup)
}))
},topic==='feeling'?pool.find(t=>t.id===c.focus):pool.find(t=>shops[c.focus]===t)),c)
}
function prepareWeekly(q){
if(winterDeck(q))return prepareWinter(q);
if(q.m===4&&isNewWord(q.topic))return prepareWord(q);
if(q.m===6){
 const t=scenes[q.idx];
 q.answer=[t.name];q.art=t.art;q.modelLine=t.name+'。';q.cues=[q.modelLine];q.n=1;
 q.opts=sceneCards(t);q.mixSeed=Math.random();q.pairVersion=1;
 return
}
if(q.topic==='unit'){
 const t=units[q.idx];
 q.answer=[t.name];q.art=t.art;q.n=1;q.opts=q.deck||vocabCards('unit',t);
 q.cues=['找一找，哪一張可以說「一'+t.unit+'」？'];
 q.modelLine='這是'+t.name+'。';return spokenCard(q)
}
if(q.m===5){
const t=stems[q.idx];q.answer=[t.name];q.art=t.art;q.cues=[sentenceCue(t)];
q.modelLine=t.example;q.prompt=sentenceCue(t);
q.opts=cardsFor([t],t.wrong.map(i=>stems[i]));q.n=1;
return
}
const t=q.topic==='feeling'?moodById(q.idx):shops[q.idx];
q.n=1;q.opts=q.deck?.length===3?q.deck:vocabCards(q.topic,t);q.answer=[t.name];q.art=t.art;
if(q.topic==='sort'){
const object=t.items[q.item];q.object=object;
q.cues=[object.name==='獸醫'?'這是誰？':'這是什麼？',object.question||t.question||'在哪一家店看得到？'];
if(q.idx===1)q.cues[1]='整理頭髮會用到，在哪一家店？';
if(q.idx===9)q.cues[1]='做功課時會用到，去哪家店買？';
q.modelLine=object.model||'這是'+object.name+'。在'+t.name+'看得到'+object.name+'。';
}else{
q.cues=[t.name];
q.modelLine=q.topic==='feeling'?expressions.find(e=>e.id===t.id).sample:t.sample||t.name+'有'+t.items.map(o=>o.name).join('、')+'。';
}
spokenCard(q)
}
function weekLead(q){
if(speakingWord(q))return '';
if(q.m===5)return `<p class="sentenceStart">${sentence(stems[q.idx])}</p>`;
if(q.topic==='sort')return `<div class="promptObject">${pic(q.object.art)}<b>先說出名稱，再選地點。</b></div>${answerVoice(q)}`;
return ''
}
function weekResult(q){
if(winterDeck(q))return '<div class="weeklyResult"><b>'+esc(q.modelLine)+'</b></div>'+(q.oral?'<p class="hint">這是一種說法，用自己的話說也可以。</p>':'');
if(pastScene(q))return '<p class="hint">這題已更新，這次仍保留原本的作答紀錄。</p>';
if(q.m===6)return '<p class="hint">按「只聽原句」可以聽沒有背景聲的示範。</p>';
if(q.topic==='unit')return '<p class="hint">換你說一次「'+esc(q.answer[0])+'」。</p>';
if(q.m===5)return `<p class="sentenceStart">${q.modelLine===stems[q.idx].example?sentence(stems[q.idx],q.answer[0]+'。'):esc(q.modelLine)}</p>`;
if(q.m!==4)return '';
if(q.topic==='feeling'){
 const scene=expressions.find(t=>t.id===q.idx);
 return `<div class="sceneResult">${pic(scene.art)}<div><b>${esc(scene.sample)}</b><p>他感覺怎麼樣？他的表情怎麼樣？</p></div></div>`
}
if(isNewWord(q.topic)){
 const note=q.oral?'這是其中一種說法。你也可以說說自己的想法。':'換你說說看，為什麼選這張？';
 return `<div class="weeklyResult"><b>${esc(q.modelLine)}</b></div><p class="hint">${note}</p>`
}
const label=q.object?pic(q.object.art):'';
return `<div class="weeklyResult">${label}<b>${esc(q.modelLine)}</b></div>`
}
function libraryOf(topic){
stop();
if(isNewWord(topic))return wordGuide(topic);
const emotion=topic==='feeling',pool=deckFor(cfg,topic,emotion?moods:placePool(cfg?.placeGroup));
const content=pool.map(t=>`<section class="learnOne">
${btn('hearModel',pic(t.art)+'<b>'+esc(t.name)+'</b>'+I('sound'),'learnHead',t.name)}
${emotion?`<div class="scenePair">${pic(expressions.find(e=>e.id===t.id).art)}${btn('hearModel',esc(expressions.find(e=>e.id===t.id).sample)+I('sound'),'modelBtn',expressions.find(e=>e.id===t.id).sample)}</div>${btn('sceneFocus','看情境說一說','secondary',t.id)}`:
`<div class="objectRow">${t.items.map(o=>btn('hearModel',pic(o.art)+'<span>'+esc(o.name)+'</span>','studyItem',o.name)).join('')}</div>`}
${btn('focusThis','練習這一張','subtle',t.id??shops.indexOf(t))}
</section>`).join('');
popup(emotion?'情緒圖卡':'店家、場所和物品',`<p class="intro">點圖聽名稱。${emotion?'想想看，他為什麼有這種感覺？':'說說看，這裡還有什麼？'}</p>
<div class="atlas">${content}</div><div class="cta">${dialogMic.panel()}${btn('backSetup','回到練習設定','primary')}</div>`,'wideStudy')
}
const deviceSuffix='.auditory-open-for-chfn.listen-forest';
const key='forest.listen.v1'+deviceSuffix,defaults={rate:.82,clearSpeech:true,voice:'',mic:false,labels:true,reader:'system',longTone:true,autoPlay:true,delaySeconds:2};
let db={settings:{...defaults},log:[],user:[],run:null},volatile=false,notifyTimer;
try{const d=JSON.parse(localStorage.getItem(key));if(d&&Array.isArray(d.log)){db=d;db.settings={...defaults,...d.settings}}}catch{volatile=true}
db.run=cleanSavedRun(db.run);
if(typeof db.settings.clearSpeech!=='boolean')db.settings.clearSpeech=true;
const maxDelaySeconds=10;
const validDelay=n=>Number.isInteger(n)&&n>=defaults.delaySeconds&&n<=maxDelaySeconds;
if(!validDelay(db.settings.delaySeconds))db.settings.delaySeconds=defaults.delaySeconds;
if(typeof db.settings.autoPlay!=='boolean')db.settings.autoPlay=defaults.autoPlay;
function save(){try{localStorage.setItem(key,JSON.stringify(db));return true}catch{volatile=true;toast('瀏覽器無法儲存，請先匯出本次紀錄。');return false}}
function toast(t){
clearTimeout(notifyTimer);
let out=$('#toast');out.classList.remove('on');
if(modal.open){out=modal.querySelector('.modalNotice')||document.createElement('div');out.className='modalNotice';out.setAttribute('role','status');modal.append(out)}
out.textContent=t;out.classList.add('on');notifyTimer=setTimeout(()=>out.classList.remove('on'),3400)
}
const bank=()=>[...words,...db.user];
const findWord=n=>bank().find(w=>w.name===n);
const sprite=m=>`<span class="sprite s${m%4}${m>=4?' moreArt':''}" aria-hidden="true"></span>`;
let screen='home',cfg,period=7,repFilter=-1,repSkill='all';
// The response we ask for determines the skill, not whether the pictures
// appeared before the audio. A parent's note does not create another attempt.
const skillNames={listen:'理解',speak:'表達',order:'排序'};
function skillOf(r){
 if(Object.hasOwn(skillNames,r.skill))return r.skill;
 if(r.m===3)return r.order||r.orderSize||r.type?.includes('排排看')?'order':'speak';
 if(r.m===0&&Number(r.lv)===2)return 'speak';
 if(r.m===5&&(r.oral??(r.type==='口說接句'||r.lv===2)))return 'speak';
 if(r.m===4&&(r.oral||r.topic==='context')&&r.topic!=='noise')return 'speak';
 return 'listen'
}
const skillTitle=r=>skillNames[skillOf(r)];
const progressKey=r=>skillOf(r)+'|'+(r.m===1&&r.inSentence?String(r.k).replace(/:sentence$/,''):
 gameOf(r)===5&&r.directExtra?String(r.k).replace(/:plus$/,''):r.k);
const lessonOrigin=r=>/^\d{4}-\d{2}-\d{2}$/.test(r.planId)?r.planId:!r.skill&&r.week===week?week:'';
function resultText(r){
 if(skillOf(r)==='order')return '完成排序';
 if(skillOf(r)!=='speak')return statusNames[r.outcome];
 return ({solo:'自己說出',repeat:'重聽後說出',help:'提示或再試後完成',learn:'一起練習',story:'看圖表達'})[r.outcome]
}
const scoredItem=r=>r.m!==3||!!r.listenSize;
function skillBreakdown(list){
 return ['listen','speak','order'].map(skill=>{
  const rows=list.filter(x=>skillOf(x)===skill),scored=rows.filter(scoredItem);
  const first=scored.filter(x=>x.outcome==='solo').length;
  const notes=rows.length-scored.length;
  const label=skillNames[skill],text=skill==='speak'?'自己說出':'首次答對';
  const detail=[scored.length?text+' '+first+' / '+scored.length:'',notes?(skill==='order'?'完成排序 ':'說故事 ')+notes+' 題':''].filter(Boolean).join(' · ')||'還沒練習';
  return {skill,label,count:rows.length,detail}
 }).filter(x=>x.skill!=='order'||x.count)
}
function skillCards(list){
 return '<div class="skillCards">'+skillBreakdown(list).map(x=>`<div class="${x.skill}"><strong>${x.label}</strong><b>${x.count} 題</b><small>${x.detail}</small></div>`).join('')+'</div>'
}
function itemComparison(list){
 const items=new Map();
 for(const r of list){
  if(![0,4,5,7].includes(gameOf(r))||r.topic==='context')continue;
  // Old spoken vocabulary records carry a :talk suffix. Pair only the same concept.
  const key=JSON.stringify([gameOf(r),r.topic,placeLabel(r),r.idx,r.item]);
  if(!items.has(key))items.set(key,{name:placeLabel(r),listen:[],speak:[]});
  items.get(key)[skillOf(r)]?.push(r)
 }
 if(!items.size)return '';
 const cell=l=>l.length?l.filter(r=>r.outcome==='solo').length+' / '+l.length:'未練';
 return `<details class="itemCompare"><summary>同一題的理解與表達（${items.size}）</summary>
 <p class="hint">左欄看首次答對，右欄看自己說出。分母是這段時間的練習次數。</p>
 <table><thead><tr><th>題目</th><th>理解</th><th>表達</th></tr></thead><tbody>
 ${[...items.values()].map(it=>`<tr><th scope="row">${esc(it.name)}</th><td>${cell(it.listen)}</td><td>${cell(it.speak)}</td></tr>`).join('')}</tbody></table></details>`
}

function progress(){
const map=new Map();
for(const r of db.log){
if(r.m===3)continue;
const key=progressKey(r);
if(!map.has(key))map.set(key,{days:[],retry:false});
const w=map.get(key);w.r=r;
if(r.outcome==='solo'){
if(!w.days.includes(r.date))w.days.push(r.date);
if(w.days.length>=3)w.retry=false;
}else{w.retry=true;w.days=[]}
}
return [...map.values()]
}
const reviews=()=>progress().filter(w=>w.retry&&playableQuestion(w.r)&&(!w.r.m?findWord(w.r.name):true));
// Only a locally completed question can start a reward. A synced count is display-only.
const rewards=(()=>{
 const firstMedals=[10,25,50,75,100];
 const medalPages=[
  ['森林初探',['小芽','花朵','蝴蝶','彩虹','森林之星']],
  ['樹林夥伴',['松鼠','白兔','刺蝟','狐狸','小熊']],
  ['農場朋友',['小雞','青蛙','小貓','小狗','綿羊']],
  ['海洋探險',['鯨魚','螃蟹','海龜','章魚','海豹']],
  ['動物王國',['長頸鹿','大象','熊貓','老虎','獅子王']]
 ];
 const total=()=>db.log.length;
 const buddy='<img src="buddy.svg" alt="" class="buddy">';
 const titles={film:'松鼠短片',game:'森林小遊戲'};
 const rules={film:{early:[10,25,40,55],step:20},game:{early:[20,50],step:50}};
 const kinds=Object.keys(rules);
 const games={flip:'森林翻翻樂',bubble:'橡實泡泡',pond:'青蛙過河',picnic:'動物野餐',hide:'松鼠躲貓貓',puzzle:'森林拼圖'};
 const films=[
  ['balloon','彩虹氣球','氣球飛過彩虹，把橡實送進松鼠的籃子。'],
  ['snow','雪橇大冒險','小松鼠乘著雪橇，沿路收集三顆橡實。'],
  ['pond','青蛙接力賽','橡實彈過青蛙和荷花，跳進松鼠的籃子。'],
  ['train','森林小火車','小松鼠開著火車，車廂裝滿了橡實。'],
  ['night','星空探險','火箭飛過星空，橡實像流星一樣落進籃子。'],
  ['harvest','樹下撿橡實','小松鼠撿起橡實，拋進籃子，開心地跳起來。']
 ];
 const choices={film:films.map(f=>f[0]),game:Object.keys(games)};
 let follow=null,active=null,loading=null,timer=0,serial=0;
 const lowMotion=()=>window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
 function applause(){
  return `<span class="applause" aria-hidden="true">${buddy}<i>★</i><i>★</i><i>★</i><i>★</i></span>`
 }
 function goal(kind,n){
  const {early,step}=rules[kind],base=early.at(-1);
  const i=early.findIndex(k=>k>n);
  const prev=i>=0?(early[i-1]||0):base+Math.floor((n-base)/step)*step;
  const target=i>=0?early[i]:prev+step;
  return {prev,target,left:target-n,percent:100*(n-prev)/(target-prev)}
 }
 const due=n=>n>0?kinds.find(k=>goal(k,n-1).target===n):undefined;
 // Reconstruct the current shuffled set from the earned rewards, including synced entries.
 function pool(kind){
  const all=choices[kind],past=db.log.map(x=>x.forestGift).filter(x=>x?.kind===kind&&all.includes(x.id));
  const used=past.length%all.length;
  const excluded=used?past.slice(-used).map(x=>x.id):[past.at(-1)?.id||(kind==='film'?db.cinema?.last:null)];
  return all.filter(id=>!excluded.includes(id))
 }
 async function warm(){
  if(goal('film',total()).left!==1||!window.fetch||window.navigator?.connection?.saveData)return;
  if(loading?.at===total()+1)return;
  const id=shuffle(pool('film'))[0],pending=loading={id,at:total()+1};
  try{
   const r=await fetch(id+'.mp4',{cache:'force-cache'});
   if(!r.ok)throw Error();
   const blob=await r.blob();
   if(loading===pending&&blob.size&&blob.type.startsWith('video/'))pending.blob=blob
  }catch{if(loading===pending)loading=null}
 }
 function earn(row){
  const at=total()+1,kind=due(at);
  if(!kind)return;
  const bag=pool(kind);
  const id=kind==='film'&&loading?.at===at&&bag.includes(loading.id)?loading.id:shuffle(bag)[0];
  row.forestGift={kind,at,id}
 }
 const frame=(body,box='0 0 100 100')=>`<svg viewBox="${box}" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
 const signs={
  film:frame('<rect x="7" y="17" width="86" height="68" rx="17" fill="#6853b1" stroke="#473977" stroke-width="5"/><path d="M17 28H83M17 74H83" stroke="#fff7df" stroke-width="8" stroke-dasharray="3 13"/><path d="M41 37V64L65 51Z" fill="#fff3a8" stroke="#fff3a8" stroke-width="4"/>'),
  game:frame('<path d="M32 25H68Q85 25 89 45L95 72Q96 93 78 84L64 70H36L22 84Q4 93 5 72L11 45Q15 25 32 25Z" fill="#26ad92" stroke="#146250" stroke-width="5"/><path d="M21 48H41M31 38V58" stroke="#fff8e1" stroke-width="8"/><circle cx="65" cy="54" r="6.5" fill="#ffdd60"/><circle cx="77" cy="41" r="6.5" fill="#ff9d84"/>'),
  lock:frame('<path d="M27 44V32A23 23 0 1 1 73 32V45" stroke="currentColor" stroke-width="12"/><rect x="13" y="40" width="74" height="53" rx="14" fill="currentColor"/><path d="M50 61V72" stroke="white" stroke-width="11"/>')
 };
 function rail(kind,n,compact=false){
  const {target,percent,left}=goal(kind,n);
  return `<span class="prizeRoute ${kind}" aria-label="${titles[kind]}，再 ${left} 顆，累計 ${target} 顆">${signs[kind]}<span class="routeDetails"><span class="routeText"><b>${compact?(kind==='game'?'遊戲':'短片'):titles[kind]}</b><strong>再 ${left} 顆</strong></span><span class="trailBar"><i style="width:${percent}%"></i></span></span>${compact?'':`<span class="routeGoal">${signs.lock}${target} 顆</span>`}</span>`
 }
 function pill(n){
  return kinds.map(k=>rail(k,n,true)).join('')
 }
 function link(){
  return btn('prizes',pill(total())+'<span class="giftGo" aria-hidden="true">›</span>','giftLink',total(),'title="橡實樂園"')
 }
 function forecast(){
  const next=total()+1,kind=due(next);
  return `<div class="giftPreview" data-n="${next}">${kind?`<b class="nearGift">${signs[kind]}收下這顆就能${kind==='film'?'看短片':'玩遊戲'}！</b>`:pill(total())}</div>`
 }
 function refresh(){
  for(const el of document.querySelectorAll('.giftLink')){
   if(+el.dataset.v!==total()){el.dataset.v=String(total());el.innerHTML=pill(total())+'<span class="giftGo" aria-hidden="true">›</span>'}
  }
  const h=$('.giftPreview');
  if(h&&+h.dataset.n!==total()+1)h.outerHTML=forecast()
 }
 // Derive the entire collection from the synced count, without issuing past rewards.
 const pageSize=medalPages[0][1].length;
 const medalCount=n=>n<firstMedals.at(-1)?firstMedals.filter(k=>k<=n).length:
  firstMedals.length+Math.floor((n-firstMedals.at(-1))/rules.game.step);
 function medal(i){
  const page=Math.floor(i/pageSize),row=page%medalPages.length,col=i%pageSize;
  const book=1+Math.floor(page/medalPages.length);
  const at=firstMedals[i]??firstMedals.at(-1)+(i-firstMedals.length+1)*rules.game.step;
  const label=medalPages[row][1][col];
  const art=`<span class="medalArt rim${(book-1)%5}" aria-hidden="true"><i style="background-position:${100*col/(pageSize-1)}% ${100*row/(medalPages.length-1)}%"></i></span>`;
  return {page,row,book,at,label,art}
 }
 function album(n,page){
  const count=medalCount(n),next=medal(count);
  const lastPage=next.book*medalPages.length-1;
  if(!Number.isInteger(page)||page<0||page>lastPage)page=next.page;
  const first=page*pageSize,{book,row}=medal(first);
  const turn=(to,label,icon)=>btn('medalPage',icon,'turnPage',to,`aria-label="${label}" ${to<0||to>lastPage?'disabled':''}`);
  const cards=medalPages[row][1].map((_,j)=>{
   const i=first+j,{at,label,art}=medal(i),earned=i<count;
   const state=earned?'已取得':i===count?'下一枚':'尚未取得';
   return `<div role="img" class="${earned?'earned':i===count?'upNext':''}" aria-label="${label}徽章，${at} 顆，${state}">
    <div class="medalPin">${art}<em>${earned?I('check'):signs.lock}</em></div><b>${label}</b><small>${at} 顆</small></div>`
  }).join('');
  return `<div class="albumNav">${turn(page-1,'上一頁','‹')}
   <div><b>${medalPages[row][0]}</b><small>第 ${book} 冊　${row+1} / ${medalPages.length}</small></div>
   ${turn(page+1,'下一頁','›')}</div>
   <div class="badgeTrack">${cards}</div>
   <div class="medalGoal">${next.art}<b>再 ${next.at-n} 顆，拿到「${next.label}」！</b>${page===next.page?'':btn('medalPage','回到目標','',next.page)}</div>`
 }
 function turnPage(page){
  const el=modal.querySelector('.medalAlbum');
  if(!el||!modal.open||active||follow)return;
  const focus=el.contains(document.activeElement)&&document.activeElement.getAttribute('aria-label');
  el.innerHTML=album(total(),page);
  const turns=[...el.querySelectorAll('.turnPage:enabled')];
  (turns.find(b=>b.getAttribute('aria-label')===focus)||turns[0])?.focus({preventScroll:true})
 }
 function hub(){
  if(active||follow)return;
  const n=total();
  popup('橡實樂園',`<div class="prizeIntro" data-count="${n}">${buddy}<div><b>已收集 ${n} 顆橡實</b><p>拿到 ${medalCount(n)} 枚徽章</p></div></div>
  <div class="giftPaths">${kinds.map(k=>`<button type="button" disabled>${rail(k,n)}</button>`).join('')}</div>
  <p class="hint">達標時開放一次，離開後繼續收集橡實。</p>
  <section class="medalAlbum" aria-label="我的徽章冊" aria-live="polite">${album(n)}</section>
  <div class="row">${btn('close','知道了','primary')}</div>`,'prizeRoom')
 }
 function dispose(){
  clearTimeout(timer);
  const old=active;active=null;
  const video=old?.video;
  if(video){video.pause();video.removeAttribute('src');video.load()}
  if(old?.url)URL.revokeObjectURL(old.url)
 }
 function leave(){
  dispose();
  const go=follow;follow=null;
  return go
 }
 function medalNote(n){
  const count=medalCount(n);
  if(!count||count===medalCount(n-1))return '';
  const {book,art,label}=medal(count-1);
  return `<p class="gotMedal">${art}<b>拿到「${label}」徽章！${book>1?`<small>第 ${book} 冊</small>`:''}</b></p>`
 }
 function celebrate(next,label,row){
  if(active||follow||db.log.at(-1)!==row)return;
  const award=row.forestGift;
  if(!award||award.at!==total()||due(award.at)!==award.kind||!choices[award.kind].includes(award.id))return next();
  follow={next,label};
  active={...award,phase:'ready',token:++serial};
  if(award.kind==='film')return movie(active);
  popup('收集了 '+award.at+' 顆橡實！',`<div class="gameInvite">${applause()}<h2>抽到「${games[award.id]}」！</h2>
   ${medalNote(award.at)}<p>這次可以玩一局</p>
   ${btn('arcadeStart',signs.game+'開始玩','gold',active.token)}
   <div class="row">${btn('close','跳過，'+label,'subtle')}</div></div>`,'prizeRoom')
 }
 function finishGift(g){
  if(g!==active||g.phase==='done')return;
  g.phase='done';
  const title=g.kind==='game'?'挑戰成功！':'短片看完囉！',label=follow.label;
  dispose();
  popup(title,`<div class="prizeDone">${applause()}<h2>${g.kind==='game'?'全部完成，真棒！':'下一個驚喜在等你！'}</h2>
  <div class="giftPaths">${kinds.map(k=>rail(k,total())).join('')}</div>
  ${btn('close',label,'primary')}</div>`,'prizeRoom')
 }
 function movie(g){
  const [,title,description]=films.find(([id])=>id===g.id);
  if(loading?.id===g.id&&loading.blob)g.url=URL.createObjectURL(loading.blob);
  loading=null;
  popup('收集了 '+g.at+' 顆橡實！',`<div class="filmTitle"><b>${title}</b><small>只能看一次</small></div>
   <video id="harvest" data-film="${g.id}" poster="${g.id}.webp" muted playsinline disablepictureinpicture disableremoteplayback preload="auto" aria-label="${description}"></video>
   <div id="filmHelp" role="status" hidden></div>
   ${medalNote(g.at)}
   <div class="row">${btn('close','跳過，'+follow.label,'subtle')}</div>`,'prizeRoom theater');
  const v=$('#harvest');
  if(!v)return;
  g.video=v;v.muted=true;
  v.addEventListener('ended',()=>finishGift(g));
  v.addEventListener('contextmenu',e=>e.preventDefault());
  v.addEventListener('playing',()=>{
   if(active!==g)return;
   g.phase='playing';$('#filmHelp').hidden=true
  });
  v.addEventListener('pause',()=>{if(!v.ended&&!v.error&&active===g)offerFilm(g)});
  v.addEventListener('error',()=>offerFilm(g,true));
  v.src=g.url||g.id+'.mp4';
  if(lowMotion())offerFilm(g);else playFilm(g.token)
 }
 function offerFilm(g,error=false){
  if(active!==g||g.video.ended||g.phase==='done')return;
  const el=$('#filmHelp');
  g.phase='waiting';
  const label=error?'重新載入':g.video.currentTime?'繼續看':'播放短片';
  el.innerHTML=(error?'影片載入失敗，':'')+btn('arcadePlay',I('play')+label,'secondary',g.token);
  el.hidden=false
 }
 function playFilm(token){
  const g=active;
  if(!g||g.kind!=='film'||g.token!==token||!['ready','waiting'].includes(g.phase)||g.video.ended)return;
  const v=g.video;
  g.phase='starting';$('#filmHelp').hidden=true;
  if(v.error){g.offset=Math.max(g.offset||0,v.currentTime||0);v.src=g.id+'.mp4';if(g.offset)v.currentTime=g.offset}
  v.play().catch(()=>{if(g===active&&g.phase==='starting')offerFilm(g,!!v.error)})
 }

 // All six games are finite tap games. The board exists only during this award.
 const cells=n=>Array.from({length:n},(_,i)=>i);
 const rotate=(d,art)=>`<g transform="rotate(${d} 50 50)">${art}</g>`;
 const flower=frame(cells(6).map(i=>rotate(60*i,oval(50,26,13,23,'#ff8295'))).join('')+round(50,50,17,'#ffd860')+round(46,45,6,'#fff9af'));
 const frog=frame(oval(50,73,46,15,'#207649')+oval(50,64,35,29,'#7ec83a')+oval(50,68,23,21,'#fff9be')+oval(50,44,43,26,'#85d946')+
  [26,74].map(x=>round(x,26,19,'#75c939')+round(x,26,14,'white')+round(x,26,9,'#213829')+round(x-3,23,3,'white')+oval(x,50,8,4,'#ff9994')+oval(x,84,12,8,'#7dce42')).join('')+path('M39 49Q50 62 61 49','none','stroke="#21562b" stroke-width="4"'));
 const pad=frame(oval(50,60,47,33,'#308363')+path('M53 56L74 79A46 34 0 1 1 93 64Z','#96d956')+path('M49 50L20 40M49 50L49 26M49 50L76 31M49 50L20 64','none','stroke="#63b64a" stroke-width="4"'));
 const bush=frame(oval(50,86,47,10,'#65a849')+round(24,69,22,'#25845d')+round(55,61,30,'#309a5e')+round(79,73,18,'#24774e')+oval(52,78,32,16,'#2d9652')+oval(49,49,15,8,'#67bf52')+oval(23,64,11,6,'#6eb851')+round(32,79,6,'#ff987e')+round(68,64,5,'#ffd361'));
 const snacks=[
  ['胡蘿蔔',frame(rotate(35,path('M46 32Q12 7 35 8Q43 8 48 24Q45 0 56 3T55 28Q72 3 80 15T58 37Z','#439543')+path('M29 41Q28 25 49 26T72 42Q63 95 50 96Q40 98 29 41','#ff912e')+path('M33 42H46M68 55H54M40 73H49','none','stroke="#d85325" stroke-width="5"')))],
  ['香蕉',frame(path('M65 14L78 8Q81 17 80 23C101 72 62 108 13 78L7 65C54 70 77 51 65 14','#ffd23a','stroke="#b47319" stroke-width="3"')+path('M76 36Q79 84 23 75','none','stroke="#fff1a0" stroke-width="6"')+path('M66 11L77 6M9 65L14 77','none','stroke="#634121" stroke-width="7"'))],
  ['蘋果',frame(path('M49 41Q52 21 44 9','none','stroke="#783e18" stroke-width="6"')+path('M51 27Q52 4 85 8Q77 33 51 27','#4fa342')+path('M50 37C9 10 -3 74 31 92Q39 96 51 89Q64 96 71 91C106 61 82 12 50 37','#ef5150')+oval(30,52,7,11,'#ffb29a'))],
  ['草莓',frame(path('M12 47Q10 16 51 23Q91 20 89 47Q82 83 50 96Q23 86 12 47','#f45167')+path('M50 22L27 10L33 24L10 31L38 34L45 48L56 34L81 39L69 25L80 11L55 21L55 5L47 5Z','#40954f')+[[28,46],[63,48],[42,60],[73,60],[52,78],[33,70]].map(([x,y])=>oval(x,y,2.5,4,'#ffe790')).join(''))],
  ['小魚',frame(path('M6 27L32 43Q66 8 97 50Q70 89 32 58L6 75Z','#59c4ee','stroke="#226ca0" stroke-width="4"')+path('M69 31Q49 50 69 70M36 41Q47 48 36 58','none','stroke="#ceffff" stroke-width="5"')+round(77,45,5,'#143c63'))]
 ];
 const randomInt=n=>Math.floor(Math.random()*n);
 function start(token){
  const g=active;
  if(!g||g.kind!=='game'||g.phase!=='ready'||g.token!==token||!modal.open)return;
  Object.assign(g,{phase:'live',step:0,found:new Set(),version:0,busy:false,hint:'',pick:null});
  switch(g.id){
   case 'flip':{
    const items=shuffle(cells(5)).slice(0,3);
    g.deck=shuffle(items.concat(items));g.max=3;
    break
   }
   case 'bubble':g.deck=shuffle([1,1,1,1,1,1,0,0,0]);g.max=6;break;
   case 'pond':{
    let col=1;
    g.route=[10,...[2,1,0].map(row=>{
     col=col===1?randomInt(2)*2:1;
     return 3*row+col
    })];g.max=3;break
   }
   case 'picnic':g.deck=shuffle(cells(snacks.length)).slice(0,3);g.tray=shuffle(g.deck);g.max=3;break;
   case 'hide':g.deck=shuffle(cells(6)).slice(0,3);g.max=3;break;
   case 'puzzle':{
    g.scene=shuffle(films)[0][0];
    const mix=shuffle(cells(4));
    // A single four-cycle keeps every piece out of its final position to begin.
    g.deck=[];mix.forEach((slot,i)=>g.deck[slot]=mix[(i+1)%4]);g.max=4;break
   }
  }
  draw(g)
 }
 function tile(g,i,art,cls,label,locked=false){
  return btn('arcadeTap',art,'playTile '+cls,[g.token,g.version,i].join('-'),`aria-label="${esc(label)}" ${locked||g.busy?'disabled':''}`)
 }
 const tasks={
  flip:'翻開兩張，找一樣的動物。',bubble:'點破有橡實的泡泡！',pond:'點有花的荷葉，幫青蛙過河。',
  picnic:'看小動物想吃什麼，點給牠。',hide:'小松鼠躲在哪一棵樹叢？',puzzle:'看小圖，點兩塊交換位置。'
 };
 function board(g){
  if(g.id==='flip')return '<div class="toyGrid flipGrid">'+g.deck.map((id,i)=>{
   const found=g.found.has(i),open=found||i===g.pick||i===g.miss;
   return tile(g,i,open?pic('listen:'+id):acorn,'flipTile'+(open?' up':'')+(found?' matched':''),'第 '+(i+1)+' 張，'+(open?nounWords[id]:'翻牌'),open)
  }).join('')+'</div>';
  if(g.id==='bubble')return '<div class="toyGrid waterGrid">'+g.deck.map((yes,i)=>{
   const found=g.found.has(i);
   return tile(g,i,found?I('check'):yes?acorn:flower,'orb'+(found?' popped':''),found?'已經找到':yes?'橡實':'花朵',found)
  }).join('')+'</div>';
  if(g.id==='pond')return '<div class="toyGrid pondGrid">'+cells(12).map(i=>{
   const here=i===g.route[g.step],target=i===g.route[g.step+1],live=Math.floor(i/3)===2-g.step;
   const art=pad+(here?frog:target?flower:'');
   return tile(g,i,art,'pad'+(target?' hopTo':here?' frogHere':''),here?'青蛙':target?'開花的荷葉':'荷葉',!live)
  }).join('')+'</div>';
  if(g.id==='picnic'){
   const food=g.deck[g.step],animal=[2,4,3,1,0][food];
   return `<div class="picnicScene"><div class="guest">${pic('listen:'+animal)}<span class="orderFood">${snacks[food][1]}</span></div>
    <div class="toyGrid tray">${g.tray.map((id,i)=>tile(g,i,g.found.has(id)?I('check'):snacks[id][1],g.found.has(id)?'served':'',snacks[id][0],g.found.has(id))).join('')}</div></div>`
  }
  if(g.id==='hide')return '<div class="toyGrid grove">'+cells(6).map(i=>{
   const found=g.deck[g.step]===i;
   return tile(g,i,(found?buddy:'')+bush,'shrub'+(found?' peeking':''),found?'小松鼠露出耳朵了':'樹叢')
  }).join('')+'</div>';
  const url=g.scene+'.webp';
  return `<div class="puzzleScene"><img src="${url}" alt="拼圖完成的樣子" class="modelPic">
   <div class="cutGrid">${g.deck.map((id,i)=>tile(g,i,`<span style="background-image:url(${url});background-position:${id%2*100}% ${Math.floor(id/2)*100}%"></span>`,'piece'+(g.pick===i?' picked':'')+(id===i?' matched':''),'第 '+(i+1)+' 塊'+(id===i?'，已放好':g.pick===i?'，已選取':''),i===id)).join('')}</div></div>`
 }
 function draw(g){
  if(active!==g||g.phase!=='live')return;
  g.version++;
  const msg=g.hint||tasks[g.id];
  const dots=cells(g.max).map(i=>`<i class="${i<g.step?'lit':''}">★</i>`).join('');
  const html=`<section class="playArea" data-game="${g.id}">
   <div class="toyProgress" aria-label="完成 ${g.step}，共 ${g.max}">${dots}</div>
   <h3 role="status">${msg}</h3>${board(g)}</section>
   <div class="row">${btn('close','結束這局，'+follow.label,'subtle')}</div>`;
  const inside=modal.open&&modal.classList.contains?.('arcade')&&modal.querySelector('.inside');
  if(!inside)return popup(games[g.id],html,'prizeRoom arcade');
  const keyboard=inside.querySelector('.playTile:focus-visible');
  inside.innerHTML=html;
  if(keyboard)inside.querySelector('.playTile:not(:disabled)')?.focus({preventScroll:true})
 }
 function delay(g,ms,then){
  g.busy=true;draw(g);
  timer=setTimeout(()=>{
   if(g!==active||!modal.open)return;
   g.busy=false;then()
  },ms)
 }
 function tap(value){
  const g=active;
  if(!g||g.kind!=='game'||g.phase!=='live'||g.busy||!modal.open)return;
  const [token,version,i]=value.split('-').map(Number);
  if(token!==g.token||version!==g.version||!Number.isInteger(i)||i<0)return;
  g.hint='';
  let good=false;
  switch(g.id){
   case 'flip':{
    if(i>=g.deck.length||g.found.has(i)||g.pick===i)return;
    if(g.pick===null){g.pick=i;g.hint='再翻一張！';break}
    if(g.deck[i]!==g.deck[g.pick]){
     g.miss=i;g.hint='記住牠們的位置，再試一次。';
     return delay(g,1150,()=>{g.pick=null;g.miss=null;g.hint='';draw(g)})
    }
    g.found.add(g.pick);g.found.add(i);g.pick=null;good=true;break
   }
   case 'bubble':
    if(i>=9||g.found.has(i))return;
    if(g.deck[i]){g.found.add(i);good=true}else g.hint='這是小花，找找橡實！';
    break;
   case 'pond':
    if(i>=12||Math.floor(i/3)!==2-g.step)return;
    if(i===g.route[g.step+1])good=true;
    else g.hint='找有粉紅花的荷葉！';
    break;
   case 'picnic':
    if(i>=3||g.found.has(g.tray[i]))return;
    if(g.tray[i]===g.deck[g.step]){g.found.add(g.tray[i]);good=true}
    else g.hint='看看小動物旁邊的圖案。';
    break;
   case 'hide':
    if(i>=6)return;
    if(i===g.deck[g.step])good=true;
    else g.hint='找找露出來的小耳朵！';
    break;
   case 'puzzle':{
    if(i>=4||i===g.deck[i])return;
    if(g.pick===null){g.pick=i;g.hint='再點一塊，換位置。';break}
    const p=g.pick;g.pick=null;
    [g.deck[p],g.deck[i]]=[g.deck[i],g.deck[p]];
    g.step=g.deck.filter((id,j)=>id===j).length;
    break
   }
  }
  if(good)g.step++;
  if(g.step===g.max){
   if(g.id==='picnic'||g.id==='hide')return finishGift(g);
   g.hint='完成了！';return delay(g,580,()=>finishGift(g))
  }
  draw(g)
 }
 return {applause,link,forecast,hub,turnPage,leave,celebrate,earn,warm,start,playFilm,tap,refresh}
})();


function nav(home=false){
return `<header>${home?`<div class="brand"><span class="logo"><svg viewBox="0 0 54 54" aria-hidden="true"><path d="M6 29V24C6 0 48 0 48 24V29" fill="none" stroke="#115347" stroke-width="5"/><rect x="1" y="23" width="11" height="22" rx="5" fill="#21816e" stroke="#125348" stroke-width="2"/><rect x="42" y="23" width="11" height="22" rx="5" fill="#21816e" stroke="#125348" stroke-width="2"/></svg>${acorn}</span>聽聽森林<small class="localMode deviceMode">${sync.device()}</small></div>`:btn('home',I('home')+'<span>回首頁</span>','glass topBtn')}<div class="navRight">${home||!db.run?btn('prizes',acorn+'<span class="nutTotal">'+db.log.length+'</span>','glass nuts','','title="橡實樂園"'):'<span class="glass nuts">'+acorn+'<span class="nutTotal">'+db.log.length+'</span></span>'}${btn('report',I('chart')+'<span>練習紀錄</span>','glass topBtn statBtn','','aria-label="練習紀錄"')}${btn('settings',I('gear'),'glass gear','','aria-label="設定"')}</div></header>`
}
function showPage(name,html){
screen=name;document.body.className=name;
app.innerHTML=html+(volatile?'<div class="warning">此瀏覽器可能無法保留進度，請先匯出紀錄。</div>':'');
window.scrollTo(0,0);
}
let resumeAfterSettings=false;
// Checkout opens on a correct match. The other activities follow acorn collection.
const workshop=(()=>{
 const plans=[
  ['小屋',[[1,0,1],[2,0,7],[1,1,3],[2,1,0],[1,2,6],[2,2,3]]],
  ['火箭',[[1.5,0,1],[1.5,1,3],[1.5,2,6],[.5,2,4],[2.5,2,4],[1.5,3,7,180]]],
  ['城堡',[[0,0,4],[3,0,1],[0,1,6],[3,1,6],[0,2,3],[1,2,0],[2,2,0],[3,2,3]]],
  ['小火車',[[0,1,0],[1,1,6],[2,1,3],[3,1,0],[3,0,7],[.5,2,5],[2.5,2,5]]]
 ];
 let state=null;
 function leave(){
  const g=state;
  if(!g)return null;
  state=null;clearTimeout(g.timer);
  return {next:g.next}
 }
 function open(q,next){
  if(q.topic==='find3'){
   const picked=(q.selected||[]).map(i=>q.opts?.[i]);
   const pieces=picked.length===3&&picked.every(t=>t&&q.answer.includes(t[0]))?picked:
    q.answer.map(name=>q.opts?.find(o=>o[0]===name)||[name,findWord(name)?.art||'🎁']);
   const g=state={shop:true,pieces,order:idsBelow(3),toys:errands[q.idx].group==='動物',
    phase:'scan',placed:new Set(),next,drag:null};
   popup('答對了！小松鼠的結帳台','<div class="bonusStage"></div>','workshopRoom checkoutRoom');
   return render(g)
  }
  const bake=q.topic==='bake4';
  const g=state={bake,next,phase:bake?'fill':'build',placed:new Set(),timer:0,drag:null};
  if(bake){
   const [i,a,j,b]=ovenOrders[q.idx];
   g.pieces=[...Array(a).fill(i),...Array(b).fill(j)];
   g.line=q.modelLine
  }else{
   const [title,slots]=shuffle(plans)[0];
   g.title=title;g.slots=slots;g.pieces=slots.map(s=>s[2])
  }
  g.order=shuffle(idsBelow(g.pieces.length));
  popup(bake?'小松鼠的烤箱':'磁力片拼拼樂','<div class="bonusStage"></div>','workshopRoom');
  render(g)
 }
 function picture(g,i){
  const k=g.pieces[i];return g.bake?pic(treats[k][1]):tileArt(k)
 }
 function zone(g){
  if(!g.bake){
   const h=1+Math.max(...g.slots.map(s=>s[1]));
   return `<div class="buildZone" style="--rows:${h}">${g.slots.map(([x,y,,angle],i)=>`<div class="targetTile ${g.placed.has(i)?'inPlace':''}" style="left:${x*25}%;top:${100*y/h}%;transform:rotate(${angle||0}deg)">${picture(g,i)}</div>`).join('')}</div>`
  }
  let art=g.phase==='fill'?2:g.phase==='cook'?3:g.phase==='done'?7:g.chew?6:5;
  return `<div class="foodZone ${g.phase}">${pic('kitchen:'+art)}
  ${g.phase==='fill'?'<div class="onPan">'+[...g.placed].map(i=>picture(g,i)).join('')+'</div>':''}
  ${g.phase==='cook'?'<div class="cookBar"></div>':''}</div>`
 }
 // Checkout uses the three actual selections, with no extra score or purchase.
 const ribbons=[['黃色','#ffce24','#aa5f0d'],['粉紅色','#ff839b','#a33858'],['藍色','#67cbff','#246db0']];
 function bow(i){
  const [,fill,edge]=ribbons[i];
  return `<svg class="shopBow" viewBox="0 0 120 80" aria-hidden="true" fill="${fill}" stroke="${edge}" stroke-width="3" stroke-linejoin="round">
  <path d="M48 28Q44 48 16 64l15 1 4 12Q53 63 60 40Q68 63 87 77l3-12 15-1Q81 50 75 28Z"/>
  <path d="M58 28Q11-22 7 21L5 39Q3 63 58 39Q118 63 115 39L113 21Q108-22 62 28Z"/>
  <path d="M29 28l25 6m37-6L66 34" fill="none" stroke-linecap="round"/>
  <path d="M17 22q3-17 21-4m46-1q17-11 18 3" fill="none" stroke="#fff" stroke-linecap="round" stroke-width="5" opacity=".72"/>
  <rect x="48" y="20" width="24" height="26" rx="8"/></svg>`
 }
 function shopPic(g,i){
  return `<span class="shopIcon" aria-hidden="true">${pic(g.pieces[i][1])}</span>`
 }
 function till(g){
  const pay=g.phase==='pay';
  return `<div class="forestTill shopDock">
   <div class="tillScreen" aria-hidden="true">${g.order.map(i=>`<span class="tillSlot ${i===g.last?'justScanned':''}">${g.placed.has(i)?shopPic(g,i):'<i></i>'}</span>`).join('')}</div>
   <div class="tillKeys"><span aria-hidden="true">${'<i></i>'.repeat(6)}</span>
   ${pay?btn('shopPay','結帳 ✓','tillPay',0,'aria-label="結帳"'):'<div class="tillCount" aria-hidden="true">'+g.placed.size+' / 3</div>'}</div>
   <div class="tillDrawer"></div>
  </div>`
 }
 function paperBag(g){
  const done=g.phase==='done';
  return `<div class="shopParcel shopDock ${done?'tied':''}">
   <div class="bagHandle"></div><div class="bagBack"></div>
   ${!done?`<div class="bagGoods">${g.order.map(i=>`<span class="bagSlot ${g.last===i?'justPacked':''}">${g.placed.has(i)?shopPic(g,i):''}</span>`).join('')}</div>`:''}
   <div class="bagFront"><img src="acorn.svg" alt=""></div>
   ${done?bow(g.ribbon):''}
  </div>${done?'<div class="shopStars" aria-hidden="true"><i>✦</i><i>✦</i><i>✦</i><i>✦</i></div>':''}`
 }
 const trolley=`<svg class="cartFrame" aria-hidden="true" viewBox="0 0 420 160" preserveAspectRatio="none" fill="none" stroke-linecap="round" stroke-linejoin="round">
   <g stroke="#2b7372" stroke-width="6"><path d="M26 12h34q10 0 13 14L92 116q2 10 18 10H364"/>
   <path d="M70 24H393l-17 75q-2 9-12 9H89Z" fill="#bce9df"/>
   <path d="M94 36h276M96 90h277M119 40l8 56m39-56 5 56m46-56 1 56m45-56-1 56m47-56-5 56m48-56-8 56" stroke="#7cc5ba" stroke-width="5"/>
   <path d="M73 24h320" stroke-width="12"/><path d="M21 12h35" stroke="#ad5927" stroke-width="19"/><path d="M21 12h35" stroke="#ffbe29" stroke-width="12"/>
   <circle cx="125" cy="141" r="12" fill="#fff9dc"/><circle cx="338" cy="141" r="12" fill="#fff9dc"/></g></svg>`;
 function shopTray(g){
  const cart=g.phase==='scan',receipt=g.phase==='done';
  return `<div class="shopTray ${cart?'shoppingCart':receipt?'shopReceipt':'shopShelf'}">
   ${cart?trolley:''}
   <div class="shopGoods">${g.order.map(i=>{
    const label=esc(g.pieces[i][0]+(g.toys?'玩偶':''));
    const item=shopPic(g,i);
    if(receipt||g.phase==='pay')return '<span class="shopChecked">'+item+I('check')+'</span>';
    if(g.placed.has(i))return '<span class="shopEmpty" aria-hidden="true">'+I('check')+'</span>';
    return btn('movePiece',item,'movePiece shopPick',i,'aria-label="'+(cart?'拿出':'裝袋，')+label+'"')
   }).join('')}</div></div>`
 }
 function drawShop(g,root){
  const p=g.phase,done=p==='done',scan=p==='scan',pack=p==='pack',counter=scan||p==='pay';
  const text={scan:g.toys?'把動物玩偶拿去結帳！':'把三樣東西拿去結帳！',pay:'點一下黃色的結帳鍵！',pack:'把東西放進袋子裡！',wrap:'選一條緞帶，包起來！',done:'都包好了，謝謝你！'};
  const step=counter?0:pack?1:done?3:2;
  const buttons=ribbons.map(([name],i)=>btn('shopWrap',bow(i),'shopRibbon',i,'aria-label="用'+name+'緞帶包起來"')).join('');
  root.innerHTML=`<div class="shopSteps">${['結帳','裝袋','包裝'].map((s,i)=>`<span class="${step===i?'now':step>i?'passed':''}" ${step===i?'aria-current="step"':''}><b>${step>i?'✓':i+1}</b>${s}</span>`).join('')}</div>
   <h3 role="status">${text[p]}${pack||scan?'<small>'+g.placed.size+' / 3</small>':''}</h3>
   <div class="bonusBoard checkoutScene ${p}">${counter?till(g):paperBag(g)}</div>
   ${p==='wrap'?'<div class="ribbonTray">'+buttons+'</div>':shopTray(g)}
   ${scan||pack?'<p class="hint">'+(scan?'從購物車拖到收銀機':'從櫃檯拖到袋子')+'，或點一下物品。</p>':''}
   <div class="row">${btn('close',done?'完成，看答案':'略過小遊戲',done?'primary':'subtle')}</div>`;
  for(const b of root.querySelectorAll('.shopPick'))bind(g,b)
 }
 function flyToShop(g,i,from){
  if(!from||window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)return;
  const root=modal.querySelector('.bonusStage'),dest=root.querySelector('.shopDock');
  if(!dest?.animate)return;
  const rect=dest.getBoundingClientRect(),area=root.getBoundingClientRect();
  const ghost=document.createElement('div'),size=Math.min(from.width,from.height);
  ghost.className='shopFlight';ghost.innerHTML=shopPic(g,i);
  ghost.style.cssText=`left:${from.left-area.left}px;top:${from.top-area.top}px;width:${size}px;height:${size}px`;
  root.append(ghost);
  const dx=rect.x+rect.width*.5-from.left-size/2,dy=rect.y+rect.height*.36-from.top-size/2;
  const anim=ghost.animate([{transform:'scale(1)'},{transform:`translate(${dx*.5}px,${dy*.6-16}px) rotate(-8deg) scale(1.04)`,offset:.46},
    {transform:`translate(${dx}px,${dy}px) scale(.38)`,opacity:0}],{duration:310,easing:'ease-out'});
  anim.onfinish=anim.oncancel=()=>ghost.remove()
 }
 function shopAction(g,i,button,from){
  const action=button?.dataset.a||'movePiece';
  if(g.drag||!g.order.includes(i))return;
  if(action==='shopPay'&&g.phase==='pay'){
   g.phase='pack';g.placed.clear();g.last=null
  }else if(action==='shopWrap'&&g.phase==='wrap'){
   g.phase='done';g.ribbon=i
  }else if(action==='movePiece'&&['scan','pack'].includes(g.phase)&&!g.placed.has(i)){
   from=from||button?.getBoundingClientRect?.();
   g.last=i;g.placed.add(i);
   if(g.placed.size===3)g.phase=g.phase==='scan'?'pay':'wrap'
  }else return;
  render(g);
  if(from)flyToShop(g,i,from)
 }

 function render(g){
  const root=modal.querySelector('.bonusStage');
  if(!root||g!==state)return;
  if(g.shop)return drawShop(g,root);
  const done=g.phase==='done',waiting=g.phase==='cook',count=g.pieces.length;
  const instructions={build:'來拼'+g.title+'吧！',fill:'把食物放進烤箱吧！',cook:'香噴噴，快烤好囉！',feed:'烤好了！餵小松鼠吃一口。',done:g.bake?'吃飽了，謝謝你！':g.title+'完成了！'};
  root.innerHTML=`<h3 role="status">${instructions[g.phase]}</h3>
   <div class="bonusBoard ${done?'allBuilt':''}">${zone(g)}</div>
   ${done?'':waiting?'<p class="hint">等一等，烤箱正在烤。</p>':`<div class="bonusTray">${g.order.map(i=>{
    if(g.placed.has(i))return '';
    const k=g.pieces[i],label=g.bake?treats[k][0]:shades[Math.floor(k/3)]+forms[k%3];
    return btn('movePiece',picture(g,i),'movePiece',i,'aria-label="'+label+'"')
   }).join('')}</div><p class="hint">拖過去或點一下就可以。　${g.placed.size} / ${count}</p>`}
   <div class="row">${btn('close',done?'完成，繼續':'略過小遊戲',done?'primary':'subtle')}</div>`;
  for(const b of root.querySelectorAll('.movePiece'))bind(g,b)
 }
 function bind(g,b){
  b.onpointerdown=e=>{
   if(g!==state||g.drag||e.button!==0||e.isPrimary===false)return;
   const rect=b.getBoundingClientRect();
   g.block=null;g.drag={id:e.pointerId,x:e.clientX,y:e.clientY,cx:rect.x+rect.width/2,cy:rect.y+rect.height/2};
   b.setPointerCapture(e.pointerId)
  };
  b.onpointermove=e=>{
   const d=g.drag;if(!d||d.id!==e.pointerId)return;
   const dx=e.clientX-d.x,dy=e.clientY-d.y;
   if(Math.hypot(dx,dy)>7)d.moving=true;
   if(d.moving){
    if(g.shop){
     const board=modal.querySelector('.bonusBoard'),bounds=board.getBoundingClientRect();
     board.classList.toggle('dropReady',e.clientX>=bounds.left-14&&e.clientX<=bounds.right+14&&e.clientY>=bounds.top-14&&e.clientY<=bounds.bottom+14)
    }
    b.classList.add('moving');b.style.transform=`translate(${dx}px,${dy}px) scale(1.12)`
   }
  };
  const release=e=>{
   const d=g.drag;if(!d||d.id!==e.pointerId)return;
   g.drag=null;
   if(g.shop)modal.querySelector('.bonusBoard')?.classList.remove('dropReady');
   const from=g.shop&&d.moving?b.getBoundingClientRect():null;
   b.style.transform='';b.classList.remove('moving');
   if(e.type!=='pointerup'||!d.moving)return;
   g.block=b;
   const target=modal.querySelector('.bonusBoard').getBoundingClientRect();
   const x=d.cx+e.clientX-d.x,y=d.cy+e.clientY-d.y;
   const inside=(x,y)=>x>=target.left-14&&x<=target.right+14&&y>=target.top-14&&y<=target.bottom+14;
   if(inside(x,y)||g.shop&&inside(e.clientX,e.clientY))take(+b.dataset.v,null,from)
  };
  b.onpointerup=b.onpointercancel=b.onlostpointercapture=release
 }
 function take(i,button,from){
  const g=state;
  if(!g||button&&button===g.block)return;
  if(g.shop)return shopAction(g,i,button,from);
  if(!['fill','build','feed'].includes(g.phase)||!g.order.includes(i)||g.placed.has(i))return;
  g.placed.add(i);
  if(g.placed.size===g.pieces.length){
   clearTimeout(g.timer);
   if(g.phase==='fill'){
    g.phase='cook';
    g.timer=setTimeout(()=>{
     if(state!==g)return;
     g.phase='feed';g.placed.clear();render(g)
    },1900)
   }else g.phase='done'
  }else if(g.phase==='feed'){
   clearTimeout(g.timer);g.chew=true;
   g.timer=setTimeout(()=>{if(state===g&&!g.drag){g.chew=false;render(g)}},520)
  }
  render(g)
 }
 return {open,take,leave}
})();
function canCheckout(q){
 return q.topic==='find3'&&['solo','repeat','help'].includes(q.outcome)
}
function bonusKind(r,q){
 if(canCheckout(q)&&!q.shopDone)return 'find3';
 if(q.topic==='bake4'&&q.outcome!=='learn')return 'bake4';
 if(q.topic==='tile4'&&r.i===r.qs.length-1)return 'tile4';
 return ''
}
function collectLabel(r,q){
 const kind=bonusKind(r,q);
 if(kind==='find3')return '去結帳';
 if(kind)return kind==='tile4'?'收下橡實，玩磁力片':'收下橡實，來烤一烤';
 if(q.m===3&&!q.order&&!r.config.recorded&&r.i+1===r.qs.length)return '收下橡實，看故事短片';
 return r.i+1===r.qs.length?'收下橡實，查看成果':q.m===3?'收下橡實，下一幕':'收下橡實，下一題'
}

function close(){
const restart=resumeAfterSettings&&modal.open&&modal.querySelector('#delaySeconds');
const refresh=modal.open&&(family.inStudio()||modal.querySelector('#rate'));
if(!family.confirmLeave())return;
const continuation=modal.open&&modal.className?.includes('prizeRoom')?rewards.leave():modal.open&&modal.className?.includes('workshopRoom')?workshop.leave():null;
sync.forgetScreen();
dialogMic.clear();stop();if(modal.open)modal.close();
if(continuation)return continuation.next();
if(refresh&&screen==='inner'&&qnow()?.answer){
if(restart)enterQuestion();else play()
}
}
function popup(title,html,extra=''){
dialogMic.clear();stop();modal.className=extra;modal.innerHTML=`<div class="modalHead"><h2>${title}</h2>${btn('close',I('x'),'round','','aria-label="關閉"')}</div><div class="inside">${html}</div>`;
if(!modal.open)modal.showModal();modal.scrollTop=0;
}
modal.addEventListener('cancel',e=>{e.preventDefault();close()});
modal.addEventListener('click',e=>{if(e.target===modal&&!modal.className.includes('checkoutRoom')&&!(e.clientX>=modal.getBoundingClientRect().left&&e.clientX<=modal.getBoundingClientRect().right&&e.clientY>=modal.getBoundingClientRect().top&&e.clientY<=modal.getBoundingClientRect().bottom))close()});
function home(){
childMic.clear();close();
const r=db.run,review=reviews().length;
showPage('home',`${nav(true)}<main class="lobby">
<section class="welcome"><h1>${r?'繼續探險吧！':'今天想玩什麼？'}</h1>
<p>${r?`${r.title}・第 ${r.i+1} 題，共 ${r.qs.length} 題`:'跟著小松鼠，<span>一起收集橡實！</span>'}</p>
<div class="quick">${r?btn('resume',I('play')+'繼續練習','gold')+btn('discard','結束這回合','textBtn'):btn('quick',I('play')+'今日挑戰 <small>5 題</small>','gold')}</div>${rewards.link()}</section>
${weeklyStrip()}
<div class="familyBar">${btn('journal',I('book')+'雅文課後練習紀錄','glass')}</div>
${libraryTiles()}
<nav class="extras">${btn('studio',I('mic')+'爸媽錄音','glass studioBtn')}${btn('review',I('bag')+'複習背包 <b class="reviewTotal">'+review+'</b>','glass')}${btn('custom',I('cards')+'自訂題庫','glass')}${sync.badge()}</nav>
<div class="localNotice"><span class="saveWhere">${sync.note()}</span><a href="../">${I('home')} 遊戲大廳</a></div>
</main>`)
}
const chooser=(k,values,sel)=>`<div class="opts">${values.map(x=>{let [v,t]=Array.isArray(x)?x:[x,x];let active=String(sel)===String(v);return btn('pick',esc(t),active?'active':'',k+'|'+v,'aria-pressed="'+active+'"')}).join('')}</div>`;
const field=(label,content)=>`<div class="field"><h3>${label}</h3>${content}</div>`;
const memPool=()=>words.filter(w=>!['杯子','碗','漱口杯','飯匙','電鍋','公車','捷運','牛奶','冰箱','微波爐'].includes(w.name));
const selectField=(key,label,choices,value)=>`<div class="field"><label for="ui-${key}">${label}</label><select id="ui-${key}" data-field="${key}">${choices.map(([id,t])=>`<option value="${esc(id)}" ${String(id)===String(value)?'selected':''}>${esc(t)}</option>`).join('')}</select></div>`;
function soundGroupUI(i){
return `<div class="soundDemo">${sidesOf(i).map(j=>{
const w=pairs[i][j];return btn('testWord',pic(pairs[i][j+1])+'<b>'+esc(w)+'</b><small>'+esc(readings[w])+'</small><small>'+esc(meanings[w]||w)+'</small>','soundTile',w)
}).join('')}</div><p class="hint">點圖可以單獨試聽這個詞。</p>`
}

// Story ids 0–59, and therefore the original family recording keys, stay fixed.
const bookOf=scene=>scene>=newSceneStart?newBookStart+Math.floor((scene-newSceneStart)/4):
 scene<baseSceneCount?Math.floor(scene/4):Math.floor((scene-baseSceneCount)/2);
function bookScenes(book,n=4){
 const b=books[book];
 if(n===6)return b.full.slice();
 const short=[3,4,7].includes(book)?[1,2,3]:[0,b.middle,3];
 return (n===3?short:[0,1,2,3]).map(x=>b.first+x)
}
const orderWords=n=>n===6?['先','再','接著','然後','後來','最後']:n===3?['先','再','最後']:['先','再','接著','最後'];
function storyArt(scene,extra=''){
 let group='f'+scene,position='';
 if(scene>=4){
  const fresh=scene>=newSceneStart,added=scene>=baseSceneCount;
  const index=fresh?scene-newSceneStart:added?scene-baseSceneCount:scene-4;
  const page=fresh?5+Math.min(2,Math.floor(index/12)):(added?3:0)+Math.floor(index/12);
  const row=page===7?Math.floor((index-24)/4):Math.floor(index%12/4);
  group='newArt paper'+page;
  const x=index%4*100/3, y=row*100/(page===7?3:page===4?1:2);
  position='style="background-position:'+x+'% '+y+'%"'
 }
 return `<span class="story ${group} ${extra}" ${position} role="img" aria-label="${esc(tales[scene][0])}"></span>`
}
const classicOrder=[1,4,3,2,6,7,5,8,9,0];
const freshOrder=newBooks.map((_,i)=>newBookStart+i);
function bookHasOrder(c){return c.bookMode==='sort'||c.bookMode==='recall'}
function bookLength(c){
 return c.length===6?6:bookHasOrder(c)&&c.length!==4?3:4
}
function shelfList(c){
 if(c.bookMode==='listen')return freshOrder;
 return bookLength(c)===6?classicOrder:[...freshOrder,...classicOrder]
}
function bookPlayed(i,c){
 const seen=db.log.filter(l=>l.m===3&&l.book===i);
 if(c.bookMode==='listen')return seen.some(l=>l.listenSize===(c.listenSize||30)&&l.ask===2);
 const n=bookLength(c);
 if(bookHasOrder(c))return seen.some(l=>l.orderSize===n&&(c.bookMode!=='recall'||l.detail?.includes('收圖說故事')));
 return bookScenes(i,n).every(scene=>seen.some(l=>l.scene===scene&&!l.orderSize&&!l.listenSize&&!!l.freeStory===(c.bookMode==='open')))
}
function bookShelf(){
 const listen=cfg.bookMode==='listen',sort=bookHasOrder(cfg),free=cfg.bookMode==='open';
 const n=listen?cfg.listenSize||30:bookLength(cfg),list=shelfList(cfg);
 const makeTab=(v,label,icon)=>btn('bookMode',I(icon)+label,cfg.bookMode===v?'on':'',v,'aria-pressed="'+(cfg.bookMode===v)+'"');
 const cards=list.map((i,k)=>{
  const b=books[i],earned=bookPlayed(i,cfg);
  if(listen)return btn('openBook',I(earned?'check':'ear')+'故事 '+(k+1)+(earned?'<small>完成</small>':''),'soundBook'+(earned?' heard':''),i);
  return btn('openBook',`<span class="cover">${storyArt(b.first+b.cover)}${earned?'<span class="bookBadge">'+I('check')+'玩過了</span>':''}</span><b>${b.title}</b>`,'bookCover',i)
 }).join('');
 const levels=(listen?[30,50]:sort?[3,4,6]:[4,6]).map(count=>btn(listen?'bookSize':'bookLength',count+(listen?' 字':' 張'),count===n?'on':'',count,'aria-pressed="'+(n===count)+'"')).join('');
 const guide=listen?'先聽故事，再聽 3 個問題。請孩子直接說，家長確認都答對後，就能看 5 秒故事短片。':
  cfg.bookMode==='recall'?'照順序點圖，排好就會自動收圖。試著說出完整的故事，想不起來可以再看圖片。':
  sort?'選一個故事，從最先發生的事開始點圖。':free?'先看圖，自由說故事。可以按提示想一想。說完整個故事，就能看短片。':'跟著提問，一張一張說。也可以聽示範句，說完整個故事就能看短片。';
 popup(sprite(3)+'看圖說故事',`<div class="storyParts" role="group" aria-label="選擇練習">
 ${btn('bookMode','① 看圖說故事',listen?'':'on','read','aria-pressed="'+!listen+'"')}
 ${btn('bookMode','② 聽故事問答',listen?'on':'','listen','aria-pressed="'+listen+'"')}</div>
 ${listen?'':`<div class="bookTabs">${makeTab('read','閉鎖式','book')}${makeTab('open','開放式','mic')}${makeTab('sort','圖卡排排看','cards')}${makeTab('recall','收圖說故事','ear')}</div>`}
 <div class="bookTools"><div class="orderLevel" role="group" aria-label="${listen?'故事字數':'圖卡數量'}">${levels}</div>
 ${btn('randomBook',I('redo')+'幫我挑','luckyBook')}</div>
 <p class="bookGuide"><b>${list.length} ${listen?'篇':'組'}故事</b>　${guide}</p>
 <div class="bookGrid${listen?' audioBooks':''}">${cards}</div>`,'purple bookShelf')
}
function openBook(i){
 const b=books[i];if(!b)return;
 const bookMode=cfg.bookMode||'read';
 if(bookMode==='listen'&&!b.audio)return;
 const config={m:3,book:i,bookMode,length:Math.min(bookLength(cfg),b.full.length),level:'0'};
 if(bookMode==='listen')config.listenSize=cfg.listenSize||30;
 newRun(config)
}
function pickBook(){
 const last=db.log.slice().reverse().find(x=>x.m===3&&Number.isInteger(x.book))?.book;
 const pool=shelfList(cfg).filter(i=>i!==last);
 const fresh=pool.filter(i=>!bookPlayed(i,cfg));
 openBook(shuffle(fresh.length?fresh:pool)[0])
}
function bookQuestions(c){
 const book=books[c.book]?c.book:0,b=books[book],scenes=bookScenes(book,bookLength(c));
 if(c.bookMode==='listen')return b.audio[c.listenSize][1].map((_,ask)=>({m:3,scene:b.first,listenSize:c.listenSize,ask,skill:'listen'}));
 if(bookHasOrder(c))return [{m:3,scene:b.first,order:scenes,...(c.bookMode==='recall'?{recall:true}:{})}];
 return scenes.map(scene=>({m:3,scene,freeStory:c.bookMode==='open'}))
}

function scrambled(list,previous){
 const options=shuffle(list);
 const same=other=>other&&options.every((id,n)=>id===other[n]);
 if(same(list))options.push(options.shift());
 if(same(previous)){
  options.push(options.shift());
  if(same(list))options.push(options.shift())
 }
 return options
}
// Keep all story details off the child's screen until the parent opens a dialog.
function audioEdition(q){return books[bookOf(q.scene)].audio[q.listenSize]}
function listenTitle(q){return '聽故事問答 · '+q.listenSize+' 字'}
function storyListening(q){
 const first=!q.ask&&!q.told;
 const hint=q.manual?'語音未能播完。請再試一次，或請家長讀給孩子聽。':
  first?'聽完故事，再回答三個問題。':!q.plays?'聽聽看，問題是什麼？':q.tries?'再想想看，也可以重聽。':'說說看，請大人幫忙確認。';
 return `<section class="storyListening">
 <div class="earMedal">${I('ear')}</div>
 <h1>${first?'準備聽故事囉！':'第 '+(q.ask+1)+' 題'}</h1>
 <p role="status" id="earStatus">${hint}</p>
 <button type="button" data-a="stopBook" class="subtle" id="stopBook" hidden>停止播放</button>
 <div class="row">${btn('listenBook',I('sound')+(first?'聽故事':'重聽故事'),first?'listen':'secondary','text')}
 ${first?'':btn('listenBook',I('sound')+(q.plays?'重聽問題':'聽問題'),'listen','ask')}</div>
 ${q.plays?childMic.panel(q):''}
 <div class="row">${q.plays?btn('bookCheck',I('check')+'家長確認答案','primary'):''}
 ${btn('bookParent',I('book')+'家長讀題','subtle')}</div>
 </section>`
}
function hearBook(q,part,chain=false){
 if(!q?.listenSize||q.outcome||q!==qnow()||modal.open)return;
 const text=part==='text',first=!q.ask&&!q.told;
 if(!text&&first)return;
 const [story,questions]=audioEdition(q),line=text?story:questions[q.ask][1];
 const cancel=$('#stopBook');
 queueVoice(()=>{
  const status=$('#earStatus');
  if(!status||q!==qnow()||screen!=='inner'||modal.open)return;
  say([line],false,ok=>{
   if(q!==qnow()||screen!=='inner'||modal.open||document.hidden)return;
   if(!ok){q.manual=true;save();return play()}
   heardBook(q,text,'系統',chain)
  })
  if(cancel&&speaking){
   cancel.hidden=false;
   status.textContent=text?'仔細聽故事…':'仔細聽問題…'
  }
 },text?'聽故事':'聽問題');
 if(cancel)cancel.hidden=false;
 babble.warmReadings([line])
}
function heardBook(q,text,reader,chain=false){
 if(!q?.listenSize||q.outcome)return;
 q.manual=false;
 if(text){
  if(q.ask||q.told)q.retold=(q.retold||0)+1;
  q.told=true
 }else q.plays++;
 family.remember(q,reader);play();
 if(text&&chain)hearBook(q,'ask')
}
function readBook(q){
 if(!q?.listenSize||q.outcome)return;
 const [story,questions]=audioEdition(q),first=!q.ask&&!q.told;
 popup('家長讀題',`<p class="hint">請讓孩子只聽聲音。念完再按下方按鈕。</p>
 <p class="readAloud">${story}</p>
 ${first?'':'<p class="readAloud">'+questions[q.ask][1]+'</p>'}
 <div class="row">${btn('bookRead',first?'故事念完了':'問題念完了','primary',first?'text':'ask')}</div>`)
}
function bookCheck(q){
 if(!q?.listenSize||!q.plays||q.outcome)return;
 const [,prompt,key]=audioEdition(q)[1][q.ask];
 popup('家長確認 · 第 '+(q.ask+1)+' 題',`<section class="bookJudge">
 <h3>${prompt}</h3><p>參考答案　<b>${key}</b></p>
 <p class="hint">意思相同就算答對，發音可以另外練習。</p>
 <div id="voiceReview">${childMic.judge(q)}</div>
 <div class="row">${btn('bookResult','答對了','primary','yes')}${btn('bookResult','提示後答對','secondary','help')}${btn('bookResult','再試一次','subtle','retry')}</div>
 </section>`)
}
function bookResult(q,v){
 if(!q?.listenSize||!q.plays||q.outcome||!modal.open||!modal.querySelector('.bookJudge'))return;
 close();
 if(v==='retry'){
  q.tries++;save();play();
  if(db.settings.autoPlay)hearBook(q,'ask');
  return
 }
 if(v!=='yes'&&v!=='help')return;
 if(v==='help')q.hints++;
 q.outcome=q.hints||q.tries?'help':q.retold||q.plays>1?'repeat':'solo';
 q.expression=q.clear='未觀察';
 record(true)
}
function freePage(q){
 const {i,qs}=db.run;
 const prompts=['看看這張圖，你想怎麼開始？','接著發生了什麼事？','你覺得牠在想什麼？','如果是你，你會怎麼做？','你猜後來怎麼了？'];
 const hint=i===qs.length-1?'你想給故事什麼樣的結尾？':prompts[i];
 return `<div class="storyLayout freePage">${storyArt(q.scene)}<section>
 <h1>${i===0?'故事開始囉！':i===qs.length-1?'故事的最後…':'接著呢？'}</h1>
 <p>照自己的想法說，怎麼說都可以。</p>
 ${childMic.panel(q)}
 <div class="row">${btn('storyDone',I('check')+'我說完了','primary')}
 ${btn('freeHint',I('sound')+'聽提示','subtle',hint)}</div>
 ${q.hints?'<p class="model">'+hint+'</p>':''}</section></div>`
}
function bookFilm(r){
 const {book,bookMode}=r.config;
 if(r.config.m!==3||r.config.recorded||!['read','open','listen'].includes(bookMode)||!books[book])return '';
 if(bookMode==='listen'&&(r.qs.length!==3||!r.qs.every(q=>['solo','help','repeat'].includes(q.outcome))))return '';
 return `<section class="bookFilm"><h2>${bookMode==='listen'?'三題都答對了！':'故事說完囉！'}${books[book].title}</h2>
 <video id="bookMovie" src="story-film/${String(book).padStart(2,'0')}.mp4" muted playsinline controls preload="auto" aria-label="${books[book].title}，五秒故事短片"></video>
 <div class="row">${btn('bookMoviePlay',I('play')+'播放短片','secondary')}<small>5 秒 · 無聲故事</small></div></section>`
}
function playBookFilm(auto=false){
 const video=$('#bookMovie'),button=$('[data-a="bookMoviePlay"]');
 if(!video||!button)return;
 const label=s=>button.innerHTML=I('play')+s;
 video.onended=()=>{button.hidden=false;label('再看一次')};
 video.onplaying=()=>{button.hidden=true};
 video.onpause=()=>{button.hidden=false;label(video.ended?'再看一次':'繼續看')};
 video.onerror=()=>{button.hidden=false;label('重新載入短片')};
 if(auto&&window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)return;
 video.muted=true;
 if(video.error)video.load();
 if(video.ended)video.currentTime=0;
 video.play()?.catch(()=>{button.hidden=false;label(video.error?'重新載入短片':'播放短片')})
}

function prepareStory(q){
 if(q.listenSize){
  const [tag,prompt,key]=audioEdition(q)[1][q.ask];
  q.answer=[key];q.cues=[prompt];
  q.recordLabel=books[bookOf(q.scene)].title+' · 第 '+(q.ask+1)+' 題（'+tag+'）';
  return
 }
 const t=tales[q.scene];
 if(q.order){
  q.answer=[books[bookOf(q.scene)].title];q.cues=[t[4]];q.pile=scrambled(q.order);
  q.wrong=null;q.clue=false;q.solved=false
 }else{q.answer=[t[0]];q.cues=t.slice(1,3)}
}
function recordedStories(items){
 const out=[];
 for(const i of [...new Set(items.map(it=>bookOf(it.scene)))]){
  const inBook=items.filter(x=>bookOf(x.scene)===i);
  for(const scene of bookScenes(i,6)){
   const parts=inBook.filter(it=>it.scene===scene&&it.part!==4).map(x=>x.part);
   if(parts.length)out.push({m:3,scene,parts})
  }
  if(inBook.some(it=>it.part===4)){
   const extended=inBook.some(it=>it.scene>=baseSceneCount&&it.scene<newSceneStart);
   out.push({m:3,scene:books[i].first,order:bookScenes(i,extended?6:4)})
  }
 }
 return out
}
function storyChooser(it){
 return `<div class="bookSelect"><label for="clipBook">選擇故事</label><select id="clipBook">${books.map((b,i)=>`<option value="${i}" ${bookOf(it.scene)===i?'selected':''}>${b.title}</option>`).join('')}</select></div>`
}
function stepQuestion(q){
 if(q.solved)return '排對了！換你說故事';
 return q.selected.length===0?'哪一張最先發生？':q.selected.length===q.order.length-1?'最後發生什麼事？':'接著發生什麼事？'
}
function timeline(q,readOnly=false){
 const labels=orderWords(q.order.length);
 return `<div class="orderRail size${q.order.length} ${q.solved?'filled':''}" aria-label="我的故事順序">${q.order.map((scene,j)=>{
   const chosen=q.selected[j],next=j===q.selected.length;
   const label=labels[j];
   const contents=`<span class="stepWord">${q.order.length===6&&chosen!==undefined?'<span class="stepNo">'+(j+1)+'</span>':''}${label}</span>${chosen===undefined?'<span class="emptyPic">'+(j+1)+'</span>':storyArt(chosen)}`;
   if(readOnly||chosen===undefined)return `<div class="orderSlot ${next?'current':''}">${contents}</div>`;
   return btn(q.solved?'orderLine':'orderBack',contents+(q.solved?I('sound'):''),'orderSlot hasPic',j,'aria-label="'+(q.solved?'聽這一句':'從這張重排')+'，'+label+'，'+esc(tales[chosen][0])+'"')
 }).join('')}</div>`
}
function orderText(q){
 return q.order.map((scene,i)=>`<li><b>${orderWords(q.order.length)[i]}</b>${esc(tales[scene][3])}</li>`).join('')
}
function orderPlay(q){
 const pause='<button id="storyPause" type="button" class="subtle" data-a="pauseStory" hidden>先不播放</button>';
 if(q.solved)return `<section class="orderGame success">${rewards.applause()}<h1>${stepQuestion(q)}</h1>
 <p>先自己說說看，也可以點一張圖聽一句。</p>${timeline(q)}
 <div class="row">${btn('orderTell',I('sound')+'聽完整故事','secondary') }${btn('orderRedo',I('redo')+'再排一次','subtle')}</div>
 ${q.model?'<ol class="bookLines">'+orderText(q)+'</ol>':''}
 ${rewards.forecast()}
 ${childMic.panel(q)}<div class="row">${btn('plusStart','收起圖片再說一次','primary')}${btn('storyDone',I('check')+'我說完了','primary')}${db.run.config.recorded?'':btn('nextOrder',acorn+'收下橡實，換個故事','secondary')}</div></section>`;
 const advice=q.clue?'看看有星星的圖。':q.wrong!=null?'想一想，在這之前還發生了什麼事？':q.selected.length?'排對了！繼續點下一張。':'照故事順序點圖，把圖卡送到下面。';
 return `<section class="orderGame">
 <div class="orderTop"><h1 id="questionTitle">${stepQuestion(q)}</h1>${pause}${btn('orderListen',I('sound')+'聽題目','secondary')}</div>
 <div class="orderPile size${q.order.length}" aria-label="待排列的圖卡">${q.pile.map(scene=>{
  const taken=q.selected.indexOf(scene),wrong=q.wrong===scene,hint=q.clue&&scene===q.order[q.selected.length];
  const badge=taken>=0?'<b>'+I('check')+(taken+1)+'</b>':hint?'<b>★</b>':wrong?'<b>'+I('redo')+'</b>':'';
  return btn('orderPick',storyArt(scene)+badge,'orderCard'+(taken>=0?' taken':wrong?' rethink':hint?' marked':''),scene,'aria-label="'+esc(tales[scene][0])+'" '+(taken>=0?'disabled':''))
 }).join('')}</div>
 <p role="status" class="orderAdvice ${q.wrong!=null?'again':''}">${advice}</p>
 ${timeline(q)}
 <div class="row orderActions">${btn('orderUndo',I('redo')+'退一張','subtle','',q.selected.length?'':'disabled') }${btn('orderHint','給我提示','secondary') }${btn('orderRedo','重新排','subtle')}</div>
 </section>`
}
function showOrder(q){
 save();
 const host=$('.orderGame');if(!host)return play();
 host.outerHTML=orderPlay(q)
}
function arrange(q,a,v){
 if(!q?.order||q.outcome||leadIn||modal.open)return;
 const i=+v;
 if(a==='orderListen')return queueVoice(()=>{q.plays++;save();family.storyVoice(q,4)});
 if(a==='orderTell'||a==='orderLine'){
  if(!q.solved)return;
  if(!q.model){q.model=true;showOrder(q)}
  return queueVoice(()=>narrate(q,a==='orderLine'?i:null))
 }
 stop();
 if(a==='orderRedo'){
  q.pile=scrambled(q.order,q.pile);q.solved=false;q.selected=[];q.model=false
 }else if(q.solved)return;
 else if(a==='orderHint'){q.wrong=null;q.clue=true;q.hints++;return showOrder(q)}
 else if(a==='orderUndo')q.selected.pop();
 else if(a==='orderBack'&&Number.isInteger(i)&&i>=0&&i<q.selected.length)q.selected.splice(i);
 else if(a==='orderPick'){
  if(!q.pile.includes(i)||q.selected.includes(i))return;
  if(i!==q.order[q.selected.length]){
   q.wrong=i;q.tries++;q.clue=false;return showOrder(q)
  }
  q.selected.push(i);q.solved=q.selected.length===q.order.length
 }else return;
 q.clue=false;q.wrong=null;
 if(q.solved&&q.recall)return startExtra(q);
 showOrder(q);
 if(q.solved)praise()
}
function narrate(q,one=null){
 stop();
 const lines=one===null?q.order:[q.order[one]];
 let index=0;
 function next(){
  if(q!==qnow()||modal.open||screen!=='inner'||document.hidden)return;
  const scene=lines[index++];
  if(!tales[scene])return;
  q.heardBy??=[];
  const part={...q,scene};
  const position=q.order.indexOf(scene)+1;
  for(const selector of ['.orderRail.filled > *','.bookLines > li']){
   $(selector+'.readingNow')?.classList.remove('readingNow');
   $(selector+':nth-child('+position+')')?.classList.add('readingNow')
  }
  family.speak(part,[tales[scene][3]],false,ok=>{
   if(!ok)return toast('可以照著圖卡下方的句子，念給孩子聽。');
   if(index<lines.length){
    const current=token;
    waitForVoice(()=>{if(current===token)next()},'聽下一張')
   }
  },3)
 }
 next()
}
function storyReward(q){
 return q.order?'故事排好囉！':db.run.i+1===db.run.qs.length?'故事說完囉！':'說得好，換下一幕囉！';
}
function anotherOrder(q){
 if(!q?.solved||db.run?.config.recorded)return;
 const length=q.order.length;
 finish();record(true,()=>{
  cfg={m:3,bookMode:'sort',length};
  pickBook()
 })
}
function bookAgain(r){
 if(r.config.m!==3)return '';
 const i=bookOf(r.qs.at(-1).scene);
 if(r.config.bookMode==='listen')return btn('bookChoose','換個故事','primary');
 const alternate=r.qs.at(-1).order?'read':'sort';
 return btn('bookChoose','換個故事','secondary')+btn('bookSwitch',alternate==='read'?'一張張說故事':'挑戰排排看','primary',i+'|'+alternate)
}

const closedTitle='看圖選答案（閉鎖式）';
function categoryChoice(cat){
 const options=['全部',...categories,...(db.user.length?['我的題目']:[])];
 return selectField('cat','想聽哪一類？',options.map(v=>[v,v==='全部'?'全部混合':v]),cat)
}
function answerChoice(key,mode,train){
 const values=train?[['closed',closedTitle],['open','開放式']]:[['0',closedTitle],['2','開放式'],['auto','自動調整']];
 const text=train?(mode==='open'?'先聽完所有詞，圖卡才會出現。':'先看圖卡，再聽題目。'):
  mode==='2'?'先聽線索，再直接說出答案。需要幫忙時可以看圖。':mode==='auto'?'從每組 1 題開始，全對就多練 1 題，需要幫忙就減 1 題。':'先看圖卡，再聽線索，選出答案。';
 return field('回答方式','<div class="responseMode">'+chooser(key,values,mode)+'</div><p class="hint modeTip">'+text+'</p>')
}
const openTrain=q=>q?.topic==='find3'?q.trainMode!=='closed':(q?.m===2||fourTask(q))&&q.trainMode==='open';
const waitingForWords=q=>openTrain(q)&&!q.cardsReady;
const trainCategory=c=>categories.includes(c)||c==='我的題目'?c:'全部';
const trainLabel=c=>trainCategory(c)==='全部'?'混合練習':c;
const trainPool=cat=>bank().filter(w=>cat==='全部'||w.cat===cat);
// The three eight-word categories need a ninth picture for four targets.
const extraPictures={穿戴:{name:'圍巾',art:'🧣'},玩具:{name:'溜溜球',art:'🪀'},大自然:{name:'雪花',art:'❄️'}};
function trainOrder(pool,r,mixed){
 // Prefer unpracticed words. In mixed rounds take one from each
 // category and give less-practiced categories the first turn.
 const used=new Map(),groups=new Map(),byCat=new Map();
 for(const name of r.qs.slice(0,r.i).flatMap(q=>q.answer||[])){
  const c=findWord(name)?.cat;
  used.set(name,(used.get(name)||0)+1);
  byCat.set(c,(byCat.get(c)||0)+1)
 }
 const list=shuffle(pool).sort((a,b)=>(used.get(a.name)||0)-(used.get(b.name)||0));
 if(!mixed)return list;
 for(const word of list)if(!groups.has(word.cat))groups.set(word.cat,word);
 return shuffle([...groups.values()]).sort((a,b)=>(byCat.get(a.cat)||0)-(byCat.get(b.cat)||0))
}
function prepareTrain(q,r){
 const fromReview=r.retry;
 q.trainMode=(q.trainMode??(fromReview?'closed':r.config.trainMode))==='open'?'open':'closed';
 q.trainCat=trainCategory(q.trainCat??(fromReview?'全部':r.config.cat));
 let pool=trainPool(q.trainCat);
 if(!pool.length){q.trainCat='全部';pool=words}
 const mixed=q.trainCat==='全部';
 const ordered=trainOrder(pool,r,mixed);
 const targets=q.seq?q.seq.map(name=>findWord(name)||{name,art:'🎁'}):ordered.slice(0,Math.max(1,Math.min(q.lv,4)));
 q.answer=targets.map(w=>w.name);q.n=q.answer.length;q.lv=q.n;q.cues=q.answer;
 const total=countCards(q.n);
 let picks=pool,spare=[];
 if(mixed){
  // Keep the choices varied, even when only one word is read.
  const used=new Set(targets.map(w=>w.cat)),names=new Set(targets.map(w=>w.name));
  spare=ordered.filter(w=>!names.has(w.name)&&!used.has(w.cat)).slice(0,total-targets.length)
 }else if(extraPictures[q.trainCat]&&pool.length<total){
  picks=[...pool,extraPictures[q.trainCat]]
 }else if(q.trainCat==='我的題目'){
  spare=pool;picks=words
 }
 q.opts=cardsFor(targets,picks,spare);
 if(openTrain(q))q.cardsReady=false
}
function trainConfig(config){
 const {cat,level,count,trainMode='closed'}=config;
 const max=cat==='我的題目'?Math.min(4,db.user.length):4;
 const n=level==='auto'?1:Math.min(+level,max);
 const levels=[2,3,4].filter(n=>n<=max).map(n=>[n,n+' 個名詞']);
 levels.push([1,'暖身 · 1 個'],['auto','自動調整']);
 const notice=cat==='我的題目'?'<p class="hint">只念自訂的詞。圖卡不足時會從其他類別補圖。</p>':'';
 const rule=level==='auto'?'從 1 個詞、3 張圖開始。每多記 1 個詞，就多 2 張圖。':ruleText(n);
 return categoryChoice(cat)+notice+answerChoice('trainMode',trainMode,true)+
  orderOption(config)+field('一次記幾個名詞？',chooser('level',levels,level))+
  field('每回合題數',chooser('count',[3,5,10].map(n=>[n,n+' 題']),count))+
  '<div class="lessonRule">'+rule+'<small>'+(config.sequence==='ordered'?'從第一個名詞開始，照聽到的順序點圖。':'先點哪張都可以，找齊就答對！')+'</small></div>'
}
function startRecordingPractice(config){
 if(config.m!==2||config.recorded?.some(winterDeck))return newRun(config);
 cfg=config;
 popup(sprite(2)+modes[2],`<div class="recordTrain">
 ${btn('startRecordedTrain',closedTitle+'<small>先看圖卡，再聽錄音。</small>','secondary','closed')}
 ${btn('startRecordedTrain','開放式<small>聽完所有錄音，再看圖找答案。</small>','secondary','open')}
 </div><p class="hint">先點哪張都可以，找齊就答對！</p>`,themes[2])
}
function hearOpenTrain(q,slow){
 // Both speech synthesis and parent recordings finish via the last clip's end event.
 // Keep the pictures out of the page until that callback, including on a replay.
 q.cardsReady=false;q.manual=false;q.miss=false;
 save();play();
 family.speak(q,q.cues,slow,ok=>{
  if(q!==qnow()||screen!=='inner'||modal.open||document.hidden||q.outcome)return;
  if(ok){q.cardsReady=true;q.plays++;q.slow||=slow}
  else q.manual=true;
  save();play()
 },null);
 const label=$('#listenLabel');if(speaking&&label)label.textContent='仔細聽…'
}

function setup(m,keep=false,plan=null,series=null,more=false){
const game=keep?(cfg.game??m):m;
if(m===7)m=4;
if(m===3){
 if(!keep)cfg={m:3,bookMode:'read',length:4,level:'0'};
 return bookShelf()
}
if(!keep)cfg={m,game,...styleSettings(game,more),planId:plan?.start,range:'focus',...(m===2?{trainMode:'closed'}:m===6?{listenTopic:initialListenTopic(plan)}:{}),count:3,sets:1,n:m===1?5:2,cat:'全部',level:m===5?'open':m===2?'2':'0',pair:-1,topic:(m===4&&plan?.words?.find(k=>Object.hasOwn(topics,k)))||(game===7?'feeling':'shop'),focus:m===5?(plan?.stems?.[0]??0):-1,focusWord:'',focusItem:-1};
if(!keep&&series){
 Object.assign(cfg,series.detail,{series:series.id,focus:-1});
 if(m===4&&cfg.topic==='unit')cfg.n=4
}
const {count,cat,level,pair,sets,topic}=cfg;
const course=planFor(cfg);
let h=cfg.series?seriesBar(cfg):courseHeader(cfg),rule='';
if(m===4&&!cfg.series)h+=field('想練哪一類？',chooser('topic',Object.entries(topics).filter(([k])=>course?course.words.includes(k):isMood(k)===(game===7)),topic));
if(m===5&&!keep&&!cfg.series){
 const patterns=patternList(cfg);
 cfg.pattern=course?patterns.length===1?patterns[0]:'mix':patternName(causes[0]);
 if(!course)cfg.focus=-1
}
if(m===0||m===4){
 const activityGame=gameOf(cfg);
 h+=activityPicker(activityGame,morePractice(cfg));
 if(morePractice(cfg))return popup(sprite(game)+'<span>'+gameHeading(game)+'</span>',h+spokenSetup(cfg),themes[game])
}
if(m===0||m===4){
if(m===0){
h+=categoryChoice(cat);
const options=bank().filter(t=>cat==='全部'||t.cat===cat);
cfg.n=Math.min(cfg.n,options.length);
h+=selectField('focusWord','指定一個練習詞（選填）',[['','隨機選詞'],...options.map(t=>[t.name,t.name])],cfg.focusWord);
h+=answerChoice('level',level,false);
}else{
if(!isNewWord(topic))h+=wordMode(cfg);
if(isNewWord(topic))h+=wordSetup(cfg);
else if(topic==='unit')h+=unitSetup(cfg);
else{
const pool=deckFor(cfg,topic,topic==='feeling'?moods:placePool(cfg.placeGroup));
if(topic!=='feeling')h+=selectField('placeGroup','練習範圍',Object.entries(placeGroups).flatMap(([id,[title]])=>{const n=deckFor(cfg,topic,placePool(id)).length;return n?[[id,title+'（'+n+'）']]:[]}),cfg.placeGroup||'all');
h+=`<p class="hint">${cfg.skillMode==='talk'?(topic==='shop'?'看圖說出場所名稱。':topic==='feeling'?'看看表情，說出他的心情。':'說出圖中的物品和相關的場所。'):topic==='shop'?'聽名稱，找出那個地方。':topic==='feeling'?'聽心情，找表情。答完看看情境圖，說說發生什麼事。':'先看圖說出名稱，再選出最相關的地方。'}</p>`;
h+=btn('atlas',I('book')+(topic==='feeling'?'先看情緒圖卡':'先認識場所與物品'),'secondary');
h+=selectField('focus',topic==='feeling'?'指定一種心情（選填）':'指定店家或場所（選填）',[[-1,'隨機出題'],...pool.map((t,i)=>[t.id??shops.indexOf(t),t.name])],cfg.focus);
if(topic==='sort'&&cfg.focus>=0){
const items=shops[cfg.focus].items;
h+=selectField('focusItem','想練習哪個詞？',[[-1,'隨機選詞'],...items.map((t,i)=>[i,t.name])],cfg.focusItem)
}
}
}
const paired=m===4&&topic!=='context'&&cfg.skillMode==='mix';
const max=m===0&&cat==='我的題目'?Math.min(4,db.user.length):4;
if(level!=='auto')h+=field(paired?'每組練幾對？':'每組練習幾題？',chooser('n',Array.from({length:max},(_,i)=>[i+1,(i+1)+(paired?' 對':' 題')]),cfg.n));
h+=field('練習幾組？',chooser('sets',[1,2,3].map(n=>[n,n+' 組']),sets));
rule=level==='2'?`開放式練習共 ${cfg.n*sets} 題，需要提示時才顯示 3 張圖卡。`:level==='auto'?'每題 1 個答案，從 3 張圖卡中選 1 張。':ruleText(1)+`<small>每題選 1 張，共 ${cfg.n*sets} 題。</small>`
if(m===4){
 if(paired)rule=`每對先從 3 張圖中選 1 張，再看圖說一說。共 ${cfg.n*sets*2} 題。`;
 else if(topic==='context'||cfg.skillMode==='talk')rule=`看圖說一說，由家長確認。共 ${cfg.n*sets} 題，說法可以不同。`
}
}
if(m===1){
 if(!keep){cfg.soundPick='manual';cfg.chosen=[]}
 return soundSetupForm(cfg)
}
if(m===2){
if(cat==='我的題目'&&level!=='auto')cfg.level=String(Math.min(+level,Math.max(1,db.user.length)));
h+=trainConfig(cfg)
}
if(m===5){
const patterns=patternList(cfg);
const ids=sentenceIds(cfg);if(count>ids.length)cfg.count=ids.length;
if(!cfg.series&&patterns.length>1)h+=field('想練哪個句型？',chooser('pattern',[...patterns,['mix','混合練習']],cfg.pattern));
const model=stems[ids.includes(cfg.focus)?cfg.focus:ids[0]];
h+=`<div class="modelSentence">${pic(model.art)}<span>${sentence(model,model.name+'。')}</span></div>`;
h+=`<div class="row">${btn('hearModel',I('sound')+'聽例句','secondary',model.example)}${btn('sentenceGuide',I('cards')+'句型圖卡','secondary')}${patterns.length>1?voiceComparison():''}</div>${speechStatus}`;
h+=field('回答方式',chooser('level',[['open','表達 · 口說接句'],['cards','理解 · 看圖三選一'],['both','兩種都練']],level));
h+=selectField('focus','從哪一句開始？',[[-1,'隨機出題'],...ids.map(i=>[i,sentenceCue(stems[i])])],cfg.focus);
h+=field(level==='both'?'練習幾對？':'練習題數',chooser('count',[...new Set([1,3,6,12,ids.length].filter(n=>n<=ids.length))].sort((a,b)=>a-b).map(n=>[n,n+(level==='both'?' 對':' 題')]),cfg.count));
rule=level==='both'?`先選圖，再口說接句。共 ${cfg.count} 對、${cfg.count*2} 題，理解和表達分開記錄。`:level==='open'?'聽完前半句，說出結果。再說一次完整的句子。':ruleText(1)+'<small>聽完前半句，選一張結果圖，再說一次完整的句子。</small>'
if(level==='open'||level==='both')rule+='<small>口說接句時，可以錄下自己的聲音，再回放聽一聽。</small>'
}
if(m===6)h+=sceneSetup(cfg);
if(rule)h+=`<div class="lessonRule">${rule}</div>`;
h+=`<div class="cta">${btn('go',I('play')+'開始遊戲','primary')}</div>`;
popup(`${sprite(game)}<span>${gameHeading(game)}</span>`,h,themes[game])
}
function changeField(k,v){
stop();
if(k==='previewWeek')return weekMenu(v);
if(cfg?.m===1&&['soundPick','n','sets'].includes(k)){
 const top=$('#soundGrid')?.scrollTop||0,y=modal.scrollTop;
 cfg.previewOpen=!!modal.querySelector('.soundAudition')?.open;
 cfg[k]=k==='soundPick'?(v==='random'?'random':'manual'):limited(v);
 soundSetupForm(cfg);modal.scrollTop=y;
 if($('#soundGrid'))$('#soundGrid').scrollTop=top;
 return
}
if(k==='seriesWeek')return openSeries(cfg.series,v,morePractice(cfg));
if(k==='playPlace'){k='soundPlace';v=v==='dual'?'split':'mixed'}
if(k==='speakerCut'){
 const n=Number(v);
 if(Number.isInteger(n)&&n>=0&&n<=18){db.settings.speakerCut=n;save()}
 cfg.trimOpen=true;return winterSetup()
}
if(k==='group'&&winterDeck(cfg))cfg.focus=-1;
if(k==='cat')cfg.focusWord='';
if(k==='topic'){cfg.placeGroup='all';if(v==='context')cfg.skillMode='cards'}
if(k==='placeGroup'||k==='topic'||k==='range'||k==='listenTopic'||k==='pattern')cfg.focus=-1;
if(k==='topic'&&v==='unit'){cfg.n=4;cfg.range='focus'}
if(k==='placeGroup'||k==='focus'||k==='topic')cfg.focusItem=-1;
cfg[k]=['count','sets','n','pair','focus','focusItem'].includes(k)?Number(v):v;
const y=k==='activity'?0:modal.scrollTop;
if(winterDeck(cfg))winterSetup();else setup(cfg.m,true);
modal.scrollTop=y
}
document.addEventListener('change',e=>{if(e.target.dataset?.field)changeField(e.target.dataset.field,e.target.value)});
let pending;
function guessPool(config){
const pool=shuffle(bank().filter(w=>config.cat==='全部'||w.cat===config.cat));
const history=progress().filter(p=>skillOf(p.r)===(String(config.level)==='2'?'speak':'listen'));
function weight(w){
const a=history.find(p=>p.r.k==='0:'+w.name);
return !a?1:a.r.date===day()?5:a.retry?0:a.days.length>=3?4:2;
}
return pool.sort((a,b)=>weight(a)-weight(b))
}
function guessRound(config,n,sets,first){
const pool=guessPool(config);
if(!pool.length)return [];
n=Math.min(n,pool.length);
return batch(pool,n,sets,(selected,g)=>{

return selected.map(t=>({m:0,word:t.name,n:1,span:n,deck:guessCards([t]),group:g,variant:0}))
},pool.find(w=>w.name===first)||pool[0])
}
function newRun(config,rs){
if(db.run){pending=[config,rs];popup('開始新回合？',`<p>目前的回合還沒完成。已完成的題目會保留在練習紀錄中。</p><div class="row">${btn('resume','繼續原來的','secondary')}${btn('replace','開始新回合','primary')}</div>`);return}
let {m,cat,count,level,n=2,sets=1}=config;
let qs=[];
if(config.recorded){
db.settings.reader=config.reader;
qs=m===1&&config.soundMode?soundRound(config):config.recorded.map(x=>({...x}));
}else if(rs){
qs=rs.map(({r})=>({m:modeFor(r),word:r.name,pair:r.pair,side:r.side,seq:r.seq,directExtra:gameOf(r)===5?undefined:r.directExtra,ordered:r.ordered,trainMode:r.trainMode,trainCat:r.trainCat,level:r.lv,variant:0,idx:r.idx,week:r.week,topic:r.topic,item:r.item,soundPlace:r.soundPlace,planId:lessonOrigin(r)||undefined,oral:r.oral??(r.m>=4&&skillOf(r)==='speak'?true:undefined)}));
}else if(m===0){
if(config.quick){
qs=guessRound(config,2,2);
const t=guessPool(config).find(w=>!qs.some(q=>q.word===w.name));
qs.push(...guessRound(config,1,1,t?.name));
}else qs=guessRound(config,level==='auto'?1:n,level==='auto'?1:sets,config.focusWord);
}else if(m===1){
qs=soundRound(config);
}else if(m===2)qs=Array.from({length:count},()=>({m,ordered:config.sequence==='ordered'}));
else if(m===3)qs=bookQuestions(config);
else qs=weeklyRound(config);
qs=qs.filter(q=>playableQuestion(q)&&(q.m!==0||findWord(q.word)));
if(!qs.length)return toast('請先加入題目');
db.run={config,qs,i:0,id:Date.now(),level:level==='auto'?m===2?1:0:level==='open'?2:level==='cards'||level==='both'?0:Number(level),wins:0,title:config.recorded?family.studioTitle(config.reader):rs?'複習背包':config.quick?'今日挑戰':qs[0].listenSize?listenTitle(qs[0]):m===3?books[bookOf(qs[0].scene)].title+(qs[0].recall?'・收圖說故事':qs[0].order?'・排排看':''):modes[gameOf(qs[0])],retry:!!rs,groupsDone:0,edition:3};
close();prepare();
}
function prepare(){
const r=db.run,q=r.qs[r.i],m=q.m;
q.lv=q.m===5?(q.oral?2:0):q.level??r.level;q.tries=0;q.slow=false;q.plays=0;q.hints=0;q.selected=[];
if(m===0){
const w=questionWord(q);q.answer=[w.name];q.art=w.art;q.n=1;
q.cues=w.clues.slice(0,4);
q.opts=q.deck?.length===3?q.deck:guessCards([w]);
}else if(m===1){
const p=pairs[q.pair];q.answer=[p[q.side]];q.art=p[q.side+1];q.cues=q.answer;
q.n=1;q.opts=soundCards(q.pair,q.deck);
}else if(m===2){
prepareTrain(q,r);
}else if(m===3)prepareStory(q);
else prepareWeekly(q);
if((q.directExtra||r.config.directExtra)&&[0,4,7].includes(gameOf(q))){
 q.directExtra=true;q.skill='speak';return startExtra(q)
}
save();enterQuestion();
}
function upgradeRound(){
const run=db.run;
if(!run||run.edition===3)return;
run.edition=3;
if(run.config?.cat==='日用品')run.config.cat='日常用品';
for(const q of run.qs.slice(run.i)){
if(q.m!==2&&q.m!==3){
 if(q.m===0)q.span=q.span||q.n||1;
 q.n=1;if(q.m!==1&&q.deck?.length!==3)delete q.deck;
}
if(q.outcome||!q.answer||q.m===2&&q.opts?.length===countCards(q.answer.length))continue;
if(q.m>=4)prepareWeekly(q);
if(q.m===0){
const w=questionWord(q);
if(!q.plays)q.cues=w.clues.slice(0,4);
q.n=1;q.opts=guessCards([w])
}else if(q.m===1){
q.n=1;q.opts=soundCards(q.pair,q.opts||q.deck)
}else if(q.m===2){
q.n=q.answer.length;q.opts=cardsFor(q.answer.map(findWord),memPool())
}
q.selected=[];
}
}
function asksOral(q){return !q.picture&&((q.m===0&&q.lv===2)||(q.m===5&&q.oral))}
function practiceMore(r,q){
if(q.directExtra||r.config.level!=='auto')return;
if(q.m===2){
r.wins=q.outcome==='solo'?r.wins+1:0;
if(r.wins>=2){r.level=Math.min(4,r.level+1);r.wins=0}
if(q.outcome!=='solo')r.level=Math.max(1,r.level-1)
}else if(q.m===0&&r.i+1===r.qs.length&&++r.groupsDone<(r.config.sets||1)){
const all=r.qs.slice(-(q.span||1)).every(x=>x.outcome==='solo');
const n=Math.min(4,Math.max(1,(q.span||1)+(all?1:-1)));
r.qs.push(...guessRound(r.config,n,1))
}
}
function questionWord(q){return q.frozen||findWord(q.word)}
function qnow(){return db.run?.qs[db.run.i]}
// Fixed-level listening practice and built-in audio playback.
const babble=(()=>{
 let ctx,node,local=null,version=0;
 const cache=new Map();
 function wake(){
  const Audio=window.AudioContext||window.webkitAudioContext;
  if(!Audio)throw Error('請改用支援網頁音訊的瀏覽器。');
  if(!ctx||ctx.state==='closed'){ctx=new Audio();cache.clear()}
  if(ctx.state!=='running')ctx.resume().catch(()=>{});
  return ctx
 }
 function unlock(){
  try{
   const c=wake(),silent=c.createBufferSource();
   silent.buffer=c.createBuffer(1,1,c.sampleRate);silent.connect(c.destination);silent.start()
  }catch{}
 }
 const distanceGain=10**(-6/20);
 function deviceGain(){
  const dbCut=Number(db.settings.speakerCut);
  return 10**(-(Number.isInteger(dbCut)&&dbCut>=0&&dbCut<=18?dbCut:0)/20)
 }
 const find3Url=name=>'find3/'+name+'.mp3?v=solo6-1';
 function speakBuffer(samples,loop,complete){
  const b=ctx.createBuffer(1,samples.length,ctx.sampleRate);
  b.getChannelData(0).set(samples);
  const src=node=ctx.createBufferSource();
  src.buffer=b;src.loop=loop;src.connect(ctx.destination);
  src.onended=()=>{if(node!==src)return;node=null;src.disconnect();complete()};
  src.start()
 }
 // Keep a media element unlocked on iOS. The first tap plays only a short
 // silent WAV. Reusing the element lets delayed playback work without a mic.
 let player,playing=null,primedPlayer=false;
 function primePlayer(){
  if(!window.Audio||primedPlayer||playing)return;
  try{
   const a=player??=new Audio(),header=new Uint8Array(844),view=new DataView(header.buffer);
   const tag=(i,s)=>{for(const ch of s)header[i++]=ch.charCodeAt(0)};
   tag(0,'RIFF');view.setUint32(4,836,true);tag(8,'WAVEfmt ');view.setUint32(16,16,true);
   view.setUint16(20,1,true);view.setUint16(22,1,true);view.setUint32(24,8000,true);
   view.setUint32(28,16000,true);view.setUint16(32,2,true);view.setUint16(34,16,true);
   tag(36,'data');view.setUint32(40,800,true);
   const url=URL.createObjectURL(new Blob([header],{type:'audio/wav'}));
   a.src=url;a.loop=false;a.setAttribute('playsinline','');
   Promise.resolve(a.play()).then(()=>{primedPlayer=true},()=>{}).finally(()=>URL.revokeObjectURL(url))
  }catch{}
 }
 function stopPlayer(){
  const a=player;
  if(!a||!playing)return;
  const old=playing;playing=null;
  a.onended=a.onerror=a.onplaying=null;
  a.pause();old.cancel()
 }
 // Resolve only after playback starts. A rejected play(), an unavailable
 // resource or a stalled start must release the channel for another path.
 function fileAudio(name,loop,speed,gain,complete,failed){
  return new Promise((resolve,reject)=>{
   stopPlayer();
   const a=player??=new Audio();
   const mark=playing={cancel:()=>{clearTimeout(timer);reject(Error('stopped'))}};
   let began=false;
   const problem=()=>{
    if(playing!==mark)return;
    stopPlayer();
    if(began)failed()
   };
   const timer=setTimeout(problem,loop?1500:3800);
   a.onplaying=()=>{
    if(playing!==mark||began)return;
    clearTimeout(timer);began=true;primedPlayer=true;resolve()
   };
   a.onerror=problem;
   a.onended=()=>{
    if(playing!==mark)return;
    if(!began||loop)return problem();
    stopPlayer();complete()
   };
   try{
    a.src=find3Url(name);a.loop=loop;a.preservesPitch=true;
    a.defaultPlaybackRate=speed;a.playbackRate=speed;
    a.volume=Math.min(1,gain);
    if(Math.abs(a.volume-gain)>.02)throw Error('裝置無法調整音量');
    Promise.resolve(a.play()).catch(problem)
   }catch{problem()}
  })
 }
 function limit(p,ms){
  let timer;
  return Promise.race([p,new Promise((_,reject)=>{timer=setTimeout(()=>reject(Error('timeout')),ms)})])
   .finally(()=>clearTimeout(timer))
 }
 async function running(){
  const c=wake();
  if(c.state!=='running')await c.resume();
  if(c.state!=='running')throw Error('audio suspended');
  return c
 }
 // Each exercise plays a single file, including on retry. Never overlay
 // speechSynthesis or an additional interview onto the pre-mixed audio.
 async function playFind3(name,loop,speed,gain,active,done,failed){
  let retried=false;
  const retry=async()=>{
   if(!active()||retried)return;
   retried=true;halt();
   try{
    const [c,samples]=await limit(Promise.all([running(),load('find3/'+name)]),6000);
    if(!active())return;
    if(c.state!=='running')throw Error('audio suspended');
    const signal=pace(samples,c.sampleRate,1/speed);
    speakBuffer(gain===1?signal:signal.map(x=>x*gain),loop,done)
   }catch{if(active())failed()}
  };
  if(!window.Audio)return retry();
  try{await fileAudio(name,loop,speed,gain,done,retry)}catch{return retry()}
 }
 function room(reference=false){
  const ticket=token,active=()=>ticket===token&&modal.open&&!document.hidden;
  const done=()=>{if(active())notice('試聽完畢。')};
  const error=()=>{if(active())notice('訪談未載入，請檢查連線再試一次。')};
  const gain=cfg.soundPlace==='mixed'?1:deviceGain();
  notice(reference?'播放 5 秒單人訪談…':'正在循環播放單人訪談，關閉視窗就會停止。');
  return playFind3(reference?'reference':'room',!reference,1,gain,active,done,error)
 }
 function three(q,slow=false,purpose='question'){
  const ticket=token,mode=q.soundPlace||'mixed',mixed=mode==='mixed';
  const preview=purpose==='preview'||purpose==='dry',sample=purpose==='sample';
  let settled=false;
  const active=()=>!settled&&ticket===token&&!document.hidden&&
   (preview?modal.open:q===qnow()&&screen==='inner'&&!modal.open&&!!q.outcome===sample);
  // mN already contains the -6 dB voice. For two speakers use the
  // physical distance OR the simulated gain, never both.
  const gain=mixed?1:purpose==='dry'?distanceGain:deviceGain()*(mode==='near'?distanceGain:1);
  const speed=Math.min(1.25,Math.max(.8,db.settings.rate/.82))*(slow ? .76 : 1);
  const reader=mixed?'內建合音':'內建指令';
  const finish=ok=>{
   clearTimeout(timer);
   if(!active())return;
   settled=true;halt();speaking=false;document.body.classList.remove('talking');
   if(preview||sample)return notice(ok?(preview?'試聽完畢。':''):'播放失敗，請檢查連線再試一次。');
   if(!ok){
    q.interviewError=true;q.manual=true;save();return play()
   }
   q.cardsReady=true;q.plays++;q.slow||=slow;q.currentReader=reader;
   q.threeVoice='fixed';q.noInterview=false;q.audioVersion=2;
   family.remember(q,reader);play()
  };
  if(!active())return;
  speaking=true;document.body.classList.add('talking');
  if(preview)notice(mixed?'正在播放內建合音…':'正在播放內建指令…');
  const timer=setTimeout(()=>finish(false),23000);
  return playFind3((mixed?'m':'d')+q.idx,false,speed,gain,active,()=>finish(true),()=>finish(false))
 }

 function halt(){
  stopPlayer();
  if(node){node.onended=null;try{node.stop()}catch{}node.disconnect();node=null}
 }
 function notice(s){
  const el=modal.open&&$('#audioStatus');if(el)el.textContent=s;
  else if(s)toast(s)
 }
 function mono(buffer){
  const data=buffer.getChannelData(0);
  if(buffer.numberOfChannels===1)return data;
  const other=buffer.getChannelData(1);
  return data.map((v,i)=>(v+other[i])*.5)
 }
 async function decode(bytes){
  const c=wake();
  const decoded=await new Promise((resolve,reject)=>c.decodeAudioData(bytes.slice(0),resolve,reject));
  if(!decoded.duration||decoded.duration>61)throw Error('請選擇 5～60 秒的人聲片段。');
  return mono(decoded)
 }
 function load(name){
  if(!cache.has(name)){
   const p=fetch(name.startsWith('find3/')?find3Url(name.slice(6)):name+'.mp3'+(name==='crowd'?'?v=interview-1':name==='topics'?'?v=20261230f':name==='bravo'?'?v=20261230j':''),{credentials:'omit'}).then(res=>{
    if(!res.ok)throw Error('音檔還沒載入，請檢查連線再試一次。');
    return res.arrayBuffer()
   }).then(decode).catch(e=>{cache.delete(name);throw e});
   cache.set(name,p)
  }
  return cache.get(name)
 }
 // Overlap adjacent waveform windows at similar phases to preserve pitch and tones.
 function pace(sample,rate,ratio){
  if(Math.abs(ratio-1)<.03)return sample;
  const hop=Math.round(rate*.018),radius=Math.round(rate*.007);
  const n=Math.round(sample.length*ratio),out=new Float32Array(n);
  if(n<hop*3||sample.length<hop*3)return sample;
  out.set(sample.subarray(0,2*hop));
  for(let at=hop;at+hop<n;at+=hop){
   const expected=Math.round(at/ratio);
   let start=Math.min(expected,sample.length-2*hop),best=-Infinity;
   for(let i=Math.max(0,expected-radius);i<=Math.min(sample.length-2*hop,expected+radius);i+=2){
    let corr=0,a=0,b=0;
    for(let k=0;k<hop;k+=6){
     const x=sample[i+k],y=out[at+k];corr+=x*y;a+=x*x;b+=y*y
    }
    const score=corr/Math.sqrt(a*b+1e-12)-.03*Math.abs(i-expected)/radius;
    if(score>best){start=i;best=score}
   }
   for(let i=0;i<hop;i++)out[at+i]+=(sample[start+i]-out[at+i])*i/hop;
   out.set(sample.subarray(start+hop,Math.min(start+2*hop,start+n-at)),at+hop)
  }
  const fade=Math.min(hop,Math.round(rate*.012));
  for(let i=0;i<fade;i++)out[n-1-i]*=i/fade;
  return out
 }
 async function assemble(parts,rate,slow,contrast){
  const tracks=new Map();
  const groups=[...new Set(parts.map(p=>p.sample[0]))];
  await Promise.all(groups.map(async i=>tracks.set(i,await load('mandarin-'+i))));
  const single=parts.length===1,clips=[];
  let size=0;
  for(const p of parts){
   const [bank,offset,count]=p.sample,scale=rate/24000;
   const raw=tracks.get(bank).subarray(Math.round(offset*scale),Math.round((offset+count)*scale));
   if(raw.length<rate*.12)throw Error('備用錄音沒有完整載入。');
   const speed=Math.min(1.25,Math.max(.80,db.settings.rate/.82));
   let factor=(slow?1.14:1)/speed;
   if(single){
    if(contrast&&db.settings.longTone)factor*=1.35
   }else{
    const desired=p.soft ? .225:p.key.endsWith('3') ? .49:.36;
    factor*=Math.max(.52,Math.min(1.06,desired*rate/raw.length));
   }
   const clip=pace(raw,rate,Math.max(.48,Math.min(1.75,factor)));
   clips.push({clip,at:size,volume:p.soft ? .78:1});
   size+=clip.length+Math.round(rate*(p.pause/1000+(slow ? .13:.015)))
  }
  const out=new Float32Array(size);
  for(const {clip,at,volume} of clips){
   for(let i=0;i<clip.length;i++)out[i+at]=clip[i]*volume
  }
  return out
 }
 function warmReadings(lines,force=false){
  // Preload public audio during the quiet interval. Never use words or family clip IDs in the URL.
  if(!ctx||!window.ForestReadings)return;
  const voice=preferredVoice();
  if(!force&&voice&&db.settings.voice!==bankVoice&&!waitingForEngine(voice))return;
  const groups=new Set();
  for(const line of lines){
   if(shortPrompts.has(line))continue;
   for(const part of window.ForestReadings.plan(line)||[])groups.add(part.sample[0])
  }
  for(const group of groups)load('mandarin-'+group).catch(()=>{})
 }
 function readWords(parts,slow,contrast,done,onPlay){
  return playShort({parts,slow,contrast,onPlay},false,done)
 }
 async function playShort(input,slow,done){
  const ticket=token;
  let finished=false;
  const finish=ok=>{
   if(finished||ticket!==token)return;
   finished=true;clearTimeout(timer);halt();done(ok)
  };
  const timer=setTimeout(()=>finish(false),input.parts?20000:9000);
  try{
   const c=wake();
   if(c.state!=='running')await c.resume();
   if(ticket!==token||finished)return;
   const samples=await (typeof input==='string'?load(input):input.parts?
    assemble(input.parts,c.sampleRate,input.slow,input.contrast):input().then(decode));
   if(ticket!==token||finished)return;
   if(c.state!=='running')return finish(false);
   const buffer=c.createBuffer(1,samples.length,c.sampleRate);
   buffer.getChannelData(0).set(samples);
   const source=node=c.createBufferSource();source.buffer=buffer;
   if(slow)source.playbackRate.value=.88;
   source.connect(c.destination);source.onended=()=>finish(true);
   clearTimeout(timer);source.start();input.onPlay?.();document.body.classList.add('talking');
   const label=$('#listenLabel');if(input.parts&&label)label.textContent='仔細聽…'
  }catch{finish(false)}
 }
 function rms(x){
  let e=0;for(let i=0;i<x.length;i++)e+=x[i]*x[i];
  return Math.sqrt(e/x.length)||0
 }
 function peak(x){
  let p=0;for(const v of x)p=Math.max(p,Math.abs(v));return p
 }
 function trim(x,rate){
  const threshold=peak(x)*.014,margin=Math.round(.072*rate);
  let a=0,b=x.length;
  while(a<b&&Math.abs(x[a])<=threshold)a++;
  while(b>a&&Math.abs(x[b-1])<=threshold)b--;
  if(b-a<rate*.2)throw Error('題音太短，請重新錄音。');
  return x.subarray(Math.max(0,a-margin),Math.min(x.length,b+margin))
 }
 function joinSpeech(a,b,gap=0){
  const y=new Float32Array(a.length+gap+b.length);
  y.set(a);y.set(b,a.length+gap);
  return y
 }
 function builtIn(bank,t,rate){
  // Animal audio has whole clauses. New topics use two-second word slots,
  // five nouns followed by five verbs. Join the words before mixing.
  const extract=i=>trim(bank.subarray(i*2*rate,(i+1)*2*rate),rate);
  const {slot}=topicOf(t.a);
  const clause=i=>slot==null?extract(i):joinSpeech(extract(slot+nounOf(i)),extract(slot+5+verbOf(i)));
  return joinSpeech(clause(t.a),clause(t.b),Math.round(.32*rate))
 }
 function mix(target,bg,rate,seed,ratio=1,requested=.065){
  const pad=bg?Math.round(rate*.35):0;
  const total=target.length+2*pad,voice=rms(target);
  if(!voice)throw Error('沒有可播放的題音。');
  let level=0,ambient=null;
  if(bg){
   const all=rms(bg);
   if(all<.00001)throw Error('背景沒有聲音，請更換音檔。');
   // Select a section with speech throughout. Discard silent intros and long pauses.
   for(let k=0;k<12;k++){
    const offset=Math.floor(((seed+.381966*k)%1)*Math.max(0,bg.length-total));
    ambient=bg.subarray(offset,offset+total);
    if(ambient.length<total){
     ambient=new Float32Array(total);
     for(let i=0;i<total;i++)ambient[i]=bg[i%bg.length]
    }
    const overlap=ambient.subarray(pad,pad+target.length);
    level=rms(overlap);
    if(level<all*.25){level=0;continue}
    const step=Math.round(rate*.5);
    let gap=false;
    for(let i=0;i+step<=overlap.length;i+=step)if(rms(overlap.subarray(i,i+step))<level*.04){gap=true;break}
    if(!gap)break;
    level=0
   }
   if(!level)throw Error('背景有太多空白，請改用說話較連續的片段。')
  }
  // Measure RMS over exactly the same interval (including the inter-clause pause).
  // Fade only the ambient lead/tail. One common peak limit preserves the chosen ratio.
  const out=new Float32Array(total);
  if(bg)for(let i=0;i<total;i++)out[i]=ambient[i]/level*Math.min(1,i/pad,(total-1-i)/pad);
  for(let i=0;i<target.length;i++)out[i+pad]+=target[i]*ratio/voice;
  const gain=Math.min(requested,.86/(peak(out)||1));
  for(let i=0;i<total;i++)out[i]*=gain;
  return out
 }
 async function start(q,clean=false,test=false){
  stop();const ticket=token;
  const active=()=>ticket===token&&(test?modal.open:q===qnow()&&screen==='inner'&&!modal.open)&&!document.hidden;
  const label=$('#listenLabel');
  if(test)notice('準備試聽…');
  else if(!clean&&label)label.textContent='準備聲音…';
  speaking=true;
  let timer;
  const fail=message=>{
   if(!active())return;
   stop();
   notice(message);
  };
  try{
   const c=wake(),rate=c.sampleRate;
   timer=setTimeout(()=>fail('請點一下播放按鈕，再試一次。'),14000);
   const background=clean?null:local;
   if(c.state!=='running')await c.resume();
   if(!active())return;
   const plan=test?null:family.plan(q);
   const [signal,room]=await Promise.all([
    plan?family.readClip(plan.keys[0]).then(data=>decode(data.bytes)).then(v=>trim(v,rate)):
      load(topicOf(scenes[q.idx].a).slot==null?'listening':'topics').then(data=>builtIn(data,scenes[q.idx],rate)),
    // Keep the legacy file path for older clients. It now contains one interview guest.
    clean?null:background||load('crowd')
   ]);
   if(!active())return;
   if(c.state!=='running')return fail('請點一下播放按鈕，允許播放聲音。');
   const data=mix(signal,room,rate,q.mixSeed??Math.random());
   const buffer=c.createBuffer(1,data.length,rate);
   buffer.getChannelData(0).set(data);
   const source=node=c.createBufferSource();source.buffer=buffer;source.connect(c.destination);
   source.onended=()=>{
    if(!active())return;
    source.disconnect();node=null;speaking=false;document.body.classList.remove('talking');
    if(test){notice('試聽完畢');return}
    if(clean)return;
    q.plays++;q.miss=false;q.manual=false;
    q.background=background?'自選人聲':'單人訪談';
    q.currentReader=plan?(plan.person==='dad'?'爸爸':'媽媽'):'內建華語';
    family.remember(q,q.currentReader);
    play()
   };
   source.start();
   document.body.classList.add('talking');
   if(test)notice(clean?'正在播放原句':'正在播放等音量示範');
   else if(!clean&&label)label.textContent='仔細聽…'
  }catch(e){
   fail(e.name==='Error'?e.message:'音檔無法播放，請檢查網路或更換錄音。')
  }finally{clearTimeout(timer)}
 }
 function clear(){
  stop();version++;local=null;
  if($('#noiseSource'))setup(6,true)
 }
 async function select(file){
  if(!file)return;
  unlock();stop();const mark=++version;
  if(!file.size||file.size>8388608)return notice('請選取 8 MB 以內的短音檔。');
  notice('正在這台裝置上檢查音檔…');
  try{
   const track=await decode(await file.arrayBuffer());
   if(mark!==version||!modal.open||!$('#noiseSource'))return;
   if(track.length<ctx.sampleRate*5||track.length>ctx.sampleRate*60.1||rms(track)<.00001)return notice('請選擇 5～60 秒、有聲音的人聲片段。');
   local=track;setup(6,true);notice('已套用這段背景人聲，可以試聽。')
  }catch{if(mark===version)notice('無法讀取。請選取 5～60 秒的 MP3、M4A 或 WAV 人聲短檔。')}
 }
 return {start,halt,unlock,select,clear,three,room,primePlayer,playShort,readWords,warmReadings,custom:()=>!!local,description:()=>local?'自選人聲 · 本分頁':'內建單人訪談'}
})();
document.addEventListener('change',e=>{if(e.target.id==='crowdFile'){
 const file=e.target.files?.[0];e.target.value='';babble.select(file)
}});

const synth=window.speechSynthesis,Rec=window.SpeechRecognition||window.webkitSpeechRecognition;
let token=0,rec=null,micTimer,speaking=false;
const bankVoice='forest:mandarin';
let priming=null,primed=false;
function voices(){
 let all=[];
 try{all=Array.from(synth?.getVoices?.()||[])}catch{}
 const tw=taiwanVoices(all);
 if(tw.length)return tw;
 // Some browsers report zh-Hant or cmn without the TW region.
 const alternatives=all.filter(v=>!tw.includes(v)&&/^(zh|cmn|zh-cmn)(?:-hant|-hans)?(?:-cn|-sg)?$/i.test(String(v.lang||'').replaceAll('_','-')));
 return [...tw,...alternatives.sort((a,b)=>Number(b.localService)-Number(a.localService))]
}
// Browsers can reorder equally ranked voices, or momentarily return an empty list.
// Keep the same speaker across previews, prompts, normal and slow replay.
let pinnedVoice=null,voiceSetting=null,timeoutUntil=0;
function preferredVoice(){
 const pref=db.settings.voice||'';
 if(voiceSetting!==pref){pinnedVoice=null;voiceSetting=pref}
 const list=voices();
 const selected=pref&&list.find(v=>v.voiceURI===pref);
 if(selected)return pinnedVoice=selected;
 if(pinnedVoice){
  const match=list.find(v=>v.voiceURI===pinnedVoice.voiceURI&&v.name===pinnedVoice.name);
  if(match)return pinnedVoice=match;
  if(!list.length||pinnedVoice.voiceURI===pref||taiwanVoices([pinnedVoice]).length)return pinnedVoice
 }
 return pinnedVoice=list[0]
}
function waitingForEngine(v){
 return !!v&&v.voiceURI===unavailableVoice&&Date.now()<timeoutUntil
}
// Allow WebKit to activate its speech engine during the actual tap.
// This contains no speech. The first spoken cue still waits for the countdown.
function primeSpeech(){
 if(!synth||!window.SpeechSynthesisUtterance||primed||priming||activeSpeech||db.settings.voice===bankVoice||!preferredVoice())return;
 try{
  if(synth.paused)synth.resume();
  const u=priming=new SpeechSynthesisUtterance('\u00a0');
  setMandarin(u,preferredVoice(),db.settings.rate,false,false);u.volume=0;
  u.onend=()=>{if(priming===u){primed=true;priming=null}};
  u.onerror=()=>{if(priming===u)priming=null};
  synth.speak(u);
  setTimeout(()=>{if(priming===u){priming=null;if(!activeSpeech)synth.cancel()}},450)
 }catch{priming=null}
}
let activeSpeech=null,unavailableVoice=null;
synth?.addEventListener?.('voiceschanged',refreshVoices);
let voiceWait=null;
function cancelVoiceWait(){
 const w=voiceWait;if(!w)return;
 voiceWait=null;clearTimeout(w.start);clearTimeout(w.tick);w.chip?.remove()
}
function waitForVoice(playNext,caption='播放'){
 cancelVoiceWait();
 const w=voiceWait={ticket:token,seconds:db.settings.delaySeconds,chip:document.createElement?.('div')};
 if(w.chip){
  w.chip.className='voiceWait';w.chip.setAttribute('role','status');
  (modal.open?modal:document.body).append(w.chip)
 }
 function count(){
  if(w!==voiceWait)return;
  if(w.chip)w.chip.textContent=w.seconds+' 秒後'+caption;
  if(w.seconds>1)w.tick=setTimeout(()=>{w.seconds--;count()},1000)
 }
 count();
 w.start=setTimeout(()=>{
  if(w!==voiceWait||w.ticket!==token)return;
  cancelVoiceWait();
  if(!document.hidden)playNext()
 },w.seconds*1000)
}
function queueVoice(fn,caption){
 stop();babble.unlock();waitForVoice(fn,caption)
}
// Audio for this one question stays outside the lesson, storage, logs and sync.
function makeRecorder({id,actionName,current,canRecord,step,labels,available,privacy,review=false}){
 const maxSeconds=120,clips=new Map();
 let owner=null,job=null,player=null,notice='',noticeSlot=-1;
 function supported(){
  return !!(window.isSecureContext&&navigator.mediaDevices?.getUserMedia&&window.MediaRecorder)
 }
 function time(ms){
  const n=Math.min(maxSeconds,Math.floor(ms/1000));
  return Math.floor(n/60)+':'+String(n%60).padStart(2,'0')
 }
 function panel(q=current()){
  if(!q||(!canRecord(q)&&!(q===owner&&clips.size)))return '';
  return '<section id="'+id+'" class="childVoice" aria-label="我的聲音">'+body(q)+'</section>'
 }
 function control(v,label,cls=''){
  return btn(actionName,label,'voiceKey '+cls,v)
 }
 function body(q){
  const live=job?.start,slot=step(q);
  const mine=q===owner?clips:new Map();
  const previous=mine.get(slot);
  const allow=canRecord(q);
  let actions='',msg=owner===q&&slot===noticeSlot?notice:'';
  if(job){
   if(job.finishing){
    msg='正在準備回放…'
   }else if(live){
    actions=control('stop','<i aria-hidden="true"></i>停止錄音 <span id="mySeconds">'+time(Date.now()-live)+'</span>','voiceStop')+control('cancel','取消','voiceCancel');
    msg='正在錄音，說完再按一次。'
   }else{
    actions=control('cancel','取消','voiceCancel');msg='等待麥克風，請允許使用。'
   }
  }else{
   if(allow&&supported()){
    actions=control('record',I('mic')+(previous?'再錄一次':'錄下我的聲音'),'voiceRecord')
   }else if(allow)msg='目前無法錄音。可以直接說，或用 Safari、Chrome 開啟並允許麥克風。';
   const names=labels(q);
   const buttons=[...mine.keys()].sort((a,b)=>a-b).map(i=>{
    const here=player&&player.slot===i,label=here?'停止回放':names?.[i]?'回放 · '+names[i]:'聽聽我的聲音';
    return control('play'+i,I('sound')+label,here?'voicePlaying':'voicePlay')
   });
   if(allow&&supported()&&!previous&&!names&&!mine.size)actions+='<button type="button" class="voiceKey voicePlay" disabled>'+I('sound')+'聽聽我的聲音</button>';
   actions+=buttons.join('');
   if(player)msg='正在回放你的聲音。';
   else if(!msg&&previous)msg='錄好了！按喇叭聽聽看。';
   else if(!msg&&allow)msg='點一下開始，再點一下停止。每段最多 2 分鐘。'
  }
  return '<div class="voiceActions">'+actions+'</div>'+
   '<div class="voiceNote" role="status">'+esc(msg)+'</div>'+
   (supported()||mine.size?'<small>'+privacy+'</small>':'')
 }
 function judge(q){
  if(q!==owner||(![0,6].includes(q.m)&&!q.listenSize)||!clips.has(step(q)))return '';
  const label=player?'停止回放':'回放孩子的'+(q.m===0?'答案':labels(q)[step(q)]);
  return control('judge',I('sound')+label,player?'voicePlaying':'voicePlay')
 }
 function update(){
  const q=current(),box=$('#'+id);
  if(box&&q&&q===owner)box.innerHTML=body(q)
  if(!review)return;
  const boxReview=modal.open&&modal.querySelector('#voiceReview');
  if(boxReview&&q&&q===owner)boxReview.innerHTML=judge(q)
 }
 function silence(){
  if(!player)return;
  const p=player;player=null;
  p.audio.onended=p.audio.onerror=null;
  try{p.audio.pause();p.audio.removeAttribute('src');p.audio.load()}catch{}
  URL.revokeObjectURL(p.url)
 }
 function release(stream){
  if(stream)for(const t of stream.getTracks()){t.onended=null;try{t.stop()}catch{}}
 }
 function end(j,text){
  if(!j||job!==j)return;
  job=null;clearInterval(j.timer);clearTimeout(j.limit);
  if(j.rec){
   j.rec.onstop=j.rec.ondataavailable=j.rec.onerror=null;
   if(j.rec.state!=='inactive')try{j.rec.stop()}catch{}
  }
  release(j.stream);notice=text;update()
 }
 function interrupt(){
  if(!player&&!job)return;
  silence();
  if(job)end(job,'錄音已中斷，可以再錄一次。');
  else{notice='';update()}
 }
 function clear(){interrupt();owner=null;notice='';clips.clear()}
 function finish(j){
  if(!j?.rec||j!==job||j.finishing)return;
  j.finishing=true;j.length=Date.now()-j.start;
  clearInterval(j.timer);clearTimeout(j.limit);
  j.limit=setTimeout(()=>end(j,'錄音沒有完成，請再試一次。'),6000);
  try{j.rec.stop();release(j.stream);j.stream=null;update()}
  catch{end(j,'無法完成錄音，請再試一次。')}
 }
 async function capture(q){
  if(job||!canRecord(q)||!supported())return;
  stop();
  if(owner!==q){clear();owner=q}
  notice='';
  noticeSlot=step(q);
  const j=job={slot:noticeSlot,data:[]};
  update();
  try{
   const stream=await navigator.mediaDevices.getUserMedia({audio:true,video:false});
   if(j!==job||owner!==q||q!==current()||document.hidden||!available()||!canRecord(q)){
    release(stream);end(j,'已取消錄音。');return
   }
   j.stream=stream;
   const Recorder=window.MediaRecorder;
   const type=['audio/mp4','audio/webm;codecs=opus','audio/ogg;codecs=opus','audio/webm'].find(t=>Recorder.isTypeSupported?.(t));
   try{j.rec=type?new Recorder(stream,{mimeType:type}):new Recorder(stream)}
   catch{j.rec=new Recorder(stream)}
   const r=j.rec;
   r.ondataavailable=e=>{if(job===j&&e.data?.size)j.data.push(e.data)};
   r.onerror=()=>end(j,'錄音中斷了，請再錄一次。');
   for(const t of stream.getTracks())t.onended=()=>end(j,'麥克風已關閉，請再錄一次。');
   r.onstop=()=>{
    if(job!==j)return;
    if(!j.finishing||j.length<250||!j.data.length)return end(j,'沒有錄到完整的聲音，請再錄一次。');
    const blob=new Blob(j.data,{type:j.data[0].type||r.mimeType||type||'audio/mp4'});
    clips.set(j.slot,blob);
    end(j,'錄好了！按喇叭聽聽看。')
   };
   r.start();j.start=Date.now();
   j.timer=setInterval(()=>{
    const counter=$('#mySeconds');
    if(j===job&&counter)counter.textContent=time(Date.now()-j.start)
   },250);
   j.limit=setTimeout(()=>finish(j),maxSeconds*1000);
   update()
  }catch(e){
   const denied=['NotAllowedError','SecurityError'].includes(e.name);
   end(j,denied?'尚未允許麥克風。請在網站設定允許後重試，也可以直接說。':'無法開啟麥克風，請檢查麥克風或稍後再試。')
  }
 }
 function listen(q,slot){
  if(q!==owner||job||!clips.has(slot))return;
  const again=player?.slot===slot;
  stop();notice='';noticeSlot=step(q);
  if(again){update();return}
  const error='這次無法回放，請再試一次。';
  try{
   const audio=new Audio();
   const p=player={audio,slot,url:URL.createObjectURL(clips.get(slot))};
   const done=text=>{
    if(p!==player)return;
    silence();notice=text;update();
    if(text===error&&review&&modal.open)toast(error)
   };
   audio.playsInline=true;audio.onended=()=>done('聽完了！還想再聽，可以再按一次。');
   audio.onerror=()=>done(error);audio.src=p.url;
   audio.play()?.catch(()=>done(error));update()
  }catch{silence();notice=error;update();if(review&&modal.open)toast(error)}
 }
 function action(q,v){
  if(!q||document.hidden)return;
  if(!available()){
   if(review&&v==='judge'&&modal.open&&modal.querySelector('#voiceReview')&&canRecord(q))return listen(q,step(q));
   return
  }
  if(v==='record')return capture(q);
  if(v==='cancel')return end(job,'已取消錄音。');
  if(v==='stop')return finish(job);
  if(/^play[0-9]$/.test(v))return listen(q,+v.slice(-1))
 }
 window.addEventListener?.('pagehide',()=>{clear();const b=$('#'+id);if(b&&current())b.innerHTML=canRecord(current())?body(current()):''});
 return {action,panel,judge,interrupt,clear,busy:()=>!!job}
}

function followUpVoice(q){
 if(!q.outcome||q.directExtra||q.plus?.active)return false;
 if(q.m===5)return !q.oral&&db.run?.config?.level==='cards';
 return q.m===4&&(q.topic==='unit'||q.topic==='feeling'||isNewWord(q.topic)||q.object||q.topic==='weather'&&q.oral)
}
function recordable(q){
 const z=q?.plus;
 if(z?.active)return [3,4,7].includes(z.game)||z.game===0&&['peek','describe'].includes(z.phase);
 if(q.outcome)return !!followUpVoice(q);
 if(q.m===5||q.topic==='queue')return !!(q.oral&&q.plays&&!q.picture);
 if(q.m===6)return [3,4].includes(q.stage)&&validPairing(q);
 if(q.m===0)return !!(q.plays&&asksOral(q));
 if(q.listenSize)return !!q.plays;
 if(q.m===3)return !q.order||!!q.solved;
 return !!(q.m===4&&q.plays&&(speakingWord(q)||q.topic==='sort'))
}
const childMic=makeRecorder({
 id:'childVoice',actionName:'childMic',current:qnow,available:()=>!modal.open,
 privacy:'錄音只留在這一題，換題或回首頁就清除。',review:true,canRecord:recordable,
 step(q){
  if(q.plus?.active)return q.plus.index;
  if(q.m===6)return q.stage===4?1:0;
  if(followUpVoice(q))return 4;
  return q.m===5||q.topic==='queue'?0:3
 },
 labels(q){
  if(q.listenSize)return {3:'答案'};
  if(q.m===5||q.topic==='queue')return null;
  if([0,3].includes(q.m)&&q.directExtra)return null;
  const extra={0:['出題線索'],3:['收圖重述'],4:['命名','換情境','自己說'],6:['口答','完整複述'],7:['心情和原因','需要','辦法']};
  return {...extra[gameOf(q)],3:q.m===3?'看圖說故事':q.topic==='sort'&&!q.oral?'物品名稱':'我的回答',4:q.m===5?'完整句子':'再說一次'}
 }
});
const dialogItem={};
const dialogMic=makeRecorder({
 id:'helpVoice',actionName:'dialogMic',current:()=>dialogItem,
 available:()=>modal.open,canRecord:()=>true,step:()=>0,labels:()=>null,
 privacy:'這段錄音只在這個視窗播放，關閉就清除。'
});
function answerVoice(q){return '<div id="queueVoice">'+childMic.panel(q)+'</div>'}

function stop(){
if(qnow()?.listenSize){
 const cancel=$('#stopBook');
 if(cancel&&!cancel.hidden){
  cancel.hidden=true;
  $('#earStatus').textContent='已停止。準備好可以再聽一次。'
 }
}
childMic.interrupt();dialogMic.interrupt();
cancelVoiceWait();
babble.halt();
cancelLeadIn();
family.halt();token++;clearTimeout(micTimer);if(rec){let r=rec;rec=null;r.onresult=r.onerror=r.onend=null;try{r.abort()}catch{}}
if(activeSpeech){activeSpeech=null;try{synth?.cancel()}catch{}}
speaking=false;document.body.classList.remove('talking');
const b=$('#listenLabel');if(b)b.textContent=qnow()?.plays?'再聽一次':'聽題目';
}
function stretchTone(text){return db.settings.longTone&&Array.from(text).length===1}
const shortPrompts=new Map([
 ['答對了，真棒！','bravo'],
 ['找一找，哪一張可以說「一艘」？','boat-ask'],
 ['一艘帆船','boat-word'],
 ['這是一艘帆船。','boat-model']
]);
// Sentence prompts and examples always follow the same voice settings as the other lessons.
function say(lines,slow=false,done=()=>{},contrast=false,allowClip=true,extension=false){
stop();let t=token,i=0;
const end=ok=>{if(t!==token)return;activeSpeech=null;speaking=false;document.body.classList.remove('talking');done(ok)};
const clip=allowClip&&lines.length===1&&shortPrompts.get(lines[0]);
if(clip){
 speaking=true;
 return babble.playShort(clip,slow,ok=>{
  if(t!==token)return;
  if(ok)return end(true);
  say(lines,slow,done,contrast,false,extension)
 })
}
const clear=db.settings.clearSpeech,voice=preferredVoice();
const report=modal.open?modal.querySelector('.sentenceVoice'):$('#app .sentenceVoice');
const readingsUsed=[];
const showSource=(index,line,source)=>{
 if(!report||t!==token)return;
 const pattern=stems.find(v=>v.example===line||sentenceCue(v)===line);
 if(!pattern)return;
 readingsUsed[index]=(lines.length>1?patternName(pattern)+'　':'')+source;
 report.textContent=readingsUsed.join('\n')
};
// Keep connected phrases together. Every following sentence gets the same quiet interval.
lines=lines.flatMap(line=>String(line).match(/[^。！？!?]+[。！？!?]*/gu)||[line]);
speaking=true;document.body.classList.add('talking');
const next=()=>{
 if(t!==token)return;
 if(i===lines.length)return end(true);
 const index=i,text=lines[i++],parts=window.ForestReadings?.plan(text,extension);
 const more=ok=>{
  if(t!==token)return;
  if(!ok||i===lines.length)return end(ok);
  waitForVoice(next,'繼續聽')
 };
 const backup=()=>{
  if(t!==token)return;
  if(!parts)return more(false);
  const label=$('#listenLabel');if(label)label.textContent='載入語音…';
  const hint=modal.open&&$('#voiceHint');if(hint)hint.textContent=voiceHint();
  return babble.readWords(parts,slow,contrast,more,()=>showSource(index,text,'內建真人備援 · 逐字播放'))
 };
 if(!synth||!window.SpeechSynthesisUtterance||!voice)return backup();
 if(parts&&(db.settings.voice===bankVoice||waitingForEngine(voice)))return backup();
 const sourceName='系統朗讀 · '+voice.name;
 function speakLine(retried=false){
 if(t!==token)return;
 let u,settled=false,deadline,began=false,started=Date.now();
 function finish(ok,error=''){
  if(settled||t!==token)return;
  settled=true;clearTimeout(deadline);activeSpeech=null;
  if(ok){
   primed=true;unavailableVoice=null;showSource(index,text,sourceName);
   return more(true)
  }
  // A user-initiated stop already changed the token. A transient interruption
  // before speech starts can be retried once without changing speakers.
  if(!began&&!retried&&['interrupted','canceled'].includes(error)){
   setTimeout(()=>speakLine(true),160);return
  }
  if(error==='timeout'){unavailableVoice=voice.voiceURI;timeoutUntil=Date.now()+8000}
  if(error==='voice-unavailable'||error==='language-unavailable')pinnedVoice=null;
  primed=false;
  try{synth.cancel()}catch{}
  return backup()
 }
 try{
  if(synth.paused)synth.resume();
  u=activeSpeech=new SpeechSynthesisUtterance(text.replaceAll('一艘','易騷'));
  setMandarin(u,voice,db.settings.rate,clear,Array.from(text).length<=3,slow);
  if(contrast&&stretchTone(text)){
   const factor=slow ? .66 : .69;
   u.rate=Math.max(.32,Math.min(slow ? .43 : .62,Math.round(u.rate*factor*100)/100))
  }
  // Cover a rejected, silent or stuck voice. Cancellation must never replay a stale prompt.
  deadline=setTimeout(()=>finish(false,'timeout'),2600);
  u.onstart=()=>{
   if(settled||t!==token)return;
   began=true;showSource(index,text,sourceName);
   clearTimeout(deadline);
   deadline=setTimeout(()=>finish(false,'timeout'),Math.max(5500,u.text.length*800/u.rate+1700))
  };
  u.onend=e=>finish(!(e?.isTrusted&&Date.now()-started<70));
  u.onerror=e=>finish(false,e?.error);
  synth.speak(u)
 }catch{finish(false)}
 }
 speakLine()
};
next();
}
function readTest(...lines){return previewWords(lines,true)}
function previewWords(lines,contrast=false){
queueVoice(()=>say(lines,false,ok=>{if(!ok)toast('語音沒有載入。請檢查網路、改選聲音或用爸媽錄音。')},contrast))
}
const bgPieces=m=>`<div class="wave">${Array.from({length:9},(_,i)=>`<i style="--height:${[12,21,31,18,39,23,31,16,11][i]}px;--d:${i*.1}s"></i>`).join('')}</div>`;
function modeType(q){
if(q.directExtra)return plusTitles[gameOf(q)][0]+' · 口說';
if(q.m===1)return '單詞聽辨';
if(winterDeck(q))return winterMode(q);
if(q.m===6)return (q.pairVersion?'配對與口說 · ':'')+topicOf(scenes[q.idx].a).title+' · '+(q.background||babble.description().split(' · ')[0])+' · 距離 1 公尺 · 等音量（0 dB SNR）';
if(q.listenSize)return q.listenSize+' 字 · 純聽';
if(q.freeStory)return '開放式 · 自己說';
if(q.m===3)return q.order?(q.recall?'收圖說故事 · ':'排排看 · ')+q.order.length+' 張':'看圖說故事';
if(q.m===0&&q.lv===2)return q.picture?'開放式 · 看圖提示':'開放式';
if(speakingWord(q))return topics[q.topic]+' · 表達';
if(asksOral(q))return '口說接句';
const n=q.answer.length;
const info=n+' 個答案 · '+(q.opts?.length??countCards(n))+' 張';
if(q.m===0)return '閉鎖式 · '+info;
if(q.m===2)return (q.ordered?'照順序 · ':'')+(openTrain(q)?'開放式':'閉鎖式')+' · '+trainLabel(q.trainCat)+' · '+n+' 個詞';
return q.m===4?topics[q.topic]+' · 理解 · '+info:info
}
let leadIn=null,resumePreview=null,shopArt;
function visualQuestion(q){return !openTrain(q)&&(q.m===3||!asksOral(q))}
function storyPrompt(q){return q.order?4:[1,2].find(n=>!q.parts||q.parts.includes(n))}
function currentPreview(w){
return leadIn===w&&w.q===qnow()&&screen==='inner'&&!document.hidden&&!modal.open&&!w.q.outcome&&!w.q.plays
}
function paintLeadIn(){
const w=leadIn;if(!w)return;
const title=$('#questionTitle'),label=$('#listenLabel'),pause=$('#storyPause');
const prefix=w.visual?'先看圖，':'';
if(title)title.textContent=w.loading?'圖卡載入中…':prefix+w.seconds+' 秒後播放';
if(label){label.textContent=w.auto?'先不播放':'聽題目';label.closest('button').disabled=!w.auto}
if(pause)pause.hidden=!w.auto;
for(const b of app.querySelectorAll?.('.storyLayout [data-a="prompt"],.storyLayout [data-a="example"],.orderCard:not(.taken),.orderActions button:not([data-a="orderUndo"]),[data-a="orderListen"]')||[])b.disabled=true
}
function cancelLeadIn(){
if(!leadIn)return;
const w=leadIn;leadIn=null;
clearTimeout(w.tick);clearTimeout(w.start);clearTimeout(w.loadTimer);
if(w.frame)window.cancelAnimationFrame(w.frame);
const title=$('#questionTitle'),label=$('#listenLabel'),pause=$('#storyPause');
if(title)title.textContent=w.q.order?stepQuestion(w.q):w.q.m===3?'看圖說說看':w.visual?'先看圖，再聽題目':'準備好了嗎？';
if(label){label.textContent='聽題目';label.closest('button').disabled=false}
if(pause)pause.hidden=true;
for(const b of app.querySelectorAll?.('.storyLayout [data-a="prompt"],.storyLayout [data-a="example"],.orderCard:not(.taken),.orderActions button:not([data-a="orderUndo"]),[data-a="orderListen"]')||[])b.disabled=false
}
function pausePreview(){
if(!leadIn)return;
if(leadIn.loading){leadIn.auto=false;paintLeadIn()}else cancelLeadIn()
}
// The pictures are a mix of inline SVG, emoji and cropped CSS background sheets.
// Wait for every sheet used by the prompt and its choices, then allow a frame to paint.
function afterPictures(w,ready){
if(!w.visual||!window.requestAnimationFrame)return ready();
const urls=new Set();
const pictures=app.querySelectorAll('.choices .artSheet,.promptObject .artSheet,.linePark .artSheet,.bakeTray .artSheet,.storyLayout .story,.orderPile .story');
for(const el of pictures){
 const match=/^url\(["']?(.+?)["']?\)$/.exec(getComputedStyle(el).backgroundImage);
 if(match)urls.add(match[1]);
}
function painted(){
 if(!currentPreview(w))return;
 clearTimeout(w.loadTimer);
 w.frame=requestAnimationFrame(()=>{
  if(currentPreview(w))w.frame=requestAnimationFrame(()=>{if(currentPreview(w))ready()})
 })
}
function failed(){
 if(!currentPreview(w))return;
 cancelLeadIn();
 const title=$('#questionTitle');
 if(title)title.textContent='圖片未載入，請重試';
 const button=$('[data-a="listen"]')||$('#storyPause');
 if(button){button.hidden=false;button.dataset.a='retryPics';button.textContent='重新載入圖片'}
 for(const b of app.querySelectorAll('.storyLayout [data-a="prompt"],.storyLayout [data-a="example"],.orderCard:not(.taken),.orderActions button:not([data-a="orderUndo"]),[data-a="orderListen"]'))b.disabled=true
}
if(!urls.size)return painted();
w.loadTimer=setTimeout(failed,20000);
w.images=Array.from(urls,url=>{
 const img=new Image();img.src=url;return img
});
Promise.all(w.images.map(img=>img.decode?img.decode():new Promise((resolve,reject)=>{
 if(img.complete)return img.naturalWidth?resolve():reject();
 img.onload=resolve;img.onerror=reject
}))).then(painted,failed)
}
function enterQuestion(auto=db.settings.autoPlay){
if(qnow()){babble.unlock();rewards.warm()}
if(qnow()?.topic==='find3'&&!qnow().outcome){
 babble.primePlayer();
 if(window.Image&&!shopArt){shopArt=new Image();shopArt.src='checkout.webp'}
}
if(qnow()&&!qnow().answer)return prepare();
if(qnow()?.plus?.active)return play();
play();
const q=qnow();
if(!q||q.outcome||q.plays||q.manual||document.hidden||modal.open||leadIn)return;
if(q.listenSize){
 if(auto)hearBook(q,!q.ask&&!q.told?'text':'ask',true);
 return
}
if(q.freeStory)return;
if(q.order&&(q.solved||q.selected.length||q.tries||q.hints))return;
const visual=visualQuestion(q);
if(q.m===3&&!storyPrompt(q))auto=false;
if(!visual&&!auto)return;
const delay=auto?db.settings.delaySeconds:0;
if(auto&&q.m!==6&&q.topic!=='find3'&&!family.plan(q))babble.warmReadings(firstScene(q)?[workshopLine(q),...q.cues]:q.cues||[]);
const w=leadIn={q,visual,auto,seconds:delay,loading:true};
paintLeadIn();
function countdown(){
 if(!currentPreview(w))return;
 paintLeadIn();
 if(w.seconds>1)w.tick=setTimeout(()=>{w.seconds--;countdown()},1000)
}
function begin(){
 if(!currentPreview(w))return;
 cancelLeadIn();
 if(!w.auto||!db.settings.autoPlay)return;
 if(q.m===3){
  const part=storyPrompt(q);
  if(part){q.plays++;save();family.storyVoice(q,part)}
 }else hear()
}
afterPictures(w,()=>{
 w.loading=false;
 if(!w.auto)return begin();
 countdown();w.start=setTimeout(begin,delay*1000)
})
}
function questionTitle(q){
if(winterDeck(q))return winterTitle(q);
if((speakingWord(q)||q.m===4&&isNewWord(q.topic))&&q.plays&&!q.miss)return q.oral?'看圖說一說':q.topic==='difficulty'?'比一比，選一張圖':'聽一聽，找出一張圖';
if(q.m===6)return pairTitleLine(q);
if(q.topic==='unit'&&q.plays&&!q.miss)return '哪張圖用這個量詞？';
if(waitingForWords(q))return q.manual?'請家長讀出題目':'先聽，再找圖卡';
const oral=asksOral(q);
return q.miss?'再試試看，慢慢來！':q.manual?'請家長讀出題目':!q.plays?(oral?'準備好了嗎？':'先看圖，再聽題目'):q.m===5?(oral?'接著怎麼說？':'會發生什麼事？'):q.topic==='sort'?'在哪裡？':q.topic==='feeling'?'他是什麼心情？':oral?'你猜是什麼？':q.m===2?(q.ordered&&q.answer.length>1?'照聽到的順序點圖':q.answer.length>1?'找齊圖卡，順序不限':'找出聽到的圖卡'):'你聽到的是哪一個？'
}
// Keep the very same DOM nodes and order when the first sound starts.
function unlockPictures(q){
const task=$('.task.preview');
if(!task||q.manual||asksOral(q)||waitingForWords(q))return false;
task.classList.remove('preview');
if(q.m===4){
 const area=task.querySelector('#queueVoice');
 if(area)area.innerHTML=childMic.panel(q)
}
for(const button of task.querySelectorAll('.choice,.talkSide button,.winterPick,.talkJudge button'))button.disabled=false;
$('#questionTitle').textContent=questionTitle(q);
return true
}
function play(){
const r=db.run,q=qnow();
if(modal.open&&modal.classList.contains('checkoutRoom'))return;
if(!leadIn||leadIn.q!==q||q.plays||q.outcome||modal.open)close();
if(!r)return home();const m=q.m;
const gameTitle=q.listenSize?'聽故事問答':q.directExtra?gameHeading(gameOf(q)):winterDeck(q)?winterDeck(q).title:m===3?books[bookOf(q.scene)].title:m===2?'記憶小火車':gameHeading(gameOf(q));family.prime(q);
const top=`${nav()}<main class="panel ${themes[gameOf(q)]}${m===3?' storyPanel'+(q.order?.length===6?' sixPanel':''):''}"><section class="stageHead"><h2>${m>=4?I(m===4?'cards':m===6?'sound':'book'):sprite(m)}<span>${gameTitle}</span></h2><span class="format">${modeType(q)}</span><b>${r.i+1} / ${r.qs.length}</b></section>
<div class="track">${r.qs.map((s,i)=>`<span class="${r.i===i?'current':r.i>i?'filled':''}"></span>`).join('')}</div>`;
let h;
if(q.plus?.active)h=extraPlay(q);
else if(q.outcome)h=q.directExtra?directFeedback(q):feedback(q);
else if(m===6&&q.stage>=3)h=oralStep(q);
else if(m===3)h=q.order?orderPlay(q):story(q);
else{
const oral=asksOral(q);
const msg=questionTitle(q);
const waiting=waitingForWords(q),preview=!q.plays&&!oral&&!waiting;
const showTask=!waiting&&(q.plays||preview);
h=`<div class="task${preview?' preview':''}">${m===6?pairPath(q):''}${family.label(q)}${fourTask(q)?'<p class="sceneCue">'+workshopLine(q)+'</p>':''}<h1 id="questionTitle">${msg}</h1>
<div class="listenRow">${btn('listen',I('sound')+`<span id="listenLabel">${q.plays?'再聽一次':'聽題目'}</span>`+bgPieces(m),'listen')}${(showTask||openTrain(q)&&q.plays)&&m!==6?btn('slow','<span class="slowTurtle" aria-hidden="true">🐢</span>慢慢說','secondary'):''}</div>
${m===5?speechStatus:''}
${q.interviewError?'<p class="hint" role="status">聲音未能播放。請檢查音量和網路，再按「聽題目」。</p>':q.manual?'<p class="hint">語音尚未播出，請按「聽題目」重試，或到設定選擇「改用真人備援並試聽」。</p>':''}
${showTask?weekLead(q):''}${showTask?(oral?oralUI(q):choices(q)):`<p class="intro">${q.topic==='find3'?'先聽完，再從七張圖中找出三樣。':fourTask(q)?'聽完指令，圖卡就會出現。':['仔細聽線索，再來猜猜看。','聽一個詞，點一下對的圖。','聽完所有詞，圖卡才會出現。','','聽完題目，選一張圖卡。','聽聽看，接著會怎麼樣？'][m]}</p>`}
${q.plays&&(q.topic==='find3'||m===6)?clarifyButton(q):''}
<div class="assist">${q.topic==='find3'?'':m===6?btn('studioHere',I('mic')+'錄這題','subtle'):btn('parent',I('book')+'家長讀題','subtle')}${showTask&&m===0&&!q.hints?btn('hint','多一個提示','subtle'):''}${q.plays&&oral?btn('picture',m===0?closedTitle:'看圖選答案','subtle'):''}${showTask?btn('reveal',speakingWord(q)?'一起看示範':'一起看答案','subtle'):''}</div>
${q.plays&&q.m!==3?`<div class="effort">${[q.plays>1?'重聽 '+(q.plays-1)+' 次':'',q.slow?'已慢聽':'',q.hints?'有提示':'',q.tries?'再試 '+q.tries+' 次':''].filter(Boolean).join(' · ')}</div>`:''}</div>`;
}
showPage('inner',top+h+'</main>');
if(leadIn)paintLeadIn();
// This is a dialog within the game. Show it on the third correct selection,
// including when resuming the previous answer. Never wait for a voice event.
if(bonusKind(r,q)==='find3')openCheckout(q)
}
function openCheckout(q){
 if(q!==qnow()||modal.open||!canCheckout(q))return;
 workshop.open(q,()=>{
  q.shopDone=true;
  if(q===qnow()){save();play()}
 })
}
function choices(q){
if(winterDeck(q)&&q.oral)return winterSpeaking(q);
if(q.topic==='tile4')return orderHint(q)+tileWorkshop(q);
if(q.topic==='bake4')return orderHint(q)+bakeTray(q);
if(speakingWord(q))return describeWord(q);
if(q.m===6)return '<div id="pairBoard">'+listeningChoices(q)+'</div>';
const memory=q.m===2||q.topic==='find3';
const rail=memory?`<div class="rail"><span class="chip" role="status">已選 ${q.selected.length} / ${q.answer.length} 張</span>${q.answer.map((_,i)=>`<div class="slot" aria-hidden="true">${q.selected[i]!=null?pic(q.opts[q.selected[i]][1]):''}</div>`).join('')}${btn('undoSel',I('redo'),'round','','aria-label="取消最後一張" '+(q.selected.length?'':'disabled'))}</div>`:'';
const learn=q.m===1?btn('familiar',I('book')+'先認識這些圖卡（提示）','subtle'):'';
return rail+`<div class="choices n${q.opts.length}${q.topic==='find3'?' threeGrid':''}">${q.opts.map(([n,a],i)=>btn('choose',pic(a)+((db.settings.labels||q.opts.some(([w,art])=>art===a&&w!==n))?`<span>${esc(q.topic==='unit'?n.slice(2):n)}</span>`:''),'choice',i,`aria-label="${esc(q.topic==='unit'?n.slice(2):n)}" ${!q.plays||q.selected.includes(i)?'disabled':''}`)).join('')}</div>${learn}`;
}
function oralUI(q){
if(q.m===5)return `<div class="speakingBox"><p>請孩子說出可能的結果，說得通就可以。</p>${childMic.panel(q)}<div class="row">${btn('right','接得合理','primary')}${btn('assistRight','提示後說出','secondary')}${btn('wrong','再試一次','secondary')}</div></div>`;
return `<div class="speakingBox"><p>說說看，請大人幫忙確認。</p>${childMic.panel(q)}
${db.settings.mic&&Rec?btn('mic',I('mic')+'按一下說答案（語音辨識）','secondary'):`<span class="hint">也可以不錄音，直接說給大人聽。</span>`}
<div id="heard" role="status"></div><div class="row">${btn('judge','家長確認答案','primary')}</div></div>`;
}
function judge(){
let q=qnow();popup('家長確認',`<div class="answerRow">${pic(q.art)}<h2>${esc(q.word)}</h2></div><p>孩子說的是這個物品嗎？先確認意思，稍後再記錄發音。</p><div id="voiceReview">${childMic.judge(q)}</div><div class="row">${btn('right','意思答對了','primary')}${btn('assistRight','提示後答對','secondary')}${btn('wrong','再試一次','secondary')}${btn('reveal','加入複習','secondary')}</div>`)
}
function mic(){
if(!db.settings.mic||!Rec)return;
if(rec){stop();$('#heard').textContent='收音已結束';return}
stop();let t=token;
const output=$('#heard');output.textContent='我在聽，說完就會停止…';
const result=txt=>{if(t!==token)return;stop();output.textContent=txt};
try{
rec=new Rec();rec.lang='zh-TW';rec.maxAlternatives=1;rec.continuous=false;rec.interimResults=false;
rec.onresult=e=>{let x=e.results[0][0].transcript;let raw=x.replace(/[。！？ ，]/g,'').replace(/^(我覺得是|我猜是|答案是|是)/,'');
result('聽到「'+x+'」'+(raw===qnow().word?'，文字相符，請家長確認。':'，請家長確認意思。'))};
rec.onerror=()=>result('這次沒聽清楚，請改由家長確認。');
rec.onend=()=>result('沒有聽到答案，可以再試一次。');
rec.start();micTimer=setTimeout(()=>result('收音已結束，請家長確認。'),12000)
}catch{result('無法開啟麥克風，請家長確認。')}
}
function hear(slow=false){
const scene=qnow();
if(firstScene(scene)){
 const mark=$('#listenLabel');
 if(mark)mark.textContent='聽聽看…';
 return say([workshopLine(scene)],slow,()=>{
  if(scene!==qnow()||screen!=='inner'||modal.open||document.hidden||scene.outcome)return;
  scene.introduced=true;save();queueVoice(()=>hear(slow),'播放題目')
 })
}
if(qnow()?.topic==='find3')return hearThree(qnow(),slow);
if(qnow()?.m===6)return babble.start(qnow());
if(openTrain(qnow()))return hearOpenTrain(qnow(),slow);
const q=qnow(),prevPlays=q.plays,wasSlow=q.slow,firstPreview=!q.plays&&!q.manual&&!asksOral(q);
q.plays++;q.slow||=slow;q.manual=false;q.miss=false;
save();if(!firstPreview||!unlockPictures(q))play();
family.speak(q,q.cues,slow,ok=>{
if(!ok){q.manual=true;q.plays=prevPlays;q.slow=wasSlow;save();play();return}
if($('#listenLabel'))$('#listenLabel').textContent='再聽一次'
},null);
const label=$('#listenLabel');if(speaking&&label)label.textContent='仔細聽…';
}
function parent(){
let q=qnow();popup('家長讀題',`<p class="hint">${q.manual?'裝置暫時無法播放台灣華語，請家長代讀。':''}請先把螢幕轉向大人，讓孩子只聽聲音。第一次讀題算首次聆聽。</p><ol class="script">${[...family.shownCues(q),...(q.extra?[q.extra]:[])].map(c=>`<li>${esc(c)}${q.m===1?' · '+esc(readings[c]):c.includes('一艘')?'（艘念 ㄙㄠ）':''}</li>`).join('')}</ol>
<div class="row">${btn('read',q.plays?'我已重讀一次':'我已讀完','primary')}${btn('studioHere',I('mic')+'錄這題','secondary')}${btn('close','只看題目','secondary')}</div>`);
}
function extra(){
const q=qnow(),w=questionWord(q);q.hints++;q.extra=w.clues.find(c=>!family.shownCues(q).includes(c))||'他的名字有'+Array.from(q.word).length+'個字。';save();play();queueVoice(()=>say([q.extra],false,ok=>{if(!ok)popup('請家長讀出提示','<p class="model">'+esc(q.extra)+'</p>'+btn('close','讀完了','primary'))}));
}
function choose(i){
if(!qnow()?.plays||waitingForWords(qnow()))return;
if(qnow()?.topic==='find3'&&(speaking||voiceWait||modal.open))return;
if((speaking||voiceWait||leadIn)&&qnow()?.m===6)return toast('先聽完這句話。');
if(speaking&&qnow()?.m===2)return toast('先聽完所有詞，再開始點圖。');
stop();const q=qnow();
if(q?.m===6)return chooseListening(q,i);
if(!q||q.outcome||q.selected.includes(i))return;
q.selected.push(i);q.miss=false;
if(q.selected.length<q.answer.length){save();play();return}
if(q.m===2||q.topic==='find3'){
 // Match the selected pictures without changing the spoken sequence or saved cues.
 const chosen=new Set(q.selected.map(v=>q.opts[v][0]));
 if(chosen.size===q.answer.length&&q.answer.every((word,i)=>q.ordered?q.opts[q.selected[i]][0]===word:chosen.has(word)))return finish();
}else if(q.selected.every((v,j)=>q.opts[v][0]===q.answer[j]))return finish();
miss();
}
function miss(){
const q=qnow();q.tries++;q.selected=[];q.miss=true;
if(asksOral(q)&&q.tries>=2){q.picture=true;q.hints++}
if(q.tries>=3)return finish(true);
save();play()
}
function story(q){
if(q.listenSize)return storyListening(q);
if(q.freeStory)return freePage(q);
const s=tales[q.scene];
return `<div class="storyLayout">${storyArt(q.scene)}<section>${family.label(q)}<h1 id="questionTitle">看圖說說看</h1><p>你看到了什麼？</p><button id="storyPause" type="button" class="subtle" data-a="pauseStory" hidden>先不播放</button>
${s.slice(1,3).map((x,j)=>!q.parts||q.parts.includes(j+1)?btn('prompt',I('sound')+x,'prompt',j+1):'').join('')}
${!q.parts||q.parts.includes(3)?btn('example',I('book')+'聽示範句','subtle'):''}
${q.model?`<p class="model">${s[3]}</p>`:''}
${childMic.panel(q)}<div class="row">${btn('storyDone','記錄這次表達','primary')}</div></section></div>`
}
const statusNames={solo:'第一次答對',repeat:'重聽後答對',help:'提示或再試後答對',learn:'一起練習',story:'看圖表達'};
function praise(){
 queueVoice(()=>say(['答對了，真棒！']),'聽鼓勵')
}
function finish(learn=false){
close();const q=qnow();
if(q.listenSize)return;
if(q.m===6&&!learn&&(q.stage!==4||!validPairing(q)||!q.spokenWho||!q.spokenAll||q.spokenWho==='還要練習'||q.spokenAll==='還要練習'))return;
q.outcome=q.m===3?'story':learn?'learn':q.hints||q.tries||q.picture?'help':q.plays>1||q.slow?'repeat':'solo';
if(q.object)q.naming??='未觀察';
q.expression??='未觀察';q.clear??='未觀察';save();play();
if(q.directExtra)return;
if(!learn&&q.topic==='find3'){
 queueVoice(()=>babble.playShort('bravo',false,()=>document.body.classList.remove('talking')),'聽鼓勵')
}else if(!learn&&q.m!==3)praise();
}
function feedback(q){
let m=q.m,s=m===3;
const past=pastScene(q);
let ans=winterDeck(q)?winterAnswer(q):past?`<p>${esc(q.answer[0])}</p>`:m===6?sceneResult(scenes[q.idx]):s?(q.order?timeline(q,true):storyArt(q.scene,'small')):`<div class="results">${q.answer.map((n,i)=>`<div>${pic(m===2?q.opts.find(([name])=>name===n)?.[1]||findWord(n)?.art||'🎁':q.art)}<b>${esc(n)}</b>${m===1?`<span class="toneLabel">${esc(readings[n])}</span>`:''}</div>`).join('')}</div>`;
return `<section class="feedback">${q.outcome==='learn'?'':rewards.applause()}<h1>${s?storyReward(q):m===5&&q.oral?(q.outcome==='learn'?'一起練習接句吧！':'說得好！'):speakingWord(q)?(q.outcome==='learn'?'一起說說看！':'說得好！'):q.outcome==='learn'?'一起記住它！':'答對了，真棒！'}</h1>
${m===5&&q.oral?'<p>這是一個例子，你也可以說出別的結果。</p>':''}${ans}${weekResult(q)}${m===5&&followUpVoice(q)?'<p>換你把整句話說一次。</p>':''}
${detailText(q)?'<p class="extraResult">'+esc(detailText(q))+'</p>':''}
${childMic.panel(q)}${extraLink(q)}
<div class="row"><b class="chip">${skillTitle(q)} · ${resultText(q)}</b>${past?'':btn('sample',I('sound')+(q.order?'聽完整故事':m===6?'只聽原句':q.topic==='find3'?(q.soundPlace==='mixed'?'再聽合音':'再聽指令'):s||m>=4?'聽示範句':'聽答案'),'subtle')}</div>
${m===5?speechStatus:''}
${q.order?`<ol class="bookLines">${orderText(q)}</ol>`:s?`<p>${q.freeStory?'也可以這樣說：':''}${tales[q.scene][3]}</p>`:''}
<details class="observe" ${s||q.lv===2&&m===0||m===5||q.object||speakingWord(q)?'open':''}><summary>家長觀察 <span>選填</span></summary>
${q.object?field('能說出「'+esc(q.object.name)+'」嗎？',chooser('naming',['未觀察','自己說出','提示後說出','還要練習'],q.naming)):''}
${field('孩子怎麼說？',chooser('expression',['未觀察','指圖','單詞','短句','完整句','跟著說'],q.expression))}
${field('說得清楚嗎？',chooser('clear',['未觀察','清楚','部分清楚','還要練習'],q.clear))}
<input id="memo" maxlength="90" value="${esc(q.note)}" aria-label="觀察筆記" placeholder="記下孩子的原話或需要幫忙的地方">
</details>
${rewards.forecast()}
<div class="row foot">${past?'':!s?btn('revert','重新作答','subtle')+(canCheckout(q)&&q.shopDone?btn('checkout','再玩結帳','secondary'):''):btn('revisit','回到圖片','subtle')}${btn('next',acorn+collectLabel(db.run,q),'primary')}</div></section>`
}
function record(withPrize=false,after=null){
stop();
const r=db.run,q=qnow();if(!q?.outcome||q.plus?.active||q.topic==='find3'&&modal.open)return;
let name=q.m===5?q.modelLine:q.recordLabel|| (q.object?q.object.name+' · '+q.answer[0]:q.answer.join('、'));
let k=q.m===1&&q.pair>=16?'1:'+q.pair+':'+name:q.m>=4?[q.m,q.week,q.topic,q.idx,q.item].join(':'):q.m+':'+name;
if(speakingWord(q))k+=':talk';
if(fourTask(q)&&q.trainMode==='open')k+=':open';
if(fourTask(q)&&/雞腿|噴一噴/.test(name))k+=':v2';
if(q.topic==='find3'&&q.trainMode==='closed')k+=':closed';
if(q.topic==='find3'&&q.audioVersion===2)k+=':distance';
if(q.topic==='find3'&&q.audioVersion===3)k+=q.noInterview?':dry':':device';
if(q.topic==='sort'&&q.object?.question)k+=':'+q.object.name;
if(q.m===6&&q.pairVersion)k+=':paired';
if(q.directExtra)k+=':plus';
if(q.freeStory)k+=':open';
if(q.listenSize)k+=':'+q.listenSize;
if(q.ordered)k+=':ordered';
if(q.m===6&&/南瓜|煮一煮/.test(name))k+=':'+name;
const x={session:r.id,skill:skillOf(q),detail:detailText(q)||undefined,ordered:q.ordered||undefined,directExtra:q.directExtra||undefined,planId:r.config.planId||q.planId,...(q.topic==='find3'?{trainMode:q.trainMode==='closed'?'closed':'open'}:fourTask(q)?{trainMode:q.trainMode||'closed'}:q.m===2?{trainMode:q.trainMode||'closed',trainCat:q.trainCat||'全部'}:{}),...(q.m===3?{scene:q.scene,book:bookOf(q.scene),orderSize:q.order?.length,listenSize:q.listenSize,ask:q.ask,freeStory:q.freeStory||undefined}:{}),idx:q.idx,topic:q.topic,item:q.item,week:q.week,oral:q.oral,n:q.n,soundPlace:q.soundPlace,threeVoice:q.threeVoice,date:day(),time:Date.now(),name,k,m:q.m===6?4:q.m,lv:q.lv,type:q.order?modeType(q)+(q.hints?' · 提示後排好':q.tries?' · 再試後排好':' · 自己排好'):modeType(q),outcome:q.outcome,plays:q.plays,slow:q.slow,tries:q.tries,hints:q.hints,expression:q.expression,naming:q.naming,clear:q.clear,note:q.note||'',pair:q.pair,side:q.side,seq:q.m===2?q.answer:null,variant:q.variant||0,reader:q.heardBy?.join('、')||q.currentReader||''};
if(withPrize)rewards.earn(x);
const bonus=withPrize&&q.topic!=='find3'&&bonusKind(r,q);
childMic.clear();db.log.push(x);sync.newLog(x);
sketches.delete(q);
practiceMore(r,q);
r.i++;
const more=r.i<r.qs.length;
if(!more)db.run=null;
save();
const proceed=()=>{if(more)return prepare();if(after)return after();summary(r)};
const awards=()=>x.forestGift?rewards.celebrate(proceed,more?'繼續下一題':after?'換個故事':'查看成果',x):proceed();
if(bonus)return workshop.open(q,awards);
return awards()
}
function summary(r){
const list=db.log.filter(z=>z.session===r.id),n=list.filter(z=>z.outcome==='solo').length;
if(!list.length)return home();
const reviewN=list.filter(x=>x.m!==3&&!['story','solo'].includes(x.outcome)).length;
const next=r.config;
showPage('inner',`${nav()}<main class="panel summary">${bookFilm(r)}<div class="nutsWon" style="flex-wrap:wrap">${list.map(()=>acorn).join('')}</div><h1>收集了 ${list.length} 顆橡實！</h1>
${rewards.link()}
<p>${esc(r.title)} · ${list.length} 題${scoredItem(list[0])?'，首次答對 '+n+' 題':'，故事說完囉！'}</p>
${skillCards(list)}
${reviewN?'<p>需要再練的題目已放進複習背包。</p>':''}
<div class="row">${btn('home','回首頁','secondary')}${!next.directExtra&&[0,2].includes(next.m)&&next.cat&&next.cat!=='全部'&&!next.recorded&&!r.retry?btn('mixNext','接著混合練習','primary'):''}${bookAgain(r)}${!r.retry?btn('again','再玩一回合','primary'):btn('review','複習背包','primary')}</div>
${logRows(list)}<div class="row">${btn('journal',I('book')+'雅文課後練習紀錄','secondary')}${btn('copyRound','複製本回合紀錄','subtle',r.id)}</div></main>`);
cfg=next;playBookFilm(true);
}
function playbackControls(s){
const options=Array.from({length:maxDelaySeconds-defaults.delaySeconds+1},(_,i)=>{
const n=i+defaults.delaySeconds;
const label=n===defaults.delaySeconds?n+' 秒（預設）':n+' 秒';
return `<option value="${n}" ${n===s.delaySeconds?'selected':''}>${label}</option>`
}).join('');
return `<div class="field">
<h3 id="playModeTitle">進入新題目時</h3>
<div role="group" aria-labelledby="playModeTitle">${chooser('autoPlay',[[1,'自動播放'],[0,'手動播放']],+s.autoPlay)}</div>
<div id="autoDelay">
<label for="delaySeconds">每段語音播放前的停頓</label>
<select id="delaySeconds">${options}</select>
</div>
<p class="hint" id="manualHelp" ${s.autoPlay?'hidden':''}>準備好再按「聽題目」或故事提問，按下後開始倒數。</p>
<p class="hint">有圖卡時，等圖片顯示後才開始倒數。重聽、提示、試聽、爸媽錄音和答對鼓勵都會先停頓，連續播放時每段之間也會停頓。</p>
</div>`
}
function systemVoiceOptions(){
const list=voices(),chosen=list.find(v=>v.voiceURI===db.settings.voice);
return '<option value="">自動選擇台灣華語</option>'+
 `<option value="${bankVoice}" ${db.settings.voice===bankVoice?'selected':''}>內建真人備援（逐字播放）</option>`+list.map(v=>
`<option value="${esc(v.voiceURI)}" ${v===chosen?'selected':''}>${esc(v.name)}${v.localService?' · 裝置端':''}</option>`).join('');
}
function voiceHint(){
const v=preferredVoice();
if(db.settings.voice===bankVoice)return '已選擇內建真人備援。內建題目會用真人單音逐字播放，爸媽錄音仍優先。';
if(!v||!window.SpeechSynthesisUtterance||waitingForEngine(v))return '裝置朗讀目前無法使用，內建題目會自動改用真人單音逐字播放。';
return '目前使用 '+v.name+'。';
}
function testBackup(){
 const target=$('#voice');if(!target)return;
 stop();const status=modal.querySelector('.sentenceVoice');if(status)status.textContent='';
 db.settings.voice=bankVoice;target.value=bankVoice;save();
 $('#voiceHint').textContent=voiceHint();
 queueVoice(()=>say(['小松鼠在樹上。'],false,ok=>{
  const status=$('#voiceHint');
  if(status)status.textContent=ok?'試聽完成。已使用內建真人備援，想恢復原聲可選「自動選擇台灣華語」。':'備援音檔未能播放。請確認網路連線，重新整理後再按一次試聽。'
 }))
}
function voiceCheck(i){
const p=pairs[i];
return sidesOf(i).map(side=>btn('testWord',I('sound')+'<span>'+esc(p[side])+'<small>'+esc(readings[p[side]])+'</small></span>','secondary',p[side])).join('')
}
function voicePanel(s){
return `<div class="field"><h3>系統朗讀聲音</h3>
<select aria-label="朗讀聲音" id="voice">${systemVoiceOptions()}</select>
<p class="hint" id="voiceHint" role="status">${esc(voiceHint())}</p>
<div class="row">${voiceComparison()}${btn('backupTest',I('sound')+'改用真人備援並試聽','secondary')}</div>${speechStatus}
<p class="hint">如果聽能有聲音、其他題目沒聲音，請按上方按鈕。會先停頓，再播放「小松鼠在樹上」。備援以真人單音逐字拼讀。</p>
<div role="group" aria-label="朗讀方式">${chooser('clearSpeech',[[1,'清晰朗讀'],[0,'一般朗讀']],+s.clearSpeech)}</div>
<label class="slider">語速 <input id="rate" type="range" min=".6" max="1.2" step=".02" value="${s.rate}"><b id="rateText">${s.rate.toFixed(2)} 倍</b></label>
${field('相似音挑戰・單音長度',chooser('longTone',[[1,'拉長單音'],[0,'原來長度']],+s.longTone))}
<div class="audition"><label for="testPair">試聽相似音</label>
<select id="testPair">${[16,...pairIds.filter(i=>i!==16)].map(i=>`<option value="${i}">${esc(pairTitle(i))}</option>`).join('')}</select>
<div class="listenPair" id="testWords">${voiceCheck(16)}</div>
<div class="row">${btn('compare',I('ear')+'連續試聽','secondary')}${btn('test','試聽短句','subtle')}</div>
<p class="hint">可在這裡試聽所選聲音。拉長單音也適用於相似音挑戰的爸媽錄音，只調整播放速度，原始錄音會保留。</p></div></div>`
}
function refreshVoices(){
unavailableVoice=null;
if(!modal.open||!$('#voice'))return;
$('#voice').innerHTML=systemVoiceOptions();
$('#voiceHint').textContent=voiceHint();
}
function settings(){
const s=db.settings;
if(!modal.open)resumeAfterSettings=!!leadIn;
popup(I('gear')+'練習設定',`${playbackControls(s)}<div class="row">${sync.badge('secondary syncButton')}</div>${family.menu()}${voicePanel(s)}
${field('圖卡下方顯示文字',chooser('labels',[[1,'顯示'],[0,'隱藏']],+s.labels))}
${field('聽聽猜猜開放式使用語音辨識',Rec?chooser('mic',[[0,'關閉'],[1,'允許按鍵收音']],+s.mic):'<p>目前瀏覽器沒有支援語音辨識，仍可由家長確認答案。</p>')}
<p class="hint">預設關閉。啟用後仍須按下「按一下說答案」才會收音。瀏覽器可能將聲音送至語音服務處理。語音辨識的作答不會存成錄音或文字，由家長確認答案。「錄下我的聲音」是獨立功能，只暫留本題，換題或回首頁就清除，不會上傳或同步。${localPrivacy}</p>
<details><summary>玩法、紀錄與隱私</summary>
<p>建議使用 Safari 或 Chrome 開啟遊戲。在安靜的地方試聽，調整到舒服的音量。裝置無法朗讀時會自動使用內建真人單音。自訂題目若含有未收錄的字，請改用爸媽錄音或家長代讀。答題不限時間，每完成一題可收一顆橡實。點首頁的橡實查看兩條進度。收下第 10、25、40、55 顆時各看一部隨機短片，之後每增加 20 顆再看一部。第 20、50 顆時各玩一局，之後每增加 50 顆再玩一局。達標時限當次使用，跳過、離開或重新整理就會結束。橡實總數會隨練習紀錄同步。</p>
<p>點首頁的橡實就能翻閱徽章冊。集到 10、25、50、75、100 顆時各拿一枚徽章，之後每 50 顆再拿一枚。每冊有 25 枚，集滿後就能收集新配色的下一冊。翻閱徽章冊不會消耗橡實，也不會重開短片或遊戲。</p>
<p>備援單音取自 <a href="https://github.com/hugolpz/audio-cmn/" target="_blank" rel="noopener noreferrer">Audio-CMN</a>（2015），Chen Wang、Hugo Pierre Lopez。音檔經剪輯、音量調整及合併，以 <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a> 分享。<a href="mandarin-credits.txt" target="_blank" rel="noopener noreferrer">錄音來源與授權</a></p>
<p>專心聽挑戰的「${pairedActionsTitle}」練習採用等音量。「幫我找三樣」採用訪談 1 公尺、指令 2 公尺，單機模擬時指令低約 6 分貝。相似音挑戰只顯示同組的圖卡，兩個音就二選一，三個音就三選一。每題獨立抽答案，可以連續出現同一個音。注音和聲調完全相同的詞不會一起出現。聽聽猜猜、本週詞彙和句型的選擇題每題有 3 張圖卡。本週聽能分名詞和動詞兩排，每排 5 張，各選 2 張，順序不限。記憶小火車的閉鎖式先看圖再聽題，開放式聽完才出現圖卡。只要找齊聽到的圖卡就答對，順序不限。圖卡數是答案數乘以 2 再加 1。每題第一次聽完就答對才計入首次答對。重聽、慢聽、提示或再試後答對會另外統計。多次嘗試後可以一起看答案。</p>
<p>開啟家庭同步後，資料會先在裝置上加密，再傳送到雲端。清除瀏覽器資料會移除本機檔案及配對碼。請先備份配對碼，可在紀錄頁匯出學習紀錄。這是親子練習遊戲，分數不能用於評估聽力或診斷發音問題。</p></details>
<div class="cta">${btn('close','完成','primary')}</div>`);
}
function review(){
const rs=reviews().sort((a,b)=>a.r.time-b.r.time);
popup(I('bag')+'複習背包',`<p>重聽、使用提示或需要再練的題目會放進背包。理解和表達分開累積，同一種練習連續在三個不同日子首次答對，就會移出。中途需要協助時，從頭累積。</p>
${rs.length?`<div class="reviewList">${rs.map(({r,days},i)=>btn('oneReview',`<span><b>${esc(placeLabel(r))}</b><small>${modes[gameOf(r)]} · ${skillTitle(r)} · ${r.date.slice(5)}</small></span><strong>${days.length} / 3 天</strong>`,'rev',i)).join('')}</div>
<div class="cta">${btn('reviewGo',I('play')+'複習 '+Math.min(rs.length,5)+' 題','primary')}</div>`:'<div class="empty">'+I('bag')+'<b>目前沒有待複習的題目</b>先選一個遊戲玩玩看吧！</div>'}`);
cfg={rs};
}
const stamps=['🎁','🚀','🦋','🍪','🍓','🚗','🧸','🪁','🐈','🐕','👕','🌈','🥣','🌻','🎒','🦕','🍊','🍱','🐿️','📚'];
let stamp=stamps[0],editIdx=-1;
function custom(idx=-1){
editIdx=idx;const w=db.user[idx];stamp=w?.art||stamps[0];
popup(I('cards')+'自訂題庫',`<p class="hint">把家裡熟悉的東西加進「聽聽猜猜」。請使用物品名稱，避免填寫個人資料。</p><form id="custom">
<label>答案<input name="word" required maxlength="12" placeholder="例如，橡果" value="${esc(w?.name)}"></label>
<h3>圖卡</h3><div class="stamps">${stamps.map(a=>btn('stamp',a,a===stamp?'active':'',a,`aria-label="選擇 ${a}"`)).join('')}</div>
${[0,1,2,3].map((x)=>`<label>線索 ${x+1}${x>=2?'（選填）':''}<input name="c${x}" ${x<2?'required':''} maxlength="38" value="${esc(w?.clues[x])}" placeholder="${['他長在樹上','他戴著小帽子','他是小松鼠的食物','他是橡樹的果實'][x]}"></label>`).join('')}
<button type="submit" class="primary">${w?'儲存修改':'加入題庫'}</button></form>
${db.user.length?`<h3>我的題目 · ${db.user.length} 題</h3>${db.user.map((a,i)=>`<div class="entry"><b>${esc(a.art)} ${esc(a.name)}</b>${btn('edit','編輯','subtle',i)}${btn('delete','移除','subtle',i)}</div>`).join('')}<div class="cta">${btn('playCustom','練習我的題目','primary')}</div>`:''}`);
}
document.addEventListener('submit',e=>{
if(e.target.id!=='custom')return;e.preventDefault();
if(db.run&&editIdx>=0)return toast('請先完成或結束目前回合，再修改舊題。');
let f=new FormData(e.target),name=f.get('word').trim(),clues=[0,1,2,3].map(i=>f.get('c'+i).trim()).filter(Boolean);
if(!name||new Set(clues).size<2)return toast('請填答案和至少兩句不同的線索。');
if(bank().some(w=>w.name===name&&w!==db.user[editIdx]))return toast('已有這個答案，請換一個。');
let obj={name,art:stamp,clues:[...new Set(clues)],cat:'我的題目'};
sync.changeWord(db.user[editIdx],obj);
if(editIdx===-1)db.user.push(obj);else db.user[editIdx]=obj;
save();custom();toast('題目已儲存');modal.scrollTop=modal.scrollHeight;
});
function logRows(list){
return `<div class="rows">${list.map(x=>`<div class="logrow"><b>${esc(placeLabel(x))}</b><strong>${skillTitle(x)} · ${resultText(x)}</strong><span>${esc([x.date,modes[gameOf(x)],lessonOrigin(x)?'課程 '+lessonOrigin(x):'',x.type,x.reader?'出題聲音 '+x.reader:'',x.plays>1?'重聽 '+(x.plays-1)+' 次':'',x.slow?'慢聽':'',x.tries?'再試 '+x.tries+' 次':'',x.hints?'提示 '+x.hints+' 次':'',x.naming&&x.naming!=='未觀察'?'物品命名 '+x.naming:'',x.expression==='未觀察'?'':x.expression,x.clear==='未觀察'?'':x.clear].filter(Boolean).join(' · '))}</span>${x.detail?'<p>'+esc(x.detail)+'</p>':''}${x.note?`<p>${esc(x.note)}</p>`:''}</div>`).join('')}</div>`
}
function daysBack(n){let d=new Date();d.setDate(d.getDate()-n);return day(d)}
function filtered(){return db.log.filter(x=>x.date>=daysBack(period-1)&&(repFilter<0||gameOf(x)===repFilter)&&(repSkill==='all'||skillOf(x)===repSkill))}
function report(){
let list=filtered(),score=list.filter(scoredItem),observed=list.filter(x=>x.clear&&x.clear!=='未觀察'),n=score.filter(x=>x.outcome==='solo').length;
let bars=Array.from({length:period},(_,i)=>{
let d=daysBack(period-1-i),sub=score.filter(x=>x.date===d),a=sub.filter(x=>x.outcome==='solo').length,total=sub.length;
return `<div class="bar" aria-label="${d} 首次答對 ${a} 題，共 ${total} 題" title="${d}　${a}/${total}"><small>${period===7&&total?Math.round(a/total*100)+'%':''}</small><div class="stick"><i style="height:${total?a/total*100:0}%" class="${total?'has':''}"></i></div><small>${period===7?d.slice(5).replace('-','/'):i%7===0?d.slice(-2):''}</small></div>`
}).join('');
const tagStats=(k)=>[...new Set(list.map(x=>x[k]))].filter(a=>a&&a!=='未觀察').map(a=>`${a} ${list.filter(x=>x[k]===a).length} 題`).join('、')||'尚無觀察';
popup(I('chart')+'練習紀錄',`<div class="row left">${btn('journal',I('book')+'雅文課後練習紀錄','secondary')}${chooser('period',[[7,'近 7 天'],[14,'近 14 天'],[30,'近 30 天']],period)}</div>
${field('練習能力',chooser('repSkill',[['all','全部能力'],['listen','理解'],['speak','表達'],['order','排序']],repSkill))}
${field('篩選遊戲',chooser('filter',[[-1,'全部'],...modes.map((a,i)=>[i,a])],repFilter))}
${!list.length?`<div class="empty">${I('chart')}<b>這段時間沒有符合條件的紀錄</b>可以更換篩選條件，或收下橡實後再查看。</div>`:`<div class="numbers"><div><b>${list.length}</b>完成題數</div><div><b>${score.length?n+'/'+score.length:'—'}</b>首次答對</div><div><b>${observed.length}</b>清晰度觀察</div></div>
${skillCards(list)}${repSkill==='all'?itemComparison(list):''}
${score.length?`<h3>每天首次答對率</h3><div class="bars range${period}">${bars}</div>
<p class="hint">綠色高度代表首次答對率，底部橘點代表 0%，空白為沒有計分題。聽故事問答計入答對率，看圖表達和排序只記完成次數。</p>
<p>重聽後答對 ${score.filter(x=>x.outcome==='repeat').length} 題 · 提示或再試後答對 ${score.filter(x=>x.outcome==='help').length} 題 · 一起練習 ${score.filter(x=>x.outcome==='learn').length} 題</p>`:''}
${list.some(x=>x.naming)?`<h3>物品命名</h3><p>${esc(tagStats('naming'))}</p>`:''}<h3>口語表達</h3><p>${esc(tagStats('expression'))}</p><h3>發音清晰度</h3><p>${esc(tagStats('clear'))}</p>
<div class="row">${btn('copy','複製給老師','primary')}${btn('csv','匯出 CSV','secondary')}</div>
<details><summary>查看逐題紀錄（${list.length}）</summary>${logRows(list.slice().reverse())}</details>`}
${db.log.length?`<div class="row">${btn('allCsv','匯出所有紀錄','subtle')}${btn('clear','清除練習紀錄','subtle')}</div>`:''}
<p class="hint">只計入收下橡實的題目。${localPrivacy}複製後需自行貼給老師。</p>`,'report');
}
function sheet(list){
return [['日期','時間','遊戲','題目','方式','出題聲音','結果','重聽次數','慢聽','再試次數','額外提示','口語表達','發音清晰度','觀察筆記','物品命名','練習能力','課程週次（週一）','延伸練習與分階段表現'],...list.map(r=>[r.date,new Date(r.time).toLocaleTimeString('zh-TW',{hour12:false}),modes[gameOf(r)],placeLabel(r),r.type,r.reader||'',resultText(r),Math.max(0,r.plays-1),r.slow?'有':'無',r.tries,r.hints,r.expression,r.clear,r.note,r.naming||'',skillTitle(r),lessonOrigin(r),r.detail||''])];
}
function csv(list){
const quote=c=>'"'+String(c).replace(/^([\s]*[=+@\-])/,'’$1').replace(/"/g,'""')+'"';
let s=sheet(list).map(a=>a.map(quote).join(',')).join('\r\n');
let a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff',s],{type:'text/csv;charset=utf-8'}));a.download='聽聽森林_'+day()+'.csv';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),2000)
}
async function copy(list){
let scores=list.filter(scoredItem),n=scores.filter(x=>x.outcome==='solo').length;
const txt=['【聽聽森林・親子練習】',list[0].date+' 至 '+list.at(-1).date+'　共 '+list.length+' 題',scores.length?'首次答對 '+n+'/'+scores.length+' 題（看圖表達與排序不計）':'看圖說故事',...skillBreakdown(list).filter(x=>x.count).map(x=>x.label+' '+x.count+' 題，'+x.detail),...list.map(r=>[r.date,modes[gameOf(r)],skillTitle(r),placeLabel(r),r.type,r.reader||'',resultText(r),r.naming&&r.naming!=='未觀察'?'物品命名 '+r.naming:'',r.expression==='未觀察'?'':r.expression,r.clear==='未觀察'?'':r.clear,r.detail,r.note].filter(Boolean).join(' · '))].join('\n');
try{await navigator.clipboard.writeText(txt);toast('已複製，可貼給老師。')}catch{popup('複製練習紀錄',`<p>請選取下方文字複製。</p><textarea readonly rows="10">${esc(txt)}</textarea>`);modal.querySelector('textarea').select()}
}
function startReview(rs){
const active=rs.filter(x=>playableQuestion(x.r)&&(x.r.m||findWord(x.r.name)));
if(!active.length)return review();
newRun({m:0,count:active.length,level:'0'},active)
}
function pick(b,v){
const [k,x]=v.split('|'),q=qnow();
if(k==='period'){period=+x;return report()}
if(k==='filter'){repFilter=+x;return report()}
if(k==='repSkill'){repSkill=x;return report()}
if(k==='expression'||k==='clear'||k==='naming'){
q[k]=x;save();
}else if(k==='mic'||k==='labels'||k==='autoPlay'||k==='clearSpeech'||k==='longTone'){
const on=x==='1';
if(k==='clearSpeech'||k==='longTone')stop();
if(k==='autoPlay'){
if(on!==db.settings.autoPlay)resumeAfterSettings=on;
$('#manualHelp').hidden=on;
}
db.settings[k]=on;save();
}else{
return changeField(k,x);
}
for(let o of b.parentElement.children){o.classList.toggle('active',o===b);o.setAttribute('aria-pressed',o===b)}
}
document.addEventListener('change',e=>{
if(e.target.id==='testPair'){stop();$('#testWords').innerHTML=voiceCheck(+e.target.value);return}
if(e.target.id==='voice'){stop();const status=modal.querySelector('.sentenceVoice');if(status)status.textContent='';pinnedVoice=null;unavailableVoice=null;primed=false;db.settings.voice=e.target.value;save();$('#voiceHint').textContent=voiceHint();return}
if(e.target.id!=='delaySeconds')return;
const seconds=Number(e.target.value);
if(!validDelay(seconds)||seconds===db.settings.delaySeconds)return;
db.settings.delaySeconds=seconds;resumeAfterSettings=true;save()
});
document.addEventListener('input',e=>{
const el=e.target;
if(el.id==='rate'){db.settings.rate=+el.value;$('#rateText').textContent=(+el.value).toFixed(2)+' 倍';save()}
if(el.id==='memo'&&qnow()){qnow().note=el.value;save()}
});
document.addEventListener('click',e=>{
const b=e.target.closest('button[data-a]');if(!b||b.disabled)return;
const a=b.dataset.a,v=b.dataset.v,q=qnow();
if(a==='childMic')return childMic.action(q,v);
if(a==='dialogMic')return dialogMic.action(dialogItem,v);
if((childMic.busy()||dialogMic.busy())&&!['home','close','backSetup'].includes(a))return toast('請先停止或取消錄音，再繼續遊戲。');
if(e.isTrusted&&/^(?:listenBook|freeHint|listen|slow|test|testThree|testDry|hearModel|compareSentences|sample|go|again|next)$/.test(a))unavailableVoice=null;
if(e.isTrusted&&a==='requestAgain'&&q?.topic==='find3')babble.primePlayer();
if(e.isTrusted&&(/^(?:testThree|testDry|levelRef|interview)$/.test(a)||q?.topic==='find3'&&/^(?:listen|slow|next|resume|sample)$/.test(a)))babble.primePlayer();
const fixedAudio=q?.topic==='find3'||(cfg?.topic==='find3'&&['go','again','replace'].includes(a));
if(e.isTrusted&&!fixedAudio&&!primed&&/^(?:compareSentences|go|again|quick|resume|replace|setup|lesson|settings|listenBook|freeHint|openBook|randomBook|reviewGo|oneReview|listen|slow|test|testWord|compare|hearModel|prompt|example|askWord|sample|orderListen|orderTell|orderLine|playCustom|startRecordedTrain|familySingle|familyRound|familyBoth|next)$/.test(a))primeSpeech();
if(sync.click(a,v)||family.click(a,v))return;
if(a.startsWith('order'))return arrange(q,a,v);
if(winterDeck(q)&&!q.plays&&['right','wrong','assistRight','reveal'].includes(a))return;
switch(a){
case 'pairBack':if(q.m===6&&!q.outcome&&q.stage==null&&!speaking){q.selected.pop();paintPair(q)}return;
case 'askAgain':return speakExtra(pairPrompt(q));
case 'pairJudge':return judgeStep(q,v);
case 'pairResult':return completeStep(q,v);
case 'pairRetry':if(+v===q.stage&&modal.open){q['retry'+v]=true;q.tries++;save();close();play()}return;
case 'clarify':return askRepeat();
case 'requestAgain':return requestAgain(q,v);
case 'plusStart':return startExtra(q);
case 'plusAct':return handleExtra(q,v);
case 'journal':return journal.open();
case 'journalAct':return journal.action(v);
case 'home':return home();
case 'close':return close();
case 'resume':return enterQuestion();
case 'discard':return popup('結束這回合？',`<p>已收下的橡實和紀錄都會保留，尚未完成的題目將不會計入。</p><div class="row">${btn('close','取消','secondary')}${btn('end','結束回合','primary')}</div>`);
case 'end':db.run=null;save();return home();
case 'replace':db.run=null;return newRun(...pending);
case 'setup':return seriesGames.includes(+v)?seriesMenu(+v):setup(+v);
case 'seriesMode':{const [game,mode]=v.split('|');return seriesMenu(+game,mode==='more')}
case 'series':return seriesMenu(+v,!modal.classList.contains('seriesBook')&&cfg?.game===+v&&morePractice(cfg));
case 'seriesPick':return openSeries(v,'',b.dataset.more==='1');
case 'seriesMix':return setup(5,false,null,{id:'mix',detail:{pattern:'mix'}},b.dataset.more==='1');
case 'lesson':return openLesson(v);
case 'weekMenu':return weekMenu(v);
case 'winterPick':return winterPick(q,+v);
case 'winterCheck':return checkWinter(q);
case 'levelRef':return queueVoice(()=>babble.room(true),'播放參考音');
case 'testThree':return modelThree();
case 'testDry':return modelThree(true);
case 'shopPay':case 'shopWrap':case 'movePiece':return workshop.take(+v,b);
case 'interview':return queueVoice(()=>babble.room(),'播放訪談');
case 'stopInterview':stop();if($('#audioStatus'))$('#audioStatus').textContent='已停止播放。';return;
case 'history':return seriesBook();
case 'weeks':return lessonBook();
case 'lastWeek':return lessonBook(true);
case 'bookMode':
 if(cfg.bookMode!==v&&cfg.length!==6){
  if(['read','open'].includes(v))cfg.length=4;
  else if(!bookHasOrder(cfg))cfg.length=3
 }
 cfg.bookMode=v;return bookShelf();

case 'bookSize':cfg.listenSize=+v;return bookShelf();
case 'listenBook':return hearBook(q,v,db.settings.autoPlay&&!q.ask&&!q.told);
case 'stopBook':return stop();
case 'bookParent':return readBook(q);
case 'bookRead':return heardBook(q,v==='text','家長代讀');
case 'bookCheck':return bookCheck(q);
case 'bookResult':return bookResult(q,v);
case 'bookMoviePlay':return playBookFilm();
case 'freeHint':if(!q?.freeStory||q.outcome)return;q.hints++;save();play();return speakExtra(v);
case 'bookLength':cfg.length=+v;return bookShelf();
case 'openBook':return openBook(+v);
case 'nextOrder':return anotherOrder(q);
case 'randomBook':return pickBook();
case 'bookChoose':cfg={...cfg,m:3,bookMode:cfg.bookMode||'read',length:cfg.length||3};return bookShelf();
case 'bookSwitch':{const [book,mode]=v.split('|');cfg={m:3,bookMode:mode,length:cfg.length||3};return openBook(+book)}
case 'sceneFocus':if(cfg.series)cfg.series='context';cfg.topic='context';cfg.focus=+v;cfg.n=1;cfg.sets=1;return setup(4,true);
case 'askWord':return askWord(q,+v);
case 'sketch':return sketch(q);
case 'atlas':return libraryOf(cfg.topic);
case 'unitGuide':return unitGuide();
case 'sentenceGuide':return sentenceGuide();
case 'compareSentences':return previewWords([stems[1].example,causes[0].example]);
case 'sentenceFocus':cfg.focus=+v;cfg.count=1;return setup(5,true);
case 'unitFocus':if(morePractice(cfg))cfg.practiceCount=1;cfg.range=+v<16?'focus':'more';cfg.focus=+v;cfg.n=1;cfg.sets=1;return setup(4,true);
case 'importCrowd':return $('#crowdFile').click();
case 'clearCrowd':return babble.clear();
case 'testClean':case 'testMix':return queueVoice(()=>babble.start({idx:previewIndex(cfg)},a==='testClean',true));
case 'focusThis':cfg.focus=+v;cfg.focusItem=-1;cfg.n=1;cfg.sets=1;return setup(cfg.m,true);
case 'backSetup':return setup(cfg.m,true);
case 'hearModel':return previewWords([v]);
case 'familiar':{
q.hints++;save();
return popup('先認識這些圖卡',`<p>選一張圖試聽。這題會記為使用提示。</p><div class="soundDemo">${q.opts.map(([w,a])=>btn('testWord',pic(a)+'<b>'+esc(w)+'</b><small>'+esc(readings[w])+'</small><small>'+esc(meanings[w]||w)+'</small>','soundTile',w)).join('')}</div><div class="cta">${btn('resume','回到題目','primary')}</div>`)
}
case 'pick':return pick(b,v);
case 'quick':return newRun({m:0,count:5,level:'0',cat:'全部',quick:true});
case 'go':return newRun(practiceConfig(cfg));
case 'again':return newRun(cfg);
case 'mixNext':return newRun({...cfg,cat:'全部',focusWord:''});
case 'startRecordedTrain':return newRun({...cfg,trainMode:v});
case 'listen':if(leadIn)return pausePreview();
 if(q&&openTrain(q)&&q.cardsReady&&winterDeck(q)){q.cardsReady=false;save();play()}
 return queueVoice(()=>hear());
case 'pauseStory':return pausePreview();
case 'retryPics':return enterQuestion();
case 'slow':if(leadIn)return;
 if(q&&openTrain(q)&&q.cardsReady&&winterDeck(q)){q.cardsReady=false;save();play()}
 return queueVoice(()=>hear(true));
case 'choose':return choose(+v);
case 'undoSel':if(q?.topic==='find3'&&(speaking||voiceWait))return;q.selected.pop();save();return play();
case 'hint':return extra();
case 'picture':q.picture=true;q.hints++;save();return play();
case 'parent':return parent();
case 'read':q.interviewError=false;
 if(openTrain(q))q.cardsReady=true;q.plays++;q.manual=false;q.currentReader='家長代讀';family.remember(q,'家長代讀');save();return play();
case 'judge':return judge();
case 'right':return finish();
case 'assistRight':q.hints++;return finish();
case 'wrong':return miss();
case 'reveal':if(!waitingForWords(q))return finish(true);return;
case 'mic':return mic();
case 'prompt':if(leadIn)return;return queueVoice(()=>{q.hints++;save();family.storyVoice(q,+v)});
case 'example':if(leadIn)return;q.model=true;q.hints++;save();play();return queueVoice(()=>family.storyVoice(q,3));
case 'storyDone':if(q?.listenSize||q?.order&&!q.solved)return;return finish();
case 'sample':return queueVoice(()=>q.topic==='find3'?babble.three(q,false,'sample'):q.m===6?babble.start(q,true):q.order?narrate(q):family.answer(q));
case 'checkout':return openCheckout(q);
case 'next':if(q?.topic==='find3'&&bonusKind(db.run,q)==='find3')return openCheckout(q);
 return record(true);
case 'prizes':return rewards.hub();
case 'medalPage':return rewards.turnPage(+v);
case 'arcadeStart':return rewards.start(+v);
case 'arcadePlay':return rewards.playFilm(+v);
case 'arcadeTap':return rewards.tap(v);
case 'revert':if(q.m===6)childMic.clear();resetExtras(q);if(q.topic==='find3')delete q.shopDone;if(openTrain(q))q.cardsReady=false;q.outcome=null;q.hints++;q.selected=[];q.miss=false;save();return play();
case 'revisit':q.outcome=null;if(q.recall){q.solved=false;q.selected=[];q.pile=scrambled(q.order,q.pile);delete q.plusResult}save();return play();
case 'settings':return settings();
case 'backupTest':return testBackup();
case 'test':return readTest('小松鼠在樹上。','牠正在吃橡果。');
case 'soundPick':return toggleSound(+v);
case 'clearSounds':return toggleSound(null);
case 'testWord':return readTest(v);
case 'compare':{const p=pairs[+$('#testPair').value];if(distinctPair(p))return readTest(...sidesOf(+$('#testPair').value).map(j=>p[j]));return}
case 'custom':return custom();
case 'edit':return custom(+v);
case 'stamp':stamp=v;for(const i of b.parentElement.children)i.classList.toggle('active',i===b);return;
case 'delete':if(db.run)return toast('請先結束目前回合，再移除題目。');return popup('移除這一題？',`<p>${esc(db.user[+v].name)} 將從自訂題庫移除，過去的練習紀錄會保留。${sync.warning()}</p><div class="row">${btn('custom','取消','secondary')}${btn('remove','確認移除','primary',v)}</div>`);
case 'remove':{sync.changeWord(db.user[+v],null);db.user.splice(+v,1);save();home();return custom()}
case 'playCustom':return newRun({m:0,n:Math.min(db.user.length,3),sets:1,level:'0',cat:'我的題目'});
case 'report':return report();
case 'review':return review();
case 'oneReview':return startReview([cfg.rs[+v]]);
case 'reviewGo':return startReview(cfg.rs.slice(0,5));
case 'copyRound':return copy(db.log.filter(x=>x.session===+v));
case 'copy':return copy(filtered());
case 'csv':return csv(filtered());
case 'allCsv':return csv(db.log);
case 'clear':return popup('清除所有練習紀錄？',`<p>橡實、已解鎖的獎勵、複習進度及本次回合都會清除，無法復原。自訂題目與語音設定會保留。${sync.warning()}</p><div class="row">${btn('report','保留紀錄','secondary')}${btn('erase','確認清除','danger')}</div>`);
case 'erase':childMic.clear();db.log=[];db.run=null;sync.clearProgress();save();return home();
}
});
document.addEventListener('visibilitychange',()=>{
 if(document.hidden){
  resumePreview=leadIn&&{q:leadIn.q,auto:leadIn.auto};
  family.interrupt();stop()
 }else{
  const paused=resumePreview;resumePreview=null;
  if(paused&&paused.q===qnow()&&screen==='inner'&&!modal.open)enterQuestion(paused.auto)
 }
});
'use strict';
const family=(()=>{
const titles={system:'系統',dad:'爸爸',mom:'媽媽',both:'爸媽輪流'};
const names=['聽聽猜猜','相似音','記憶火車','說故事','詞彙','句型','聽能','心情'];
const slot=(person,item)=>person+'|'+item;
const clueId=w=>'clue:'+JSON.stringify([w.name,...w.clues.slice(0,4)]);
const wordId=n=>'word:'+n;
const lessonId=(q,legacy=false)=>{
 const id=[q.week,q.m,q.topic,q.idx,q.item,q.cues];
 if(!legacy&&q.topic==='unit'&&units[q.idx]?.unit==='艘')id.push('sao1');
 return 'week:'+JSON.stringify(id)
};
const storyId=(i,j)=>'story:'+(i<4&&j<4?'':'b'+i+'-'+j+':')+tales[i][j];
let library,ids=new Set(),ready=false,failed=false;
let pane=null,session=null,sequence=0,active=null,media=null,preview=null,previewBuffer=false;
let prepared=new Map();
const source=()=>db.settings.reader||'system';
const validSpeaker=person=>person==='dad'||person==='mom';
const count=person=>Array.from(ids).filter(k=>k.startsWith(person+'|')).length;
const preferred=()=>source()==='mom'?'mom':'dad';
const has=(person,item)=>ids.has(slot(person,item));
function archivedClues(){
const keep=new Map();
for(const k of ids){
if(!/^(dad|mom)\|clue:/.test(k))continue;
const id=k.slice(4);
try{
const [name,...clues]=JSON.parse(id.slice(5));
const w=words.find(v=>v.name===name);
if(!w||id===clueId(w)||!clues.length||!clues.every(s=>typeof s==='string'))continue;
keep.set(id,{id,name:name+'（舊版）',word:name,art:w.art,lines:clues,group:'舊版線索',frozen:{...w,clues}})
}catch{}
}
return [...keep.values()]
}
function orphanList(){
const currentClues=new Set([...bank().map(clueId),...archivedClues().map(it=>it.id)]);
return [...ids].filter(k=>k.startsWith('dad|clue:')||k.startsWith('mom|clue:')).filter(k=>!currentClues.has(k.slice(4)))
}
function connect(){
return new Promise((resolve,reject)=>{
const req=indexedDB.open('listen-forest-parents'+deviceSuffix,1);
req.onupgradeneeded=()=>req.result.createObjectStore('clips');
req.onerror=()=>reject(req.error);req.onblocked=()=>reject(new Error('無法開啟錄音庫'));
req.onsuccess=()=>{library=req.result;library.onversionchange=()=>{library.close();failed=true};resolve()};
});
}
function query(op,key,value){
return new Promise((resolve,reject)=>{
const t=library.transaction('clips',op==='get'||op==='getAllKeys'?'readonly':'readwrite');
const store=t.objectStore('clips');
const req=op==='put'?store.put(value,key):op==='getAllKeys'?store.getAllKeys():store[op](key);
t.oncomplete=()=>resolve(req.result);
t.onabort=t.onerror=()=>reject(t.error||new Error('讀寫失敗'));
})
}
const loaded=(async()=>{
try{await connect();ids=new Set(await query('getAllKeys'))}
catch{failed=true}
finally{ready=true}
})();
function menu(){
return field('出題聲音',`<div class="opts">${Object.entries(titles).map(([k,n])=>btn('reader',n,source()===k?'active':'',k,'aria-pressed="'+(source()===k)+'"')).join('')}</div>
<p class="hint">爸媽輪流會逐題切換，缺少錄音時會先找另一位的聲音。沒有合適的錄音時改用系統朗讀。</p>
<div class="row">${btn('studio',I('mic')+'爸媽錄音','secondary')}</div>`)
}
function keyList(q,part){
if(q.m>=4)return [lessonId(q)];
if(q.m===3)return [storyId(q.scene,part||1)];
if(q.m===0&&part!=='answer')return [clueId(questionWord(q))];
return q.answer.map(wordId)
}
function plan(q,part){
const pref=source(),index=db.run?.i||0;
if(pref==='system'||!ready||failed)return null;
const people=pref==='both'?(index%2?['mom','dad']:['dad','mom']):[pref];
const need=keyList(q,part);
const person=people.find(p=>need.every(key=>has(p,key)));
return person?{person,keys:need.map(k=>slot(person,k))}:null
}
function shownCues(q){
return q.m===0&&plan(q)?questionWord(q).clues.slice(0,4):q.cues
}
function remember(q,name){
if(!q.heardBy)q.heardBy=[];
if(!q.heardBy.includes(name))q.heardBy.push(name);
save();
}
function label(q){
if(q.topic==='find3')return '<span class="voiceTag">'+I('sound')+(q.soundPlace==='mixed'?'內建合音 · 單人訪談＋指令':'內建指令 · iPad')+'</span>';
if(q.m===6)return '<span class="voiceTag">'+I('sound')+(titles[plan(q)?.person]||'內建華語')+' ＋ 背景人聲</span>';
if(source()==='system')return '';
const p=plan(q),s=q.m===3?(source()==='both'?'爸媽輪流':titles[source()]+'優先'):p?titles[p.person]+'的錄音':'這題用系統朗讀';
return `<span class="voiceTag">${I('sound')}${s}</span>`
}
function fetchURL(k){
if(!prepared.has(k)){
const entry={};
entry.pending=query('get',k).then(data=>{
if(!data||prepared.get(k)!==entry)return '';
entry.url=URL.createObjectURL(new Blob([data.bytes],{type:data.type}));
return entry.url;
}).catch(()=>'');
prepared.set(k,entry)
}
return prepared.get(k)
}
function forget(k){
const f=prepared.get(k);if(f?.url)URL.revokeObjectURL(f.url);prepared.delete(k)
}
function prime(q){
if(q.listenSize||q.m===6||q.topic==='find3')return;
if(!ready){loaded.then(()=>{if(q===qnow()&&screen==='inner'&&!modal.open&&!speaking){if(leadIn||voiceWait)prime(q);else play()}});return}
const parts=q.order?[4]:q.m===3?[1,2,3]:[undefined,'answer'],needed=new Set(parts.flatMap(part=>plan(q,part)?.keys||[]));
for(const k of prepared.keys())if(!needed.has(k))forget(k);
for(const k of needed)fetchURL(k);
}
function halt(){
sequence++;
if(active){clearTimeout(active.timeout);active=null}
if(media){
media.onended=media.onerror=media.onplaying=null;media.pause();media.removeAttribute('src');media.load();media=null
}
preview?.pause();
if(previewBuffer){
 previewBuffer=false;
 if($('#clipSeek'))$('#clipSeek').disabled=!Number.isFinite(preview.duration)
}
if(preview&&$('#clipPlay'))$('#clipPlay').textContent='播放';
}
function speak(q,lines,slow,done,part){
stop();
const p=plan(q,part),mark=part!=='answer';
function useSystem(){
if(mark)q.currentReader='系統';
say(lines,slow,ok=>{if(ok&&mark)remember(q,'系統');done(ok)},q.m===1,true);

}
if(!p)return useSystem();
const ticket=sequence,clips=p.keys.map(fetchURL);
let i=0;
active={};media=new Audio();media.preload='auto';
speaking=true;document.body.classList.add('talking');
if(mark)q.currentReader=titles[p.person];
const fail=error=>{
if(ticket!==sequence)return;
halt();speaking=false;document.body.classList.remove('talking');
toast('這段錄音暫時無法播放，改用朗讀或備援語音。');useSystem()
};
function next(){
if(ticket!==sequence)return;
const clip=clips[i++];
function start(url){
if(ticket!==sequence)return;
if(!url)return fail();
media.onended=()=>{
if(ticket!==sequence)return;
clearTimeout(active.timeout);
if(i<clips.length){waitForVoice(next,'繼續聽');return}
halt();speaking=false;document.body.classList.remove('talking');
if(mark)remember(q,titles[p.person]);
done(true)
};
media.onerror=fail;
active.timeout=setTimeout(fail,50000);
media.defaultPlaybackRate=q.m===1&&stretchTone(lines[0])?(slow ? .58 : .72):(slow ? .8 : 1);
media.src=url;media.preservesPitch=true;if('webkitPreservesPitch' in media)media.webkitPreservesPitch=true;media.playbackRate=media.defaultPlaybackRate;
const blocked=error=>{
 if(ticket!==sequence)return;
 if(error?.name!=='NotAllowedError')return fail(error);
 // Keep the original voice on tablets that require a user gesture for HTML audio.
 const key=p.keys[i-1],ended=media.onended;
 media.onended=media.onerror=null;
 babble.playShort(()=>query('get',key).then(r=>r.bytes),slow,ok=>{
  if(ticket===sequence){if(ok)ended();else fail(error)}
 })
};
try{const promise=media.play();promise?.catch(blocked)}catch(error){blocked(error)}
}
if(clip.url)start(clip.url);else clip.pending.then(start)
}
next();
}
function storyVoice(q,j){
speak(q,[tales[q.scene][j]],false,ok=>{if(!ok)toast(q.order?q.cues[0]:'請家長朗讀畫面上的句子。')},j)
}
function answer(q){
if(q.m===3)return storyVoice(q,3);
if(q.m>=4)return say([q.modelLine],false,ok=>{if(!ok)toast('請家長朗讀示範句。')});
speak(q,[q.answer.join('，')],false,ok=>{if(!ok)toast('請家長念出答案。')},'answer')
}
function studioList(m){
 const list=m===7||m===4?catalog(4).filter(it=>isMood(it.spec?.topic)===(m===7)):catalog(m);
 for(const [topic,d] of Object.entries(winterDecks)){
  if(d.game!==m)continue;
  for(const idx of idsBelow(d.pool.length))for(const oral of topic==='weather'?[false,true]:[false]){
   const spec=winterSpec(topic,idx,oral),q={...spec};prepareWinter(q);
   const name=topic==='weather'?q.answer[0]+' · '+skillTitle(q):topic==='queue'?q.modelLine:q.answer.join('、');
   list.push({id:lessonId(q),name,group:d.title,art:q.art,lines:q.cues,spec});
  }
 }
 if(m===2&&ids.size){
  for(const row of list.slice()){
   if(!fourTask(row.spec))continue;
   const cues=row.lines.map(s=>s.replace('噴一噴','敲一敲').replace('隻雞腿','個比薩'));
   if(cues[0]===row.lines[0])continue;
   const id=lessonId({...row.spec,cues});
   if(has('dad',id)||has('mom',id))list.push({id,lines:cues,name:cues[0],art:'🎙️',group:'舊版備份',archived:true})
  }
 }
 return list
}
function catalog(m){
if(m>=4){
const entries=m===6?scenes.map((_,idx)=>({m,week,idx,topic:'noise'})):m===5?stems.map((_,idx)=>({m,week,idx,oral:true})):
[...shops.map((_,idx)=>({m,week,idx,topic:'shop',item:null})),...moods.map(t=>({m,week,idx:t.id,topic:'feeling',item:null})),...units.map((_,idx)=>({m,week,idx,topic:'unit',item:null})),...shops.flatMap((t,idx)=>t.items.map((_,item)=>({m,week,idx,topic:'sort',item})))];
if(m===4)for(const [topic,pool] of Object.entries(newWords)){
 for(const t of pool)for(const oral of topic==='context'?[true]:[false,true]){
  entries.push({m,week,topic,idx:t.id,item:null,oral})
 }
}
if(m===4)entries.push(...entries.filter(q=>!isNewWord(q.topic)).map(q=>({...q,oral:true})));
const lessons=entries.map(spec=>{
const q={...spec};prepareWeekly(q);
return {id:lessonId(q),name:q.object?.name||q.prompt||q.answer[0],group:m===6?topicOf(scenes[q.idx].a).title:m===4?topics[q.topic]+(q.oral?' · 表達':' · 理解'):patternName(stems[q.idx]),art:q.object?.art||q.art,lines:q.cues,spec}
});
if(m===5&&ids.size){
 for(const [idx,stem] of formerStarts.entries()){
  const lines=[stem+'，要不然……'],id=lessonId({m,week,idx,cues:lines});
  if(has('dad',id)||has('mom',id))lessons.push({id,name:stem,lines,group:'舊版備份',art:stems[idx].art,archived:true})
 }
}
if(m===6&&ids.size){
 // Only expose saved legacy readings as previews. Never use them to ask a new question.
 for(const idx of listenTopics.find(t=>t.key==='food').ids){
  const title=scenes[idx].name,prior=title.replace('南瓜','水梨').replace('煮一煮','切塊');
  if(prior===title)continue;
  const lines=[prior+'。'],id=lessonId({m,week,topic:'noise',idx,cues:lines});
  if(has('dad',id)||has('mom',id))lessons.push({id,name:prior,lines,group:'舊版備份',art:'🎙️',archived:true})
 }
}
if(m===4){
 const boat=lessons.find(t=>t.spec.topic==='unit'&&units[t.spec.idx].unit==='艘');
 const previous=lessonId({...boat.spec,cues:boat.lines},true);
 if(has('dad',previous)||has('mom',previous))lessons.push({id:previous,name:'一艘帆船原錄音',group:'舊版備份',art:boat.art,lines:boat.lines,archived:true});
 // Changed prompts must not play older family recordings for a different picture.
 for(const [idx,items] of [[5,[1,2]],[12,[2]],[26,[0,1,2]]]){
  for(const item of items){
   const place=shops[idx],lines=['這是什麼？',place.question||'在哪一家店看得到？'];
   const id=lessonId({week,m:4,topic:'sort',idx,item,cues:lines});
   if(has('dad',id)||has('mom',id))lessons.push({id,name:place.name+'原錄音 '+(item+1),group:'舊版備份',art:place.art,lines,archived:true})
  }
 }
 const old=lessonId({week,m:4,idx:11,item:null,topic:'shop',cues:['魚店']});
 if(has('dad',old)||has('mom',old))lessons.push({id:old,name:'原店名錄音',group:'舊版備份',art:'shop:11',lines:['舊版錄音僅供試聽。請選海產店錄製新名稱。'],archived:true})
}
return lessons
}
if(m===0)return bank().map(w=>({id:clueId(w),name:w.name,group:w.cat,art:w.art,lines:w.clues.slice(0,4),word:w.name})).concat(archivedClues());
if(m===1)return pairIds.flatMap(i=>{
const p=pairs[i];
return sidesOf(i).map(j=>({id:wordId(p[j]),name:p[j],group:pairTitle(i),lines:[p[j]],art:p[j+1],pair:i,side:j}))
});
if(m===2)return bank().map(w=>({id:wordId(w.name),name:w.name,group:w.cat,lines:[w.name],art:w.art,word:w.name}));
return books.flatMap(book=>{
 const list=book.full.flatMap((scene,i)=>[1,2,3].map(part=>({
  id:storyId(scene,part),name:(i+1)+'．'+tales[scene][0]+' · '+['','提問一','提問二','示範句'][part],
  group:book.title,lines:[tales[scene][part]],scene,part
 })));
 const scene=book.first;
 list.push({id:storyId(scene,4),name:'圖卡排排看 · 提問',group:book.title,lines:[book.intro],scene,part:4});
 return list
})

}
function killInput(){
const job=session;session=null;if(!job)return;
clearInterval(job.clock);clearTimeout(job.limit);
if(job.recorder){
job.recorder.ondataavailable=job.recorder.onerror=job.recorder.onstop=null;
try{if(job.recorder.state!=='inactive')job.recorder.stop()}catch{}
}
for(const t of job.stream?.getTracks()||[])if(t.readyState!=='ended')t.stop()
}
function togglePreview(){
 const el=preview,control=$('#clipPlay');
 if(!el||!control||!el.src)return;
 if(previewBuffer||!el.paused||voiceWait){stop();control.textContent='播放';return}
 queueVoice(()=>{
  if(el!==preview||!modal.open)return;
  if(el.ended)el.currentTime=0;
  control.textContent='暫停';
  const current=token;
  el.play().catch(error=>{
   if(el!==preview||current!==token)return;
   const finish=ok=>{
    if(el!==preview)return;
    previewBuffer=false;control.textContent='播放';$('#clipSeek').disabled=!Number.isFinite(el.duration);
    if(!ok)status('無法播放，請再試一次或更換音檔。')
   };
   if(error?.name!=='NotAllowedError')return finish(false);
   previewBuffer=true;control.textContent='停止';$('#clipSeek').disabled=true;
   const read=()=>pane.draft?pane.draft.arrayBuffer():query('get',itemKey()).then(r=>r.bytes);
   babble.playShort(read,false,finish)
  })
 });
 control.textContent='取消'
}
function endPreview(){
if(preview){
stop();preview.removeAttribute('src');preview.load();preview=null}
if(pane?.url){URL.revokeObjectURL(pane.url);pane.url=''}
}
function exit(){
if(!pane)return;
killInput();endPreview();pane=null
}
function busy(){return !!pane&&(!!session||pane.saving||pane.checking)}
function confirmLeave(){
if(!pane)return true;
if(pane.saving){toast('正在儲存，請稍候。');return false}
if((session||pane.draft)&&!window.confirm('尚未儲存這段錄音，要放棄嗎？'))return false;
exit();return true
}
async function open(item){
stop();
let m=item?gameOf(item):1;let list=studioList(m);
const index=item?list.findIndex(x=>x.id===keyList(item)[0]&&(m!==1||x.pair===item.pair)):0;
const speaker=validSpeaker(source())?source():item?plan(item)?.person||'dad':preferred();
const p=pane={m,list,index:Math.max(index,0),speaker};
popup(I('mic')+'爸媽錄音','<p>正在開啟錄音庫…</p>','studio');
await loaded;if(p!==pane)return;
if(m===0||m===2||m>=4)p.list=studioList(m);
if(failed){modal.querySelector('.inside').innerHTML='<p>無法使用這個瀏覽器的錄音儲存空間。請使用一般瀏覽模式並允許網站儲存資料，再重新開啟遊戲。原有的家長讀題仍可使用。</p>';return}
render();
}
function current(){return pane.list[pane.index]}
function itemKey(){return slot(pane.speaker,current().id)}
function switchTo(m,index,speaker){
if(busy())return;
if(pane.m===m&&pane.index===index&&pane.speaker===speaker)return;
if(pane.draft&&!window.confirm('切換後會放棄尚未儲存的錄音，要切換嗎？')){render();return}
endPreview();Object.assign(pane,{m,index,speaker,list:studioList(m),draft:null,note:''});render()
}
function scriptCard(it,m){
const visual=m===3?storyArt(it.scene):pic(it.art);
return `<div class="readCard">${visual}<div><small>${it.archived?'舊版備份':winterDeck(it.spec)?'請照著念完整的一句話':it.name==='一艘帆船'&&!it.spec?.oral?'「艘」請念 ㄙㄠ（第一聲）':m===0?'請念線索，別說出答案':m===3?esc(it.name):m===6?'只念這句，遊戲會自動加上人聲':m>=4?'請照著念，別說出答案':'請只念這個詞'}</small>${it.lines.map(x=>`<b>${esc(x)}</b>`).join('')}${m===1?`<span>${esc(readings[it.name])}</span>`:''}</div></div>`
}
function render(){
if(!pane)return;
endPreview();
const {speaker,m,index,list,draft}=pane,it=current(),k=itemKey(),saved=ids.has(k),recorded=list.filter(x=>!x.archived&&has(speaker,x.id));
const clipGroups=m===6?listenTopics.slice():[];
if(m===6)for(let i=scenes.length;i<list.length;i++){
 const title=list[i].group;
 let group=clipGroups.find(g=>g.title===title);
 if(!group){group={title,ids:[]};clipGroups.push(group)}
 group.ids.push(i)
}
const group=clipGroups.find(g=>g.title===it.group);
const neighbor=delta=>group?group.ids[(group.ids.indexOf(index)+delta+group.ids.length)%group.ids.length]:(index+delta+list.length)%list.length;
const choices=list.map((x,i)=>(group&&x.group!==it.group)||(m===3&&bookOf(x.scene)!==bookOf(it.scene))?'':`<option value="${i}" ${i===index?'selected':''}>${has(speaker,x.id)?'✓ ':''}${esc(m===3?x.name:x.group+' · '+x.name)}</option>`).join('');
const common=recorded.filter(it=>has(speaker==='dad'?'mom':'dad',it.id));
const bothOK=m===1?common.some(it=>sidesOf(it.pair).every(j=>common.some(x=>x.pair===it.pair&&x.side===j))):common.length>0;
const controls=modal.querySelector('.inside');
controls.innerHTML=`<div class="clipAlert"><span class="saveWhere">${sync.note()}</span> ${sync.paired()?sync.mark():'請從首頁的「家庭同步」配對。'}</div><div class="who">${['dad','mom'].map(p=>btn('familyWho',`<b>${titles[p]}</b><span>${count(p)} 段</span>`,speaker===p?'active':'',p,`aria-pressed="${p===speaker}"`)).join('')}</div>
<div class="gameTabs">${names.map((n,i)=>btn('familyMode',sprite(i)+n,i===m?'active':'',i,`aria-pressed="${i===m}"`)).join('')}</div>
${m===3?storyChooser(it):group?`<div class="bookSelect"><label for="clipTopic">聽能類別</label><select id="clipTopic">${clipGroups.map(t=>`<option value="${t.ids[0]}" ${t===group?'selected':''}>${t.title}</option>`).join('')}</select></div>`:''}<div class="clipTitle"><label for="clipSelect">選擇要錄的題目</label><small>已錄 ${recorded.length} / ${list.filter(x=>!x.archived).length}</small></div>
<select id="clipSelect">${choices}</select>
<div class="clipSwitch">${m===1?list.map((o,idx)=>o.pair===it.pair?btn('familyPick',esc(o.name)+(has(speaker,o.id)?' ✓':''),idx===index?'active':'',idx):'').join(''):btn('familyPick','上一題','',neighbor(-1))+btn('familyPick','下一題','',neighbor(1))}</div>
${scriptCard(it,m)}
<div id="recordArea"></div>
<div id="studioStatus" role="status" aria-live="polite">${esc(pane.note||'')}</div>
${saved&&!draft?`<div class="clipUse">${it.archived?'':btn('familySingle',I('play')+'用這段出題','primary')}${btn('familyDelete','刪除這段','subtle')}</div>`:''}
${recorded.length&&!draft?`<div class="familyLibrary"><b>${titles[speaker]}的錄音</b>${btn('familyRound','只練錄好的題目','secondary')}
${bothOK?btn('familyBoth',I('sound')+'爸媽輪流出題','secondary joint'):'<small class="joint">兩人都錄好'+(m===1?'同一組的所有詞':'同一題')+'，就能輪流出題。</small>'}
<div class="clipLinks">${list.map((x,i)=>has(speaker,x.id)?btn('familyPick',esc(x.name),i===index?'active':'',i):'').join('')}</div></div>`:''}
${orphanList().length?btn('familyOrphan','清除已移除或修改的舊題錄音（'+orphanList().length+' 段）','subtle'):''}
<p class="hint">按下「開始錄音」才會開啟麥克風，最長 30 秒。${localPrivacy}儲存後會優先播放${titles[speaker]}的聲音，可在設定切換。</p><div class="row">${btn("recorded",I("sound")+"用爸媽的錄音練習","secondary")}</div>`;
modal.scrollTop=0;
drawControls()
}
function status(s){const d=$('#studioStatus');if(d)d.textContent=s}
function disableOther(on){
for(const el of modal.querySelectorAll('.inside button:not(#recordArea button),.inside select'))el.disabled=on
}
function drawControls(){
const p=pane,k=itemKey(),d=p.draft,saved=ids.has(k),area=$('#recordArea');
endPreview();
const can=window.isSecureContext&&navigator.mediaDevices?.getUserMedia&&window.MediaRecorder;
area.innerHTML=`${d||saved?`<div class="soundCheck"><b>${d?'試聽新錄音':titles[p.speaker]+'已錄好'}</b><audio hidden playsinline preload="metadata"></audio>
 <div class="clipPreview">${btn('familyPreview','播放','secondary','','id="clipPlay" disabled')}
 <input type="range" min="0" max="30" step="0.1" value="0" id="clipSeek" aria-label="試聽進度" disabled>
 <span id="clipTime">0 秒</span></div></div>`:''}
${current().archived?'':d?`<div class="row">${btn('familyDiscard','捨棄重錄','secondary')}${btn('familySave',I('check')+(saved?'取代舊錄音':'儲存錄音'),'primary')}</div>`:`<div class="recordMain">
${can?btn('familyRecord',I('mic')+(saved?'重新錄音':'開始錄音'),'primary capture'):'<span>目前無法直接錄音，請在 Safari 或 Chrome 開啟，或選擇音檔。</span>'}
<input type="file" id="clipFile" hidden accept="audio/*,.m4a,.mp3,.wav,.webm,.ogg"><button type="button" data-a="familyImport" class="subtle">選擇音檔</button></div>`}`;
if(d||saved){
const el=preview=area.querySelector('audio');
const playButton=$('#clipPlay'),seek=$('#clipSeek'),time=$('#clipTime');
function progress(){
 if(el!==preview||!seek)return;
 if(Number.isFinite(el.duration)&&el.duration>0){seek.max=el.duration;seek.disabled=false}
 seek.value=el.currentTime;time.textContent=Math.floor(el.currentTime)+' 秒'
}
el.onloadedmetadata=()=>{if(el===preview&&playButton)playButton.disabled=false;progress()};
el.ontimeupdate=el.ondurationchange=progress;
el.onpause=el.onended=()=>{if(el===preview&&playButton)playButton.textContent='播放'};
if(seek)seek.oninput=()=>{if(el===preview)el.currentTime=+seek.value};
el.onerror=()=>{if(el===preview)status('無法播放這個格式，請重新錄製或選擇其他音檔。')};
if(d){p.url=URL.createObjectURL(d);el.src=p.url}
else query('get',k).then(r=>{
if(el!==preview)return;
if(!r){status('找不到這段錄音，請重新錄製。');return}
p.url=URL.createObjectURL(new Blob([r.bytes],{type:r.type}));el.src=p.url
}).catch(()=>status('無法讀取這段錄音。'))
}
}
function captureFail(job,msg){
if(session!==job)return;
killInput();disableOther(false);drawControls();status(msg)
}
async function capture(){
if(busy())return;
stop();endPreview();disableOther(true);status('');
const job=session={chunks:[]},area=$('#recordArea');
area.innerHTML='<div class="row">等待麥克風權限…'+btn('familyCancel','取消','secondary')+'</div>';
try{
const stream=await navigator.mediaDevices.getUserMedia({audio:true,video:false});
if(job!==session){stream.getTracks().forEach(t=>t.stop());return}
job.stream=stream;
let recorder;
const mime=['audio/mp4','audio/webm;codecs=opus','audio/ogg;codecs=opus','audio/webm'].find(t=>MediaRecorder.isTypeSupported?.(t));
try{recorder=mime?new MediaRecorder(stream,{mimeType:mime}):new MediaRecorder(stream)}catch{recorder=new MediaRecorder(stream)}
job.recorder=recorder;
recorder.ondataavailable=e=>{if(e.data?.size)job.chunks.push(e.data)};
recorder.onerror=()=>captureFail(job,'這次錄音中斷，舊錄音未變更。請重新錄製。');
recorder.onstop=()=>{
if(job!==session)return;
const type=job.chunks[0]?.type||recorder.mimeType||'audio/mp4',blob=new Blob(job.chunks,{type});
const ms=(job.end||Date.now())-job.start;
killInput();disableOther(false);
if(!blob.size||ms<250){drawControls();status('錄音太短，請重新錄製。');return}
pane.draft=blob;pane.note='先按播放試聽，確認後再儲存。';render();
};
recorder.start();job.start=Date.now();
area.innerHTML=`<div class="recordLive"><strong><i></i>錄音中 <span id="elapsed">0</span> / 30 秒</strong><div class="row">${btn('familyStop','停止錄音','danger')}${btn('familyCancel','取消','secondary')}</div></div>`;
job.clock=setInterval(()=>{if(session===job&&$('#elapsed'))$('#elapsed').textContent=Math.min(30,Math.floor((Date.now()-job.start)/1000))},250);
job.limit=setTimeout(()=>{if(session===job)finishCapture()},30000);
}catch(error){
captureFail(job,error.name==='NotAllowedError'?'未取得麥克風權限。請在瀏覽器的網站設定允許麥克風，或選擇現有音檔。':'現在無法錄音。請確認麥克風可用，或改用「選擇音檔」。')
}
}
function finishCapture(){
const job=session;if(!job||job.end||!job.recorder)return;
job.end=Date.now();clearInterval(job.clock);clearTimeout(job.limit);
try{job.recorder.stop();job.stream.getTracks().forEach(t=>t.stop());
if(job===session){$('#recordArea').textContent='正在準備試聽…';job.limit=setTimeout(()=>captureFail(job,'無法取得錄音。請再試一次。'),5000)}
}catch{captureFail(job,'沒有收到錄音，請重新錄製。')}
}
function interrupt(){
if(session)captureFail(session,'離開畫面已停止錄音，請回到這一題重新錄製。')
}
function importFile(file){
if(!file||busy())return;
if(!file.size||file.size>8*1024*1024||(!file.type.startsWith('audio/')&&!/[.](m4a|mp3|wav|ogg|webm)$/i.test(file.name)))return status('請選擇 8 MB 以內的音檔。');
const p=pane;endPreview();p.checking=true;disableOther(true);status('正在檢查音檔…');
const a=new Audio(),url=URL.createObjectURL(file);let finished=false;
const timer=setTimeout(()=>done(false),7000);
function done(ok){
if(finished)return;finished=true;clearTimeout(timer);URL.revokeObjectURL(url);a.removeAttribute('src');
if(p!==pane)return;
p.checking=false;disableOther(false);
if(!ok){drawControls();return status('請選擇可播放、長度在 30 秒內的音檔。')}
p.draft=file;p.note='已載入音檔，請先試聽再儲存。';render()
}
a.onloadedmetadata=()=>done(a.duration>0&&a.duration<=30.1);
a.onerror=()=>done(false);a.preload='metadata';a.src=url;
}
async function commit(remove){
if(busy())return;
const p=pane,k=itemKey(),draft=p.draft;
if(!remove&&!draft)return;
if(remove&&!window.confirm('確定刪除'+titles[p.speaker]+'的「'+current().name+'」錄音？另一位家長的錄音會保留。'+sync.warning()))return;
p.saving=true;disableOther(true);stop();
try{
if(remove){
 await removeLocal(k);
 if((p.m===2||p.m>=4)&&current().archived){
  const id=current().id;
  p.list=studioList(p.m);
  const pos=p.list.findIndex(x=>x.id===id);
  p.index=pos>=0?pos:p.m!==6?0:listenTopics.find(t=>t.key==='food').ids[0]
 }
}
else{
const bytes=await draft.arrayBuffer();
if(bytes.byteLength>8*1024*1024)throw new Error('size');
const data={bytes,type:audioType(draft),at:Date.now(),rev:sync.id()};
await query('put',k,data);
ids.add(k);sync.rememberClip(k,data);db.settings.reader=p.speaker;save()
}
forget(k);p.draft=null;
p.note=remove?'已移除這段錄音。':titles[p.speaker]+'的錄音已儲存。'+(p.m===1?'可以繼續錄同一組的其他詞。':'');
if(p===pane){render();if(!remove)modal.querySelector('.clipUse')?.scrollIntoView({block:'nearest'})}
}catch{status('無法儲存變更。請確認瀏覽器有足夠空間並允許儲存資料。')}
finally{p.saving=false;if(p===pane)disableOther(false)}
}
function recordedMemory(items){
 const lessons=items.filter(it=>it.spec).map(it=>({...it.spec}));
 const singles=items.filter(it=>it.word);
 if(singles.length){
  const seq=shuffle(singles).slice(0,3).map(it=>it.word);
  lessons.push({m:2,seq,level:seq.length,trainMode:'closed'})
 }
 return shuffle(lessons).slice(0,5)
}
function run(single,both=false){
const {list,speaker,m}=pane;
let items=(single?[current()]:list).filter(it=>!it.archived&&has(speaker,it.id));
if(both)items=items.filter(it=>has(speaker==='dad'?'mom':'dad',it.id));
if(!items.length)return;
if(m===1&&!single){
 const complete=items.filter(it=>sidesOf(it.pair).every(j=>items.some(t=>t.pair===it.pair&&t.side===j)));
 if(!complete.length)return status('請先錄好同一組的所有詞。也可以按「用這段出題」試玩單題。');
 const recorded=complete.map(({pair,side})=>({m,pair,side}));
 const preferred=current().pair;
 const pair=both?(complete.some(x=>x.pair===preferred)?preferred:shuffle(complete)[0].pair):-1;
 exit();
 return startRecordingPractice({m,level:'0',reader:both?'both':speaker,recorded,soundMode:'groups',pair,sets:both?1:2,n:5})
}
let rounds;
if(m===0)rounds=shuffle(items).slice(0,5).map(it=>({m,word:it.word,variant:0,frozen:it.frozen}));
if(m===1)rounds=items.map(({pair,side})=>({m,pair,side}));
if(m===2&&items.some(it=>it.spec)){
 rounds=recordedMemory(items)
}else if(m===2){
const n=items.length;
rounds=Array.from({length:single||n===1?1:5},(_,i)=>{
const seq=shuffle(items).slice(0,Math.min(n,1+Math.floor(i/2))).map(it=>it.word);
return {m,seq,level:seq.length}
})
}
if(m>=4)rounds=shuffle(items).slice(0,5).map(it=>({...it.spec}));
if(m===3)rounds=recordedStories(items);
if(both){
const few=rounds.slice(0,3);
rounds=few.flatMap(item=>[item,{...item}])
}
const config={m,level:'0',recorded:rounds,reader:both?'both':speaker};
exit();startRecordingPractice(config)
}
function playable(m){
return studioList(m).filter(x=>!x.archived&&(has('dad',x.id)||has('mom',x.id)))
}
async function familyGames(){
if(pane&&!confirmLeave())return;
await loaded;
const options=names.map((name,m)=>{
const n=playable(m).length;
return btn('recordedGame',sprite(m)+'<span>'+name+'</span><small>'+(n?n+' 個題目':'還沒錄音')+'</small>','recordedChoice',m,n?'':'disabled')
});
popup(I('sound')+'用爸媽的錄音練習',`<p>只挑已錄好的題目。兩位都錄過的題目會輪流播放，只有一位錄過就聽那位的聲音。</p>
<div id="recordedOptions">${options.join('')}</div>
<p class="hint">相似音與記憶火車共用詞語錄音。建議把同一組相似音都錄好，孩子就能聽不同的題目。</p>
<div class="row">${btn('studio',I('mic')+'爸媽錄音','secondary')}</div>`)
}
function practice(m){
const items=shuffle(playable(m));if(!items.length)return familyGames();
if(m===1){
 const recorded=items.map(({pair,side})=>({m,pair,side}));
 return startRecordingPractice({m,level:'0',reader:'both',recorded,soundMode:'library',n:5})
}
const shared=items.filter(it=>has('dad',it.id)&&has('mom',it.id));
const n=Math.min(5,items.length+shared.length);
let rounds=[];
if(m===0){
const pool=shuffle([...items,...shared]);
rounds=pool.slice(0,n).map(it=>({m,word:it.word,variant:0,frozen:it.frozen}))
}else if(m===2&&items.some(it=>it.spec)){
 rounds=recordedMemory(items)
}else if(m===2){
const buckets=['dad','mom'].map(s=>items.filter(it=>has(s,it.id)));
rounds=Array.from({length:items.length===1?n:5},(_,i)=>{
const pool=buckets[i%2].length?buckets[i%2]:buckets[1-i%2];
const seq=shuffle(pool).slice(0,1+Math.floor(i/2)).map(x=>x.word);
return {m,seq,level:seq.length}
})
}else if(m>=4)rounds=shuffle(items).slice(0,5).map(it=>({...it.spec}));
else{
rounds=recordedStories(items)
}
startRecordingPractice({m,level:'0',recorded:rounds,reader:'both'})
}
function click(a,v){
if(a==='recorded'){familyGames();return true}
if(a==='recordedGame'){practice(+v);return true}
if(a==='studio'||a==='studioHere'){open(a==='studioHere'?qnow():null);return true}
if(a==='reader'){
if(!Object.hasOwn(titles,v))return true;
db.settings.reader=v;save();settings();return true
}
if(!a.startsWith('family')||!pane)return false;
if(busy()&&!['familyStop','familyCancel'].includes(a))return true;
switch(a){
case 'familyWho':switchTo(pane.m,pane.index,v);break;
case 'familyMode':switchTo(+v,0,pane.speaker);break;
case 'familyPick':switchTo(pane.m,+v,pane.speaker);break;
case 'familyPreview':togglePreview();break;
case 'familyRecord':capture();break;
case 'familyCancel':killInput();disableOther(false);drawControls();status('已取消錄音。');break;
case 'familyStop':finishCapture();break;
case 'familyDiscard':pane.draft=null;pane.note='';render();break;
case 'familySave':commit(false);break;
case 'familyDelete':commit(true);break;
case 'familyOrphan':{
if(!window.confirm('確定移除兩位家長已失效的舊題錄音？目前題庫的錄音會保留。'+sync.warning()))break;
const here=pane;here.saving=true;
Promise.all(orphanList().map(k=>removeLocal(k)))
.then(()=>{if(pane===here){here.note='已移除舊題錄音。';render()}})
.catch(()=>status('有部分舊錄音無法移除。')).finally(()=>{here.saving=false});break
}
case 'familyImport':$('#clipFile').click();break;
case 'familySingle':run(true);break;
case 'familyRound':run(false);break;
case 'familyBoth':run(false,true);break;
}
return true
}
document.addEventListener('change',e=>{
if(!pane)return;
if(e.target.id==='clipTopic')switchTo(6,+e.target.value,pane.speaker);
if(e.target.id==='clipBook')switchTo(3,pane.list.findIndex(it=>bookOf(it.scene)===+e.target.value),pane.speaker);
if(e.target.id==='clipSelect')switchTo(pane.m,+e.target.value,pane.speaker);
if(e.target.id==='clipFile'){importFile(e.target.files[0]);e.target.value=''}
});
window.addEventListener?.('pagehide',()=>{interrupt();stop()});
function audioType(draft){
if(draft.type?.startsWith('audio/'))return draft.type;
return ({webm:'audio/webm',mp3:'audio/mpeg',wav:'audio/wav',ogg:'audio/ogg'})[draft.name?.split('.').pop().toLowerCase()]||'audio/mp4'
}
async function removeLocal(k){
await query('delete',k);ids.delete(k);forget(k);sync.rememberClip(k,null);
save()
}
async function applyClips(delta,cache){
for(const c of delta)if(!c.deleted&&(!(cache.get(c.rev) instanceof ArrayBuffer)||cache.get(c.rev).byteLength!==c.size))throw Error('錄音檔不完整，稍後將再同步。');
await new Promise((resolve,reject)=>{
const tx=library.transaction('clips','readwrite'),st=tx.objectStore('clips');
tx.oncomplete=()=>resolve();
tx.onabort=tx.onerror=()=>reject(tx.error||Error('無法儲存錄音。'));
try{
 for(const c of delta){
  if(c.deleted)st.delete(c.slot);
  else st.put({bytes:cache.get(c.rev),type:c.type,at:c.at,rev:c.rev},c.slot)
 }
}catch(e){tx.abort();reject(e)}
});
for(const c of delta){
 if(c.deleted)ids.delete(c.slot);
 else ids.add(c.slot);
 forget(c.slot)
}
}
return {menu,prime,halt,confirmLeave,interrupt,click,label,speak,shownCues,storyVoice,answer,remember,source,plan,
storageReady:async()=>{await loaded;if(failed)throw Error('無法開啟錄音庫。')},
keys:()=>query('getAllKeys'),readClip:slot=>query('get',slot),writeClip:(slot,c)=>query('put',slot,c),
clipCount:count,recording:()=>!!(busy()||pane?.draft),applyClips,
refreshClips:()=>{
 if(pane&&!busy()&&!pane.draft){
  const id=current()?.id;pane.list=studioList(pane.m);
  pane.index=Math.max(0,pane.list.findIndex(x=>x.id===id));render()
 }
},
inStudio:()=>!!pane,studioTitle:p=>p==='both'?'爸媽錄音出題':titles[p]+'的錄音'}
})();
const localPrivacy='未加入家庭時，資料留在這個瀏覽器。加入家庭後，配對裝置會同步錄音、自訂題目、紀錄和筆記。';
const sync=(()=>{
const V=window.ForestVault;
const roles={dad:'爸爸手機',mom:'媽媽手機',ipad:'練習 iPad',other:'其他裝置'};
const initial=()=>/iPad/.test(navigator.userAgent)||navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1?'ipad':'other';
let room=null,access=null,vault=null,role='other',phase='start',ready=false,busy=false,epoch=0,tag='',timer,late=false;
let scanned=false;
let state='未配對',detail='',errorText='',pairing=false,seen=0;
const ok=()=>V&&window.isSecureContext&&window.crypto?.subtle&&window.indexedDB;
const stamp=()=>({at:Date.now(),rev:V.uid()});
function metadata(x){
 return {slot:x.slot,at:x.at,rev:x.rev,type:x.type,size:x.bytes.byteLength}
}
function pairingStore(){
 return new Promise((resolve,reject)=>{
  const r=indexedDB.open('forest-device-v1'+deviceSuffix,1);
  r.onupgradeneeded=()=>r.result.createObjectStore('private');
  r.onerror=r.onblocked=()=>reject(Error('無法開啟配對設定。'));
  r.onsuccess=()=>resolve(r.result)
 })
}
function setting(value){
 return new Promise((resolve,reject)=>{
  const tx=access.transaction('private',value===undefined?'readonly':'readwrite');
  const st=tx.objectStore('private');
  const req=value===undefined?st.get('active'):value===null?st.delete('active'):st.put(value,'active');
  tx.oncomplete=()=>resolve(req.result);
  tx.onabort=tx.onerror=()=>reject(Error('無法儲存配對，請確認裝置容量。'))
 })
}
async function start(){
 if(!ok())return;
 try{
  await family.storageReady();
  access=await pairingStore();room=(await setting())||null;
  if(room){role=room.role;vault=await V.connect(room.code);state='待同步';wake(300)}
  else role=initial();
  ready=true
 }catch{errorText='無法開啟本機儲存空間，請用一般瀏覽模式重試。'}
 paint();
 if(document.querySelector('#syncPanel')&&phase==='start')panel()
}
function icon(){
 return '<svg class="ic" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 18A4.6 4.6 0 0 1 5.4 9a7 7 0 0 1 13.7.1A4.6 4.6 0 0 1 19 18M9 15l3-3 3 3m-3-3v9"/></svg>'
}
function badge(cls='glass syncButton'){
 return btn('sync-open',icon()+'家庭同步'+mark(),cls)
}
function mark(){
 return '<small class="syncState">'+esc(state)+'</small>'
}
function note(){
 return room?'已配對的裝置會同步錄音、題庫和練習紀錄。':'未配對時，錄音與紀錄只存在這個瀏覽器。'
}
function counts(){
 return '爸爸 '+family.clipCount('dad')+' 段 · 媽媽 '+family.clipCount('mom')+' 段 · 練習 '+db.log.length+' 題'
}
function paint(){
 if(!document.querySelectorAll)return;
 for(const e of document.querySelectorAll('.syncState')){e.textContent=state;e.classList.toggle('trouble',!!errorText)}
 for(const e of document.querySelectorAll('.deviceMode'))e.textContent=room?roles[role]:'本機版';
 for(const e of document.querySelectorAll('.saveWhere'))e.textContent=note();
 const summary=$('#syncCounts');if(summary)summary.textContent=counts();
 const info=$('#syncInfo');if(info){
  info.textContent=errorText||detail||(room&&room.time?'上次同步完成於 '+new Date(room.time).toLocaleString('zh-TW',{month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit',second:'2-digit'}):'');
  info.classList.toggle('trouble',!!errorText)
 }
 for(const e of document.querySelectorAll('[data-sync-wait]'))e.disabled=busy||pairing;
 for(const e of document.querySelectorAll('.nutTotal'))e.textContent=db.log.length;
 rewards.refresh();
 for(const e of document.querySelectorAll('.reviewTotal'))e.textContent=reviews().length;
}
const explain='同步包含現有和日後儲存的爸媽錄音、自訂題目、完成的練習紀錄與觀察筆記。當前回合、聲音和語速設定留在各裝置。';
const caution='配對碼就是家庭鑰匙。持有者能讀取、修改及刪除資料。只交給信任的家人，請勿貼到公開網頁或對話中。';
function choice(){
 return field('這台裝置是',`<div class="opts syncRoles">${Object.entries(roles).map(([k,label])=>btn('sync-role',label,role===k?'active':'',k,'aria-pressed="'+(role===k)+'"')).join('')}</div>`)
}
function panel(next='start'){
 phase=next;
 if(!room&&phase!=='join'&&phase!=='create')phase='start';
 const controls=(a,label,cls='secondary')=>btn('sync-'+a,label,cls,'','data-sync-wait');
 const back=btn('sync-open','返回','subtle');
 let h='<div id="syncPanel">';
 if(!ok()||!ready){
  h+='<p>'+esc(!ok()?'請使用新版 Safari 或 Chrome 開啟正式 HTTPS 網址，並允許儲存網站資料。':errorText||'正在開啟裝置設定…')+'</p>';
 }else if(!room){
  h+=`<p class="intro">第一台裝置建立一次家庭，其他裝置用同一組配對碼加入。</p>${choice()}`;
  if(phase==='start'){
   h+=`<div class="syncWays">${controls('create','建立家庭','primary') }${controls('join','加入已有家庭')}</div><p class="hint">只想在這台裝置玩，可以直接關閉。</p>`
  }else{
   const create=phase==='create';
   if(!create)h+='<label class="pairField">私人配對碼<input type="password" id="pairEntry" maxlength="70" placeholder="貼上 8 組配對碼" autocomplete="off" autocapitalize="characters" spellcheck="false"></label>';
   h+=`<p class="safeNote">${create?'建立後會產生一組隨機配對碼。':'只輸入自己家人的配對碼。'}連線後，本機現有資料會與家庭合併，已配對成員都能存取。</p><div class="row">${back}${controls(create?'begin':'pair',create?'建立並同步':'加入並合併資料','primary')}</div>`
  }
 }else if(phase==='code'){
  h+=`<h3>私人配對碼</h3><p class="safeNote">${caution}</p><input id="pairDisplay" readonly autocomplete="off" spellcheck="false" aria-label="家庭配對碼" value="${V.display(room.code)}"><div class="row">${btn('sync-copy','複製配對碼','primary') }${btn('sync-open','隱藏配對碼','secondary')}</div><p>另一台裝置開啟同一個遊戲網址，點「家庭同步」後選「加入已有家庭」。請另外妥善備份配對碼，所有裝置都遺失時無法代為找回。</p>`
 }else if(phase==='leave'||phase==='destroy'){
  const wipe=phase==='destroy';
  h+=`<h3>${wipe?'永久刪除整個家庭的雲端資料？':'停止這台裝置的同步？'}</h3><p>${wipe?'雲端錄音、題庫與學習紀錄都會刪除，配對碼也會失效，無法復原。其他裝置將停止同步。':'這台裝置會清除配對碼。其他裝置仍可同步，日後可用原本的配對碼重新加入。'}</p><p class="safeNote">各台裝置已下載的本機副本會保留。若要轉交裝置，請另外清除該瀏覽器的網站資料。</p>
  ${wipe?'<label class="pairField">輸入「刪除家庭」確認<input id="cloudConfirm" autocomplete="off"></label>':''}<div class="row">${back}${controls(wipe?'wipe':'disconnect',wipe?'永久刪除家庭':'停止同步',wipe?'danger':'primary')}</div>`
 }else{
  h+=`<div class="syncBanner">${icon()}<div><b>${roles[role]} · <span class="syncState">${esc(state)}</span></b><small>遊戲開啟時會自動更新</small></div></div>
  <div class="row">${controls('now','立即同步','primary') }${btn('sync-code','顯示配對碼','secondary')}</div>
  <p class="hint">爸爸、媽媽各自錄音。iPad 配對時預設會輪流播放爸媽的聲音，也可以在設定中更改。</p>
  <details><summary>管理這台裝置與家庭</summary>${choice()}<p>同一位家長重錄同一題時，保留時間較新的版本。刪除錄音、題目或清空紀錄時也會同步。若配對碼外洩，可刪除雲端家庭，再由保有本機資料的裝置重新建立。</p><div class="row">${controls('leave','停止這台裝置同步') }${controls('destroy','刪除雲端家庭','subtle')}</div></details>`
 }
 h+=`<p id="syncInfo" role="status" aria-live="polite"></p><div class="syncFoot"><b id="syncCounts">${counts()}</b><p>${explain}</p><p>裝置加密後才上傳。配對碼保存在這台裝置，請勿在公用裝置開啟同步。</p></div></div>`;
 popup(icon()+'家庭同步',h,'syncDialog');paint()
}
function forgetScreen(){
 const e=$('#pairDisplay')||$('#pairEntry');if(e)e.value='';
 if($('#syncPanel'))modal.innerHTML='';
 phase='start'
}
function wake(delay=600){
 clearTimeout(timer);
 if(!room||!vault)return;
 timer=setTimeout(()=>{if(!document.hidden)run()},delay)
}
function dirty(){
 epoch++;tag='';
 if(room){state='待同步';detail='';paint();wake()}
}
function setClip(c){
 db.clipIndex=(db.clipIndex||[]).filter(x=>x.slot!==c.slot);db.clipIndex.push(c);dirty()
}
function rememberClip(slot,data){
 if(!V||!window.crypto?.getRandomValues)return;
 if(data)setClip(metadata({...data,slot}));
 else if(room)setClip({slot,...stamp(),deleted:true});
 else db.clipIndex=(db.clipIndex||[]).filter(c=>c.slot!==slot)
}
function changeWord(old,obj){
 if(!V||!window.crypto?.getRandomValues)return;
 const remove=new Set([old?.name,obj?.name]);
 db.removedWords=(db.removedWords||[]).filter(x=>!remove.has(x.name));
 if(old&&old.name!==obj?.name&&room)db.removedWords.push({name:old.name,...stamp(),deleted:true});
 if(obj)Object.assign(obj,stamp());
 dirty()
}
function clearProgress(){
 if(room)db.erased=Date.now();dirty()
}
function newLog(x){
 if(V&&window.crypto?.getRandomValues)x.sid=V.uid();
 dirty()
}
async function snapshot(){
 const clips=new Map((db.clipIndex||[]).map(c=>[c.slot,c]));
 const revision=epoch;
 const slots=await family.keys();
 const present=new Set(slots);
 for(const slot of slots){
  if(scanned&&clips.has(slot)&&!clips.get(slot).deleted)continue;
  const c=await family.readClip(slot);if(!c)continue;
  if(!c.rev){c.rev=V.uid();await family.writeClip(slot,c)}
  clips.set(slot,metadata({...c,slot}))
 }
 if(revision!==epoch){scanned=false;return null}
 scanned=true;
 db.clipIndex=[...clips.values()].filter(c=>c.deleted||present.has(c.slot));
 for(const word of db.user)if(!word.rev)Object.assign(word,{rev:V.uid(),at:1});
 save();
 return {v:1,erased:db.erased||0,log:db.log.slice(),users:db.user.concat(db.removedWords||[]),clips:db.clipIndex.slice()}
}
async function localFile(c){
 const file=await family.readClip(c.slot);
 if(!file||file.rev!==c.rev)throw Error('本機錄音剛剛更新，將重新同步。');
 return file.bytes
}
function safeToApply(){
 return !family.recording()&&!(modal.open&&modal.querySelector('#custom, [data-a=remove], #ui-cat'))&&!(modal.open&&modal.querySelector('.reviewList'))&&!speaking
}
async function apply(data,revision){
 const {state:s,cache}=data;
 const before=new Map((db.clipIndex||[]).map(x=>[x.slot,x.rev]));
 if(!safeToApply()||revision!==epoch)return false;
 const delta=s.clips.filter(c=>before.get(c.slot)!==c.rev);
 if(delta.length)await family.applyClips(delta,cache);
 if(revision!==epoch){scanned=false;return false}
 if(db.run)for(const q of db.run.qs.slice(db.run.i)){
  if(q.m===0&&!q.frozen){const custom=db.user.find(w=>w.name===q.word);if(custom)q.frozen=custom}
 }
 db.clipIndex=s.clips;db.user=s.users.filter(x=>!x.deleted&&!words.some(w=>w.name===x.name));
 db.removedWords=s.users.filter(x=>x.deleted);db.log=s.log;db.erased=s.erased;
 if(!save())throw Error('這台裝置空間不足，請匯出紀錄並檢查儲存空間。');
 if(delta.length)family.refreshClips();
 if(modal.open&&modal.classList.contains('report'))report();
 const hub=modal.open&&modal.querySelector('.prizeIntro');
 if(hub&&Number(hub.dataset.count)!==db.log.length)rewards.hub();
 if(screen==='inner'&&qnow()&&!qnow().outcome&&!modal.open&&!speaking)family.prime(qnow());
 return true
}
function failure(e){
 return e?.name==='QuotaExceededError'?'本機容量不足，請先備份資料並釋出空間。':e?.name==='TypeError'||e?.name==='AbortError'||e?.name==='NetworkError'?'連線中斷。請確認網路，恢復後會自動重試。':e?.message&&/[\u3400-\u9fff]/.test(e.message)?e.message:'暫時無法同步，本機資料會保留，請稍後重試。'
}
async function run(force=false){
 if(!room||!vault)return;
 if(busy||pairing){late=true;return}
 if(!safeToApply()){wake(3500);return}
 busy=true;late=false;state='同步中';detail='正在比對各裝置的資料…';errorText='';paint();
 const rev=epoch;
 let next=30000;
 try{
  const active=await setting();
  if(!active||active.code!==room.code){if($('#pairDisplay')){forgetScreen();if(modal.open)modal.close()}clearTimeout(timer);room=null;vault=null;state='未配對';detail='這台裝置的配對已變更，請重新整理。';return}
  const local=await snapshot();
  if(rev!==epoch){late=true;return}
  const result=await vault.reconcile(local,localFile,force?null:tag,(i,n)=>{detail='正在同步錄音 '+i+' / '+n;paint()});
  if(result){
   if(!await apply(result,rev)){late=true;return}
   tag=result.version
  }
  if(rev!==epoch){late=true;return}
  room.time=Date.now();state='已同步';detail='';seen=0;
  if((force||result)&&(await setting())?.code===room.code)await setting(room)
 }catch(e){
  tag='';state='待同步';errorText=failure(e);detail='';next=Math.min(120000,5000*2**Math.min(5,seen++))
 }finally{
  busy=false;if(late&&room){tag='';state='待同步';detail='';next=1800}
  paint();wake(next)
 }
}
async function pair(create){
 if(await setting())throw Error('這個瀏覽器已配對，請重新整理後再操作。');
 const raw=create?V.newCode():V.tidy($('#pairEntry')?.value||'');
 const target=await V.connect(raw);
 if(create)await target.create();else await target.read();
 const data={code:raw,role,time:0};
 await setting(data);room=data;vault=target;tag='';state='待同步';
 db.settings.reader=role==='ipad'?'both':role==='other'?db.settings.reader:role;save();
 if(modal.open&&$('#syncPanel'))panel(create?'code':'start')
}
async function stopHere(wipe){
 if(wipe){
  if($('#cloudConfirm')?.value.trim()!=='刪除家庭')throw Error('請輸入「刪除家庭」確認。');
  await vault.destroy()
 }
 await setting(null);room=null;vault=null;clearTimeout(timer);tag='';epoch++;state='未配對';errorText='';
 db.erased=0;db.removedWords=[];db.clipIndex=(db.clipIndex||[]).filter(c=>!c.deleted);save();
 detail=wipe?'雲端家庭已刪除，本機副本已保留。':'已停止這台裝置的同步。';
 if(modal.open&&$('#syncPanel'))panel()
}
async function action(a,v){
 if(a==='open'||a==='code'){if(!room&&ready)errorText='';return panel(a==='code'?'code':'start')}
 if(a==='copy'){
  const e=$('#pairDisplay');if(!e)return;
  try{await navigator.clipboard.writeText(e.value);toast('配對碼已複製，請私下交給家人。')}
  catch{e.focus();e.select();toast('請長按複製配對碼。')}return
 }
 if(a==='role'&&Object.hasOwn(roles,v)){
  if(pairing||busy)return;
  role=v;
  for(const el of document.querySelectorAll('.syncRoles button')){
   const on=el.dataset.v===role;el.classList.toggle('active',on);el.setAttribute('aria-pressed',on)
  }
  if(room){
   room.role=role;await setting(room);
   if(role!=='other'){db.settings.reader=role==='ipad'?'both':role;save()}
   paint();panel()
  }
  return
 }
 if(pairing||busy)return;
 if(['create','join','leave','destroy'].includes(a)){
  errorText='';detail='';return panel(a)
 }
 if(a==='now')return run(true);
 pairing=true;errorText='';detail='正在處理…';paint();
 try{
  if(a==='begin'||a==='pair')await pair(a==='begin');
  if(a==='disconnect'||a==='wipe')await stopHere(a==='wipe')
 }finally{pairing=false;paint()}
 if(room)await run(true)
}
function click(a,v){
 if(!a.startsWith('sync-'))return false;
 action(a.slice(5),v).catch(e=>{errorText=failure(e);detail='';paint()});return true
}
window.addEventListener?.('online',()=>wake(250));
window.addEventListener?.('pageshow',()=>wake(500));
window.addEventListener?.('focus',()=>wake(900));
document.addEventListener('visibilitychange',()=>{
 if(document.hidden){if($('#pairDisplay')&&modal.open)panel()}
 else wake(500)
});
return {start,badge,click,note,mark,newLog,rememberClip,changeWord,clearProgress,forgetScreen,
 warning:()=>room?'這項刪除也會同步到家庭的其他裝置。':'',id:()=>V&&window.crypto?.getRandomValues?V.uid():undefined,paired:()=>!!room,device:()=>room?roles[role]:'本機版'}
})();

function orderOption(c){
 return field('要照聽到的順序嗎？',chooser('sequence',[['any','順序不限'],['ordered','照順序找']],c.sequence||'any'))
}
function orderHint(q){
 if(!q.ordered)return '';
 const items=q.selected.map(i=>q.topic==='tile4'?(i>=9?toolsForTiles[i-9]:shades[Math.floor(i/3)]+forms[i%3]):measureFood(Math.floor(i/4),i%4)+treats[Math.floor(i/4)][0]);
 return '<p class="sortTrail" role="status">'+(items.length?items.join(' → '):q.topic==='tile4'?'先選磁力片，再照順序點動作。':'照聽到的順序選食物和數量。')+'</p>'
}
function solvedSequence(q,expected){
 return q.selected.length===expected.length&&expected.every((v,i)=>q.ordered?q.selected[i]===v:q.selected.includes(v))
}

// Parent and child extensions use the current turn so a round earns one acorn per question.
const plusTitles=[
 ['換小朋友出題','我來說線索，換大人猜'],
 null,
 ['照順序找','照聽到的順序選圖'],
 ['收圖說故事','先排圖，再收起來重說'],
 ['生活找一找','換個地方，試著用同一個詞'],
 null,
 ['誰在做什麼','配成兩組，再回答、複述'],
 ['心情小偵探','說原因、說需要、想辦法']
];
// One set of activities serves the library, dated lessons and reviewed items.
const normalActivity={0:'聽線索猜答案',2:'順序不限',4:'認識詞彙',7:'看圖說心情'};
function activityPicker(game,more,shelf=false){
 if(!Object.hasOwn(normalActivity,game))return '';
 const buttons=[normalActivity[game],plusTitles[game][0]].map((title,i)=>{
  const selected=more===Boolean(i),value=i?'more':'base';
  return btn(shelf?'seriesMode':'pick',title,selected?'on':'',shelf?game+'|'+value:'activity|'+value,'aria-pressed="'+selected+'"')
 });
 return '<div class="gameStyles" role="group" aria-label="選擇玩法">'+buttons.join('')+'</div>'+
  (shelf&&more?'<p class="styleHint">'+plusTitles[game][1]+'。請選一個系列。</p>':'')
}
function morePractice(c){return c.activity==='more'||c.sequence==='ordered'}
function styleSettings(game,more){
 return !more||!Object.hasOwn(normalActivity,game)?{}:game===2?{sequence:'ordered'}:{activity:'more'}
}
function spokenSetup(c){
 const game=gameOf(c),topic=c.topic;
 let h='',guide='';
 if(game===0){
  const words=bank().filter(w=>c.cat==='全部'||w.cat===c.cat);
  h=categoryChoice(c.cat)+selectField('focusWord','第一個詞（選填）',[['','隨機選詞'],...words.map(w=>[w.name,w.name])],c.focusWord);
  guide='大人先閉眼，讓小朋友看圖、藏好圖卡，再錄下線索給大人猜。也可以直接說。'
 }else if(game===4||game===7){
  if(topic==='unit'){
   h=unitSetup(c)
  }else if(topic==='weather'){
   h=selectField('focus','從哪一種天氣開始？',[[-1,'隨機'],...skyCards.map((t,i)=>[i,t.name])],c.focus)
  }else if(isNewWord(topic)||topic==='feeling'){
   const pool=deckFor(c,topic,isMood(topic)?expressions:newWords[topic]);
   h=selectField('focus',game===7?'第一個情境（選填）':'第一張圖卡（選填）',[[-1,'隨機'],...pool.map(t=>[t.id,t.event||t.name+' · '+t.word])],c.focus)
  }else{
   const pool=deckFor(c,topic,placePool(c.placeGroup));
   h=selectField('placeGroup','練習範圍',Object.entries(placeGroups).filter(([id])=>deckFor(c,topic,placePool(id)).length).map(([id,[label]])=>[id,label]),c.placeGroup||'all')+
    selectField('focus','指定店家或場所（選填）',[[-1,'隨機'],...pool.map(t=>[shops.indexOf(t),t.name])],c.focus);
   if(topic==='sort'&&shops[c.focus])h+=selectField('focusItem','指定物品（選填）',[[-1,'隨機'],...shops[c.focus].items.map((t,i)=>[i,t.name])],c.focusItem)
  }
  guide=game===7?'看看發生了什麼事，說說心情的原因、自己的需要，再想個辦法。每一步都可以錄音、回放。合理的說法都可以。':
   '先看圖說一說，再把同一個詞用在家裡或別的情境。手邊沒有實物也可以用想像的。'
 }
 const counts=[1,3,5];
 h+=field('每回合題數',chooser('practiceCount',counts.map(n=>[n,n+' 題']),c.practiceCount||3));
 return h+'<div class="lessonRule">'+guide+'<small>說完後請家長確認。</small></div><div class="cta">'+btn('go',I('play')+'開始遊戲','primary')+'</div>'
}
function practiceConfig(c){
 if(c.activity!=='more'||![0,4,7].includes(gameOf(c)))return c;
 const count=Number(c.practiceCount)||3;
 return {...c,directExtra:true,skillMode:'cards',level:c.m===0?'2':'0',n:1,sets:count,count}
}
function extraLink(q){
 const game=gameOf(q);
 if(![0,3,4,7].includes(game))return '';
 return '<div class="bonusLink">'+btn('plusStart',I('cards')+(q.plusResult?'再玩一次 · ':'接著玩 · ')+plusTitles[game][0],'secondary')+'</div>'
}
function livingSteps(q){
 const target=q.answer[0],t=isNewWord(q.topic)?wordAt(q):null;
 switch(q.topic){
  case 'texture':return ['看看圖，說說看'+target+'看起來怎麼樣？','還有什麼也是'+t.word+'的？用眼睛找就好。','請用「'+t.word+'」說線索，請家人猜一猜。'];
  case 'difficulty':return ['你覺得這個遊戲簡單還是難？','家裡還有哪件事，你覺得很'+t.word+'？','說說看，為什麼你覺得'+t.word+'？'];
  case 'weather':return ['看一看，天空裡有什麼？','你還在哪裡看過'+target+'？','用「'+target+'」說一句話，告訴家人你想做什麼。'];
  case 'sort':return ['這是什麼？你在哪裡看過它？','在'+target+'還會看到什麼？','想像你和家人在'+target+'，你會怎麼介紹'+q.object.name+'？'];
  case 'shop':return ['說說看，這是什麼地方？','在'+target+'還會看到什麼？','想像你要去'+target+'，請家人陪你去。'];
  default:return ['這是什麼？請把數量和東西一起說。','在家裡或商店裡，哪裡會看到'+target+'？','你要怎麼請大人幫忙找'+target+'？']
 }
}
function startExtra(q){
 if(!q||q.plus?.active||(!q.directExtra&&!q.outcome&&!(q.order&&q.solved)))return;
 stop();
 const game=gameOf(q);if(![0,3,4,7].includes(game))return;
 const z=q.plus={active:true,game,index:0,notes:[],used:[],phase:'play'};
 if(game===0){
  z.phase='peek';z.cards=shuffle(q.opts.slice());z.guesses=0;
 }else if(game===3){
  const refs=q.order||db.run.qs.slice(0,db.run.i+1).filter(t=>t.m===3&&bookOf(t.scene)===bookOf(q.scene)).map(t=>t.scene);
  z.frames=refs.slice();z.steps=['請把剛才的故事說一次。'];
 }else if(game===4)z.steps=livingSteps(q);
 else if(game===7){
  const t=expressions.find(e=>e.id===q.idx);
  z.event=t.event;z.art=t.art;
  z.steps=['他可能有什麼感覺？為什麼呢？','如果是你，現在想要什麼？','你會怎麼做？想請誰幫忙？']
 }
 save();play()
}
function extraButton(v,label,c='secondary',attr=''){return btn('plusAct',label,c,v,attr)}
function extraPlay(q){
 const z=q.plus,g=z.game,i=z.index;
 const [title]=plusTitles[g],prompt=z.steps?.[i];
 let content='',controls='',clue='';
 const art=a=>'<div class="extraArt">'+pic(a)+'</div>';
 if(g===0){
  if(z.phase==='peek'){
   content='<p>請大人先閉眼，只有出題的人看圖。</p>'+art(q.art)+'<h1>'+esc(q.word)+'</h1>';
   controls=extraButton('hide','藏好圖卡','primary')
  }else if(z.phase==='describe'){
   content='<h1>小朋友來說線索</h1><p>別說出答案喔！說了哪一種，就點一下。</p><div class="clueTags">'+['長什麼樣？','在哪裡？','有什麼用？','像什麼？'].map((n,k)=>extraButton('tag'+k,n,'secondary','aria-pressed="'+z.used.includes(k)+'"')).join('')+'</div>';
   controls=extraButton('guess','換大人猜','primary')+extraButton('peek','偷看一下','subtle')
  }else if(z.phase==='guess'){
   content='<h1>大人猜猜看</h1><div class="choices n3">'+z.cards.map(([w,a],k)=>extraButton('choose'+k,pic(a)+'<span>'+esc(w)+'</span>','choice')).join('')+'</div>';
   controls=extraButton('hide','再給一個線索')
  }else{
   content=art(q.art)+'<h1>猜到了！是'+esc(q.word)+'</h1><p>共猜了 '+z.guesses+' 次。記下孩子是怎麼描述的。</p>'
  }
 }else{
  if(g===3){
   content='<div class="coveredBook">'+I('book')+'</div><p>圖卡已經收好囉！</p>';
   clue='<div class="recallPics">'+z.frames.map(n=>storyArt(n)).join('')+'</div>';
   if(z.frames.length>1)content+='<div class="storyWords">'+orderWords(z.frames.length).map(w=>'<b>'+w+'</b>').join('')+'</div>'
  }
  if(g===4){
   content=i===0?art(q.object?.art||q.art):'<div class="coveredBook">'+I('home')+'</div>';
   clue=art(q.art)+'<p>'+esc(q.modelLine)+'</p>'
  }
  if(g===7){
   content=art(z.art)+'<p>'+esc(z.event)+'。</p>';
   clue='<p>'+['因為……，所以我覺得……','我現在很想……','我會請……幫我……'][i]+'</p>'
  }
  content+='<h1>'+esc(prompt)+'</h1><div class="row">'+extraButton('hear',I('sound')+'聽問題')+extraButton('hint',z.hint?'收起提示':g===3?'再看圖片':'給我提示','subtle')+'</div>';
  if(z.hint)content+='<div class="extraClue">'+clue+'</div>';
 }
 if(!controls)controls=`<p>家長確認 · 合理的說法都可以</p><div class="row">${['自己說出','提示後說出','還要練習'].map((v,k)=>extraButton('rate'+k,v,!k?'primary':'secondary',!k&&z.helped?'disabled':'')).join('')}</div>`;
 return `<section class="extraGame"><b class="chip">${title}${z.steps?' · '+(i+1)+' / '+z.steps.length:''}</b>
 ${content}${childMic.panel(q)}<div class="extraControls">${controls}</div>
 ${!q.directExtra&&(!q.recall||q.outcome)?extraButton('back','回到原題','subtle'):''}</section>`
}
function handleExtra(q,v){
 const z=q?.plus;if(!z?.active)return;
 const i=z.index,g=z.game,k=+v.slice(-1);stop();
 if(v==='hear')return speakExtra(z.steps[i]);
 if(v==='back'&&!q.directExtra){delete q.plus}
 else if(v==='hint'){z.hint=!z.hint;z.helped=true}
 else if(g===0&&v==='hide')z.phase='describe';
 else if(g===0&&v==='peek'){z.phase='peek';z.helped=true}
 else if(g===0&&v.startsWith('tag'))z.used=z.used.includes(k)?z.used.filter(n=>n!==k):[...z.used,k];
 else if(g===0&&v==='guess')z.phase='guess';
 else if(g===0&&v.startsWith('choose')){
  z.guesses++;
  if(z.cards[k][0]!==q.word){z.phase='describe';save();play();return toast('還沒猜到，再說一個線索吧！')}
  z.phase='done'
 }else if(v.startsWith('rate')){
  if(k===0&&z.helped)return;
  const mark=['自己說出','提示後說出','還要練習'][k];
  const label=g===0?(z.used.length?'線索「'+z.used.map(k=>['外觀','地點','用途','相似處'][k]).join('、')+'」':'描述')+'，家長猜 '+z.guesses+' 次':g===3?'收圖重述':g===4?['命名','換情境','主動使用'][i]:['原因','需求','方法'][i];
  z.notes.push({label,mark,k});z.hint=z.helped=false;
  if(++z.index>=(z.steps?.length||1)){
   q.plusResult=plusTitles[g][0]+' · '+z.notes.map(t=>t.label+' '+t.mark).join('／');
   const needs=z.notes.some(t=>t.k===2);
   if(q.directExtra&&z.notes.some(t=>t.k===1))q.hints++;
   delete q.plus;
   if(q.directExtra)return finish(needs);
   if(q.order&&!q.outcome)return finish()
  }
 }
 save();play()
}
function directFeedback(q){
 return `<section class="feedback"><h1>${q.outcome==='learn'?'一起再練習！':'說完囉，辛苦了！'}</h1><p class="extraResult">${esc(q.plusResult)}</p>${childMic.panel(q)}
 <details class="observe" open><summary>家長觀察</summary>
 ${field('孩子怎麼說？',chooser('expression',['未觀察','單詞','短句','完整句','跟著說'],q.expression))}
 ${field('說得清楚嗎？',chooser('clear',['未觀察','清楚','部分清楚','還要練習'],q.clear))}
 <input id="memo" maxlength="90" value="${esc(q.note)}" aria-label="觀察筆記" placeholder="記下孩子的原話"></details>
 <div class="row foot">${btn('next',acorn+collectLabel(db.run,q),'primary')}</div></section>`
}
// A private notebook per Taiwan week. Keep the parent text out of shared game logs.
const journal=(()=>{
 const prefix='forest.parent.week.v1'+deviceSuffix+'.';
 const fields=[
  ['goal','老師本週的目標','例如，聽完兩組指令，把角色和動作配對。'],
  ['cue','示範句與提示方式','記下課堂例句，或老師怎麼引導。'],
  ['first','第一次聽的反應','先記孩子自己說的話或動作。'],
  ['later','重聽或提示後','哪個部分需要幫忙？再聽一次後有什麼改變？'],
  ['initiated','主動要求說明','孩子有沒有自己問「還有什麼？」或請大人重說？'],
  ['life','生活中的應用','換個人說，或換到餐桌、戶外時，孩子怎麼做？'],
  ['question','下次想問老師','想和老師確認什麼，下一週想試什麼？']
 ];
 const drafts=new Map();
 let monday;
 const stamp=d=>rangeLabel(d,true);
 const move=(d,n)=>isoDate(Date.parse(d)+n*7*dayMs);
 const valid=d=>/^\d{4}-\d{2}-\d{2}$/.test(d)&&Number.isFinite(Date.parse(d))&&localMonday(Date.parse(d))===d;
 const rows=d=>db.log.filter(x=>x.date>=d&&x.date<move(d,1));
 const read=d=>{
  if(drafts.has(d))return drafts.get(d);
  let raw=null,data={},bad=false;
  try{
   raw=localStorage.getItem(prefix+d);
   if(raw){data=JSON.parse(raw);if(!data||typeof data!=='object'||Array.isArray(data))throw Error()}
  }catch{bad=true;data={}}
  const doc={raw,data,bad,dirty:false};drafts.set(d,doc);return doc
 };
 function status(doc){
  const el=$('#journalStatus');if(!el)return;
  el.classList.toggle('issue',!!(doc.bad||doc.dirty));
  el.textContent=doc.bad||doc.dirty?'尚未儲存，請先下載或複製備份。若其他分頁也在編輯，請先核對內容。':doc.raw?'已自動儲存在這台裝置':'輸入後自動儲存'
 }
 function persist(){
  const doc=read(monday);
  try{
   if(doc.bad||localStorage.getItem(prefix+monday)!==doc.raw)throw Error();
   const raw=fields.some(([k])=>doc.data[k]?.trim())?JSON.stringify(doc.data):null;
   if(raw===null)localStorage.removeItem(prefix+monday);
   else localStorage.setItem(prefix+monday,raw);
   doc.raw=raw;doc.dirty=false
  }catch{doc.dirty=true}
  status(doc);return !doc.dirty
 }
 function choices(){
  const set=new Set([localMonday(),monday,move(localMonday(),1),...lessonPlans.map(p=>p.start)]);
  for(const [d,doc] of drafts)if(doc.raw||doc.dirty)set.add(d);
  try{for(let i=0;i<localStorage.length;i++){
   const k=localStorage.key(i);if(k?.startsWith(prefix)&&valid(k.slice(prefix.length)))set.add(k.slice(prefix.length))
  }}catch{}
  return [...set].sort().reverse().map(d=>'<option value="'+d+'" '+(d===monday?'selected':'')+'>'+stamp(d)+(d===localMonday()?' 本週':'')+'</option>').join('')
 }
 function summaryText(list){
  const pair=list.filter(x=>x.topic==='noise'&&x.detail?.includes('配對 · '));
  const num=re=>list.reduce((a,x)=>a+Number(x.detail?.match(re)?.[1]||0),0);
  return ['已完成 '+list.length+' 題',...modes.map((name,i)=>{
   const n=list.filter(x=>gameOf(x)===i).length;return n?name+' '+n+' 題':''
  }),pair.length?'完成配對 '+pair.length+' 題':'',pair.length?'完整複述自己說對 '+pair.filter(x=>x.detail.includes('完整複述 · 自己說對')).length+' 題':'',
  list.some(x=>gameOf(x)===6)?'要求重說　主動 '+num(/主動要求重說 (\d+) 次/)+' 次，提醒後 '+num(/提醒後要求重說 (\d+) 次/)+' 次':''].filter(Boolean).join('\n')
 }
 function open(d=localMonday()){
  if(!valid(d))return;
  monday=d;
  if(!drafts.get(d)?.dirty)drafts.delete(d);
  const doc=read(d),list=rows(d);
  const fieldCard=([k,label,hint])=>`<label class="jField">${label}<textarea rows="2" maxlength="1600" data-note="${k}" placeholder="${esc(hint)}">${esc(doc.data[k])}</textarea></label>`;
  popup(I('book')+'雅文課後練習紀錄',`<section class="journalBox">
   <div class="jHead">${btn('journalAct','‹','secondary','prev','aria-label="前一週"')}<select id="journalWeek" aria-label="選擇週次">${choices()}</select>${btn('journalAct','›','secondary','next','aria-label="後一週"')}</div>
   <div class="jState"><span role="status" id="journalStatus"></span>${btn('journalAct','回本週','subtle','today')}</div>
   <p class="journalPrivacy">家長筆記只存於此瀏覽器，不加入家庭同步，也不傳給雅文。更換裝置或清除網站資料前請先下載。</p>
   <div class="jSummary"><b>當週練習 · ${list.length} 題</b><small>收下橡實後才會列入，按實際練習日期統計。</small>
    ${list.length?`<details><summary>查看遊戲與逐題紀錄</summary><p>${esc(summaryText(list))}</p>${logRows(list.slice().reverse())}</details>`:''}</div>
   <h3>課堂重點</h3>${fields.slice(0,2).map(fieldCard).join('')}
   <h3>在家觀察</h3>${fields.slice(2,6).map(fieldCard).join('')}
   <h3>和老師討論</h3>${fieldCard(fields.at(-1))}
   <label class="jInclude"><input type="checkbox" id="jInclude"> 一併附上逐題紀錄與觀察筆記</label>
   <div class="row">${btn('journalAct','儲存','secondary','save')}${btn('journalAct','預覽給老師','primary','preview')}</div>
   <div class="row">${btn('journalAct','下載本週紀錄','subtle','download')}${btn('journalAct','清除本週筆記','subtle','delete')}</div>
   <div id="jPreview" hidden><label>分享前請先確認內容<textarea readonly rows="10" id="jText"></textarea></label>
   <div class="row">${btn('journalAct','複製給老師','primary','copy')}${btn('journalAct','下載文字檔','secondary','download')}</div></div>
  </section>`,'report journalPanel');
  status(doc)
 }
 function text(){
  const doc=read(monday),list=rows(monday);
  return ['【雅文課後練習紀錄】',stamp(monday),'',
   ...fields.map(([k,name])=>doc.data[k]?.trim()?'【'+name+'】\n'+doc.data[k].trim()+'\n':'').filter(Boolean),
   '【聽聽森林】',summaryText(list),
   ...($('#jInclude')?.checked?list.map(x=>[x.date,modes[gameOf(x)],placeLabel(x),x.type,resultText(x),x.detail,x.note].filter(Boolean).join(' · ')):[])
  ].join('\n')
 }
 function action(v){
  if(v==='prev'||v==='next')return open(move(monday,v==='prev'?-1:1));
  if(v==='today')return open();
  if(v==='save')return toast(persist()?'已儲存本週筆記。':'未能儲存，請先下載備份。');
  if(v==='delete'){
   if(!window.confirm('清除 '+stamp(monday)+' 的家長筆記？練習成績會保留。'))return;
   const doc=read(monday),old=doc.data;doc.data={};
   if(!persist()){doc.data=old;return toast('清除失敗，原筆記已保留。')}
   return open(monday)
  }
  const out=text();
  if(v==='download'){
   const a=document.createElement('a');
   a.href=URL.createObjectURL(new Blob(['\ufeff',out],{type:'text/plain;charset=utf-8'}));
   a.download='雅文課後練習紀錄_'+monday+'.txt';document.body.append(a);a.click();a.remove();
   setTimeout(()=>URL.revokeObjectURL(a.href),3000);return
  }
  const box=$('#jPreview'),el=$('#jText');box.hidden=false;el.value=out;
  if(v==='preview')return box.scrollIntoView({block:'nearest'});
  if(v==='copy'){
   const fallback=()=>{el.focus();el.select();toast('請長按選取文字，再點複製。')};
   if(!navigator.clipboard?.writeText)return fallback();
   return navigator.clipboard.writeText(out).then(()=>toast('已複製，請自行貼給老師。'),fallback)
  }
 }
 document.addEventListener('input',e=>{
  const k=e.target.dataset?.note;
  if(!k||!fields.some(([id])=>id===k)||!$('#journalStatus'))return;
  const doc=read(monday);doc.data[k]=e.target.value;doc.dirty=true;persist();
  $('#jPreview').hidden=true
 });
 document.addEventListener('change',e=>{
  if(e.target.id==='journalWeek')open(e.target.value);
  if(e.target.id==='jInclude')$('#jPreview').hidden=true
 });
 return {open,action}
})();


upgradeRound();voices();home();sync.start();
})();
