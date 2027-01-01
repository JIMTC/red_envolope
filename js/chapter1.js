"use strict";
/* ================= 第一章〈喜帖〉（2026-12-25 改版） =================
   台詞以 docs/第一章_心聲版逐句劇本.md 為準；標 [增] 的句子是接操作時補的，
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
HINTS.incense=["櫃檯後面的扎紙手記，寫了守靈點香的次序。","遮頭的是傘，踏腳的是鋤頭，牽手的是紅線。","用燭火先點右邊，再點左邊，最後點中間。底座彈開後拿銅鑰匙。"];
HINTS.cabinet=["師傅的日記說，鎖用的是「那一夜」的日子。牆上的剪報寫了那一夜。","報頭看年和月，內文看哪一夜。別用報紙出刊的日子。","撥到三年、九月、十六日，再拉櫃門。"];
HINTS.cabOpen=["師傅的櫃子已經開了。裡面的東西看完了嗎？","上層壓著一張單子，下層有一個布包。","先把帳單讀到最後，再拿下層的布包。"];
HINTS.letter=["內房不只有鏡子。床邊看過了嗎？","喜床底下露出一角木盒。","點喜床，把床底的木盒拉出來、打開，再把信讀到最後。"];
HINTS.shrineKey=["喜帖放好了，還差一樣。","差的是鑰匙。它在你的物品欄裡。","選神龕鑰匙，點神龕的鎖。"];
HINTS.shrineCard=["鑰匙放好了，還差一樣。","鎖孔另一半是喜帖的形狀。","選紅色喜帖，點神龕的鎖。"];
HINTS.shrine=["結解開了，鑰匙也有了。","神龕鎖孔一半是鑰匙，一半是喜帖。兩樣都在你的物品欄裡。","點神龕靠近看鎖，選神龕鑰匙點鎖，再選紅色喜帖點鎖。次序不拘。"];
HINTS.photo=["神龕已經開了。","裡面是一張照片。照片有正面，也有背面。","點照片，把它翻過來。"];
HINTS.invitation=["敲門之後，門縫塞進來一張紅紙。","紅紙在店門前的地上，從櫃檯後面看得到。","在前鋪的話，先點左邊的櫃檯；再點門前地上的喜帖。"];
HINTS.double=["櫃檯後面的扎紙手記，有一段講替身要哪三樣。","袖口是衣，頸後是髮。缺的是臉。師傅的櫃子裡有一張。","掀開白布，移動燭火，照到左右任一邊袖口、頸後和空白的臉，各點一下；再選紙臉，點它的臉，最後解開腰上的麻繩。"];
HINTS.bambooJoin=["一截竹竿太短，要有繩子才接得起來。","竹竿在天井的竹籃，麻繩在閣樓紙人的腰上。拿到石桌上接。","點石桌，選竹竿放上去，把兩截疊一小段；再把麻繩放到相疊的地方，點三圈，拉緊繩尾，最後拿起長竿。"];
HINTS.inner=["靈堂香爐底座裡的銅鑰匙，還沒用過。","銅鑰匙開的是內房的門。","選銅鑰匙，點天井中間那扇格子門靠近看鎖，再點近照裡的銅鎖。"];
HINTS.mirror=["鏡面上的灰手擦不掉。邊上那道痕跡，像是紙角刮出來的。","用喜帖擦開銅鏡。鏡上的字是反的，桌上還有一面小手鏡。","選喜帖，在鏡面上來回擦，擦乾淨後拿起手鏡，對著鏡上的字一行一行照過去。糊掉的兩個字，看床底木盒裡的信。"];
HINTS.knot=["鏡子上糊掉兩個字，挽月的信裡寫了她怎麼打結。","她左手先動，右手留到最後。","把左邊線頭往外拉，再拉右邊線頭，最後把中間的紅線往下輕拉。"];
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
  if(s==="street")once("streetIn",tale1("street"));
  if(s==="hall")once("hallIn",tale1("hall"));
  if(s==="master")once("masterIn",tale1("master"));
  if(s==="courtyard")once("courtyardSeen",tale1("yard"));
  if(s==="bride")once("brideIn",tale1("bride"));
  if(s==="attic"&&!f.atticLit){
    if(has("candleLit")){f.atticLit=true;setSceneBg();renderHotspots();say(tale1("atticLit"))}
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
    if(S&&S.flags===f&&S.scene==="attic"&&!S.view)duck(2.6);   /* 轉頭前先靜下來 */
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
/* 額頭上的字條，字跟著圖一起縮放 */
var KID_NOTE='<svg viewBox="0 0 50 90" preserveAspectRatio="none" aria-hidden="true" style="display:block;width:100%;height:100%;transform:rotate(3deg)"><path d="M1 1H49V89H1Z" fill="#a8935f" stroke="#4f3f20" stroke-width="2"/><g font-family="Noto Serif TC,serif" font-weight="900" font-size="16" fill="#5a120c" text-anchor="middle">'+"給糖不給命".split("").map(function(c,i){return '<text x="25" y="'+(18+i*16.5)+'">'+c+"</text>"}).join("")+"</g></svg>";
function sceneItemsCh1(f){
  var h="",s=S.scene;
  if(has("candleLit"))h+=sceneItem('<div class="warm-glow"></div>',50,96,150,58,"glowbox");   /* 燭在身上，光跟著走 */
  if(s==="shop"){
    h+=it1('<b class="wy-note">紅糖別跟硃砂放一起</b>',30,75,6,7);
    PACK1.forEach(function(p,i){if(i<2||!f.sugarTaken)h+=it1(powderPack(p[2]),p[0],p[1],9.5,3.8)});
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
    h+=it1(artImg(f.childDone?"scene_child":"scene_child_hold"),CHILD1.x,CHILD1.y,CHILD1.w,CHILD1.h,"kid1")+it1(KID_NOTE,CHILD1.x+.1,CHILD1.y-7.85,2.2,2.2);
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
    say(seenT1("backDoor"));
  },27,40);
  hs1(31.5,33,"月份牌",function(){dropSel1();openDoc("calendar",function(first){if(first)say(tale1("cal"))})},12,8);    /* [增] */
  hotspot(86,34,"紙人架",tell1("rack"),27,36);
  hotspot(13,50,"櫃檯",function(){dropSel1();go1("front")},27,20);
  if(!f.sugarTaken)hotspot(20.5,82.5,"顏料桌",function(){dropSel1();powderPuzzle()},30,17);
  if(!f.clockDone)hotspot(31,23,"古鐘",clockPuzzle,20,12);
}
function hsFront(f){
  hs1(54.5,40,"店門",function(){
    dropSel1();
    if(f.invitationDropped&&!f.invitationTaken){say(j1("地上那張紅紙，先看清楚。"));return}        /* [增] */
    if(f.doorTalk){go1("street");return}
    f.doorTalk=true;say(tale1("door"),function(){go1("street")});
  },29,36);
  hs1(f.clockDone?80:74,f.clockDone?35:13,"閣樓梯",function(){
    dropSel1();
    if(f.clockDone){go1("attic");return}
    say(seenT1("ladder"));
  },f.clockDone?20:28,f.clockDone?50:22);
  hs1(14,73.5,"帳本",tell1("ledger"),28,12);
  hs1(51,75,"扎紙手記",read1("manual",function(){say(tale1("manual"))},function(){
    if(docRead("manual")&&docRead("bill")&&!f.manualAgain){f.manualAgain=true;say(tale1("manual2"))}
  }),42,11);
  hs1(76.5,72.5,"茶杯",tell1("cup"),12,8);
  hs1(36.5,87.4,"抽屜",function(){dropSel1();drawerSnd();enterCloseup("drawer")},37,8.8);
  hs1(76.5,87.4,"另一個抽屜",function(){dropSel1();drawerSnd();enterCloseup("drawer2")},37,8.8);
  if(!f.candleGot)hs1(30,64,"舊燭台",function(){f.matchLit=false;enterCloseup("stand")},14,14);
  hs1(12,86,"油燈",tell1("lamp"),18,12);                       /* [增] */
  if(f.invitationDropped&&!f.invitationTaken)hs1(50,58.6,"地上的喜帖",pickInvitation,28,9);
}
/* 還沒讀剪報就先看到帳單：只說帳單上寫的事 */
function billTalk(){
  var a=tale1("bill");if(docRead("news"))return a;
  return a.slice(0,3).concat(tale1("billOnly"),a.slice(7));
}
function hsStreet(f){
  /* 門分兩塊：左扇整扇，右扇只取濕印以下。避開燈籠，燈籠拿空後點那裡不會變成開門 */
  function inShop(){dropSel1();go1("front")}
  hs1(55.7,45,"店門",inShop,12.4,34);hs1(70.2,57,"店門",inShop,16.6,10);
  hs1(38.5,40,"尋人啟事",read1("notice",function(){say(tale1("notice").concat(tale1("notice2",{"收傘的聲音就在耳邊":umbrellaSnd})))}),17,16);
  hs1(69.7,48.8,"門板上的濕印",tell1("marks"),12.8,5.2);
  hs1(91,46,"對街的店",tell1("tofu"),18,40);
  if(!f.candleTaken)hs1(72,29,"白燈籠",function(){dropSel1();enterCloseup("lantern")},20,17);
}
function hsHall(f){
  hs1(9,50,"師傅的房門",function(){dropSel1();go1("master")},18,42);
  hs1(90,50,"天井的門",function(){dropSel1();go1("courtyard")},17,42);
  hs1(28.5,28,"輓聯",coupletTalk,10,30);hs1(72.5,28,"輓聯",coupletTalk,10,30);
  hs1(50,22.5,"牌位",talk1(function(f){
    var news=docRead("news"),again=news&&f.told&&f.told.tablet2;
    return (again?[]:seenT1("tablet")).concat(news?seenT1("tablet2"):[]);
  }),18,20);
  hs1(50,45,"棺木",tell1("coffin"),46,6);
  hs1(50,57,"三個紙人",tell1("guards"),50,18);
  if(!f.copperKeyTaken)hs1(50,70,"香爐",function(){enterCloseup("hallIncense");
    if(!f.incenseIntro){f.incenseIntro=true;say(seenT1("censer"))}},18,12);
  hs1(40.5,73.6,"月餅",talk1(function(){return seenT1(docRead("letter")?"cake2":"cake")}),13,7);   /* [增] */
  hs1(70,72.5,"供品",tell1("offer"),21,9);
}
var coupletTalk=tell1("couplet");
function hsMaster(f){
  hs1(42,69,"師傅的床",function(){
    dropSel1();
    if(docRead("diary")&&!f.memLantern){f.memLantern=true;memLantern();return}
    say(f.memLantern?j1("被子疊得像刀切的。"):seenT1("bed"));
  },56,18);
  hs1(19,57,"枕頭底下的紙",read1("diary",function(){say(tale1("diary").concat(tale1(docRead("bill")?"diaryBill":"diaryNew"),tale1("diary2",{"……師傅？":cupSnd})))}),28,16);
  hs1(49.5,48.5,"茶杯",talk1(function(){return seenT1(docRead("diary")?"tea2":"tea")}),10,8);
  hs1(65,49.5,"藥包",tell1("drug"),18,7);
  hs1(33,25.5,"牆上的剪報",read1("news",function(){say(tale1("news"))}),20,18);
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
  hs1(21,40,"小窗",lit(tell1("window")),28,20);
  hs1(27,63,"紙料堆",lit(tell1("faces")),36,16);
  if(!f.ropeTaken)hs1(64,53,f.clothOff?"和我一樣高的紙人":"罩著白布的人形",lit(function(){
    if(f.ropeTaken){dropSel1();return}
    enterCloseup("double");
  }),32,46);
}
function hsYard(f){
  hs1(21,42,"晾紙架",tell1("yardRack"),42,27);
  hs1(42.5,43,"內房門",innerDoorCh1,17,33);
  hs1(77.5,48,"神龕",shrineTalkCh1,35,37);
  if(!f.bambooJoined)hs1(65.2,73.5,"石桌",stoneTable,24.4,15);
  if(!f.wellDone)hs1(22,83.4,"水井",wellPuzzle,41,14);
  if(!f.shrineKeyTaken)hs1(55,85,"活板門",function(){enterCloseup("trap")},20,10);
  if(!f.bambooTaken)hs1(86,72.5,"竹籃",basketPuzzle,15,29);
  if(!f.childDone)hs1(CHILD1.x-.5,CHILD1.y,"紙人小孩",childPuzzle,14,18);
  if(f.childCoinReady&&!f.childCoinTaken)hs1(CHILD1.cx,CHILD1.cy,"紙人小孩手邊的銅錢",takeChildCoin,13,8);
  if(f.wellCoinsReady&&!f.wellCoinsTaken)hs1(29.4,81,"井邊的銅錢",takeWellCoins,15,9);
}
function hsBride(f){
  hotspot(78,62,"喜床",function(){
    dropSel1();
    if(f.bedSeen){enterCloseup("underbed");return}
    f.bedSeen=true;say(tale1("wedBed"),function(){enterCloseup("underbed")});
  },44,38);
  if(!(f.mirrorDone&&f.knotDone))hotspot(60,36,"梳妝台與銅鏡",mirrorView,28,16);
  hotspot(20,40,"紙人新娘",function(){dropSel1();brideFigureTalk()},31,54);
  hotspot(4,30,"窗戶",function(){dropSel1();enterCloseup("window")},10,30);
}

/* ---------------- 近照裡能點的地方 ---------------- */
function detailCh1(v,f){
  if(v==="innerLock")detailHotspot(50,51,"內房門的銅鎖",innerLockPuzzle,52,40);
  if(v==="shrine"){if(f.shrineOpen)detailHotspot(50,50,"神龕裡的照片",turnPhoto,50,50);else detailHotspot(50,62,"神龕的鎖",shrinePuzzle,54,34)}
  if(v==="trap"){
    if(!f.trapDone)detailHotspot(50,47,"活板門的錢槽",trapPuzzle,84,36);
    if(f.trapOpen&&!f.shrineKeyTaken)detailHotspot(50,59,"活板門裡的神龕鑰匙",takeShrineKey,40,24);
  }
  if(v==="hallIncense"){
    if(!f.incenseDone)hs1(50,64,"香爐",incenseTalk,56,26);
    if(!f.incenseDone&&!has("candleLit"))STICKS1.forEach(function(s){hs1(s.x,33,s.label,function(){tapIncense(s.k)},10.4,40)});
    if(f.incenseOpen&&!f.copperKeyTaken)hs1(40,68,"香爐底座裡的銅鑰匙",takeCopperKey,34,18);
  }
  if(v==="drawer"){
    hs1(28,61,"舊收據",tell1("bills"),40,30);   /* [增] */
    if(!f.matchesTaken)hs1(67,56,"火柴",takeMatches,32,19);
  }
  if(v==="drawer2")hs1(72,61,"帳紙",talk1(function(){return j1("這格放帳紙。沒有別的。")}),40,30);
  if(v==="lantern"){
    if(!f.lanternOpen)hs1(50,46,"燈籠的紙罩",openLantern,64,52);
    else if(!f.candleTaken)hs1(50,65,"熄滅的白燭",takeCandle,36,30);
  }
  if(v==="stand"&&!f.candleGot&&!(f.matchesOut&&!f.standLit))hs1(50,44,f.standLit&&!f.candleGot?"點著的白燭":f.candlePlaced&&!f.candleGot?"立著的白燭":"燭台的空燭座",standSeat,40,36);
  if(v==="join"){
    if(!f.poleOut)hs1(50,55,"石桌桌面",layPole,80,50);
    else if(f.joinTight)hs1(50,53,"接好的長竹竿",takePole,82,20);
  }
  if(v==="underbed"){
    if(!f.boxOpen)hs1(48,67,f.boxOut?"木盒的盒蓋":"露出一角的木盒",boxStep,56,26);
    else hs1(44,68,"木盒裡的信",read1("letter",function(){
      say(tale1("letter"),memKnot);
    }),56,24);
  }
  if(v==="window")hs1(50,46,"窗紙上的破洞",tell1("hole"),44,30);
  if(v==="cabInside"){
    hs1(50,40,"壓在上層的單子",read1("bill",function(){
      say(billTalk());
    }),50,20);
    if(!f.faceTaken)hs1(50,78,"布包",takeFace,44,24);
  }
  if(v==="double")detailDouble(f);
  if(v==="mirrorBig"&&!f.mirrorWiped)hs1(24,76,"小手鏡",talk1(function(){return j1("挽月的小手鏡。這面倒是乾淨的。")}),24,16);      /* [增] */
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
    say(tale1("invite"),function(){
      openDoc("invite",function(){
        say(tale1("invited"),updateObjective);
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
  if(!docRead("notice")){if(!f.clockSeen){f.clockSeen=true;say(tale1("clock"))}return}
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
  setTimeout(function(){if(smp("wood",.4,.6)){setTimeout(function(){smp("thud",.45,.6)},130);return}noiseBurst(.3,.2,700);tone(110,.4,"triangle",.14,70)},2100);
  setTimeout(function(){
    S.busy=false;ambScene();
    say(tale1("clockDone"),
      function(){goBack();renderHotspots();updateObjective()});
  },2900);
}

/* ================= 謎題二：三包紅粉 ================= */
var POWDERS=[
  {sw:"powder-cinnabar",look:"顏色最正，粉最細。",smell:"沒有味道。",water:"沾水就沉，一點都不化。",no:["硃砂。點紙人用的，不能吃。挽月要是知道我拿硃砂當糖，笑都要笑醒。"]},
  {sw:"powder-rouge",look:"粉很輕，一碰就沾手。",smell:"有花香。",water:"浮在水面上，不化。",no:["胭脂粉。挽月說這是給紙人新娘用的，活人用了要挨罵。"]},
  {sw:"powder-sugar",look:"結塊了。",smell:"有甜香。",water:"入水就化。"}
];
function powderPuzzle(){
  var f=S.flags;
  if(f.sugarDone)return;
  if(!f.powderIntro){
    f.powderIntro=true;
    say(tale1("paints"),function(){enterCloseup("powders")});
    return;
  }
  enterCloseup("powders");
}
/* 把大場景的一角放大當近照：圖片座標 → 畫面座標 */
function zp1(v,x,y){var z=CHAPTERS[1].views[v].zoom,p=$("phone");return {x:50+(x-z.x)*z.k,y:z.ty+(y-z.y)*z.k*16/9*p.clientWidth/p.clientHeight}}
/* 解完就離開近照，回到大場景 */
function leaveCu1(){S.history.pop();S.view=null;hideCloseup();renderHotspots()}
var PACK1=[[42,73.2,"#7d1712"],[51,75.6,"#8a3a3c"],[39,79.6,"#5e2618"]],NO1=["一","二","三"],powderFresh=false;
function openPack(c){return '<svg viewBox="0 0 200 130" aria-hidden="true"><path d="M8 74L70 10L192 42L136 122Z" fill="#94835a" stroke="#1a1009" stroke-width="4" stroke-linejoin="round"/><path d="M70 10L96 66L8 74M96 66L192 42M96 66L136 122" stroke="#4b3d22" stroke-width="2.5" fill="none" opacity=".6"/><ellipse cx="98" cy="70" rx="50" ry="25" fill="'+c+'" stroke="#1a1009" stroke-width="3"/><path d="M62 66q16-16 36-14q24 0 36 14q-34 12-72 0z" fill="#fff" opacity=".13"/></svg>'}
/* 水碗：硃砂沉底、胭脂浮面、紅糖化開。結果看得見，不靠文字 */
function bowlWater(n,fresh){
  var g="",i,a,r;
  if(n===0)g='<ellipse class="pw-sink" cx="100" cy="42" rx="44" ry="9" fill="#9c1d16"/><ellipse class="pw-sink" cx="100" cy="39" rx="27" ry="5" fill="#c8301f"/>';
  if(n===1)for(i=0;i<46;i++){a=i*2.4;r=Math.sqrt(i/46);g+='<ellipse class="pw-float" cx="'+(100+Math.cos(a)*r*74).toFixed(1)+'" cy="'+(30+Math.sin(a)*r*17).toFixed(1)+'" rx="'+(5+i%4*2)+'" ry="'+(2+i%3)+'" fill="#d98292" opacity="'+(.55+i%4*.12)+'"/>'}
  if(n===2)g='<ellipse class="pw-melt" cx="100" cy="30" rx="86" ry="23" fill="#6b3012" opacity=".92"/><path class="pw-melt" d="M52 30q24-14 48 0t48 0" stroke="#a65a26" stroke-width="3" fill="none" opacity=".7"/>';
  return '<svg class="pw-water'+(fresh?" fresh":"")+'" viewBox="0 0 200 60" preserveAspectRatio="none" aria-hidden="true"><ellipse cx="100" cy="30" rx="88" ry="25" fill="#39494a" stroke="#141a1a" stroke-width="3"/>'+g+'<path d="M36 22q30-13 66-11" stroke="#dfeae6" stroke-width="2.5" fill="none" opacity=".5"/></svg>';
}
function powdersView(f){
  var b=zp1("powders",22.7,73.2),k=f.pwHand,h=bx(bowlWater(f.pwBowl,powderFresh),b.x,b.y,24,5.2);
  powderFresh=false;
  PACK1.forEach(function(p,i){
    if(i===k)return;var q=zp1("powders",p[0],p[1]);
    h+=piece("p"+i,powderPack(p[2]),q.x,q.y,23,8,"第"+NO1[i]+"包紅粉");
  });
  h+=target("bowl",b.x,b.y,32,13,"一碗清水");
  if(k!=null)h+=piece("p"+k,openPack(PACK1[k][2]),50,68,50,17,"手上的第"+NO1[k]+"包紅粉","glow")+benchBtn("take","拿走這包",50,80.5);
  return h;
}
function powdersMount(box,f){
  /* 點一下：拿到眼前看、聞；再點一下放回去。拖到碗裡：沾水 */
  wirePieces(box,function(p,t){
    dropSel1();
    var i=p?+p.slice(1):f.pwHand;
    if(i==null){say(j1("怎麼分？"));return}
    wetPowder(i);
  },{onTap:function(p){
    var i=+p.slice(1);dropSel1();
    if(f.pwHand===i){f.pwHand=null;paperSnd();renderCloseupItems();return true}
    var seen=f.pwSeen=f.pwSeen||{},w=POWDERS[i],again=seen["a"+i];
    f.pwHand=i;seen["a"+i]=1;paperSnd();renderCloseupItems();
    say(again?j1(w.smell):j1(w.look,w.smell));return true;
  }});
  onAct(box,"take",takePowder);
}
function wetPowder(i){
  var f=S.flags,s=S;
  f.pwBowl=i;powderFresh=true;renderCloseupItems();dropSnd();
  S.busy=true;setTimeout(function(){if(S!==s)return;S.busy=false;say(j1(POWDERS[i].water))},1000);
}
function takePowder(){
  var f=S.flags,i=f.pwHand;if(i==null||f.sugarDone)return;dropSel1();
  if(POWDERS[i].no){failSnd();say(j1.apply(null,POWDERS[i].no),function(){f.pwHand=null;renderCloseupItems()});return}
  f.sugarDone=true;f.sugarTaken=true;f.pwHand=f.pwBowl=f.pwSeen=null;leaveCu1();renderProgress();
  takeIntoInventory("sugar",1,20.5,82.5,function(){
    say(tale1("sugar").concat(tale1(f.childSeen?"sugarHeard":"sugarNew")),updateObjective);
  });
}

/* ================= 抽屜、燈籠、燭台 ================= */
function takeMatches(){
  var f=S.flags;if(f.matchesTaken)return;dropSel1();
  f.matchesTaken=true;renderHotspots();
  takeIntoInventory("matches",1,67,56,function(){say(tale1("matches"))});
}
function drawerView(f){return f.matchesTaken?"":ci1(artImg("item_matches"),67,56,32,18,"take")}
function lanternView(f){
  if(!f.lanternOpen)return ci1(artImg("scene_door_lantern"),50,46,76,58);
  return f.candleTaken?"":ci1(artImg("item_candle"),49.5,64,30,20,"take");
}
function openLantern(){
  var f=S.flags;if(f.lanternOpen)return;dropSel1();
  f.lanternOpen=true;paperSnd();showCloseup("lantern");renderHotspots();
  say(tale1("lantern"));
}
function takeCandle(){
  var f=S.flags;dropSel1();
  if(f.candleTaken)return;
  f.candleTaken=true;renderHotspots();
  takeIntoInventory("candle",1,50,64,function(){say(tale1("candle"))});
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
    say(tale1("lit"));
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
    if(sel==="candle"){placeItem("candle",50,45.6,26,function(){smp("thud",.3,1.25)||noiseBurst(.06,.14,1200)},function(){take("candle");f.candlePlaced=true;renderHotspots();say(j1("立得住。這裡背風。"))});return}   /* [增] */
    say(j1(sel==="matches"?"沒有燭，光擦火沒有用。":sel?"放不上去。":"空的燭座，留著一圈舊蠟。"));return;       /* [增] */
  }
  if(sel==="matches"){placeItem("matches",25,76,26,function(){smp("wood2",.2,1.4)||paperSnd()},function(){take("matches");f.matchesOut=true;f.matchLit=false;renderHotspots()});return}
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
  /* 手上有火：把燭火移到香頭，或直接點那炷香 */
  if(!f.incenseDone&&has("candleLit"))h+=STICKS1.map(function(s){return tg1(s.k,s.x,33,10.4,40,s.label)}).join("")+pc1("flame",artImg("item_candle_lit"),82,62,24,20,"點著的白燭","glow");
  if(f.incenseOpen)h+=ci1(DARK_HOLE,40,69,30,15,"compartment-open");
  if(f.incenseOpen&&!f.copperKeyTaken)h+=ci1(SCENE_ITEM_ART.copperKey,40,68,20,15,"take");
  return h;
}
function incenseMount(box,f){
  if(f.incenseDone||!has("candleLit"))return;
  wirePieces(box,function(p,t){tapIncense(t)},{tip:function(p){var r=p.getBoundingClientRect();return [r.left+r.width/2,r.top+r.height*.16]}});
}
function incenseTalk(){
  var f=S.flags;dropSel1();
  if(!f.incenseDone)say(seenT1("censer"));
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
  say(tale1("incense",null,0,1),function(){
    f.incenseDone=true;f.incenseOpen=true;f.incenseSeq=[];
    successSnd();noiseBurst(.18,.34,900);tone(150,.35,"triangle",.16,96);
    renderHotspots();renderProgress();
    say(tale1("incense",null,1).concat(candleOver()));
  });
}
function takeCopperKey(){
  var f=S.flags;if(f.copperKeyTaken)return;dropSel1();
  f.copperKeyTaken=true;renderHotspots();
  takeIntoInventory("copperKey",1,40,68,function(){
    say(tale1("copper"));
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
      S.busy=false;smp("door",.42,.78)||doorOpenSnd();S.view="cabInside";showCloseup("cabInside");renderHotspots();
      say(tale1("cab"));
    },1500);
    return;
  }
  failSnd();smp("doorLatch",.3,.9)||noiseBurst(.1,.2,900);
  say(j1(y===3&&m===9&&d===19?"這是報紙印出來的日子。不是那一夜。":"沒開。輪子很滑，常有人撥。"));
}
function cabInsideView(f){return ci1(artImg("scene_bill"),50,39.6,46,18,"bill1")+(f.faceTaken?"":ci1(artImg("item_paper_face"),50,78.5,40,23,"take"))}
function takeFace(){
  var f=S.flags;if(f.faceTaken)return;dropSel1();
  if(!docRead("bill")){say(j1("上面壓著一張單子。先看那個。"));return}                              /* [增] */
  f.faceTaken=true;renderHotspots();
  takeIntoInventory("paperFace",1,50,78,function(){
    say(tale1("face"));renderProgress();
  });
}
function memLantern(){
  blackSay(black1("memL","mem_lantern"),function(){say(tale1("memL2"))});
}

/* ================= 謎題五：閣樓紙人 ================= */
/* 掀開白布到貼上臉以前，只有燭光照到的一圈看得見。lamp1 是光的位置（圖片座標），離開再回來還在原處 */
var lamp1={x:38,y:56},LAMP_R=.25;
function lampOn(f){return !!(f.clothOff&&!f.facePut)}
function doubleView(f){
  var h=f.clothOff&&!f.ropeTaken?ci1(artImg("scene_waist_rope"),51,58,37,8,f.facePut?"take":""):"";
  if(!lampOn(f))return h;
  var p=picPos(lamp1.x,lamp1.y);
  return h+'<div class="dark1" style="--lx:'+p.x+"%;--ly:"+p.y+'%"></div><div class="lamp1" style="left:'+p.x+"%;top:"+p.y+'%">'+artImg("item_candle_lit")+"</div>";
}
/* 整張近照蓋一層觸控：拖動移動燭火；點暗處是把火移過去，點亮處才是查看 */
function lampPad(){
  var pad=document.createElement("div"),ph=$("phone"),W=ph.clientWidth,H=ph.clientHeight,o=picPos(0,0),e1=picPos(100,100),from,run=0;
  function px(){var p=picPos(lamp1.x,lamp1.y);return [p.x/100*W,p.y/100*H]}
  function put(x,y){
    x=Math.max(W*.08,Math.min(W*.92,x));y=Math.max(H*.14,Math.min(H*.8,y));
    lamp1={x:(x/W*100-o.x)/(e1.x-o.x)*100,y:(y/H*100-o.y)/(e1.y-o.y)*100};
    var d=$("closeupItems").querySelector(".dark1"),l=$("closeupItems").querySelector(".lamp1");if(!d)return;
    d.style.setProperty("--lx",x+"px");d.style.setProperty("--ly",y+"px");l.style.left=x+"px";l.style.top=y+"px";
  }
  function go(x,y){
    var a=px(),t0=Date.now(),id=++run;
    (function st(){if(id!==run||!pad.isConnected)return;var t=Math.min(1,(Date.now()-t0)/380);put(a[0]+(x-a[0])*t,a[1]+(y-a[1])*t);if(t<1)setTimeout(st,16)})();
  }
  pad.className="lamp-pad";hotEl.appendChild(pad);
  dragPull(pad,{mute:true,start:function(){run++;from=px()},move:function(dx,dy){put(from[0]+dx,from[1]+dy)},
    tap:function(e){
      var b=ph.getBoundingClientRect(),x=e.clientX-b.left,y=e.clientY-b.top,p=px(),best=null,ba=1e9;
      if(Math.hypot(x-p[0],y-p[1])>LAMP_R*W){go(x,y);return}
      Array.prototype.forEach.call(hotEl.querySelectorAll(".hotspot"),function(h){
        var r=h.getBoundingClientRect(),s=r.width*r.height;
        if(e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom&&s<ba){ba=s;best=h}
      });
      if(best)best.click();
    }});
}
function detailDouble(f){
  if(!f.clothOff){hs1(50,50,"白布",function(){
    dropSel1();f.clothOff=true;lamp1={x:38,y:56};sweepSnd();showCloseup("double");renderHotspots();
    say(tale1("cloth"));
  },70,60);return}
  if(f.ropeTaken)return;   /* 解完就結束，近照只看不說 */
  hs1(44,48,"長衫",talk1(function(){return j1(f.facePut?"三樣都到齊了。它站得住。不用再綁了。":docRead("manual")?"衣、髮、臉。手記上寫，替身要三樣。":"穿得這麼整齊。……先看清楚它是誰。")}),24,12);   /* 後者 [增] */
  hs1(25,74,"左邊袖口",cuff1,20,18);hs1(74,74,"右邊袖口",cuff1,20,18);
  hs1(59,46,"頸後",function(){dropSel1();f.sawHair=true;say(seenT1("hair"),lack1)},14,18);
  hs1(49,29,"紙人的臉",doubleFace,26,18);
  hs1(50,58,"腰上的麻繩",untieRope,40,10);
  if(lampOn(f))lampPad();
}
function cuff1(){dropSel1();S.flags.sawCuff=true;say(seenT1("cuff"),lack1)}
/* 三處都看過，還沒有紙臉：說出缺什麼 */
function lack1(){
  var f=S.flags;
  if(!f.sawCuff||!f.sawHair||!f.sawFace||f.facePut||has("paperFace")||f.lackSaid)return;
  f.lackSaid=true;say(j1(docRead("manual")?"衣服有了，頭髮有了。手記上寫三樣，還差一樣。":"衣服有了，頭髮有了。還差一樣。"));
}
function doubleFace(){
  var f=S.flags;
  if(f.facePut){dropSel1();say(j1("是我。"));return}
  if(S.selected!=="paperFace"){dropSel1();f.sawFace=true;say(seenT1("blank"),lack1);return}
  dropSel1();
  f.sawFace=true;
  if(!f.sawCuff||!f.sawHair){say(j1("先看清楚它是誰。"+(f.sawCuff?"頸後還沒看。":f.sawHair?"袖口還沒看。":"袖口、頸後，都還沒看。")));return}
  /* 閉著眼睛按上去：先說話，再動手，睜眼才看清楚 */
  say(tale1("put",null,0,1),function(){placeItem("paperFace",49,29,30,function(){smp("cloth",.35,.9)||paperSnd()},putFace1,true)});
}
function putFace1(){
  var f=S.flags;
  take("paperFace");f.facePut=true;
  say(tale1("put",null,1),function(){
    S.busy=true;showCloseup("double");renderHotspots();tone(92,2.2,"sine",.12,70);
    setTimeout(function(){
      S.busy=false;renderProgress();
      say(tale1("putDone",{"往前傾了一點":function(){$("closeupBg").classList.add("lean");smp("page2",.3,.7)||noiseBurst(.2,.1,1400)}}).concat(j1(docRead("manual")?"三樣都到齊了。它站得住。不用再綁了。":"……它自己站得住。那這條繩子，不用再綁了。")));
    },2300);
  });
}
function untieRope(){
  var f=S.flags;dropSel1();
  if(f.ropeTaken)return;
  if(!f.facePut){say(j1(docRead("manual")?"繩子綁得很緊。三樣沒到齊以前，別解。":"繩子綁得很緊。先看清楚它是誰，再解。"));return}                             /* [增]：手記寫明 */
  f.ropeTaken=true;renderHotspots();renderProgress();
  takeIntoInventory("rope",1,50,58,function(){
    say(tale1("rope"),memHair);
  });
}
function memHair(){
  blackSay(black1("memH","mem_hair"),function(){say(tale1("memH2").concat(candleOver()))});
}

/* ================= 謎題六到九：天井 ================= */
function basketPuzzle(){
  var f=S.flags;dropSel1();
  if(f.bambooJoined)return;
  if(!f.bambooTaken){
    f.bambooTaken=true;renderHotspots();
    var bp=seen1(84.7,71);
    takeIntoInventory("bambooShort",1,bp.x,bp.y,function(){say(tale1("basket"),updateObjective)});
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
  placeItem("bambooShort",50,58,44,function(){smp("wood",.45,.8)||noiseBurst(.09,.2,900)},function(){take("bambooShort");f.poleOut=true;f.joinSeen=true;renderHotspots()});
}
/* 大場景石桌上的縮小版 */
function poleSet(f){
  var o=!!f.joinOver,h=bx(artImg("scene_pole_a"),36,40,60,40)+bx(artImg("scene_pole_b"),o?66:72,o?52:84,60,40);
  return '<div class="poleset">'+h+(f.joinWrap?bx(artImg("scene_rope_wrap"),50,46,9,90):"")+"</div>";
}
function wraps(n){var h="";for(var i=0;i<n;i++)h+=ci1(artImg("scene_rope_wrap"),45+i*5,53.1,6,9,"fill");return h}
function joinView(f){
  if(!f.poleOut||f.bambooJoined)return "";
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
function ropeSnd1(){smp(Math.random()<.5?"rope":"rope2",.45)||paperSnd()}
function joinMount(box,f){
  if(!f.poleOut||f.joinTight)return;
  /* 空的桌面：選著麻繩點哪裡都能先放下 */
  var pad=document.createElement("button");pad.className="bt slabpad";pad.setAttribute("aria-label","石桌桌面");
  pad.addEventListener("click",function(){if(!S||S.busy)return;audio();clickSnd();if(S.selected==="rope")dropRope()});
  box.insertBefore(pad,box.firstChild);
  function dropRope(){take("rope");f.ropeOut=true;smp("rope",.45)||noiseBurst(.1,.14,700);renderCloseupItems()}
  wirePieces(box,function(p,t){
    if(!p&&S.selected==="rope"){dropRope();p="rope"}
    else if(!p&&S.selected){dropSel1();say(j1("這個綁不住。"));return}                                    /* [增] */
    if(p==="poleB"){f.joinOver=true;smp("wood",.5)||(noiseBurst(.07,.22,1300),tone(420,.2,"triangle",.1));renderCloseupItems();return}
    if(p==="rope"){
      if(!f.joinOver){failSnd();noiseBurst(.2,.14,800);say(j1("繩子滑開了。兩截竹竿還沒碰在一起。","師傅說，扎紙先扎骨。骨不正，紙再好也站不穩。"));return}
      f.joinWrap=1;f.ropeOut=false;ropeSnd1();renderCloseupItems();return;
    }
    if(t==="tail"){
      if((f.joinWrap||0)<3){failSnd();say(j1("還鬆著。多繞幾圈再拉。"));return}                             /* [增] */
      f.joinTight=true;smp("rope2",.6,.85)||crackSnd();successSnd();renderHotspots();return;
    }
    if(t==="joint"&&f.joinWrap){
      if(f.joinWrap<3){f.joinWrap++;ropeSnd1();renderCloseupItems()}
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
    say(tale1("pole"),function(){goBack();updateObjective()});
  });
}
function childPuzzle(){
  var f=S.flags;
  if(f.childDone){dropSel1();return}
  /* 第一次點，不管手上選了什麼，先聽它開口；說完再做選取的反應 */
  if(!f.childSeen){
    f.childSeen=true;
    say(tale1("kid").concat([["陸景行（心聲）",f.sugarDone?"只認甜的……師傅那句話，原來不是說笑。":"師傅說過，它不認人，只認甜的。我一直當他在說笑。"]],tale1("kid2")),function(){if(S.selected)childPuzzle()});
    return;
  }
  if(S.selected==="sugar"){
    S.selected=null;f.childDone=true;take("sugar");renderInv();renderProgress();
    var anim=$("useAnim");
    var cp=picPos(43.6,69);   /* 它手裡的紅包袋 */
    anim.innerHTML='<div class="anim-hand-item" style="left:'+cp.x+"%;top:"+cp.y+'%;width:13%">'+SCENE_ITEM_ART.sugar+"</div>";
    S.busy=true;
    setTimeout(function(){
      anim.innerHTML="";S.busy=false;successSnd();
      f.childCoinReady=true;renderHotspots();
      say(tale1("kidSugar"),
        function(){renderHotspots();updateObjective()});
    },1300);
    return;
  }
  if(S.selected){
    var wrong=S.selected;S.selected=null;renderInv();
    if(wrong==="invitation")
      say(tale1("kidCard"));
    else
      say(tale1("kidOther"));
    return;
  }
  say(tale1("kidNo",null,f.kidNo?2:0));
  f.kidNo=true;
}
function wellPuzzle(){
  var f=S.flags;
  if(f.wellDone){dropSel1();return}
  if(S.selected==="bambooShort"||S.selected==="bamboo"){dropSel1();enterCloseup("well");return}
  if(S.selected){S.selected=null;renderInv()}
  if(has("bambooShort")&&!f.bambooJoined){
    say(tale1("wellTwo"));
    return;
  }
  if(has("bamboo")){
    say(j1("水面下那兩枚銅錢，長竹竿夠長。"));
    return;
  }
  say(seenT1("well"));
}
/* 井口近照：畫面任何地方都能拖或點，點道具欄的竹竿也會放下去；沒動手時竹竿輕輕晃，提示方向。拖著竹竿往下放。短的碰不到水；長的碰到銅錢以後，再慢慢提上來 */
function wellView(f){
  var w=zp1("well",28,83.4),long=has("bamboo"),on=long||has("bambooShort"),
    h=bx('<i class="well-glint"></i>',w.x,w.y,9,2.6,"well-coins"+(f.wellHook?" up":""))+'<div class="well-rip" style="left:'+w.x+"%;top:"+w.y+'%"></div>';
  if(!on)return h;
  var p='<i class="pole-a" style="background-image:url('+art("scene_pole_a")+')"></i>';
  return h+'<div class="pole-clip" style="height:'+w.y+'%"><div class="pole '+(long?"long":"short")+'" style="left:'+w.x+'%">'+(long?p+p+'<b>'+artImg("scene_rope_knot")+"</b>":p)+'<em class="pole-coin">'+SCENE_ITEM_ART.coinPair+"</em></div></div>"+
    '<button class="bp pole-grip" aria-label="'+(long?"接好的長竹竿":"短竹竿")+'" style="left:50%;top:50%;width:100%;height:100%"></button>';
}
function wellMount(box,f){
  var g=box.querySelector(".pole-grip");if(!g)return;
  var H=$("phone").clientHeight,pole=box.querySelector(".pole"),rip=box.querySelector(".well-rip"),
    long=has("bamboo"),water=zp1("well",28,83.4).y/100,top=.3,max=(long?water+.11:water-.07)-top,at=f.wellHook?max:0,from=0,wet=at>water-top;
  function set(v){
    at=Math.max(0,Math.min(max,v));
    pole.style.transform="translate(-50%,"+((top+at)*H)+"px) translateY(-100%)";
    pole.classList.toggle("has-coin",!!f.wellHook);
    var w=at>water-top;if(w!==wet){wet=w;rip.innerHTML='<div class="ripple now"><i></i><i></i></div>';smp("splash",w?.3:.45,w?1.15:.85)||noiseBurst(.2,.12,700)}
  }
  function check(){
    if(!long&&at>=max-.004){smp("wood",.25,.8);f.shortTried=true;say(tale1("wellShort"),function(){glide(0)});return true}
    if(long&&!f.wellHook&&at>=max-.004){f.wellHook=true;box.querySelector(".well-coins").classList.add("up");set(at);smp("coin",.25,.8);say(tale1("wellDone",null,0,3));return true}
    if(f.wellHook&&at<=max*.45){wellGot();return true}
  }
  function cue(on){pole.classList.toggle("cue",on&&!f.wellHook);pole.classList.toggle("cue-up",on&&!!f.wellHook)}
  function auto(){dropSel1();cue(false);glide(f.wellHook?0:max)}
  function glide(to){
    var s=S,a=at,t0=Date.now();S.busy=true;
    (function st(){
      if(S!==s)return;
      if(!pole.isConnected){S.busy=false;return}
      var t=Math.min(1,(Date.now()-t0)/650);set(a+(to-a)*t);
      if(t<1)setTimeout(st,16);else{S.busy=false;if(!check())cue(true)}
    })();
  }
  set(at);cue(true);
  box.onItem=function(k){if(k==="bamboo"||k==="bambooShort")auto()};
  dragPull(g,{start:function(){from=at;cue(false);dropSel1()},move:function(dx,dy){set(from+dy/H);if(check()){cue(true);return true}},
    end:function(){cue(true)},cancel:function(){cue(true)},tap:auto});
}
function wellGot(){
  var f=S.flags;if(f.wellDone)return;
  take("bamboo");f.wellHook=null;f.wellDone=true;f.wellCoinsReady=true;successSnd();leaveCu1();renderProgress();
  say(tale1("wellDone",null,3),function(){renderHotspots();updateObjective()});
}
function trapShort(n){return "要三枚銅錢。還差"+["三","兩","一"][n]+"枚。"}
function trapPuzzle(){
  var f=S.flags;
  if(f.trapDone){dropSel1();return}
  var coins=S.inv.coin||0;
  if(!f.trapSeen){f.trapSeen=true;dropSel1();say(tale1("trap").concat(coins<3?j1(trapShort(coins)):[]),coins<3?null:trapPuzzle);return}
  if(coins>=3){
    take("coin",3);S.coins=0;renderInv();
    var slots=[[31,49.5],[51,46.5],[70,44]],anim=$("useAnim");
    anim.innerHTML=slots.map(function(pt,i){
      return '<div class="anim-coin" style="left:'+pt[0]+"%;top:"+pt[1]+"%;animation-delay:"+(i*0.28)+'s">'+itemIcon("coin")+"</div>";
    }).join("");
    S.busy=true;
    slots.forEach(function(_,i){
      setTimeout(function(){smp("coin",.45,1.06-i*.06)||(noiseBurst(.08,.28,2400),tone(1320-i*160,.12,"triangle",.09))},620+i*280);
    });
    setTimeout(function(){
      anim.innerHTML="";S.busy=false;successSnd();smp("plate",.45,.72)||noiseBurst(.3,.25,700);
      f.trapDone=true;f.trapOpen=true;renderHotspots();renderProgress();
      say([["陸景行",docRead("bill")?"買路錢三文，先付。……帳單上寫過。":"一文買路。"],
           ["陸景行","二文。鐵板鬆了。"]
          ].concat(tale1("trapDone")),
        function(){renderHotspots();updateObjective()});
    },1750);
  }else{
    dropSel1();say(j1(trapShort(coins)));
  }
}
function takeChildCoin(){
  var f=S.flags;if(f.childCoinTaken)return;
  f.childCoinTaken=true;renderCloseupItems();
  var p=seen1(CHILD1.cx,CHILD1.cy);
  takeIntoInventory("coin",1,p.x,p.y,function(){
    S.coins++;
    say(tale1("kidCoin"));
    renderHotspots();updateObjective();
  });
}
function takeWellCoins(){
  var f=S.flags;if(f.wellCoinsTaken)return;
  f.wellCoinsTaken=true;renderCloseupItems();
  var p=seen1(29.4,81);
  takeIntoInventory("coin",2,p.x,p.y,function(){
    S.coins+=2;
    say(j1(S.flags.childCoinTaken?"加上紙人小孩那一枚，正好三枚。":"井底兩枚。還差一枚，才湊得成三枚。"));
    renderHotspots();updateObjective();
  });
}
function takeShrineKey(){
  var f=S.flags;if(f.shrineKeyTaken)return;dropSel1();
  f.shrineKeyTaken=true;renderCloseupItems();
  takeIntoInventory("shrineKey",1,50,59,function(){
    say(tale1("shrineKey").concat(f.knotDone?j1("都齊了。開神龕。"):j1("還差那個同心結。結不解，神龕門打不開。")));
    renderHotspots();updateObjective();
  });
}

/* ================= 內房 ================= */
function innerDoorCh1(){
  var f=S.flags;
  if(f.innerUnlocked){go1("bride");return}
  if(!f.innerSeen){
    f.innerSeen=true;
    say(seenT1("inner"),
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
      say(j1("齒口對不上。神龕鑰匙太小，不是這把。"));
    }else if(S.selected){
      S.selected=null;renderInv();
      say(j1("這東西開不了銅鎖。"));
    }else if(has("copperKey"))
      say([["陸景行","銅鎖。鑰匙在我身上，齒口對得上。"]]);
    else
      say(seenT1("inner"));
    return;
  }
  S.selected=null;renderInv();
  playKeyAnimation("copperKey",50,51.5,function(){
    /* the key stays in the lock — used items leave the inventory */
    take("copperKey");
    f.innerUnlocked=true;successSnd();recOn()||noiseBurst(.3,.18,600);
    renderHotspots();
    say(tale1("innerOpen"),
      /* no history push: the lock is open, so the back key from the
         inner room returns straight to the courtyard, not to the lock */
      function(){go1("bride")});
  });
}
function boxStep(){
  var f=S.flags;dropSel1();
  if(!f.boxOut){f.boxOut=true;drawerSnd();renderHotspots();say(tale1("box"));return}      /* [增] */
  f.boxOpen=true;smp("hinge",.4)||noiseBurst(.12,.2,800);showCloseup("underbed");renderHotspots();say(j1("沒有上鎖。裡面是信。"));   /* [增] */
}
function brideFigureTalk(){
  var f=S.flags,tail=[];
  if(docRead("letter")&&!f.brideLeft&&f.brideSeen){f.brideLeft=true;tail=j1("你頭歪著。……左邊。")}
  if(!f.brideSeen){f.brideSeen=true;
    say(tale1("fig"),updateObjective);
  }else if(f.mirrorDone)say(seenT1("fig3").concat(tail));
  else say(seenT1("fig2").concat(tail));
}
/* 信和鏡都看過了，第二件完成時才說 */
var J1N="陸景行",EIGHT1=["陸景行（心聲）","她坐我對面教了八年。我這回得自己來。"];
function memKnot(){
  blackSay(black1("memK","mem_knot"),function(){say(tale1("memK2").concat(S.flags.mirrorDone?[[J1N,"信上有了。鏡裡缺的那兩個字。"],EIGHT1]:[]))});
}

/* ================= 謎題十：銅鏡 ================= */
var MIRROR_COLS=["結從心起","線從手來","先鬆▓","後放▓","紅線引路","門自開"];
function mirrorCols(read){return '<div class="glass-text">'+MIRROR_COLS.map(function(t,i){return "<span"+(read&&read.indexOf(i)>=0?' class="read1"':"")+">"+t.replace("▓",'<em>▓</em>')+"</span>"}).join("")+"</div>"}
function mirrorView(){
  var f=S.flags;dropSel1();
  enterCloseup("mirrorBig");
  if(f.mirrorIntro)return;f.mirrorIntro=true;
  say(tale1("mirror"));   /* 末句 [增]：事前線索 */
}
function mirrorHtml(f){
  if(!f.mirrorWiped)return ci1('<canvas class="glass-fog" role="button" tabindex="0" aria-label="銅鏡鏡面"></canvas>',56,37.3,47,44)+ci1(artImg("item_hand_mirror"),24,76,25,17);
  var h=ci1('<div class="bride-crop"></div>',69,41,22,27,"glass-bride");
  if(!f.mirrorDone)return h+ci1('<div class="flip">'+mirrorCols(f.mirCols)+"</div>",53,37,38,30,"base1")+
    (function(){var p=fr1(56,37.3,47,44),q=fr1(24,76,25,17);return target("glass",p[0],p[1],p[2],p[3],"銅鏡鏡面")+'<button class="bp glow hand1" aria-label="小手鏡" style="left:'+q[0]+"%;top:"+q[1]+"%;width:"+q[2]+"%;height:"+q[3]+'%">'+artImg("item_hand_mirror")+"</button>"})();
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
    if(other)say(j1("這個刮不動。要薄的，有角的。"));
    else{say(tale1("hand",null,0,f.handSaid?1:2));f.handSaid=true}   /* 前者 [增] */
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
    say(tale1("wiped"));
  },1300);
}
function mirrorMount(box,f){
  if(!f.mirrorWiped){fogMount(box.querySelector(".glass-fog"),f);return}
  if(!f.mirrorWiped||f.mirrorDone)return;
  wirePieces(box,function(){dropSel1();say(j1("反的。得拿什麼再照一次。"))});                          /* [增] */
  handMirror(box,f);
}
/* 拿著手鏡照。手指握在鏡柄，鏡圈在左上方，不會被手擋住。
   鏡圈裡的字是正的；一行照滿 0.25 秒，銅鏡上那一行就轉正。六行都轉正就解開 */
function handMirror(box,f){
  var h=box.querySelector(".hand1"),ph=$("phone"),W=ph.clientWidth,H=ph.clientHeight,r=W*.175,size=r/.254,
    held=null,s=S,cx=0,cy=0,lag=[0,0],dwell=[0,0,0,0,0,0],home,last=0,auto=null,leanT=0,bc=fr1(68.5,34,1,1),br=[bc[0]/100*W,bc[1]/100*H];
  var spans=box.querySelectorAll(".base1 span"),off=ph.getBoundingClientRect();
  var cols=Array.prototype.map.call(spans,function(e){var q=e.getBoundingClientRect();return [q.left+q.width/2-off.left,q.top+q.height/2-off.top]});
  f.mirCols=f.mirCols||[];
  function at(x,y){
    cx=Math.max(r*.6,Math.min(W-r*.6,x));cy=Math.max(r*.8,Math.min(H*.8,y));
    held.style.transform="translate("+(cx-size*.453)+"px,"+(cy-size*.357)+"px)";
    held.querySelector(".lens-in").style.transform="translate("+(r-cx)+"px,"+(r-cy)+"px)";
  }
  function lift(x,y){
    held=document.createElement("div");held.className="held1";held.style.width=held.style.height=size+"px";
    held.innerHTML=artImg("item_hand_mirror")+'<div class="lens1" style="width:'+2*r+"px;height:"+2*r+"px;left:"+(size*.453-r)+"px;top:"+(size*.357-r)+'px"><div class="lens-in" style="width:'+W+"px;height:"+H+'px">'+
      ci1('<div class="upright">'+mirrorCols()+"</div>",53,37,38,30)+ci1('<div class="bride-crop"></div>',69,41,22,27,"lens-bride"+(f.mirBride?" lean1":""))+"</div></div>";
    box.appendChild(held);h.style.visibility="hidden";at(x,y);lag=[cx,cy];last=Date.now();smp("wood2",.15,1.4);tick();
  }
  function drop(){if(held)held.remove();held=null;h.style.visibility=""}
  function tick(){
    if(S!==s||!held||!held.isConnected)return;
    var now=Date.now(),dt=Math.min(60,now-last);last=now;
    if(auto)auto(now);
    /* 鏡裡的新娘慢一拍：手停了，它還在動 */
    lag[0]+=(cx-lag[0])*dt/420;lag[1]+=(cy-lag[1])*dt/420;
    var b=held.querySelector(".lens-bride");b.style.marginLeft=(lag[0]-cx)*.45+"px";b.style.marginTop=(lag[1]-cy)*.2+"px";
    if(!f.mirBride&&Math.hypot(cx-br[0],cy-br[1])<r*.9){   /* 照到它的臉 */
      f.mirBride=true;leanT=now;duck(2.4);
      setTimeout(function(){if(S===s&&b.isConnected){b.classList.add("lean1");creakSnd()}},650);
    }
    for(var i=0;i<cols.length;i++){
      if(f.mirCols.indexOf(i)>=0)continue;
      if(Math.abs(cx-cols[i][0])<r*.42&&Math.abs(cy-cols[i][1])<r*.55)dwell[i]+=dt;else dwell[i]=0;
      if(dwell[i]>=250){f.mirCols.push(i);spans[i].classList.add("read1");smp("coin",.08,1.7)}
    }
    if(f.mirCols.length>=cols.length){finish();return}
    setTimeout(tick,16);
  }
  function finish(){
    S.busy=true;
    setTimeout(function(){
      if(S!==s)return;S.busy=false;drop();
      f.mirrorDone=true;f.mirCols=null;successSnd();renderHotspots();renderProgress();
      say(tale1("glass").concat(docRead("letter")?[[J1N,"鏡裡缺的……就是信上這兩個字。"],EIGHT1]:j1("是挽月的字。她做事一定留兩手，另一手在哪裡？")));
    },Math.max(900,leanT+2900-Date.now()));   /* 等鏡裡的它動完 */
  }
  function grip(dx,dy){return [home[0]+dx-size*.328,home[1]+dy-size*.483]}
  dragPull(h,{start:function(){dropSel1();var q=h.getBoundingClientRect(),o=ph.getBoundingClientRect();home=[q.left+q.width/2-o.left,q.top+q.height/2-o.top]},
    move:function(dx,dy){var p=grip(dx,dy);if(!held)lift(p[0],p[1]);else at(p[0],p[1])},
    end:drop,cancel:drop,
    tap:function(){   /* 點一下：自己從頭照到尾 */
      var a=cols[0],z=cols[5],t0=Date.now();S.busy=true;lift(a[0]-r*.4,a[1]);
      auto=function(now){var t=Math.min(1,(now-t0)/3600);at(a[0]-r*.4+(z[0]-a[0]+r*.4)*t,a[1]);if(t===1&&now-t0>6000){S.busy=false;auto=null;drop()}};
    }});
}

/* ================= 謎題十一：同心結 ================= */
function shrineTalkCh1(){
  var f=S.flags;
  if(f.knotDone||f.shrineDone){enterCloseup("shrine");return}
  dropSel1();
  if(!f.shrineSeen){f.shrineSeen=true;
    say(tale1("shrine"),function(){if(f.mirrorDone)enterCloseup("knot")});return}
  if(!f.mirrorDone){say(j1("挽月繫的結。硬拉只會越拉越死。"));return}
  enterCloseup("knot");
}
/* 結身跟著手指變：a、b 是左右兩邊鬆開的程度，t 是收緊的程度，d 是正在拉的那一頭的位移 */
var KT1=[84,210,70,150,100,110,150,100,190,74,206,124,176,126,132,128,130,78,184,108],KL1=[84,210,74,170,96,140,130,128,150,118,165,117,176,122,150,90,110,70,80,60];
function knot1Svg(a,b,t,d){
  function th(p){return '<path d="'+p+'" stroke="#3a0709" stroke-width="15"/><path d="'+p+'" stroke="#b8292c" stroke-width="10"/><path d="'+p+'" stroke="#e0685c" stroke-width="2" opacity=".6"/>'}
  function side(k,flip,e){
    var v=KT1.map(function(n,i){var r=n+(KL1[i]-n)*k;if(i>3&&t)r=i%2?108+(r-108)*(1-t*.3):190+(r-190)*(1-t*.3);return r});
    if(flip)v=v.map(function(n,i){return i%2?n:400-n});
    v[0]+=e[0];v[1]+=e[1];v[2]+=e[0]*.6;v[3]+=e[1]*.6;
    v=v.map(function(n){return n.toFixed(1)});
    return th("M"+v[0]+" "+v[1]+"C"+v.slice(2,8).join(" ")+"C"+v.slice(8,14).join(" ")+"C"+v.slice(14,20).join(" "))+'<circle cx="'+v[0]+'" cy="'+v[1]+'" r="11" fill="#b8292c" stroke="#3a0709" stroke-width="4"/>';
  }
  var z=[0,0],l=d.L||z,r=d.R||z,p=d.P||z,c=1-t*.25,x=200+p[0],y=318+p[1];
  return '<svg viewBox="0 0 400 360" fill="none" stroke-linecap="round" aria-hidden="true">'+
    th("M200 128Q"+(204+p[0]*.3)+" "+(210+p[1]*.3)+" "+x+" "+y)+'<path d="M'+(x-10)+" "+y+"l-5 32M"+x+" "+y+"v36M"+(x+10)+" "+y+'l5 32" stroke="#b8292c" stroke-width="5"/>'+
    side(a,false,l)+side(b,true,r)+
    (b<1?'<g transform="translate(200 114) scale('+c+')" opacity="'+(1-b)+'">'+th("M-26 -17Q0 22 26 -17M-26 17Q0 -22 26 17")+"</g>":th("M176 122Q200 136 224 122"))+"</svg>";
}
function knotView(f){
  var n=f.knotSeq||0;
  function grip(k,x,y,l){return '<button class="knot-grip" data-knot="'+k+'" aria-label="'+l+'" style="left:'+x+"%;top:"+y+'%"></button>'}
  return '<div class="knot1"><div class="knot1-art">'+knot1Svg(n>0?1:0,n>1?1:0,0,{})+"</div>"+grip("L",21,58,"左邊線頭")+grip("R",79,58,"右邊線頭")+grip("P",50,90,"往下垂的紅線")+"</div>";
}
function knotMount(box,f){
  var wrap=box.querySelector(".knot1"),pic=box.querySelector(".knot1-art"),n=f.knotSeq||0;
  function draw(a,b,t,d){pic.innerHTML=knot1Svg(a,b,t,d)}
  function rest(){draw(n>0?1:0,n>1?1:0,0,{})}
  function bad(t){f.knotSeq=0;failSnd();noiseBurst(.18,.14,900);draw(0,0,1,{});say(j1(t),renderCloseupItems);return true}
  function good(k,t){f.knotSeq=k;smp("rope",.45)||tone(520,.25,"triangle",.1);renderCloseupItems();say(j1(t));return true}
  /* q 從 0 到 1，拉到 1 才算數。回傳 true 代表這次拉動有了結果 */
  function pull(k,q,d,far){
    var e={};e[k]=d;
    if(k==="L"){if(n)return;draw(q,0,0,e);return q>=1&&good(1,"先鬆左。")}
    if(k==="R"){
      if(n>1)return;
      if(!n){draw(0,0,q,e);return q>=1&&bad("收緊了。……我又只顧看她右手。")}
      draw(1,q,0,e);return q>=1&&good(2,"後放右。");
    }
    if(n>1){draw(1,1,0,e);return q>=1&&untie1()}
    draw(n>0?1:0,0,q,e);if(far)return bad("不能拉斷。這是她親手繫的。");
  }
  Array.prototype.forEach.call(box.querySelectorAll("[data-knot]"),function(g){
    var k=g.getAttribute("data-knot"),q=0;
    dragPull(g,{start:function(){q=0;dropSel1()},
      move:function(dx,dy){var u=400/wrap.clientWidth,len=Math.hypot(dx,dy);q=Math.min(1,len/64);return pull(k,q,[dx*u,dy*u],len>130)},
      end:function(){if(k==="P"&&n<2&&q>.6){bad("還沒到拉的時候。");return}rest()},
      cancel:rest,
      tap:function(){   /* 點一下等於拉一次 */
        var s=S,i=0;S.busy=true;
        (function st(){
          if(S!==s)return;
          if(!pic.isConnected){S.busy=false;return}
          if(++i===10){S.busy=false;if(k==="P"&&n<2)bad("還沒到拉的時候。");else if(!pull(k,1,[0,0],false))rest();return}
          pull(k,i/10,[k==="L"?-i*2:k==="R"?i*2:0,i*3],false);setTimeout(st,26);
        })();
      }});
  });
}
function untie1(){
  var f=S.flags;if(f.knotDone)return true;
  f.knotDone=true;f.knotSeq=null;leaveCu1();renderProgress();successSnd();noiseBurst(.4,.08,2400);
  say(tale1("knot").concat(f.shrineKeyTaken?j1("都齊了。開神龕。"):[]),updateObjective);
  return true;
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
      say(tale1("lockKey"));
    });
    return;
  }
  if(sel==="invitation"&&!f.invitationIn){
    S.selected=null;renderInv();
    var anim=$("useAnim");
    anim.innerHTML='<div class="anim-hand-item" style="left:44%;top:66%;width:20%">'+SCENE_ITEM_ART.invitation+"</div>";
    S.busy=true;setTimeout(paperSnd,recOn()?650:0);
    setTimeout(function(){
      anim.innerHTML="";S.busy=false;
      take("invitation");f.invitationIn=true;renderHotspots();
      if(f.shrineKeyIn){openShrine();return}
      say(f.trapDone?tale1("lockCard"):tale1("lockCard",null,0,1).concat(j1("還要一把鑰匙。得先找出來。")));
    },1300);
    return;
  }
  if(sel){
    S.selected=null;renderInv();
    say(j1("這東西放不進鎖孔。"));
    return;
  }
  if(f.shrineKeyIn&&!f.invitationIn)
    say([["陸景行","鑰匙在鎖孔裡了。還差喜帖。"]]);
  else if(f.invitationIn&&!f.shrineKeyIn)
    say([["陸景行","喜帖貼在鎖孔上了。還差鑰匙。"]]);
  else
    say(seenT1("lock"));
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
    say(tale1("photo"));   /* 末句 [增]：讓玩家自己翻 */
  });
}
/* 照片後面露出的還命契：只看得到「徒弟」那一格。第二章挽月貼上去的 */
function pact1(name){return [['<div class="pact1"><b>徒弟</b><i>'+(name?"蘇挽月":"")+"</i></div>",52.5,54,40,11]]}
function turnPhoto(){
  dropSel1();paperSnd();
  blackSay(black1("back","photo_back").concat(black1("pact","photo_back").map(function(l,i){l[3]={over:pact1(i>1)};return l})),function(){
    say(tale1("end",{"風停了":function(){S.flags.windStop=true;ambScene()}}),function(){
      jumpscareThen(function(){blackSay(black1("fin","town1"),endChapter)},true);
    });
  });
}

/* ---------------- 登記第一章 ---------------- */
CHAPTERS[1]={
  label:"第一章〈喜帖〉",title:"〈喜帖〉",endSub:"第 一 章 完",
  endText:"原來要拜堂的，是陸景行。<br>三個月前，有人把他的名字換掉了。",
  progress:["古鐘定時","三包紅粉","三炷香","師傅的櫃子","閣樓紙人","紙人小孩","接竹竿","撈井錢","活板門","銅鏡","同心結","神龕"].map(function(t,i){return "謎題 "+(i+1)+"・"+t}),
  done:function(f){return ["clockDone","sugarDone","incenseDone","cabOpen","ropeTaken","childDone","bambooJoined","wellDone","trapDone","mirrorDone","knotDone","shrineDone"].map(function(k){return !!f[k]})},
  /* 解繩以後，第一次自己把麻繩拿起來看 */
  itemLook:function(k){
    var f=S.flags;if(k!=="rope"||!f.headTurned||f.ropeLook||f.bambooJoined)return;
    f.ropeLook=true;var t=tale1("ropeLook");say([t[0],t[f.shortTried?1:2]]);
  },
  current:currentCh1,goal:goalCh1,hintGoal:hintGoal1,resume:function(f){if(S.scene==="attic"&&f.facePut&&!f.headTurned)turnHead(f)},
  bg:bgCh1,tint:tintCh1,entered:enteredCh1,moved:moveSnd1,
  viewAlias:function(v,f){
    if(v==="shrine"&&f.shrineOpen)return "shrineOpen";
    if(v==="lantern"&&!f.lanternOpen)return "lanternShut";
    if(v==="underbed"&&!f.boxOpen)return "underbedShut";
    if(v==="double")return f.facePut?(f.headTurned?"doubleTurnArt":"doubleFaceArt"):f.clothOff?"doubleBlankArt":"doubleCoverArt";
    return v;
  },
  views:{
    hallIncense:{art:"cu_hall_incense",html:incenseView,mount:incenseMount},
    cabLock:{art:"cu_cabinet_lock",html:cabLockView,mount:cabLockMount},
    cabInside:{art:"cu_cabinet_inside",html:cabInsideView},
    double:{art:"cu_double_cover",html:doubleView},
    doubleCoverArt:{art:"cu_double_cover"},doubleBlankArt:{art:"cu_double_blank"},doubleFaceArt:{art:"cu_double_face"},doubleTurnArt:{art:"cu_double_turn"},
    drawer:{art:"cu_drawer",html:drawerView},drawer2:{art:"cu_drawer2",html:function(){return ""}},
    lantern:{art:"cu_lantern_open",html:lanternView},lanternShut:{art:"bg_street",size:"330%",pos:"82% 23%"},
    powders:{art:"bg_shop_night",zoom:{k:2.2,x:34,y:75.5,ty:50},html:powdersView,mount:powdersMount},
    well:{art:"bg_courtyard_funeral",zoom:{k:2.5,x:23,y:80,ty:62},html:wellView,mount:wellMount},
    knot:{img:"assets/base/cu_shrine_closed.webp",html:knotView,mount:knotMount},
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
  blackSay(black1("op1","town1").concat(black1("op2","dusk"),black1("op3","enter"),black1("op4","town1")),function(){
    knockSequence(function(){
      f.invitationDropped=true;updateObjective();
      say(tale1("knock").concat(tale1("card",{"從門縫底下長進來":function(){renderHotspots()}})));
    });
  });
}
