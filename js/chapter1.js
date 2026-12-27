"use strict";
/* ================= 第一章〈喜帖〉（2026-12-25 改版） =================
   台詞以 docs/第一章_新版劇本與謎題流程.md 為準；標 [增] 的句子是接操作時補的，
   列在 docs/劇本修正清單.md。
   2026-12-25 試玩後修訂：抽屜、白燭、閣樓、竹竿改為看得見過程的操作。
   地點：前鋪 shop、櫃檯後面 front、夜街 street、靈堂 hall、師傅的房間 master、
   閣樓 attic、天井 courtyard、內房 bride。床底、窗邊、櫃子、紙人是近照。 */
function j1(){return Array.prototype.map.call(arguments,function(t){return ["陸景行",t]})}
SCENES.front={img:"",name:"櫃檯後面"};SCENES.street={img:"",name:"門外夜街"};SCENES.hall={img:"",name:"靈堂"};
SCENES.master={img:"",name:"師傅的房間"};SCENES.attic={img:"",name:"閣樓"};

ITEMS.matches={name:"火柴",desc:"半盒火柴。盒邊的磷面還是乾的。"};
ITEMS.candle={name:"白燭",desc:"門口白燈籠裡的燭，被風吹滅過，燭芯還好。要立穩了、有火，才點得著。"};
ITEMS.candleLit={name:"點著的白燭",desc:"火苗不大，但很穩。能照路，也能點香。"};
ITEMS.paperFace={name:"紙臉",desc:"用細白布包著的一張紙臉，還沒上色。摸得到眉骨和鼻樑，做得非常像一個人。"};
ITEM_FILES.matches="item_matches";ITEM_FILES.candle="item_candle";ITEM_FILES.candleLit="item_candle_lit";ITEM_FILES.paperFace="item_paper_face";ITEM_FILES.bamboo="item_bamboo_tied";
ITEM_HINTS.matches="櫃檯上有一座舊燭台。先把白燭立上去，再選火柴點那支燭。";
ITEM_HINTS.candle="點櫃檯上的舊燭台靠近看，選白燭放上空燭座，再用火柴點著。火柴在櫃檯抽屜裡。";
ITEM_HINTS.candleLit="靈堂的三炷香要用它點，閣樓太暗也要靠它照。";
ITEM_HINTS.paperFace="閣樓的紙人少一樣東西。袖口、頸後都看過，再把紙臉放到它臉上。";
ITEM_HINTS.bambooShort="一截太短，要有繩子才接得起來。繩子在閣樓。都有了，就到天井的石桌上接。";
ITEM_HINTS.rope="天井竹籃裡有兩截竹竿。拿到石桌上，兩截先疊一小段，再用麻繩繞三圈、拉緊。";

/* ---------------- 七份文件 ---------------- */
DOCS.invite={style:"invite",body:["謹訂於頭七之夜","新郎　陸景行","新娘　蘇挽月","{戌時三刻，開門迎親。}","子時正，後宅拜堂。","","~（背面，字像被水泡開）","頭七夜，來後宅拜堂。誤了時辰，就換你做紙人。"]};
DOCS.notice={style:"notice",title:"尋　人",body:["蘇挽月，女，十八歲。左腕繫紅繩，左手小指根有一道舊疤。愛笑，笑的時候頭先歪。",
  "六月廿二那天晚上，豆腐攤的阿桃收攤，看見她走進生記紙舖。","{那時是戌時一刻，阿桃記得街口的鐘正敲七點一刻。}","阿桃說，她手裡捏著一封信，走得很快，沒有笑。","之後沒有人再見過她。","知道消息的，不論早晚，敲生記的門。有人在。",">望津鎮生記紙舖　陸景行"]};
DOCS.diary={style:"diary",body:["#五月十日","景行今天扎了一匹馬，四條腿都站得穩。我說，尚可。他高興了一下午。","我不該教他。教了，他就是徒弟。",
  "#六月廿一","信寄出去了，給挽月的，沒有署名。話寫得很硬。","她最好怕。最好再也不要來。",
  "#六月廿二","她沒有走。她來了。","她把信放在我桌上，問我，是不是要拿景行去——","我沒答。","她把我的茶喝完，說：「那就好辦了。」還笑。",
  "#六月廿三","景行來問我，看見挽月沒有。","我說，沒有。","他站了很久，跟我說，師傅，您早點歇著。",
  "#九月一日","快到日子了。","東西都鎖進櫃子。{鎖，用那一夜的日子。年、月、日，我一天也沒忘過。}","","~（後面的紙被撕掉了）"]};
DOCS.news={style:"news",title:"縣　聞",body:["#{民國三年九月}十九日","望津鎮時疫匝月，病者多為幼童。藥石罔效，日有夭折。鎮東程家兩歲小兒，已三日不醒。",
  "{詎料本月十六夜}子時過後，全鎮高燒孩童竟同時退熱。病勢最重之八名，天明已能進粥。其中最幼者，陸姓男嬰，出生未滿一月。","醫者均稱，不解其故。","鎮民有言，當夜見生記紙舖後院燈火通明，至曉方熄。記者往訪，掌櫃閉門不見。"]};
DOCS.letter={style:"letter",body:["景行：","這封信我寫了三遍，前兩遍都太像哭，撕了。","我不能告訴你我去做什麼。你一定會跟來，跟來就全白費了。","所以只講沒用的話。",
  "你扎紙人很好看，泡茶很難喝。你一緊張就捲袖子，捲三折，自己都不知道。你把我的杯子收在櫃檯最裡面，以為我沒看見。","景行，今年中秋，別又只買一個月餅。我說吃不下，是要你分我一半。","你綁結永遠綁成死結，教了你八年都沒用。",
  "{我打結，左手先動。右手留到最後，因為要拿來逗你。}你每次都只顧看我右手，活該學不會。","哪天你真的得自己解一個結，就想想我的手。",
  "你師傅不是壞人。這句話你現在聽不懂，以後要記得是我說的。","日子還是要定。我想要秋天。",">☾"]};
DOCS.manual={style:"manual",title:"扎紙手記",body:["#守靈","靈前立三人，各守一炷香。","{先敬遮頭的，再敬踏腳的，末了敬牽手的。}","站的位置不作數。前後亂了，香不肯著。",
  "#替身","初扎，三月。騙不過，臉不像。","再扎，五月。臉像了，還是騙不過。","替身不是紙人。紙人給死人用，替身要騙過收帳的。","{要三樣：本人穿過的衣，本人剪下的髮，本人的臉。}",
  "三樣到齊，它就站得住。到齊以前，拿繩子綁著，別讓它倒，也別讓它走。","","~（頁邊有一行很小的字）","~三樣都有了，還是騙不過。缺什麼？"]};
DOCS.bill={style:"bill",title:"帳　單",body:["欠帳人　顧長生","所借　　二十年","起　　　民國三年九月十六","訖　　　民國二十三年九月十六","本人身故之日，即到期之日。",
  "{頭七夜，由徒弟一名，拜堂抵還。}","買路錢三文，先付。","逾期不還，所救八人，照數收回。","徒弟若不願，不可強拉。喜帖送到，自願來拜，方可作數。","收訖即銷，兩不相欠。","","~（「徒弟一名」旁邊，被人用指甲反覆刮過，紙都起毛了）"]};

DOCS.calendar={style:"calendar",body:["民國二十三年","#九月","#廿二","星期六","","~舊曆八月十四","~明日中秋"]};

/* ---------------- 提示與目標句 ---------------- */
HINTS.lightGet=["要有火，也要有能點的東西。","火柴收在櫃檯抽屜。燭在門口的燈籠裡。","走到櫃檯後面，拉開左邊抽屜拿火柴；再開店門到夜街，掀開白燈籠取下白燭。"];
HINTS.lightPut=["燭要先立穩，才好點。","櫃檯上兩本冊子中間，有一座舊燭台。","點舊燭台靠近看，選白燭，點空著的燭座。"];
HINTS.lightFire=["燭立好了，還差火。","火柴對著燭台上的白燭用。","選火柴，點燭台上的白燭；把火柴往盒邊一劃，再移到燭芯。"];
HINTS.lightTake=["燭已經點著了，還留在櫃檯上。","帶著它走，靈堂和閣樓都用得到。","點櫃檯上的燭台，再點那支亮著的白燭。"];
HINTS.clock=["戌時怎麼換算成鐘點？有人在紙上寫過。","夜街的尋人啟事寫著，戌時一刻就是七點一刻。","把古鐘撥到七點四十五分。"];
HINTS.incense=["櫃檯後面的扎紙手記，寫了守靈點香的次序。","遮頭的是傘，踏腳的是鋤頭，牽手的是紅線。","先點右邊，再點左邊，最後點中間。底座彈開後拿銅鑰匙。"];
HINTS.cabinet=["師傅的日記說，鎖用的是「那一夜」的日子。牆上的剪報寫了那一夜。","報頭看年和月，內文看哪一夜。別用報紙出刊的日子。","撥到三年、九月、十六日，再拉櫃門。"];
HINTS.cabOpen=["師傅的櫃子已經開了。裡面的東西看完了嗎？","上層壓著一張單子，下層有一個布包。","先把帳單讀到最後，再拿下層的布包。"];
HINTS.letter=["內房不只有鏡子。床邊看過了嗎？","喜床底下露出一角木盒。","點喜床，把床底的木盒拉出來、打開，再把信讀到最後。"];
HINTS.shrineKey=["喜帖放好了，還差一樣。","差的是鑰匙。它在你的物品欄裡。","選神龕鑰匙，點神龕的鎖。"];
HINTS.shrineCard=["鑰匙放好了，還差一樣。","鎖孔另一半是喜帖的形狀。","選紅色喜帖，點神龕的鎖。"];
HINTS.shrine=["結解開了，鑰匙也有了。","神龕鎖孔一半是鑰匙，一半是喜帖。兩樣都在你的物品欄裡。","點神龕靠近看鎖，選神龕鑰匙點鎖，再選紅色喜帖點鎖。次序不拘。"];
HINTS.photo=["神龕已經開了。","裡面是一張照片。照片有正面，也有背面。","點照片，把它翻過來。"];
HINTS.invitation=["敲門之後，門縫塞進來一張紅紙。","紅紙在店門前的地上，從櫃檯後面看得到。","在前鋪的話，先點左邊的櫃檯；再點門前地上的喜帖。"];
HINTS.double=["櫃檯後面的扎紙手記，有一段講替身要哪三樣。","袖口是衣，頸後是髮。缺的是臉。師傅的櫃子裡有一張。","掀開白布，看過左右任一邊袖口、頸後和空白的臉，再把紙臉放到臉上，最後解開腰上的麻繩。"];
HINTS.bambooJoin=["一截竹竿太短，要有繩子才接得起來。","竹竿在天井的竹籃，麻繩在閣樓紙人的腰上。拿到石桌上接。","點石桌，選竹竿放上去，把兩截疊一小段；再把麻繩放到相疊的地方，點三圈，拉緊繩尾，最後拿起長竿。"];
HINTS.inner=["靈堂香爐底座裡的銅鑰匙，還沒用過。","銅鑰匙開的是內房的門。","選銅鑰匙，點天井中間那扇格子門靠近看鎖，再點近照裡的銅鎖。"];
HINTS.mirror=["鏡面上的灰手擦不掉。邊上那道痕跡，像是紙角刮出來的。","用喜帖擦開銅鏡。鏡上的字是反的，桌上還有一面小手鏡。","選喜帖，在鏡面上來回擦，擦乾淨後把手鏡拖到鏡前。糊掉的兩個字，看床底木盒裡的信。"];
HINTS.knot=["鏡子上糊掉兩個字，挽月的信裡寫了她怎麼打結。","她左手先動，右手留到最後。","先點左邊線頭，再點右邊線頭，最後輕拉紅線。"];
function bothKeys(f){return !!(f.knotDone&&f.shrineKeyTaken)}
/* 三條線同時開著：先給目前這個地點能做的，再照順序找下一個 */
var TODO1=[
  ["sugar","shop",function(f){return f.sugarDone}],
  ["incense","hall",function(f){return f.copperKeyTaken}],
  ["cabinet","master",function(f){return f.faceTaken}],
  ["double","attic",function(f){return f.ropeTaken}],
  ["child","courtyard",function(f){return f.childCoinTaken},function(f){return f.sugarDone}],
  ["bambooJoin","courtyard",function(f){return f.bambooJoined},function(f){return f.ropeTaken}],
  ["well","courtyard",function(f){return f.wellCoinsTaken},function(f){return f.bambooJoined}],
  ["trap","courtyard",function(f){return f.shrineKeyTaken},function(f){return f.childCoinTaken&&f.wellCoinsTaken}],
  ["inner","courtyard",function(f){return f.innerUnlocked},function(f){return f.copperKeyTaken}],
  ["mirror","bride",function(f){return f.mirrorDone},function(f){return f.innerUnlocked}],
  ["letter","bride",function(f){return docRead("letter")||f.knotDone},function(f){return f.innerUnlocked}],
  ["knot","courtyard",function(f){return f.knotDone},function(f){return f.mirrorDone}]
];
function lightStep(f){return !f.candleTaken||!f.matchesTaken?"lightGet":!f.candlePlaced?"lightPut":!f.standLit?"lightFire":"lightTake"}
/* 目標句指的是哪一題。人在別處、當地沒有別題可做時，提示要跟著它 */
function goalKey1(f){
  if(!f.clockDone||bothKeys(f))return "";
  if(f.brideIn&&!f.knotDone&&!(f.mirrorDone&&docRead("letter")))return f.mirrorDone?"letter":"mirror";
  if(!docRead("diary")&&!docRead("bill"))return "";
  if(!docRead("bill")||(!f.ropeTaken&&!f.faceTaken))return "cabinet";
  return f.ropeTaken?"":"double";
}
/* 提示給的是當地的另一題時，提示視窗上面換成這一句，兩邊才不會各說各話 */
var HERE1={sugar:"顏料桌上有三包紅粉。她留的是哪一包？",incense:"香爐底座比我記得的重。香還沒點。",cabinet:"師傅的櫃子，還沒看完。",double:"閣樓那個人形，我得看清楚。",child:"紙人小孩還在等甜的。",
  bambooJoin:"竹竿斷了，得先接起來。",well:"井底有東西在反光。",trap:"活板門要三文錢。",inner:"銅鑰匙開的，是內房。",knot:"神龕上那個結，該怎麼解，她教過我。",mirror:"銅鏡上那層灰，擦得掉。",letter:"床底那個木盒，還沒看。"};   /* [增] */
function hintGoal1(f){
  var g=goalKey1(f),k=currentCh1(f);
  if(k==="cabOpen")k="cabinet";
  if(k.indexOf("light")===0)k=S.scene==="attic"||g==="double"?"double":"incense";
  return g&&k!==g&&HERE1[k]?HERE1[k]:goalCh1(f);
}
function currentCh1(f){
  if(f.shrineOpen)return "photo";
  if(!f.invitationTaken)return "invitation";
  if(!f.clockDone)return "clock";
  var open=TODO1.filter(function(t){return !t[2](f)&&(!t[3]||t[3](f))});
  var g=goalKey1(f);
  var t=open.filter(function(t){return t[1]===S.scene&&t[0]===g})[0]||open.filter(function(t){return t[1]===S.scene})[0]||open.filter(function(t){return t[0]===g})[0]||open[0];
  if(!t)return f.invitationIn&&!f.shrineKeyIn?"shrineKey":f.shrineKeyIn&&!f.invitationIn?"shrineCard":"shrine";
  if(t[0]==="cabinet"&&f.cabOpen)return "cabOpen";
  if(!has("candleLit")&&((t[0]==="incense"&&!f.incenseDone)||(t[0]==="double"&&!f.atticLit)))return lightStep(f);
  return t[0];
}
function goalCh1(f){
  if(f.shrineOpen)return "照片背後有字。翻過來看。";                                                  /* [增] */
  if(!f.invitationTaken)return "有人敲過門。先看看店門邊的地上。";                                         /* [增] */
  if(!f.clockDone)return "後宅的門鎖著。先弄清楚「戌時三刻」是幾點。";
  if(bothKeys(f))return "都齊了。開神龕。";
  if(f.brideIn&&!f.knotDone&&!(f.mirrorDone&&docRead("letter")))return S.scene==="bride"?"挽月在這間房裡留了東西給我。找出來。":"挽月在內房留了東西給我。找出來。";
  if(!docRead("diary")&&!docRead("bill"))return "挽月最後進的是這間店。店裡每一間，我都要看過。";
  if(!docRead("bill"))return "師傅有話沒寫完。櫃子鎖著的，就是他不肯寫的。";
  if(!f.ropeTaken)return "拿徒弟抵債。閣樓上，師傅到底扎了什麼？";
  return "神龕還鎖著。"+(f.shrineKeyTaken?"":"鑰匙要三文買路錢。")+(f.knotDone?"":"那個結也還沒解。");      /* [增] */
}

/* ---------------- 走動 ----------------
   返回鍵固定往店門方向退，不管之前繞了幾圈。 */
var PATH1={shop:[],front:["shop"],street:["shop","front"],attic:["shop","front"],hall:["shop"],master:["shop","hall"],courtyard:["shop","hall"],bride:["shop","hall","courtyard"]};
function go1(id){
  S.history=PATH1[id].map(function(s){return {scene:s,view:null}});
  goScene(id);
}
function dropSel1(){if(S.selected){S.selected=null;renderInv()}}
/* 圖片座標換成畫面座標，螢幕比例不同也對得準 */
function fr1(x,y,w,h){
  var a=picPos(x-w/2,y-h/2),b=picPos(x+w/2,y+h/2);
  return [(a.x+b.x)/2,(a.y+b.y)/2,b.x-a.x,b.y-a.y];
}
function it1(html,x,y,w,h,cls){var p=fr1(x,y,w,h);return sceneItem(html,p[0],p[1],p[2],p[3],cls)}
function ci1(html,x,y,w,h,cls){var p=fr1(x,y,w,h);return bx(html,p[0],p[1],p[2],p[3],cls)}
function hs1(x,y,label,fn,w,h){
  var p=fr1(x,y,w,h),l=Math.max(0,p[0]-p[2]/2),r=Math.min(100,p[0]+p[2]/2);
  hotspot((l+r)/2,p[1],label,typeof fn==="function"?fn:function(){dropSel1();say(fn)},r-l,p[3]);
}
/* 櫃檯的抽屜和天井的井口在畫面底部，矮螢幕會被物品欄蓋住：算出要上移幾像素（RISE1 是必須露出來的圖片高度 %） */
var RISE1={front:91.8,courtyard:90.5};
function riseCh1(s){return RISE1[s]?picPos(50,RISE1[s]).y/100*$("phone").clientHeight-$("inventory").offsetTop:0}
/* 圖片座標 → 目前畫面上看到的位置（含上移），給道具飛進物品欄用 */
function seen1(x,y){var p=picPos(x,y);return {x:p.x,y:p.y-Math.max(0,riseCh1(S.scene))/$("phone").clientHeight*100}}
/* 點了就說話；內容可以是函式，視進度給不同台詞 */
function talk1(fn){return function(){dropSel1();say(fn(S.flags))}}
function first1(k,a,b){return function(f){if(f[k])return b;f[k]=true;return a}}
/* 讀文件；第一次讀完才接台詞 */
function read1(id,after,again){
  return function(){dropSel1();openDoc(id,function(first){
    renderHotspots();
    if(first&&after)after();else if(again)again();
  })};
}
function bgCh1(s,f){return art(s==="attic"&&(!f.atticLit||!has("candleLit"))?"bg_attic_dark":{shop:"bg_shop_night",front:"bg_front",street:"bg_street",hall:"bg_hall",master:"bg_master",attic:"bg_attic",courtyard:"bg_courtyard_funeral"}[s])}
function tintCh1(s,f){return s==="attic"&&!f.atticLit?"t-dark":""}

/* 走進一個地方 */
function enteredCh1(){
  var f=S.flags,s=S.scene;
  if(S.view)return;
  function once(k,ls){if(f[k])return false;f[k]=true;say(ls);return true}
  if(s==="street")once("streetIn",j1("沒有人。","地上是濕的，沒有腳印。"));
  if(s==="hall")once("hallIn",j1("師傅，我進來一下。","……守了七天，還是覺得你會罵我。"));
  if(s==="master")once("masterIn",j1("師傅的房間，我十年沒進來過。","他不讓。說裡面沒有我要學的東西。"));
  if(s==="courtyard")once("courtyardSeen",j1("後宅的風，比前鋪冷。"));
  if(s==="bride")once("brideIn",j1("挽月，我進來了。你要是還在這裡，先罵我也行。","鎖換過，被子鋪過，灰擦過。……這三個月，師傅天天來這裡。","挽月在這間房裡留了東西給我。找出來。"));
  if(s==="attic"&&!f.atticLit){
    if(has("candleLit")){f.atticLit=true;setSceneBg();renderHotspots();say(j1("舊紙料。師傅沒騙我。","……那個不是紙料。"))}
    else say(j1("太暗了。這麼多紙，不能亂走。先找個亮。"));
  }
  if(s==="attic"&&f.facePut&&!f.headTurned)turnHead(f);
}
/* 貼上臉以後第一次從大場景看它：頭慢慢偏向樓梯，之後一直偏著 */
function turnHead(f){
  /* 正面和歪頭兩張圖都載好才開始算時間，網路慢時不會錯過這一下 */
  var left=2;
  function ready(){
    if(--left)return;
    setTimeout(function(){
      if(!S||S.flags!==f||S.scene!=="attic"||S.view||f.headTurned)return;
      f.headTurned=true;creakSnd();renderSceneItems();
    },1100);
  }
  ["scene_double_face","scene_double_turn"].forEach(function(k){var i=new Image();i.onload=i.onerror=ready;i.src=art(k)});
}

/* ---------------- 場景裡的物件 ---------------- */
/* 顏料桌上三包紅粉，拿走糖以後剩兩包 */
function powderPack(c){return '<svg viewBox="0 0 120 80" preserveAspectRatio="none" aria-hidden="true"><path d="M4 46L46 6L116 30L78 76Z" fill="#94835a" stroke="#1a1009" stroke-width="4"/><path d="M46 6L58 42L4 46M58 42L116 30M58 42L78 76" stroke="#4b3d22" stroke-width="2" fill="none"/><path d="M28 48Q42 22 62 26Q86 26 92 44Q64 64 28 48Z" fill="'+c+'" stroke="#1c0705" stroke-width="3"/></svg>'}
/* 天井的守夜小孩：站在牆角的地上；cx、cy 是鬆開的那隻手 */
var CHILD1={x:46.5,y:67.6,w:12,h:17.6,cx:51.4,cy:70.8};
function sceneItemsCh1(f){
  var h="",s=S.scene;
  if(has("candleLit"))h+=sceneItem('<div class="warm-glow"></div>',50,96,150,58,"glowbox");   /* 燭在身上，光跟著走 */
  if(s==="shop"){
    h+=it1('<b class="wy-note">紅糖別跟硃砂放一起</b>',30,75,6,7);
    [[42,73.2,"#7d1712"],[51,75.6,"#8a3a3c"],[39,79.6,"#5e2618"]].forEach(function(p,i){if(i<2||!f.sugarTaken)h+=it1(powderPack(p[2]),p[0],p[1],9.5,3.8)});
  }
  if(s==="front"){
    if(f.clockDone)h+=it1(artImg("scene_ladder"),80,33,17,56);
    if(f.standLit&&!f.candleGot)h+=it1('<div class="warm-glow"></div>',30,58,95,50,"glowbox");
    h+=it1(artImg("scene_candle_stand"),30,67,11,10);
    if(f.candlePlaced&&!f.candleGot)h+=it1(artImg(f.standLit?"item_candle_lit":"item_candle"),30,f.standLit?60.1:60.9,9,f.standLit?6.6:5,f.standLit?"take":"");
    if(f.invitationDropped&&!f.invitationTaken)h+=it1(SCENE_ITEM_ART.invitation,50,58.6,20,8,"take");
  }
  if(s==="street")h+=it1(artImg(f.lanternOpen?"scene_door_lantern_open":"scene_door_lantern"),72,31,20,13,f.candleTaken?"":"take")+(f.lanternOpen&&!f.candleTaken?it1(artImg("item_candle"),72.2,33.4,6,3.4):"");
  if(s==="attic"){
    h+=it1(artImg(!f.clothOff?"scene_double_cover":!f.facePut?"scene_double":f.headTurned?"scene_double_turn":"scene_double_face"),64,53,30,46);
    if(f.clothOff&&!f.ropeTaken)h+=it1(artImg("scene_waist_rope"),63.6,44.8,15.4,3.4);
    if(f.clothOff)h+=it1(artImg("scene_cloth_pile"),55,76.4,25,6);
  }
  if(s==="hall")h+=it1(artImg("scene_mooncake"),40.5,73.6,14.5,4.9,"cake")+it1('<b class="couplet">一生紙上渡人</b>',72.5,26,7,28)+it1('<b class="couplet">半句口中無他</b>',28.5,26,7,28);
  if(s==="courtyard"){
    h+=it1(artImg(f.childDone?"scene_child":"scene_child_hold"),CHILD1.x,CHILD1.y,CHILD1.w,CHILD1.h,"kid1");
    if(!f.wellDone)h+=it1('<i class="well-glint"></i>',28,83.4,3.4,1.7,"glowbox");
    if(f.poleOut&&!f.bambooJoined)h+=it1(poleSet(f),70,66.6,25,3.4);
    h+=f.trapOpen?it1(SCENE_ITEM_ART.trapdoorOpen,55,84.6,15,8.1,"trapdoor-item"):it1(SCENE_ITEM_ART.trapdoor,55,85,15,6.8,"trapdoor-item");
    if(!f.bambooTaken)h+=it1(SCENE_ITEM_ART.bamboo,84.7,71,11.5,16.4,"take");
    if(f.childCoinReady&&!f.childCoinTaken)h+=it1(SCENE_ITEM_ART.coin,CHILD1.cx,CHILD1.cy,6.4,3.6,"take");
    if(f.wellCoinsReady&&!f.wellCoinsTaken)h+=it1(SCENE_ITEM_ART.coinPair,29.4,81,11.5,7,"take");
  }
  return h;
}

/* ---------------- 熱區 ---------------- */
function hotspotsCh1(f){
  ({shop:hsShop,front:hsFront,street:hsStreet,hall:hsHall,master:hsMaster,attic:hsAttic,courtyard:hsYard,bride:hsBride})[S.scene](f);
}
function hsShop(f){
  hotspot(53,38,"後宅門",function(){
    dropSel1();
    if(f.clockDone){go1("hall");return}
    say(j1("師傅把後宅的門，跟古鐘鎖在一起。鐘走到對的時候，門才開。","平常是他撥的。他沒教過我。","我一問內房，師傅就說鑰匙丟了。閣樓那架梯子，也從那天起收了上去。"));
  },27,40);
  hs1(31.5,33,"月份牌",function(){dropSel1();openDoc("calendar",function(first){if(first)say(j1("九月廿二。師傅走後，都是我在撕。","明日中秋。月份牌不等人。"))})},12,8);    /* [增] */
  hotspot(86,34,"紙人架",talk1(function(){return j1("架上的紙人都是師傅扎的。眼睛還沒點。","少了一個。最裡面那個位置，灰比較薄。")}),27,36);
  hotspot(13,50,"櫃檯",function(){dropSel1();go1("front")},27,20);
  hotspot(20.5,82.5,"顏料桌",function(){dropSel1();powderPuzzle()},30,17);
  hotspot(31,23,"古鐘",clockPuzzle,20,12);
}
function hsFront(f){
  hs1(54.5,40,"店門",function(){
    dropSel1();
    if(f.invitationDropped&&!f.invitationTaken){say(j1("地上那張紅紙，先看清楚。"));return}        /* [增] */
    if(f.doorTalk){go1("street");return}
    f.doorTalk=true;say(j1("師傅說不許應。沒說不許開門。"),function(){go1("street")});
  },29,36);
  hs1(f.clockDone?80:74,f.clockDone?35:13,"閣樓梯",function(){
    dropSel1();
    if(f.clockDone){go1("attic");return}
    say(j1("閣樓的梯子收上去了，跟鐘錘掛在同一條繩上。師傅說上面只有舊紙料，叫我別上去。"));
  },f.clockDone?20:28,f.clockDone?50:22);
  hs1(14,73.5,"帳本",talk1(function(){return j1("最後一頁，只寫了我的名字，後面空著。","師傅從不留空帳。……空著，是等誰來填？")}),28,12);
  hs1(51,75,"扎紙手記",read1("manual",function(){say(j1("守靈的規矩，我沒看過這一頁。替身……師傅也沒提過。"))},function(){
    if(docRead("bill")&&!f.manualAgain){f.manualAgain=true;say(j1("「還是騙不過」。他試過。他真的試過。"))}
  }),42,11);
  hs1(76.5,72.5,"茶杯",talk1(function(){return j1("杯子洗過了。茶沒泡。","她說我泡茶像熬漿糊。……等她回來，她自己泡。")}),12,8);
  hs1(36.5,87.4,"抽屜",function(){dropSel1();drawerSnd();enterCloseup("drawer")},37,8.8);
  hs1(76.5,87.4,"另一個抽屜",function(){dropSel1();drawerSnd();enterCloseup("drawer2")},37,8.8);
  hs1(30,64,"舊燭台",function(){f.matchLit=false;enterCloseup("stand")},14,14);
  hs1(12,86,"油燈",talk1(function(){return j1("燈油燒乾了。偏偏是今晚。")}),18,12);                       /* [增] */
  if(f.invitationDropped&&!f.invitationTaken)hs1(50,58.6,"地上的喜帖",pickInvitation,28,9);
}
function hsStreet(f){
  hs1(64,45,"店門",function(){dropSel1();go1("front")},29,34);
  hs1(38.5,40,"尋人啟事",read1("notice",function(){say(j1("我貼的。貼了三個月，換過四次紙。","她手裡那封信，我一直沒找到。").concat([["旁白","身後，有人收了一把傘。",umbrellaSnd],["旁白","回過頭，街上沒有人。"]]))}),17,16);
  hs1(69.5,48,"門板上的濕印",talk1(function(){return j1("三個濕印，高低一樣。就是剛才敲的地方。","印子邊上有紙毛。","……敲門的那隻手，是紙做的。")}),16,8);
  hs1(91,46,"對街的店",talk1(function(){return j1("豆腐攤的阿桃，每天最晚收攤。今天天沒黑就關了。","頭七夜，沒有人想看見生記的門開著。")}),18,40);
  hs1(72,29,"白燈籠",function(){dropSel1();enterCloseup("lantern")},20,17);
}
function hsHall(f){
  hs1(9,50,"師傅的房門",function(){dropSel1();go1("master")},18,42);
  hs1(90,50,"天井的門",function(){dropSel1();go1("courtyard")},17,42);
  hs1(28.5,28,"輓聯",coupletTalk,10,30);hs1(72.5,28,"輓聯",coupletTalk,10,30);
  hs1(50,22.5,"牌位",talk1(function(f){
    var a=j1("顧長生，卒於民國二十三年九月十六。");
    return docRead("news")?a.concat(j1("九月十六。那一夜，也是九月十六。","整整二十年。一天不多，一天不少。")):a;
  }),18,20);
  hs1(50,45,"棺木",talk1(function(){return j1("棺是他自己挑的，三年前就放在後面。","他說做這行的，要給自己留一口好的。說完還敲了兩下，聽聲音。")}),46,6);
  hs1(50,57,"三個紙人",talk1(function(){return j1("撐傘的，站最右邊。拿鋤頭的，站最左邊。牽紅線的在中間。","每個人面前，一炷香。")}),50,18);
  hs1(50,70,"香爐",function(){enterCloseup("hallIncense");
    if(!f.incenseIntro){f.incenseIntro=true;say(j1("香爐原本在天井，辦喪事才搬進來。底座比我記得的重。"))}},18,12);
  hs1(40.5,73.6,"月餅",talk1(function(){return docRead("letter")?j1("她說吃不下，是要我分她一半。","我每年都只買一個。……每年都信了。"):j1("一小包月餅。街坊送的，每年都是同一家。","師傅嫌甜，還是每年吃完。")}),13,7);   /* [增] */
  hs1(70,72.5,"供品",talk1(function(){return j1("三牲是程先生送的。他說小時候病過一場，是師傅救的。","我問師傅，他說：「記錯人了。」")}),21,9);
}
function coupletTalk(){dropSel1();say([["旁白","上聯「一生紙上渡人」，下聯「半句口中無他」。"]].concat(j1("鎮上的人送的。寫得真準。他救過誰，自己一句也不提。")))}
function hsMaster(f){
  hs1(42,69,"師傅的床",function(){
    dropSel1();
    if(docRead("diary")&&!f.memLantern){f.memLantern=true;memLantern();return}
    say(j1(f.memLantern?"被子疊得像刀切的。":"被子疊得像刀切的。……枕頭底下有紙。"));
  },56,18);
  hs1(19,57,"枕頭底下的紙",read1("diary",function(){say(j1("她來過。他看見了。","我問他的時候，他就站在我面前，說沒有。","「是不是要拿景行去——」去做什麼？","師傅有話沒寫完。櫃子鎖著的，就是他不肯寫的。").concat([["旁白","杯底，輕輕碰了一下桌面。",cupSnd],["旁白","茶杯還在原來的地方。"]]))}),28,16);
  hs1(49.5,48.5,"茶杯",talk1(function(){return docRead("diary")?j1("這是她喝的。三個月，他沒洗。"):j1("茶喝乾了，杯子沒洗。師傅從不這樣。")}),10,8);
  hs1(65,49.5,"藥包",talk1(function(){return j1("止痛的藥。包得好好的，一包都沒拆。","他病了那麼久，跟我說只是老毛病。")}),18,7);
  hs1(33,25.5,"牆上的剪報",read1("news",function(){say(j1("陸姓男嬰，未滿一月。","……我是師傅撿回來的。他只跟我說過這一句。","滿鎮的孩子，同一夜退燒。這不是藥。"))}),20,18);
  hs1(85.5,46,"上鎖的櫃子",function(){
    dropSel1();
    if(f.cabOpen){enterCloseup("cabInside");return}
    enterCloseup("cabLock");
    if(!docRead("diary")){if(!f.cabSeen){f.cabSeen=true;say(j1("三個輪子，年、月、日。是哪一天？"))}}
    else if(!docRead("news")&&!f.cabSeen2){f.cabSeen2=true;say(j1("那一夜。他天天看得到，才會一天也沒忘。"))}
  },16,56);
}
function hsAttic(f){
  function lit(fn){return function(){if(!f.atticLit){dropSel1();say(j1("太暗了。這麼多紙，不能亂走。先找個亮。"));return}fn()}}
  hs1(21,40,"小窗",lit(talk1(function(){return j1("從這裡看得見天井，看得見內房的窗。","窗台上兩個手印。有人在這裡站過很多個晚上。")})),28,20);
  hs1(27,63,"紙料堆",lit(talk1(function(){return j1("全是裁壞的臉。一張一張，疊得很整齊。","做了至少三十張。他做什麼從來一次就好。")})),36,16);
  hs1(64,53,f.clothOff?"和我一樣高的紙人":"罩著白布的人形",lit(function(){
    if(f.ropeTaken){dropSel1();return}
    enterCloseup("double");
  }),32,46);
}
function hsYard(f){
  hs1(21,42,"晾紙架",talk1(function(){return j1("架上少了三個紙人。搬去給師傅守靈了。")}),42,27);
  hs1(42.5,43,"內房門",innerDoorCh1,17,33);
  hs1(77.5,48,"神龕",shrineTalkCh1,35,37);
  hs1(69.5,73.5,"石桌",stoneTable,33,15);
  hs1(22,83.4,"水井",wellPuzzle,41,14);
  hs1(55,85,"活板門",function(){enterCloseup("trap")},20,10);
  hs1(86,72.5,"竹籃",basketPuzzle,15,29);
  hs1(CHILD1.x-.5,CHILD1.y,"紙人小孩",childPuzzle,14,18);
  if(f.childCoinReady&&!f.childCoinTaken)hs1(CHILD1.cx,CHILD1.cy,"紙人小孩手邊的銅錢",takeChildCoin,13,8);
  if(f.wellCoinsReady&&!f.wellCoinsTaken)hs1(29.4,81,"井邊的銅錢",takeWellCoins,15,9);
}
function hsBride(f){
  hotspot(78,62,"喜床",function(){
    dropSel1();
    if(f.bedSeen){enterCloseup("underbed");return}
    f.bedSeen=true;say(j1("紅被子，沒有灰。床板底下，露出一角木盒。"),function(){enterCloseup("underbed")});
  },44,38);
  hotspot(60,36,"梳妝台與銅鏡",mirrorView,28,16);
  hotspot(20,40,"紙人新娘",function(){dropSel1();brideFigureTalk()},31,54);
  hotspot(4,30,"窗戶",function(){dropSel1();enterCloseup("window")},10,30);
}

/* ---------------- 近照裡能點的地方 ---------------- */
function detailCh1(v,f){
  if(v==="innerLock")detailHotspot(50,51,"內房門的銅鎖",innerLockPuzzle,52,40);
  if(v==="shrine"){if(f.shrineOpen)detailHotspot(50,50,"神龕裡的照片",turnPhoto,50,50);else detailHotspot(50,62,"神龕的鎖",shrinePuzzle,54,34)}
  if(v==="trap"){
    detailHotspot(50,47,"活板門的錢槽",trapPuzzle,84,36);
    if(f.trapOpen&&!f.shrineKeyTaken)detailHotspot(50,59,"活板門裡的神龕鑰匙",takeShrineKey,40,24);
  }
  if(v==="hallIncense"){
    hs1(50,64,"香爐",incenseTalk,56,26);
    STICKS1.forEach(function(s){hs1(s.x,33,s.label,function(){tapIncense(s.k)},10.4,40)});
    if(f.incenseOpen&&!f.copperKeyTaken)hs1(40,68,"香爐底座裡的銅鑰匙",takeCopperKey,34,18);
  }
  if(v==="drawer"){
    hs1(28,61,"舊收據",talk1(function(){return j1("舊收據。漿糊、竹篾、色紙。","最底下一張，買的是紅線。日子是去年冬天。")}),40,30);   /* [增] */
    if(!f.matchesTaken)hs1(67,56,"火柴",takeMatches,32,19);
  }
  if(v==="drawer2")hs1(72,61,"帳紙",talk1(function(){return j1("這格放帳紙。沒有別的。")}),40,30);
  if(v==="lantern"){
    if(!f.lanternOpen)hs1(50,46,"燈籠的紙罩",openLantern,64,52);
    else hs1(50,65,f.candleTaken?"空燭座":"熄滅的白燭",takeCandle,36,30);
  }
  if(v==="stand"&&!(f.matchesOut&&!f.standLit))hs1(50,44,f.standLit&&!f.candleGot?"點著的白燭":f.candlePlaced&&!f.candleGot?"立著的白燭":"燭台的空燭座",standSeat,40,36);
  if(v==="join"){
    if(!f.poleOut)hs1(50,55,"石桌桌面",layPole,80,50);
    else if(f.joinTight)hs1(50,53,"接好的長竹竿",takePole,82,20);
  }
  if(v==="underbed"){
    if(!f.boxOpen)hs1(48,67,f.boxOut?"木盒的盒蓋":"露出一角的木盒",boxStep,56,26);
    else hs1(44,68,"木盒裡的信",read1("letter",function(){
      say(j1("……","秋天。現在就是秋天。").concat([["旁白","他把信照原樣摺好，放回盒子裡。"]]),memKnot);
    }),56,24);
  }
  if(v==="window")hs1(50,46,"窗紙上的破洞",talk1(function(){return j1("窗紙破了一個洞，洞口朝外。從裡面戳的。","湊近看，正好看見天井的神龕。有人站在這裡，守著它。")}),44,30);
  if(v==="cabInside"){
    hs1(50,40,"壓在上層的單子",read1("bill",function(){
      say(j1("所借，二十年。","他借了二十年的命，去換那些孩子。","……也換了我。","頭七夜，由徒弟一名，拜堂抵還。","師傅這輩子，只收過一個徒弟。").concat([["旁白","他很久沒有說話。"]],j1("他沒告訴我。他刮了這麼多遍，就是沒告訴我。","櫃子裡還有一張紙臉，用布包著。")));
    }),50,20);
    if(!f.faceTaken)hs1(50,78,"布包",takeFace,44,24);
  }
  if(v==="double")detailDouble(f);
  if(v==="mirrorBig"&&!f.mirrorWiped)hs1(24,82,"小手鏡",talk1(function(){return j1("挽月的小手鏡。這面倒是乾淨的。")}),24,16);      /* [增] */
}
var DARK_HOLE='<svg viewBox="0 0 200 120" aria-hidden="true"><defs><radialGradient id="dhG" cx=".5" cy=".42" r=".75"><stop offset="0" stop-color="#1c1108"/><stop offset=".55" stop-color="#0d0704"/><stop offset="1" stop-color="#050302" stop-opacity=".92"/></radialGradient></defs><ellipse cx="100" cy="60" rx="96" ry="54" fill="url(#dhG)"/></svg>';
/* 神龕鎖：左邊是喜帖形插槽，右邊是鑰匙孔，放進哪一樣就看得到哪一樣 */
function lockHtml1(f){
  var i=artImg("scene_shrine_lock");
  return '<div class="lock1-top">'+i+'</div><div class="lock1-body">'+i+"</div>"+
    (f.invitationIn?'<div class="lock1-card"><img src="assets/base/item_invitation.png" alt=""></div>':"")+
    (f.shrineKeyIn?'<div class="lock1-key">'+SCENE_ITEM_ART.shrineKey+"</div>":"");
}
function closeupItemsCh1(box,f,v){
  var h="";
  if(v==="clock")h+=clockDialHtml();
  if(v==="trap"&&f.trapOpen)h+=closeupItem(DARK_HOLE,50,60,40,15)+(f.shrineKeyTaken?"":closeupItem(SCENE_ITEM_ART.shrineKey,50,59,24,13.9));
  if(v==="innerLock"&&f.innerUnlocked)
    h+=closeupItem('<svg viewBox="0 0 60 400" aria-hidden="true"><rect x="24" y="0" width="12" height="400" fill="#e8dcc0" opacity=".34"/><rect x="28" y="0" width="4" height="400" fill="#fff3d6" opacity=".65"/></svg>',61.5,50,7,100);
  if(v==="shrine"&&!f.shrineOpen)h+='<div class="shrine-padlock lock1">'+lockHtml1(f)+"</div>";
  box.innerHTML=h;
  if(v==="clock")bindClockHands();
}

/* ================= 喜帖 ================= */
function pickInvitation(){
  var f=S.flags;if(f.invitationTaken)return;
  f.invitationTaken=true;renderHotspots();
  takeIntoInventory("invitation",1,50,58.6,function(){
    say(j1("新郎……陸景行。","新娘，蘇挽月。").concat([["旁白","喜帖背面，慢慢浮出一行字。"]]),function(){
      openDoc("invite",function(){
        say(j1("三個月，一點消息都沒有。現在寄喜帖來，要我跟她拜堂。","她在後宅？……天井我翻過三遍。只有內房，師傅說鑰匙丟了。","子時拜堂。在那之前，我要知道她去了哪裡。","後宅的門鎖著。先弄清楚「戌時三刻」是幾點。"),updateObjective);
      });
    });
  });
}

/* ================= 謎題一：古鐘 ================= */
function clockPuzzle(){
  var f=S.flags;dropSel1();
  if(!f.invitationTaken){say(j1("鐘停了。"));return}
  enterCloseup("clock");
  if(f.clockDone)return;   /* 解完的謎題點下去都不再出文字（Jim 2026-12-25） */
  if(!docRead("notice")){if(!f.clockSeen){f.clockSeen=true;say(j1("鐘停了。鐘面只有一到十二，沒寫時辰。","戌時三刻，是幾點幾分？我得找個寫過的東西對一對。"))}return}
  if(!f.clockHint){f.clockHint=true;say(j1("針要慢慢撥，撥急了會斷。"))}
}
/* onEnd：放手後做什麼。第二章只記位置，不判對錯 */
function bindClockHands(onEnd){
  var dial=$("clockDial");if(!dial||dial._bound)return;dial._bound=true;
  var dragging=null;
  function pointerAngle(e){
    var r=dial.getBoundingClientRect();
    var dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2);
    var deg=Math.atan2(dx,-dy)*180/Math.PI;
    return {deg:(deg+360)%360,radius:Math.sqrt(dx*dx+dy*dy)/(r.width/2)};
  }
  function angDiff(a,b){var d=Math.abs(a-b)%360;return d>180?360-d:d}
  function setHand(which,deg){
    var f=S.flags,off=which==="hour"?(f.clockM==null?6:f.clockM)*2.5:0,idx=which==="hour"?(Math.floor((deg-off)/30+.8)+12)%12:Math.round(deg/30)%12;   /* 時針會隨分針偏：指著數字本身、或指著真正的角度，都算那個鐘點 */
    if(which==="hour"){
      if(f.clockH===idx)return;
      f.clockH=idx;tickSnd(true);
    }else{
      if(f.clockM===idx)return;
      f.clockM=idx;tickSnd(false);
    }
    var a=clockAngles();
    var hh=dial.querySelector(".hour-hand"),mm=dial.querySelector(".minute-hand");
    if(hh)hh.setAttribute("transform","rotate("+a.hourDeg+" 200 200)");
    if(mm)mm.setAttribute("transform","rotate("+a.minDeg+" 200 200)");
  }
  var downH=null,downM=null;
  dial.addEventListener("pointerdown",function(e){
    if(!S||S.busy||S.flags.clockDone)return;
    audio();
    downH=S.flags.clockH;downM=S.flags.clockM;
    var p=pointerAngle(e),a=clockAngles();
    var dh=angDiff(p.deg,a.hourDeg),dm=angDiff(p.deg,a.minDeg);
    dragging=(dh<dm||(p.radius<.55&&dh<50))?"hour":"minute";
    try{dial.setPointerCapture(e.pointerId)}catch(err){}
    setHand(dragging,p.deg);
    e.preventDefault();
  });
  dial.addEventListener("pointermove",function(e){
    if(!dragging||!S||S.busy)return;
    setHand(dragging,pointerAngle(e).deg);
    e.preventDefault();
  });
  function endDrag(){
    if(!dragging)return;
    dragging=null;
    (onEnd||clockJudge)(downH,downM);
  }
  dial.addEventListener("pointerup",endDrag);
  dial.addEventListener("pointercancel",endDrag);
  dial.addEventListener("keydown",function(e){
    if(!S||S.busy||S.flags.clockDone)return;
    var f=S.flags,step=(e.key==="ArrowRight"||e.key==="ArrowUp")?1:(e.key==="ArrowLeft"||e.key==="ArrowDown")?-1:0;
    if(!step)return;
    audio();
    if(e.shiftKey)setHand("hour",(((f.clockH==null?6:f.clockH)+step+12)%12)*30);
    else setHand("minute",(((f.clockM==null?6:f.clockM)+step+12)%12)*30);
    if(!onEnd)clearTimeout(dial._t);if(!onEnd)dial._t=setTimeout(function(){if(S&&S.flags===f&&!S.busy&&!f.clockDone&&S.view==="clock"&&f.clockH===7&&f.clockM===9)clockMechanism()},900);   /* 停手才判定 */
    e.preventDefault();
  });
}
/* 兩根針都動過才算一次；沒對上，針會自己退回去 */
function clockJudge(h0,m0){
  var f=S.flags;
  if(f.clockDone||S.busy)return;
  if(f.clockH===7&&f.clockM===9){clockMechanism();return}   /* 放手才判定，經過不算 */
  if(f.clockH!==h0)f.movedH=true;if(f.clockM!==m0)f.movedM=true;
  if(!f.movedH||!f.movedM)return;
  var past=f.clockH===7&&f.clockM===3;
  f.movedH=f.movedM=false;f.clockH=6;f.clockM=6;failSnd();
  if(!past)f.clockFails=(f.clockFails||0)+1;
  renderCloseupItems();
  say(j1.apply(null,past?["這是挽月進店的時候。……不是喜帖上那個。"]:f.clockFails>1?["一刻對一刻，三刻對三刻。街上那張紙，再去看一次。"]:["針自己退回來了。時辰不對。"]));
}
function clockMechanism(){
  var f=S.flags,dial=$("clockDial");
  f.clockDone=true;S.busy=true;
  if(dial)dial.classList.add("mechanism");
  mechanismSnd();
  setTimeout(doorOpenSnd,1150);
  setTimeout(function(){noiseBurst(.3,.2,700);tone(110,.4,"triangle",.14,70)},2100);
  setTimeout(function(){
    S.busy=false;
    say([["旁白","後宅門彈開。鐘錘落下，閣樓的木梯跟著放了下來。"]].concat(j1("門開了。……閣樓的梯子也下來了。","一口鐘，鎖兩個地方。師傅，你在防誰？","挽月最後進的是這間店。店裡每一間，我都要看過。")),
      function(){goBack();renderHotspots();updateObjective()});
  },2900);
}

/* ================= 謎題二：三包紅粉 ================= */
var POWDERS=[
  {sw:"powder-cinnabar",look:"顏色最正，粉最細。",smell:"沒有味道。",water:"沾水就沉，一點都不化。",no:["硃砂。點紙人用的，不能吃。","挽月要是知道我拿硃砂當糖，笑都要笑醒。"]},
  {sw:"powder-rouge",look:"粉很輕，一碰就沾手。",smell:"有花香。",water:"浮在水面上，不化。",no:["胭脂粉。挽月說這是給紙人新娘用的，活人用了要挨罵。"]},
  {sw:"powder-sugar",look:"結塊了。",smell:"有甜香。",water:"入水就化。"}
];
function powderPuzzle(){
  var f=S.flags;
  if(f.sugarDone)return;
  if(!f.powderIntro){
    f.powderIntro=true;
    say([["陸景行","顏料桌上有三包紅粉。挽月以前總把紅糖混在這裡。"],
         ["陸景行","她說扎紙人也要吃甜的。師傅聽了，罵她胡鬧，罵完自己也吃了一塊。"],
         ["旁白","顏料桌邊壓著蘇挽月的字條：「紅糖別跟硃砂放一起。景行，你要是拿錯，我做鬼也要笑你。——挽月」"],
         ["陸景行","字條還在。她那天走之前，還在笑我。"]],
      openPowders);
    return;
  }
  openPowders();
}
function openPowders(){
  openModal(modalHead("顏料桌","三包紅粉長得一模一樣。逐包聞一聞、沾水看反應，辨出哪一包是紅糖。",art("bg_shop_night"))+
    POWDERS.map(function(p,i){
      return '<button class="choice-btn" data-powder="'+i+'"><span class="swatch '+p.sw+'"></span>第'+["一","二","三"][i]+'包紅粉</button>';
    }).join("")+closeBtnHtml());
  wireClose();
  Array.prototype.forEach.call(document.querySelectorAll("[data-powder]"),function(btn){
    btn.addEventListener("click",function(){examinePowder(+btn.getAttribute("data-powder"))});
  });
}
function examinePowder(i){
  var p=POWDERS[i],seen=[];
  function draw(){
    openModal(modalHead("第"+["一","二","三"][i]+"包紅粉",seen.length?seen.map(function(k){return "陸景行：「"+p[k]+"」"}).join("<br>"):"怎麼分？",art("bg_shop_night"))+
      '<div class="tri">'+[["look","看一看"],["smell","聞一聞"],["water","沾點水"]].map(function(b){return '<button class="choice-btn'+(seen.indexOf(b[0])>=0?" picked":"")+'" data-try="'+b[0]+'">'+b[1]+"</button>"}).join("")+"</div>"+
      '<button class="choice-btn" id="powderTake">拿走這包</button>'+
      '<button class="choice-btn paper-strip" id="powderBack">放回去，再看別的</button>');
    Array.prototype.forEach.call(document.querySelectorAll("[data-try]"),function(b){
      b.addEventListener("click",function(){clickSnd();var k=b.getAttribute("data-try");if(k==="water")dropSnd();if(seen.indexOf(k)<0)seen.push(k);draw()});
    });
    $("powderBack").addEventListener("click",function(){clickSnd();openPowders()});
    $("powderTake").addEventListener("click",function(){
      closeModal();
      var f=S.flags;
      if(p.no){failSnd();say(j1.apply(null,p.no));return}
      f.sugarDone=true;f.sugarTaken=true;renderHotspots();renderProgress();
      takeIntoInventory("sugar",1,20.5,82.5,function(){
        say(j1("紅糖。她藏東西，永遠藏在最順手的地方。","這包糖，是她那天晚上放的。……她來過這張桌子。","先帶著。後宅那個守夜的孩子，好像就認甜的。"),updateObjective);
      });
    });
  }
  draw();
}

/* ================= 抽屜、燈籠、燭台 ================= */
function takeMatches(){
  var f=S.flags;if(f.matchesTaken)return;dropSel1();
  f.matchesTaken=true;renderHotspots();
  takeIntoInventory("matches",1,67,56,function(){say(j1("火柴還有半盒。挽月來了總要偷一根，說是點燈，其實是剔牙。"))});
}
function drawerView(f){return f.matchesTaken?"":ci1(artImg("item_matches"),67,56,32,18,"take")}
function lanternView(f){
  if(!f.lanternOpen)return ci1(artImg("scene_door_lantern"),50,46,76,58);
  return f.candleTaken?"":ci1(artImg("item_candle"),49.5,64,30,20,"take");
}
function openLantern(){
  var f=S.flags;if(f.lanternOpen)return;dropSel1();
  f.lanternOpen=true;paperSnd();showCloseup("lantern");renderHotspots();
  say(j1("風把燭吹滅了。"));
}
function takeCandle(){
  var f=S.flags;dropSel1();
  if(f.candleTaken)return;
  f.candleTaken=true;renderHotspots();
  takeIntoInventory("candle",1,50,64,function(){say(j1("先借它照個路。"))});
}
/* 圖片座標版的可拖物件與放置點 */
function pc1(id,html,x,y,w,h,label,cls){var p=fr1(x,y,w,h);return piece(id,html,p[0],p[1],p[2],p[3],label,cls)}
function tg1(id,x,y,w,h,label,html){var p=fr1(x,y,w,h);return target(id,p[0],p[1],p[2],p[3],label,html)}
/* 燭台：立燭 → 擦火柴 → 點燭 → 取燭。每一步都留在桌上，離開再回來也在 */
var MATCH_SVG=function(lit){return '<svg viewBox="0 0 200 60" aria-hidden="true"><path d="M30 34L192 22" stroke="#cbb98e" stroke-width="8" stroke-linecap="round"/><circle cx="27" cy="34" r="8" fill="'+(lit?"#1c120a":"#7a1d1a")+'"/>'+(lit?'<circle cx="25" cy="16" r="30" fill="#ffb84a" opacity=".3"/><path d="M27 34Q6 18 26 -14Q46 16 27 34Z" fill="#ffd27a" stroke="#d98a2a" stroke-width="3"/>':"")+"</svg>"};
var HAND_SHADOW='<svg viewBox="0 0 200 220" aria-hidden="true"><path d="M60 220V130Q20 110 26 82Q44 78 66 104L58 34Q66 18 78 32L88 92L92 16Q104 2 114 18L112 92L128 26Q142 16 148 32L134 98L158 58Q172 52 174 68L146 142Q140 170 142 220Z" fill="#050302"/></svg>';
function standView(f){
  var h="",on=f.candlePlaced&&!f.candleGot;
  if(on&&f.standLit)h+='<div class="hand-shadow">'+HAND_SHADOW+"</div>"+ci1('<div class="warm-glow"></div>',50,36,150,90);
  if(f.matchesOut)h+=ci1(artImg("item_matches"),25,76,28,16);
  if(on)h+=ci1(artImg(f.standLit?"item_candle_lit":"item_candle"),50,45.6,28,f.standLit?20:18,f.standLit?"take":"");
  if(f.matchesOut&&!f.standLit)h+=tg1("strip",25,76,30,18,"火柴盒的磷面")+tg1("wick",50,37,32,14,"燭芯")+pc1("stick",MATCH_SVG(f.matchLit),66,77,34,7,"一根火柴","glow");
  return h;
}
function standMount(box,f){
  if(!f.matchesOut||f.standLit)return;
  wirePieces(box,function(p,t){
    dropSel1();
    if(t==="strip"){if(!f.matchLit){f.matchLit=true;strikeSnd();renderCloseupItems()}return}
    if(!f.matchLit){say(j1("還沒擦著。"));return}                                                       /* [增] */
    f.standLit=true;f.matchLit=false;strikeSnd();tone(420,.3,"triangle",.06,620);renderHotspots();
    say(j1("點著了。"));
  });
}
function standSeat(){
  var f=S.flags,sel=S.selected;dropSel1();
  if(f.candleGot)return;
  if(f.standLit){
    f.candleGot=true;renderHotspots();
    takeIntoInventory("candleLit",1,50,40,function(){say(j1("別走太快。"))});return;
  }
  if(!f.candlePlaced){
    if(sel==="candle"){take("candle");f.candlePlaced=true;noiseBurst(.06,.14,1200);renderHotspots();say(j1("立得住。這裡背風。"));return}   /* [增] */
    say(j1(sel==="matches"?"沒有燭，光擦火沒有用。":sel?"放不上去。":"空的燭座，留著一圈舊蠟。"));return;       /* [增] */
  }
  if(sel==="matches"){take("matches");f.matchesOut=true;f.matchLit=false;paperSnd();renderHotspots();return}
  say(j1(sel?"這個點不著。":"燭立好了。差一點火。"));                                                    /* [增] */
}
/* 香和閣樓都用過了，燭也燒完 */
function candleOver(){
  var f=S.flags;
  if(!f.incenseDone||!f.ropeTaken||!has("candleLit"))return [];
  take("candleLit");return j1(S.scene==="attic"?"燭也燒到底了。還好有月光。":"燭也燒到底了。");                                                    /* [增] */
}

/* ================= 謎題三：三炷香 ================= */
var STICKS1=[{k:"L",x:40.2,y:18,label:"左邊的香"},{k:"M",x:50.9,y:17.9,label:"中間的香"},{k:"R",x:61.3,y:18.4,label:"右邊的香"}];
var ORDER1=["R","L","M"];
function incenseView(f){
  var h="",lit=f.incenseDone?ORDER1:(f.incenseSeq||[]);
  STICKS1.forEach(function(s){
    if(lit.indexOf(s.k)<0)return;
    var t=picPos(s.x,s.y);
    h+='<div class="incense-smoke" style="left:'+t.x+'%;top:'+t.y+'%"></div><div class="incense-flame" style="left:'+t.x+'%;top:'+t.y+'%"></div>';
  });
  if(f.incenseOpen)h+=ci1(DARK_HOLE,40,69,30,15,"compartment-open");
  if(f.incenseOpen&&!f.copperKeyTaken)h+=ci1(SCENE_ITEM_ART.copperKey,40,68,20,15,"take");
  return h;
}
function incenseTalk(){
  var f=S.flags;dropSel1();
  if(!f.incenseDone)say(j1("香爐原本在天井，辦喪事才搬進來。底座比我記得的重。"));
}
function tapIncense(k){
  var f=S.flags;
  if(f.incenseDone){incenseTalk();return}
  if(!has("candleLit")){
    dropSel1();say(j1("供桌上那對燭是給師傅照路的，不能借。",f.standLit?"我點的那支還在櫃檯上。":f.candleTaken&&f.matchesTaken?"火柴和燭都有了。先回櫃檯，把燭立穩點著。":"要另外找火。"));return;
  }
  dropSel1();
  f.incenseSeq=f.incenseSeq||[];
  if(f.incenseSeq.indexOf(k)>=0)return;
  var n=f.incenseSeq.length;
  if(ORDER1[n]!==k){
    f.incenseSeq=[];f.incenseFails=(f.incenseFails||0)+1;
    failSnd();noiseBurst(.24,.16,600);renderHotspots();
    say(f.incenseFails>1?j1("站的位置不作數。看他們手裡拿什麼。"):j1("不肯著。師傅的規矩，前後不能亂。"));return;
  }
  f.incenseSeq.push(k);
  tone(520+n*90,.3,"triangle",.1);noiseBurst(.06,.1,2600);renderHotspots();
  if(n<2){say(j1(["遮頭的，是天。","踏腳的，是地。"][n]));return}
  say(j1("牽手的，是人。"),function(){
    f.incenseDone=true;f.incenseOpen=true;f.incenseSeq=[];
    successSnd();noiseBurst(.18,.34,900);tone(150,.35,"triangle",.16,96);
    renderHotspots();renderProgress();
    say([["旁白","底座輕輕彈開，露出一把銅鑰匙。"]].concat(candleOver()));
  });
}
function takeCopperKey(){
  var f=S.flags;if(f.copperKeyTaken)return;dropSel1();
  f.copperKeyTaken=true;renderHotspots();
  takeIntoInventory("copperKey",1,40,68,function(){
    say(j1("內房的鑰匙。師傅說丟了，三個月前就說丟了。","……鑰匙旁邊有一小截紅線。是挽月手上那條。"));
    renderHotspots();updateObjective();
  });
}

/* ================= 謎題四：師傅的櫃子 ================= */
var DIALS1=[{k:"dY",n:"年",max:23,x:32,from:10},{k:"dM",n:"月",max:12,x:50,from:6},{k:"dD",n:"日",max:30,x:68,from:10}];
function cn1(n){var d=["","一","二","三","四","五","六","七","八","九"];return n<10?d[n]:(n<20?"":d[Math.floor(n/10)])+"十"+d[n%10]}
function dialVal(f,d,off){return ((f[d.k]||d.from)-1+(off||0)+d.max*2)%d.max+1}
function dialInner(f,d){return "<i>"+cn1(dialVal(f,d,-1))+"</i><b>"+cn1(dialVal(f,d))+"</b><i>"+cn1(dialVal(f,d,1))+"</i>"}
function cabLockView(f){
  return DIALS1.map(function(d){
    var p=fr1(d.x,39.2,14,12);
    return '<div class="dial" data-dial="'+d.k+'" style="left:'+p[0]+"%;top:"+p[1]+"%;width:"+p[2]+"%;height:"+p[3]+'%"><div class="dial-face">'+dialInner(f,d)+"</div>"+
      '<button class="dial-up" aria-label="'+d.n+'往前一格"></button><button class="dial-dn" aria-label="'+d.n+'往後一格"></button></div>'+ci1('<span class="dial-name">'+d.n+"</span>",d.x,50.5,12,4);
  }).join("");
}
function cabLockMount(box,f){
  DIALS1.forEach(function(d){
    var el=box.querySelector('[data-dial="'+d.k+'"]'),st=null;
    function step(n){f[d.k]=dialVal(f,d,n);tickSnd(true);el.querySelector(".dial-face").innerHTML=dialInner(f,d)}
    /* 上下滑動一格一格轉；點上半往前、點下半往後 */
    el.addEventListener("pointerdown",function(e){if(!S||S.busy)return;audio();st={y:e.clientY,moved:false}});
    el.addEventListener("pointermove",function(e){
      if(!st||S.busy)return;
      var n=Math.trunc((st.y-e.clientY)/20);
      if(n){if(!st.moved){st.moved=true;try{el.setPointerCapture(e.pointerId)}catch(x){}}step(n);st.y-=n*20}
    });
    function end(){if(st&&st.moved)el._skip=Date.now();st=null}
    el.addEventListener("pointerup",end);el.addEventListener("pointercancel",end);
    [["up",-1],["dn",1]].forEach(function(b){
      el.querySelector(".dial-"+b[0]).addEventListener("click",function(){if(!S||S.busy||Date.now()-(el._skip||0)<80)return;audio();step(b[1])});
    });
  });
  var p=fr1(50,65,40,16),b=document.createElement("button");
  b.className="bt";b.setAttribute("aria-label","拉開櫃門");
  b.style.cssText="left:"+p[0]+"%;top:"+p[1]+"%;width:"+p[2]+"%;height:"+p[3]+"%";
  b.addEventListener("click",function(){if(!S||S.busy)return;audio();clickSnd();dropSel1();pullCabinet()});
  box.appendChild(b);
}
function pullCabinet(){
  var f=S.flags,y=dialVal(f,DIALS1[0]),m=dialVal(f,DIALS1[1]),d=dialVal(f,DIALS1[2]);
  if(y===3&&m===9&&d===16){
    f.cabOpen=true;S.busy=true;mechanismSnd();renderProgress();
    setTimeout(function(){
      S.busy=false;doorOpenSnd();S.view="cabInside";showCloseup("cabInside");renderHotspots();
      say([["旁白","三個輪子一齊停住，櫃門自己開了一條縫。"]].concat(j1("九月十六。……也是他走的那一天。")));
    },1500);
    return;
  }
  failSnd();noiseBurst(.1,.2,900);
  say(j1(y===3&&m===9&&d===19?"這是報紙印出來的日子。不是那一夜。":"沒開。輪子很滑，常有人撥。"));
}
function cabInsideView(f){return ci1(artImg("scene_bill"),50,39.6,46,18,"bill1")+(f.faceTaken?"":ci1(artImg("item_paper_face"),50,78.5,40,23,"take"))}
function takeFace(){
  var f=S.flags;if(f.faceTaken)return;dropSel1();
  if(!docRead("bill")){say(j1("上面壓著一張單子。先看那個。"));return}                              /* [增] */
  f.faceTaken=true;renderHotspots();
  takeIntoInventory("paperFace",1,50,78,function(){
    say(j1("臉朝下。","……先不翻過來。","拿徒弟抵債。閣樓上，師傅到底扎了什麼？"));renderProgress();
  });
}
function memLantern(){
  blackSay([["旁白","十年前。陸景行十歲，坐在小凳上，面前一隻歪掉的紙燈籠。","mem_lantern"],
    ["陸景行（十歲）","師傅，我扎好了。","mem_lantern"],["顧長生","歪的。","mem_lantern"],["陸景行（十歲）","那……我重扎。","mem_lantern"],["顧長生","手伸出來。","mem_lantern"],
    ["旁白","他看見孩子滿手的竹篾傷口，停了一下，轉身去拿藥。","mem_lantern"],
    ["陸景行（十歲）","師傅，我爹娘是不是不要我了？","mem_lantern"],["顧長生","不是。","mem_lantern"],["陸景行（十歲）","那他們在哪？","mem_lantern"],["顧長生","……燈籠。尚可。","mem_lantern"]],
    function(){say(j1("他每次不想答，就說尚可。","我到今天才知道，那是他在躲。"))});
}

/* ================= 謎題五：閣樓紙人 ================= */
function doubleView(f){
  return f.clothOff&&!f.ropeTaken?ci1(artImg("scene_waist_rope"),51,58,37,8,f.facePut?"take":""):"";
}
function detailDouble(f){
  if(!f.clothOff){hs1(50,50,"白布",function(){
    dropSel1();f.clothOff=true;sweepSnd();showCloseup("double");renderHotspots();
    say(j1("站著的。和我一樣高。"));
  },70,60);return}
  if(f.ropeTaken)return;   /* 解完就結束，近照只看不說 */
  hs1(44,48,"長衫",talk1(function(){return j1(f.facePut?"三樣都到齊了。它站得住。不用再綁了。":docRead("manual")?"衣、髮、臉。手記上寫，替身要三樣。":"穿得這麼整齊。……先看清楚它是誰。")}),24,12);   /* 後者 [增] */
  hs1(25,74,"左邊袖口",cuff1,20,18);hs1(74,74,"右邊袖口",cuff1,20,18);
  hs1(59,46,"頸後",function(){dropSel1();f.sawHair=true;say(j1("縫了一束頭髮。每個月，都是師傅替我剪頭髮。"),lack1)},14,18);
  hs1(49,29,"紙人的臉",doubleFace,26,18);
  hs1(50,58,"腰上的麻繩",untieRope,40,10);
}
function cuff1(){dropSel1();S.flags.sawCuff=true;say(j1("這件長衫是我的。前年丟的，師傅說被風吹走了。","袖子捲到小臂。連捲幾折，都跟我一樣。"),lack1)}
/* 三處都看過，還沒有紙臉：說出缺什麼 */
function lack1(){
  var f=S.flags;
  if(!f.sawCuff||!f.sawHair||!f.sawFace||f.facePut||has("paperFace")||f.lackSaid)return;
  f.lackSaid=true;say(j1(docRead("manual")?"衣服有了，頭髮有了。手記上寫三樣，還差一樣。":"衣服有了，頭髮有了。還差一樣。"));
}
function doubleFace(){
  var f=S.flags;
  if(f.facePut){dropSel1();say(j1("是我。"));return}
  if(S.selected!=="paperFace"){dropSel1();f.sawFace=true;say(j1("沒有臉。空的。"),lack1);return}
  dropSel1();
  f.sawFace=true;
  if(!f.sawCuff||!f.sawHair){say(j1("先看清楚它是誰。"+(f.sawCuff?"頸後還沒看。":f.sawHair?"袖口還沒看。":"袖口、頸後，都還沒看。")));return}
  take("paperFace");f.facePut=true;S.busy=true;paperSnd();
  showCloseup("double");renderHotspots();tone(92,2.2,"sine",.12,70);
  setTimeout(function(){
    S.busy=false;renderProgress();
    say(j1("……","是我。","他扎了一個我，想讓它替我去。").concat([["旁白","紙人的肩膀，輕輕往前傾了一點。",function(){$("closeupBg").classList.add("lean");noiseBurst(.2,.1,1400)}],["旁白","繩子綁得很緊。"]],j1("三樣都到齊了。它站得住。不用再綁了。")));
  },2300);
}
function untieRope(){
  var f=S.flags;dropSel1();
  if(f.ropeTaken)return;
  if(!f.facePut){say(j1(docRead("manual")?"繩子綁得很緊。三樣沒到齊以前，別解。":"繩子綁得很緊。先看清楚它是誰，再解。"));return}                             /* [增]：手記寫明 */
  f.ropeTaken=true;renderHotspots();renderProgress();
  takeIntoInventory("rope",1,50,58,function(){
    say(j1("這個結，左邊先繞。……不是師傅綁的。","挽月上來過。她也看見了。"),memHair);
  });
}
function memHair(){
  blackSay([["旁白","去年冬天，天井。顧長生站在陸景行身後，拿著剪刀。","mem_hair"],
    ["陸景行","師傅，我都這麼大了，還要您替我剪？","mem_hair"],["顧長生","別動。","mem_hair"],["陸景行","您每個月都剪，剪得又不好看。","mem_hair"],["顧長生","省錢。","mem_hair"],
    ["旁白","一束頭髮落進他手心。他沒有丟，合起手，放進袖子裡。","mem_hair"],["陸景行","師傅，您手怎麼在抖？","mem_hair"],["顧長生","風大。","mem_hair"]],
    function(){say(j1("那天沒有風。","……師傅，您到底在怕什麼？").concat(candleOver()))});
}

/* ================= 謎題六到九：天井 ================= */
function basketPuzzle(){
  var f=S.flags;dropSel1();
  if(f.bambooJoined)return;
  if(!f.bambooTaken){
    f.bambooTaken=true;renderHotspots();
    var bp=seen1(84.7,71);
    takeIntoInventory("bambooShort",1,bp.x,bp.y,function(){say(j1("長竹竿被鋸成兩截，斷口還新。繩子不見了。","有人不想讓我太快。"),updateObjective)});
    return;
  }
  stoneTable();
}
/* 石桌上接竹竿：放竿 → 兩截相疊 → 麻繩壓上去 → 繞三圈 → 拉緊 → 拿起。做到哪裡都留在桌上 */
function stoneTable(){
  var f=S.flags;
  if(f.bambooJoined){dropSel1();return}
  if(!f.bambooTaken){dropSel1();say(j1("香爐搬去靈堂了。桌上只剩一圈灰。"));return}         /* [增] */
  var sel=S.selected;
  enterCloseup("join");
  if(sel==="bambooShort")layPole();
  else if(!f.joinSeen){f.joinSeen=true;say(j1(f.ropeTaken?"桌面夠平。在這裡接。":"接得起來。要有繩子。"))}
}
function layPole(){
  var f=S.flags,sel=S.selected;
  if(f.poleOut)return;dropSel1();
  if(sel!=="bambooShort"){say(j1(sel==="rope"?"先把竹竿放上來。":"桌面是空的。竹竿放上來才好接。"));return}    /* [增] */
  take("bambooShort");f.poleOut=true;f.joinSeen=true;noiseBurst(.09,.2,900);renderHotspots();
}
/* 大場景石桌上的縮小版 */
function poleSet(f){
  var o=!!f.joinOver,h=bx(artImg("scene_pole_a"),36,40,60,40)+bx(artImg("scene_pole_b"),o?66:72,o?52:84,60,40);
  return '<div class="poleset">'+h+(f.joinWrap?bx(artImg("scene_rope_wrap"),50,46,9,90):"")+"</div>";
}
function wraps(n){var h="";for(var i=0;i<n;i++)h+=ci1(artImg("scene_rope_wrap"),45+i*5,53.1,6,9,"fill");return h}
function joinView(f){
  if(!f.poleOut)return "";
  var h=ci1(artImg("scene_pole_a"),36,52,52,6),w=f.joinWrap||0;
  if(f.joinOver)h+=ci1(artImg("scene_pole_b"),64,54,52,6);
  else h+=tg1("seat",60,52,58,13,"竹竿的斷口")+pc1("poleB",artImg("scene_pole_b"),62,70,52,6,"另一截竹竿","glow");
  h+=wraps(w);
  if(f.joinTight)return h+ci1(artImg("scene_rope_knot"),50,54.2,15,8.6);
  if(f.joinOver)h+=tg1("joint",50,53,26,14,"兩截相疊的地方");
  if(w)h+=tg1("tail",47.5+(w-1)*5,63.8,18,16,"麻繩的繩尾",artImg("scene_rope_tail"));
  else if(f.ropeOut)h+=pc1("rope",itemIcon("rope"),25,63,24,14,"麻繩","glow");
  return h;
}
function joinMount(box,f){
  if(!f.poleOut||f.joinTight)return;
  /* 空的桌面：選著麻繩點哪裡都能先放下 */
  var pad=document.createElement("button");pad.className="bt slabpad";pad.setAttribute("aria-label","石桌桌面");
  pad.addEventListener("click",function(){if(!S||S.busy)return;audio();clickSnd();if(S.selected==="rope")dropRope()});
  box.insertBefore(pad,box.firstChild);
  function dropRope(){take("rope");f.ropeOut=true;noiseBurst(.1,.14,700);renderCloseupItems()}
  wirePieces(box,function(p,t){
    if(!p&&S.selected==="rope"){dropRope();p="rope"}
    else if(!p&&S.selected){dropSel1();say(j1("這個綁不住。"));return}                                    /* [增] */
    if(p==="poleB"){f.joinOver=true;noiseBurst(.07,.22,1300);tone(420,.2,"triangle",.1);renderCloseupItems();return}
    if(p==="rope"){
      if(!f.joinOver){failSnd();noiseBurst(.2,.14,800);say(j1("繩子滑開了。兩截竹竿還沒碰在一起。","師傅說，扎紙先扎骨。骨不正，紙再好也站不穩。"));return}
      f.joinWrap=1;f.ropeOut=false;paperSnd();renderCloseupItems();return;
    }
    if(t==="tail"){
      if((f.joinWrap||0)<3){failSnd();say(j1("還鬆著。多繞幾圈再拉。"));return}                             /* [增] */
      f.joinTight=true;crackSnd();successSnd();renderHotspots();return;
    }
    if(t==="joint"&&f.joinWrap){
      if(f.joinWrap<3){f.joinWrap++;paperSnd();renderCloseupItems()}
      else say(j1("夠了。拉緊它。"));                                                                      /* [增] */
      return;
    }
    say(j1(!f.joinOver?"兩截還碰不到一起。":f.ropeOut||has("rope")?"疊好了。換繩子。":"疊好了。要有繩子才綁得住。"));   /* [增] */
  });
}
function takePole(){
  var f=S.flags;if(f.bambooJoined)return;dropSel1();
  f.bambooJoined=true;renderHotspots();renderProgress();
  takeIntoInventory("bamboo",1,50,53,function(){
    say(j1("接上了。長度夠，繩結也緊。","挽月以前笑我，說我綁什麼都像綁紙人。……這次綁得不錯。"),function(){goBack();updateObjective()});
  });
}
function childPuzzle(){
  var f=S.flags;
  if(f.childDone){dropSel1();return}
  if(S.selected==="sugar"){
    S.selected=null;f.childDone=true;take("sugar");renderInv();renderProgress();
    var anim=$("useAnim");
    var cp=picPos(43.6,69);   /* 它手裡的紅包袋 */
    anim.innerHTML='<div class="anim-hand-item" style="left:'+cp.x+"%;top:"+cp.y+'%;width:13%">'+SCENE_ITEM_ART.sugar+"</div>";
    S.busy=true;
    setTimeout(function(){
      anim.innerHTML="";S.busy=false;successSnd();
      f.childCoinReady=true;renderHotspots();
      say([["紙人小孩","甜的。給你。"]],
        function(){renderHotspots();updateObjective()});
    },1300);
    return;
  }
  if(S.selected){
    var wrong=S.selected;S.selected=null;renderInv();
    if(wrong==="invitation")
      say([["紙人小孩","紅的。不甜。"],
           ["陸景行","紅的不等於甜的。……你倒是分得很清楚。"]]);
    else
      say([["紙人小孩","不要。不要。"],
           ["陸景行","看都不看。它只認甜的。"]]);
    return;
  }
  if(!f.childSeen){
    f.childSeen=true;
    say([["紙人小孩","……"],
         ["陸景行","守夜的紙人小孩。師傅生前扎的，說它看門。"],
         ["陸景行","手裡捏著一枚銅錢，不肯放。頭頂貼著『給糖不給命』。"],
         ["紙人小孩","甜的。甜的才鬆手。"]]);
    return;
  }
  say([["紙人小孩","不給。不給命。"],
       ["陸景行","它不要錢，它要甜的。規矩倒是守得很死。"]]);
}
function wellPuzzle(){
  var f=S.flags;
  if(f.wellDone){dropSel1();return}
  if(S.selected==="bambooShort"){
    S.selected=null;renderInv();
    say([["陸景行","太短。夠不到水面。"],
         ["陸景行","井底的銅錢看得見，撈不著。這才是最氣人的。"]]);
    return;
  }
  if(S.selected==="bamboo"){
    S.selected=null;renderInv();
    var anim=$("useAnim");
    var wp=picPos(28,84);
    anim.innerHTML='<div class="ripple" style="left:'+wp.x+"%;top:"+wp.y+'%"><i></i><i></i></div><div class="anim-bamboo" style="left:17%;top:30%;width:22%;height:56%">'+itemIcon("bamboo")+"</div>";
    S.busy=true;noiseBurst(.4,.12,500);
    setTimeout(function(){noiseBurst(.3,.16,700);tone(520,.2,"triangle",.08)},1050);
    setTimeout(function(){
      anim.innerHTML="";S.busy=false;successSnd();
      /* the long pole leans back by the well — used items leave the inventory */
      take("bamboo");
      f.wellDone=true;f.wellCoinsReady=true;renderHotspots();renderProgress();
      say([["陸景行","夠到了。慢慢提，別驚動水面。"],
           ["陸景行","一枚。還有一枚。"]],
        function(){renderHotspots();updateObjective()});
    },1750);
    return;
  }
  if(S.selected){S.selected=null;renderInv()}
  if(has("bambooShort")&&!f.bambooJoined){
    say([["陸景行","水面下有兩枚銅錢。手伸不到，竿子又太短。"],
         ["陸景行","身上這兩截竹竿要是接得起來，應該就夠了。"]]);
    return;
  }
  if(has("bamboo")){
    say([["陸景行","井很深。往下看，只有自己的臉。"],
         ["陸景行","水面下有東西反光。圓的。像銅錢。長竹竿夠長。"]]);
    return;
  }
  say([["陸景行","井很深。往下看，只有自己的臉。"],
       ["陸景行","水面下有東西反光。圓的。像銅錢。"]]);
}
function trapPuzzle(){
  var f=S.flags;
  if(f.trapDone){dropSel1();return}
  var coins=S.inv.coin||0;
  if(coins>=3){
    take("coin",3);S.coins=0;renderInv();
    var slots=[[31,49.5],[51,46.5],[70,44]],anim=$("useAnim");
    anim.innerHTML=slots.map(function(pt,i){
      return '<div class="anim-coin" style="left:'+pt[0]+"%;top:"+pt[1]+"%;animation-delay:"+(i*0.28)+'s">'+itemIcon("coin")+"</div>";
    }).join("");
    S.busy=true;
    slots.forEach(function(_,i){
      setTimeout(function(){noiseBurst(.08,.28,2400);tone(1320-i*160,.12,"triangle",.09)},620+i*280);
    });
    setTimeout(function(){
      anim.innerHTML="";S.busy=false;successSnd();noiseBurst(.3,.25,700);
      f.trapDone=true;f.trapOpen=true;renderHotspots();renderProgress();
      say([["陸景行",docRead("bill")?"買路錢三文，先付。……帳單上寫過。":"一文買路。"],
           ["陸景行","二文。鐵板鬆了。"],
           ["陸景行","三文。門開了。"],
           ["陸景行","暗格這麼小，只放一隻鑰匙。師傅藏東西，大小都算得剛好。"]],
        function(){renderHotspots();updateObjective()});
    },1750);
  }else{
    say([["陸景行","地上這塊小鐵板，是活板門。三個銅錢槽，槽邊刻著『一文買路』。"],
         ["陸景行","神龕旁對聯寫著：『一文錢難倒英雄漢，三文錢開得活板門。』"],
         ["陸景行","要三枚銅錢。我手上現在有 "+coins+" 枚。師傅把路都算好了。"]]);
  }
}
function takeChildCoin(){
  var f=S.flags;if(f.childCoinTaken)return;
  f.childCoinTaken=true;renderCloseupItems();
  var p=seen1(CHILD1.cx,CHILD1.cy);
  takeIntoInventory("coin",1,p.x,p.y,function(){
    S.coins++;
    say([["陸景行","銅錢到手了。"],
         ["紙人小孩","……謝謝。"],
         ["陸景行","它說話了。師傅，您扎的紙人，怎麼一個比一個有禮貌。"]]);
    renderHotspots();updateObjective();
  });
}
function takeWellCoins(){
  var f=S.flags;if(f.wellCoinsTaken)return;
  f.wellCoinsTaken=true;renderCloseupItems();
  var p=seen1(29.4,81);
  takeIntoInventory("coin",2,p.x,p.y,function(){
    S.coins+=2;
    say(S.flags.childCoinTaken
      ?[["陸景行","井底兩枚，加上紙人小孩那一枚，正好三枚。"],
        ["陸景行","三文錢開得活板門。對聯不是寫好看的。"]]
      :[["陸景行","井底兩枚。還差紙人小孩手裡那一枚，正好三枚。"],
        ["陸景行","三文錢開得活板門。對聯不是寫好看的。"]]);
    renderHotspots();updateObjective();
  });
}
function takeShrineKey(){
  var f=S.flags;if(f.shrineKeyTaken)return;dropSel1();
  f.shrineKeyTaken=true;renderCloseupItems();
  takeIntoInventory("shrineKey",1,50,59,function(){
    say(j1("神龕鑰匙。鑰匙柄是喜帖的形狀。").concat(f.knotDone?j1("都齊了。開神龕。"):j1("還差那個同心結。結不解，神龕門打不開。")));
    renderHotspots();updateObjective();
  });
}

/* ================= 內房 ================= */
function innerDoorCh1(){
  var f=S.flags;
  if(f.innerUnlocked){go1("bride");return}
  if(!f.innerSeen){
    f.innerSeen=true;
    say([["陸景行","內房門鎖著。銅鎖，鑰匙孔有新刮痕。"],
         ["陸景行","這把鎖是最近才換的。師傅沒跟我提過。"]],
      function(){enterCloseup("innerLock")});
    return;
  }
  enterCloseup("innerLock");
}
function innerLockPuzzle(){
  var f=S.flags;
  /* already unlocked: walk in without pushing the lock close-up onto
     the back history — returning goes straight to the courtyard */
  if(f.innerUnlocked){go1("bride");return}
  if(S.selected!=="copperKey"){
    if(S.selected==="shrineKey"){
      S.selected=null;renderInv();
      say([["陸景行","齒口對不上。這不是內房的鑰匙。"],
           ["陸景行","神龕鑰匙太小。不是這把。"]]);
    }else if(S.selected){
      S.selected=null;renderInv();
      say([["陸景行","這東西開不了銅鎖。鑰匙孔有新刮痕，常有人開。"]]);
    }else if(has("copperKey"))
      say([["陸景行","銅鎖。鑰匙在我身上，齒口對得上。"]]);
    else
      say([["陸景行","內房門鎖著。銅鎖，鑰匙孔有新刮痕。鑰匙不在我身上。"]]);
    return;
  }
  S.selected=null;renderInv();
  playKeyAnimation("copperKey",50,51.5,function(){
    /* the key stays in the lock — used items leave the inventory */
    take("copperKey");
    f.innerUnlocked=true;successSnd();noiseBurst(.3,.18,600);
    renderHotspots();
    say([["陸景行","開了。"]],
      /* no history push: the lock is open, so the back key from the
         inner room returns straight to the courtyard, not to the lock */
      function(){go1("bride")});
  });
}
function boxStep(){
  var f=S.flags;dropSel1();
  if(!f.boxOut){f.boxOut=true;drawerSnd();renderHotspots();say(j1("拉出來了。蓋上刻著一彎月亮。"));return}      /* [增] */
  f.boxOpen=true;noiseBurst(.12,.2,800);showCloseup("underbed");renderHotspots();say(j1("沒有上鎖。裡面是信。"));   /* [增] */
}
function brideFigureTalk(){
  var f=S.flags,tail=[];
  if(docRead("letter")&&!f.brideLeft&&f.brideSeen){f.brideLeft=true;tail=j1("你頭歪著。……左邊。")}
  if(!f.brideSeen){f.brideSeen=true;
    say(j1("紙人新娘站在喜床邊。白衣，紅腮，眼睛是兩個黑點。","左邊袖口收得比右邊緊。這個手法——是挽月扎的。","她左手藏在袖裡。為什麼藏著？"),updateObjective);
  }else if(f.mirrorDone)say(j1("你左手藏著，是怕我看見？","還是怕我認出來？").concat(tail));
  else say(j1("她站姿歪著頭。挽月笑之前，就是這樣歪頭。","別學她。你不是她。").concat(tail));
}
function memKnot(){
  blackSay([["旁白","兩年前，前鋪櫃檯。蘇挽月拉著一條紅繩，陸景行手裡那條已經打成一團。","mem_knot"],
    ["蘇挽月","看我的手。不是看我。","mem_knot"],["陸景行","我在看手。","mem_knot"],["蘇挽月","你在看哪隻手？","mem_knot"],["陸景行","……右手。","mem_knot"],
    ["旁白","她把右手舉到他眼前，晃了晃。","mem_knot"],["蘇挽月","它什麼都沒做，它就是在騙你。","mem_knot"],["陸景行","打個結，為什麼要騙人？","mem_knot"],["蘇挽月","因為你被騙的時候，臉特別好看。","mem_knot"],
    ["旁白","他低頭重打，又是死結。她笑到趴在櫃檯上。","mem_knot"],["蘇挽月","沒關係。解不開的時候，來找我就好。","mem_knot"],
    ["旁白","房裡只有他一個人。","inner"]],
    function(){say(j1("我現在就在找。").concat(S.flags.mirrorDone?j1("線從手來。……她的手。"):[]))});
}

/* ================= 謎題十：銅鏡 ================= */
var MIRROR_COLS=["結從心起","線從手來","先鬆▓","後放▓","紅線引路","門自開"];
var MIRROR_LINE1=[["旁白","「結從心起，線從手來。先鬆▓，後放▓，紅線引路，門自開。」"]];
function mirrorCols(){return '<div class="glass-text">'+MIRROR_COLS.map(function(t){return "<span>"+t.replace("▓",'<em>▓</em>')+"</span>"}).join("")+"</div>"}
function mirrorView(){
  var f=S.flags;dropSel1();
  enterCloseup("mirrorBig");
  if(f.mirrorIntro)return;f.mirrorIntro=true;
  say(j1("梳妝台是挽月的。木梳還在，齒上纏著一根頭髮。","她走那天，連梳子都沒帶走。她沒打算走遠。","銅鏡蒙著灰。灰不像落上去的，像從鏡子裡面透出來的。","邊上擦乾淨了一小道，直直的，像拿紙角刮過。"));   /* 末句 [增]：事前線索 */
}
function mirrorHtml(f){
  if(!f.mirrorWiped)return ci1('<canvas class="glass-fog" role="button" tabindex="0" aria-label="銅鏡鏡面"></canvas>',56,37.3,47,44)+ci1(artImg("item_hand_mirror"),24,82,25,17);
  var h=ci1('<div class="bride-crop"></div>',69,41,22,27,"glass-bride");
  if(!f.mirrorDone)return h+ci1('<div class="flip">'+mirrorCols()+"</div>",53,37,38,30)+
    (function(){var p=fr1(56,37.3,47,44),q=fr1(24,82,25,17);return target("glass",p[0],p[1],p[2],p[3],"銅鏡鏡面")+piece("hand",artImg("item_hand_mirror"),q[0],q[1],q[2],q[3],"小手鏡","glow")})();
  return h+ci1('<div class="hand-glass">'+mirrorCols()+"</div>",54,40,56,34);
}
/* 用喜帖一塊一塊擦。擦過的點記在 fogPts，離開再回來仍是乾淨的 */
var FOG_R=.13,FOG_CELLS=(function(){var a=[];for(var y=0;y<9;y++)for(var x=0;x<8;x++){var u=(x+.5)/8,v=(y+.5)/9;if(Math.hypot((u-.5)/.5,(v-.5)/.5)<.94)a.push([u,v])}return a})();
function fogLeft(pts){return FOG_CELLS.filter(function(c){return !pts.some(function(p){return Math.hypot(p[0]-c[0],p[1]-c[1])<FOG_R})})}
function fogMount(cv,f){
  var W=cv.width=Math.round(cv.clientWidth*1.5),H=cv.height=Math.round(cv.clientHeight*1.5),x=cv.getContext("2d"),down=false,pts=f.fogPts=f.fogPts||[];
  var g=x.createRadialGradient(W*.45,H*.38,0,W*.5,H*.5,H*.62);
  g.addColorStop(0,"rgba(150,138,112,.8)");g.addColorStop(.55,"rgba(112,100,78,.86)");g.addColorStop(1,"rgba(58,49,36,.94)");
  x.fillStyle=g;x.beginPath();x.ellipse(W/2,H/2,W/2,H/2,0,0,7);x.fill();
  /* 灰積得不均勻：深淺雲塊、細粒、往下掛的灰痕。種子固定，離開再回來是同一面鏡子 */
  var sd=41;function rn(){sd=sd*16807%2147483647;return sd/2147483647}
  x.globalCompositeOperation="source-atop";
  for(var i=0;i<70;i++){
    var bx1=rn()*W,by1=rn()*H,br=W*(.07+rn()*.2),lt=rn()<.5,bg=x.createRadialGradient(bx1,by1,0,bx1,by1,br);
    bg.addColorStop(0,lt?"rgba(190,176,144,.2)":"rgba(44,35,22,.24)");bg.addColorStop(1,lt?"rgba(190,176,144,0)":"rgba(44,35,22,0)");
    x.fillStyle=bg;x.fillRect(bx1-br,by1-br,br*2,br*2);
  }
  for(i=0;i<2600;i++){x.fillStyle=rn()<.55?"rgba(214,200,166,"+rn()*.3+")":"rgba(30,22,12,"+rn()*.34+")";x.fillRect(rn()*W,rn()*H,1+rn()*1.8,1+rn()*1.8)}
  for(i=0;i<26;i++){var sx=rn()*W,sy=rn()*H*.7;x.strokeStyle="rgba(38,29,17,"+(.06+rn()*.14)+")";x.lineWidth=1+rn()*3;x.beginPath();x.moveTo(sx,sy);x.quadraticCurveTo(sx+(rn()-.5)*9,sy+H*.08,sx+(rn()-.5)*7,sy+H*(.1+rn()*.18));x.stroke()}
  x.globalCompositeOperation="destination-out";x.lineCap="round";
  /* 紙角刮過的一道：一束長短不齊的細痕 */
  x.save();x.translate(W*.74,H*.72);x.rotate(-.56);
  for(i=0;i<34;i++){x.strokeStyle="rgba(0,0,0,"+(.22+rn()*.5)+")";x.lineWidth=1+rn()*2.4;var yy=(rn()-.5)*H*.034;x.beginPath();x.moveTo(-W*(.1+rn()*.035),yy);x.lineTo(W*(.085+rn()*.05),yy+(rn()-.5)*3);x.stroke()}
  x.restore();
  /* 擦一下：中間乾淨，邊緣是喜帖紙角帶出來的毛刷痕 */
  function rub(u,v){
    var r=FOG_R*Math.max(W,H)*1.02,q=x.createRadialGradient(u*W,v*H,r*.4,u*W,v*H,r*.86);
    q.addColorStop(0,"rgba(0,0,0,1)");q.addColorStop(1,"rgba(0,0,0,0)");x.fillStyle=q;x.beginPath();x.arc(u*W,v*H,r,0,7);x.fill();
    sd=1+Math.round(u*100)*131+Math.round(v*100)*7919;rn();
    for(var n=0;n<16;n++){
      var a=rn()*6.283,d=r*(.5+rn()*.38),cx=u*W+Math.cos(a)*d,cy=v*H+Math.sin(a)*d,l=r*(.16+rn()*.3);
      x.strokeStyle="rgba(0,0,0,"+(.2+rn()*.55)+")";x.lineWidth=1.5+rn()*r*.07;x.beginPath();x.moveTo(cx-l*.83,cy+l*.55);x.lineTo(cx+l*.83,cy-l*.55);x.stroke();
    }
  }
  pts.forEach(function(p){rub(p[0],p[1])});
  function add(u,v){
    if(pts.length&&Math.hypot(pts[pts.length-1][0]-u,pts[pts.length-1][1]-v)<.035)return;
    u=Math.round(u*100)/100;v=Math.round(v*100)/100;pts.push([u,v]);rub(u,v);
    if(pts.length%4===1)noiseBurst(.12,.06,2200);
    if(fogLeft(pts).length<FOG_CELLS.length*.24){down=false;mirrorClean(cv)}
  }
  function able(){
    if(!S||S.busy||f.mirrorWiped)return false;audio();
    if(S.selected==="invitation")return true;
    var other=S.selected;dropSel1();failSnd();
    say(j1.apply(null,other?["這個刮不動。要薄的，有角的。"]:["擦不掉。灰在鏡面底下。","挽月以前說，銅鏡照人不照鬼。照見的要是多了，就別回頭。"]));   /* 前者 [增] */
    return false;
  }
  function at(e){var r=cv.getBoundingClientRect();return [(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height]}
  cv.addEventListener("pointerdown",function(e){if(!able())return;down=true;try{cv.setPointerCapture(e.pointerId)}catch(z){}var p=at(e);add(p[0],p[1]);e.preventDefault()});
  cv.addEventListener("pointermove",function(e){if(!down||!S||S.busy)return;var p=at(e);if(p[0]>-.05&&p[0]<1.05&&p[1]>-.05&&p[1]<1.05)add(p[0],p[1])});
  ["pointerup","pointercancel"].forEach(function(n){cv.addEventListener(n,function(){down=false})});
  /* 鍵盤：每按一次擦掉一塊 */
  function key(){if(!able())return;fogLeft(pts).slice(0,9).forEach(function(c){if(!f.mirrorWiped&&!S.busy)add(c[0],c[1])})}
  cv.addEventListener("click",function(e){if(e.detail===0)key()});
  cv.addEventListener("keydown",function(e){if(e.key==="Enter"||e.key===" "){e.preventDefault();e.stopPropagation();key()}});
}
function mirrorClean(cv){
  var f=S.flags;if(f.mirrorWiped||S.busy)return;
  dropSel1();S.busy=true;noiseBurst(.5,.12,1800);cv.classList.add("gone");
  setTimeout(function(){
    S.busy=false;f.mirrorWiped=true;f.fogPts=null;renderHotspots();
    say([["旁白","灰霧退開。鏡子裡，他身後多出一道白衣身影，慢慢抬起左手。"]].concat(j1("左手少一根手指。位置和挽月那道疤，一模一樣。"),[["旁白","鏡面浮出一行一行的小字。"]],j1("反的。她對著鏡子寫的。")));
  },1300);
}
function mirrorMount(box,f){
  if(!f.mirrorWiped){fogMount(box.querySelector(".glass-fog"),f);return}
  if(!f.mirrorWiped||f.mirrorDone)return;
  wirePieces(box,function(p){
    if(p!=="hand"){dropSel1();say(j1("反的。得拿什麼再照一次。"));return}                              /* [增] */
    f.mirrorDone=true;successSnd();renderHotspots();renderProgress();
    say(MIRROR_LINE1.concat(j1("兩個字給水泡糊了。偏偏是這兩個。",docRead("letter")?"線從手來。……她的手。":"是挽月的字。她做事一定留兩手，另一手在哪裡？")));
  });
}

/* ================= 謎題十一：同心結 ================= */
function shrineTalkCh1(){
  var f=S.flags;
  if(f.knotDone||f.shrineDone){enterCloseup("shrine");return}
  dropSel1();
  if(!f.shrineSeen){f.shrineSeen=true;
    say(j1("鎖孔一半是鑰匙，一半是喜帖。旁邊繫著同心結。","這個結，三個月前還沒有。"),function(){if(f.mirrorDone)openKnot()});return}
  if(!f.mirrorDone){say(j1("挽月繫的結。硬拉只會越拉越死。"));return}
  openKnot();
}
/* 結身三個樣子：綁緊、左邊鬆開、兩邊都鬆 */
function knotSvg(n){
  function th(d){return '<path d="'+d+'" stroke="#4a0a0c" stroke-width="11"/><path d="'+d+'" stroke="#b8292c" stroke-width="7"/><path d="'+d+'" stroke="#e0685c" stroke-width="1.6" opacity=".6"/>'}
  return '<svg class="knot-svg" viewBox="0 0 400 130" fill="none" stroke-linecap="round" aria-hidden="true">'+
    th(n>0?"M20 20C90 24 128 40 176 62C150 86 118 100 96 124":"M20 20C80 24 110 60 150 40C190 14 206 64 176 66C132 68 130 18 184 48")+
    th(n>1?"M380 20C310 24 272 40 224 62C250 86 282 100 304 124":"M380 20C320 24 290 60 250 40C210 14 194 64 224 66C268 68 270 18 216 48")+
    (n>1?th("M176 62Q200 74 224 62"):'<g transform="translate(200 54)">'+th("M-22 -14Q0 18 22 -14M-22 14Q0 -18 22 14")+"</g>")+
    th("M200 "+(n>1?68:66)+"Q"+(n>1?"200 96 200 126":"206 92 198 126"))+"</svg>";
}
function openKnot(){
  var seq=[];
  function q(t){return "陸景行：「"+t+"」"}
  function draw(status){
    openModal(modalHead("同心結",status||"結上繫著一根紅線，一頭連向神龕，一頭垂向地面，沿石板縫延伸回內房方向。",art("bg_courtyard_funeral"))+
      knotSvg(seq.length)+
      '<button class="choice-btn'+(seq.indexOf("left")>=0?" picked":"")+'" id="knotLeft">鬆開左邊線頭</button>'+
      '<button class="choice-btn'+(seq.indexOf("right")>=0?" picked":"")+'" id="knotRight">放開右邊線頭</button>'+
      '<button class="choice-btn" id="knotPull">順著紅線輕拉</button>'+
      '<button class="choice-btn paper-strip" id="knotHard">用力硬拉紅線</button>'+closeBtnHtml());
    wireClose();
    function fail(t){seq=[];failSnd();noiseBurst(.18,.14,900);draw("結身收緊，紅線輕輕顫動。<br>"+q(t))}
    $("knotLeft").addEventListener("click",function(){clickSnd();if(seq.length)return;seq.push("left");tone(520,.25,"triangle",.1);draw(q("先鬆左。"))});
    $("knotRight").addEventListener("click",function(){
      clickSnd();if(seq.length===2)return;
      if(!seq.length){fail("收緊了。……我又只顧看她右手。");return}
      seq.push("right");tone(640,.25,"triangle",.1);draw(q("後放右。"));
    });
    $("knotPull").addEventListener("click",function(){
      clickSnd();
      if(seq.length<2){fail("還沒到拉的時候。");return}                                              /* 沿用 */
      closeModal();
      var f=S.flags;f.knotDone=true;renderProgress();successSnd();noiseBurst(.4,.08,2400);
      say([["旁白","結散開，鎖孔露了出來。"]].concat(j1("教了八年。……會了。"),f.shrineKeyTaken?j1("都齊了。開神龕。"):[]),updateObjective);
    });
    $("knotHard").addEventListener("click",function(){clickSnd();fail("不能拉斷。這是她親手繫的。")});
  }
  draw();
}

/* ================= 謎題十二：神龕與結尾 ================= */
function shrinePuzzle(){
  var f=S.flags;
  if(f.shrineDone){openShrine();return}   /* 開門動畫播到一半就離開：再點一次重播 */
  var sel=S.selected;
  if(sel==="shrineKey"&&!f.shrineKeyIn){
    S.selected=null;renderInv();
    playKeyAnimation("shrineKey",55.4,66.6,function(){
      take("shrineKey");f.shrineKeyIn=true;renderHotspots();
      if(f.invitationIn){openShrine();return}
      say([["陸景行","鑰匙轉不動。鎖孔還空著一半。"],
           ["陸景行","形狀是喜帖的。喜帖也要放進去。"]]);
    });
    return;
  }
  if(sel==="invitation"&&!f.invitationIn){
    S.selected=null;renderInv();
    var anim=$("useAnim");
    anim.innerHTML='<div class="anim-hand-item" style="left:44%;top:66%;width:20%">'+SCENE_ITEM_ART.invitation+"</div>";
    S.busy=true;noiseBurst(.25,.1,1200);
    setTimeout(function(){
      anim.innerHTML="";S.busy=false;
      take("invitation");f.invitationIn=true;renderHotspots();
      if(f.shrineKeyIn){openShrine();return}
      say([["陸景行","喜帖貼上去了，門還是不開。"],
           ["陸景行","要鑰匙。活板門裡那把小鑰匙。"]]);
    },1300);
    return;
  }
  if(sel){
    S.selected=null;renderInv();
    say([["陸景行","這東西放不進鎖孔。鎖孔是喜帖形狀，旁邊還有鑰匙孔。"]]);
    return;
  }
  if(f.shrineKeyIn&&!f.invitationIn)
    say([["陸景行","鑰匙在鎖孔裡了。還差喜帖。"]]);
  else if(f.invitationIn&&!f.shrineKeyIn)
    say([["陸景行","喜帖貼在鎖孔上了。還差鑰匙。"]]);
  else
    say([["陸景行","同心結解開了。現在只差鑰匙和喜帖。"],
         ["陸景行","師傅說，喜帖進門，先看新郎是誰。我看了。新郎是我。"]]);
}
function playShrineOpening(cb){
  var anim=$("useAnim");
  anim.innerHTML='<div class="shrine-anim">'+
    '<div class="shrine-interior"></div>'+
    '<div class="shrine-half left"></div>'+
    '<div class="shrine-half right"></div>'+
    '<div class="shrine-flare"></div>'+
    '<div class="shrine-lock-drop lock1">'+lockHtml1(S.flags)+"</div>"+
  "</div>";
  S.busy=true;
  shrineOpenSnd();
  setTimeout(function(){
    anim.innerHTML="";S.busy=false;
    if(cb)cb();
  },3050);
}
function openShrine(){
  var f=S.flags;
  f.shrineDone=true;renderProgress();
  playShrineOpening(function(){
    f.shrineOpen=true;showCloseup("shrine");renderHotspots();
    say([["旁白","裡面是一張照片。照片裡的紙人穿著陸景行的長衫，臉是陸景行的臉。"]].concat(j1("閣樓上那個。師傅替它照了相。","……背後透著墨跡。")));   /* 末句 [增]：讓玩家自己翻 */
  });
}
function turnPhoto(){
  dropSel1();paperSnd();
    say(j1("背後有字。師傅的字。"),function(){
      blackSay([["旁白","「顧長生頭七，紙人替身已備好。」","photo_back"],["陸景行","我知道。徒弟抵債。他想拿它換我。","photo_back"],["陸景行","……下面還有一行。不是師傅的字。","photo_back"],
        ["旁白","墨跡很細，落款畫了一枚小月亮。","photo_back"],["旁白","「它騙不過，我試過了。所以換我。」","photo_back"],["旁白","「別找我。先活下去。　☾」","photo_back"]],function(){
        say([["旁白","天井的風停了。靈堂門縫裡，三縷香煙貼著地，往內房去了。"],["旁白","原來要拜堂的，是陸景行。"],["旁白","三個月前，有人來店裡，把他的名字換掉了。"]].concat(j1("她替我擋了。","三個月。我貼了三個月的尋人啟事，貼在她出事的門口。","那她現在在哪裡——")),function(){
          jumpscareThen(function(){blackSay([["旁白","第一章完。","town1"],["旁白","第二章〈還命〉，蘇挽月的故事。","town1"]],endChapter)},true);
        });
      });
    });
}

/* ---------------- 登記第一章 ---------------- */
CHAPTERS[1]={
  label:"第一章〈喜帖〉",title:"〈喜帖〉",endSub:"第 一 章 完",
  endText:"原來要拜堂的，是陸景行。<br>三個月前，有人把他的名字換掉了。",
  progress:["古鐘定時","三包紅粉","三炷香","師傅的櫃子","閣樓紙人","紙人小孩","接竹竿","撈井錢","活板門","銅鏡","同心結","神龕"].map(function(t,i){return "謎題 "+(i+1)+"・"+t}),
  done:function(f){return ["clockDone","sugarDone","incenseDone","cabOpen","ropeTaken","childDone","bambooJoined","wellDone","trapDone","mirrorDone","knotDone","shrineDone"].map(function(k){return !!f[k]})},
  current:currentCh1,goal:goalCh1,hintGoal:hintGoal1,resume:function(f){if(S.scene==="attic"&&f.facePut&&!f.headTurned)turnHead(f)},
  bg:bgCh1,tint:tintCh1,entered:enteredCh1,
  viewAlias:function(v,f){
    if(v==="shrine"&&f.shrineOpen)return "shrineOpen";
    if(v==="lantern"&&!f.lanternOpen)return "lanternShut";
    if(v==="underbed"&&!f.boxOpen)return "underbedShut";
    if(v==="double")return f.facePut?(f.headTurned?"doubleTurnArt":"doubleFaceArt"):f.clothOff?"doubleBlankArt":"doubleCoverArt";
    return v;
  },
  views:{
    hallIncense:{art:"cu_hall_incense",html:incenseView},
    cabLock:{art:"cu_cabinet_lock",html:cabLockView,mount:cabLockMount},
    cabInside:{art:"cu_cabinet_inside",html:cabInsideView},
    double:{art:"cu_double_cover",html:doubleView},
    doubleCoverArt:{art:"cu_double_cover"},doubleBlankArt:{art:"cu_double_blank"},doubleFaceArt:{art:"cu_double_face"},doubleTurnArt:{art:"cu_double_turn"},
    drawer:{art:"cu_drawer",html:drawerView},drawer2:{art:"cu_drawer2",html:function(){return ""}},
    lantern:{art:"cu_lantern_open",html:lanternView},lanternShut:{art:"bg_street",size:"330%",pos:"82% 23%"},
    stand:{art:"cu_candle_stand",html:standView,mount:standMount},
    join:{art:"cu_join_table",html:joinView,mount:joinMount},
    underbedShut:{art:"cu_underbed_shut"},
    underbed:{art:"cu_underbed",html:function(f){return ci1('<div class="bed-dark'+(f.boxOut?" out":"")+'"></div>',50,64,110,46)}},
    window:{art:"cu_window_hole",html:function(){return ""}},
    mirrorBig:{art:"cu_mirror",html:mirrorHtml,mount:mirrorMount}
  },
  rise:riseCh1,sceneItems:sceneItemsCh1,closeupItems:closeupItemsCh1,hotspots:hotspotsCh1,detail:detailCh1,
  start:startCh1
};
function startCh1(skipIntro){
  var f=S.flags;f.r3=true;
  if(skipIntro){f.invitationDropped=f.invitationTaken=f.doorTalk=true;S.inv.invitation=1;renderInv();go1("front");return}
  go1("front");
  blackSay([["旁白","民國二十三年，九月廿二。","town1"],
    ["旁白","明日中秋。河對岸的人家，已經掛起了燈籠。","town1"],
    ["旁白","生記紙舖門前，掛的卻是白的。","town1"],
    ["旁白","今夜，是師傅顧長生的頭七。","town1"],
    ["陸景行","師傅，店我守著。帳也對完了。","town1"],
    ["陸景行","挽月那杯……我還是擺著。她回來要是看見我收了，又要笑我。","town1"],
    ["旁白","三個月前，黃昏。蘇挽月站在櫃檯外，拿著半個同心結。","dusk"],
    ["蘇挽月","同心結一人一半。我的先給你，你的那半，拜堂那天再繫。","dusk"],
    ["陸景行","還沒定日子。","dusk"],
    ["蘇挽月","日子可以等。景行，你先答應我——不管聽見什麼，先活下去。","dusk"],
    ["陸景行","妳今天說話，怎麼一句比一句怪？","dusk"],
    ["蘇挽月","怪嗎？那我說句不怪的。紅糖在顏料桌上，別跟硃砂放一起，聽見沒？","dusk"],
    ["旁白","那天晚上，有人看見她走進這間店。","enter"],
    ["旁白","沒有人看見她出來。","enter"],
    ["陸景行","前鋪、天井，我翻了三遍。師傅說，她沒來過。","enter"],
    ["陸景行","……師傅從不說謊。所以我沒有再問。","enter"],
    ["旁白","師傅臨終前，留下三句話。","town1"],
    ["顧長生","頭七守店。門敲三下，不許應。","town1"],
    ["顧長生","紙人沒點眼睛，不許叫名字。","town1"],
    ["顧長生","喜帖進門，不燒，不撕。先看新郎。","town1"]],function(){
    knockSequence(function(){
      f.invitationDropped=true;renderHotspots();updateObjective();
      say([["旁白","門縫底下的風，忽然停了。一封濕透的紅喜帖，從門縫慢慢塞進來。"]].concat(j1("……","不許應。我沒應。")));
    });
  });
}
