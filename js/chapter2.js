"use strict";
/* ================= 第二章〈還命〉（2026-12-26 改版） =================
   台詞以 docs/第二章_心聲版逐句劇本.md 為準，長對話放在 script2.js；文件、目標句、提示以 docs/第二章_新版規劃.md 為準。
   標 [增] 的句子是接操作時補的，列在 docs/劇本修正清單.md。
   劇本【】裡沒有對應動畫的動作，用沒有名牌的短敘述顯示（n2）。
   地點：小院 yard、閨房 home、渡口 ferry、前鋪 shop、櫃檯後面 front、工房 workshop、
   閣樓 attic、師傅的房間 master、天井 courtyard、內房 bride、紙裡 inside；尾聲另用 hall。
   這個檔案：共用、文件、提示、場景、題 1～7。題 8～12 與結尾在 chapter2b.js。 */
var W="蘇挽月",J="陸景行",K="紙人小孩",G="顧長生",CS="蘇挽月（心聲）";
function lines(who,arr){return arr.map(function(t){return Array.isArray(t)?t:[who,t]})}
function w2(){return lines(W,Array.prototype.slice.call(arguments))}
function j2(){return lines(J,Array.prototype.slice.call(arguments))}
function n2(t,fn){return ["",t,fn]}   /* 短敘述，沒有名牌 */
/* 第三、四章也用 */
function hs(x,y,label,ls,w,h){hotspot(x,y,label,function(){say(typeof ls==="function"?ls():ls)},w,h)}
function cord(d,c){return '<path d="'+d+'" fill="none" stroke="#1a0605" stroke-width="17" stroke-linecap="round" opacity=".5" transform="translate(4 7)"/><path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="13" stroke-linecap="round"/><path d="'+d+'" fill="none" stroke="#e08e74" stroke-width="2" stroke-dasharray="5 9" opacity=".7"/>'}

/* 答錯：第一、二次只說短句，第三次（之後每三次）說方向 */
function miss2(k,short,hint){
  var m=S.flags.miss=S.flags.miss||{};m[k]=(m[k]||0)+1;failSnd();
  return m[k]%3?short:hint;
}
function nope2(){dropSel1();say(w2("用不上。"))}                                            /* [增] */

["yard","home","ferry","workshop","inside"].forEach(function(k,i){SCENES[k]={img:"",name:["蘇家小院","閨房","渡口","工房","紙裡"][i]}});
STORY_BG.ferry2="story_ferry";STORY_BG.tea2="story_tea";STORY_BG.rabbit2="story_rabbit";STORY_BG.hole2="story_hole_view";STORY_BG.hand2="story_paper_hand";
STORY_BG.walkin2="story_double_walk";STORY_BG.face2="story_face_off";STORY_BG.insideDoor2="bg_inside_door";STORY_BG.inside2="bg_inside_view";STORY_BG.shrine2=B+"cu_shrine_open.webp";
STORY_BG.front2="bg_front";STORY_BG.court2="bg_courtyard_open";STORY_BG.doubleA2="cu_double_face";STORY_BG.doubleB2="cu_double_blank";

/* ---------------- 花碼：用筆畫畫，不靠手機字型 ---------------- */
var HM2=["","M30 10V70","M20 10V70M40 10V70","M14 10V70M30 10V70M46 10V70","M12 14L48 68M48 14L12 68","M40 8L18 40Q8 66 30 70Q52 70 46 50Q40 36 18 42","M30 8V32M8 46H52","M30 8V28M8 42H52M8 60H52","M30 6V24M8 36H52M8 51H52M8 66H52","M22 8Q18 22 8 30M16 24H44Q36 54 8 72M18 38Q32 60 52 72"];
function hm2(n){return '<svg class="hm" viewBox="0 0 60 80" role="img" aria-label="花碼">'+(n>9?'<path d="M14 10V70"/><ellipse cx="40" cy="42" rx="13" ry="20"/>':'<path d="'+HM2[n]+'"/>')+"</svg>"}

/* ---------------- 道具 ---------------- */
function item2(k,name,desc,file,hint,extra){ITEMS[k]=Object.assign({name:name,desc:desc},extra||{});ITEM_FILES[k]=file;ITEM_HINTS[k]=hint}
item2("letter2","無名信","火漆缺角的信，封口寫著「挽月親啟」。信紙是從帳本撕下來的，左下角留著半個符號。",B+"item_letter.png","信紙角上的符號，送貨單上也有。封口的火漆，只有一個人蓋得出來。",{doc:"d2letter"});
/* 印樣紙、花印、名冊現在不進道具欄；登記留著給舊存檔 */
item2("sealSheet","印樣紙","照著印面描下來的薄紙，共五個印樣。旁邊寫著哪一枚是她的。",svgUri('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><path d="M18 34L176 20L186 164L26 180Z" fill="#c9b98e" stroke="#4f4022" stroke-width="4"/><path d="M18 34L176 20L180 74L22 90Z" fill="#d8caa0" opacity=".6"/><g fill="none" stroke="#8c1d1b" stroke-width="6"><path d="M40 52L72 49L75 76L56 90L43 91Z"/><path d="M96 48H122L132 58L133 84H98Z"/><path d="M150 50L166 42L168 76L148 78Z"/><circle cx="72" cy="134" r="19"/><path d="M134 112A21 21 0 1 0 154 142A17 17 0 1 1 134 112Z"/></g></svg>'),"送貨單寫了：缺角的那枚是掌櫃私印，不出櫃。有人不承認的時候，拿給他看。");
item2("sealFlower","花印","一朵月亮花的印章。印樣紙上寫著「我的」。","seal_flower","名冊上寫，名在冊上，印在名下。");
item2("halfKnot","半個同心結","蘇挽月自己打的左半個同心結，線頭留得很長，像在等另一半接上來。","item_half_knot","它要留在頭七夜的路上，繫在景行最後才走得到的地方。",{red:true});
item2("smallScissors","小剪刀","剪紅繩用的小剪刀，刃口很利，柄上纏著褪色的紅布。",B+"item_scissors.png","要細細挑開、輕輕剪斷的東西，都用得上。用過別丟。");
item2("moonBox","月亮木盒","蓋上刻著一彎月亮的小木盒。放過糖，放過針線。","item_moon_box","寫給景行的信，要有個盒子裝。");
Object.defineProperty(ITEMS.moonBox,"doc",{get:function(){return S&&S.flags.boxed?"letter":""}});
item2("blouse","白布衫","穿了三年的白布衫，領口都軟了。左邊袖口收過一圈。","item_blouse","穿過的衣，才算她的。扎紙人的時候用。");
item2("sugarBag","一小包紅糖","擱在天井門邊的一小包，有淡淡甜香。",B+"item_sugar.png","天井的紙人小孩只認甜的。放進它手裡的紅包袋。");
item2("contract","還命契","發黃的契紙，是師傅的抄本。借壽二十年，由徒弟一名，拜堂抵還。",B+"scene_contract.png","上面有景行的名字。有樣東西，會跟著這個名字走。",{doc:"d2contract"});
item2("roster2","師徒名冊","藍布封面的舊冊子。生記收過的徒弟，都寫在裡面。","item_roster","入冊的規矩寫在裡面。要用的時候，得帶在身上。",{doc:"d2roster"});
item2("badFace","裁壞的紙臉","嘴角裁壞了的一張紙臉。畫的是陸景行。","item_bad_face","有人說替身能去。拿這張給他看。");
item2("newLock","新銅鎖","一把新的銅鎖，配兩把一樣的銅鑰匙。師傅本來打算換上去的。","item_new_lock","日子鎖他算得出來。換一把他算不出來的。");
item2("strips","竹篾","從桌邊舊架上抽出來的竹篾，乾透了，又輕又韌。","item_strips","旁邊的材料桌，扎骨架用。");
item2("pole2","竹竿","撈井用的長竹竿，乾黃結實。",B+"item_bamboo.png","整根拿來就能撈。工房裡有鋸子。");
item2("poleCut2","竹竿（兩截）","從中間鋸斷的竹竿，斷口很新。",B+"item_bamboo_short.png","放回天井的竹籃，讓他自己接。");
item2("ladderRope","閣樓梯的繩頭","拉住這條繩，閣樓的木梯就收上去。",B+"item_rope.png","要掛在一個時辰到了才會放下來的地方。");
item2("halfKnotJ","景行的半個同心結","黃昏時她給他的那一半。他一直收在懷裡，線頭磨得有點毛了。","item_half_knot","兩個半結要接在一起。她那半，還繫在神龕邊。",{red:true});
item2("brushL2","紅筆（左邊那枝）","筆尖的紅乾掉了，看不出是什麼。","item_brush_dry","沾水就知道。硃砂會沉。");
item2("brushR2","紅筆（右邊那枝）","筆尖的紅乾掉了，看不出是什麼。","item_brush_dry","沾水就知道。硃砂會沉。");
/* 第一章已有的道具，第二章提示不同 */
var ITEM_HINTS_CH2={
  shrineKey:"契上寫，買路錢三文，方得神龕之鑰。哪裡剛好收三文錢？",
  copperKey:"契上寫，敬天地人三香，方開喜房之門。放在敬完香才拿得到的地方。",
  coin:"三枚分兩處放。有個孩子手心只放得下一枚，剩下的要沉得下去。",
  rope:"綁得住人的那種。"
};
function itemHints2(k,f){
  if(k==="contract"&&f.nameHers)return f.roadOn?"最後才看得到的地方，在神龕裡。":"上面現在是她的名字了。先收好。";
  if(k==="contract"&&!f.tried)return "閣樓那個替身，認不認這張契？放到它手上試試。";
  if(k==="contract"&&!f.tied)return "契往哪裡，它就往哪裡。";
  if(k==="contract")return "師傅說與景行無關的時候，拿給他看。";
  if(k==="moonBox"&&f.boxed)return "他會掃床底。別人不會。";
  if((k==="shrineKey"||k==="copperKey"||k==="coin")&&!f.roadOn)return "現在還用不到。信寫好、裝進木盒以後，回天井再用。";
  return ITEM_HINTS_CH2[k];
}

/* ---------------- 八份文件與月份牌 ---------------- */
function row2(a,n,b){return '<span class="row2"><b>'+a+"</b>"+hm2(n)+"<b>"+b+"</b></span>"}
DOCS.d2letter={style:"letter",body:["~（封口）挽月親啟","","頭七夜，紙人替身已備好。","{景行拜堂，還是妳拜堂，妳選。}","","~（信紙是從帳本撕下來的，左下角留著半個頁碼：<b class=\"hm-big\">"+hm2(8)+"</b>）"]};
DOCS.d2bill={style:"bill",title:"送　貨　單",body:["生記紙舖　六月十五　蘇宅　收",row2("紅紙",4,"四張"),row2("白紙",5,"五張"),row2("細麻線",6,"六束"),row2("竹篾",7,"七根"),row2("金箔",8,"八片"),row2("漿粉",9,"九兩"),
  "{帳上用帳印，貨上用貨印。缺角的那枚是掌櫃私印，不出櫃。}",">送貨人　陸景行（圓印）"]};
DOCS.d2ferry={style:"board",title:"望　津　渡",body:["酉時二刻　五點半　開","戌時　　　七點　　開（末班）","卯時　　　五點　　頭班回","{末班開出，天亮前無船。}"]};
DOCS.d2contract={style:"bill",title:"還　命　契"};
Object.defineProperty(DOCS.d2contract,"body",{get:function(){
  var f=S?S.flags:{};
  return ["民國三年九月十六立","立契人　顧長生","{借壽二十年，滿期身故。}","頭七夜，由徒弟一名，拜堂抵還。",
    "徒弟　"+(f.nameHers?'<span class="blot hers"><i>蘇挽月</i></span>':'<span class="blot'+(f.blotSeen?" thin":"")+'"><i>陸景行</i></span>'),"",
    "戌時三刻開門，子時正收帳。","買路錢三文，方得神龕之鑰。","敬天地人三香，方開喜房之門。","兩者俱備，方可入堂。","堂上要有兩人。一人不到，所救八人，照數收回。","不可強拉。自願來拜，方可作數。","",
    "~見證人　（這一欄被人整齊裁掉了）","借者親還，須有<span class=\"cutword\">丿</span>","~（最後一個字壓在裁口上，只剩一撇）","","~（頁邊）塗了七次。隔天，名字又浮出來。"];
}});
DOCS.d2roster={style:"manual",title:"師徒名冊",body:["陸景行　民國十三年入冊　十歲　　<b class=\"thumb2\"></b>","~（紅指印）","蘇挽月　民國十五年　　　十歲　　旁學","~（沒有印）","#入冊的規矩","不磕頭，不擺酒。","名在冊上，印在名下，師傅喝過的茶，徒弟喝完。","{三件缺一件，只算旁學。先印，後茶。}"]};
DOCS.d2drafts={style:"letter",body:["~（第一張）","挽月，妳帶景行走。走得遠遠的，別再回望津鎮。","<s>帶景行走</s>　{走不掉。契認名字，不認路。}","","~（第二張）","挽月，這門親事我不答應。以後別來了。","<s>不答應</s>　她不會信。","","~（第三張）","頭七夜，紙人替身已備好。景行拜堂，還是妳拜堂，妳選。","要寫得夠狠，她才會怕，才會走。"]};
DOCS.d2seven={style:"notice",title:"做　七",body:["{身故那天，算第一天。}","第七天，頭七。第十四天，二七。","數錯一天，魂走空門。","頭七陳設：天井的香爐，移到靈堂。"]};
DOCS.d2manual={style:"manual",title:"扎紙手記",body:["#替身","替身不是紙人。紙人給死人用，替身要騙過收帳的。","要三樣：本人穿過的衣，本人剪下的髮，本人的臉。","三樣到齊，它就站得住。到齊以前，拿繩子綁著，別讓它倒，也別讓它走。","~（頁邊）繩頭掛鐘錘。時辰一到，梯落，門開。","~（頁邊）三樣都有了，還是騙不過。缺什麼？","~（頁邊）契給它拿著，字過去了，又退回來。",
  "#扎人","身骨與本人齊。{手骨，取身骨三分之一。}","本人身上有疤、有缺，紙身照缺。疤在哪一指，哪一指不接。","補全了，就不是本人。","先白衣，後點腮。眼睛留到最後，沒有把握就別點。","#漿糊","一碗粉，三碗水。","從夏至那天起，天潮，水減半碗。"]};
DOCS.d2cal={style:"calendar",body:["民國二十三年","#六月","#廿二","星期五","","~舊曆五月十一","~夏至"]};

/* ---------------- 三級提示 ---------------- */
HINTS.c2seal=["送貨單寫了哪枚印不出櫃。","她描的是印面，蓋出來左右會相反。","選缺左下角的方印印樣，翻面，疊到火漆上。"];
HINTS.c2knot=["圖拼起來，看看上面寫的字。娘坐在哪裡？","面對面時，她的左手在你的右邊。","左線壓右線，右線穿圈，拉到記號。"];
HINTS.c2stitch=["信還沒看完。背面還有東西。","那道棉線用手扯，紙會破。要有剪刀。","拿梳妝台抽屜裡的小剪刀，點信封背後的棉線。"];
HINTS.c2ledger=["信紙角上有個符號，送貨單上也有。",hm2(8)+"是八。帳本少了第八頁。","翻到"+hm2(9)+"，把油燈移到後面，用剪刀挑開。"];
HINTS.c2walker=["它跟著契走。契往哪裡，它就往哪裡。","它不能跟下樓。柱子旁邊有繩子，把它引過去。","拿著還命契，點柱子旁邊的亮處，點到它走過去為止。"];
HINTS.c2try=["師傅做的替身就在閣樓。契肯不肯認它？","拿契給它試試。","選還命契，點紙人。"];
HINTS.c2talk=["他每否認一次，你身上都有一樣東西能拆穿他。","火漆、塗掉的名字、裁壞的嘴角。看他現在說的是哪一句。","依序選無名信、還命契、裁壞的紙臉，點師傅。"];
HINTS.c2pupil=["契上寫的是「徒弟一名」。","點桌上的名冊，看入冊要哪三件事。先印，後茶。","花印蓋在「蘇挽月」底下，再把師傅的茶拿到自己嘴邊。"];
HINTS.c2gate=["鎖上的紙條扯掉了半張。底下刻著什麼？","「入門」要三件事，櫃檯上的師徒名冊寫著。","三個環由左到右轉成「名」「印」「茶」，再按鎖扣。"];
HINTS.c2date=["契上算得出他哪天走。鎖牌背面，還有一行字。","頭七，要從九月十六開始數，當天算第一天。","九月廿二。"];
HINTS.c2give=["它要的東西，你身上有。","它左手提著紅包袋。","選紅糖，放進它左手的紅包袋。"];
HINTS.c2kid=["鑰匙握在它的哪一隻手？","它像鏡子，左右相反。學的是你上一個動作。","先張開左手，再低頭，讓它跟上。"];
HINTS.c2kidkey=["它的手張開了。","鑰匙就在它的手心。","點紙人小孩手心裡的鑰匙，拿走它。"];
function kidKey2(f){return f.kidOpen?"c2kidkey":f.kidSugar?"c2kid":"c2give"}
HINTS.c2bench=["尺寸刻在桌沿，配方在手記，日子在月份牌。","手骨是身高的三分之一，量繩摺三折就是；有疤的地方照缺；夏至起水減半碗；衣要穿過的。","四尺八、一尺六，左手少小指、左袖收緊；粉兩勺、水五勺；白布衫、頭髮，照過銅鏡再描臉點腮。"];
HINTS.c2mirror=["前兩句在結法圖上。","字要反著寫。寫完信，拿手鏡照照他會看見什麼。要抹掉的，是信裡說過的。","結從心起，線從手來，先鬆左，後放右，紅線引路，門自開。架起手鏡，抹掉左、右。"];
HINTS.c2hide=["信裝好了。放在哪裡，只有他找得到？","有一個地方，只有他會掃。","選月亮木盒，點內房的喜床，推到床底。"];
HINTS.c2inside=["他每天離開時，最後一個聲音是什麼？","沒聽到上鎖，或上鎖後還有聲音，就是還在。","七月動；八月、九月初不動；九月十五先聽，十六再動。"];
HINTS.c2eyes=["桌上兩包紅粉，紙包上寫了用途。","硃砂沾水會沉。","選下沉的那枝筆，點兩隻眼睛，再叫蘇挽月。"];
/* 題 10 第三級依目前還沒放對的東西逐樣說明 */
HINTS.c2road=["點神龕前的影子，看他走到哪裡停下來。","停下來的地方，少的是哪一樣？買路的錢是三文；內房的鑰匙，要在敬天地人的地方拿。",""];
Object.defineProperty(HINTS.c2road,2,{get:function(){return roadHint2()}});
/* 題與題之間的指引 [增] */
HINTS.c2out=["兩件事都做完了，可以出門。","小院左邊的門通往街上。","走院門到渡口，再點石階往紙舖。"];
HINTS.c2toShop=["紙舖不在這裡。","從小院的院門出去，過了渡口就是。","小院左邊的門 → 渡口 → 石階。"];
HINTS.c2drafts=["師傅今天燒過東西。","工房角落的火盆，紙沒燒乾淨。","點火盆，撥開紙灰，把最上面那張轉到燒掉的角對齊，再一張一張掀開。"];
HINTS.c2face=["替身的臉，師傅做了不只一張。","閣樓地上有一疊紙臉。","點閣樓左邊的紙臉堆，拿一張走。"];
HINTS.c2rope=["它走到柱子邊了。別讓它再跟著走。","柱子底下就有一捆麻繩。","點柱腳的麻繩，先繞左邊，再繞右邊。"];
HINTS.c2wait=["該問的都齊了。","竹篾聲停了。工房那扇門透著光。","點工房左邊的房門，進師傅的房間。"];
HINTS.c2lock=["師傅走以前，本來要換一把鎖。","他房裡的桌上還有東西。","到師傅的房間，拿桌上的新銅鎖和鑰匙。"];
HINTS.c2strips=["骨架要用乾透的竹篾。","材料桌上有兩片試骨，都彎彎看。長的，桌邊就有。","彎過兩片試骨，再點桌邊那架拆下來的舊架，抽出竹篾。"];
HINTS.c2self=["描臉以前，先看看自己。","梳妝台上有銅鏡。","離開材料桌，點梳妝台的銅鏡，再回來描臉。"];
HINTS.c2blouse=["要她穿過的衣。","她學扎紙的時候，穿的是哪一件？","到工房，拿牆上那件白布衫。"];
HINTS.c2cutter=["要有剪刀。","家裡的梳妝台抽屜，有一把剪紅繩的。","回閨房，拉開抽屜拿小剪刀。"];
HINTS.c2box=["信寫好了，還沒裝。","梳妝台上有個刻著月亮的木盒。","點梳妝台上的信，裝進月亮木盒。"];
HINTS.c2meet=["有一把鑰匙，還在別人手裡。","天井的紙人小孩，右手握著東西。","到天井，點紙人小孩。"];
HINTS.c2sugar=["它只認甜的。","工房往天井的門邊，擱著一小包東西。","回工房，拿門邊那一小包紅糖。"];
HINTS.c2coin=["契上寫了買路錢的數目。","三枚舊錢，師傅單獨收著。","到櫃檯後面，拉開零錢匣，拿三枚銅錢。"];
HINTS.c2start=["東西都準備好了。","路要從天井開始鋪。","回到天井。"];
HINTS.c2thread=["路鋪好了。還剩內房裡的她。","缺的那一樣，要用紅線牽。","進內房，點紙人新娘，再點紅線。"];
HINTS.c2knock=["她不能說話。但店裡有一種聲音，他一定會回頭。","他看著這邊時不能動。等他轉開。","等他轉過身，點天井中間的門框。"];
HINTS.c2nod=["他在等一個回答。","他抬著頭的時候，什麼都不能做。","等他低下頭，再點紙人新娘的頭。"];
HINTS.c2join=["同心結一人一半。她那半，還繫在神龕邊。","先跟她說話。你懷裡還有半個。","點蘇挽月，再選半個同心結，點神龕。"];

/* 現在該做哪一題。回傳 HINTS 的代號 */
function ready2(f){return !!(f.contractTaken&&f.badFaceTaken&&f.tried&&f.tied&&docRead("d2drafts"))}
function need2(f){
  if(f.touDone||!f.contractTaken)return "";
  if(f.waitSeen||ready2(f))return f.talk===3?"pupil":f.talk==null?"wait":"talk";
  if(!f.tried)return "try";
  if(!f.tied)return f.figIn?"rope":"lead";
  /* 剩一件就指那一件；兩件都缺，先指人在的地方 */
  var face=!f.badFaceTaken,draft=!docRead("d2drafts");
  return face&&draft?(S.scene==="workshop"||S.scene==="courtyard"?"draft":"face"):face?"face":"draft";
}
function current2(f){
  if(S.view==="c2kid"&&!f.kidDone)return f.kidSugar||has("sugarBag")?kidKey2(f):"c2sugar";   /* 站在它面前，就提示它的事 */
  if(f.debtPaid)return "c2join";
  if(f.epi)return !f.knockDone?"c2knock":!f.nodDone?"c2nod":"c2eyes";
  if(f.inside)return "c2inside";
  if(f.roadDone)return "c2thread";
  if(!f.sealDone)return "c2seal";
  if(!f.stitchCut&&(f.knotDone||S.view==="c2back"||f.scissorsTaken&&S.view!=="c2knot"&&S.view!=="c2drawer"))return "c2stitch";
  if(!f.knotDone)return "c2knot";
  if(!f.shopIn)return S.scene==="yard"||S.scene==="home"?"c2out":"c2toShop";
  if(!f.ledgerDone)return !has("smallScissors")&&f.ledgerLit?"c2cutter":"c2ledger";
  if(!f.touDone){
    /* 三條線同時開著：先給目前這個地點能做的 */
    if(S.scene==="courtyard"&&!f.kidDone&&(f.kidSugar||has("sugarBag")))return kidKey2(f);
    var n=need2(f);
    if(S.scene==="workshop"&&!docRead("d2drafts")&&!f.waitSeen)return "c2drafts";
    return {pupil:"c2pupil",wait:"c2wait",talk:"c2talk","try":"c2try",rope:"c2rope",lead:"c2walker",face:"c2face",draft:"c2drafts"}[n];
  }
  if(!f.gateOpen)return "c2gate";
  if(!f.dateDone)return "c2date";
  if(!f.benchDone){
    var b=f.bs||0;
    if(!b&&!f.stripsOut&&!has("strips"))return "c2strips";
    if(b===4&&!has("blouse"))return "c2blouse";
    if(b===5&&!has("smallScissors")&&!f.hairCut)return "c2cutter";
    return b===6&&!f.selfSeen?"c2self":"c2bench";
  }
  if(!f.wipeDone)return "c2mirror";
  if(!f.boxed)return "c2box";
  if(!f.roadOn)return S.scene==="bride"&&has("moonBox")?"c2hide":"c2start";
  if(!f.kidDone)return !f.kidMeet?"c2meet":f.kidSugar||has("sugarBag")?kidKey2(f):"c2sugar";
  return !f.coinsTaken?"c2coin":!f.newLockTaken?"c2lock":"c2road";
}
/* 身上最多五樣（Jim，2026-12-27）。放不下就不拿，回傳 true */
var HAND2=5;
function handFull2(n){
  if(Object.keys(S.inv).length+(n||1)<=HAND2)return false;
  dropSel1();say(w2(S.flags.roadOn?"手上拿滿了。先放好幾樣。":"手上拿滿了。先用掉幾樣。"));return true;   /* [增] */
}
/* 舊存檔：以前早早就拿在身上的東西，放回現在的地方 */
function slim2(f){
  if(S.inv.rope){delete S.inv.rope;if(S.selected==="rope")S.selected=null;renderInv();renderHotspots()}   /* 麻繩現在放在柱腳 */
  /* 閣樓改版（2026-12-30）：先試契，再引開、綁住。契不再壓在柱腳，也不留在它手上 */
  if(!f.r5){   /* 2026-12-30 改版以前的存檔：信已經收在身上；拿過糖就是留過字條 */
    f.r5=true;if(f.sealDone)f.stitchCut=true;
    if(f.sugarTaken||f.roadDone)f.noteLeft=true;
  }
  if(f.post){S.inv[f.post.k]=Math.max(S.inv[f.post.k]||0,f.post.n||1);f.post=null}
  if(f.asked&&!f.tried)S.inv.contract=1;
  f.asked=false;
  if(!f.tried&&!f.tied)f.figIn=f.ropeOn=f.wrapL=false;
  if(f.roadOn)f.ghostSeen=true;
  /* 天井門鎖（2026-12-30）：問完師傅以前進不去；以前的存檔已經在裡面辦過事，門就算開了 */
  if(f.touDone&&(f.dateSeen||f.dateDone||f.kidMeet||S.scene==="courtyard"||S.scene==="bride"))f.gateOpen=true;
  else if(!f.touDone&&!f.epi&&S.scene==="courtyard"){S.scene=at2="workshop";S.view=null;S.history=[{scene:"shop",view:null}];hideCloseup();setSceneBg()}
  if(S.view==="c2double"){if(f.tried&&(f.tied||!f.ropeOn)){S.view=null;S.history=S.history.filter(function(h){return h.view!=="c2double"});hideCloseup()}else showCloseup(S.view)}
  renderInv();renderHotspots();updateObjective();
  if(f.slim)return;
  f.slim=true;if(f.inside||f.epi||f.roadDone)return;
  var v=S.inv;
  if(f.talk===0&&!v.letter2)v.letter2=1;
  if((f.talk===3||f.touDone)&&f.rosterTaken)f.rosterOut=true;
  delete v.sealSheet;delete v.sealFlower;delete v.roster2;
  if(f.touDone){delete v.letter2;delete v.badFace}
  if(f.kidDone)delete v.sugarBag;
  /* 還沒放出去的銅錢、鎖和鑰匙，回到原本的地方 */
  if(v.coin===3){delete v.coin;f.coinsTaken=false}
  if(v.newLock&&v.copperKey===2){delete v.newLock;delete v.copperKey;f.newLockTaken=false}
  delete v.ladderRope;
  if(v.pole2||v.poleCut2&&Object.keys(v).length>HAND2){delete v.pole2;delete v.poleCut2;f.poleTaken=false}
  if(!f.roadOn){
    delete v.halfKnot;
    if(!f.boxed)delete v.moonBox;
    if(v.blouse&&!f.benchSeen){delete v.blouse;f.blouseTaken=false}
    if(v.sugarBag&&!f.kidMeet){delete v.sugarBag;f.sugarTaken=false}
  }
  if(S.selected&&!v[S.selected])S.selected=null;
  if(S.view)showCloseup(S.view);
  renderInv();renderHotspots();updateObjective();
}
function goal2(f){
  if(f.debtPaid)return "她那半個結，還在神龕邊等。";                                       /* [增] */
  if(f.epi)return !f.knockDone?"敲三下，他會記得。":!f.nodDone?"他在等一個回答。":"先點眼睛，才能叫她。";   /* 前二 [增] */
  if(f.inside)return "他走了，我才能動。";                                                 /* [增] */
  if(f.roadDone)return "缺的那一樣，我用紅線牽給她。";                                       /* [增] */
  if(f.boxed&&!f.roadOn)return "木盒要放在只有他找得到的地方。";                            /* [增] */
  if(f.boxed)return "把路鋪好。讓他來，但別讓他太快。";
  if(f.benchDone)return "留話給景行。只有他看得懂的那種。";
  if(f.touDone&&!f.gateOpen)return "去內房，得先開天井這道門。";                          /* [增] */
  if(f.touDone)return "去內房，扎一個我。";
  var n=need2(f);
  if(n==="talk")return ["他說，信上沒有他的名字。","他說，跟景行無關。","他說，替身扎好了。"][f.talk||0];
  if(n)return {pupil:"入冊要三件事，我已經有一件了。",wait:"竹篾聲停了。這回，我要他看著我說。",rope:"它走到柱子邊了。別讓它再跟著我。",lead:"它跟著契走。得把它留在樓上。",
    "try":"信裡那個替身，真能替他嗎？",face:"那些紙臉，怎麼全剪破了？",draft:"又是那股焦味。從工房飄上來的。"}[n];
  if(f.shopIn)return "信紙是從哪裡撕下來的？";
  if(f.sealDone)return !f.stitchCut?"信封背後那道線，剪開來看。":f.knotDone?"去紙舖。":"去紙舖。出門前，把我那半個結打好。";   /* 第一句 [增] */
  return "先弄清楚這封信是誰寫的。";
}

/* ---------------- 走動 ---------------- */
var PATH2={yard:[],home:["yard"],ferry:["yard"],shop:[],front:["shop"],attic:["shop","front"],workshop:["shop"],master:["shop","workshop"],courtyard:["shop","workshop"],bride:["shop","workshop","courtyard"],hall:["shop"]};
function go2(id){
  var p=S.flags.epi&&id==="courtyard"?["shop","hall"]:PATH2[id];
  S.history=p.map(function(s){return {scene:s,view:null}});
  goScene(id);
}
/* 閨房的東西分布在左右兩側，窄螢幕改成以寬度為準、靠上對齊，不裁掉兩邊 */
function wide2(){var p=$("phone");return S.scene==="home"&&!S.view&&p.clientWidth/p.clientHeight<.5625}
function pos2(x,y){var p=$("phone");return wide2()?{x:x,y:y*(p.clientWidth/.5625)/p.clientHeight}:picPos(x,y)}
function fr2(x,y,w,h){var a=pos2(x-w/2,y-h/2),b=pos2(x+w/2,y+h/2);return [(a.x+b.x)/2,(a.y+b.y)/2,b.x-a.x,b.y-a.y]}
function it2(html,x,y,w,h,cls){var p=fr2(x,y,w,h);return sceneItem(html,p[0],p[1],p[2],p[3],cls)}
function hs2(x,y,label,fn,w,h){
  var p=fr2(x,y,w,h),l=Math.max(0,p[0]-p[2]/2),r=Math.min(100,p[0]+p[2]/2);
  hotspot((l+r)/2,p[1],label,typeof fn==="function"?fn:function(){dropSel1();say(fn)},r-l,p[3]);
}
/* 底部的東西在矮螢幕會被物品欄蓋住：必須露出來的圖片高度 % */
var RISE2={front:91.8,courtyard:91,workshop:91.5,attic:93};
function rise2(s){return RISE2[s]?picPos(50,RISE2[s]).y/100*$("phone").clientHeight-$("inventory").offsetTop:0}
function seen2(x,y){var p=pos2(x,y);return {x:p.x,y:p.y-(S.view?0:Math.max(0,rise2(S.scene))/$("phone").clientHeight*100)}}
function pick2(k,n,x,y,cb){var p=seen2(x,y);takeIntoInventory(k,n,p.x,p.y,cb)}
/* 把一張近照的一小塊原樣貼在同一個位置，給局部動作用 */
function crop2(key,x,y,w,h,cls,id){
  return ci1('<div class="crop2 '+(cls||"")+'"'+(id?' id="'+id+'"':"")+' style="background-image:url('+art(key)+");background-size:"+(10000/w)+"% "+(10000/h)+"%;background-position:"+((x-w/2)/(100-w)*100)+"% "+((y-h/2)/(100-h)*100)+'%"></div>',x,y,w,h);
}

function bg2(s,f){
  if(f.epi)return s==="courtyard"?art("bg_courtyard_open"):s==="shop"?art("bg_shop_night"):s==="hall"?art("bg_hall"):null;
  return art({yard:"bg_yard",home:f.sealDone?"bg_home_b":"bg_home",ferry:"bg_ferry",front:"bg_front",workshop:f.waitSeen?"bg_workshop_empty":"bg_workshop",attic:"bg_attic",
    master:f.touDone?"bg_master_left":"bg_master_tea",courtyard:"bg_courtyard_open",inside:"bg_inside_view"}[s])||(s==="bride"?f.benchDone?B+"bg_inner_room.webp":art("bg_inner_empty"):null);
}
function tint2(s,f){
  if(s==="home"&&$("phone").clientWidth/$("phone").clientHeight<.5625)return "wide-bg";
  if(f.epi)return "";
  if(s==="shop"||s==="courtyard")return "t-night";
  if(s==="bride"&&f.benchDone)return "t-dim";
  return "";
}

/* 走進一個地方 */
var at2=null;   /* 上一次待的場景：從近照退回來，不算剛走進來 */
function entered2(){
  var f=S.flags,s=S.scene;
  if(S.view||f.epi||f.inside)return;
  var fresh=at2!==s;at2=s;
  function once(k,ls,cb){if(f[k])return false;f[k]=true;say(ls,cb);return true}
  /* 還沒綁住就下樓：它跟到樓梯口 */
  if(s!=="attic"&&f.tried&&!f.tied&&!f.ropeOn){f.lp=0;f.figIn=false;if(once("tailed",tale2("tailed"),updateObjective))return}
  if(ready2(f)&&!f.waitSeen&&s==="workshop"){
    f.waitSeen=true;setSceneBg();renderHotspots();
    say(tale2("wait"),updateObjective);f.doorSeen=true;return;
  }
  if(s==="workshop"&&f.waitSeen&&!f.touDone&&!f.doorSeen){f.doorSeen=f.shopFloor=true;say(tale2("waitDoor"),updateObjective);return}
  if(s==="yard")once("yardIn",tale2("yard"));
  if(s==="ferry"&&f.touDone&&!f.roadDone)once("ferryTou",tale2("ferryTou"));   /* [增]：師傅去了渡口 */
  if(s==="shop"&&f.roadOn&&!f.roadDone&&!f.noteLeft){leaveNote2(f,tale2("sugarStop"));return}
  if(s==="shop"&&!f.shopIn){f.shopIn=true;scrape2();say(tale2("shopIn"),updateObjective)}
  if(s==="workshop"&&!f.waitSeen){
    if(f.shopFloor)scrape2();
    else{f.shopFloor=true;scrape2();say(tale2("work",{"他為什麼不說":scrape2}))}
  }
  if(s==="attic")enterAttic2(f);
  if(s==="master"&&fresh&&f.waitSeen&&!f.touDone)startTalk2(f);
  if(s==="courtyard"){
    if(!f.yardSeen){f.yardSeen=true;say(tale2("court"),function(){startRoad2(f)});return}
    startRoad2(f);
  }
  if(s==="bride")once("brideIn",tale2("bride"));
}
/* 在閣樓湊齊最後一件：當場就聽得見 */
function settle2(f){
  if(f.waitSeen||!ready2(f))return [];
  f.waitSeen=true;return tale2("waitUp",{"刮竹篾的聲音停了":function(){noiseBurst(.1,.1,2600);renderHotspots()}});
}
/* 刮竹篾的聲音 */
function scrape2(){[0,420,840].forEach(function(t){setTimeout(function(){noiseBurst(.26,.07,2600)},t)})}
function stopScrape2(f){if(!f.waitSeen){noiseBurst(.1,.1,2600);setTimeout(scrape2,1500)}}

/* ---------------- 手：畫成同一套，左右翻轉 ---------------- */
function hand2(side,open,scar){
  var d=open?"M58 258C60 220 40 190 38 150C36 128 30 98 27 80C27 66 41 63 45 76L58 124L60 48C61 34 76 34 78 48L84 118L92 30C94 16 109 18 110 32L108 118L126 48C130 36 144 40 142 54L130 136C142 140 156 126 168 112C177 104 188 112 182 124C170 148 150 176 138 190C132 206 134 232 136 258Z"
    :"M58 258C60 226 42 204 40 172C38 142 50 122 74 118Q84 108 98 116Q112 108 126 120C148 124 156 146 150 168C146 190 136 206 136 258Z";
  return '<svg class="hand2'+(side==="R"?" flip2":"")+'" viewBox="0 0 200 260" aria-hidden="true"><defs><linearGradient id="hg'+side+(open?1:0)+'" x2=".3" y2="1"><stop stop-color="#c39a72"/><stop offset=".6" stop-color="#9a7049"/><stop offset="1" stop-color="#4a3020"/></linearGradient></defs>'+
    '<path d="'+d+'" fill="url(#hg'+side+(open?1:0)+')" stroke="#2c1a0f" stroke-width="5" stroke-linejoin="round"/>'+
    (open?'<path d="M60 130L64 160M86 124L88 156M110 124L108 156M64 92l12-2M86 78l14 0M116 88l13 3M46 100l-10 4" stroke="#5e3f28" stroke-width="3" fill="none" opacity=".7"/>':'<path d="M70 124Q62 150 74 172M96 120Q90 148 98 172M122 124Q120 150 122 170M52 176Q92 196 144 174" stroke="#4a2f1d" stroke-width="4" fill="none" opacity=".75"/>')+
    (scar?'<path d="M36 134Q46 126 58 128" stroke="#e2b9a0" stroke-width="5" fill="none"/><path d="M38 138Q47 131 58 133" stroke="#7a3b2c" stroke-width="2" fill="none"/>':"")+
    (side==="L"?'<path d="M56 236Q96 250 137 234" stroke="#9c2320" stroke-width="7" fill="none"/>':"")+"</svg>";
}


/* ---------------- 場景裡的東西 ---------------- */
var FIT2=' style="display:block;width:100%;height:100%"';
var PAPER2='<svg'+FIT2+' viewBox="0 0 100 70" preserveAspectRatio="none"><path d="M6 14L88 4L96 58L12 66Z" fill="#c9b98f" stroke="#4f4022" stroke-width="3"/><path d="M20 24L80 17M22 34L82 28M24 45L70 41" stroke="#5b4a2a" stroke-width="3"/></svg>';
var SCRAP2='<svg'+FIT2+' viewBox="0 0 100 50" preserveAspectRatio="none"><path d="M6 20L30 6L58 12L92 8L84 40L52 46L20 42Z" fill="#a08c62" stroke="#4f4022" stroke-width="3"/><path d="M58 12L92 8L84 40L70 34L66 22Z" fill="#24170c"/><path d="M22 24L52 20M26 34L56 30" stroke="#5b4a2a" stroke-width="4"/></svg>';
var POST2='<svg'+FIT2+' viewBox="0 0 60 600" preserveAspectRatio="none"><defs><linearGradient id="po2"><stop stop-color="#0c0704"/><stop offset=".35" stop-color="#4a301a"/><stop offset=".6" stop-color="#2c1b0e"/><stop offset="1" stop-color="#080402"/></linearGradient></defs><path d="M6 0H54L56 600H4Z" fill="url(#po2)"/><path d="M22 0Q16 200 24 330T20 600M38 0Q44 220 36 380T40 600" stroke="#0a0603" stroke-width="2.5" fill="none" opacity=".8"/></svg>';
var LOCK2='<svg'+FIT2+' viewBox="0 0 100 60"><path d="M4 8H96V50Q50 60 4 50Z" fill="#54402a" stroke="#1c1108" stroke-width="4"/><circle cx="29" cy="28" r="14" fill="#7d6440" stroke="#1c1108" stroke-width="3"/><circle cx="71" cy="28" r="14" fill="#7d6440" stroke="#1c1108" stroke-width="3"/></svg>';
function items2(f){
  var h="",s=S.scene,put=f.put||{};
  function at(loc){return put[loc]||[]}
  if(s==="yard"){
    h+=it2(PAPER2,34,69.2,11,3.6);
  }
  if(s==="home"){
    h+=it2(PAPER2,75.4,58,9,3.6);
    if(!f.stitchCut)h+=it2('<img src="'+B+'item_letter.png" alt="">',82,60.6,15,7.4,"take");
  }
  if(s==="ferry")h+=it2('<b class="board2">望津渡</b>',20.5,45,28,16);
  if(s==="shop"){
    [[42,73.2,"#7d1712"],[51,75.6,"#8a3a3c"],[39,79.6,"#5e2618"]].forEach(function(p){h+=it2(powderPack(p[2]),p[0],p[1],9.5,3.8)});
    if(f.noteLeft||f.epi)h+=it2('<b class="wy-note">紅糖別跟硃砂放一起</b>',30,75,6,7);
    if(at("clock").length)h+=it2('<svg'+FIT2+' viewBox="0 0 40 200" preserveAspectRatio="none"><path d="M20 0Q12 90 22 196" stroke="#a5834c" stroke-width="6" fill="none"/></svg>',36.5,28,3,14);
  }
  if(s==="front"){
    if(!at("clock").length)h+=it2(artImg("scene_ladder"),80,33,17,56);
    h+=it2('<div class="warm-glow"></div>',12,82,70,40,"glowbox");
    if(f.ledgerDone&&!f.atticIn)h+=it2(SCRAP2,77,60.6,7,2.6);
    if(!f.waitSeen||f.touDone)h+=it2(artImg("item_roster"),32,71.6,10,10.5,"tilt2");
    if(!f.ledgerDone)return h;
  }
  if(s==="workshop"){
    h+=it2('<b class="seven2">做七</b>',37,31,14,15);
    if(!f.blouseTaken)h+=it2('<svg'+FIT2+' viewBox="0 0 40 20"><path d="M20 20V8M12 8H28" stroke="#6b4e2a" stroke-width="5" stroke-linecap="round"/></svg>',58,29.8,5,1.6)+it2(artImg("item_blouse"),58,37,19,12.5,(f.dateDone?"take ":"")+"sway2");
    if(!f.sugarTaken)h+=it2(powderPack("#7a4a2a"),78.5,66.6,8.4,3.6,f.kidMeet?"take":"");
    if(f.brazierDone)h+=it2(PAPER2,26,91,9,3);
    else if(!f.ashOff)h+=it2(SCRAP2,21,81.4,8,3);
    if(f.waitSeen&&!f.touDone)h+=it2('<i class="gap2"></i>',18.4,50,3,40,"glowbox");
    if(!f.gateOpen)h+=it2('<b class="slipG2'+(f.touDone?" torn2":"")+'">夜裡別進</b>',85.6,48,3.4,8.6)+it2('<i class="barG2"></i>',84.8,54,7,2.4);
  }
  if(s==="attic"){
    h+=it2(POST2,84,38,7,74)+it2('<div class="turn2 a2">'+artImg("scene_footprints")+"</div>",31,83,26,6,"foot2");
    if(f.ledgerDone&&!f.tried)h+=it2('<div class="turn2 b2">'+artImg("scene_footprints")+"</div>",52,93.4,22,5,"foot2 new2");
    if(f.figIn){
      h+=it2(artImg("scene_double_face"),66,52,29,45,f.tied?"":"bow2");
      if(f.tied)h+=it2(artImg("scene_waist_rope"),65.6,44.2,15,3.4);
    }else{var q=figAt2(f);h+=it2(artImg("scene_double_face"),q[0],q[1],q[2],q[3])}
    if(f.tried&&!f.figIn)h+=it2('<i class="lure2"></i>',22,82,26,8,"flat3")+it2('<i class="lure2"></i>',81,79,26,8,"flat3");
    if(!f.ropeOn)h+=it2(itemIcon("rope"),80,84.5,13,6.4,f.figIn?"take":"");
    if(f.waitSeen&&!f.touDone)h+=it2('<i class="gap2 floor2"></i>',34,90,26,1.4,"glowbox");
  }
  if(s==="master"){
    if(!f.touDone)h+=it2(artImg("scene_tea_full"),65,54.8,7,4.4);
    else{
      h+=it2(artImg("scene_tea_empty"),62,54.8,7,4.4);
      if(!f.newLockTaken)h+=it2(artImg("item_new_lock"),76,54,13,7,f.roadOn?"take":"");
    if(f.roadDone||at("hook")[0]==="copperKey")h+=it2(itemIcon("copperKey"),68.5,57.4,11,5.4);
      else if(at("hook").length)h+=it2(itemIcon(at("hook")[0]),68.5,57,10,5);
    }
  }
  if(s==="courtyard"){
    h+=it2(artImg(f.epi?"scene_child":f.kidDone?at("child").length?"scene_child_hold":"scene_child":"scene_kid2"),CHILD1.x,CHILD1.y,CHILD1.w,CHILD1.h,"kid1")+it2(KID_NOTE,CHILD1.x+.1,CHILD1.y-7.2,2.2,2.2);
    var tk=f.epi||f.roadDone?"":at("trap")[0],tw=!!tk&&tk!=="shrineKey";if(tk&&!tw)h+=it2(itemIcon(tk),55,85,6,3.6);
    h+=f.epi?it2(SCENE_ITEM_ART.trapdoorOpen,55,84.6,15,8.1,"trapdoor-item"):it2(SCENE_ITEM_ART.trapdoor,55,85,15,6.8,"trapdoor-item"+(tk&&!tw?" ajar2":""))+(tw?it2(itemIcon(tk),55,84.2,9,5.4):"");   /* 放錯的東西擱在門上，看得到 */
    if(at("incense").length&&!f.roadDone)h+=it2(itemIcon(at("incense")[0]),70,70.6,9,3.6)+(f.redThread&&at("incense")[0]==="copperKey"?it2(SNIP2,73.6,71.2,4,1.8):"");
    var wc=count2(at("well"),"coin"),wo=at("well").filter(function(k){return k!=="coin"});
    if(wc)h+=it2(SCENE_ITEM_ART[wc>1?"coinPair":"coin"],27.6,83.2,7.4,3.6,"sunk2");
    if(wo.length)h+=it2(itemIcon(wo[wo.length-1]),wc?18.6:27.6,83.2,7.4,3.6,"sunk2");   /* 放錯的東西和銅錢分開畫 */
    if(at("basket").length)h+=it2(at("basket")[0]==="poleCut2"?SCENE_ITEM_ART.bamboo:itemIcon(at("basket")[0]),86,73,11.5,16);
    else if(!f.epi&&!f.poleTaken)h+=it2(itemIcon("pole2"),86,69,9,25);
    if(f.touDone&&!f.epi){
      if(at("door")[0]==="newLock")h+=it2(artImg("item_new_lock"),44.6,46,6,4);
      else if(!at("door").length)h+=it2(LOCK2,44.6,45.6,7,2.8);
    }
    if(at("door").length&&at("door")[0]!=="newLock")h+=it2(itemIcon(at("door")[0]),44.6,49,7,4.4);
    if(at("knot").length)h+=it2(itemIcon(at("knot")[0]),67.6,52,6,4.4);
    if(at("photo").length)h+=it2(PAPER2,79.4,53.6,4.4,2);
    if(f.roadOn&&!f.roadDone&&f.ghostSeen)h+=it2(GHOST2,GHOST_ID2[0],GHOST_ID2[1],GHOST_ID2[2],GHOST_ID2[3],"idle2");
    if(f.epi)h+=epiItems2(f);
  }
  if(s==="bride")h+=brideItems2(f);
  return h;
}

/* ---------------- 熱區 ---------------- */
function hotspots2(f){
  if(f.inside)return;
  if(f.epi){epiHotspots2(f);return}
  ({yard:hsYard2,home:hsHome2,ferry:hsFerry2,shop:hsShop2,front:hsFront2,workshop:hsWork2,attic:hsAttic2,master:hsMaster2,courtyard:hsCourt2,bride:hsBride2})[S.scene](f);
}
/* 題 8 要衣的時候，拿別的衣來比 */
function wrongCloth2(t){say(miss2("cloth",w2(t),w2("要穿過的。")))}
function hsYard2(f){
  hs2(33,40,"晾衣繩上的長衫",function(){dropSel1();if(f.bs===4){wrongCloth2("扎的是我，不是他。");return}say(seen2x("shirt"))},14,20);
  hs2(60,50,"門框上的刻痕",tell2("notch"),10,32);
  hs2(34,69.6,"壓在水缸蓋上的送貨單",read1("d2bill",function(){say(tale2("bill"))}),15,6);
  hs2(34,78,"水缸",tell2("vat"),24,10);
  hs2(84,52,"閨房的門",function(){dropSel1();go2("home")},28,44);
  hs2(9,53,"往街上的院門",function(){
    dropSel1();
    if(!f.sealDone){say(w2("信還沒拆。先弄清楚是誰寄的。"));return}
    if(!f.stitchCut){say(w2("信背後那道線還沒剪。整封看清楚了再走。"));return}                  /* [增] */
    if(!f.knotDone){say(w2("還差半個結。結好了再走。"));return}
    doorOpenSnd();
    if(f.ferryIn){go2("ferry");return}
    f.ferryIn=true;go2("ferry");
    blackSay(black2("ferry","ferry2",{"就差一句":{lock:700}}),renderHotspots);
  },20,34);
}
function hsHome2(f){
  hs2(11,45,"往小院的門",function(){dropSel1();go2("yard")},21,50);
  hs2(90,41,"銅鏡",function(){dropSel1();var f=S.flags;say(f.handSeen&&(f.told||{}).mirror?[n2("左手小指根有一道白色的疤，彎彎的。")]:seen2x("mirror"))},19,17);
  hs2(30,79,"木箱裡的嫁衣",function(){dropSel1();if(f.bs===4){wrongCloth2("這件我還沒穿過。它不算我的。");return}say(seen2x("chest"))},30,18);
  if(!f.knotDone||!f.scissorsTaken)hs2(86,68.6,"梳妝台抽屜",homeDrawer2,26,8);
  if(!f.sealDone){
    hs2(73.4,57.4,"印樣紙",function(){
      dropSel1();
      if(f.sheetSeen){enterCloseup("c2seal");return}
      f.sheetSeen=true;say(tale2("sheet"),function(){enterCloseup("c2seal")});
    },12,7);
    hs2(83,61,"信",function(){
      dropSel1();
      if(f.sealSeen){enterCloseup("c2seal");return}
      f.sealSeen=true;say(tale2("letter"),function(){enterCloseup("c2seal")});
    },15,8);
  }else if(!f.stitchCut)hs2(83,61,"信",function(){dropSel1();lookBack2()},15,8);
}
function hsFerry2(f){
  hs2(20.5,45,"船班牌",read1("d2ferry",function(){say(tale2("board"))}),32,22);
  hs2(68,28,"對岸的燈火",tell2("lights"),34,10);
  hs2(55,76,"往紙舖的石階",function(){
    dropSel1();
    if(f.shopWay){go2("shop");return}
    f.shopWay=true;
    blackSay(black2("enter","enter",{"街口的鐘響了":{snd:function(){tone(262,1.6,"triangle",.14,258)},lock:700},"差點撞上門板":{snd:doorOpenSnd}}),function(){go2("shop")});
  },60,26);
}
/* 顏料桌上的字條：問完師傅以後，經過前鋪時寫下 */
function leaveNote2(f,pre){
  f.noteLeft=true;
  say((pre||[]).concat(tale2("sugar",{"紅糖別跟硃砂放一起":function(){paperSnd();renderSceneItems()}})),renderHotspots);
}
function hsShop2(f){
  hotspot(53,38,"往工房的門",function(){dropSel1();go2("workshop")},27,40);
  hs1(31.5,33,"月份牌",read1("d2cal",function(){say(tale2("cal"))}),12,8);
  hotspot(86,34,"紙人架",tell2("rack"),27,36);
  hotspot(13,50,"櫃檯",function(){dropSel1();go2("front")},27,20);
  if(!f.noteLeft)hs1(35,79.4,"顏料桌",function(){
    dropSel1();
    if(!f.touDone){say(seen2x("paints"));return}
    leaveNote2(f);
  },52,17);
  if(!f.roadDone&&!(f.roadOn&&roadSet2("clock")&&clockOk2(f)))hotspot(31,23,"古鐘",function(){
    if(f.roadOn&&!f.roadDone){
      if(S.selected){put2("clock");return}
      enterCloseup("c2clock");return;
    }
    dropSel1();if(f.roadDone)return;
    say(seen2x("clock"));
  },20,12);
}
function hsFront2(f){
  hs1(54.5,40,"店門",function(){dropSel1();doorOpenSnd();go2("ferry")},27,36);
  if(!f.roadDone&&!roadSet2("clock"))hs1(80,35,"閣樓梯",function(){
    dropSel1();
    if(f.roadOn&&!f.roadDone&&!roadAt2("ladderRope")&&!has("ladderRope")){
      openModal(modalHead("閣樓梯","木梯靠在牆邊，繩頭就繫在梯腳上。",art("bg_front"))+'<button class="choice-btn" id="ladUp">上閣樓</button><button class="choice-btn" id="ladRope">解下繩頭</button>'+closeBtnHtml());wireClose();   /* [增] */
      $("ladUp").addEventListener("click",function(){clickSnd();closeModal();go2("attic")});
      $("ladRope").addEventListener("click",function(){clickSnd();closeModal();if(handFull2())return;threadSnd();give("ladderRope");openItemDetail("ladderRope",{pickup:true,onClose:renderHotspots})});
      return;
    }
    if(roadAt2("ladderRope")){say(w2("梯子收上去了。"));return}                         /* [增] */
    go2("attic");
  },20,50);
  if(!f.waitSeen||f.touDone)hs1(32,71.6,"師徒名冊",function(){
    dropSel1();DOCS.d2roster.body[3]=f.stamped?"~（月亮花印）":"~（沒有印）";   /* [增]：蓋過以後，冊上看得到 */
    openDoc("d2roster",function(){   /* 翻開過就算，不必捲到底 */
      renderHotspots();if(f.rosterTaken)return;
      f.rosterTaken=true;stopScrape2(f);say(tale2("roster"));
    });
  },13,12);
  if(!f.ledgerDone)hs1(13,73.5,"帳本",function(){
    dropSel1();
    enterCloseup("c2ledger");
    if(!f.ledgerSeen){f.ledgerSeen=true;f.pg=0;renderHotspots();say(tale2("ledger"))}
  },25,12);
  hs1(54,75,"扎紙手記",read1("d2manual",function(){say(tale2("manual"))}),32,11);
  hs1(77,72.5,"茶杯",tell2("cup"),12,8);
  if(!f.coinsTaken)hs1(76.5,87.4,"零錢匣",function(){dropSel1();drawerSnd();enterCloseup("c2coins")},37,8.8);
}
function hsWork2(f){
  hs1(10,50,"師傅的房門",function(){
    dropSel1();
    if(!f.waitSeen){say(w2("師傅的房間。他不在裡面，我不進去。"));return}
    go2("master");
  },19,42);
  hs1(84,50,"往天井的門",function(){
    dropSel1();
    if(f.gateOpen){go2("courtyard");return}
    if(!f.touDone){                                                                            /* 問完師傅以前進不去（Jim，2026-12-30） */
      if(f.waitSeen){if((f.told||{}).gateShut)say(w2("師傅就在隔壁等我。先別動。"));else say(seen2x("gateShut2"));return}
      stopScrape2(f);say(seen2x("gateShut"));return;
    }
    enterCloseup("c2gate");
    if(!f.gateSeen){f.gateSeen=true;say(tale2("gateTorn"))}
  },17,38);
  if(!f.waitSeen)hs1(46,68,"師傅的背影",function(){
    dropSel1();if(!f.touTalk){f.touTalk=true;say(tale2("back"));return}
    scrape2();say([n2("竹篾聲停了一下，又繼續。")]);
  },26,26);
  if(!f.sugarTaken)hs1(78.5,66.6,"門邊的小紙包",function(){
    dropSel1();
    if(!f.kidMeet){say(seen2x("sugar0"));return}
    if(handFull2())return;
    f.sugarTaken=true;paperSnd();renderHotspots();pick2("sugarBag",1,78.5,66,function(){say(tale2("sugar1"))});
  },13,8);
  if(!f.blouseTaken)hs1(58,37,"白布衫",function(){
    dropSel1();
    var first=!f.blouseSeen;
    if(f.dateDone){if(handFull2())return;f.blouseSeen=f.blouseTaken=true;renderHotspots();pick2("blouse",1,58,37,function(){if(first)say(tale2("blouse"))});return}
    if(first){f.blouseSeen=true;say(tale2("blouse"))}
  },20,14);
  hs1(46,52,"棺木",tell2("coffin"),46,8);
  hs1(37,31,"做七表",read1("d2seven",function(){say(tale2("seven"))}),18,18);
  hs1(18,85,"火盆",function(){
    dropSel1();
    if(docRead("d2drafts")){openDoc("d2drafts");return}
    enterCloseup("c2brazier");
    if(!f.brazierSeen){f.brazierSeen=true;say(tale2("brazier"))}
  },30,14);
  if(f.roadOn?has("pole2"):!f.roadDone)hs1(84,77.4,"鋸子和竹料",function(){
    if(f.roadOn&&!f.roadDone&&S.selected==="pole2"){
      take("pole2");S.busy=true;[0,380,760,1140].forEach(function(t){setTimeout(function(){noiseBurst(.3,.2,1500)},t)});
      setTimeout(function(){S.busy=false;crackSnd();give("poleCut2");renderHotspots();openItemDetail("poleCut2",{pickup:true})},1700);return;
    }
    dropSel1();say(seen2x("saw"));
  },30,13);
}

/* ================= 近照裡能點的地方 ================= */
function detail2(v,f){
  if(v==="c2drawer"){
    if(!f.knotDone)hs1(28,58,"結法圖",function(){
      dropSel1();
      if(f.mapSeen){enterCloseup("c2knot");return}
      f.mapSeen=true;enterCloseup("c2knot");
    },42,30);
    if(!f.scissorsTaken)hs1(69,51,"小剪刀",function(){dropSel1();f.scissorsTaken=true;renderHotspots();pick2("smallScissors",1,69,51,function(){say(tale2("scissors"))})},28,14);
  }
  if(v==="c2coins"&&!f.coinsTaken)hs1(34,58,"三枚舊銅錢",function(){
    dropSel1();
    if(!f.roadOn){say(seen2x("coins0"));return}
    if(handFull2())return;
    f.coinsTaken=true;renderHotspots();pick2("coin",3,34,58,function(){say(tale2("coins"))});
  },44,24);
  if(v==="c2brazier"&&!f.ashOff)hs1(49,42,"火盆裡的紙灰",function(){
    dropSel1();f.ashOff=true;noiseBurst(.4,.12,1600);showCloseup("c2brazier");renderHotspots();say(tale2("drafts0"));
  },76,42);
  if(v==="c2double")detailDouble2(f);
  if(detail2b)detail2b(v,f);
}

/* ================= 題 1：火漆辨印 =================
   印樣紙描的是印面，字是反的；翻過來，字才正。火漆缺右下角。 */
function sealGlyph2(k,face){
  /* face=true 照印面（反的）；false 照蓋出來的樣子（正的） */
  var c={a:"M14 14H86V60L64 86H14Z",b:"M36 14H86V86H14V36Z",c:"M14 14H64L86 36V86H14Z"}[k],g;   /* 蓋出來：a 缺右下、b 缺左上、c 缺右上 */
  if(k==="r")g='<circle cx="50" cy="50" r="37"/><text x="50" y="66" class="st2">行</text>';
  else if(k==="m")g='<path d="M50 12A38 38 0 1 0 86 62A30 30 0 1 1 50 12Z"/>';
  else g='<path d="'+c+'"/><text x="49" y="66" class="st2">顧</text>';
  return '<svg viewBox="0 0 100 100"><g class="seal2"'+(face?' transform="translate(100 0) scale(-1 1)"':"")+">"+g+"</g></svg>";
}
var WAX2='<svg viewBox="0 0 200 200"><path d="M96 10C136 2 188 40 188 92C198 146 150 194 102 190C50 200 6 154 12 104C4 56 46 10 96 10Z" fill="#7a1715"/><path d="M96 10C136 2 188 40 188 92" stroke="#c4473b" stroke-width="5" fill="none" opacity=".7"/><g transform="translate(40 40) scale(1.2)" class="wax-print"><path d="M14 14H86V60L64 86H14Z" fill="#5a0e0e" stroke="#c9584a" stroke-width="5"/><text x="49" y="66" class="st2">顧</text></g></svg>';
var SEAL_POS2={a:[20,52.5],b:[50,52.5],c:[80,52.5],r:[33,65.6],m:[67,65.6]};
function sealView2(f){
  var fl=!!f.sheetFlip,h=bx('<img src="'+B+'item_letter.png" alt="" style="filter:brightness(.82)">',50,24,86,34)+target("wax",50,26,30,17,"火漆上的印",'<span class="wax" style="display:block;width:100%;height:100%">'+WAX2+"</span>")+
    bx('<div class="paper thin2'+(fl?" back2":"")+'" style="width:100%;height:100%"></div>',50,60.5,94,31);
  Object.keys(SEAL_POS2).forEach(function(k){
    var p=SEAL_POS2[k],x=fl?100-p[0]:p[0];
    h+=piece(k,sealGlyph2(k,!fl)+(k==="m"?'<b class="mine2'+(fl?" flip2":"")+'">我的</b>':""),x,p[1],22,13,k==="r"?"圓印的印樣":k==="m"?"月亮花印的印樣":"方印的印樣");
  });
  return h+benchBtn("flip","把紙翻面",50,80.4);
}
/* 疊上去看缺口在哪一邊：不合的停一下就拿開 */
function sealTry2(box,k,face){
  S.busy=true;box.insertAdjacentHTML("beforeend",bx(sealGlyph2(k,face),50,26.4,18,11,"overlay2 try3"));
  setTimeout(function(){S.busy=false;var e=box.querySelector(".try3");if(e)e.remove();shakeEl(".wax")},1000);
}
function sealMount2(box,f){
  onAct(box,"flip",function(){f.sheetFlip=!f.sheetFlip;paperSnd();renderHotspots()});
  wirePieces(box,function(p){
    if(!p)return;
    var dir=w2("我描的是印面。蓋出來，左右是反的。");
    if(p==="a"&&f.sheetFlip){sealSolve2(box);return}
    paperSnd();sealTry2(box,p,!f.sheetFlip);
    setTimeout(function(){
      if(S.view!=="c2seal")return;
      say(miss2("seal",w2(p==="r"?"圓的。那是景行的貨印。":p==="m"?"我總不會寫信嚇自己。……不會吧？":p==="a"?"缺口跑到另一邊去了。":"疊不上。"),dir));                 /* 「缺口…」[增] */
    },1050);
  });
}
function sealSolve2(box){
  var f=S.flags;f.sealDone=true;S.busy=true;renderProgress();
  box.insertAdjacentHTML("beforeend",bx(sealGlyph2("a",false),50,26.4,18,11,"overlay2"));
  tone(660,.4,"triangle",.1);
  setTimeout(function(){
    S.busy=false;
    say(tale2("seal",{"火漆自己裂開了":function(){crackSnd();shakeEl(".wax")}}),function(){openDoc("d2letter",function(){
      say(tale2("sealRead"),function(){
        goBack();setSceneBg();renderHotspots();updateObjective();lookBack2();
      });
    })});
  },1100);
}

/* 信封背面：另縫一道舊棉線。剪開才收信出門，不另計題 */
function lookBack2(){
  var f=S.flags;enterCloseup("c2back");
  if(!f.backSeen){f.backSeen=true;say(tale2("stitch"))}
}
function backView2(f){
  var cut=f.stitchCut,s="",i;
  for(i=0;i<9;i++)s+='<path d="M'+(52+i*32)+" "+(i%2?150:138)+"L"+(66+i*32)+" "+(i%2?138:150)+'"/>';
  return bx('<svg viewBox="0 0 360 260" aria-hidden="true"><path d="M14 18L344 10L350 246L10 252Z" fill="url(#ev2)" stroke="#3d2b12" stroke-width="4"/><defs><linearGradient id="ev2" x2="1" y2="1"><stop stop-color="#bca26a"/><stop offset=".55" stop-color="#9d8450"/><stop offset="1" stop-color="#6f5a33"/></linearGradient><filter id="pf2"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="4"/><feColorMatrix values="0 0 0 0 .2  0 0 0 0 .13  0 0 0 0 .05  0 0 0 1.5 -.55"/><feComposite in2="SourceAlpha" operator="in"/></filter></defs><path d="M16 20L180 138L344 12M12 250L150 146M348 244L210 146" fill="none" stroke="#5b4622" stroke-width="2.5" opacity=".6"/>'+
    (cut?'<path d="M22 136L40 142L58 134L82 143L104 135L131 144L160 136L190 143L214 134L246 143L272 136L300 142L326 134L340 139L342 236L20 242Z" fill="#8a7244" stroke="#4e3a1a" stroke-width="2"/><g fill="#33220f" opacity=".72" font-family="serif" font-size="25" font-weight="700"><text x="52" y="186">紙燈一對</text><text x="196" y="186">銀二角</text><text x="52" y="222">金銀紙</text><text x="196" y="222">付　清</text></g><path d="M20 134L12 40L346 30L342 132L326 126L300 134L272 128L246 135L214 126L190 135L160 128L131 136L104 127L82 135L58 126L40 134Z" fill="#b69c68" stroke="#3d2b12" stroke-width="3"/><path d="M50 128l-6-12M112 126l5-13M270 126l8-11" stroke="#e8dcc0" stroke-width="3" fill="none"/>'
      :'<path d="M14 144L344 142" stroke="#4e3a1a" stroke-width="3"/><path d="M196 152q14 2 26 0M210 146v20M200 166q12-4 24 1" stroke="#33220f" stroke-width="5" fill="none" opacity=".7"/><g stroke="#e8dcc0" stroke-width="4.5" stroke-linecap="round">'+s+"</g>")+'<path d="M14 18L344 10L350 246L10 252Z" filter="url(#pf2)" opacity=".55"/></svg>',50,40,92,40,"env2")+
    (cut?"":target("stitch",50,40.5,88,13,"信封背後的棉線"));
}
function backUse2(p,t){
  var f=S.flags;if(f.stitchCut||t!=="stitch")return;
  if(S.selected!=="smallScissors"){
    if(S.selected){nope2();return}
    shakeEl(".env2");threadSnd();say(seen2x("stitchTight"));return;
  }
  dropSel1();f.stitchCut=true;S.busy=true;noiseBurst(.05,.22,3600);
  setTimeout(function(){S.busy=false;paperSnd();renderHotspots();
    say(tale2("stitchCut"),function(){goBack();pick2("letter2",1,82,60,function(){renderHotspots();updateObjective()})});
  },350);
}

/* ================= 題 2：半個同心結 ================= */
function homeDrawer2(){
  var f=S.flags;dropSel1();
  if(!f.sealDone){say(w2("信還沒拆。先弄清楚是誰寄的。"));return}
  drawerSnd();enterCloseup("c2drawer");
  if(!f.drawerSeen){f.drawerSeen=f.handSeen=true;say(tale2("drawer").concat(tale2("hand")))}
}
/* 圖是面對面畫的：先動的深色線畫在右邊 */
var KNOT_PANEL2=['<path d="M78 16C70 60 50 74 28 100" stroke="#c9795f"/><path d="M28 16C36 60 58 74 82 100" stroke="#d6c69b" stroke-width="15"/><path d="M28 16C36 60 58 74 82 100" stroke="#7a1715"/><path d="M76 88l8 13-15-1" stroke="#7a1715" stroke-width="4"/>',
  '<circle cx="54" cy="56" r="25" stroke="#7a1715"/><path d="M96 18C84 34 66 40 54 56S40 92 28 104" stroke="#d6c69b" stroke-width="15"/><path d="M96 18C84 34 66 40 54 56S40 92 28 104" stroke="#c9795f"/><path d="M42 100l-15 5 2-15" stroke="#c9795f" stroke-width="4"/>',
  '<circle cx="56" cy="30" r="14" stroke="#7a1715"/><path d="M56 44V100" stroke="#7a1715"/><path d="M34 74H78" stroke="#3b2a17" stroke-width="4"/><path d="M92 64a9 9 0 1 0 0 18a12 12 0 0 1 0-18" stroke="#3b2a17" stroke-width="3"/>'];
/* 一張紙撕成三片：相鄰的兩片，撕邊是同一條 */
var TEAR2=[[[0,0],[7,12],[-5,26],[8,41],[1,58],[10,72],[-4,88],[6,104],[0,120]],[[0,0],[-8,10],[5,24],[-3,38],[9,55],[-7,67],[-2,84],[8,97],[0,120]]];
function panel2(i){
  var l=i?TEAR2[i-1]:[[0,0],[0,120]],r=i<2?TEAR2[i]:[[0,0],[0,120]],d="M"+l.map(function(p){return p[0]+" "+p[1]}).join("L")+"L"+r.slice().reverse().map(function(p){return 110+p[0]+" "+p[1]}).join("L")+"Z";
  function edge(a,x){return '<path d="M'+a.map(function(p){return p[0]+x+" "+p[1]}).join("L")+'" fill="none" stroke="#efe4c4" stroke-width="3"/>'}
  return '<div class="kp2"><svg viewBox="0 0 110 120" preserveAspectRatio="none"><path d="'+d+'" fill="#c6b382"/><ellipse cx="'+[70,40,66][i]+'" cy="'+[86,30,70][i]+'" rx="44" ry="34" fill="#8f7747" opacity=".28"/>'+(i?edge(l,0):"")+(i<2?edge(r,110):"")+'<g transform="translate(110 0) scale(-1 1)" fill="none" stroke-linecap="round" stroke-width="7">'+KNOT_PANEL2[i]+"</g></svg></div>";
}
var KP_AT2=[[50,64],[79,61],[21,61]];
function drawerView2(f){
  return (f.knotDone?"":ci1('<div class="mess2">'+panel2(2)+panel2(0)+panel2(1)+"</div>",28,58,38,24,"take"))+
    (f.scissorsTaken?"":ci1(itemIcon("smallScissors"),69,51,25,13,"take"));
}
function knotView2(f){
  var i,h="",on=f.kp||[];
  if(!f.knotMap){
    h+=bx('<div class="paper" style="width:100%;height:100%"></div>',50,31,94,29);
    for(i=0;i<3;i++)h+=target("s"+i,20+i*30,31,30,21,["左邊","中間","右邊"][i]+"的位置",'<span class="slot2'+(on.indexOf(i)>=0?" full":"")+'">'+(on.indexOf(i)>=0?panel2(i):"")+"</span>");
    for(i=0;i<3;i++)if(on.indexOf(i)<0)h+=piece("p"+i,panel2(i),KP_AT2[i][0],KP_AT2[i][1],25,17,"一片受潮的圖");
    return h;
  }
  h+=bx('<div class="paper map2"><div>'+panel2(0)+panel2(1)+panel2(2)+"</div><p>娘坐在我對面打的，我照著畫。<br>結從心起，線從手來。</p></div>",50,28.4,92,20);
  var s=f.knotStep||0,L="#7f1a18",R="#b45745",g;
  if(s===0)g=cord("M205 30C240 130 280 190 270 300",R)+cord("M155 30C120 130 80 190 90 300",L);
  else if(s===1)g=cord("M205 30C240 130 280 190 270 300",R)+cord("M155 30C90 110 90 215 175 215S260 130 180 118S110 200 232 236",L);
  else g=cord("M180 22V76M180 76C110 76 98 160 180 160S250 76 180 76",L)+cord("M180 160C130 190 150 214 180 200S214 176 180 160V276",R);
  h+=bx('<svg viewBox="0 0 360 330" preserveAspectRatio="xMidYMid meet">'+g+"</svg>",50,56,84,42,"cords2");
  var end='<svg viewBox="0 0 60 60"><circle cx="30" cy="30" r="17" fill="@" stroke="#2a0a08" stroke-width="4"/><circle cx="25" cy="24" r="5" fill="#f0b49c" opacity=".6"/></svg>';
  if(s===0)h+=target("cross",50,54,20,11,"兩條線交會的地方")+piece("L",end.replace("@",L),27,71,17,9,"左邊線頭")+piece("R",end.replace("@",R),73,71,17,9,"右邊線頭");
  if(s===1)h+=target("loop",48,50,20,11,"繩圈")+piece("L",end.replace("@",L),62,64,15,8,"左邊線頭")+piece("R",end.replace("@",R),71,73,17,9,"右邊線頭");
  if(s===2)h+='<div class="bx" style="left:62%;top:75%;width:16%;height:.4%;background:#d9c08c"></div><div class="bx" style="left:74%;top:73.1%;color:#d9c08c;font-size:20px">☾</div>'+
    target("less",50,69.6,34,4.6,"稍微拉緊")+target("half",56,75,50,5,"拉到記號處")+target("over",50,81.4,38,7,"一路拉到底")+piece("tail",end.replace("@",R),50,64,17,8,"垂下的線尾");
  return h;
}
function knotUse2(p,t){
  var f=S.flags,s=f.knotStep||0,dir=w2("娘坐在對面。她的左手，在我的右邊。");
  if(!f.knotMap){
    if(!p)return;
    if(p.slice(1)!==t.slice(1)){paperSnd();shakeEl('[data-target="'+t+'"]');say(miss2("tear",w2("撕開的邊對不起來。"),w2("平的邊在外面。毛的邊，對著毛的邊。")));return}   /* [增] */
    f.kp=(f.kp||[]).concat(+p.slice(1));paperSnd();
    if(f.kp.length<3){renderHotspots();return}
    f.knotMap=true;successSnd();renderHotspots();say(tale2("map"));return;
  }
  if(!p)return;
  function scatter(t1){f.knotStep=0;paperSnd();renderHotspots();say(miss2("knot",w2(t1),dir))}
  if(s===0){if(p==="R"){scatter("散了。");return}f.knotStep=1;threadSnd();renderHotspots();return}
  if(s===1){if(p==="L"){scatter("不對。拆掉重來。");return}f.knotStep=2;threadSnd();renderHotspots();return}
  if(t==="less"){tone(380,.15,"triangle",.06);say(w2("還鬆著。"));return}
  if(t==="over"){   /* 死結看得見，再退回拉緊以前 */
    S.busy=true;threadSnd();$("closeupItems").classList.add("tight2");$("closeupItems").insertAdjacentHTML("beforeend",bx('<svg viewBox="0 0 360 330" aria-hidden="true">'+cord("M180 14V120M180 200V320","#b45745")+cord("M150 150C120 120 240 116 214 162S126 196 152 146S236 170 196 190","#7f1a18")+cord("M206 138C236 176 150 210 158 168","#b45745")+"</svg>",50,56,84,42,"deadknot2"));
    setTimeout(function(){S.busy=false;$("closeupItems").classList.remove("tight2");renderHotspots();say(miss2("knot",w2("拉過頭，就成死結了。那是景行的打法。"),dir))},1100);return;
  }
  f.knotDone=true;successSnd();renderProgress();
  say(tale2("knot"),function(){goBack();renderHotspots();updateObjective()});
}

/* ================= 題 3：帳本夾層 =================
   右頁在前、左頁在後。七之後是撕剩的紙根，再來就是九。 */
var LEDGER2=[
  {r:5,l:6,rt:"東街李家　老太爺<br>紙馬一對　銀二角<br>童男童女　銀四角<br>付清",lt:"渡口阿水　溺<br>紙船一隻　銀一角<br>金銀紙　十刀<br>不收錢"},
  {r:7,l:9,rt:"豆腐攤阿桃　她娘<br>紙屋一座　銀八角<br>白燈籠　一雙<br>賒",lt:"鎮外無名<br>紙傘一把<br>送　頭七用"},
  {r:10,l:0,rt:"<b style='font-size:22px'>陸景行</b>",lt:""}
];
var LAMP2='<svg viewBox="0 0 120 150"><defs><radialGradient id="lg"><stop stop-color="#fff2c0"/><stop offset=".4" stop-color="#ffb648" stop-opacity=".75"/><stop offset="1" stop-color="#ff8a1c" stop-opacity="0"/></radialGradient></defs><circle cx="60" cy="42" r="60" fill="url(#lg)" opacity=".75"/><path d="M60 14C74 36 74 52 60 60C46 52 46 36 60 14Z" fill="#ffdf8a"/><path d="M32 74Q60 58 88 74L80 104H40Z" fill="#7a5a28" stroke="#2c1a08" stroke-width="4"/><path d="M52 104H68V130H52Z" fill="#5d431c"/><ellipse cx="60" cy="134" rx="36" ry="9" fill="#6b4e22" stroke="#2c1a08" stroke-width="4"/></svg>';
/* 四道壓痕各剪一次。舊存檔只記了次數，換成前幾道 */
function cuts2(f){return Array.isArray(f.cut)?f.cut:[0,1,2,3].slice(0,f.cut||0)}
var SLIT2='<svg viewBox="0 0 60 60" preserveAspectRatio="none"'+' style="display:block;width:100%;height:100%"><path d="M27 1L14 14L17 30L12 46L27 59Z" fill="#e6d6ac" stroke="#6d5636" stroke-width="1.5"/><path d="M27 1Q41 30 27 59Q22 30 27 1Z" fill="#120a05"/></svg>';
function ledgerView2(f){
  var i=f.pg||0,p=LEDGER2[i],h="";
  /* 較長的手機看不到圖片左右緣，壓痕和頁角跟著往裡移 */
  var edge=-picPos(0,0).x/(picPos(100,0).x-picPos(0,0).x)*100,cx=Math.max(10,edge+7),nx=Math.max(12,edge+10.5);
  function pg(x,no,txt){return ci1('<div class="vtext ledger-page" style="width:100%;height:100%">'+txt+"</div>",x,45,30,30)+(no?ci1('<div class="ledger-no hm-no">'+hm2(no)+"</div>",x,68.5,16,4.4):"")}
  h+=tg1("pageR",74,46,42,40,"右頁")+tg1("pageL",26,46,38,40,i===1?"左邊的厚頁":"左頁");
  if(i===1&&f.ledgerLit)h+=ci1('<div class="lit2"><i></i></div>',26,46,40,42);
  h+=pg(74,p.r,p.rt)+pg(i===1&&f.ledgerLit?28:26,p.l,p.lt);
  if(i===1){
    h+=ci1('<svg viewBox="0 0 60 400" preserveAspectRatio="none"><path d="M30 2L18 20L24 44L14 70L22 100L12 128L20 160L13 190L23 222L15 250L22 284L12 312L21 342L15 370L30 398Z" fill="#c4ad7a" stroke="#6d5636" stroke-width="2"/><path d="M30 2V398" stroke="#4a3519" stroke-width="3"/></svg>',47.6,49,7,51,"stub2")+
      tg1("stub",47,48,7,40,"撕剩的紙根")+
      ci1('<svg viewBox="0 0 40 400" preserveAspectRatio="none"><path d="M36 4L4 12V396L36 390Z" fill="#8f7644"/><path d="M30 8V392M23 10V393M16 10V394M10 12V395" stroke="#4a3519" stroke-width="2"/></svg>',4.4,49.5,4,51);
    if(f.ledgerLit)[0,1,2,3].forEach(function(n){h+=tg1("cut"+n,cx,33+n*9.4,13,9.6,"紙上的壓痕 "+(n+1),cuts2(f).indexOf(n)>=0?SLIT2:'<span class="notch" style="margin-left:50%;width:1px"></span>')});
  }
  if(i<2)h+=tg1("next",nx,72.5,22,8,"往後翻頁",'<svg viewBox="0 0 100 60"><path d="M4 56L4 20Q30 44 62 56Z" fill="#a58a56" stroke="#5a4222" stroke-width="3"/></svg>');
  if(i>0)h+=tg1("prev",100-nx,72.5,22,8,"往前翻頁",'<svg viewBox="0 0 100 60"><path d="M96 56L96 20Q70 44 38 56Z" fill="#a58a56" stroke="#5a4222" stroke-width="3"/></svg>');
  return h+pc1("lamp",LAMP2,50,81,18,13,"油燈","glow");
}
function ledgerUse2(p,t){
  var f=S.flags,i=f.pg||0,dir=w2("信紙是從這本撕下來的。撕掉的是第幾頁？");
  if(t==="next"||t==="prev"){if(p)return;f.pg=Math.max(0,Math.min(2,i+(t==="next"?1:-1)));paperSnd();renderHotspots();return}
  if(p==="lamp"){
    if(t==="stub")t="pageL";
    if(t.indexOf("cut")===0||(i===1&&t==="pageL")){
      if(f.ledgerLit)return;
      f.ledgerLit=true;f.cut=[];successSnd();renderHotspots();
      say(tale2("lit"));return;
    }
    say(miss2("ledger",w2("透得過去。只有一層紙。"),dir));return;
  }
  if(t.indexOf("cut")===0){
    var done=cuts2(f),n=+t.charAt(3);if(done.indexOf(n)>=0)return;
    if(S.selected!=="smallScissors"){if(S.selected){nope2();return}say(w2(has("smallScissors")?"要用利一點的東西。":"要有剪刀。"));return}   /* 前者 [增] */
    f.cut=done.concat(n);noiseBurst(.05,.18,3000);
    if(f.cut.length<4){renderCloseupItems();return}
    ledgerOpen2();return;
  }
  if(S.selected==="smallScissors"){
    if(i===1&&t==="pageL"&&f.ledgerLit){say(w2("沿著邊上那道壓痕挑。"));return}                            /* [增] */
    dropSel1();say(miss2("ledger",w2("師傅的帳本，不能亂剪。"),dir));return;
  }
  if(S.selected==="letter2"&&t==="stub"){dropSel1();say(seen2x("stub"));return}
  if(S.selected){nope2();return}
  if(t==="stub"){say(seen2x("stub"))}
}
function ledgerOpen2(){
  var f=S.flags;f.ledgerDone=true;dropSel1();successSnd();paperSnd();renderProgress();renderCloseupItems();
  say(tale2("ledgerOpen",{"聲音又接上了":scrape2}),function(){openDoc("d2contract",function(){
    f.blotSeen=true;
    say(tale2("contract"),function(){
      goBack();f.contractTaken=true;stopScrape2(f);
      pick2("contract",1,14,72,function(){renderHotspots();updateObjective()});
    });
  })});
}
/* 零錢匣：抽屜裡一只小木匣，三枚舊錢 */
function coinsView2(f){
  function c(x,y,r){return '<g transform="translate('+x+" "+y+') rotate('+r+')"><circle r="25" fill="#7d6236" stroke="#1c1108" stroke-width="4"/><circle r="19" fill="none" stroke="#4a3819" stroke-width="2"/><path d="M-7 -7H7V7H-7Z" fill="#120b05" stroke="#4a3819" stroke-width="2"/></g>'}
  return ci1('<svg viewBox="0 0 300 220"><path d="M20 30L280 20L290 190L14 204Z" fill="#2a1a0d" stroke="#0c0703" stroke-width="7"/><path d="M38 48L262 40L270 172L34 184Z" fill="#120b06"/><path d="M20 30L38 48M280 20L262 40M290 190L270 172M14 204L34 184" stroke="#5b3c20" stroke-width="5"/>'+(f.coinsTaken?"":c(96,122,-8)+c(152,102,14)+c(208,126,4))+"</svg>",34,58,46,20,f.coinsTaken||!f.roadOn?"":"take");
}

/* ================= 火盆的信稿（不計題） =================
   三張疊著燒掉同一個角。最上面那張轉歪了，燒掉的角對齊，再一張一張掀開。 */
var DRAFT2=["挽月，妳帶景行走。<br>走得遠遠的，別再回望津鎮。<br><s>帶景行走</s><br>走不掉。契認名字，不認路。","挽月，這門親事我不答應。<br>以後別來了。<br><s>不答應</s><br>她不會信。","頭七夜，紙人替身已備好。<br>景行拜堂，還是妳拜堂，妳選。<br><br>要寫得夠狠，她才會怕，<br>才會走。"];
function sheet2(d,cls,more){return '<div class="sheet2 tone'+d+" "+(cls||"")+'"'+(more||"")+'><span>'+DRAFT2[d]+"</span></div>"}
function draft2(f){
  /* 舊存檔拼好過幾張，就當已經掀開幾張 */
  if(f.dLay==null){var n=(f.draftDone||[]).length;f.dLay=Math.min(2,n);f.dRot=n?0:2}
  return f;
}
function brazierView2(f){
  if(!f.ashOff)return "";
  draft2(f);
  var lay=f.dLay,h="",i;
  for(i=2;i>lay;i--)h+=sheet2(i,"under2");
  h+=sheet2(lay,"",' style="transform:rotate('+(f.dRot||0)*90+'deg)"');
  var side="";for(i=0;i<lay;i++)side+=bx(sheet2(i,"done2"),24+i*26,25.4,20,10);
  return side+bx('<div class="stack2">'+h+"</div>",50,54,88,42)+target("sheet",50,54,84,40,"疊在一起的信稿")+
    benchBtn("lift",f.dRot?"轉一下":lay<2?"掀開這張":"三張一起讀",50,81);
}
var liftAt2=0;   /* 剛掀到最後一張：連點不會直接打開文件 */
function liftDraft2(){
  var f=draft2(S.flags);dropSel1();if(Date.now()-liftAt2<450){liftAt2=Date.now();return}
  if(f.dRot){
    f.dRot--;paperSnd();if(!f.dRot)tone(560,.18,"triangle",.07);renderCloseupItems();return;
  }
  if(f.dLay<2){
    f.dLay++;paperSnd();renderCloseupItems();
    if(f.dLay===2&&!f.draft3){f.draft3=true;say(tale2("drafts3"),function(){liftAt2=Date.now()})}
    return;
  }
  readDrafts2();
}
function readDrafts2(){
  var f=S.flags;openDoc("d2drafts",function(){
    if(!docRead("d2drafts")){say(w2("還有字。看完再說。"));return}   /* 讀過一半不算完成。[增] */
    f.brazierDone=true;successSnd();renderProgress();
    say(tale2("drafts"),goBack);   /* 證據齊了的話，退回工房時會接著說 */
  });
}
function brazierMount2(box,f){
  if(!f.ashOff)return;
  onAct(box,"lift",liftDraft2);wirePieces(box,liftDraft2);
}

/* ================= 題 4：會走的紙人 ================= */
/* 試完契，它跟著契走：lp 是它走到哪裡，-1 靠牆、0 跟上來、1 半路，到柱子旁就是 figIn */
var FIG2={"-1":[34,56,37,60],0:[47,58,43,69],1:[57,54.5,35,55]};
function figAt2(f){return f.tried?FIG2[f.lp||0]:[49,57,40,64]}
function enterAttic2(f){
  if(!f.atticIn){f.atticIn=true;say(tale2("attic"));return}
  if(f.ropeOn&&!f.figIn){f.figIn=true;renderHotspots()}
}
/* 燈火一暗，再亮起來它已經換了地方 */
function flick2(fn,cb){
  $("phone").classList.add("blink4");creakSnd();setTimeout(function(){if(S&&S.chapter===2)fn()},400);
  after3(950,function(){$("phone").classList.remove("blink4");if(cb)cb()});
}
function lead2(d){
  var f=S.flags,k=S.selected,to=Math.max(-1,(f.lp||0)+d);
  if(k!=="contract"){dropSel1();say(k?[n2("它沒有動。")].concat(w2("別的它不理。只認契。")):w2("空著手，它不動。"));return}
  if(to===(f.lp||0)){say([n2("它已經貼到牆邊了。")]);return}
  flick2(function(){f.lp=to;if(to===2)f.figIn=true;renderHotspots()},function(){
    var ls=f.ledOnce?[]:tale2("lead1");f.ledOnce=true;
    if(to===2){dropSel1();ls=ls.concat(tale2("leadIn"))}
    if(ls.length)say(ls,updateObjective);else updateObjective();
  });
}
function hsAttic2(f){
  hs1(21,40,"小窗",tell2("window"),28,20);
  var free=f.tried&&!f.figIn;
  if(!f.badFaceTaken)hs1(24,62,"裁壞的紙臉堆",function(){
    if(free&&S.selected==="contract"){lead2(-1);return}
    dropSel1();
    if(handFull2())return;
    f.badFaceTaken=true;renderHotspots();
    pick2("badFace",1,26,58,function(){say(tale2("faces").concat(settle2(f)),updateObjective)});
  },36,18);
  hs1(31,83,"灰上的舊腳印",tell2("foot0"),24,7);
  if(f.ledgerDone&&!f.tried)hs1(52,92.6,"灰上的新腳印",tell2("foot1"),24,7);
  var q=figAt2(f);
  if(!(f.tied&&f.tried))hs1(f.figIn?66:q[0],f.figIn?52:q[1]-1,"景行模樣的紙人",tapFigure2,f.figIn?26:q[2]*.7,f.figIn?44:q[3]*.9);
  if(free){hs1(24,81,"左邊的亮處",function(){lead2(-1)},26,10);hs1(84,62,"柱子旁邊的亮處",function(){lead2(1)},24,42)}
  if(!f.ropeOn)hs1(80,84.5,"柱腳的麻繩",function(){
    if(free&&S.selected==="contract"){lead2(1);return}
    dropSel1();
    var ls=f.ropeSeen?[]:tale2("ropeFoot");f.ropeSeen=true;
    if(f.figIn){if(!f.borrowed){f.borrowed=true;ls=ls.concat(tale2("borrow"))}if(ls.length)say(ls,takeRope2);else takeRope2();return}
    say(ls.length?ls:w2(f.tried?"先把它引到柱子這邊。":"先放著。還用不到。"));
  },20,9);
}
function takeRope2(){enterCloseup("c2double");S.flags.ropeOn=true;paperSnd();renderHotspots()}
function tapFigure2(){
  var f=S.flags,k=S.selected;
  if(f.ropeOn&&!f.figIn)f.figIn=true;
  /* 契只試一次。試過以後，近照只留給繞繩子用；綁妥就整個撤掉（Jim，2026-12-30） */
  if(f.tried){
    if(f.ropeOn){dropSel1();enterCloseup("c2double");return}
    if(!f.figIn&&k==="contract"){say(w2("往旁邊舉。它才會跟著走。"));return}                              /* [增] */
    dropSel1();say(w2(f.figIn?"得先把它綁住。繩子在柱腳。":"它跟的是契。空著手，它不動。"));return;        /* [增] */
  }
  if(k==="contract"){enterCloseup("c2double");tryContract2();return}
  if(k){nope2();return}
  enterCloseup("c2double");
  if(!f.figSeen){f.figSeen=true;say(tale2(f.contractTaken?"figure":"figure0"))}
}
function doubleView2(f){
  var h="";
  if(f.tied||f.wrapL)h+=ci1('<div class="'+(f.tied?"":"half2")+'" style="width:100%;height:100%">'+artImg("scene_waist_rope")+"</div>",51,58,42,9);
  if(f.ropeOn&&!f.tied)h+=tg1("L",32,58,30,16,"從左邊繞")+tg1("R",70,58,30,16,"從右邊繞")+pc1("rope",itemIcon("rope"),50,78,24,13,"麻繩","glow");
  if(f.asked)h+=ci1('<div class="paper ask2"><b>陸景行</b><i>自願來拜，方可作數。</i></div>',69,67.5,26,23);
  return h;
}
function doubleMount2(box,f){
  if(!f.ropeOn||f.tied)return;
  wirePieces(box,function(p,t){
    if(t==="L"){if(f.wrapL)return;f.wrapL=true;paperSnd();renderCloseupItems();say([n2("繩子繞過左邊。")]);return}
    if(!f.wrapL){noiseBurst(.2,.12,800);say(w2("滑掉了。我的結，左邊先繞。"));return}
    f.tied=true;threadSnd();successSnd();renderHotspots();renderProgress();say(tale2("tied"),function(){if(S.view==="c2double")goBack();var l=after4_2(f);if(l.length)say(l,updateObjective);else updateObjective()});
  });
}
function detailDouble2(f){
  if(f.tried||f.asked)return;
  hs1(50,60,"紙人的手",function(){
    if(S.selected==="contract"){tryContract2();return}
    if(S.selected){nope2();return}
    say(w2(f.contractTaken?"三樣都有了。騙不騙得過，拿契試了才知道。":"袖子捲三折。連這個都學了。"));                       /* 前者 [增] */
  },70,50);
}
/* 契放到它手上：名字挪過去，又退回來。演完契就收回身上 */
function tryContract2(){
  var f=S.flags;dropSel1();if(f.asked||f.tried)return;
  function nm(c){return function(){var b=$("closeupItems").querySelector(".ask2 b");if(b)b.className=c}}
  f.asked=true;paperSnd();renderHotspots();
  say(tale2("tryIt",{"三個字浮了起來":nm("up2 go2"),"退回契上":function(){nm("")();crackSnd()}}),function(){
    f.asked=false;f.tried=true;f.lp=0;renderProgress();
    if(f.tied){goBack();say(after4_2(f),updateObjective);return}   /* 舊存檔：已經綁好了 */
    goBack();
    say(tale2("follow",{"燈火一晃":function(){$("phone").classList.add("blink4");creakSnd();setTimeout(function(){$("phone").classList.remove("blink4")},950)}}),function(){
      S.selected="contract";renderInv();updateObjective();
    });
  });
}
/* 試過也綁好了：還差什麼 */
function after4_2(f){var m=settle2(f);return m.length?m:!f.badFaceTaken?tale2("lackFace"):!docRead("d2drafts")?tale2("lackDraft"):[]}

/* ================= 題 5：對質與入門 ================= */
var TALK2=[
  {say:"信上有我的名字？",tale:"talkSeal",key:"letter2",dir:"他說信上沒有名字。信上有什麼，只有他才有？"},
  {say:"我叫妳走。與他無關。",tale:"talkPact",key:"contract",dir:"他說跟景行無關。哪裡寫著景行的名字？"},
  {say:"替身扎好了。",tale:"talkFace",key:"badFace",dir:"他說替身扎好了。我在閣樓撿到什麼？"}
];
function startTalk2(f){
  if(f.talk==null){
    f.talk=0;
    say(tale2("talk"),function(){enterCloseup("c2tea")});return;
  }
  enterCloseup("c2tea");talkRoster2(f);
}
function talkRoster2(f){
  if(f.talk!==3||f.rosterOut)return;
  f.rosterOut=true;paperSnd();renderHotspots();
  if(f.rosterTaken){say(tale2("rosterYes"),updateObjective);return}
  say(tale2("rosterNo"),function(){readRoster2(function(){f.rosterTaken=true;say(tale2("rosterIn"),updateObjective)})});
}
/* 名冊在桌上，隨時能翻 */
function readRoster2(cb){
  DOCS.d2roster.body[3]=S.flags.stamped?"~（月亮花印）":"~（沒有印）";openDoc("d2roster",function(){if(cb)cb()});
}
function teaView2(f){
  var h="",t=f.talk||0;
  if(t>0)h+=ci1('<img src="'+B+'item_letter.png" alt="">',22,47,22,12);
  if(t>2)h+=ci1(artImg("item_bad_face"),82,46,13,13,"face-down2");
  if(t<3)return h+tg1("tou",50,24,86,40,"師傅")+ci1(artImg("scene_tea_full"),52,46,18,10,t>1?"":t?"turn90":"")+ci1('<p class="saying2">'+TALK2[t].say+"</p>",50,64,80,9);
  h+=ci1('<div class="paper con2"><i>徒弟</i><span class="'+(f.nameHers?"swap2":"")+'"><b>陸景行</b><b>蘇挽月</b></span></div>',28,63.5,32,20);
  if(f.rosterOut)h+=ci1('<div class="paper ros2"><span><b>陸景行</b><i class="thumb2"></i></span><span><b>蘇挽月</b>'+(f.stamped?"<em>"+artImg("seal_flower")+'<svg viewBox="0 0 100 100"><path d="M50 12A38 38 0 1 0 86 62A30 30 0 1 1 50 12Z" fill="#a4201b"/></svg></em>':"<i></i>")+"</span></div>",68,62,44,26)+
    tg1("su",57,66,18,22,"蘇挽月的名字底下")+tg1("lu",79,66,18,22,"陸景行的名字底下");
  if(!f.nameHers){
    if(!f.stamped&&f.rosterOut)h+=pc1("seal",artImg("seal_flower"),21,78.6,18,10,"花印","glow");
    h+=tg1("mouth",62,82.5,44,12,"自己嘴邊")+pc1("cup",artImg("scene_tea_full"),52,45,18,10,"師傅喝過的茶",f.stamped?"glow":"");
  }
  return h;
}
function teaMount2(box,f){
  var t=f.talk||0,dir=w2("入冊要三件事，我已經有一件了。");
  if(t<3){
    wirePieces(box,function(){
      var k=S.selected,q=TALK2[t];
      if(!k){say([[G,q.say]]);return}
      dropSel1();
      if(k!==q.key){
        f.teaMiss=(f.teaMiss||0)+1;f["tm"+t]=(f["tm"+t]||0)+1;
        if(f["tm"+t]%3===0){failSnd();say(w2(q.dir));return}
        cupSnd();say([n2(f.teaMiss===1?"他低頭喝了一口茶，沒有接話。":"他用指尖敲了一下杯沿，沒有接話。")]);return;
      }
      if(k!=="contract")take(k);
      f.talk=t+1;cupSnd();
      if(t<2){renderCloseupItems();updateObjective();say(tale2(q.tale));return}
      f.talk=2;   /* 後面這段講完才算過 */
      say(tale2(q.tale).concat(tale2("talkAll")),memRabbit2);
    });
    return;
  }
  if(f.nameHers)return;
  wirePieces(box,function(p,t){
    var k=S.selected;
    if(!p){
      if(k){dropSel1();if(f.stamped&&t==="su")return;say(miss2("tea",[n2("名冊上什麼也沒有發生。")],dir));return}
      if(t!=="mouth"&&f.rosterOut)readRoster2(function(){f.rosterTaken=true});
      return;
    }
    dropSel1();
    if(p==="seal"){
      if(t==="mouth"||!f.rosterOut)return;
      if(t==="lu"){say(miss2("tea",w2("他有了。"),dir));return}
      f.stamped=true;noiseBurst(.08,.3,700);tone(180,.2,"triangle",.14,120);renderCloseupItems();
      say(tale2("stamp"));return;
    }
    if(t!=="mouth"){if(f.stamped)return;say(miss2("tea",[n2("名冊上什麼也沒有發生。")],dir));return}
    if(!f.stamped){say(miss2("tea",[n2("茶只碰到嘴唇。契上，還是他的名字。")],dir));return}
    drinkTea2();
  });
}
function memRabbit2(){
  blackSay(black2("rabbit","rabbit2"),function(){
    var f=S.flags;f.talk=3;renderHotspots();
    say(tale2("rabbit2"),function(){talkRoster2(f)});
  });
}
function drinkTea2(){
  var f=S.flags;cupSnd();
  blackSay(black2("drink","tea2",{"茶涼了，苦得舌根發麻":{snd:cupSnd,lock:700}}),function(){
    f.nameHers=true;renderHotspots();tone(240,1.6,"sine",.08,320);
    say(tale2("hers").concat(tale2("leave",{"後宅傳來機關轉動":mechanismSnd})),function(){
      doorOpenSnd();
      f.touDone=true;S.view=null;hideCloseup();S.history=[{scene:"shop",view:null},{scene:"workshop",view:null}];setSceneBg();renderHotspots();renderProgress();
      say(tale2("alone"),updateObjective);
    });
  });
}
function hsMaster2(f){
  if(!f.touDone){hs1(60,52,"師傅",function(){startTalk2(f)},70,34);return}
  if(!f.newLockTaken)hs1(76,54,"桌上的新銅鎖",function(){
    dropSel1();
    if(!f.roadOn){say(seen2x("newLock"));return}
    if(handFull2(2))return;
    f.newLockTaken=true;renderHotspots();
    pick2("newLock",1,76,54,function(){S.inv.copperKey=2;renderInv()});
  },16,9);
  /* 兩把一樣的鑰匙：一把進香爐，一把留在這裡 */
  else if(f.roadOn&&!f.roadDone&&!roadSet2("hook"))hs1(73,56,"師傅的桌上",function(){
    if(S.selected||roadList2("hook").length){put2("hook");return}
    say([n2("新鎖拿走以後，桌上空出一塊，就在空茶盞旁邊。")]);                                          /* [增] */
  },18,10);
  if(!(f.told||{}).emptyCup)hs1(62,54.6,"空茶盞",tell2("emptyCup"),11,7);
  hs1(30,68,"師傅的床",tell2("bed"),50,16);
}

/* ================= 天井 ================= */
function hsCourt2(f){
  var road=f.roadOn&&!f.roadDone;
  /* 還有用途的地方才點得到：佈路以前可以看，佈路時放對了就結束 */
  function open(loc){return road?!roadSet2(loc):!f.roadDone}
  hs1(43,42,"內房門",function(){
    if(road&&roadSet2("door")||f.roadDone){dropSel1();go2("bride");return}   /* 鎖掛好了，點門就是進去 */
    if(road&&(S.selected||roadList2("door").length)){put2("door");return}
    dropSel1();
    if(f.dateDone){go2("bride");return}
    enterCloseup("c2date");
    if(!f.dateSeen){f.dateSeen=true;say(tale2("date"))}
  },17,34);
  if(road&&roadList2("door").length&&!roadSet2("door"))hs1(43,55,"走進內房",function(){dropSel1();go2("bride")},17,10);
  if(!f.roadDone)hs1(80,46,"神龕",function(){
    if(road){enterCloseup("c2shrine");return}
    dropSel1();enterCloseup("c2shrine");
    if(!f.photoSeen){f.photoSeen=true;say(tale2("photo",{"照片背面有一行字":paperSnd}))}
  },30,32);
  if(open("well"))hs1(22,83.4,"水井",function(){if(road&&(S.selected||roadList2("well").length)){put2("well");return}dropSel1();if(!f.roadDone)say(seen2x("well"))},40,14);
  if(open("incense")||road&&needThread2(f))hs1(70,66,"香爐",function(){if(road&&needThread2(f)){if(S.selected!=="smallScissors")dropSel1();enterCloseup("c2wrist");return}if(road&&(S.selected||roadList2("incense").length)){put2("incense");return}dropSel1();if(!f.roadDone)say(seen2x("incense"))},22,15);
  if(road&&f.ghostSeen)hs1(GHOST_ID2[0],GHOST_ID2[1],"神龕前的影子",askGhost2,12,18);
  if(open("trap"))hs1(55,85,"活板門",function(){if(road&&(S.selected||roadList2("trap").length)){put2("trap");return}dropSel1();if(!f.roadDone)say(seen2x("trap"))},20,9);
  if(road&&open("basket"))hs1(87,74,"竹籃",function(){
    if(S.selected||roadList2("basket").length){put2("basket");return}
    if(!f.poleTaken){if(handFull2())return;f.poleTaken=true;renderHotspots();pick2("pole2",1,86,70,renderHotspots)}
  },18,30);
  if(!f.kidDone||road&&open("child"))hs1(CHILD1.x,CHILD1.y,"紙人小孩",function(){
    if(f.kidDone){if(road&&(S.selected||roadList2("child").length)){put2("child");return}dropSel1();say([n2("它把手攤開，等著。")]);return}                              /* [增] */
    if(!f.kidMeet){f.kidMeet=true;dropSel1();enterCloseup("c2kid");say((f.kidHi/* 舊存檔才有 */?tale2("kidAgain"):tale2("kid").concat(tale2("kidScared"))).concat(tale2("kidAsk")));return}
    enterCloseup("c2kid");
  },14,18);
}

/* ================= 天井門：字鎖（Jim，2026-12-30） =================
   問完師傅，紙條扯掉，才看得到「入門」。入門三件事在師徒名冊：名在冊上，印在名下，喝完師傅的茶。 */
var GATE2=["紙","香","名","契","茶","印"],GATE_D2=[{k:"g1",n:"左環",max:6,x:30,from:1},{k:"g2",n:"中環",max:6,x:50,from:4},{k:"g3",n:"右環",max:6,x:70,from:2}];
function gateInner2(f,d){return "<i>"+GATE2[dialVal(f,d,-1)-1]+"</i><b>"+GATE2[dialVal(f,d)-1]+"</b><i>"+GATE2[dialVal(f,d,1)-1]+"</i>"}
function gateView2(f){
  return ci1('<div class="bodyG2"></div>',50,52,72,25)+ci1('<p class="engrave2 enG2">入　門</p>',50,43.2,30,5)+ci1('<b class="slipG2 torn2">夜裡別進</b>',34,42.6,7,9)+
    GATE_D2.map(function(d){
      var p=fr1(d.x,54.2,17,14.5);
      return '<div class="dial ringG2" data-dial="'+d.k+'" style="left:'+p[0]+"%;top:"+p[1]+"%;width:"+p[2]+"%;height:"+p[3]+'%"><div class="dial-face">'+gateInner2(f,d)+'</div><button class="dial-up" aria-label="'+d.n+'往上一格"></button><button class="dial-dn" aria-label="'+d.n+'往下一格"></button></div>';
    }).join("")+tg1("latch",50,69.5,28,9,"按下鎖扣",'<span class="latch2"></span>');
}
function gateMount2(box,f){
  dials2(box,f,GATE_D2,gateInner2);
  wirePieces(box,function(){
    dropSel1();if(f.gateOpen)return;
    var w=GATE_D2.map(function(d){return GATE2[dialVal(f,d)-1]}).join("");
    if(w==="名印茶"){
      f.gateOpen=true;S.busy=true;mechanismSnd();
      setTimeout(function(){S.busy=false;autosave(true);say(tale2("gateOpen",{"鎖取下來":doorOpenSnd}),function(){go2("courtyard")})},900);return;
    }
    noiseBurst(.1,.2,900);shakeEl(".latch2");
    say(miss2("gate",w2(w.split("").sort().join("")==="名印茶".split("").sort().join("")?"字對了。先後不對。":"沒開。"),w2("入門要三件事。櫃檯的名冊上寫著。")));   /* [增] */
  });
}
/* 轉輪：點上下半邊轉一格，也可以拖 */
function dials2(box,f,list,inner){
  list.forEach(function(d){
    var el=box.querySelector('[data-dial="'+d.k+'"]'),st=null;
    function step(n){f[d.k]=dialVal(f,d,n);tickSnd(true);el.querySelector(".dial-face").innerHTML=inner(f,d)}
    el.addEventListener("pointerdown",function(e){if(!S||S.busy)return;audio();st={y:e.clientY,moved:false}});
    el.addEventListener("pointermove",function(e){
      if(!st||S.busy)return;var n=Math.trunc((st.y-e.clientY)/20);
      if(n){if(!st.moved){st.moved=true;try{el.setPointerCapture(e.pointerId)}catch(x){}}step(n);st.y-=n*20}
    });
    function end(){if(st&&st.moved)el._skip=Date.now();st=null}
    el.addEventListener("pointerup",end);el.addEventListener("pointercancel",end);
    [["up",-1],["dn",1]].forEach(function(b){el.querySelector(".dial-"+b[0]).addEventListener("click",function(){if(!S||S.busy||Date.now()-(el._skip||0)<80)return;audio();step(b[1])})});
  });
}

/* ================= 題 6：日子鎖 ================= */
var DATE2=[{k:"tM",n:"月",max:12,x:35,from:6},{k:"tD",n:"日",max:30,x:65.5,from:22}];
function day2(n){return n<20?cn1(n):n===20?"二十":n<30?"廿"+cn1(n-20):"三十"}
function dateInner2(f,d){return "<i>"+day2(dialVal(f,d,-1))+"</i><b>"+day2(dialVal(f,d))+"</b><i>"+day2(dialVal(f,d,1))+"</i>"}
function dateView2(f){
  return DATE2.map(function(d){
    var p=fr1(d.x,46.6,23,12.9);
    return '<div class="dial round2" data-dial="'+d.k+'" style="left:'+p[0]+"%;top:"+p[1]+"%;width:"+p[2]+"%;height:"+p[3]+'%"><div class="dial-face">'+dateInner2(f,d)+'</div><button class="dial-up" aria-label="'+d.n+'往前一格"></button><button class="dial-dn" aria-label="'+d.n+'往後一格"></button></div>'+ci1('<span class="dial-name">'+d.n+"</span>",d.x,37,10,4);
  }).join("")+tg1("plate",50,59.3,33,7,"鎖牌",'<span class="engrave2'+(f.plate?" back2":"")+'">'+(f.plate?"喜房，頭七啟。":"我走以後，<br>第一個要記的日子。")+"</span>")+ci1('<span class="pips2" id="pips2">'+"<i></i>".repeat(7)+"</span>",50,65.6,24,2.2)+tg1("latch",50,71,26,10,"按下鎖扣",'<span class="latch2"></span>');
}
function dateMount2(box,f){
  dials2(box,f,DATE2,dateInner2);
  function pip(i){var p=$("pips2");if(p&&p.children[i])p.children[i].classList.add("on")}   /* 鎖扣上七格小窗：從走的那天數起 */
  wirePieces(box,function(p,t){
    dropSel1();
    if(t==="plate"){f.plate=!f.plate;clickSnd();renderCloseupItems();if(f.plate&&!f.plateSeen){f.plateSeen=true;say(tale2("plate"))}return}
    var m=dialVal(f,DATE2[0]),d=dialVal(f,DATE2[1]);
    if(m===9&&d===22){
      f.dateDone=true;S.busy=true;mechanismSnd();renderProgress();
      for(var i=0;i<7;i++)setTimeout(pip,i*160,i);
      setTimeout(function(){S.busy=false;doorOpenSnd();say(tale2("dateOpen"),function(){go2("bride")})},1500);return;
    }
    noiseBurst(.1,.2,900);shakeEl(".latch2");
    if(m===9&&d===16){
      S.busy=true;pip(0);tone(520,.2,"triangle",.08);
      setTimeout(function(){S.busy=false;failSnd();say(w2("這是他走的那天。鎖上寫的是「以後」。"),function(){if(S.view==="c2date")renderCloseupItems()})},700);return;
    }
    say(miss2("date",w2(m===9&&d===23?"差一點。":"沒開。"),w2("不是他走的那天。是之後的日子。")));
  });
}

/* ================= 題 7：紙人小孩 =================
   它做的是她「上一個」動作，左右像照鏡子：她動左手，它動右手。
   她的手勢會留著，等她做下一個動作，殘影才飄到它身上（Jim，2026-12-30）。 */
var KID_ME2={L:[17,77,28,17],R:[83,77,28,17],H:[50,79,26,14]},KID_IT2={L:[42,66,20,12],R:[68,65.6,20,13],H:[51,30.5,24,14]};
var HAIR2='<svg viewBox="0 0 200 170"><path d="M20 170C14 90 40 14 100 12C160 14 186 90 180 170Z" fill="#0d0a09" stroke="#2c211b" stroke-width="5"/><path d="M100 14C96 60 98 110 100 168M66 26C50 70 46 120 48 168M134 26C150 70 154 120 152 168" stroke="#2f2620" stroke-width="4" fill="none"/><path d="M58 128Q100 148 142 128" stroke="#7d1a1c" stroke-width="9" fill="none"/></svg>';
function kidArt2(k,on){return k==="H"?HAIR2:hand2(k,on,k==="L")}
function kidView2(f){
  var h="",now=f.kidPrev;
  if(f.kidOpen)h+=crop2("cu_child_open",42,66,20,12,"","kidR")+(f.kidDone?"":ci1(SCENE_ITEM_ART.shrineKey,45.4,65.8,7,4.9,"keyhang2 keyout2"));
  else h+=crop2("cu_child",42,66,20,12,"","kidR")+ci1(SCENE_ITEM_ART.shrineKey,49.6,70,9,6.4,"keyhang2"+(f.kidSugar?" keyout2":""));
  h+=crop2("cu_child",68,65.6,20,13,"","kidL")+crop2("cu_child",51,30.5,38,25,"","kidH").replace("></div>",'><div style="position:absolute;left:35%;top:14%;width:20%;height:44%">'+KID_NOTE+"</div></div>");   /* 額頭的字條，跟著頭一起動 */
  if(f.kidSugar)h+=ci1(SCENE_ITEM_ART.sugar,66,62.4,9,5.4);
  h+=(f.kidOpen?"":tg1("bag",67,65,20,14,"它左手的紅包袋"))+(f.kidDone?"":tg1("key",f.kidOpen?45:42,66,f.kidOpen?24:18,13,f.kidOpen?"它手心裡的鑰匙":"它右手的鑰匙"));
  if(f.kidSugar&&!f.kidOpen)["L","R","H"].forEach(function(k){
    h+=target(k,KID_ME2[k][0],KID_ME2[k][1],KID_ME2[k][2],KID_ME2[k][3],{L:"我的左手",R:"我的右手",H:"我的頭"}[k],'<span id="my'+k+'" class="'+(now===k?k==="H"?"bow2":"up2":"")+'">'+kidArt2(k,now===k)+"</span>");
  });
  return h;
}
/* 她放下的那個手勢，殘影飄到紙人身上，它才跟著做 */
function kidFollow2(k,cb){
  var a=KID_ME2[k],z=fr1.apply(null,KID_IT2[k]),box=$("kidH").parentNode.parentNode,g=document.createElement("div");
  function at(p){g.style.left=p[0]+"%";g.style.top=p[1]+"%";g.style.width=p[2]+"%";g.style.height=p[3]+"%"}
  g.className="kghost2";g.innerHTML=kidArt2(k,true);at(a);box.appendChild(g);void g.offsetWidth;g.classList.add("go");at(z);
  tone(420,.16,"triangle",.05);
  setTimeout(function(){
    g.classList.add("off");var el=$({L:"kidR",R:"kidL",H:"kidH"}[k]);
    if(k!=="L"){if(el)el.classList.add(k==="H"?"nod2":"lift2");paperSnd()}
    setTimeout(function(){g.remove();cb()},k==="L"?700:1000);                                    /* 右拳打開以前，先停一拍 */
  },1000);
}
function kidMount2(box,f){
  wirePieces(box,function(p,t){
    var k=S.selected;
    if(f.kidOpen){if(t==="key"&&!f.kidDone){dropSel1();kidTake2()}return}
    if(!f.kidSugar){
      if(k==="sugarBag"){
        take("sugarBag");f.kidSugar=true;f.kidPrev=null;f.kidTry=0;paperSnd();renderHotspots();autosave(true);
        say(tale2("kidSugar",null,0,4),function(){
          S.busy=true;var m=$("myR");if(m)m.innerHTML=kidArt2("R",true);
          setTimeout(function(){
            if(m)m.innerHTML=kidArt2("R",false);
            kidFollow2("R",function(){S.busy=false;renderCloseupItems();say(tale2("kidSugar",null,4))});
          },1100);
        });return;
      }
      if(k){dropSel1();say([[K,"不要。不要。"]]);return}                                   /* 沿用第一章 */
      say([n2("它不動。"),[K,"甜的。"]]);return;
    }
    if(t==="bag"||t==="key"){dropSel1();return}
    dropSel1();
    var prev=f.kidPrev;
    if(prev===t){say([n2("它歪著頭看，還在等下一個動作。")]);return}                             /* [增] */
    f.kidPrev=t;renderCloseupItems();
    if(!prev){tone(420,.16,"triangle",.05);if(!f.kidWait){f.kidWait=true;S.busy=true;setTimeout(function(){S.busy=false;say([n2("它盯著看，沒有動。")])},500)}return}   /* [增] */
    S.busy=true;
    kidFollow2(prev,function(){
      S.busy=false;
      if(prev==="L"){f.kidOpen=true;f.kidPrev=null;renderCloseupItems();autosave(true);paperSnd();tone(1180,.2,"triangle",.1);say(tale2("kidOpen"));return}
      renderCloseupItems();f.kidTry=(f.kidTry||0)+1;
      if(f.kidTry%3===0)say(w2(f.kidTry%6?"它在學我。……學的是剛才的我。":"鑰匙在它右手。跟照鏡子一樣，左右是反的。"));       /* 第二句 [增] */
    });
  });
}
/* 親手把鑰匙拿走，才道謝 */
function kidTake2(){
  var f=S.flags;if(f.kidDone||handFull2())return;
  f.kidDone=true;renderCloseupItems();renderProgress();
  pick2("shrineKey",1,45,66,function(){
    say(tale2("kidThanks",{"才彎下腰":function(){setTimeout(function(){var e=$("kidH");if(e)e.classList.add("nod2")},700)}}),function(){
      goBack();renderHotspots();updateObjective();
    });
  });
}
