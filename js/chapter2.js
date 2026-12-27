"use strict";
/* ================= 第二章〈還命〉（2026-12-26 改版） =================
   台詞以 docs/第二章_新版逐句劇本.md 為準；文件、目標句、提示以 docs/第二章_新版規劃.md 為準。
   標 [增] 的句子是接操作時補的，列在 docs/劇本修正清單.md。
   劇本【】裡沒有對應動畫的動作，用旁白顯示（n2）。
   地點：小院 yard、閨房 home、渡口 ferry、前鋪 shop、櫃檯後面 front、工房 workshop、
   閣樓 attic、師傅的房間 master、天井 courtyard、內房 bride、紙裡 inside；尾聲另用 hall。
   這個檔案：共用、文件、提示、場景、題 1～7。題 8～12 與結尾在 chapter2b.js。 */
var W="蘇挽月",J="陸景行",N="旁白",K="紙人小孩",G="顧長生",CS="蘇挽月（心聲）";
function lines(who,arr){return arr.map(function(t){return Array.isArray(t)?t:[who,t]})}
function w2(){return lines(W,Array.prototype.slice.call(arguments))}
function j2(){return lines(J,Array.prototype.slice.call(arguments))}
function n2(t,fn){return [N,t,fn]}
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
item2("sugarBag","一小包紅糖","從大包裡分出來的一小包，有淡淡甜香。",B+"item_sugar.png","天井的紙人小孩只認甜的。放進它手裡的紅包袋。");
item2("contract","還命契","發黃的契紙，是師傅的抄本。借壽二十年，由徒弟一名，拜堂抵還。",B+"scene_contract.png","上面有景行的名字。有樣東西，會跟著這個名字走。",{doc:"d2contract"});
item2("roster2","師徒名冊","藍布封面的舊冊子。生記收過的徒弟，都寫在裡面。","item_roster","入冊的規矩寫在裡面。要用的時候，得帶在身上。",{doc:"d2roster"});
item2("badFace","裁壞的紙臉","嘴角裁壞了的一張紙臉。畫的是陸景行。","item_bad_face","有人說替身能去。拿這張給他看。");
item2("newLock","新銅鎖","一把新的銅鎖，配兩把一樣的銅鑰匙。師傅本來打算換上去的。","item_new_lock","日子鎖他算得出來。換一把他算不出來的。");
item2("strips","竹篾","從前鋪紙人身上抽出來的竹篾，乾透了，又輕又韌。","item_strips","內房的材料桌，扎骨架用。");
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
  rope:"綁得住人的那種。閣樓那個，得先讓它自己走回裡面。"
};
function itemHints2(k,f){
  if(k==="contract"&&f.nameHers)return f.roadOn?"最後才看得到的地方，在神龕裡。":"上面現在是她的名字了。先收好。";
  if(k==="contract"&&f.tied&&!f.tried)return "紙人綁好了。把契放到它手上，試一次。";
  if(k==="contract"&&f.tried)return "師傅說跟景行無關的時候，拿給他看。";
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
DOCS.d2seven={style:"notice",title:"做　七",body:["{身故那天，算第一天。}","第七天，頭七。第十四天，二七。","數錯一天，魂走空門。"]};
DOCS.d2manual={style:"manual",title:"扎紙手記",body:["#替身","替身不是紙人。紙人給死人用，替身要騙過收帳的。","要三樣：本人穿過的衣，本人剪下的髮，本人的臉。","三樣到齊，它就站得住。到齊以前，拿繩子綁著，別讓它倒，也別讓它走。","~（頁邊）三樣都有了，還是騙不過。缺什麼？",
  "#扎人","身骨與本人齊。{手骨，取身骨三分之一。}","本人身上有疤、有缺，紙身照缺。疤在哪一指，哪一指不接。","補全了，就不是本人。","先白衣，後點腮。眼睛留到最後，沒有把握就別點。","#漿糊","一碗粉，三碗水。","從夏至那天起，天潮，水減半碗。"]};
DOCS.d2cal={style:"calendar",body:["民國二十三年","#六月","#廿二","星期五","","~舊曆五月十一","~夏至"]};

/* ---------------- 三級提示 ---------------- */
HINTS.c2seal=["送貨單寫了哪枚印不出櫃。","她描的是印面，蓋出來左右會相反。","選缺左下角的方印印樣，翻面，疊到火漆上。"];
HINTS.c2knot=["看看圖角寫的字，娘坐在哪裡？","面對面時，她的左手在你的右邊。","左線壓右線，右線穿圈，拉到記號。"];
HINTS.c2ledger=["信紙角上有個符號，送貨單上也有。",hm2(8)+"是八。帳本少了第八頁。","翻到"+hm2(9)+"，把油燈移到後面，用剪刀挑開。"];
HINTS.c2walker=["看灰上的腳印朝哪裡。","它跟著寫了景行名字的東西走。","契放到裡面的柱子旁，離開再回來，用麻繩先左後右綁住，再拿契試一次。"];
HINTS.c2talk=["他每否認一次，你身上都有一樣東西能拆穿他。","無名信、還命契、裁壞的紙臉。入門的規矩在名冊上。","三樣依序拿出來。再用花印蓋在名字下，喝掉師傅的茶。"];
HINTS.c2date=["契上算得出他哪天走。","從九月十六開始數，當天算第一天。","九月廿二。"];
HINTS.c2kid=["動動自己的手，看它怎麼動。","它左右相反，而且慢一步。","紅糖放進紅包袋，張開左手，再低頭。"];
HINTS.c2bench=["尺寸在小院，配方在手記，日子在月份牌。","手骨是身高的三分之一；有疤的地方照缺；夏至起水減半碗；衣要穿過的。","四尺八、一尺六，左手少小指、左袖收緊；粉兩勺、水五勺；白布衫、頭髮，照過銅鏡再描臉點腮。"];
HINTS.c2mirror=["前兩句在結法圖上。","字要反著寫。要抹掉的，是信裡說過的。","結從心起，線從手來，先鬆左，後放右，紅線引路，門自開。抹掉左、右。"];
HINTS.c2inside=["他每天離開時，最後一個聲音是什麼？","沒聽到上鎖，或上鎖後還有聲音，就是還在。","七月動；八月、九月初不動；九月十五先聽，十六再動。"];
HINTS.c2eyes=["桌上兩包紅粉，紙包上寫了用途。","硃砂沾水會沉。","選下沉的那枝筆，點兩隻眼睛，再叫蘇挽月。"];
/* 題 10 第三級依目前還沒放對的東西逐樣說明 */
HINTS.c2road=["再讀一次還命契。鑰匙和門，各有各的規矩。","三文錢開活板門，敬天地人才進內房。",""];
Object.defineProperty(HINTS.c2road,2,{get:function(){return roadHint2()}});
/* 題與題之間的指引 [增] */
HINTS.c2out=["兩件事都做完了，可以出門。","小院左邊的門通往街上。","走院門到渡口，再點石階往紙舖。"];
HINTS.c2toShop=["紙舖不在這裡。","從小院的院門出去，過了渡口就是。","小院左邊的門 → 渡口 → 石階。"];
HINTS.c2drafts=["師傅今天燒過東西。","工房角落的火盆，紙沒燒乾淨。","點火盆，撥開紙灰，把紙條照撕口拼成三張。"];
HINTS.c2face=["替身的臉，師傅做了不只一張。","閣樓地上有一疊紙臉。","點閣樓左邊的紙臉堆，拿一張走。"];
HINTS.c2rope=["綁住它，要有繩子。","撈井用的麻繩，在天井。","走工房右邊的門到天井，點竹籃拿麻繩。"];
HINTS.c2wait=["該問的都齊了。","竹篾聲停了，師傅不在工房。","點工房左邊的房門，進師傅的房間。"];
HINTS.c2lock=["師傅走以前，本來要換一把鎖。","他房裡的桌上還有東西。","到師傅的房間，拿桌上的新銅鎖和鑰匙。"];
HINTS.c2strips=["骨架要用乾透的竹篾。","新削的還潮。乾透的，站在前鋪的架子上。","到前鋪點右邊的紙人架，從最裡面那個身上抽。"];
HINTS.c2blouse=["要她穿過的衣。","她學扎紙的時候，穿的是哪一件？","到工房，拿牆上那件白布衫。"];
HINTS.c2cutter=["要有剪刀。","家裡的梳妝台抽屜，有一把剪紅繩的。","回閨房，拉開抽屜拿小剪刀。"];
HINTS.c2box=["信寫好了，還沒裝。","梳妝台上有個刻著月亮的木盒。","點梳妝台上的信，裝進月亮木盒。"];
HINTS.c2meet=["有一把鑰匙，還在別人手裡。","天井的紙人小孩，右手握著東西。","到天井，點紙人小孩。"];
HINTS.c2sugar=["它只認甜的。","前鋪的顏料桌上，有一大包紅糖。","到前鋪點顏料桌，分一小包紅糖。"];
HINTS.c2coin=["契上寫了買路錢的數目。","三枚舊錢，師傅單獨收著。","到櫃檯後面，拉開零錢匣，拿三枚銅錢。"];
HINTS.c2start=["東西都準備好了。","路要從天井開始鋪。","回到天井。"];
HINTS.c2thread=["路鋪好了。還剩內房裡的她。","缺的那一樣，要用紅線牽。","進內房，點紙人新娘，再點紅線。"];
HINTS.c2knock=["她不能說話。但店裡有一種聲音，他一定會回頭。","他看著這邊時不能動。等他轉開。","等他轉過身，點天井中間的門框。"];
HINTS.c2nod=["他在等一個回答。","他抬著頭的時候，什麼都不能做。","等他低下頭，再點紙人新娘的頭。"];
HINTS.c2join=["同心結一人一半。她那半，還繫在神龕邊。","先跟她說話。你懷裡還有半個。","點蘇挽月，再選半個同心結，點神龕。"];

/* 現在該做哪一題。回傳 HINTS 的代號 */
function ready2(f){return !!(f.contractTaken&&f.badFaceTaken&&f.tried&&docRead("d2drafts"))}
function current2(f){
  if(f.debtPaid)return "c2join";
  if(f.epi)return !f.knockDone?"c2knock":!f.nodDone?"c2nod":"c2eyes";
  if(f.inside)return "c2inside";
  if(f.roadDone)return "c2thread";
  if(!f.sealDone)return "c2seal";
  if(!f.knotDone)return "c2knot";
  if(!f.shopIn)return S.scene==="yard"||S.scene==="home"?"c2out":"c2toShop";
  if(!f.ledgerDone)return !has("smallScissors")&&f.ledgerLit?"c2cutter":"c2ledger";
  if(!f.touDone){
    /* 三條線同時開著：先給目前這個地點能做的 */
    if(S.scene==="courtyard"&&!f.kidDone&&(f.kidSugar||has("sugarBag")))return "c2kid";
    if(S.scene==="workshop"&&!docRead("d2drafts"))return "c2drafts";
    if(f.waitSeen)return "c2talk";
    if(!f.tried)return f.figIn&&!f.ropeTaken?"c2rope":"c2walker";
    if(!f.badFaceTaken)return "c2face";
    if(!docRead("d2drafts"))return "c2drafts";
    return "c2wait";
  }
  if(!f.dateDone)return "c2date";
  if(!f.benchDone){
    var b=f.bs||0;
    if(!b&&!f.stripsOut&&!has("strips"))return "c2strips";
    if(b===4&&!has("blouse"))return "c2blouse";
    if(b===5&&!has("smallScissors")&&!f.hairCut)return "c2cutter";
    return "c2bench";
  }
  if(!f.wipeDone)return "c2mirror";
  if(!f.boxed)return "c2box";
  if(!f.roadOn)return "c2start";
  if(!f.kidDone)return !f.kidMeet?"c2meet":f.kidSugar||has("sugarBag")?"c2kid":"c2sugar";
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
  if(f.slim)return;
  f.slim=true;if(f.inside||f.epi||f.roadDone)return;
  var v=S.inv;
  if(f.talk===0&&!v.letter2)v.letter2=1;
  if(f.post&&f.post.k!=="contract"){v[f.post.k]=(v[f.post.k]||0)+f.post.n;f.post=null}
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
  if(f.boxed)return "把路鋪好。讓他來，但別讓他太快。";
  if(f.benchDone)return "留話給景行。只有他看得懂的那種。";
  if(f.touDone)return "去內房，扎一個我。";
  if(f.tried)return "它騙不過。該去問師傅了。";
  if(f.ledgerDone)return "信上說替身備好了。先看看他備了什麼。";
  if(f.shopIn)return "信紙是從哪裡撕下來的？";
  if(f.sealDone)return f.knotDone?"去紙舖。":"去紙舖。出門前，把我那半個結打好。";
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
  if(s!=="attic"&&f.post)f.postLeft=true;
  if(ready2(f)&&!f.waitSeen&&(s==="workshop"||s==="courtyard")){
    f.waitSeen=true;setSceneBg();renderHotspots();
    say([n2("竹篾聲停了。工房沒有人，凳子上放著刮到一半的竹篾。師傅的房間亮著燈。")].concat(w2("……他在等我。")),updateObjective);return;
  }
  if(s==="yard")once("yardIn",w2("先弄清楚這封信是誰寫的。"));
  if(s==="ferry"&&f.touDone&&!f.roadDone)once("ferryTou",[n2("棧橋那頭坐著一個人，背對著岸，等船。")].concat(w2("別讓他看見我。")));   /* [增]：師傅去了渡口 */
  if(s==="shop"&&!f.shopIn){f.shopIn=true;scrape2();say(w2("師傅在後面。","先別叫他。信紙是從哪裡撕下來的？"),updateObjective)}
  if(s==="workshop"&&!f.waitSeen){
    if(f.shopFloor)scrape2();
    else{f.shopFloor=true;scrape2();say([[G,"景行不在。回去。"],[W,"我等他。"],n2("竹篾聲停了一下，又繼續。他沒有回頭。",scrape2)])}
  }
  if(s==="attic")enterAttic2(f);
  if(s==="master"&&fresh&&f.waitSeen&&!f.touDone)startTalk2(f);
  if(s==="courtyard"){
    if(!f.yardSeen){f.yardSeen=true;say(w2("香爐、神龕、活板門。師傅說，這三樣別碰。"),function(){startRoad2(f)});return}
    startRoad2(f);
  }
  if(s==="bride")once("brideIn",w2("他把喜房布置得這麼好看。","……一邊鋪，一邊想著怎麼讓它用不上。"));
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

/* 低頭看見的手：手腕永遠剛好被畫面下緣蓋住 */
function handY2(){var H=$("phone").clientHeight;return $("inventory").offsetTop/H*100-5}

/* ---------------- 場景裡的東西 ---------------- */
var FIT2=' style="display:block;width:100%;height:100%"';
var PAPER2='<svg'+FIT2+' viewBox="0 0 100 70" preserveAspectRatio="none"><path d="M6 14L88 4L96 58L12 66Z" fill="#c9b98f" stroke="#4f4022" stroke-width="3"/><path d="M20 24L80 17M22 34L82 28M24 45L70 41" stroke="#5b4a2a" stroke-width="3"/></svg>';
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
    if(!f.sealDone)h+=it2('<img src="'+B+'item_letter.png" alt="">',82,60.6,15,7.4,"take");
    h+=sceneItem(hand2("L",true,true),56,handY2(),19,17);
  }
  if(s==="ferry")h+=it2('<b class="board2">望津渡</b>',20.5,45,28,16);
  if(s==="shop"){
    [[42,73.2,"#7d1712"],[51,75.6,"#8a3a3c"],[39,79.6,"#5e2618"]].forEach(function(p){h+=it2(powderPack(p[2]),p[0],p[1],9.5,3.8)});
    if(f.sugarTaken||f.epi)h+=it2('<b class="wy-note">紅糖別跟硃砂放一起</b>',30,75,6,7);
    if(f.stripsTaken)h+=it2('<i class="gone2"></i>',76,46.6,8,8.6,"glowbox");
    if(at("clock").length)h+=it2('<svg'+FIT2+' viewBox="0 0 40 200" preserveAspectRatio="none"><path d="M20 0Q12 90 22 196" stroke="#a5834c" stroke-width="6" fill="none"/></svg>',36.5,28,3,14);
  }
  if(s==="front"){
    if(!at("clock").length)h+=it2(artImg("scene_ladder"),80,33,17,56);
    h+=it2('<div class="warm-glow"></div>',12,82,70,40,"glowbox");
    if(!f.rosterOut||f.touDone)h+=it2(artImg("item_roster"),32,71.6,10,10.5,"tilt2");
    if(!f.ledgerDone)return h;
  }
  if(s==="workshop"){
    h+=it2('<b class="seven2">做七</b>',37,31,14,15);
    if(!f.blouseTaken)h+=it2('<svg'+FIT2+' viewBox="0 0 40 20"><path d="M20 20V8M12 8H28" stroke="#6b4e2a" stroke-width="5" stroke-linecap="round"/></svg>',58,29.8,5,1.6)+it2(artImg("item_blouse"),58,37,19,12.5,(f.benchSeen?"take ":"")+"sway2");
    if(f.brazierDone)h+=it2(PAPER2,26,91,9,3);
  }
  if(s==="attic"){
    h+=it2(POST2,84,38,7,74)+it2('<div class="turn2 a2">'+artImg("scene_footprints")+"</div>",31,83,26,6,"foot2");
    if(f.ledgerDone&&!f.figIn)h+=it2('<div class="turn2 b2">'+artImg("scene_footprints")+"</div>",52,93.4,22,5,"foot2 new2");
    if(f.figIn){
      h+=it2(artImg("scene_double_face"),66,52,29,45,f.tied?"":"bow2");
      if(f.tied)h+=it2(artImg("scene_waist_rope"),65.6,44.2,15,3.4);
    }else h+=it2(artImg("scene_double_face"),49,57,40,64);
    if(f.post)h+=it2(itemIcon(f.post.k),82,76,11,7,"take");
  }
  if(s==="master"){
    if(!f.touDone)h+=it2(artImg("scene_tea_full"),65,54.8,7,4.4);
    else{
      h+=it2(artImg("scene_tea_empty"),62,54.8,7,4.4);
      if(!f.newLockTaken)h+=it2(artImg("item_new_lock"),76,54,13,7,f.roadOn?"take":"");
      if(f.roadDone)h+=it2(SCENE_ITEM_ART.copperKey,75,55.6,8,4);
    }
  }
  if(s==="courtyard"){
    h+=it2(artImg(f.epi?"scene_child":f.kidDone?at("child").length?"scene_child_hold":"scene_child":"scene_kid2"),CHILD1.x,CHILD1.y,CHILD1.w,CHILD1.h,"kid1");
    if(f.epi||f.roadDone){}else if(at("trap").length)h+=it2(itemIcon(at("trap")[0]),55,85,6,3.6);
    h+=f.epi?it2(SCENE_ITEM_ART.trapdoorOpen,55,84.6,15,8.1,"trapdoor-item"):it2(SCENE_ITEM_ART.trapdoor,55,85,15,6.8,"trapdoor-item"+(at("trap").length&&!f.roadDone?" ajar2":""));
    if(at("incense").length&&!f.roadDone)h+=it2(itemIcon(at("incense")[0]),70,70.6,9,3.6)+(f.redThread&&at("incense")[0]==="copperKey"?it2(SNIP2,73.6,71.2,4,1.8):"");
    var wc=count2(at("well"),"coin"),wo=at("well").filter(function(k){return k!=="coin"});
    if(wc)h+=it2(SCENE_ITEM_ART[wc>1?"coinPair":"coin"],27.6,83.2,7.4,3.6,"sunk2");
    if(wo.length)h+=it2(itemIcon(wo[wo.length-1]),wc?18.6:27.6,83.2,7.4,3.6,"sunk2");   /* 放錯的東西和銅錢分開畫 */
    if(at("basket").length)h+=it2(at("basket")[0]==="poleCut2"?SCENE_ITEM_ART.bamboo:itemIcon(at("basket")[0]),86,73,11.5,16);
    else if(!f.epi&&!f.poleTaken)h+=it2(itemIcon("pole2"),86,69,9,25);
    if(!f.ropeTaken)h+=it2(itemIcon("rope"),88,80,11,6.4,f.ledgerDone?"take":"");
    if(f.touDone&&!f.epi){
      if(at("door")[0]==="newLock")h+=it2(artImg("item_new_lock"),44.6,46,6,4);
      else if(!at("door").length)h+=it2(LOCK2,44.6,45.6,7,2.8);
    }
    if(at("door").length&&at("door")[0]!=="newLock")h+=it2(itemIcon(at("door")[0]),44.6,49,7,4.4);
    if(at("knot").length)h+=it2(itemIcon(at("knot")[0]),67.6,52,6,4.4);
    if(at("photo").length)h+=it2(PAPER2,79.4,53.6,4.4,2);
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
  hs2(33,40,"晾衣繩上的長衫",function(){dropSel1();if(f.bs===4){wrongCloth2("扎的是我，不是他。");return}say(w2("景行的長衫。他上次來，忘了拿走。","忘了也好。他就得再來一趟。"))},14,20);
  hs2(60,50,"門框上的刻痕",w2("每年生日刻一道。景行說我十五歲就不長了。","四尺八。……他胡說，十六歲還長了半寸。"),10,32);
  hs2(34,69.6,"壓在水缸蓋上的送貨單",read1("d2bill",function(){say(w2("上禮拜送來的。景行寫花碼，每一筆都像在刻碑。"))}),15,6);
  hs2(34,78,"水缸",w2("水裡的我，臉色比紙人還白。"),24,10);
  hs2(84,52,"閨房的門",function(){dropSel1();go2("home")},28,44);
  hs2(9,53,"往街上的院門",function(){
    dropSel1();
    if(!f.sealDone){say(w2("信還沒拆。先弄清楚是誰寄的。"));return}
    if(!f.knotDone){say(w2("還差半個結。結好了再走。"));return}
    doorOpenSnd();
    if(f.ferryIn){go2("ferry");return}
    f.ferryIn=true;go2("ferry");
    blackSay([[J,"挽月！妳怎麼來了？","ferry2"],[W,"路過！","ferry2"],[J,"明天給妳帶對岸的桂花糕！","ferry2"],[W,"……買兩塊！別只買一塊！","ferry2"],
      [N,"船進了霧裡。她的手還舉著。","ferry2"],[W,"就差一句。","ferry2"],[W,"……算了。說了他會跳下來。","ferry2"]],renderHotspots);
  },20,34);
}
function hsHome2(f){
  hs2(11,45,"往小院的門",function(){dropSel1();go2("yard")},21,50);
  hs2(90,41,"銅鏡",w2("笑一個。蘇挽月，笑一個再拆信。"),19,17);
  hs2(30,79,"木箱裡的嫁衣",function(){dropSel1();if(f.bs===4){wrongCloth2("這件我還沒穿過。它不算我的。");return}say(w2("嫁衣。還差一圈袖口。","……一次都還沒穿過。"))},30,18);
  hs2(86,68.6,"梳妝台抽屜",homeDrawer2,26,8);
  hotspot(56,handY2()-2,"我的左手",function(){dropSel1();say(w2("小指根這道疤，學扎紙時割的。","師傅看了一眼，說，手上有疤，才記得紙會割人。"))},18,13);
  if(!f.sealDone){
    hs2(73.4,57.4,"印樣紙",function(){
      dropSel1();
      if(f.sheetSeen){enterCloseup("c2seal");return}
      f.sheetSeen=true;say(w2("上次幫師傅修印盒，我照著印面，一枚一枚描下來的。","只有這朵月亮是我的。印也在我這裡。"),function(){enterCloseup("c2seal")});
    },12,7);
    hs2(83,61,"信",function(){
      dropSel1();
      if(f.sealSeen){enterCloseup("c2seal");return}
      f.sealSeen=true;say(w2("「挽月親啟」。沒有署名。","火漆上的印，缺了一角。"),function(){enterCloseup("c2seal")});
    },15,8);
  }
}
function hsFerry2(f){
  hs2(20.5,45,"船班牌",read1("d2ferry",function(){say(w2("末班開了。今晚沒有人過得了河。"))}),32,22);
  hs2(68,28,"對岸的燈火",w2("他送完貨，會在對岸的渡頭打盹。每次都這樣。"),34,10);
  hs2(55,76,"往紙舖的石階",function(){
    dropSel1();
    if(f.shopWay){go2("shop");return}
    f.shopWay=true;
    blackSay([["","街口的鐘敲響，七點一刻。","enter",{snd:function(){tone(262,1.6,"triangle",.14,258)},lock:700}],[N,"後來阿桃記得，那時正好七點一刻。","enter"],[N,"她看見蘇挽月走進生記。","enter"],[N,"收攤以前，沒看見她出來。","enter"]],function(){go2("shop")});
  },60,26);
}
function hsShop2(f){
  hotspot(53,38,"往工房的門",function(){dropSel1();go2("workshop")},27,40);
  hs1(31.5,33,"月份牌",read1("d2cal",function(){say(w2("夏至。一年裡白天最長的一天，偏偏收到這種信。"))}),12,8);
  hotspot(86,34,"紙人架",function(){
    dropSel1();
    if(f.stripsTaken)return;
    if(!f.benchSeen){say(w2("都沒點眼睛。你們別看我。"));return}
    if(handFull2())return;
    f.stripsTaken=true;crackSnd();renderHotspots();
    pick2("strips",1,76,46,function(){say([n2("她從最裡面那個紙人身上抽出竹篾。")].concat(w2("借你的骨頭用一下。")))});
  },27,36);
  hotspot(13,50,"櫃檯",function(){dropSel1();go2("front")},27,20);
  hs1(35,79.4,"顏料桌",function(){
    dropSel1();if(f.sugarTaken)return;
    if(!f.kidMeet){say(w2("硃砂，胭脂，紅糖。三包都是紅的。"));return}                                      /* [增] */
    if(handFull2())return;
    f.sugarTaken=true;
    say(w2("他明天回來，一定又把紅糖跟硃砂放一起。",n2("「紅糖別跟硃砂放一起。景行，你要是拿錯，我做鬼也要笑你。——挽月　☾」",function(){paperSnd();renderSceneItems()})),function(){
      renderHotspots();pick2("sugarBag",1,39,79,function(){say(w2("大包的留著。以後他用得到。"))});
    });
  },52,17);
  hotspot(31,23,"古鐘",function(){
    if(f.roadOn&&!f.roadDone){
      if(S.selected){put2("clock");return}
      enterCloseup("c2clock");return;
    }
    dropSel1();if(f.roadDone)return;
    say(w2("師傅拿它鎖後宅的門。撥到他要的時辰，門才開。","現在門開著。他沒料到有人會來。"));
  },20,12);
}
function hsFront2(f){
  hs1(54.5,40,"店門",function(){dropSel1();doorOpenSnd();go2("ferry")},27,36);
  hs1(80,35,"閣樓梯",function(){
    dropSel1();
    if(f.roadOn&&!f.roadDone&&!roadAt2("ladderRope")&&!has("ladderRope")){
      openModal(modalHead("閣樓梯","繩頭就繫在梯腳上。",art("bg_front"))+'<button class="choice-btn" id="ladUp">上閣樓</button><button class="choice-btn" id="ladRope">解下繩頭</button>'+closeBtnHtml());wireClose();   /* [增] */
      $("ladUp").addEventListener("click",function(){clickSnd();closeModal();go2("attic")});
      $("ladRope").addEventListener("click",function(){clickSnd();closeModal();if(handFull2())return;threadSnd();give("ladderRope");openItemDetail("ladderRope",{pickup:true,onClose:renderHotspots})});
      return;
    }
    if(f.roadDone||roadSet2("clock"))return;
    if(roadAt2("ladderRope")){say(w2("梯子收上去了。"));return}                         /* [增] */
    go2("attic");
  },20,50);
  if(!f.rosterOut||f.touDone)hs1(32,71.6,"師徒名冊",function(){
    dropSel1();DOCS.d2roster.body[3]=f.stamped?"~（月亮花印）":"~（沒有印）";   /* [增]：蓋過以後，冊上看得到 */
    openDoc("d2roster",function(){   /* 翻開過就算，不必捲到底 */
      renderHotspots();if(f.rosterTaken)return;
      f.rosterTaken=true;stopScrape2(f);say(w2("我的名字也在上面。","旁學。……學了八年，還是旁學。"));
    });
  },13,12);
  hs1(13,73.5,"帳本",function(){
    dropSel1();if(f.ledgerDone){return}
    enterCloseup("c2ledger");
    if(!f.ledgerSeen){f.ledgerSeen=true;f.pg=0;renderHotspots();say(w2("一頁一頁，都是他送走的人。"))}
  },25,12);
  hs1(54,75,"扎紙手記",read1("d2manual",function(){say(w2("師傅的字，越寫越急。","「三樣都有了，還是騙不過。」騙誰？"))}),32,11);
  hs1(77,72.5,"茶杯",w2("我的杯子，又收在最裡面。","他以為我沒看見。"),12,8);
  hs1(76.5,87.4,"零錢匣",function(){dropSel1();drawerSnd();enterCloseup("c2coins")},37,8.8);
}
function hsWork2(f){
  hs1(10,50,"師傅的房門",function(){
    dropSel1();
    if(!f.waitSeen){say(w2("師傅的房間。他不在，我不進去。"));return}
    go2("master");
  },19,42);
  hs1(84,50,"往天井的門",function(){dropSel1();go2("courtyard")},17,38);
  if(!f.waitSeen)hs1(46,68,"師傅的背影",function(){
    dropSel1();if(!f.touTalk){f.touTalk=true;say([[G,"別碰東西。"]]);return}
    scrape2();say([n2("竹篾聲停了一下，又繼續。")]);
  },26,26);
  if(!f.blouseTaken)hs1(58,37,"白布衫",function(){
    dropSel1();
    if(f.benchSeen){if(handFull2())return;f.blouseTaken=true;renderHotspots();pick2("blouse",1,58,37)}
    if(f.blouseSeen)return;
    f.blouseSeen=true;if(!f.blouseTaken)say(w2("我學扎紙穿的。穿了三年，領口都軟了。","左邊袖口我收過一圈。左手做事，太鬆會礙著。"));
  },20,14);
  hs1(46,52,"棺木",w2("他連這個都自己挑好了。"),46,8);
  hs1(37,31,"做七表",read1("d2seven",function(){say(w2("我背過。景行背了三年，還會數錯一天。"))}),18,18);
  hs1(18,85,"火盆",function(){
    dropSel1();
    if(docRead("d2drafts")){openDoc("d2drafts");return}
    enterCloseup("c2brazier");
    if(!f.brazierSeen){f.brazierSeen=true;say(w2("沒燒乾淨。師傅做事，從來不會這樣。"))}
  },30,14);
  hs1(83,73,"鋸子和竹料",function(){
    if(f.roadOn&&!f.roadDone&&S.selected==="pole2"){
      take("pole2");S.busy=true;[0,380,760,1140].forEach(function(t){setTimeout(function(){noiseBurst(.3,.2,1500)},t)});
      setTimeout(function(){S.busy=false;crackSnd();give("poleCut2");openItemDetail("poleCut2",{pickup:true})},1700);return;
    }
    if(f.roadOn){dropSel1();return}
    dropSel1();say(w2("刀都磨過了。他今天做了很多事。"));
  },30,13);
}

/* ================= 近照裡能點的地方 ================= */
function detail2(v,f){
  if(v==="c2drawer"){
    if(!f.knotDone)hs1(28,58,"結法圖",function(){
      dropSel1();
      if(f.mapSeen){enterCloseup("c2knot");return}
      f.mapSeen=true;say(w2("小時候畫的圖。……受潮，黏成一團了。"),function(){enterCloseup("c2knot")});
    },42,30);
    if(!f.scissorsTaken)hs1(69,51,"小剪刀",function(){dropSel1();f.scissorsTaken=true;renderHotspots();pick2("smallScissors",1,69,51,function(){say(w2("剪紅繩的。帶著，總有用。"))})},28,14);
  }
  if(v==="c2coins"&&!f.coinsTaken)hs1(34,58,"三枚舊銅錢",function(){
    dropSel1();
    if(!f.roadOn){say(w2("三枚舊錢。師傅單獨放著，不讓花。"));return}
    if(handFull2())return;
    f.coinsTaken=true;renderHotspots();pick2("coin",3,34,58,function(){say(w2("買路錢三文。原來是留著付這個的。"))});
  },44,24);
  if(v==="c2brazier"&&!f.ashOff)hs1(49,42,"火盆裡的紙灰",function(){
    dropSel1();f.ashOff=true;noiseBurst(.4,.12,1600);showCloseup("c2brazier");renderHotspots();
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
function sealMount2(box,f){
  onAct(box,"flip",function(){f.sheetFlip=!f.sheetFlip;paperSnd();renderHotspots()});
  wirePieces(box,function(p){
    if(!p)return;
    if(p==="r"){failSnd();say(w2("圓的。景行的貨印。"));return}
    if(p==="m"){failSnd();say(w2("我總不會寫信嚇自己。……不會吧？"));return}
    if(p==="a"&&f.sheetFlip){sealSolve2(box);return}
    shakeEl(".wax");say(miss2("seal",w2("疊不上。"),w2("我描的是印面。蓋出來，左右是反的。")));
  });
}
function sealSolve2(box){
  var f=S.flags;f.sealDone=true;S.busy=true;renderProgress();
  box.insertAdjacentHTML("beforeend",bx(sealGlyph2("a",false),50,26.4,18,11,"overlay2"));
  tone(660,.4,"triangle",.1);setTimeout(function(){crackSnd();shakeEl(".wax")},1100);
  setTimeout(function(){
    S.busy=false;
    say(w2("師傅的私印。這枚從不出他的櫃子。"),function(){openDoc("d2letter",function(){
      say(w2("景行拜堂，還是我拜堂。","……師傅，你在寫什麼？","頭七夜。他還活著，怎麼知道自己哪天頭七？","去紙舖。出門前，把我那半個結打好。"),function(){
        goBack();setSceneBg();
        pick2("letter2",1,82,60,function(){renderHotspots();updateObjective()});
      });
    })});
  },1900);
}

/* ================= 題 2：半個同心結 ================= */
function homeDrawer2(){
  var f=S.flags;dropSel1();
  if(!f.sealDone){say(w2("信還沒拆。先弄清楚是誰寄的。"));return}
  drawerSnd();enterCloseup("c2drawer");
  if(!f.drawerSeen){f.drawerSeen=true;say(w2("黃昏給他的，是我打的右半。","左半該留在我這裡。現在打。"))}
}
/* 圖是面對面畫的：先動的深色線畫在右邊 */
var KNOT_PANEL2=['<path d="M78 16C70 60 50 74 28 100" stroke="#c9795f"/><path d="M28 16C36 60 58 74 82 100" stroke="#d6c69b" stroke-width="15"/><path d="M28 16C36 60 58 74 82 100" stroke="#7a1715"/><path d="M76 88l8 13-15-1" stroke="#7a1715" stroke-width="4"/>',
  '<circle cx="54" cy="56" r="25" stroke="#7a1715"/><path d="M96 18C84 34 66 40 54 56S40 92 28 104" stroke="#d6c69b" stroke-width="15"/><path d="M96 18C84 34 66 40 54 56S40 92 28 104" stroke="#c9795f"/><path d="M42 100l-15 5 2-15" stroke="#c9795f" stroke-width="4"/>',
  '<circle cx="56" cy="30" r="14" stroke="#7a1715"/><path d="M56 44V100" stroke="#7a1715"/><path d="M34 74H78" stroke="#3b2a17" stroke-width="4"/><path d="M92 64a9 9 0 1 0 0 18a12 12 0 0 1 0-18" stroke="#3b2a17" stroke-width="3"/>'];
function panel2(i){return '<div class="paper kp2"><svg viewBox="0 0 110 120" class="flip2"><g fill="none" stroke-linecap="round" stroke-width="7">'+KNOT_PANEL2[i]+"</g></svg></div>"}
var KP_AT2=[[50,64],[79,61],[21,61]];
function drawerView2(f){
  return (f.knotDone?"":ci1('<div class="mess2">'+panel2(2)+panel2(0)+panel2(1)+"</div>",28,58,38,24,"take"))+
    (f.scissorsTaken?"":ci1(itemIcon("smallScissors"),69,51,25,13,"take"));
}
function knotView2(f){
  var i,h="",on=f.kp||[];
  if(!f.knotMap){
    h+=bx('<div class="paper" style="width:100%;height:100%"></div>',50,31,94,29);
    for(i=0;i<3;i++)h+=target("s"+i,20+i*30,31,27,20,"第"+["一","二","三"][i]+"格",'<span class="slot2'+(on.indexOf(i)>=0?" full":"")+'">'+(on.indexOf(i)>=0?panel2(i):"<b>"+["一","二","三"][i]+"</b>")+"</span>");
    for(i=0;i<3;i++)if(on.indexOf(i)<0)h+=piece("p"+i,panel2(i),KP_AT2[i][0],KP_AT2[i][1],25,17,"一格受潮的圖");
    return h;
  }
  h+=bx('<div class="paper map2"><div>'+panel2(0)+panel2(1)+panel2(2)+"</div><p>娘坐在我對面打的，我照著畫。<br>結從心起，線從手來。</p></div>",50,28.4,92,20);
  var s=f.knotStep||0,L="#7f1a18",R="#b45745",g;
  if(s===0)g=cord("M205 30C240 130 280 190 270 300",R)+cord("M155 30C120 130 80 190 90 300",L);
  else if(s===1)g=cord("M205 30C240 130 280 190 270 300",R)+cord("M155 30C90 110 90 215 175 215S260 130 180 118S110 200 232 236",L);
  else g=cord("M180 22V76M180 76C110 76 98 160 180 160S250 76 180 76",L)+cord("M180 160C130 190 150 214 180 200S214 176 180 160V276",R);
  h+=bx('<svg viewBox="0 0 360 330" preserveAspectRatio="xMidYMid meet">'+g+"</svg>",50,56,84,42);
  var end='<svg viewBox="0 0 60 60"><circle cx="30" cy="30" r="17" fill="@" stroke="#2a0a08" stroke-width="4"/><circle cx="25" cy="24" r="5" fill="#f0b49c" opacity=".6"/></svg>';
  if(s===0)h+=target("cross",50,54,20,11,"兩條線交會的地方")+piece("L",end.replace("@",L),27,71,17,9,"左邊線頭")+piece("R",end.replace("@",R),73,71,17,9,"右邊線頭");
  if(s===1)h+=target("loop",48,50,20,11,"繩圈")+piece("L",end.replace("@",L),62,64,15,8,"左邊線頭")+piece("R",end.replace("@",R),71,73,17,9,"右邊線頭");
  if(s===2)h+='<div class="bx" style="left:62%;top:75%;width:16%;height:.4%;background:#d9c08c"></div><div class="bx" style="left:74%;top:75%;color:#d9c08c;font-size:20px">☾</div>'+
    target("less",50,69.6,34,4.6,"稍微拉緊")+target("half",50,75,38,5,"拉到記號處")+target("over",50,81.4,38,7,"一路拉到底")+piece("tail",end.replace("@",R),50,64,17,8,"垂下的線尾");
  return h;
}
function knotUse2(p,t){
  var f=S.flags,s=f.knotStep||0,dir=w2("娘坐在對面。她的左手，在我的右邊。");
  if(!f.knotMap){
    if(!p)return;
    if(p.slice(1)!==t.slice(1)){paperSnd();return}
    f.kp=(f.kp||[]).concat(+p.slice(1));paperSnd();
    if(f.kp.length<3){renderHotspots();return}
    f.knotMap=true;successSnd();renderHotspots();say(w2("「娘坐在我對面打的，我照著畫。結從心起，線從手來。」"));return;
  }
  if(!p)return;
  function scatter(t1){f.knotStep=0;paperSnd();renderHotspots();say(miss2("knot",w2(t1),dir))}
  if(s===0){if(p==="R"){scatter("散了。");return}f.knotStep=1;threadSnd();renderHotspots();return}
  if(s===1){if(p==="L"){scatter("不對。拆掉重來。");return}f.knotStep=2;threadSnd();renderHotspots();return}
  if(t==="less"){tone(380,.15,"triangle",.06);say(w2("還鬆著。"));return}
  if(t==="over"){say(miss2("knot",w2("拉過頭，就成死結了。那是景行的打法。"),dir));return}
  f.knotDone=true;successSnd();renderProgress();
  say(w2("左手先動，右手留著。","留一半，等他接。",n2("她把半個同心結繫在腰間。")),function(){goBack();renderHotspots();updateObjective()});   /* 旁白 [增] */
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
      say([n2("燈光透過來，紙裡夾著另一張紙的影子。")].concat(w2("裡面還有一張。")));return;
    }
    say(miss2("ledger",w2("只有字。"),dir));return;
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
  if(S.selected){nope2();return}
  if(t==="stub"){say([n2("紙根的毛邊和無名信的邊對得上。")].concat(w2("這裡少一頁。")))}
}
function ledgerOpen2(){
  var f=S.flags;f.ledgerDone=true;dropSel1();successSnd();paperSnd();renderProgress();renderCloseupItems();
  say([n2("壓痕挑開，一張發黃的契紙滑出來。")],function(){openDoc("d2contract",function(){
    f.blotSeen=true;
    say(w2("……借壽，二十年。","由徒弟一名，拜堂抵還。",n2("她把契紙對著燈。塗墨底下透出三個字。"),"陸景行。","塗了七次。師傅，你塗得掉嗎？","見證人那一欄，裁得真整齊。不是蟲咬的。","信上說替身備好了。先看看他備了什麼。"),function(){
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
   三張各撕成三條。撕口對得上才黏住，對不上自己彈開。 */
var DRAFT2=[["挽月，妳帶景行走。","走得遠遠的，<br>別再回望津鎮。","<s>帶景行走</s><br>走不掉。契認名字，<br>不認路。"],["挽月，這門親事","我不答應。<br>以後別來了。","<s>不答應</s><br>她不會信。"],["頭七夜，紙人替身<br>已備好。","景行拜堂，還是<br>妳拜堂，妳選。","要寫得夠狠，她才會<br>怕，才會走。"]];
var DRAFT_MIX2=[4,0,7,2,8,3,5,6,1];
/* 每張紙的兩道撕口：右邊條的左緣＝中間條的右緣 */
var TEAR2=[["6 0,0 14,8 30,2 46,10 62,3 80,8 100","9 0,2 12,6 28,0 44,7 58,1 78,6 100"],["2 0,9 18,1 34,7 52,0 70,9 86,3 100","5 0,0 20,9 36,3 50,8 72,0 88,7 100"],["8 0,3 10,10 24,4 40,0 60,8 74,2 100","1 0,8 16,2 38,9 54,4 70,10 84,5 100"]];
function strip2(d,i){
  function edge(k,side){var a=TEAR2[d][k].split(",").map(function(p){p=p.split(" ").map(Number);return side==="L"?[p[0],p[1]]:[90+p[0],p[1]]});return a}
  var L=i<2?edge(i,"L"):[[1,0],[1,100]],R=i>0?edge(i-1,"R"):[[99,0],[99,100]];
  var poly=L.concat(R.slice().reverse()).map(function(p){return p[0]+"% "+p[1]+"%"}).join(",");
  return '<div class="strip2 tone'+d+'" style="clip-path:polygon('+poly+')"><span>'+DRAFT2[d][i]+"</span></div>";
}
function brazierView2(f){
  if(!f.ashOff)return "";
  var h="",j=f.join||{},done=f.draftDone||[],one=[],two=[],rows=[];
  /* 每次重排成三列：拼好的一張佔一列；拼到一半的配一條單張；其餘三條一列 */
  DRAFT_MIX2.forEach(function(n){var d=Math.floor(n/3),i=n%3;if((j[d]||[]).indexOf(i)<0)one.push({id:"t"+d+i,d:d,a:[i]})});
  [0,1,2].forEach(function(d){var g=j[d]||[];if(g.length===3)rows.push([{id:"g"+d,d:d,a:g}]);else if(g.length)two.push({id:"g"+d,d:d,a:g})});
  two.forEach(function(t,n){var s=one.shift();rows.push(n%2?[s,t]:[t,s])});
  while(one.length)rows.push(one.splice(0,3));
  rows.forEach(function(r,ri){
    var x=17;
    r.forEach(function(t,ti){
      var n=t.a.length,w=22*n,cx=x+w/2+(3-r.length)*ti*8,cy=[31,52,73][ri]+(n<3?[0,-1.4,1][(ri+ti)%3]:0);
      var html='<div class="joined2">'+t.a.slice().sort().reverse().map(function(i){return strip2(t.d,i)}).join("")+"</div>";
      if(n===3)h+=bx(html,50,cy,66,19.4);
      else h+=target(t.id,cx,cy,w,19.4,n>1?"拼起來的紙":"紙條的撕口")+piece(t.id,html,cx,cy,w,19.4,n>1?"拼到一半的紙":"一條燒剩的信稿");
      x+=w;
    });
  });
  return h;
}
function brazierUse2(p,t){
  var f=S.flags;if(!p||p===t)return;
  function ids(k){var d=+k.charAt(1);return k.charAt(0)==="g"?{d:d,a:(f.join||{})[d]||[]}:{d:d,a:[+k.charAt(2)]}}
  var a=ids(p),b=ids(t);
  var ok=a.d===b.d&&a.a.some(function(i){return b.a.some(function(k){return Math.abs(i-k)===1})});
  if(!ok){noiseBurst(.08,.1,1800);renderCloseupItems();return}
  f.join=f.join||{};var g=f.join[a.d]=(f.join[a.d]||[]).concat(a.a,b.a).filter(function(x,i,l){return l.indexOf(x)===i}).sort();
  paperSnd();tone(560,.18,"triangle",.07);
  if(g.length<3){renderCloseupItems();return}
  f.draftDone=(f.draftDone||[]).concat(a.d);renderCloseupItems();
  var ls=a.d===0?w2("第一張，叫我帶他走。"):a.d===2?w2("第三張，叫我選。……他到底改了幾次？"):[],all=f.draftDone.length===3;
  function fin(){if(all)readDrafts2()}
  if(ls.length)say(ls,fin);else fin();
}
function readDrafts2(){
  var f=S.flags;openDoc("d2drafts",function(){
    f.doc_d2drafts=true;f.brazierDone=true;successSnd();renderProgress();
    say(w2("他寫了三遍，才寫出最壞的那一封。"),goBack);
  });
}
function brazierMount2(box,f){
  if(!f.ashOff)return;
  if((f.draftDone||[]).length===3&&!docRead("d2drafts")){box.insertAdjacentHTML("beforeend",benchBtn("read","讀這三張",50,84));onAct(box,"read",readDrafts2)}
  wirePieces(box,brazierUse2);
}

/* ================= 題 4：會走的紙人 ================= */
function enterAttic2(f){
  function look(){
    if(!f.postLeft){return}
    f.postLeft=false;
    if(f.tied||!f.post)return;
    if(f.post.k==="contract"){
      if(f.figIn)return;
      f.figIn=true;creakSnd();renderHotspots();
      say([n2("它站在最裡面的柱子邊，低著頭，對著那張契。沒有人看見它走。")].concat(w2("它認得他的名字。")));return;
    }
    say(miss2("walker",[n2("它還在梯口，腳尖朝著她。")].concat(w2("沒有動。")),w2("以前它朝著櫃檯。現在朝著我。我身上多了什麼？")));
  }
  if(!f.atticIn){
    f.atticIn=true;
    say([[N,"木梯頂端站著一個人。長衫是景行的，臉也是景行的。它靠在梯口邊。"]].concat(w2("景行？……",n2("沒有回答。它的眼睛是空的。"),"不是。他看見我，會先捲袖子。")));return;
  }
  /* 繩子上了身就固定在柱子旁；舊存檔裡站回梯口的，也移回柱子旁 */
  if(f.ropeOn&&!f.figIn){f.figIn=true;renderHotspots()}
  /* 契拿走了又沒綁：它會跟回梯口 */
  if(f.figIn&&!f.ropeOn&&!f.tied&&!(f.post&&f.post.k==="contract")){f.figIn=false;renderHotspots();say([n2("它又站回梯口，腳尖朝著她。")]);return}   /* [增] */
  look();
}
function hsAttic2(f){
  hs1(21,40,"小窗",w2("看得見天井，也看得見內房的窗。","窗台上有兩個手印。他常站在這裡。"),28,20);
  hs1(24,62,"裁壞的紙臉堆",function(){
    dropSel1();
    if(f.badFaceTaken||handFull2())return;
    f.badFaceTaken=true;renderHotspots();
    pick2("badFace",1,26,58,function(){say(w2("三十幾張。每一張，都是景行。","這張裁壞了嘴角。帶一張走。"))});
  },36,18);
  hs1(31,83,"灰上的舊腳印",w2("灰上有腳印。都朝著樓下的櫃檯。"),24,7);
  if(f.ledgerDone&&!f.figIn)hs1(52,92.6,"灰上的新腳印",w2("這幾步是新的。朝著我。"),24,7);
  hs1(f.figIn?66:49,f.figIn?52:56,"景行模樣的紙人",tapFigure2,f.figIn?26:28,f.figIn?44:58);
  hs1(85,64,"最裡面的柱子",tapPost2,18,40);
}
function tapPost2(){
  var f=S.flags,k=S.selected;
  if(f.post){
    dropSel1();if(k)return;
    var p=f.post;f.post=null;f.postLeft=false;paperSnd();S.inv[p.k]=(S.inv[p.k]||0)+p.n;renderInv();renderHotspots();return;
  }
  if(!k||f.tied){dropSel1();return}
  f.post={k:k,n:S.inv[k]};take(k,S.inv[k]);f.postLeft=false;paperSnd();renderHotspots();
  if(k==="contract"&&!f.postSaid){f.postSaid=true;say(w2("放在這裡。我走，你別走。……不對，你走。"))}
}
function tapFigure2(){
  var f=S.flags,k=S.selected;
  if(f.ropeOn&&!f.figIn)f.figIn=true;
  if(f.tried){dropSel1();enterCloseup("c2double");return}   /* 解完就結束 */
  if(k==="rope"){
    if(!f.figIn){dropSel1();say(miss2("walker",w2("在這裡綁，它會摔下去。得讓它自己走回裡面。"),w2("以前它朝著櫃檯。現在朝著我。我身上多了什麼？")));return}
    enterCloseup("c2double");f.ropeOn=true;take("rope");renderHotspots();return;
  }
  if(k==="contract"&&f.tied&&!f.tried){enterCloseup("c2double");tryContract2();return}
  if(k){nope2();return}
  enterCloseup("c2double");
  if(!f.figSeen){f.figSeen=true;say(w2("袖子捲三折。連這個都學了。","做得這麼像。……師傅做了多久？"))}
}
function doubleView2(f){
  var h="";
  if(f.tied||f.wrapL)h+=ci1('<div class="'+(f.tied?"":"half2")+'" style="width:100%;height:100%">'+artImg("scene_waist_rope")+"</div>",51,58,42,9);
  if(f.ropeOn&&!f.tied)h+=tg1("L",32,58,30,16,"從左邊繞")+tg1("R",70,58,30,16,"從右邊繞")+pc1("rope",itemIcon("rope"),50,78,24,13,"麻繩","glow");
  return h;
}
function doubleMount2(box,f){
  if(!f.ropeOn||f.tied)return;
  wirePieces(box,function(p,t){
    if(t==="L"){if(f.wrapL)return;f.wrapL=true;paperSnd();renderCloseupItems();say([n2("繩子繞過左邊。")]);return}
    if(!f.wrapL){noiseBurst(.2,.12,800);say(w2("滑掉了。我的結，左邊先繞。"));return}
    f.tied=true;threadSnd();successSnd();renderHotspots();say(w2("站好。別下樓嚇他。"));
  });
}
function detailDouble2(f){
  if(f.tried||f.ropeOn&&!f.tied)return;
  hs1(50,60,"紙人的手",function(){
    if(S.selected==="rope"){goBack();S.selected="rope";tapFigure2();return}
    if(S.selected==="contract"&&f.tied&&!f.tried){tryContract2();return}
    if(S.selected){nope2();return}
    say(w2(f.tied?"三樣都有了。騙不騙得過，試了才知道。":"袖子捲三折。連這個都學了。"));                       /* 前者 [增] */
  },70,50);
}
function tryContract2(){
  var f=S.flags;dropSel1();S.busy=true;paperSnd();
  $("useAnim").innerHTML='<div class="try2"><img src="'+B+'scene_contract.png" alt=""></div>';
  setTimeout(function(){
    S.busy=false;f.tried=true;renderProgress();
    say([n2("契上的字，一個都沒有動。")].concat(w2("衣是他的，髮是他的，臉也是他的。","還是騙不過。","「自願來拜，方可作數。」……它不會說願意。",n2("她把契拿回來。",function(){$("useAnim").innerHTML=""}),"它騙不過。該去問師傅了。")),updateObjective);
  },1500);
}

/* ================= 題 5：對質與入門 ================= */
var TALK2=[
  {say:"信沒有署名。不是我寫的。",key:"letter2",ans:"這枚印不出櫃。櫃子的鑰匙，只有你有。",act:"他把茶盞轉了半圈。",dir:"他說不是他寫的。信上有什麼，只有他才有？"},
  {say:"不想妳再來。跟景行無關。",key:"contract",ans:"那他的名字，為什麼塗了七次？",act:"茶盞停住了。",dir:"他說跟景行無關。哪裡寫著景行的名字？"},
  {say:"替身我扎好了。到時候，它去。",key:"badFace",ans:"三十幾張。哪一張騙得過？",act:"他把紙臉翻過去，不看。",dir:"他說替身能去。我在閣樓撿到什麼？"}
];
function startTalk2(f){
  if(f.talk==null){
    f.talk=0;
    say([n2("顧長生坐在桌邊，面前一盞喝了一半的茶。")].concat(w2("師傅，這封信，是不是你寫的？"),[[G,TALK2[0].say]]),function(){enterCloseup("c2tea")});return;
  }
  enterCloseup("c2tea");talkRoster2(f);
}
function talkRoster2(f){
  if(f.talk!==3||f.rosterOut)return;
  if(f.rosterTaken){f.rosterOut=true;paperSnd();renderHotspots();say([n2("她把櫃檯那本名冊攤在契旁邊，從袖裡拿出花印。")]);return}   /* 後半句 [增] */
  say(w2("入冊的規矩，寫在櫃檯那本名冊裡。"));
}
function teaView2(f){
  var h="",t=f.talk||0;
  if(t>0)h+=ci1('<img src="'+B+'item_letter.png" alt="">',17,47,24,13);
  if(t>2)h+=ci1(artImg("item_bad_face"),86,46,13,13,"face-down2");
  if(t<3)return h+tg1("tou",50,24,86,40,"師傅")+ci1(artImg("scene_tea_full"),52,46,18,10,t>1?"":t?"turn90":"")+ci1('<p class="saying2">'+TALK2[t].say+"</p>",50,64,80,9);
  h+=ci1('<div class="paper con2"><i>徒弟</i><span class="'+(f.nameHers?"swap2":"")+'"><b>陸景行</b><b>蘇挽月</b></span></div>',24,63.5,36,20);
  if(f.rosterOut)h+=ci1('<div class="paper ros2"><span><b>陸景行</b><i class="thumb2"></i></span><span><b>蘇挽月</b>'+(f.stamped?"<em>"+artImg("seal_flower")+'<svg viewBox="0 0 100 100"><path d="M50 12A38 38 0 1 0 86 62A30 30 0 1 1 50 12Z" fill="#a4201b"/></svg></em>':"<i></i>")+"</span></div>",68,62,48,26)+
    tg1("su",57,66,18,22,"蘇挽月的名字底下")+tg1("lu",80,66,18,22,"陸景行的名字底下");
  if(!f.nameHers){
    if(!f.stamped&&f.rosterOut)h+=pc1("seal",artImg("seal_flower"),18,78.6,18,10,"花印","glow");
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
      if(t<2){renderCloseupItems();say([[W,q.ans],n2(q.act),[G,TALK2[t+1].say]]);return}
      f.talk=2;   /* 後面這段講完才算過 */
      say([[W,q.ans],n2(q.act)].concat(w2("信稿我看了。你想把我嚇走。",[G,"……妳膽子小。"],"是啊。所以想快點弄清楚。","師傅。時候到了，你是不是要拿景行去——",n2("他沒有答。茶煙直直往上。"),"借的是你。你自己不能還嗎？",[G,"……死了的人，拿什麼還。"])),memRabbit2);
    });
    return;
  }
  if(f.nameHers)return;
  wirePieces(box,function(p,t){
    var k=S.selected;
    if(!p){
      if(k){dropSel1();say(miss2("tea",[n2("名冊上什麼也沒有發生。")],dir))}
      return;
    }
    dropSel1();
    if(p==="seal"){
      if(t==="mouth"||!f.rosterOut)return;
      if(t==="lu"){say(miss2("tea",w2("他有了。"),dir));return}
      f.stamped=true;noiseBurst(.08,.3,700);tone(180,.2,"triangle",.14,120);renderCloseupItems();
      say([n2("一枚月亮落在「蘇挽月」底下。顧長生抬起頭。"),[G,"妳蓋什麼？"]]);return;
    }
    if(t!=="mouth"){if(f.stamped)return;say(miss2("tea",[n2("名冊上什麼也沒有發生。")],dir));return}
    if(!f.stamped){say(miss2("tea",w2("還不到時候。"),dir));return}
    drinkTea2();
  });
}
function memRabbit2(){
  blackSay([[N,"八年前，同一張桌子。蘇挽月十歲，磕破了膝蓋，手裡一隻歪掉的紙兔子。","rabbit2"],[W+"（十歲）","師傅，我什麼時候才算你徒弟？","rabbit2"],[G,"不收。","rabbit2"],[W+"（十歲）","景行都收了。","rabbit2"],[G,"……收他一個，已經多了。","rabbit2"],
    [N,"他把她的紙兔子扶正，放到架子上。","rabbit2"],[G,"妳旁學。學會就回家。","rabbit2"]],function(){
    var f=S.flags;f.talk=3;renderHotspots();
    say(w2("我氣了八年。","原來你是不想多欠一個。","契上寫，由徒弟一名。沒說是哪一個。"),function(){talkRoster2(f)});
  });
}
function drinkTea2(){
  var f=S.flags;cupSnd();
  blackSay([[N,"師傅伸手去搶杯子，晚了一步。她喝完了。","tea2",{lock:700}],[G,"吐出來。","tea2"],[W,"喝下去的，怎麼吐？","tea2"]],function(){
    f.nameHers=true;renderHotspots();tone(240,1.6,"sine",.08,320);
    say([n2("還命契上，塗墨底下的「陸景行」慢慢淡掉。另一個名字浮出來：蘇挽月。")].concat(w2("（笑）那就好辦了。",[G,"……妳知道妳做了什麼。"],"知道。師傅，茶太苦了。下次少放點。",
      n2("他站了很久，走出去。後宅傳來轉輪鎖撥亂的聲音。他回來，拿起外衣。",mechanismSnd),[G,"內房的門，我鎖了。沒有喜房，就拜不成。"],[G,"我去渡口等景行。他今晚別回來。"],[G,"妳在前頭坐著。天亮，我帶妳回家。"],n2("門關上。腳步聲走遠。",doorOpenSnd))),function(){
      f.touDone=true;S.view=null;hideCloseup();S.history=[{scene:"shop",view:null},{scene:"workshop",view:null}];setSceneBg();renderHotspots();renderProgress();
      say(w2("……他第一次說，要送我回家。","現在還命的是我了。但我也不想死。",n2("她看著契上自己的名字。"),"景行的替身，少了一樣。他沒有答應過。","我答應了。","要是把我的願，也一起扎進去呢？","去內房，扎一個我。"),updateObjective);
    });
  });
}
function hsMaster2(f){
  if(!f.touDone){hs1(60,52,"師傅",function(){startTalk2(f)},70,34);return}
  if(!f.newLockTaken)hs1(76,54,"桌上的新銅鎖",function(){
    dropSel1();
    if(!f.roadOn){say(w2("新的鎖，兩把鑰匙。他本來打算換上去的。"));return}
    if(handFull2(2))return;
    f.newLockTaken=true;renderHotspots();
    pick2("newLock",1,76,54,function(){S.inv.copperKey=2;renderInv()});
  },16,9);
  hs1(62,54.6,"空茶盞",w2("不洗了。讓他記得。"),11,7);
  hs1(30,68,"師傅的床",w2("被子疊得像刀切的。枕頭底下壓著一本簿子。","日記。……不看了。他也有不想說的事。"),50,16);
}

/* ================= 天井 ================= */
function hsCourt2(f){
  var road=f.roadOn&&!f.roadDone;
  hs1(43,42,"內房門",function(){
    if(road&&roadSet2("door")){dropSel1();go2("bride");return}   /* 鎖掛好了，點門就是進去 */
    if(road&&(S.selected||roadList2("door").length)){put2("door");return}
    dropSel1();
    if(!f.touDone){say([n2("門開著一條縫，看得見一角紅。")].concat(w2("喜床都鋪好了。……師傅就在後面，先別進去。")));return}
    if(f.dateDone){go2("bride");return}
    enterCloseup("c2date");
    if(!f.dateSeen){f.dateSeen=true;say(w2("他鎖門的時候，一次都沒有停下來想。",n2("鎖上刻著：「我走以後，第一個要記的日子。」")))}
  },17,34);
  if(road&&roadList2("door").length)hs1(43,55,"走進內房",function(){dropSel1();go2("bride")},17,10);
  hs1(80,46,"神龕",function(){
    if(f.roadDone){dropSel1();return}
    if(road){enterCloseup("c2shrine");return}
    dropSel1();enterCloseup("c2shrine");
    if(!f.photoSeen){f.photoSeen=true;say(w2("替身的照片。他連照片都照好了。",n2("照片背面有師傅的字。",paperSnd),n2("「顧長生頭七，紙人替身已備好。」")))}
  },30,32);
  hs1(22,83.4,"水井",function(){if(road&&(S.selected||roadList2("well").length)){put2("well");return}dropSel1();if(!f.roadDone)say(w2("我歪頭，井裡的我慢了半拍才歪。","……這院子裡的東西，都學得慢。"))},40,14);
  hs1(70,66,"香爐",function(){if(road&&needThread2(f)){if(S.selected!=="smallScissors")dropSel1();enterCloseup("c2wrist");return}if(road&&(S.selected||roadList2("incense").length)){put2("incense");return}dropSel1();if(!f.roadDone)say(w2("底座是空的。長長一格，放得下一把鑰匙。"))},22,15);
  hs1(55,85,"活板門",function(){if(road&&(S.selected||roadList2("trap").length)){put2("trap");return}dropSel1();if(!f.roadDone)say(w2("三個錢槽。三文錢，開一扇門。"))},20,9);
  hs1(87,74,"竹籃",function(){
    if(road){
      if(S.selected||roadList2("basket").length){put2("basket");return}
      if(!f.poleTaken){if(handFull2())return;f.poleTaken=true;renderHotspots();pick2("pole2",1,86,70,renderHotspots);return}
      return;
    }
    dropSel1();if(f.ropeTaken)return;
    if(!f.ledgerDone){say(w2("一根長竹竿，一捆麻繩。撈井用的。"));return}
    f.ropeTaken=true;renderHotspots();pick2("rope",1,88,80,function(){say(w2("麻繩。綁得住人的那種。"))});
  },18,30);
  hs1(CHILD1.x,CHILD1.y,"紙人小孩",function(){
    if(f.kidDone){if(road&&(S.selected||roadList2("child").length)){put2("child");return}dropSel1();return}
    /* 問完師傅才跟它要鑰匙，免得太早拿一包糖在身上 */
    if(!f.touDone&&!f.kidMeet){dropSel1();if(!f.kidHi){f.kidHi=true;say([[K,"不給。不給命。"],[W,"誰要你的命。"]])}return}
    if(!f.kidMeet){f.kidMeet=true;dropSel1();enterCloseup("c2kid");say((f.kidHi?[]:[[K,"不給。不給命。"],[W,"誰要你的命。"]]).concat(w2("我要你右手那把鑰匙。",[K,"甜的。"],"……跟景行小時候一個樣。")));return}
    enterCloseup("c2kid");
  },14,18);
}

/* ================= 題 6：日子鎖 ================= */
var DATE2=[{k:"tM",n:"月",max:12,x:35,from:6},{k:"tD",n:"日",max:30,x:65.5,from:22}];
function day2(n){return n<20?cn1(n):n===20?"二十":n<30?"廿"+cn1(n-20):"三十"}
function dateInner2(f,d){return "<i>"+day2(dialVal(f,d,-1))+"</i><b>"+day2(dialVal(f,d))+"</b><i>"+day2(dialVal(f,d,1))+"</i>"}
function dateView2(f){
  return DATE2.map(function(d){
    var p=fr1(d.x,46.6,23,12.9);
    return '<div class="dial round2" data-dial="'+d.k+'" style="left:'+p[0]+"%;top:"+p[1]+"%;width:"+p[2]+"%;height:"+p[3]+'%"><div class="dial-face">'+dateInner2(f,d)+'</div><button class="dial-up" aria-label="'+d.n+'往前一格"></button><button class="dial-dn" aria-label="'+d.n+'往後一格"></button></div>'+ci1('<span class="dial-name">'+d.n+"</span>",d.x,37,10,4);
  }).join("")+ci1('<p class="engrave2">我走以後，<br>第一個要記的日子。</p>',50,59.3,33,7)+tg1("latch",50,71,26,10,"按下鎖扣",'<span class="latch2"></span>');
}
function dateMount2(box,f){
  DATE2.forEach(function(d){
    var el=box.querySelector('[data-dial="'+d.k+'"]'),st=null;
    function step(n){f[d.k]=dialVal(f,d,n);tickSnd(true);el.querySelector(".dial-face").innerHTML=dateInner2(f,d)}
    el.addEventListener("pointerdown",function(e){if(!S||S.busy)return;audio();st={y:e.clientY,moved:false}});
    el.addEventListener("pointermove",function(e){
      if(!st||S.busy)return;var n=Math.trunc((st.y-e.clientY)/20);
      if(n){if(!st.moved){st.moved=true;try{el.setPointerCapture(e.pointerId)}catch(x){}}step(n);st.y-=n*20}
    });
    function end(){if(st&&st.moved)el._skip=Date.now();st=null}
    el.addEventListener("pointerup",end);el.addEventListener("pointercancel",end);
    [["up",-1],["dn",1]].forEach(function(b){el.querySelector(".dial-"+b[0]).addEventListener("click",function(){if(!S||S.busy||Date.now()-(el._skip||0)<80)return;audio();step(b[1])})});
  });
  wirePieces(box,function(){
    dropSel1();
    var m=dialVal(f,DATE2[0]),d=dialVal(f,DATE2[1]);
    if(m===9&&d===22){
      f.dateDone=true;S.busy=true;mechanismSnd();renderProgress();
      setTimeout(function(){S.busy=false;doorOpenSnd();say(w2("九月廿二。","他連自己的頭七都先算好，刻在門上。"),function(){go2("bride")})},1500);return;
    }
    noiseBurst(.1,.2,900);shakeEl(".latch2");
    if(m===9&&d===16){failSnd();say(w2("這是他走的那天。鎖上寫的是「以後」。"));return}
    say(miss2("date",w2(m===9&&d===23?"差一點。":"沒開。"),w2("不是他走的那天。是之後的日子。")));
  });
}

/* ================= 題 7：紙人小孩 =================
   它做的是她「上一個」動作，左右像照鏡子：她動左手，它動右手。 */
function kidView2(f){
  var h="";
  if(f.kidOpen)h+=crop2("cu_child_open",42,66,20,12,"","kidR");
  else h+=crop2("cu_child",42,66,20,12,"","kidR")+ci1(SCENE_ITEM_ART.shrineKey,49.6,70,9,6.4,"keyhang2");
  h+=crop2("cu_child",68,65.6,20,13,"","kidL")+crop2("cu_child",51,30.5,38,25,"","kidH");
  if(f.kidSugar)h+=ci1(SCENE_ITEM_ART.sugar,66,62.4,9,5.4);
  h+=tg1("bag",67,65,20,14,"它左手的紅包袋")+tg1("key",42,66,18,13,"它右手的鑰匙");
  if(f.kidSugar&&!f.kidOpen)h+=
    target("L",17,77,28,17,"我的左手",'<span id="myL">'+hand2("L",false,true)+"</span>")+target("R",83,77,28,17,"我的右手",'<span id="myR">'+hand2("R",false)+"</span>")+
    target("H",50,79,26,14,"我的頭",'<span id="myH"><svg viewBox="0 0 200 170"><path d="M20 170C14 90 40 14 100 12C160 14 186 90 180 170Z" fill="#0d0a09" stroke="#2c211b" stroke-width="5"/><path d="M100 14C96 60 98 110 100 168M66 26C50 70 46 120 48 168M134 26C150 70 154 120 152 168" stroke="#2f2620" stroke-width="4" fill="none"/><path d="M58 128Q100 148 142 128" stroke="#7d1a1c" stroke-width="9" fill="none"/></svg></span>');
  return h;
}
function kidMove2(w,prev){
  var my=$(w==="L"?"myL":w==="R"?"myR":"myH");
  if(my){if(w==="H")my.classList.add("nod2");else my.innerHTML=hand2(w,true,w==="L")}
  tone(420,.16,"triangle",.05);
  setTimeout(function(){
    var el=$(prev==="L"?"kidR":prev==="R"?"kidL":"kidH");
    if(el&&prev!=="L")el.classList.add(prev==="H"?"nod2":"lift2");
    paperSnd();
  },850);
  setTimeout(function(){
    if(my){if(w==="H")my.classList.remove("nod2");else my.innerHTML=hand2(w,false,w==="L")}
  },1150);
}
function kidMount2(box,f){
  wirePieces(box,function(p,t){
    if(f.kidOpen)return;
    var k=S.selected;
    if(!f.kidSugar){
      if(k==="sugarBag"){
        take("sugarBag");f.kidSugar=true;paperSnd();renderHotspots();
        say([[K,"甜的。甜的。"]],function(){
          S.busy=true;kidMove2("H","H");
          setTimeout(function(){S.busy=false;f.kidPrev="H";f.kidTry=0;renderCloseupItems();
            say([n2("挽月伸手撥頭髮。停了一拍，小孩才跟著撥頭髮。")].concat(w2("……你在學我？")));
          },2000);
        });return;
      }
      if(k){dropSel1();say([[K,"不要。不要。"]]);return}                                   /* 沿用第一章 */
      say([n2("它不動。"),[K,"甜的。"]]);return;
    }
    if(t==="bag"||t==="key"){dropSel1();return}
    dropSel1();
    var prev=f.kidPrev||"H";S.busy=true;kidMove2(t,prev);
    setTimeout(function(){
      S.busy=false;f.kidPrev=t;f.kidTry=(f.kidTry||0)+1;
      if(prev==="L"){kidSolve2();return}
      renderCloseupItems();
      if(f.kidTry%3===0)say(w2("它在學我。……學的是剛才的我。"));
    },1900);
  });
}
function kidSolve2(){
  var f=S.flags;f.kidOpen=true;renderCloseupItems();tone(1180,.2,"triangle",.1);noiseBurst(.07,.2,2600);
  say([n2("小孩慢慢張開右手。鑰匙掉下來。")].concat(w2("給糖，不給命。記住了？",n2("她低頭道謝。過了一會兒，它也低下頭。",function(){setTimeout(function(){var e=$("kidH");if(e)e.classList.add("nod2")},700)}),[K,"……謝謝。"])),function(){
    goBack();f.kidDone=true;renderHotspots();renderProgress();
    pick2("shrineKey",1,46,72,function(){renderHotspots();updateObjective()});
  });
}
