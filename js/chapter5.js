"use strict";
/* ================= 第五章〈退帖〉（2026-12-29） =================
   台詞以 docs/第五章_心聲版逐句劇本.md 為準，長對話在 script5.js；標 [增] 的句子是接操作時補的，
   列在 docs/劇本修正清單.md。文件全文、提示、道具以 docs/第五章_新版規劃.md 為準。
   地點：前鋪 shop、帳中長街 bst、長街中段 bmid、紙藥鋪 bph、往渡口的路 broad、墨水的河 briver、
   陸家的船 bboat、帳房 boff、紙喜堂 bhall。
   這個檔案：共用、文件、提示、場景、開場到題 6、紙藥鋪。題 7～12 與結尾在 chapter5b.js。 */
var CH5N="程硯秋",XM5="白小滿";
function q5(){return lines(QH,Array.prototype.slice.call(arguments))}
function g5(){return lines(G,Array.prototype.slice.call(arguments))}
["bst","bmid","bph","broad","briver","bboat","boff","bhall"].forEach(function(k,i){SCENES[k]={img:"",name:["帳中長街","長街中段","紙藥鋪","往渡口的路","紙渡口","陸家的船","帳房","紙喜堂"][i]}});
(function(o){Object.keys(o).forEach(function(k){STORY_BG[k]=o[k]})})({sleep5:"story_seventh_sleep",shop5:"bg_shop_seventh",hand5:"cu_hand_paper",eve5:"bg_door_evening",guest5:"bg_shop_guests_door",door5:"bg_door_night",st5:"bg_book_street",stall5:"cu_tofu_stall",stallu5:"cu_tofu_stall_up",
  road5:"bg_book_road",roadt5:"bg_book_road_turned",wrist5:"cu_wrists",found5:"story_found_her",sit5:"story_boat_sit",river5:"bg_book_river_road",boat5:"bg_book_boat",back5:"cu_writer_back",mhand5:"story_mother_hand",off5:"bg_book_office_empty",wall5:"story_wall_open",hall5:"bg_paper_hall",halll5:"bg_paper_hall_light",
  vow5:"story_vow",hug5:"story_mother_hug",leave5:"story_leave_together",run5:"story_run_back",sun5:"bg_shop_sunrise",morn5:"bg_door_morning",step5:"story_step_out",bow5:"bg_shop_sunrise_bow",shut5:"story_card_shut",lift5:"story_card_lift",blank5:"story_card_blank"});

/* ---------------- 道具（最多同時 5 樣） ---------------- */
item2("roster5","救濟名冊","八個孩子的名冊。每一個名字後面，都空著一格。","item_roster","要他們自己寫。貼著自己家的門框，墨才留得住。",{doc:"d5roster"});
item2("lantern5","提燈","老掌櫃走夜路用的提燈，提把被手磨得發亮。","item_lantern","燈放低，斜著照，沒有墨的痕跡也看得見。");
item2("candy5","喜糖","白小滿送來的喜糖，紅紙包著。","item_wedding_candy","有人一直想吃糖。等事情都過去，再拿給它。");
item2("slip5","回條","六月廿二的回條，簽收那一格是空的。","item_torn_page","等的是蘇挽月的簽名。要有地方可以寫字。");
item2("charcoal5","炭條","用到只剩一根指頭長的炭條。","item_charcoal","刻下去的字，用它塗一塗，就拓得下來。");
item2("hairpin5","藥簪","三片藥草葉子的銀簪，是沈青蘅的。這條街上，只有它不是紙。","item_hairpin","下葬那天，是我插回她頭上的。");
function itemHints5(k,f){
  if(k==="roster5"&&f.wallOk)return "契紙的邊上，有八道斷掉的筆畫。靠上去看看。";
  if(k==="roster5"&&f.seven)return "還差最後一個。他的來處，在船上找。";
  if(k==="lantern5"&&f.wallOk)return "照契紙，看哪一層壓在哪一層上面。";
  if(k==="lantern5"&&f.seven&&!f.meOk)return "船板、刻痕，都可以照。";
  if(k==="lantern5"&&f.street)return "門縫裡的手、桌上的紙，都可以照。";
}

/* ---------------- 可讀文件 ---------------- */
DOCS.d5six={style:"letter",body:["~（最上面夾著一張小紙條，景行的字）","二七。三七。四七。五七。六七。","每次都是她睡著以後。","{紙灰一次比一次大。}我沒有跟她說。","","~（六張一樣大的白紙，每張寫滿同一個字：掌、櫃、七、七、開、帳。沒有寫日期）"]};
DOCS.d5rite={style:"manual",title:"開　帳",body:["掌櫃身故，七七夜開帳。戌時起，雞鳴三遍止。","","可以入帳的人：","　新掌櫃，持印入。","　舊證人，身故以後入。","　在冊之人，持冊入。一冊只領一人。","{同行者以一線相繫，隨在身後，算作一人。}","","帳中門戶，皆通本店大門。","舊證人在前，新掌櫃接筆，親口應承，帳即交割，舊證人放。","帳中有問，答「好」，亦作應承。","","具名須本人，須親筆。","未能具名者，由證人代保。<b>借的還了，代的還在。</b>","具名時，冊貼其來處，墨才留得住。名淡者，溯其初跡。","雞鳴三遍，帳門閉。"]};
var WIT5=[["周李氏","光緒十八年","新掌櫃應承，放"],["何阿蓮","宣統元年","放"],["陳祿","宣統元年","新掌櫃應承，放"],["方二","宣統元年","新掌櫃應承，放"],["白玉枝","民國三年","新掌櫃應承，放"],["沈青蘅","","（空著）"]];
/* 兩個人自己簽的名字：只看得出一個大、一個歪，不唸出來 */
var TWO5='<svg class="two5" viewBox="0 0 120 60"><g fill="none" stroke="#5a1c10" stroke-linecap="round"><path d="M8 14H56M32 5V54M12 32H54M18 46Q32 34 48 50M14 22L22 28M50 20L42 28" stroke-width="5"/><path d="M78 20L104 12M92 8L98 46M80 34L108 26M86 48L112 38M84 26L88 32" stroke-width="3.4"/></g></svg>';
DOCS.d5acc={style:"manual",title:"歷　代　帳",flip:"d5wit",body:ACC4.map(function(r,i){return (i===5?"　　（"+r[0]+"，"+r[1]+"）　":r[0]+"　"+r[1]+"　"+r[2]+"　")+r[3]+"　<b>"+r[4]+"</b>"}).concat(["民國三年　借 顧長生　證 沈青蘅　救八人"])};
DOCS.d5wit={style:"manual",title:"歷代證人",flip:"d5acc",body:WIT5.map(function(r,i){return r[0]+"　"+r[1]+"　"+(i===1?"<small>（擠著兩個名字）</small>":"")+r[2]})};
DOCS.d5visit={style:"manual",title:"訪問簿　程硯秋",body:["<b>桂花</b>　二十三歲　街口茶攤，自己蒸糕","娘說我那幾天只會討水。現在換我倒水給別人。","<b>石頭</b>　二十三歲　鐵匠","爹說那幾天，他只剩一隻手能做事。另一隻手抱著我。","<b>秀英</b>　二十二歲　裁縫","娘說她一直剪布，剪什麼都不知道。停下來就會哭。","<b>阿滿</b>　二十一歲　藥鋪學徒","娘說我嗓門大，樓下的客人都不敢上門。","<b>阿桃</b>　二十四歲　豆腐攤","娘說我是半夜醒的。隔壁剛開始磨豆子。{從那天起，我都在那個時候起來。}","<b>阿弟</b>　二十歲　郵差","問了三次，都說改天。","<b>陸景行</b>　二十歲　生記","（空著）他說他沒有什麼好說的。"]};
DOCS.d5notes={style:"notice",body:["<b>米行樓上</b>　阿滿哭了一整夜，嗓門大得滿樓都聽見。求您先來！","<b>裁縫鋪</b>　秀英一直哭，一直喊熱。","<b>街口</b>　桂花哭著要水，喝了三碗。","<b>渡口邊</b>　阿弟踢被子，邊踢邊哭。","<b>打鐵鋪</b>　石頭哭一聲，要歇很久才有下一聲。","<b>北巷底</b>　阿桃昨夜還哭，今早不哭了。想是好些了。藥先給別人。","<b>渡口，陸家的船</b>　孩子小。昨夜還肯吮，今天嘴也不動了。大概是睏。不急。"]};
DOCS.d5road={style:"manual",title:"走夜路",body:DOCS.d4road.body.concat(["","~（沈青蘅抄的字）"])};
DOCS.d5book={style:"bill",title:"回條簿",body:["六月廿二　蘇宅　蘇挽月　信一封","　　　收件人簽：（空白）","七月一日　寄外埠　尋人信十二封","　　　寄件人：陸景行　郵資：免","八月一日　寄外埠　尋人信十二封","　　　寄件人：陸景行　郵資：免","九月一日　寄外埠　尋人信十二封","　　　寄件人：陸景行　郵資：免","","{沒有簽收的，就是還沒送到。}"]};
DOCS.d5seek={style:"notice",title:"尋　人",body:["蘇挽月　女　十八歲","六月廿二夜離家，左腕繫紅繩，左手小指根有一道舊疤。","見到的人，請到生記紙舖。","","~（背面，字寫得很用力，紙都快戳破了）","{六月廿二，信是我送的。當晚她就不見了。}"]};
DOCS.d5deck={style:"letter",body:["景行：","長生說，等你大了再告訴你。我看他是不會說的。","你爹出海，沒有回來。你的名字是他取的。說做人，要走大路。","你娘生著病，喝了一碗大人的藥，只為了餵你。","她是九月十七走的。走以前一直問，你今天哭了沒有。","{你哭了。我抱著你去的，她聽見了。}"]};
DOCS.d5cal={style:"calendar",body:["民國二十三年","#十一月","#三","星期六","","~舊曆九月廿七"]};
DOCS.d5letter={style:"letter",body:["~（她留給我的那封信，摺得最舊的一段）","","{我打結，左手先動。右手留到最後，因為要拿來逗你。}","你每次都只顧看我右手，活該學不會。"]};
/* 名冊：誰寫好了，看得出來 */
var KID5=[["程硯秋","q3"],["阿桃","q5"],["石頭","q4"],["阿滿","q4"],["秀英","q4"],["阿弟","q6"],["桂花","q4"],["陸景行","meOk"]];
function written5(f){return KID5.filter(function(a){return f[a[1]]}).length}
DOCS.d5roster={style:"manual",title:"望津鎮　時疫病童"};
Object.defineProperty(DOCS.d5roster,"body",{get:function(){
  var f=S.flags,o=KID5.map(function(a,i){
    return '<span class="nm4" style="opacity:'+(i===7&&!f.meOk?.26:.95)+'">'+a[0]+"</span>　"+(f[a[1]]?'<b class="own5 o'+i+'">'+a[0]+"</b>":'<span class="hole5"></span>')});
  if(f.seven)o.push("　　渡口，陸家的船。");
  if(f.tried)o.push("~（最後一行旁邊）九月十四　補。");
  o.push("","八人，皆於九月十六夜退熱。");
  return o;
}});

/* ---------------- 三級提示與目標句 ---------------- */
HINTS.c5a=["紙上除了字，還有別的印子。","紙灰一次比一次大。排好以後，把燈放低。","從一截小指排到整個手掌，再用提燈斜著照。"];
HINTS.c5b=["歷代證人裡，有一行和別人不一樣。","別人都是「新掌櫃應承，放」。誰不是？","翻開帳本第一頁，點何阿蓮那一行，再點格子裡的兩個名字。"];
HINTS.c5b2=["他們都在店裡。","把話說清楚，讓他們自己選。","點門邊的客人。"];                                                          /* [增] */
HINTS.c5b3=["帳本最後一頁，寫了誰可以進去。","名冊上有誰的名字？另一個人怎麼跟？","拿名冊，景行走前面，用同心結繫住挽月。"];
HINTS.c5b4=["格子旁邊，要寫的是另外兩個字。","兩個人一起握筆。","在空格上，順著筆畫描「不」和「替」。"];                                     /* [增] */
HINTS.c5c=["敲幾下，才是人？","看看哪隻手做過事。","敲兩下，名冊交給門檻下沾粉筆灰的手。"];
HINTS.c5d=["門裡是二十年前，手是現在。","便條寫了誰住哪裡，訪問簿寫了誰做什麼。","由左到右：阿滿、桂花、石頭、秀英。"];
HINTS.c5e=["她每天幾點起來？","木牌寫了幾更，更牌寫了幾點。","把紙鐘撥到兩點整。"];
HINTS.c5f=["他有一封信，一直沒有人簽收。","四張回條只有一張是真的。看日期、看收件人、看紙。","簽六月廿二、只寫「蘇挽月」、照燈沒有格線的那張。"];
HINTS.c5go=["路已經長出來了。","長街的盡頭，原本是白的地方。","點長街中段盡頭的路。"];                                                       /* [增] */
HINTS.c5g=["想想她怎麼打結。","左手先動，右手留到最後。結沒有動的，不是她。","跟、停、停、跟、跟。改好，再按「往前走」。"];
HINTS.c5h=["船裡不只一個地方有他的名字。要找最早的。","比日子。看哪個名字在油底下，哪個在油上面。","翻過搖籃，拿炭條點搖籃底的字。"];
HINTS.c5h2=["筆已經在他手邊了。","他自己寫。只是一個人會抖。","點景行的手，再點挽月的手，順著筆畫描。"];
HINTS.c5go2=["河退了。","順著大路走。","點河底露出來的那條路。"];                                                                          /* [增] */
HINTS.c5i=["她們說的話，妳聽過沒有？","學話的，一個字也不會改。別說好。","把藥簪給坐著的那一個。"];
HINTS.c5i2=["有人在牆的另一邊。","讓娘自己過去。","點沈青蘅，再把她的手沿著紙縫往下拖。"];                                                    /* [增] */
HINTS.c5j=["用燈照，看哪一層壓在最上面。","最後蓋的先拿掉。誰做的，誰收。","名冊先靠上去。顧長生收印，沈青蘅劃自己的名字，顧長生再劃「見證人」。"];
HINTS.c5k=["那天為什麼沒有辦成？","日子、退婚書、客人。師傅懷裡有一張紙。","撕月份牌到十月六日。請沈青蘅去找顧長生。開店門。最後請景行點喜偶的眼睛。"];
HINTS.c5k2=["眼睛亮了，還差名字。","挽月來叫。拜的時候，師傅先。","點蘇挽月，再點顧長生，最後點沈青蘅。"];
HINTS.c5l0=["天亮了，有人在外面。","敲了兩下。","點店門。"];                                                                                 /* [增] */
HINTS.c5l=["一步一步來，沒有錯的。","先用空筆走一遍。","研硃砂、空筆、寫名、月份牌翻到十二月六日、翻面、貼上店門。"];
HINTS.c5m=["有人伸著手。","它一直想要的東西，在身上。","選喜糖，點櫃檯上的紙人小孩。"];                                                       /* [增] */
function current5(f){
  if(f.stuck)return "c5m";if(f.doorOk)return "c5l";if(f.dawn)return "c5l0";
  if(f.q10)return f.eyes?"c5k2":"c5k";if(f.wallOk)return "c5j";if(f.pinOk)return "c5i2";if(f.offIn)return "c5i";
  if(f.meOk)return "c5go2";if(f.pullOk)return f.rubOk?"c5h2":"c5h";if(f.roadIn)return "c5g";if(f.seven)return "c5go";
  if(!f.sixOk)return "c5a";if(!f.witOk)return "c5b";if(!f.asked)return "c5b2";if(!f.inOk)return "c5b3";if(!f.noOk)return "c5b4";
  if(!f.q3)return "c5c";
  if(S.scene==="bst"&&!f.q5)return "c5e";
  if(S.view==="c5bag"||S.view==="c5table"||f.bag&&!f.q6)return "c5f";
  return !f.q4?"c5d":!f.q5?"c5e":"c5f";
}
function goal5(f){
  if(f.stuck)return has("candy5")?"它伸著手。":"";
  if(f.doorOk)return "寫一張我們自己的。";
  if(f.dawn)return "天亮了。去開門。";
  if(f.bye)return "";
  if(f.q10)return f.called?"吉時到了。":f.eyes?"還沒有人叫他們的名字。":"日子沒有過。缺了什麼，補起來。";
  if(f.wallOk)return "契是怎麼寫上去的，就怎麼退掉。";
  if(f.pinOk)return "兩下，是人。牆後面是誰？";
  if(f.offIn)return "兩個人，都是娘的聲音。";
  if(f.meOk)return "八個，都寫了。去接她。";
  if(f.pullOk)return f.rubOk?"這一次，自己寫。":f.tried?"他的名字，最早寫在哪裡？":"名冊只剩最後一行。";
  if(f.seven)return "只剩景行。去渡口，陸家的船。";
  if(f.q3)return "一家一家來。別答應任何一句話。";
  if(f.street)return "找到他們的門。";
  if(f.knotOk)return "它要我們答應。我們自己寫。";
  if(f.asked)return "我不能當掌櫃。那誰可以帶我進去？";
  if(f.witOk)return "叫他們自己寫。先問他們肯不肯。";
  if(f.sixOk)return "「他們」是誰？帳本裡，有沒有人這樣出來過？";
  return "他藏了六張紙。先看清楚，上面寫了什麼。";
}

/* ---------------- 走動 ---------------- */
var PATH5={shop:[],bst:[],bmid:["bst"],bph:["bst"],broad:[],briver:[],bboat:[],boff:[],bhall:[]};
function go5(id){S.history=PATH5[id].map(function(s){return {scene:s,view:null}});goScene(id)}
/* 近照做完了，直接回到大場景 */
function out5(){S.view=null;S.history=PATH5[S.scene].map(function(s){return {scene:s,view:null}});hideCloseup();renderHotspots();renderProgress();updateObjective()}
function view5(v){dropSel1();enterCloseup(v)}
function pick5(k,x,y,cb){var p=picPos(x,y);takeIntoInventory(k,1,p.x,p.y,cb)}
function bg5(s,f){
  return art({shop:f.dawn?"bg_shop_sunrise":f.q2?"bg_shop_guests_door":"bg_shop_guests",bst:"bg_book_street",bmid:"bg_book_street_mid",bph:"bg_book_pharmacy",broad:f.turned?"bg_book_road_turned":"bg_book_road",
    briver:f.meOk?"bg_book_river_road":"bg_book_river",bboat:"bg_book_boat",boff:f.pinOk?"bg_book_office_empty":"bg_book_office",bhall:f.guests?"bg_paper_hall_light":"bg_paper_hall"}[s]);
}
function entered5(){
  var f=S.flags,s=S.scene;if(S.view)return;
  if(s==="bst"&&!f.in_st){f.in_st=true;say(tale5("street"));return}
  if(s==="bph"&&!f.in_ph){f.in_ph=true;say(tale5("ph"));return}
  if((s==="bmid"||s==="bst")&&f.seven&&S.pov!=="jingxing")setPov("jingxing");
  if(s==="broad"&&!f.roadIn){road5();return}
  if(s==="boff"&&!f.offIn){office5();return}
}

/* ================= 圖案 ================= */
/* 暫時亮著的燈：門外台階上八盞，亮了 n 盞 */
var LX5=[16,25.7,35.3,45,54.7,64.3,74];
function lampOver5(n,all){
  var o=[];for(var i=0;i<Math.min(7,n);i++)o.push([FIRE4,LX5[i],68,13,9]);
  if(all)o.push([FIRE4,86,60,18,12]);
  return o;
}
function lampShow5(n,all,cb){S.busy=true;blackSay([["","","door5",{over:lampOver5(n-1),lock:900,auto:900}],["","","door5",{over:lampOver5(n,all),snd:strikeSnd,lock:1500,auto:1900}]],function(){S.busy=false;cb()})}
function plate5(t){return '<b class="plate5">'+t+"</b>"}
function cough5(n){for(var i=0;i<(n||1);i++)setTimeout(coughSnd,i*900)}
/* 用燈看一隻手 */
function look5(key,t,cb){tone(300,.4,"sine",.04,240);zoom3(artImg(key)+'<p class="cap5">'+t+"</p>","hand5","",cb)}

/* ---------------- 描字：順著淡淡的字描，停了可以接著描 ----------------
   o：{k 存檔代號, chars, at(i) 回傳 [x,y,寬], step(i,最後一個？,接著做), lock() 回傳 true 時不能描, light 底是深色} */
function traceHtml5(f,o){
  var h="",n=(f.tn5||{})[o.k]||0;
  for(var i=0;i<o.chars.length;i++){
    var p=o.at(i),w=p[2],ht=w*.5625;
    if(i<n)h+=ci1('<div class="done5'+(o.light?" lt5":"")+'">'+o.chars[i]+"</div>",p[0],p[1],w,ht,"flat3");
    else if(i===n)h+=ci1('<canvas class="tr4 tr5'+(o.light?" lt5":"")+'" tabindex="0" role="img" aria-label="順著筆畫描，'+o.chars[i]+'"></canvas>',p[0],p[1],w,ht);
  }
  return h;
}
function traceMount5(box,f,o){
  var cv=box.querySelector(".tr5");if(!cv)return;
  var T=f.tn5=f.tn5||{},P=f.tr5=f.tr5||{},n=T[o.k]||0,W=cv.width=cv.height=Math.max(80,Math.round(cv.clientWidth*2)),x=cv.getContext("2d"),pts=P[o.k]=P[o.k]||[],down=false,R=.08,pv=null;
  var g=document.createElement("canvas"),q=g.getContext("2d",{willReadFrequently:true}),ink=document.createElement("canvas"),k=ink.getContext("2d");g.width=g.height=ink.width=ink.height=W;
  q.font="900 "+W*.86+"px "+getComputedStyle($("phone")).fontFamily;q.textAlign="center";q.textBaseline="middle";q.fillStyle=o.light?"#ffe9c8":"#000";q.fillText(o.chars[n],W/2,W*.52);
  var d=q.getImageData(0,0,W,W).data,cells=[],st=Math.round(W/22);
  for(var yy=st>>1;yy<W;yy+=st)for(var xx=st>>1;xx<W;xx+=st)if(d[(yy*W+xx)*4+3]>140)cells.push([xx/W,yy/W]);
  function left(){return cells.filter(function(c){return !pts.some(function(p){return Math.hypot(p[0]-c[0],p[1]-c[1])<R})})}
  function draw(all){
    x.clearRect(0,0,W,W);x.globalAlpha=.3;x.drawImage(g,0,0);x.globalAlpha=1;
    k.globalCompositeOperation="source-over";k.clearRect(0,0,W,W);k.fillStyle=o.ink||(o.light?"#e2231a":"#150906");
    if(all)k.fillRect(0,0,W,W);else pts.forEach(function(p){k.beginPath();k.arc(p[0]*W,p[1]*W,R*W,0,7);k.fill()});
    k.globalCompositeOperation="destination-in";k.drawImage(g,0,0);x.drawImage(ink,0,0);
  }
  function add(a,b){
    var l=pts[pts.length-1];if(l&&Math.hypot(l[0]-a,l[1]-b)<.022)return;
    pts.push([+a.toFixed(3),+b.toFixed(3)]);draw();if(left().length<=cells.length*.1)finish();
  }
  function finish(){
    down=false;var last=n===o.chars.length-1;T[o.k]=n+1;P[o.k]=[];draw(true);autosave(true);tone(300,.5,"sine",.05,190);
    after3(500,function(){renderCloseupItems();o.step(n,last)});
  }
  function can(){return S&&!S.busy&&cv.isConnected&&!(o.lock&&o.lock())}
  function at(e){var r=cv.getBoundingClientRect();return [(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height]}
  cv.addEventListener("pointerdown",function(e){if(!can())return;audio();down=true;pv=at(e);try{cv.setPointerCapture(e.pointerId)}catch(z){}add(pv[0],pv[1]);e.preventDefault()});
  cv.addEventListener("pointermove",function(e){
    if(!down||!can())return;var p=at(e),s=Math.max(1,Math.ceil(Math.hypot(p[0]-pv[0],p[1]-pv[1])/.045)),o2=pv;pv=p;
    for(var i=1;i<=s&&down;i++)add(o2[0]+(p[0]-o2[0])*i/s,o2[1]+(p[1]-o2[1])*i/s);
  });
  ["pointerup","pointercancel"].forEach(function(t){cv.addEventListener(t,function(){down=false})});
  cv.addEventListener("keydown",function(e){if((e.key!=="Enter"&&e.key!==" ")||!can())return;e.preventDefault();e.stopPropagation();left().slice(0,16).forEach(function(c){if(can())add(c[0],c[1])})});
  draw();
}
/* ---------------- 沿著一條直線往下拖：f[k] 是 0～100，停了可以接著拖；點一下前進一段 ---------------- */
function slidePos5(o,y){var p=fr1(o.x,o.y0+(o.y1-o.y0)*y/100,o.w,o.h);return "left:"+p[0]+"%;top:"+p[1]+"%;width:"+p[2]+"%;height:"+p[3]+"%"}
function slideHtml5(f,o){
  var y=f[o.k]||0;
  return ci1('<div class="slln5 '+(o.cls||"")+'"><i style="height:'+y+'%"></i></div>',o.x,(o.y0+o.y1)/2,4,o.y1-o.y0,"flat3")+(y>=100?"":'<button class="bp sl5" aria-label="'+o.label+'" style="'+slidePos5(o,y)+'">'+o.html+"</button>");
}
function slideMount5(box,f,o){
  var el=box.querySelector(".sl5"),ln=box.querySelector(".slln5"),st=null;if(!el)return;
  function can(){return S&&!S.busy&&el.isConnected&&(f[o.k]||0)<100}
  function set(y){
    var b=f[o.k]||0;y=Math.min(100,y);if(y<=b)return;if(Math.floor(y/9)>Math.floor(b/9))(o.tick||paperSnd)();
    f[o.k]=y;el.style.cssText=slidePos5(o,y);ln.firstChild.style.height=y+"%";if(o.move)o.move(y);
    if(y>=100){st=null;autosave(true);after3(400,function(){renderCloseupItems();o.done()})}
  }
  el.addEventListener("pointerdown",function(e){if(!can())return;audio();st={y:e.clientY,b:f[o.k]||0,m:false};try{el.setPointerCapture(e.pointerId)}catch(z){}e.preventDefault()});
  el.addEventListener("pointermove",function(e){if(!st||!can())return;var dy=e.clientY-st.y;if(Math.abs(dy)<6&&!st.m)return;st.m=true;set(st.b+dy/ln.getBoundingClientRect().height*100)});
  el.addEventListener("pointerup",function(){if(st&&!st.m&&can())set((f[o.k]||0)+17);st=null});
  el.addEventListener("pointercancel",function(){st=null});
  el.addEventListener("click",function(e){if(e.detail===0&&can())set((f[o.k]||0)+17)});
}

/* ================= 場景裡的物件 ================= */
var LEDG5='<svg viewBox="0 0 200 60" preserveAspectRatio="none"><path d="M4 14L98 6L100 50L10 56Z" fill="#d9c99c" stroke="#2a1a0c" stroke-width="3"/><path d="M98 6L194 12L192 54L100 50Z" fill="#e3d5ad" stroke="#2a1a0c" stroke-width="3"/><path d="M20 24L86 18M22 34L88 28M112 18L180 22M112 28L180 32M112 38L180 42" stroke="#7a6238" stroke-width="2"/></svg>';
var WET5='<svg viewBox="0 0 60 60"><path d="M10 34Q30 6 50 30Q58 52 30 54Q4 54 10 34Z" fill="#050201" opacity=".8"/></svg>';
/* 只畫了一半的房子：屋頂少一邊，門只有半扇 */
var HALF5='<svg viewBox="0 0 100 100" fill="none" stroke="#1c1008" stroke-width="2.6" stroke-linecap="round" opacity=".72"><path d="M4 40Q30 32 48 10Q56 22 66 29M10 38V92M10 92H52M16 45Q34 41 54 41M30 92V54H46M46 54V78M46 84V87M34 60V88M40 60V82M66 41V56M66 62V66M18 52V86"/></svg>';
function items5(f){return (ITEMS5[S.scene]||function(){return ""})(f)}
var ITEMS5={
  shop:function(f){
    if(f.dawn)return dawnItems5(f);
    var h=si3(LEDG5,22,f.q2?52.5:53,22,5.4,"flat3");
    if(f.sixOk||f.q2)h+=si3('<i class="rosb4 on4"></i>',6,57,9,3.2,"flat3");else h+=si3(artImg("item_lantern"),5,40,11,8,"");
    h+=si3(artImg("scene_kid_candy"),84,63,9,13,"");
    if(!f.q2)h+=si3(DRAWER4,10,91.5,14,4,"flat3");
    if(f.q2)h+=sign4("最後一頁",15,57)+sign4("第一頁",34,57);
    return h;
  },
  bst:function(f){
    var h=si3(paper4("走<br>夜<br>路","road4"),87,45,9,9,"flat3")+si3('<b class="stone5">開帳</b>',11,71,9,9,"flat3");
    h+=si3(plate5(f.q3?CH5N:"　"),17,33.5,11,2.6,"flat3")+(f.q3?si3(FIRE4,18,48,5,9,"glowbox"):"");
    h+=si3(plate5(f.q5?"阿桃":"　"),74,45,8,2.2,"flat3");
    h+=si3(artImg("scene_bookman"),92,60,13,19,"dim5");
    return h+sign4("紙藥鋪",38,55)+sign4("往前走",53,66)+si3(paper4("四更起磨","tag4b"),80,81.5,11,3,"flat3");
  },
  bmid:function(f){
    var h=[["阿滿",16.5,36],["桂花",35.5,43.5],["石頭",70.5,44.5],["秀英",84.5,36]].map(function(a){return si3(plate5(f.q4?a[0]:"　"),a[1],a[2],9,2.4,"flat3")}).join("");
    h+=si3(plate5(f.q6?"阿弟":"　"),47,49.4,8,2,"flat3")+sign4("回街口",50,84)+si3(HALF5,65,22,18,12,"flat3");
    if(f.seven)h+=si3('<i class="way5"></i>',54,37,14,18,"flat3")+sign4("往渡口",54,45);
    return h;
  },
  bph:function(f){
    var h=si3('<div class="nails4 five5"><i></i><i></i><i></i><i></i><i></i></div>',18.5,38,6.5,20,"flat3");
    if(!f.pin)h+=si3(artImg("item_hairpin"),38,59.2,13,6,"take");
    return h+sign4("回長街",17,78);
  },
  broad:function(){return ""},
  briver:function(){return ""},
  bboat:function(f){return boatItems5(f)},
  boff:function(f){return offItems5(f)},
  bhall:function(f){return hallItems5(f)}
};

/* ================= 熱區 ================= */
function hotspots5(f){(HS5[S.scene]||function(){})(f)}
var HS5={
  shop:function(f){
    if(f.dawn){hsDawn5(f);return}
    hs3(80,35,"架上的紙人",tell5("dolls"),30,24);
    hs3(84,64,"紙人小孩",tell5("kid"),12,15);
    hs3(31,33,"月份牌",function(){dropSel1();openDoc("d5cal",function(){renderHotspots();say(seenT5("cal"))})},11,8);
    if(!f.q2){
      if(!f.sixOk)hs3(10,91,"顏料桌的抽屜",six5,24,8);
      hs3(24,84,"那杯茶",tell5("tea"),10,6);
      [["cheng",12,CH5N],["bai",19.5,XM5],["atao",31,"阿桃"],["gui",43,"桂花"],["shi",57,"石頭"],["aman",74,"阿滿"],["xiu",86,"秀英"]].forEach(function(a){hs3(a[1],a[0]==="bai"?47:46,a[2],tell5(a[0]),a[0]==="bai"?7:10,16)});
      hs3(50,62,"門口的七盞燈",tell5("lamps"),56,6);
      hs3(24,53,"櫃檯上的帳本",six5,20,7);   /* 點帳本也帶到那六張紙 */
      return;
    }
    hs3(15,53.5,"帳本最後一頁",last5,14,9);
    hs3(30,53.5,"帳本第一頁",first5,13,9);
    if(!has("roster5"))hs3(6,60,"救濟名冊",roster5,11,6);
    hs3(24,40,CH5N,cheng5,15,18);
    hs3(63,40,"門邊的客人",ask5,54,20);
  },
  bst:function(f){
    hs3(71,13,"紙月亮",tell5("moon"),20,12);
    hs3(9,26,"紙燈籠",tell5("lan"),16,11);
    hs3(87,45,"牆上的字",function(){dropSel1();openDoc("d5road",function(){renderHotspots();if(docRead("d5road")&&!(f.told||{}).walk)say(seenT5("walk"))})},18,18);
    hs3(11,72,"街口的紙碑",doc3("d5rite"),18,20);
    if(!f.q5)hs3(52,23,"街口的紙鐘",clock5,16,18);
    hs3(18,49,f.q3?"程硯秋的門":"第一扇門",function(){door5("d1")},15,24);
    hs3(38,45,"紙藥鋪",function(){dropSel1();go5("bph")},13,20);
    if(!f.q5)hs3(74,54,"豆腐攤後面的門",function(){door5("tao")},11,15);
    if(!f.q5)hs3(84,72,"豆腐攤",stall5,28,14);
    hs3(54,64,"長街，往前走",function(){dropSel1();if(!f.q3&&!f.d1on){say(w2("一家一家來。先敲這一扇。"));return}go5("bmid")},20,22);   /* [增] */
  },
  bmid:function(f){
    if(!f.q4)[["第一扇門",17,56,17,45],["第二扇門",36,56.5,10,29],["第三扇門",70.5,55.5,10,27],["第四扇門",87,56,17,45]].forEach(function(a){hs3(a[1],a[2],f.q4?["阿滿","桂花","石頭","秀英"][["第一扇門","第二扇門","第三扇門","第四扇門"].indexOf(a[0])]+"的門":a[0],function(){door5("four")},a[3],a[4])});
    if(!f.q6)hs3(47,55,"巷底的小門",function(){door5("di")},10,14);
    hs3(53,38,"往渡口的路",way5,16,20);
    hs3(65,22,"沒寫完的房子",tell5("house"),19,13);
    hs3(50,78,"回街口",function(){dropSel1();go5("bst")},34,14);
  },
  bph:function(f){
    hs3(62,42,"百子櫃",tell5("ph0"),38,22);
    hs3(17,40,"門板上的便條",function(){dropSel1();openDoc("d5notes",function(){renderHotspots();if(docRead("d5notes")&&!(f.told||{}).notes)say(seenT5("notes"))})},20,30);
    if(!f.stove)hs3(86,74,"小泥爐",function(){dropSel1();f.stove=true;var t=f.told=f.told||{},a=t.stove;t.stove=1;say(a?tale5("stove",null,"「結從心起",TALE5.stove.length-1):tale5("stove"),back5)},22,18);
    if(!f.pin)hs3(38,59,"櫃檯上的銀簪",pin5,24,9);
    hs3(17,78,"回長街",function(){dropSel1();go5("bst")},22,10);
  },
  broad:function(){},
  briver:function(f){riverHs5(f)},
  bboat:function(f){boatHs5(f)},
  boff:function(f){offHs5(f)},
  bhall:function(f){hallHs5(f)}
};
TALE5.ph0=[TALE5.ph[0]];

/* ================= 開場 ================= */
function open5(){
  blackSay(black5("op","shop5",{"筆尖擦過":{snd:function(){sand5(3)}},"她的左手沒有睡":{bg:"sleep5",snd:function(){sand5(3)}},"都是同一個字":{bg:"sleep5",over:[['<div class="same5">'+"帳帳帳帳".repeat(4)+"</div>",52,20,54,20]]},"我把茶放下":{bg:"shop5",snd:paperSnd},"從前只有小指是白的":{bg:"hand5"},"小指不夠用了":{bg:"shop5"}}),function(){
    blackSay(black5("opK","shop5",{"有人敲門":{snd:two5,lock:1300}}),function(){
      blackSay(black5("opD","eve5",{"天快黑了":{snd:doorOpenSnd},"石頭，打鐵的":{over:[[figs5("scene_shitou"),50,45,60,56]]},"他說完就低下頭":{over:null},"進來坐":{bg:"guest5"},"火柴一碰到":{snd:strikeSnd}}),function(){
        go5("shop");pick5("candy5",24,60,function(){renderHotspots();updateObjective()});
      });
    });
  });
}
function figs5(k){return '<div class="figs5">'+artImg(k)+"</div>"}
function sand5(n){for(var i=0;i<n;i++)setTimeout(function(){noiseBurst(.24,.1,3000)},i*520)}
function two5(){knockHit();setTimeout(knockHit,640)}

/* ================= 題 1：六張紙 ================= */
/* 正確順序：手印從小到大。A6[i]=[字, 空筆字, 手印大小] */
var A6=[["掌","叫",0],["櫃","他",1],["七","們",2],["七","自",3],["開","己",4],["帳","寫",5]];
var ASH5=["M50 78Q44 60 50 44Q58 60 56 78Z","M46 80Q40 52 48 26Q58 52 56 80Z","M40 80Q34 50 44 24L52 60L58 22Q64 52 60 80Z","M34 82Q26 52 36 30L46 56L46 14L56 54L62 20Q70 52 66 82Z","M26 88Q18 60 26 36L38 56L40 14L50 50L56 10L62 50L72 24Q78 60 72 88Z","M18 96Q8 64 14 42L28 60L28 16L40 52L46 4L54 50L66 12L68 58L90 46Q84 82 74 96Z"];
function ash5(i){return '<svg class="ash5" viewBox="0 0 100 100"><path d="'+ASH5[i]+'"/></svg>'}
function six5(){
  var f=S.flags;dropSel1();if(f.sixOk)return;
  if(f.sixSeen){view5("c5six");return}
  drawerSnd();openDoc("d5six",function(){
    f.sixSeen=true;f.six=[4,1,5,0,3,2];f.told=f.told||{};
    say(tale5("q1"),function(){view5("c5six")});
  });
}
function sx5(i){return [i%3*29+21,i<3?30:55]}
function sixView5(f){
  var h=ci1('<div class="base4">櫃檯上的六格，從右上排起</div>',50,14.5,70,4,"flat3");
  for(var i=0;i<6;i++){var p=[79-i%3*29,i<3?32:59];h+=tg1("s"+i,p[0],p[1],27,24,"第"+CN4[i+1]+"格","")}
  (f.six||[]).forEach(function(a,i){var p=[79-i%3*29,i<3?32:59];
    h+=pc1("p"+i,'<div class="six5'+(f.sixLit?" lit5":"")+'"><b>'+A6[a][0].repeat(6)+"</b>"+ash5(a)+(f.sixLit?"<em>"+A6[a][1]+"</em>":"")+"</div>",p[0],p[1],25,23,"寫滿「"+A6[a][0]+"」的紙，手印第"+["一小","二小","三小","三大","二大","最大"][a]+"的那張")});
  return h+(f.sixLit?ci1(artImg("item_lantern"),86,78,20,13,"flat3"):pc1("lan",artImg("item_lantern"),50,80,22,14,"提燈，斜著照"));
}
function sixMount5(box,f){
  wirePieces(box,function(p,t){
    dropSel1();if(f.sixLit||!p||!t)return;
    if(p==="lan"){lamp6();return}
    if(t==="lan"){lamp6();return}
    var a=+p.slice(1),b=+t.slice(1),v=f.six[a];f.six[a]=f.six[b];f.six[b]=v;paperSnd();renderCloseupItems();autosave(true);
    if(six6(f)&&!f.sixRow){f.sixRow=true;say(tale5("sixRow"))}
  },{swap:true});
  function lamp6(){
    if(!six6(f)){
      box.classList.add("dim6");tone(260,.5,"sine",.05,180);
      after3(800,function(){box.classList.remove("dim6");say(miss2("six",j2("斷掉了。"),w2("看手。我的手，是怎麼白上來的？")))});return;
    }
    f.sixLit=true;f.sixRow=true;creakSnd();renderCloseupItems();
    after3(1300,function(){
      say(tale5("ans1"),function(){
        f.sixOk=true;out5();pick5("lantern5",50,60,q2_5);
      });
    });
  }
}
TALE5.sixRow=["J這幾個字，我每張都看過。原來是要連著看的。"];
function six6(f){var a=f.six||[];return a.length===6&&a.every(function(v,i){return A6[v][0]===A6[i][0]&&A6[v][1]===A6[i][1]})}

/* ================= 題 2：誰可以進去 ================= */
function q2_5(){
  setPov("wanyue");
  say(tale5("q2",{"帳本自己翻開了":function(){[0,230,430,600,900].forEach(function(t){setTimeout(paperSnd,t)})},"客人都站了起來":function(){S.flags.q2=true;setSceneBg();renderHotspots();creakSnd();dropSnd()}}),function(){S.flags.q2=true;setSceneBg();renderHotspots();renderProgress();updateObjective()});
}
function last5(){
  var f=S.flags;dropSel1();
  if(f.inOk&&!f.noOk){view5("c5no");return}
  if(f.asked&&docRead("d5rite")){view5("c5in");return}
  openDoc("d5rite",function(){renderHotspots();if(docRead("d5rite")&&!(f.told||{}).rite)say(seenT5("rite"))});
}
function first5(){
  var f=S.flags;dropSel1();
  if(docRead("d5wit")&&!f.witOk){view5("c5wit");return}
  openDoc(f.witOk?"d5wit":"d5acc",function(){
    renderHotspots();if(f.witOk||!docRead("d5wit"))return;
    if(!(f.told||{}).wit)say(seenT5("wit"),function(){view5("c5wit")});else view5("c5wit");
  });
}
function roster5(){var f=S.flags;dropSel1();openDoc("d5roster",function(){if(!(f.told||{}).ros){say(seenT5("ros"));return}if(f.witOk&&!f.asked)askGo5()})}
function witView5(f){
  var h=ci1('<div class="base4">歷代證人</div>',50,24,40,4,"flat3");
  WIT5.forEach(function(r,i){h+=tg1("r"+i,50,31+i*7.6,74,7,r.join("，"),'<div class="acc4'+(f.witRow&&i===1?" hit4":"")+'"><b>'+r[0]+"　"+r[1]+"</b><span>"+(i===1?TWO5:"")+r[2]+"</span></div>")});
  if(f.witRow)h+=ci1('<div class="big5">'+TWO5+"</div>",50,55,66,24,"flat3")+tg1("two",50,55,66,24,"格子裡的兩個名字","");
  return h+benchBtn("acc","翻回歷代帳",50,80.5);
}
function witMount5(box,f){
  wirePieces(box,function(p,t){
    dropSel1();if(f.witOk)return;
    if(t==="two"){
      f.witOk=true;f.witRow=false;successSnd();out5();say(tale5("names"),function(){renderHotspots();updateObjective()});return;
    }
    var i=+t.slice(1);f.witRow=false;
    if(i===1){f.witRow=true;paperSnd();renderCloseupItems();return}
    renderCloseupItems();
    if(i===5){shakeEl('[data-target="r5"]');return}
    say(miss2("wit",w2("這一個，也是新掌櫃換出來的。"),j2("有一行，字不像是帳本寫的。")));
  });
  onAct(box,"acc",function(){dropSel1();openDoc("d5acc",renderHotspots)});
}
function cheng5(){var f=S.flags;dropSel1();
  if(!f.witOk){say(seenT5("cheng"));return}
  if(!f.asked){askGo5();return}
  var t=f.told=f.told||{},a=t.book;t.book=1;
  function rd(){openDoc("d5visit",function(){renderHotspots();if(!t.bookB){t.bookB=1;say(tale5("bookB"))}})}
  if(a)rd();else say(tale5("book"),rd);
}
function ask5(){var f=S.flags;dropSel1();if(!f.witOk){say(seenT5("ask0"));return}if(!f.asked){askGo5();return}toast("他們在等我們。")}   /* [增] */
TALE5.ask0=["n他們擠在門邊，沒有一個人坐得下來。"];                                                                                    /* [增] */
function askGo5(){
  var f=S.flags;
  say(tale5("ask",{"把食指上的針眼":threadSnd,"把自己那盞燈提了起來":dropSnd,"……留不住":function(){noiseBurst(.3,.1,1400)}}),function(){
    f.asked=true;pick5("roster5",12,58,function(){renderHotspots();updateObjective()});
  });
}
/* 何人入帳：持什麼、誰走前面、怎麼跟 */
var IN5=[["ros","名冊",function(){return artImg("item_roster")}],["ring","銅扳指",function(){return artImg("item_ring")}],["qing","「沈青蘅」",function(){return '<b class="slipn5">沈青蘅</b>'}],["jing","陸景行",function(){return face5("portrait_jingxing","景行")}],["wan","蘇挽月",function(){return face5("portrait_wanyue_paper","挽月")}],["knot","同心結",function(){return artImg("item_full_knot")}]];
var FPOS5={portrait_jingxing:"50% 6%",portrait_wanyue_paper:"50% 20%",portrait_wanyue:"50% 8%",portrait_gu_flower:"50% 12%",portrait_qing_book:"50% 19%",portrait_qing_free:"50% 19%"};
function face5(key,n){return '<div class="face5"><i style="background-image:url('+art(key)+");background-position:"+(FPOS5[key]||"50% 10%")+'"></i><b>'+n+"</b></div>"}
function inView5(f){
  var s=f.slot||{},h=ci1('<div class="base4">何人入帳？</div>',50,22,60,5,"flat3");
  [["持什麼",23],["誰走前面",50],["怎麼跟",77]].forEach(function(a,i){var v=IN5.filter(function(q){return q[0]===s[i]})[0];
    h+=ci1('<div class="cap4 cap5b">'+a[0]+"</div>",a[1],30,29,3.6,"flat3")+tg1("s"+i,a[1],41,24,17,a[0]+(v?"，"+v[1]+"，拿下來":"，空格"),'<div class="slot5">'+(v?v[2]():"")+"</div>")});
  IN5.forEach(function(q,i){if(s[0]!==q[0]&&s[1]!==q[0]&&s[2]!==q[0])h+=pc1(q[0],q[2](),23+i%3*27,59+(i>2?16:0),24,13,q[1])});
  return h+benchBtn("ok","寫上去",50,86);
}
function inMount5(box,f){
  wirePieces(box,function(p,t){
    dropSel1();if(f.inOk)return;var s=f.slot=f.slot||{},i=+t.slice(1),k=i;
    if(!p){if(s[i]){delete s[i];paperSnd();renderCloseupItems()}return}
    /* 人只能放在「誰走前面」，線只能放在「怎麼跟」，其他是拿在手上的 */
    var ok=(p==="jing"||p==="wan")?1:p==="knot"?2:0;
    if(ok!==k){shakeEl('[data-target="s'+k+'"]');return}
    s[k]=p;paperSnd();renderCloseupItems();
  });
  onAct(box,"ok",function(){
    dropSel1();var s=f.slot||{},m;if(f.inOk)return;
    if(!s[0]||!s[1]){[0,1].forEach(function(i){if(!s[i])shakeEl('[data-target="s'+i+'"]')});return}
    var hint=w2("我的名字，它只寫在一個地方。你的呢？");
    if(s[0]==="ring"){
      box.classList.add("ringwet5");after3(900,function(){box.classList.remove("ringwet5");
        m=f.miss=f.miss||{};m["in"]=(m["in"]||0)+1;failSnd();
        if(m["in"]%3===0){say(hint);return}
        if(s[1]==="wan"&&!f.ringSaid){f.ringSaid=true;say([n2("右手自己往那個空格靠過去。我用左手把它拉回來。")].concat(w2("這是它要的走法。")))}
        else say(w2("這是它要的走法。"));
      });return;
    }
    if(s[0]==="qing"){say(miss2("in",w2("證人要過世以後，才進得去。"),hint));return}
    if(s[1]==="wan"){say(miss2("in",j2("領路的，要是冊上的人。"),hint));return}
    if(s[2]!=="knot"){box.classList.add("bar5");after3(900,function(){box.classList.remove("bar5");say(miss2("in",j2("妳進不來。"),hint))});return}
    f.inOk=true;successSnd();S.view="c5knot";showCloseup("c5knot");renderHotspots();S.history=[];updateBack();
    say(tale5("knot1"));
  });
}
/* 她怎麼拉線：跟著拉一次 */
function strands5(id){return '<svg id="'+(id||"rope5")+'" class="rope5" viewBox="0 0 100 60" preserveAspectRatio="none"><path data-l d="M0 15Q50 50 100 41" /><path data-r d="M0 26Q50 63 100 52"/><g data-k><path d="M50 24Q34 14 40 32T52 36Q70 18 60 40T44 34"/></g></svg>'}
/* l、r：0 鬆 1 緊；x：手被帶往左右；k：結動多少；s：袖子被扯；p：右股彈動 */
function rope5(q,v){
  var a=q.querySelector("[data-l]"),b=q.querySelector("[data-r]"),g=q.querySelector("[data-k]"),l=v.l||0,r=v.r||0,p=v.p||0;
  a.setAttribute("d","M0 15Q50 "+(50-22*l)+" 100 41");b.setAttribute("d","M0 26Q50 "+(63-24*r+p*14)+" 100 52");
  a.setAttribute("class",l>.6?"hot5":"");b.setAttribute("class",r>.6?"hot5":"");
  g.setAttribute("transform","translate("+((v.k||0)*9+(v.x||0)*11)+" "+(9-(l+r)*2)+")");
}
/* 依時間點內插播放：frames=[[時間0～1,{…}],…] */
function playRope5(q,frames,ms,cb){
  var t0=performance.now(),f=S.flags;S.busy=true;
  function lerp(a,b,t){var o={};["l","r","x","k","p","s"].forEach(function(c){var A=a[c]||0,B=b[c]||0;o[c]=A+(B-A)*t});return o}
  function step(now){
    if(!S||S.flags!==f)return;if(!q.isConnected){S.busy=false;return}
    var t=Math.min(1,(now-t0)/ms),i=0;while(i<frames.length-2&&frames[i+1][0]<=t)i++;
    var a=frames[i],b=frames[i+1],v=lerp(a[1],b[1],Math.max(0,Math.min(1,(t-a[0])/(b[0]-a[0]||1))));
    rope5(q,v);if(q._sl)q._sl.style.transform="translateX("+v.s*22+"%) rotate("+v.s*7+"deg)";
    if(t<1)requestAnimationFrame(step);else{S.busy=false;if(cb)cb()}
  }
  requestAnimationFrame(step);
}
var REST5={l:0,r:0};
function knotView5(f){return ci1(strands5(),51,51,72,14,"flat3")+tg1("l",36,47.5,26,8,"左邊那一股","")+tg1("r",66,55.5,26,8,"右邊那一股","")+ci1('<b class="sign3">左</b>',51,41,7,3.4,"flat3")+ci1('<b class="sign3">右</b>',51,61.5,7,3.4,"flat3")+benchBtn("see","看她拉一次",50,75)}
function knotMount5(box,f){
  var q=box.querySelector(".rope5"),st=0;rope5(q,REST5);
  onAct(box,"see",function(){playRope5(q,PULL5[0],2200,function(){st=0;setTimeout(function(){if(q.isConnected)rope5(q,REST5)},400)})});
  wirePieces(box,function(p,t){
    dropSel1();
    if(t==="l"){st=1;threadSnd();rope5(q,{l:1});return}
    if(!st){shakeEl(".rope5");rope5(q,{r:1});setTimeout(function(){if(q.isConnected)rope5(q,REST5)},350);return}
    threadSnd();rope5(q,{l:1,r:1});
    after3(700,function(){
      f.knotOk=true;S.view="c5no";showCloseup("c5no");renderHotspots();S.history=[];updateBack();
      updateObjective();say(tale5("knot2"),function(){markPoint("寫「不替」以前");respGo5()});
    });
  });
}
function respGo5(){var f=S.flags;if(f.resp)return;f.resp=true;renderCloseupItems();say(tale5("resp",{"字很小，像有人":function(){murmur4("q","應承，證人即放。")}}),function(){f.respOk=true;renderCloseupItems()})}
/* 兩個人握同一支筆，寫「不替」 */
var NO5={k:"no",chars:"不替",at:function(i){return [25,32+i*18,30]},lock:function(){return !S.flags.respOk},step:function(i,last){if(!last)return;noDone5()}};
function noView5(f){
  var h=ci1('<div class="lname4 dark4">蘇挽月</div>',85,30,10,26,"flat3")+ci1('<div class="lname4 '+(f.noOk?"dry5":"wet5")+'">掌櫃</div>',75.5,26,11,18,"flat3")+(f.noOk?"":ci1('<div class="cell5"></div>',75.5,39,10,7,"flat3"));
  if(f.resp)h+=ci1('<div class="resp5">應承，證人即放。</div>',56,36,6,32,"flat3");
  return h+(f.knotOk?traceHtml5(f,NO5):"");
}
function noMount5(box,f){traceMount5(box,f,NO5)}
function noDone5(){
  var f=S.flags;f.noOk=true;renderCloseupItems();renderProgress();
  say(tale5("buti"),function(){
    blackSay(black5("enter","guest5",{"把景行那盞燈提起來":{bg:"door5"},"他們一個一個走出去":{over:[['<div class="sills5"><i></i><i></i><i></i><i></i><i></i><i></i><i class="no5"></i></div>',50,78,86,4]]},"門關上了":{bg:"shop5",snd:doorOpenSnd},"墨從帳頁裡":{over:[['<div class="flood5"></div>',50,50,130,130]],lock:900},"我在。別放手":{lock:500}}),function(){
      f.street=true;S.view=null;go5("bst");
    });
  });
}

/* ================= 帳中長街 ================= */
function stall5(){
  var f=S.flags;dropSel1();
  if(!f.stall){stallGo5();return}
  view5("c5stall");
}
function stallGo5(cb){
  var f=S.flags;f.stall=true;
  blackSay(black5("stall","stall5",{"它抬起頭來":{bg:"stallu5",lock:700,snd:function(){tone(90,.7,"sine",.1,60)}}}),function(){if(cb)cb();else view5("c5stall")});
}
function stallView5(f){
  return ci1(paper4("四更起磨<br>天亮賣完","tagb5"),82,71,17,10,"flat3")+tg1("tag",83,71,20,19,"攤子邊的木牌，四更起磨，天亮賣完","")+tg1("man",50,36,42,30,"攤子後面的紙人","")+
    (f.stallAsk?benchBtn("hot","熱的",30,82)+benchBtn("mute","不說話",70,82):"");
}
function stallMount5(box,f){
  wirePieces(box,function(p,t){dropSel1();if(t==="tag"){toast("四更起磨，天亮賣完");return}f.stallAsk=true;renderCloseupItems();say(tale5("stall",null,"妳是熱的還是冷的","是阿桃的聲音"))});
  onAct(box,"hot",function(){box.classList.add("crawl5");noiseBurst(.7,.16,2600);after3(1300,function(){box.classList.remove("crawl5");f.stallAsk=false;renderCloseupItems();say(w2("別答。"))})});
  onAct(box,"mute",function(){f.stallAsk=false;renderCloseupItems()});
}
function clock5(){
  var f=S.flags;dropSel1();if(f.clockH==null){f.clockH=11;f.clockM=9}
  if(f.taoOn&&!f.q5||(f.told||{}).clock)view5("c5clock");else say(seenT5("clock"),function(){view5("c5clock")});
}
function clockView5(f){
  var d=fr1(50.4,37.7,56,31.5);
  return '<div class="ckw5" style="left:'+d[0]+"%;top:"+d[1]+"%;width:"+d[2]+"%;height:"+d[3]+'%">'+clockDialHtml()+"</div>"+
    tg1("bell",56,69,34,14,"鐘錘，報時","")+ci1('<b class="sign3">報時</b>',65,70,13,3.2,"flat3")+ci1('<div class="watch5">一更八點　二更十點<br>三更十二點<br>四更兩點　五更四點</div>',50,81,56,10,"flat3");
}
function clockMount5(box,f){
  if(f.taoOn&&!f.q5)bindClockHands(function(){autosave()});
  else $("clockDial").addEventListener("pointerdown",function(){if(S.busy)return;say(f.q5?w2("時辰走過去了。"):tale5("clock",null,"這一夜"))});                    /* [增]：做完以後再撥 */
  wirePieces(box,function(p,t){
    dropSel1();if(!f.taoOn||f.q5){tone(330,.6,"triangle",.07,320);return}
    var h=f.clockH,m=f.clockM,n=m===0?(h||12):1;
    S.busy=true;for(var i=0;i<Math.min(n,12);i++)setTimeout(bell5,i*430);
    if(h===2&&m===0){after3(1500,taoOk5);return}
    var three=h===3&&m===0;if(three)setTimeout(function(){noiseBurst(.4,.5,500);tone(60,.5,"sine",.5,36)},1500);
    after3(Math.min(n,12)*430+(three?1500:700),function(){
      f.clockH=11;f.clockM=9;renderCloseupItems();
      say(miss2("clock",three?j2("……三下。"):[n2("街上的紙人全抬起頭看鐘，又低下去。")],lines("阿桃（門後）",["我記時辰，沒有記錯過。妳想想，我都幾點叫妳？"])));
    });
  });
}
function bell5(){tone(330,1.1,"triangle",.16,322);tone(660,.6,"sine",.05,650)}

/* ---------------- 敲門：停兩秒算敲完 ---------------- */
var kn5=0,knT5=null;
function door5(at){
  var f=S.flags;dropSel1();
  if(at==="tao"&&!f.stall){stallGo5(function(){go5("bst");door5(at)});return}
  if(at==="four"&&f.fourOn){view5("c5four");return}
  if(at==="di"&&f.bag){view5("c5di");return}
  f.at=at;clearTimeout(knT5);kn5=0;
  if(at==="d1"&&!f.d1on){f.d1on=true;view5("c5door");say(tale5("d1"));return}
  if(at!=="d1"&&!f.q3){say(w2("一家一家來。先敲街口那一扇。"));return}                                                                    /* [增] */
  view5("c5door");
}
function doorName5(f){return f.at==="d1"&&f.q3?CH5N:"　"}
function doorView5(f){
  var h=ci1(plate5(doorName5(f)),50,6.1,22,4.6,"flat3");
  if(f.at==="d1")h+=ci1('<div class="scale5"><i></i><small>兩歲</small></div>',17,58,12,6,"flat3");
  if(f.at==="d1"&&f.d1open&&!f.q3)
    return h+tg1("hs",50,38,40,34,"門縫裡的手",artImg("scene_hand_smooth"))+tg1("hc",50,75,34,20,"門檻下的手",'<div class="under5">'+artImg("scene_hand_chalk")+"</div>")+ci1('<b class="sign3">點手照燈；選名冊，再點手交過去</b>',50,65.5,74,3.4,"flat3");
  if(f.at==="tao"&&f.taoOn&&!f.q5)h+=tg1("slit",50,44,16,50,"門縫，往裡看","")+ci1('<b class="sign3">往裡看</b>',50,44,18,3.4,"flat3");
  return h+tg1("door",f.at==="tao"&&f.taoOn?28:50,47,f.at==="tao"&&f.taoOn?26:64,58,"門板，敲門","")+ci1('<b class="sign3">敲門</b>',f.at==="tao"&&f.taoOn?28:50,72,14,3.4,"flat3");
}
function doorMount5(box,f){
  wirePieces(box,function(p,t){
    var sel=S.selected;
    if(t==="hs"||t==="hc"){hand1_5(t,sel);return}
    dropSel1();
    if(t==="slit"){f.look="tofu";view5("c5room");if(!(f.told||{}).taoLook)say(seenT5("taoLook"));return}
    kn5++;knockHit();$("closeupBg").classList.remove("knk4");void $("closeupBg").offsetWidth;$("closeupBg").classList.add("knk4");
    clearTimeout(knT5);knT5=setTimeout(function(){if(!S||S.flags!==f||S.view!=="c5door"){kn5=0;return}if(S.busy){kn5=0;return}var n=kn5;kn5=0;judge5(n)},2000);
  });
}
TALE5.taoLook=["n一張小床，被子拱起來一塊，沒有動。隔著牆，有一座石磨，也沒有動。"];
function judge5(n){
  var f=S.flags,at=f.at;
  if(n===2){
    if(at==="d1"){
      if(f.q3){var t=f.told=f.told||{};if(t.visit)openDoc("d5visit",renderHotspots);else{t.visit=1;say(lines("程硯秋（門後）",["要查什麼，敲我這扇。"]),function(){openDoc("d5visit",renderHotspots)})}return}
      f.d1open=true;creakSnd();showCloseup("c5door");renderHotspots();say(tale5("d1hand"));return;
    }
    if(at==="four"){f.fourOn=true;creakSnd();S.view="c5four";showCloseup("c5four");renderHotspots();say(tale5("four"));return}
    if(at==="tao"){f.taoOn=true;creakSnd();showCloseup("c5door");renderHotspots();if((f.told||{}).tao)say(tale5("tao",null,"可是這扇門","她的聲音"));else say(seenT5("tao"));return}
    if(at==="di"){
      if(!f.di1){f.di1=true;creakSnd();say(tale5("di1"));return}
      f.bag=1;S.view="c5di";showCloseup("c5di");renderHotspots();dropSnd();say(tale5("di2"));return;
    }
  }
  if(n===3){S.busy=true;after3(2600,function(){coughSnd();if(!f.three5||(f.miss=f.miss||{}).kn5%3===2){f.three5=true;say(missK5(j2("……別敲三下。")))}else missK5([])});return}
  after3(700,function(){coughSnd();var l=missK5([]);if(l.length)say(l)});
}
function missK5(l){return miss2("kn5",l,w2("是人的敲法。師傅教過的。"))}
/* 題 3：兩隻手 */
function hand1_5(t,sel){
  var f=S.flags;
  if(sel==="roster5"){
    dropSel1();
    if(t==="hs"){
      paperSnd();$("closeupItems").classList.add("wetr5");after3(800,function(){$("closeupItems").classList.remove("wetr5");
        var m=miss2("h1",0,1);say(m?j2("程先生一整天都在寫黑板。"):j2("放手！").concat(f.pullB?[]:[n2("他一把抽了回來。")]));f.pullB=true});return;
    }
    f.q3=true;(f.told=f.told||{}).visit=1;successSnd();showCloseup("c5door");renderCloseupItems();
    say(tale5("d1ok"),function(){lampShow5(1,false,function(){out5();checkSeven5()})});return;
  }
  dropSel1();
  look5(t==="hs"?"scene_hand_smooth":"scene_hand_chalk",t==="hs"?"很白，濕的。指尖光光的，一條紋路也沒有。":"指腹上沾著白粉，虎口有一道洗不掉的紅墨水。");
}

/* ================= 題 4：認手 ================= */
var HAND5={burn:["scene_hand_burn","手背上好幾點舊燙疤。指甲縫是黑的，洗不掉的那種黑。"],needle:["scene_hand_needle","食指上全是小針眼。中指有一圈淺淺的凹痕。"],steam:["scene_hand_steam","手腕內側紅了一片，像是常常被熱氣燙到。袖口黏著一點糖。"],herb:["scene_hand_herb","指尖染成了黃褐色。指甲剪得很短，剪得很乾淨。"]};
var ROOM5=[["rice","窗戶很高，看下去是別人家的屋頂。地板縫裡卡著幾粒白白的東西。"],["tea","床邊放著三個空碗，疊在一起。窗子外面，就是街口的鐘。"],["smith","牆壁燻得好黑。床邊的水桶裡，泡著一把鐵鉗。"],["tailor","滿地都是碎布，每一塊都剪過，沒有一塊剪成東西。"]];
ROOM5.forEach(function(r){TALE5["rm_"+r[0]]=["n"+r[1]]});
TALE5.rmAll=["W床上都有個小小的影子。我不敢看太久。"];
var swT5=null;
function swpOff5(f){clearTimeout(swT5);swT5=setTimeout(function(){if(!S||S.flags!==f)return;f.swp=null;Array.prototype.forEach.call(document.querySelectorAll("#closeupItems .sq5.on5"),function(e){e.classList.remove("on5")})},900)}
function fx5(i){return 19+i*20.5}
function fourView5(f){
  var a=f.hands=f.hands||["burn","needle","steam","herb"],h=ci1('<div class="dkb5"></div>',50,50,130,130,"flat3");
  for(var i=0;i<4;i++){
    h+=ci1('<div class="dr5"></div>',fx5(i),34,20,40,"flat3")+tg1("t"+i,fx5(i),44,20,24,"第"+CN4[i+1]+"扇門","")+
      pc1("h"+i,artImg(HAND5[a[i]][0]),fx5(i),46,19,22,"第"+CN4[i+1]+"扇門縫裡的手")+
      tg1("r"+i,fx5(i),24,18.5,12,"第"+CN4[i+1]+"扇門縫，往裡看",'<b class="sign3 mid5">往裡看</b>')+
      tg1("l"+i,fx5(i),62.5,17,8.6,"用燈照第"+CN4[i+1]+"隻手",artImg("item_lantern"))+
      ci1('<div class="sq5'+(f.swp&&f.swp.indexOf(i)>=0?" on5":"")+'">'+FIRE4+"</div>",fx5(i),71,14,6,"flat3");
  }
  return h+tg1("mid",50,80.5,60,9,"四扇門中間，把名冊遞過去",'<div class="slot5 wide5">'+(has("roster5")?"名冊放這裡":"")+"</div>");
}
function fourMount5(box,f){
  wirePieces(box,function(p,t){
    var sel=S.selected;dropSel1();if(f.q4)return;
    if(t==="mid"){if(p){return}if(sel!=="roster5"){toast("先選名冊，再點這裡");return}giveFour5();return}
    if(p){
      var a=+p.slice(1),b=+t.slice(1),v=f.hands[a];if(t==="mid"||a===b)return;
      f.hands[a]=f.hands[b];f.hands[b]=v;f.swp=[a,b];steps4(4);renderCloseupItems();
      swpOff5(f);
      if(!f.swapped){f.swapped=true;say(lines("石頭（門後）",["借過。"]))}return;
    }
    var i=+t.slice(1),k=t.charAt(0);
    if(k==="r"){f.look=ROOM5[i][0];view5("c5room");var id="rm_"+f.look,first=!(f.told||{})[id];if(first){var ls=seenT5(id),o=f.told;if(ROOM5.every(function(r){return o["rm_"+r[0]]}))ls=ls.concat(tale5("rmAll"));say(ls)}return}
    if(k==="l"){look5(HAND5[f.hands[i]][0],HAND5[f.hands[i]][1]);return}
  },{swap:true});
}
function giveFour5(){
  var f=S.flags;
  if(f.hands.join()!=="herb,steam,burn,needle"){
    paperSnd();tight4();shakeEl('[data-target="mid"]');
    var ls=miss2("four",w2("有人坐錯了。"),w2("房間是二十年前的。手，是現在的。")),c=f.miss.four,g=["herb","steam","burn","needle"],i,j;
    /* 第六次起，每錯三次，有一個人自己換到對的門 */
    if(c>=6&&c%3===0){i=0;while(f.hands[i]===g[i])i++;j=f.hands.indexOf(g[i]);f.hands[j]=f.hands[i];f.hands[i]=g[i];f.swp=[i,j];steps4(4);renderCloseupItems();swpOff5(f);
      ls=lines(["阿滿","桂花","石頭","秀英"][i]+"（門後）",[["米味從那邊來的。我換過去。","我摸到三個碗。這間是我的。","有鐵味。我坐那邊。","碎布在那邊。……是我家。"][i]])}
    say(ls);return;
  }
  f.q4=true;successSnd();
  say(tale5("fourOk",{"門框震了一下":knockHit}),function(){lampShow5(written5(f),false,function(){out5();checkSeven5()})});
}
function roomArt5(f){return "cu_room_"+(f.look||"rice")}

/* ================= 題 5：阿桃的時辰（撥鐘在上面） ================= */
function taoOk5(){
  var f=S.flags;f.at="tao";S.view="c5door";S.history=[{scene:"bst",view:null}];showCloseup("c5door");renderHotspots();
  say(tale5("taoOk",{"石磨自己轉了起來":function(){noiseBurst(1.6,.12,420)},"一隻沾著豆渣的手":function(){creakSnd();$("closeupItems").insertAdjacentHTML("beforeend",ci1(artImg("scene_hand_bean"),50,44,40,36,"flat3"))}}),function(){
    f.q5=true;lampShow5(written5(f),false,function(){out5();checkSeven5()});
  });
}

/* ================= 題 6：沒有簽收的信 ================= */
function diView5(f){
  var h=ci1(plate5(f.q6?"阿弟":"　"),50,6.1,22,4.6,"flat3");
  if(!f.q6)h+=tg1("bag",38,77,36,18,"郵包",artImg("scene_mailbag"))+ci1('<div class="tb5"></div>',76,76,27,14,"flat3")+tg1("table",76,78.3,27,19,"門邊的紙桌","")+ci1('<b class="sign3">紙桌</b>',76,85.4,13,3.2,"flat3");
  return h;
}
function diMount5(box,f){
  wirePieces(box,function(p,t){
    var sel=S.selected;dropSel1();if(f.q6)return;
    if(t==="bag"){view5("c5bag");return}
    if(f.four6){view5("c5table");return}
    if(!(f.sBook&&f.sSeek&&f.sSlip)){say(w2("先看看包裡有什麼。"));return}                                                                 /* [增] */
    if(sel!=="slip5"){toast("先選回條，再點紙桌");return}
    take("slip5");f.four6=true;paperSnd();S.view="c5table";S.history.push({scene:"bmid",view:"c5di"});showCloseup("c5table");renderHotspots();say(tale5("table"));
  });
}
function bagView5(f){
  return ci1(artImg("scene_mailbag"),50,24,46,22,"flat3")+tg1("book",27,56,30,21,"回條簿",paper4("回條簿","man5"))+tg1("seek",50,62,24,20,"摺舊的尋人啟事",paper4("尋人","seek5"))+(f.sSlip?"":tg1("slip",76,57,28,15,"回條",'<div class="slp5"><b>回條</b></div>'));
}
function bagMount5(box,f){
  wirePieces(box,function(p,t){
    dropSel1();
    if(t==="book"){openDoc("d5book",function(){f.sBook=true;renderHotspots();if(docRead("d5book")&&!(f.told||{}).dbk)say(seenT5("dbk"))});return}
    if(t==="seek"){openDoc("d5seek",function(){f.sSeek=true;renderHotspots();if(!(f.told||{}).dfind)say(seenT5("dfind"))});return}
    f.sSlip=true;renderCloseupItems();pick5("slip5",76,57,function(){say(seenT5("dslip"))});
  });
}
var SLIP5=[["甲","六月廿二","蘇挽月","淡紅的直行格線浮出來。"],["乙","六月廿二","掌櫃　蘇挽月","沒有格線。「掌櫃」兩個字的墨還亮著。"],["丙","十一月三日","蘇挽月","沒有格線。日期是十一月三日。"],["丁","六月廿二","蘇挽月","沒有格線。日期六月廿二，收件人蘇挽月。"]];
var SORD5=[2,0,3,1];
function slipCard5(i,lit,big){var s=SLIP5[i];return '<div class="slp5'+(big?" big5s":"")+(lit?" lit5":"")+(lit&&i===0?" gr5":"")+(lit&&i===1?" wt5":"")+'"><b>回條</b><span>'+s[1]+"</span><span>收件人　<u>"+s[2]+"</u></span><span>簽收　□</span></div>"}
var newBall5=-1;   /* 剛縮起來的那一張 */
function tableView5(f){
  var L=!!f.tabL,g=f.gone6||[];
  return SORD5.map(function(i,n){var x=[42.5,75,31,66][n],y=[46,48,65,68][n];if(g.indexOf(i)>=0)return ci1('<i class="ball5'+(newBall5===i?" new5":"")+'"></i>',x,y,10,6,"flat3");
    return tg1("s"+i,x,y,32,18,"回條，"+SLIP5[i][1]+"，收件人"+SLIP5[i][2]+(L?"。"+SLIP5[i][3]:""),slipCard5(i,L))}).join("")+(L?ci1(artImg("item_lantern"),17,38,17,13,"flat3"):"")+benchBtn("lamp",L?"把燈拿開":"提燈照著",50,84);
}
function tableMount5(box,f){
  function lampT(){f.tabL=!f.tabL;creakSnd();renderCloseupItems()}
  onAct(box,"lamp",function(){dropSel1();lampT()});
  wirePieces(box,function(p,t){
    var sel=S.selected;dropSel1();if(f.q6)return;if(sel==="lantern5"){if(!f.tabL)lampT();return}
    var i=+t.slice(1);
    function card(lit){
      zoom3(slipCard5(i,lit,true),"slipz5",'<div class="row4">'+(lit?'<p class="cap5">'+SLIP5[i][3]+"</p>":"")+'<button class="choice-btn paper-strip" id="sSign">在這張簽名</button></div>');
      $("sSign").addEventListener("click",function(){clickSnd();closeModal();sign6(i)});
    }
    card(!!f.tabL);
  });
  function sign6(i){
    if(i!==3){
      box.classList.add("crawl5");noiseBurst(.6,.14,1500);after3(1200,function(){box.classList.remove("crawl5");
        var ls=miss2("slip",j2("不是這張。"),j2("紙要對，日子要對，名字也要對。")),c=f.miss.slip,g=f.gone6=f.gone6||[],x;
        /* 第六次起，每錯三次，有一張假的縮成紙團 */
        if(c>=6&&c%3===0){x=[0,1,2].filter(function(k){return g.indexOf(k)<0});if(x.length>1){g.push(x[0]);paperSnd();newBall5=x[0];renderCloseupItems();newBall5=-1}}
        say(ls)});return;
    }
    f.q6=true;successSnd();S.view="c5di";S.history=[{scene:"bst",view:null},{scene:"bmid",view:null}];showCloseup("c5di");renderHotspots();autosave(true);diEnd5();
  }
}
function diEnd5(){
    var f=S.flags;
    say(tale5("diOk",{"我把回條從門底下":paperSnd,"腳步聲走遠了":function(){steps4(4,true)},"外面傳來很急的跑步聲":function(){steps4(7);setTimeout(function(){noiseBurst(.4,.3,1500);tone(1800,.5,"sine",.06,1700)},2200)},"敲得又輕又規矩":two5,"他寫得一筆一筆":function(){$("closeupItems").insertAdjacentHTML("beforeend",ci1(artImg("scene_hand_ink"),50,44,40,36,"flat3"))}}),function(){
      lampShow5(written5(f),false,function(){out5();checkSeven5()});
    });
}

/* ================= 紙藥鋪 ================= */
function pin5(){
  var f=S.flags;dropSel1();
  say(tale5("pin",{"涼的，重的":cupSnd}),function(){f.pin=true;renderHotspots();pick5("hairpin5",38,59,function(){renderHotspots();back5()})});
}
/* 景行要去渡口以前，陪她回藥鋪；兩樣都看過就回到路口 */
function back5(){
  var f=S.flags;renderHotspots();
  if(!f.detour||!f.pin||!f.stove)return;
  f.detour=false;setPov("jingxing");go5("bmid");
}
function checkSeven5(){
  var f=S.flags;autosave(true);
  if(f.seven||!(f.q3&&f.q4&&f.q5&&f.q6))return;
  f.seven=true;setPov("jingxing");
  if(S.scene!=="bmid")go5("bmid");
  say(tale5("seven",{"最後一聲咳嗽停了":coughSnd,"她把名冊翻開":paperSnd}),function(){noiseBurst(1,.08,1200);renderHotspots();renderProgress();updateObjective()});
}
function way5(){
  var f=S.flags;dropSel1();
  if(!f.seven){say(w2("還沒有路。先把人找齊。"));return}
  if(f.pin&&f.stove){go5("broad");return}
  var l=!f.in_ph?"等一下。那是我娘的藥鋪。":!f.pin?"等等。我想回去看看那座櫃檯。":"陪我回去一下。我想再看看那座爐子。";
  f.detour=true;setPov("wanyue");
  say(w2(l),function(){go5("bph")});
}
