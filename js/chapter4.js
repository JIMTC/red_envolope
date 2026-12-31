"use strict";
/* ================= 第四章〈借壽〉（2026-12-28 改版） =================
   台詞以 docs/第四章_心聲版逐句劇本.md 為準，長對話在 script4.js；標 [增] 的句子是接操作時補的，
   列在 docs/劇本修正清單.md。文件全文、提示、道具以 docs/第四章_新版規劃.md 為準。
   地點：前鋪 shop、老掌櫃的房間 old、天井 courtyard、後宅工作間 work、沈家藥鋪 ph、藥鋪後院 phy、
   陸家的船 boat、程家睡房 cheng、北巷 alley。
   這個檔案：共用、文件、提示、場景、開場到題 6。題 7～12 與結尾在 chapter4b.js。 */
var QH="沈青蘅",OLD4="老掌櫃",MOM4="程母",LU4="陸嬸",GS="顧長生（心聲）";
function g4(){return lines(G,Array.prototype.slice.call(arguments))}
function q4(){return lines(QH,Array.prototype.slice.call(arguments))}
function l4(){return lines(LU4,Array.prototype.slice.call(arguments))}

["old","work","ph","phy","boat","cheng","alley"].forEach(function(k,i){SCENES[k]={img:"",name:["老掌櫃的房間","後宅工作間","沈家藥鋪","藥鋪後院","陸家的船","程家睡房","北巷"][i]}});
(function(o){Object.keys(o).forEach(function(k){STORY_BG[k]=o[k]})})({twenty4:"story_twenty",queue4:"bg_pharmacy",yard4:"bg_pharmacy_yard",boat4:"bg_boat",drink4:"story_drink",cheng4:"bg_cheng_night",dawn4:"bg_cheng_dawn",
  rice4:"cu_door_rice",smith4:"cu_door_smith",tailor4:"cu_door_tailor",alley4:"bg_alley_doors",sign4:"story_sign_alone",court4:"bg_courtyard_lamps",eight4:"story_lamps_eight",leave4:"story_leave",shop4:"bg_shop_morning",hold4:"story_hold_baby",
  ring4:"story_ringman",mother4:"story_mother",led4:"cu_ledger",visit4:"story_first_visit",night4:"bg_shop_night",finger4:"cu_paper_finger",past4:"bg_shop_past"});

/* ---------------- 道具 ---------------- */
item2("medicine","藥包","三味藥包成的藥包，繩結是沈青蘅打的。一包只夠一個孩子，是孩子的份量。","item_medicine","脈案寫了，什麼樣的孩子最危險，什麼樣的孩子不能自己吃藥。");
item2("roster4","救濟名冊","沈青蘅親手記的名冊，病得最重的八個孩子，都在上面。","item_roster","墨越淡，孩子越危險。隨時可以翻開來看。",{doc:"d4roster"});
item2("adult4","大人份的藥","滿滿一碗，是大人的份量。碗是老掌櫃吃飯用的那一只。","item_adult_medicine","脈案寫了，未滿月的孩子怎麼吃藥。");
item2("box4","藥箱","沈青蘅的藥箱，騰空了。","item_medicine_box","要拿去工作間的東西，都收在裡面。手記寫了，哪些東西不能給紙人。");
Object.defineProperty(ITEMS.box4,"desc",{get:function(){var a=box4in();return "沈青蘅的藥箱，騰空了。"+(a.length?"裡面放著："+a.join("、")+"。":"裡面還沒有東西。")}});
item2("kid4","紙人小孩","穿著程硯秋的小汗衫，和他一樣高。臉上什麼都沒有。","scene_kid_shirt","帶回程家，放在床邊的小凳上。");
item2("lantern4","提燈","老掌櫃走夜路用的提燈，提把被手磨得發亮。","item_lantern","燈提低，不照人臉。夜路的規矩，寫在手記裡。");
item2("key4","小鑰匙","只有指甲那麼長的小鑰匙，還留著手心的溫度。","item_small_key","鎖孔只有米粒那麼大的，是哪一格？");
item2("ring4","銅扳指","歷代掌櫃傳下來的印，刻著一個「生」字。","item_ring","契成，掌櫃用印。");
item2("page4","帳本缺頁","從帳本撕下來的一頁，一邊是毛邊。","item_torn_page","再讀一次。念過的，和寫著的，一樣嗎？",{doc:"d4page",open:function(){if(S.flags.qing9&&!S.flags.omitOk)omit4();else openDoc("d4page")}});
item2("card4","喜帖","顧長生和沈青蘅的喜帖。背面，寫著另一張契。","item_couple_card","放在名冊旁邊，墨會變。放到門檻外呢？",{red:true,doc:"d4card"});
ITEM_FILES.ring4="item_ring";
function itemHints4(k,f){
  if(k==="medicine"&&f.d15)return "真的人，會說屋裡的事。學話的，只會還給你聽過的話。";
  if(k==="medicine"&&f.fed)return "他喝不了。要換一個人喝，也要換一份藥。";
  if(k==="roster4"&&f.d19)return "名冊的墨會當場變。東西一樣一樣拿開，看它濃不濃得回來。";
  if(k==="card4"&&f.houseOk)return "帳前不寫虛言。先寫好退婚書。";
}

/* ---------------- 可讀文件 ---------------- */
var KIDS4=["程硯秋","阿桃","石頭","阿滿","秀英","阿弟","桂花","陸景行"];
/* 每個名字現在還有多濃；st：剩幾筆（只有九月十六那一夜數得出來） */
function ink4(f){
  var a=[.95,.95,.95,.95,.95,.95,.95,.95],st=null,k;
  if(f.notesOk)a=[.42,.48,.52,.92,.9,.92,.92,.2];
  if(f.d16){
    st=[2,3,5,8,8,8,8,0];a=[.24,.32,.46,.66,.66,.7,.7,.1];
    if(f.lp)LAMP4.forEach(function(q,i){k=q[2];if(f.lp.lit[i]){a[k]=.96;st[k]=9}else{st[k]=stroke4(f.lp,i);a[k]=Math.max(.16,Math.min(.7,.1+st[k]*.08))}});
    if(f.eightOk){a[7]=.96;st=null}
  }
  if(f.d19){k=house4(f);a=a.map(function(){return k});st=null}
  return {a:a,st:st};
}
function tally4(n){var s="";for(var i=0;i<n;i++)s+='<path d="M'+(4+i*7)+' 3l2 13" />';return '<svg class="tally4" viewBox="0 0 64 20" aria-label="剩'+n+'筆">'+s+"</svg>"}
DOCS.d4roster={style:"manual",title:"望津鎮　時疫病童"};
Object.defineProperty(DOCS.d4roster,"body",{get:function(){
  var f=S.flags,k=ink4(f),r=["程硯秋　兩歲　　鎮東書塾後","阿桃　　　　　　北巷底","石頭　　三歲　　打鐵鋪","阿滿　　　　　　米行樓上","秀英　　　　　　裁縫鋪","阿弟　　　　　　渡口邊","桂花　　　　　　街口",f.chengIn?"陸景行　未滿月":"陸家的孩子"];
  var o=r.map(function(t,i){return '<span class="nm4" style="opacity:'+k.a[i]+'">'+t+"</span>"+(k.st&&i<3&&k.st[i]<9?tally4(k.st[i]):"")});
  if(f.rosDone)o.push("",'八人，皆於九月十六夜退熱。');
  return o;
}});
DOCS.d4card0={style:"invite",body:["新郎　顧長生","新娘　<b style=\"font-size:1.25em\">沈青蘅</b>","吉時　下月初六"]};
DOCS.d4card={style:"invite",body:["新郎　顧長生","新娘　<b style=\"font-size:1.25em\">沈青蘅</b>","吉時　下月初六","","~（背面有字）"]};
DOCS.d4bencao={style:"manual",title:"沈家本草圖",body:["#柴胡","根。皮紅褐，頂上一叢細毛。{掰開，氣味很淡。}退熱。","#前胡","根。皮黑褐，沒有毛。掰開香氣衝鼻。化痰。","#鉤藤","莖。節上生鉤，{兩鉤相對。}鎮驚。","#單鉤","莖。一節只一鉤。老了，沒有藥性。","#麥冬","塊根。兩頭尖，{小如棗核，芯抽得出來。}護心。","#天冬","塊根。長如手指，沒有芯。潤肺。","","入鍋：先退熱，次鎮驚，末護心。"]};
DOCS.d4rx={style:"bill",title:"沈家藥鋪",body:["大人份","柴胡、鉤藤、麥冬，各二錢"]};
DOCS.d4cal={style:"calendar",body:["民國三年","#九月","#十三","星期日","","~舊曆七月廿四"]};
DOCS.d4case={style:"letter",title:"小兒脈案",body:["熱在外，則啼。啼聲大，氣還足。","熱入裡，則啼聲斷。","{至於不啼，鬧的人家都來了，靜的人家還在等。}","","小兒用藥，大人之半。","{未滿月者，不受藥。母服，兒食其乳。}"]};
DOCS.d4board={style:"notice",body:["顧家老掌櫃","大人份","已送床邊"]};
DOCS.d4rxc={style:"bill",title:"沈家藥鋪"};
Object.defineProperty(DOCS.d4rxc,"body",{get:function(){var a=[hw3("q","程硯秋")+"　兩歲","柴胡　鉤藤　麥冬　各一錢","退熱、鎮驚、護心，按次序下。"];if(S.flags.shirtOff)a.push("{夜裡若不哭了，不是好了。立刻來敲門，幾更都行。}");return a.concat(["","民國三年九月",">"+hw3("q","青蘅")])}});
DOCS.d4kid={style:"manual",title:"老掌櫃的手記　替病",body:["紙人替病，只替一夜。天亮就燒。","身長與病人齊。差一寸，病認錯門。","病人貼身的汗衫，借它認路。","{病可以借它，命不可以借它。}","髮是命，臉是命，名字也是命。沾一樣，它就不肯還。","眼睛不點。","","~（頁邊，另一種墨）宣統二年，我多給了一樣。"]};
DOCS.d4road={style:"manual",title:"老掌櫃的手記　走夜路",body:["燈提低，不照人臉。","門敲兩下是人。敲三下的，{不許應，不許開。}","學話的，沒有自己的話。{只會學你們自己聽過的，一字不改，連聲氣也一樣。}","人在屋裡，會說屋裡的事。","遇上了，東西放門檻，退三步，不答話。它收了東西，就得放人。"]};
DOCS.d4page={style:"manual",title:"借　壽",body:["借者以己之壽，抵他人之命。","{救一人，折兩年半。}","滿期身故。頭七夜，由徒弟一名，拜堂抵還。","","買路錢三文，方得神龕之鑰。敬天地人三香，方開喜房之門。","堂上要有兩人。一人不到，所救之人，照數收回。","不可強拉。自願來拜，方可作數。","借者親還，須有身。","","見證者，簽名作保。身故以後，魂留帳中，直到下一任掌櫃<b>親口應承</b>，接帳。","","立契用舊紙。紙上須先有借者之名，臨時添寫，不作數。證者亦同。","隔紙照名，覆其舊跡。","","契成，掌櫃用印，親口應承。帳就在他手上。"]};
/* 少念的四個字：題 9 找到以前，從哪裡讀都不變紅 */
(function(b){Object.defineProperty(DOCS.d4page,"body",{get:function(){return S&&S.flags.omitOk?b.map(function(t){return t.replace("證者亦同。","{證者亦同。}")}):b}})})(DOCS.d4page.body);
var ACC4=[["光緒三年","借 周德","證 周李氏，其妻","救三人","收回"],["光緒十一年","借 顧守義","證 何阿蓮，鄰","救二人","俱存"],["光緒二十年","借 陳福","證 陳祿，其弟，同灶","救四人","收回"],["光緒卅一年","借 方大","證 方二，其弟，已分家","救一人","俱存"],["宣統二年","借 吳錦","證 白玉枝，未過門","救二人","俱存"],["隔年正月","白玉枝過門","","二人","收回"]];
DOCS.d4acc={style:"manual",title:"歷　代　帳"};
Object.defineProperty(DOCS.d4acc,"body",{get:function(){
  return ACC4.map(function(r,i){return (i===5?"　　（"+r[0]+"，"+r[1]+"）　":r[0]+"　"+r[1]+"　"+r[2]+"　")+r[3]+"　<b>"+r[4]+"</b>"}).concat(S.flags.signed?["民國三年　借 顧長生　證 沈青蘅　救八人"]:["","~（下面一行空著，摸起來是溫的）"]);
}});
DOCS.d4cover={style:"manual",body:["~（封面內側）","帳前不寫虛言。","{說了因，就有人追。定了期，就有人等。}"]};

/* ---------------- 三級提示與目標句 ---------------- */
HINTS.c4a=["喜帖還攤在桌上。","把它斜過來看看，再放下。","點桌上的喜帖，把帖子斜過來。"];                                    /* [增] */
HINTS.c4b=["抽屜被人倒錯了，看藥，別看字。","三味藥都在旁邊那一格。小孩用大人的一半。","前胡格的柴胡、單鉤格的鉤藤、天冬格的麥冬，各一錢，依序下鍋。"];
HINTS.c4c=["後院的脈案，寫了哭和不哭。","求得最急的，還有力氣。","陸家的船、北巷底、打鐵鋪。"];
HINTS.c4go=["她畫的路，貼在門邊。","點門邊的街圖。","點街圖上的渡口。"];                                                                /* [增] */
HINTS.c4d=["脈案寫了未滿月的孩子怎麼用藥。","要母親喝，要大人的份量。後院的留藥牌寫了哪裡有。","去老掌櫃的房間拿那碗藥，回船上給陸嬸。"];
HINTS.c4go2=["硯秋還在燒。","程家在鎮的最東邊。","點篷口回鎮上，在街圖上點程家。"];                                                        /* [增] */
HINTS.c4e=["手記寫了，哪些東西不能給紙人。","長度要現在量的，不是門框上的。","用紅繩量身長，藥箱只放紅繩和汗衫，回工作間扎紙人，不點眼睛。"];
HINTS.c4e2=["紙人扎好了。","它要坐在硯秋旁邊。","回程家，選紙人小孩，點床邊的小凳。"];                                                      /* [增] */
HINTS.c4f=["桌上有紙條，看看誰在呼吸。","呼吸在紙人身上。把借它的東西拿回來，先鬆沒抓著的那隻手。","兩邊放紙條，再脫汗衫：左袖、右袖、領口。"];
HINTS.c4light=["外面沒有月亮。","老掌櫃走夜路，都帶著一樣東西。","拿下牆上的提燈，再點門。"];                                             /* [增] */
HINTS.c4g=["門裡的話，你有沒有聽過？","真的人，會說屋裡的事。","阿滿、石頭交到手裡；秀英、阿桃放門檻，退三步，不答話。"];
HINTS.c4h=["他手裡握著東西。","他不是要東西。「接了，就別放。」","把顧長生的手拖過去，按住不放。"];
HINTS.c4h2=["鑰匙很小。","鎖孔也很小的，在櫃檯。","選小鑰匙，點櫃檯的暗屜，再拿扳指盒。"];                                                 /* [增] */
HINTS.c4i=["不是每一張紙都能立契。","紙上要先有借的人的名字。","打開抽屜，用喜帖的背面。"];
HINTS.c4i2=["名冊上的每一個，都要算。","還沒算到的，旁邊沒有記號。","八個名字各點一次，再按「就這個數」。"];
HINTS.c4i3=["契要寫在哪裡，缺頁也說了。","隔紙照名。燈要在紙的後面。","研好硃砂，把燈移到喜帖後面，寫在「顧長生」的影子上。"];
HINTS.c4omit=["把缺頁和我剛才念的，一句一句對。","燈花響的時候，我念到哪裡？","「不作數」後面那四個字，「證者亦同」。"];
HINTS.c4j=["見證人的名字，要先在紙上。","把燈移到喜帖後面。","寫在「沈青蘅」的影子上。"];
HINTS.c4seal=["契還少一樣東西。","缺頁寫了，契成，掌櫃用印。","點長桌上的喜帖，選銅扳指，按在契上。"];                                      /* [增] */
HINTS.c4k=["先看誰剩的筆畫最少，最晚能等到第幾盞。","她的手可以代替旁邊的燈。第八盞的燈座有七道槽。","圍住程硯秋先點，接著阿桃、石頭，再點其他四盞；再點第八盞，七盞各點一下，各取一絲給它。"];
HINTS.c4ros=["八盞都亮了。名冊呢？","翻開名冊看看。","點長桌上的名冊。"];                                                                  /* [增] */
HINTS.c4card=["喜帖還收在抽屜裡。","就是十三那天，他收起來的那一格。","點櫃檯放喜帖的抽屜。"];                                             /* [增] */
HINTS.c4l=["歷代帳裡，有一對人的結果變了。","看白玉枝過門前和過門後。","點「過門」那一行，再把喜帖和聘禮拿出門檻。"];
HINTS.c4m=["帳本封面內側，寫了什麼話不能留。","夜路的規矩，寫了哪一種敲門不許應。","退婚約、聘禮奉還、見字勿來，最後敲三下。"];
HINTS.c4cut=["剪刀在燈下。","沿著見證人那一欄的線。","把剪刀從線的上頭，一路拖到底。"];                                                    /* [增] */
HINTS.c4now=["桌上有一盞提燈。","光要斜著照。","把提燈拖到帳頁上。"];                                                                      /* [增] */
function current4(f){
  if(f.now)return "c4now";if(f.cutOn)return "c4cut";
  if(!f.bye)return "c4a";if(!f.herbOk)return "c4b";if(!f.notesOk)return "c4c";
  if(!f.boatIn)return "c4go";if(!f.drank)return "c4d";if(!f.chengIn)return "c4go2";
  if(!f.kidOk)return "c4e";if(!f.kidSet)return "c4e2";if(!f.d15)return "c4f";
  if(!f.alleyIn)return "c4light";if(!f.d16)return "c4g";
  if(!f.keyGot)return "c4h";if(!f.pageGot)return "c4h2";if(!f.wroteG)return !f.cardOn?"c4i":f.yearOk?"c4i3":"c4i2";if(!f.signed)return f.omitOk?"c4j":"c4omit";
  if(!f.sealed)return "c4seal";if(!f.eightOk)return "c4k";if(!f.d19)return "c4ros";
  if(!f.cardOut)return "c4card";if(!f.houseOk)return "c4l";return "c4m";
}
function goal4(f){
  if(f.now)return "燈，斜著照。";
  if(f.cutOn)return "這一行，不能讓她看見。";
  if(f.houseOk)return "讓他不追來。";
  if(f.d19)return f.cardOut?"喜帖一拿出來，墨就淡了。為什麼？":"還有十七天。";                                                           /* [增]：拿出喜帖以前 */
  if(f.eightOk)return "名冊呢？";
  if(f.court)return "八盞燈。一盞都不能少。";
  if(f.qing9)return "有四個字，我沒念給他聽。";
  if(f.pageGot)return "契，要寫在哪張紙上？";
  if(f.keyGot)return "這麼小的鑰匙。店裡哪個鎖孔也這麼小？";
  if(f.d16)return "下一頁是我爹撕的。他會放在哪？";
  if(f.d15)return "最後四份藥，今夜送完。";
  if(f.kidSet)return "太安靜了。";
  if(f.kidOk)return "讓它坐到硯秋旁邊。";
  if(f.drank)return "硯秋還在燒。替他拖一夜。";
  if(f.adultGot)return "這一碗，是大人的。";
  if(f.fed)return "藥在手上，孩子卻喝不下。";
  if(f.herbOk)return "今天只剩三份。先給誰？";
  if(f.bye)return "硯秋的藥，三味。";
  return "下月初六，我們成親。";                                                                                                       /* [增] */
}

/* ---------------- 走動與座標 ---------------- */
var PATH4={shop:[],old:["shop"],courtyard:[],work:[],ph:[],phy:["ph"],boat:[],cheng:[],alley:[]};
function go4(id){S.history=PATH4[id].map(function(s){return {scene:s,view:null}});goScene(id)}
var RISE4={courtyard:89.5};
function rise4(s){return RISE4[s]?picPos(50,RISE4[s]).y/100*$("phone").clientHeight-$("inventory").offsetTop:0}
function pick4(k,n,x,y,cb){var p=picPos(x,y);takeIntoInventory(k,n,p.x,p.y-(S.view?0:Math.max(0,rise4(S.scene))/$("phone").clientHeight*100),cb)}
/* 立繪剪成場景裡站著的人：深色底融進畫面 */
function fig4(key,pos){return '<div class="fig4" style="background-image:url('+art(key)+")"+(pos?";background-position:"+pos:"")+'"></div>'}
function bg4(s,f){
  return art({shop:f.now||f.cutOn?"bg_shop_night":f.d19?"bg_shop_morning":f.d16?"bg_shop_past":"bg_shop_noon",old:"bg_master_sick",courtyard:"bg_courtyard_lamps",work:"bg_workroom",ph:"bg_pharmacy",phy:"bg_pharmacy_yard",
    boat:"bg_boat",cheng:f.dawn?"bg_cheng_dawn":"bg_cheng_night",alley:"bg_alley_doors"}[s]);
}
function tint4(s,f){
  if(s==="shop"&&f.qing9&&!f.d19)return "t-late3";
  if(s==="shop"&&f.boatIn&&!f.d16)return "t-dusk3";
  if(s==="alley"||s==="boat"||s==="cheng"||s==="old")return "t-moon";
  return "";
}
function say4in(k,cb){var f=S.flags;if(f["in_"+k])return false;f["in_"+k]=true;say(tale4(k),cb);return true}
function entered4(){
  var f=S.flags,s=S.scene;if(S.view)return;
  if(s==="shop"&&!f.bye&&f.cardSeen){knock4();return}
  if(s==="boat"&&!f.in_boat){f.in_boat=f.boatIn=true;say(tale4("boat"));return}
  if(s==="old"&&!f.d16&&!f.in_old1){f.in_old1=f.oldIn=true;say(tale4("old1").concat(tale4("old2")),renderHotspots);return}
  if(s==="old"&&f.d16)say4in("old7");
  if(s==="cheng"&&!f.chengIn){enterCheng4();return}
  if(s==="work"&&!f.d15)say4in("work");
  if(s==="alley")say4in("alley");
}

/* ================= 圖案 ================= */
var CURTAIN4='<svg viewBox="0 0 100 120" preserveAspectRatio="none"><path d="M0 4H100V11H0Z" fill="#3a2614"/><path d="M6 10H94L96 118Q84 112 74 118Q62 112 50 118Q38 112 26 118Q14 112 4 118Z" fill="#1d3450" stroke="#0a121e" stroke-width="2"/><path d="M20 12L18 114M36 12L37 112M50 12V116M66 12L64 112M82 12L83 114" stroke="#0e1c2e" stroke-width="3" opacity=".8"/><path d="M28 14L26 110M58 14L59 110" stroke="#36567c" stroke-width="2" opacity=".6"/></svg>';
var STOOL4='<svg viewBox="0 0 120 90"><path d="M12 22L104 14L112 34L18 44Z" fill="#6b4a2a" stroke="#1c1008" stroke-width="4"/><path d="M24 44L18 86M100 36L108 78M46 42L44 70M84 38L88 64" stroke="#3a2413" stroke-width="8" stroke-linecap="round"/></svg>';
var DISH4='<svg viewBox="0 0 120 80"><ellipse cx="60" cy="44" rx="54" ry="30" fill="#5a5148" stroke="#15100b" stroke-width="4"/><ellipse cx="60" cy="40" rx="42" ry="21" fill="#8d1613"/><path d="M34 36Q56 24 84 36" stroke="#d8543f" stroke-width="4" fill="none" opacity=".7"/></svg>';
var LAMP4SVG='<svg viewBox="0 0 80 130"><defs><radialGradient id="lm4"><stop stop-color="#ffe9b0"/><stop offset=".35" stop-color="#ffb14a" stop-opacity=".6"/><stop offset="1" stop-color="#ff8a20" stop-opacity="0"/></radialGradient></defs><circle cx="40" cy="40" r="40" fill="url(#lm4)"/><path d="M40 16C52 36 52 48 40 56C28 48 28 36 40 16Z" fill="#ffe7a6"/><path d="M12 62H68Q64 84 40 84T12 62Z" fill="#6f5228" stroke="#1d1206" stroke-width="4"/><path d="M34 84H46V108H34Z" fill="#6f5228" stroke="#1d1206" stroke-width="3"/><path d="M18 108H62L68 122H12Z" fill="#6f5228" stroke="#1d1206" stroke-width="4"/></svg>';
var FIRE4='<svg class="fire4" viewBox="0 0 60 90"><defs><radialGradient id="fr4"><stop stop-color="#ffe9b0"/><stop offset=".4" stop-color="#ffab40" stop-opacity=".6"/><stop offset="1" stop-color="#ff7a10" stop-opacity="0"/></radialGradient></defs><circle cx="30" cy="46" r="30" fill="url(#fr4)"/><path d="M30 14C44 40 42 58 30 66C18 58 16 40 30 14Z" fill="#ffe08a"/><path d="M30 38C36 50 35 58 30 62C25 58 24 50 30 38Z" fill="#fff8df"/></svg>';
var SMOKE4='<svg viewBox="0 0 60 120" class="smoke4"><path d="M30 116Q10 92 30 70T30 26T34 4" fill="none" stroke="#d8d6cf" stroke-width="6" stroke-linecap="round" opacity=".7"/></svg>';
function paper4(t,c){return '<div class="paper4 '+(c||"")+'">'+t+"</div>"}

/* ---------------- 聲音 ----------------
   說話聲：同一個人說同一句，前後聽起來一樣，題 6 靠它分辨 */
var VOICE4={c:318,q:276,g:132,rice:188,smith:146};
function murmur4(v,t){
  var b=VOICE4[v],n=Math.min(16,t.replace(/[，。？！…]/g,"").length);
  for(var i=0;i<n;i++)(function(i){setTimeout(function(){var p=b*(1+.16*Math.sin(t.charCodeAt(i%t.length)*1.7));tone(p,.13,"triangle",.085,p*.88);tone(p*2.02,.1,"sine",.03)},i*145)})(i);
}
function speak4(v){return function(){murmur4(v,dtxtEl.textContent)}}
function wave4(v,t){
  var s="",n=26,b=VOICE4[v];for(var i=0;i<n;i++){var h=6+Math.abs(Math.sin(t.charCodeAt(i%t.length)*.7+b*.03))*(b>220?30:18)+(i%3)*2;s+='<path d="M'+(6+i*7.4)+" "+(40-h)+"V"+(40+h)+'"/>'}
  return '<svg class="wave4" viewBox="0 0 200 80" aria-hidden="true">'+s+"</svg>";
}
function babyCry4(d){setTimeout(function(){[0,330,690,1000].forEach(function(t,i){setTimeout(function(){tone(560+i*22,.3,"sawtooth",.022,430);tone(1120,.24,"sine",.018,860)},t)})},d||0)}
function steps4(n,back){for(var i=0;i<n;i++)(function(i){setTimeout(function(){noiseBurst(.07,back?.16-.02*i:.06+.03*i,260);tone(74,.09,"sine",back?.14-.02*i:.05+.03*i,50)},i*330)})(i)}
function tight4(){noiseBurst(.12,.14,500);tone(120,.2,"triangle",.09,92)}
function slide4(){tone(520,.25,"sine",.05,240);noiseBurst(.12,.06,3200)}

/* ================= 場景裡的物件 ================= */
function items4(f){return (ITEMS4[S.scene]||function(){return ""})(f)}
var ITEMS4={
  shop:function(f){
    if(f.d16)return items4b(f);
    var h=si3(CURTAIN4,31.5,43,15,13,"flat3");
    if(!f.bye)h+=si3('<div class="cardflat4"></div>',40,75.5,17,7);
    if(f.sent)h+=sign4("回鎮上",50,57);
    return h;
  },
  old:function(f){
    var h="";
    if(!f.d16&&!f.adultGot)h+=si3(artImg("item_adult_medicine"),67,46.8,11,5.4,"take");
    if(!f.drank||f.d16)h+=si3(fig4("portrait_qing"),f.d16?80:78,f.d16?52:56,28,46,"lite2");
    return h;
  },
  ph:function(f){
    var h=si3(paper4("","bc4"),40,57.6,17,5.4,"flat3")+si3(paper4("","rx4"),64,55.6,9,3.4,"flat3")+si3('<div class="cal4"><b>九月</b><i>十三</i></div>',28.5,24,9,8.5,"flat3");
    h+=si3('<div class="nails4"><i></i><i></i><i></i><i></i><i></i></div>',18.6,38,6.4,24,"flat3");
    if(f.sent)h+=si3(map4svg(f,true),30,40,9,7,"flat3");
    if(!f.herbOk)h+=si3(fig4("portrait_cheng_mother"),62,70,30,40,"lite2");
    if(f.sent&&!f.oldIn)h+=si3(fig4("portrait_qing"),70,72,28,38,"lite2");
    return h+sign4("後院",90,37);
  },
  phy:function(f){
    return si3(paper4("脈<br>案","case4"),71,57,8,6.4,"flat3")+si3(paper4("留藥","tag4b"),20.5,68.6,9,4.6,"flat3");
  },
  boat:function(f){return sign4("回鎮上",24,38.5)},
  cheng:function(f){
    var h=si3(paper4("方","rxw4"),28,26,9,6.6,"flat3")+si3('<div class="notch4"><i></i><i></i><i></i><i class="new"></i></div>',76.5,50,5,14,"flat3")+sign4("回鎮上",87,33);
    h+=si3(fig4("portrait_qing"),84,60,26,42,"lite2");
    if(!f.cordOk&&!f.dawn)h+=si3(artImg("item_red_cord"),16.5,25,12,6.6,"take");
    if(!f.boxTaken||f.kidSet)h+=si3(artImg("item_medicine_box"),31,75,16,9,f.kidSet?"":"take");
    THING4.forEach(function(t){if(!f.kidSet||t[0]!=="shirt")h+=si3(thing4Img(t),t[3],t[4],t[5],t[6],(f.inb||{})[t[0]]?"ghost4":f.dawn?"":"take")});
    if(f.kidSet)h+=si3(artImg(f.shirtOff?"scene_kid_candy":"scene_kid_shirt"),54,61,15,23,f.breathSeen?"breath4":"");
    if(f.dawn&&!f.stripsOk)h+=si3(STRIPS4,72.5,45.4,9,3.4,"take");
    return h;
  },
  work:function(f){
    if(f.d19)return si3(paper4("走夜路","road4"),48,30,8,6.4,"flat3")+si3(paper4("手記","man4"),34,71.6,17,4.6,"flat3")+sign4("回前鋪",21,45);
    var h="";
    if(!f.d15||!f.lanternGot)h+=si3(artImg("item_lantern"),48,31,14,10,f.d15?"take":"");
    else h+=si3(paper4("走夜路","road4"),48,30,8,6.4,"flat3");
    h+=si3(paper4("手記","man4"),34,71.6,17,4.6,"flat3")+sign4(f.d15?"出門":"回鎮上",21,45);
    if(f.kidStep&&!f.kidOk)h+=si3(artImg(f.kidStep>1?"scene_kid_paper":"scene_kid_frame"),62,68,11,14,"lie4");
    if(!f.d15||!f.alleyIn)h+=si3(fig4("portrait_qing"),84,66,28,42,"lite2");
    return h;
  },
  alley:function(f){
    var h=[["rice",17.5],["tailor",37],["smith",86]].map(function(a){return si3('<i class="slit4"></i>',a[1],a[0]==="tailor"?47:50,2,a[0]==="tailor"?12:20,"flat3")}).join("");
    h+=si3(artImg("item_lantern"),44,76,14,10)+si3('<i class="pool4"></i>',44,80,46,14,"flat3");
    return h+si3(fig4("portrait_qing_hush"),70,70,30,34,"lite2")+sign4("回工作間",52,83.5);
  },
  courtyard:function(f){return items4b(f)}
};
function sign4(t,x,y){return si3('<b class="sign3">'+t+"</b>",x,y,t.length*4.4+3,2.7,"flat3")}
/* 能給紙人的、不能給紙人的：代號、圖、名字、在程家的位置 */
var THING4=[["shirt","item_shirt","汗衫",67,60,14,6.4,"剛換下來的小汗衫，領口還是熱的。"],["hair","item_hair_packet","胎毛",56.5,44.6,8.5,4.6,"一小撮細軟的頭髮，用紅紙包著，上面寫著「彌月」。"],["sketch","item_sketch","炭筆小像",62,28,10,6,"炭筆畫的一張小臉。畫得不太像，但看得出是他。"],["hat","item_hat","小帽",65.5,43.4,10,5,"一頂虎頭小帽，帽簷用紅線繡著「硯秋」。"]];
var STRIPS4='<svg viewBox="0 0 90 40" preserveAspectRatio="none"><path d="M4 10L80 4L82 12L6 19Z" fill="#e8dfc4" stroke="#6b5a38" stroke-width="2"/><path d="M10 26L86 22L87 31L11 36Z" fill="#dcd0ae" stroke="#6b5a38" stroke-width="2"/></svg>';
function thing4Img(t){return t[0]==="hat"?'<div class="hat4">'+artImg(t[1])+"<b>硯秋</b></div>":artImg(t[1])}
function box4in(){var f=S.flags,a=[];if(f.cordOk)a.push("紅繩");THING4.forEach(function(t){if((f.inb||{})[t[0]])a.push(t[2])});return a}

/* ================= 熱區 ================= */
function hotspots4(f){(HS4[S.scene]||function(){})(f)}
/* 顧長生回藥鋪看到的，每樣只有一句 */
var GU4={bencao:"她爹畫的本草圖，紙邊都摸黑了。",rx:"一張舊方子，用算盤壓著。",queue:"門外的隊伍，還是那麼長。",stove:"三只藥爐，都還在冒煙。",casebk:"她爹手寫的脈案，掛在爐子旁邊。",board:"木牌上寫著「顧家老掌櫃」。下面還有一行，大人份，已送床邊。",rack:"昨天才收來的草藥，還是軟的。"};
function talk4(k){return function(){dropSel1();say(S.pov==="gu"?[n2(GU4[k])]:seenT4(k))}}
/* 文件：先看紙，第一次放下才說話 */
function paperTalk4(doc,k){return function(){
  dropSel1();
  openDoc(doc,function(){
    renderHotspots();var m=S.flags.told=S.flags.told||{},id=(S.pov==="gu"?"gu_":"")+k;
    if(!docRead(doc)||m[id])return;m[id]=1;say(S.pov==="gu"?[n2(GU4[k])]:tale4(k));
  });
}}
var HS4={
  shop:function(f){
    if(f.d16){hs4b(f);return}
    if(!f.bye){hs3(40,75,"桌上的喜帖",function(){dropSel1();f.cardSeen=true;enterCloseup("c4card0")},34,14);return}
    hs3(31.5,43,"後間的布簾，老掌櫃的房間",function(){dropSel1();go4("old")},17,15);
    hs3(50,42,"店門，回鎮上",openMap4,24,34);
  },
  old:function(f){
    if(f.d16){hs4b(f);return}
    if(!f.adultGot)hs3(67,47,"床邊的那碗藥",bowl4,18,9);
  },
  ph:function(f){
    var q=S.pov!=="gu";
    if(!f.herbOk)hs3(55,41,"百子櫃",function(){dropSel1();if((f.told||{}).cab)enterCloseup("c4cab");else say(seenT4("cab",{"我拉開了第一格":drawerSnd}),function(){enterCloseup("c4cab")})},42,26);
    hs3(40,57.6,"本草圖",paperTalk4("d4bencao","bencao"),20,7);
    hs3(64,55.6,"櫃檯上的方子",paperTalk4("d4rx","rx"),13,6);
    hs3(28.5,24,"月份牌",q?paperTalk4("d4cal","cal"):doc3("d4cal"),12,10);
    hs3(12,46,"門外的隊伍",talk4("queue"),11,14);
    if(q&&!f.notesOk)hs3(18.6,34,"門板上的便條",f.herbOk?function(){dropSel1();enterCloseup("c4notes")}:tell4("door1"),12,16);
    if(!f.herbOk)hs3(62,68,"程母",tell4("mom"),16,22);
    hs3(90,38,"往後院的門",function(){dropSel1();doorOpenSnd();go4("phy")},16,22);
    if(f.sent)hs3(30,40,"門邊的街圖",openMap4,13,10);
    if(f.sent&&!f.oldIn)hs3(70,70,"沈青蘅",function(){dropSel1();say(seenT4("busy"))},16,22);
  },
  phy:function(f){
    hs3(50,68,"三只藥爐",talk4("stove"),44,16);
    hs3(71,56.5,"脈案",paperTalk4("d4case","casebk"),13,9);
    hs3(20.5,69,"爐邊的留藥牌",paperTalk4("d4board","board"),14,10);
    hs3(84,50,"曬藥架",talk4("rack"),18,22);
  },
  boat:function(f){
    if(!f.drank){hs3(71,48.5,"嬰兒",feedBaby4,13,8.5);hs3(78,38,"陸嬸",feedLu4,17,12);hs3(80,56,"陸嬸",feedLu4,16,8)}
    hs3(52,75,"那碗粥",tell4("porridge"),20,8);
    hs3(46,33,"篷外的繫船繩",tell4("rope"),20,9);
    hs3(36,64,"小衣服",tell4("patch"),30,12);
    hs3(24,30,"篷口，回鎮上",openMap4,24,22);
  },
  cheng:function(f){
    hs3(87,40,"門口，回鎮上",function(){if(f.dawn){dropSel1();say([[GS,"……還不能走。"]]);return}openMap4()},14,20);            /* 天亮前離不開 [增] */
    if(f.dawn){hsDawn4(f);return}
    hs3(16,51,"程硯秋",tell4("yan"),18,9);
    hs3(33,40,"程母",tell4("cmom"),18,14);
    hs3(76.5,51,"門框上的刻痕",tell4("mark"),9,18);
    hs3(28,26,"牆上的方子",function(){dropSel1();openDoc("d4rxc",function(){if(!(f.told||{}).rxwall)say(seenT4("rxwall"))})},12,9);
    if(!f.cordOk)hs3(16.5,25,"床頭的紅繩",function(){dropSel1();if((f.told||{}).cord)enterCloseup("c4cord");else say(seenT4("cord"),function(){enterCloseup("c4cord")})},14,10);
    if(!f.boxTaken)hs3(31,75,"床邊的藥箱",function(){dropSel1();f.boxTaken=true;pick4("box4",1,31,75,function(){say(tale4("box"),renderHotspots)});renderHotspots()},20,11);
    if(!f.kidOk)THING4.forEach(function(t){hs3(t[3],t[4],t[2],function(){thing4(t)},t[5]+2,t[6]+2)});
    if(has("kid4"))hs3(54,69,"床邊的小凳",stool4,18,14);
  },
  work:function(f){
    if(f.d19){hs4b(f);return}
    if(f.d15&&!f.alleyIn&&!f.lanternGot)hs3(48,31,"牆上的提燈",takeLantern4,18,13);
    if(f.d15&&f.lanternGot)hs3(48,30,"牆上那一頁手記",doc3("d4road"),13,10);
    if(!f.alleyIn)hs3(91,32,"一對喜偶",function(){dropSel1();if(!(f.told||{}).dolls){enterCloseup("c4dolls");say(seenT4("dolls"),goBack)}else say(seenT4("dolls"))},18,22);
    hs3(34,71.6,"老掌櫃的手記",paperTalk4("d4kid","manual"),20,7);
    if(!f.d15&&!f.kidOk)hs3(62,71,"工作檯",function(){dropSel1();enterCloseup("c4bench")},32,14);
    hs3(21,38,"工作間的門",workDoor4,22,24);
  },
  alley:function(f){
    if(!f.three)[["rice",17,20,34,"米行的門"],["tailor",37,11,20,"裁縫鋪的門"],["smith",85,14,34,"打鐵鋪的門"]].forEach(function(d){hs3(d[1],d[0]==="tailor"?47:49,d[4],function(){dropSel1();if(f.three)return;enterCloseup("c4d_"+d[0])},d[2],d[3])});
    hs3(63,45,"巷子深處",deepGo4,16,22);
    hs3(71,66,"沈青蘅",function(){dropSel1();hush4("go")},14,20);
    hs3(52,82,"巷口，回工作間",function(){dropSel1();go4("work")},34,6);
  },
  courtyard:function(f){hs4b(f)}
};

/* ================= 開場 ================= */
function card0View4(f){
  return ci1('<div class="card4front'+(f.tilt?" tilt4":"")+'"><p>吉時　下月初六</p><p class="big4">新娘　<b>沈青蘅</b></p><p>新郎　<b>顧長生</b></p>'+(f.tilt?'<i class="press4"></i>':"")+"</div>",50,40,58,44)+(f.tilt?"":benchBtn("tilt","把帖子斜過來",50,76));
}
function knock4(){
  var f=S.flags;f.bye=true;renderHotspots();
  say(tale4("opKnock",{"門板響了":function(){for(var i=0;i<6;i++)setTimeout(knockHit,i*210)},"喜帖收進抽屜":function(){drawerSnd();renderHotspots()}}),function(){
    blackSay(black4("opEnd","queue4",{}),function(){go4("ph");say(tale4("pharm",{"外面風大，進來坐坐":speak4("q")}),updateObjective)});
  });
}

/* ================= 街圖 ================= */
function places4(f){
  if(f.d15)return [];
  if(f.chengIn)return ["cheng","shop"];
  if(f.drank)return ["cheng","shop","ph"];
  return f.boatIn?["boat","ph","shop"]:["boat"];
}
var SPOT4={boat:[20,66,"渡口"],ph:[42,38,"沈家藥鋪"],shop:[62,64,"生記紙舖"],cheng:[82,30,"程家"]};
function map4svg(f,mini){
  var p=places4(f),s='<path d="M4 6L96 3L98 94L6 97Z" fill="#cdbb8d" stroke="#4a3818" stroke-width="1.6"/>';
  if(p.indexOf("boat")>=0)s+='<path d="M42 42Q28 46 26 56T20 64M44 43Q30 48 28 57T21 65" fill="none" stroke="#6b4a22" stroke-width="1.4"/><path d="M6 80Q20 72 34 80T60 84" fill="none" stroke="#5a7484" stroke-width="1.6"/>';
  if(p.indexOf("shop")>=0)s+='<path d="M44 42Q54 48 60 60" fill="none" stroke="#6b4a22" stroke-width="1.4"/>';
  if(p.indexOf("cheng")>=0)s+='<path d="M46 38Q62 28 78 31M64 60Q76 48 82 36" fill="none" stroke="#6b4a22" stroke-width="1.4"/>';
  p.forEach(function(k){var a=SPOT4[k];s+='<path d="M'+(a[0]-5)+" "+(a[1]-3)+"h10v7h-10zM"+(a[0]-6.5)+" "+(a[1]-3)+'l6.5 -5l6.5 5z" fill="#a98a52" stroke="#4a3010" stroke-width="1"/>';if(!mini)s+='<text x="'+a[0]+'" y="'+(a[1]+11)+'" class="mt4">'+a[2]+"</text>"});
  if(p.indexOf("shop")>=0)s+='<path d="M71 59q-3 5 1 8q5 -3 2 -8zM72 57v2" fill="#b5302a" stroke="#4a1010" stroke-width=".7" transform="rotate(14 72 62)"/>';
  return '<svg viewBox="0 0 100 100" preserveAspectRatio="none">'+s+"</svg>";
}
function mapView4(f){
  var x=50,y=44,w=78,h=52;
  return ci1(map4svg(f),x,y,w,h)+places4(f).map(function(k){var a=SPOT4[k];return tg1(k,x+(a[0]-50)/100*w,y+(a[1]+2-50)/100*h,23,12,a[2],"")}).join("");
}
function openMap4(){
  var f=S.flags,m=f.told=f.told||{};dropSel1();enterCloseup("c4map");
  if(!m.map){m.map=1;say([n2("巴掌大的一張街圖，貼在我眼睛的高度。通往渡口的那條路，她描了兩遍。")])}
  else if(f.boatIn&&!m.map2){m.map2=1;say([n2("生記紙舖那一格，她畫了一盞歪歪的小燈籠。")])}
}
function mapMount4(box,f){
  wirePieces(box,function(p,t){
    dropSel1();
    if(t==="boat"&&!f.boatIn){
      blackSay(black4("leave",null,{"最後一份":{lock:300}}),function(){take("medicine",2);go4("boat")});return;
    }
    go4(t==="shop"&&f.chengIn?"work":t);
  });
}

/* ================= 題 1：抽屜不可信 ================= */
var HERB4=[["柴胡","qianhu",1],["前胡","chaihu",1],["鉤藤","dangou",0],["單鉤","gouteng",0],["麥冬","tiandong",1],["天冬","maidong",1]];
var DOSE4=["半錢","一錢","錢半","二錢","三錢"];
function herbImg4(i,f){return artImg("scene_herb_"+HERB4[i][1]+((f.hb||{})[i]?"_broken":""))}
function cabView4(f){
  var h="",pan=f.pan||[],d=f.dose||0;
  HERB4.forEach(function(a,i){var x=i%2?50:24.5,y=[23.6,34.8,45.8][i>>1];h+=tg1("d"+i,x,y,23,9.6,"抽屜，"+a[0],'<b class="tag4">'+a[0]+"</b>")});
  ["甘草","陳皮","茯苓"].forEach(function(t,i){h+=ci1('<b class="tag4">'+t+"</b>",75.5,[23.6,34.8,45.8][i],23,9.6,"flat3")});
  h+=ci1('<svg viewBox="0 0 300 60" preserveAspectRatio="none"><path d="M10 30L290 24V32L10 38Z" fill="#d9c79a" stroke="#3a2a14" stroke-width="2"/>'+DOSE4.map(function(t,i){return '<path d="M'+(60+i*50)+' 22v18" stroke="#3a2a14" stroke-width="3"/>'}).join("")+'<path d="M20 34L6 58M20 34L40 58" stroke="#a78b55" stroke-width="2"/></svg>',50,59.5,76,6);
  DOSE4.forEach(function(t,i){var x=12+76*(60+i*50)/300;h+=tg1("w"+i,x,60.4,12.4,10,"秤桿刻度，"+t,'<b class="dose4'+(d===i?" on":"")+'">'+t+"</b>")});
  h+=pc1("tuo",'<svg viewBox="0 0 40 56"><path d="M20 0V16" stroke="#c8b27a" stroke-width="3"/><path d="M8 18H32L36 50H4Z" fill="#6d5a34" stroke="#1c1206" stroke-width="3"/></svg>',12+76*(60+d*50)/300,63.4,9,6.4,"秤砣");
  for(var i=0;i<3;i++)h+=tg1("s"+i,[24,50,76][i],73,22,9,pan[i]!=null?"戥子上的藥，從「"+HERB4[pan[i]][0]+"」那格拿的":"戥子的空位",'<div class="pan4">'+(pan[i]!=null?herbImg4(pan[i],f):"")+"</div>");
  return h+(pan.length===3?benchBtn("pot","拿去下鍋",50,81.6):"");
}
function lookHerb4(i){
  var f=S.flags,r=0;drawerSnd();
  (function draw(){
    var br=(f.hb||{})[i],on=(f.pan||[]).indexOf(i),k=HERB4[i][1];
    zoom3('<div class="herb4"><img src="'+art("scene_herb_"+k+(br?"_broken":""))+'" alt="" style="transform:rotate('+r+'deg)">'+(br&&/hu$/.test(k)?'<svg class="smell4" viewBox="0 0 100 60">'+(k==="qianhu"?[12,28,44,60,76,90]:[50]).map(function(x){return '<path d="M'+x+' 58Q'+(x-9)+" 44 "+x+" 32T"+x+' 6" style="stroke-width:'+(k==="qianhu"?5:1.6)+";opacity:"+(k==="qianhu"?.8:.4)+'"/>'}).join("")+"</svg>":"")+"</div>","herbz4",
      (bcOn4?'<div class="bc4in">'+docHtml("d4bencao")+"</div>":"")+'<div class="row4 two4"><button class="choice-btn paper-strip" id="hbC">'+(bcOn4?"收起本草圖":"對本草圖")+'</button><button class="choice-btn paper-strip" id="hbT">轉過來看</button>'+(HERB4[i][2]&&!br?'<button class="choice-btn paper-strip" id="hbB">掰開</button>':"")+'<button class="choice-btn" id="hbP">'+(on>=0?"從戥子拿下來":(f.pan||[]).length>2?"戥子滿了":"放上戥子")+"</button></div>");
    $("hbT").addEventListener("click",function(){clickSnd();r+=60;$("modalCard").querySelector("img").style.transform="rotate("+r+"deg)"});
    $("modalCard").classList.add("herbm4");$("hbC").addEventListener("click",function(){paperSnd();bcOn4=!bcOn4;draw()});
    if($("hbB"))$("hbB").addEventListener("click",function(){(f.hb=f.hb||{})[i]=1;crackSnd();draw()});
    $("hbP").addEventListener("click",function(){
      f.pan=f.pan||[];if(on<0&&f.pan.length>2)return;
      if(on>=0)f.pan.splice(on,1);else f.pan.push(i);
      closeModal();cupSnd();renderCloseupItems();
      if(!(f.told||{}).scale)say(seenT4("scale"));
    });
  })();
}
function herbMiss4(t){return miss2("herb",q4(t),q4("別信抽屜。信圖。"))}
var bcOn4=false;   /* 看藥時，本草圖攤不攤開 */
function cabMount4(box,f){
  wirePieces(box,function(p,t){
    dropSel1();var n=+t.slice(1);
    if(t.charAt(0)==="d"){if(!p)lookHerb4(n);return}
    if(t.charAt(0)==="w"){f.dose=n;tickSnd(true);renderCloseupItems();return}
    if(t.charAt(0)==="s"&&(f.pan||[])[n]!=null&&!p)lookHerb4(f.pan[n]);
  });
  onAct(box,"pot",function(){
    dropSel1();var ks=f.pan.map(function(i){return HERB4[i][1]}).sort().join(),d=f.dose||0;
    if(ks!=="chaihu,gouteng,maidong"){say(herbMiss4("不是。"));return}
    if(d!==1){say(herbMiss4(d===3?"他才兩歲。":"再看一次。"));return}
    f.pot=[];swap3("c4pot");
  });
}
function potView4(f){
  var pot=f.pot||[],h=tg1("pot",50,22,40,17,"藥鍋",pot.map(function(i,n){return '<span class="inpot4" style="left:'+(18+n*24)+'%">'+herbImg4(i,f)+"</span>"}).join(""));
  (f.pan||[]).forEach(function(i,n){if(pot.indexOf(i)<0)h+=pc1("h"+i,herbImg4(i,f),[22,50,78][n],70,19,12,"從「"+HERB4[i][0]+"」那格拿的藥")});
  return h+ci1('<div class="bub4"></div>',50,22,28,8,"flat3");
}
function potMount4(box,f){
  wirePieces(box,function(p,t){
    dropSel1();if(f.herbOk)return;f.pot=f.pot||[];
    if(!p){if(f.pot.length){f.pot.pop();dropSnd();renderCloseupItems()}return}
    f.pot.push(+p.slice(1));dropSnd();noiseBurst(.5,.1,900);renderCloseupItems();
    if(f.pot.length<3)return;
    var ks=f.pot.map(function(i){return HERB4[i][1]}).join();
    if(ks!=="chaihu,gouteng,maidong"){
      after3(700,function(){$("useAnim").innerHTML='<div class="stink4">'+SMOKE4+SMOKE4+SMOKE4+"</div>";f.pot=[];renderCloseupItems();say(herbMiss4("倒掉，重來。"),function(){$("useAnim").innerHTML=""})});return;
    }
    successSnd();
    after3(900,function(){
      f.herbOk=true;S.history=[];S.view=null;hideCloseup();renderHotspots();renderProgress();
      say(tale4("ans1").concat(tale4("q2")),updateObjective);
    });
  });
}

/* ================= 題 2：只夠三份 ================= */
var NOTE4=[["aman","米行樓上","阿滿哭了一整夜，嗓門大得滿樓都聽見。求您先來！",25,27.5,1],["atao","北巷底","阿桃昨夜還哭，今早不哭了。想是好些了。藥先給別人。",51,27,0],["xiuying","裁縫鋪","秀英一直哭，一直喊熱。",76,28,1],["adi","渡口邊","阿弟踢被子，邊踢邊哭。",24,46.5,0],["lu","渡口，陸家的船","孩子小。昨夜還肯吮，今天嘴也不動了。大概是睏。不急。",50,46.5,0],["guihua","街口","桂花哭著要水，喝了三碗。",76,47,1],["shitou","打鐵鋪","石頭哭一聲，要歇很久才有下一聲。",30,65,0]];
function notesView4(f){
  var h="",np=f.np||[-1,-1,-1];
  NOTE4.forEach(function(n,i){h+=tg1("n"+i,n[3],n[4],25,17.6,n[1]+"的便條",'<div class="note4'+(n[5]?" red4":"")+'" style="transform:rotate('+[-2,1.5,2,1,-1,-2,1.6][i]+'deg)"><b>'+n[1]+"</b>"+n[2]+"</div>")});
  h+=tg1("tray",36,79,48,8,"桌上的空位",'<div class="tray4"></div>');
  np.forEach(function(n,i){h+=pc1("k"+i,artImg("item_medicine"),n<0?20+i*16:NOTE4[n][3]+5,n<0?79:NOTE4[n][4]+5,14,8,"藥包")});
  return h+tg1("pen",78,68,18,12,"沈青蘅的筆",'<img src="'+brushSvg("#2a1a10")+'" alt="">');
}
function notesMount4(box,f){
  wirePieces(box,function(p,t){
    dropSel1();if(f.notesOk)return;var np=f.np=f.np||[-1,-1,-1],i;
    if(t==="pen"){judgeNotes4(np);return}
    if(t==="tray"){if(p){np[+p.slice(1)]=-1;paperSnd();renderCloseupItems()}return}
    var n=+t.slice(1);
    if(!p){
      zoom3('<div class="note4 zoomn4'+(NOTE4[n][5]?" red4":"")+'"><b>'+NOTE4[n][1]+"</b><p>"+NOTE4[n][2]+"</p></div>","",null,function(){if(!(f.told||{}).notes)say(seenT4("notes"))});paperSnd();return;
    }
    i=+p.slice(1);np.forEach(function(v,j){if(v===n&&j!==i)np[j]=-1});np[i]=n;dropSnd();renderCloseupItems();
    if(n===0){var m=f.told=f.told||{},a=m.heard?q4("聽見了。"):[["門外","求您先來！",function(){knockHit()}]].concat(q4("聽見了。"));m.heard=1;say(a)}
  });
}
var WAIT4={0:"整棟樓都聽得見。還有力氣。",2:"還喊得出熱。",5:"三碗水都喝得下。",3:"踢得動被子。"};
/* 藥包從便條滑回空位 */
function slip2_4(j){
  function el(){return document.querySelector('#closeupItems [data-piece="k'+j+'"]')}
  var a=el().getBoundingClientRect(),b;slide4();renderCloseupItems();b=el().getBoundingClientRect();
  if(el().animate)el().animate([{transform:"translate("+(a.left-b.left)+"px,"+(a.top-b.top)+"px)"},{transform:"none"}],{duration:650,easing:"ease-in"});
}
function judgeNotes4(np){
  var f=S.flags;
  if(np.indexOf(-1)>=0){shakeEl('[data-target="pen"]');shakeEl('[data-target="tray"]');return}
  if(np.slice().sort().join()!=="1,4,6"){
    var ls=miss2("notes",q4("……不對。"),q4("我爹寫過，誰會來敲門，誰不會。")),c=f.miss.notes,j;
    /* 第六次起，每錯三次有一包滑下來 */
    if(c>=6&&c%3===0){for(j=0;j<3;j++)if([1,4,6].indexOf(np[j])<0){ls=q4(WAIT4[np[j]]);np[j]=-1;slip2_4(j);break}}
    say(ls);return;
  }
  f.notesOk=true;successSnd();S.history=[];S.view=null;hideCloseup();renderHotspots();renderProgress();
  say(tale4("ans2",{"紙上的墨動了":function(){tone(300,.9,"sine",.05,160)}}),function(){
    pick4("roster4",1,40,57,function(){pick4("medicine",3,50,57,function(){
      say(tale4("ans2b",{"藥放門口就好":speak4("q")}),function(){f.sent=true;setPov("gu");renderHotspots();updateObjective()});
    })});
  });
}

/* ================= 題 3：藥給誰 ================= */
function luMiss4(ls){return miss2("lu",ls,g4("他喝不了。那他喝什麼長大的？"))}
function feedBaby4(){
  var f=S.flags,k=S.selected;dropSel1();
  if(f.drank){return}
  if(k==="medicine"){var first=!f.fed;f.fed=true;say(luMiss4(first?tale4("feed"):l4("他不會喝。")),updateObjective);return}
  if(k==="adult4"){say(g4("不行。"));return}
  say(seenT4("baby"));
}
function feedLu4(){
  var f=S.flags,k=S.selected;dropSel1();
  if(f.drank)return;
  if(k==="medicine"){
    var ls;if(!f.fed){f.fed=true;ls=tale4("feedLu")}else if(!f.pushed){f.pushed=true;ls=l4("給孩子。")}else ls=g4("……不夠。");
    say(luMiss4(ls),updateObjective);return;
  }
  if(k==="adult4"){
    f.drank=true;take("adult4");
    blackSay(black4("drink","boat4",{"她仰起頭":{bg:"drink4"},"過了好一會兒":{bg:"boat4",lock:500}}).concat(black4("drink2","boat4",{})),function(){renderHotspots();updateObjective()});return;
  }
  say(seenT4("lu"));
}
function bowl4(){
  var f=S.flags;dropSel1();
  if(!f.fed){say(seenT4("bowl0"));return}
  if(!f.bowlSeen){f.bowlSeen=true;say(tale4("bowl"));return}
  f.adultGot=true;pick4("adult4",1,67,46,renderHotspots);renderHotspots();
}

/* ================= 程家 ================= */
function enterCheng4(){
  var f=S.flags;f.chengIn=true;
  say(tale4("cheng").concat(tale4("cheng2",{"船上沒用到的":function(){if(has("medicine"))take("medicine",S.inv.medicine)}}),tale4("cheng3",{"餵完了":coughSnd})),function(){renderHotspots();updateObjective()});
}
function thing4(t){
  var f=S.flags,m=f.told=f.told||{},inb=f.inb=f.inb||{};dropSel1();
  function put(){if(!f.boxTaken)return;if(inb[t[0]])delete inb[t[0]];else inb[t[0]]=1;dropSnd();toast(inb[t[0]]?t[2]+"，放進藥箱":t[2]+"，放回原處");renderHotspots()}
  if(!m["th_"+t[0]]){m["th_"+t[0]]=1;say([n2(t[7])],put)}
  else if(f.boxTaken)put();else say([n2(t[7])]);
}
/* 題 4 前半：紅繩從頭拖到腳 */
function cordView4(f){
  return tg1("head",50,17,24,13,"孩子的頭",'<i class="dot4"></i>')+tg1("foot",51,66,24,9,"孩子的腳",'<i class="dot4 low"></i>')+ci1('<svg class="cordline4" viewBox="0 0 100 100" preserveAspectRatio="none"></svg>',50,50,100,100,"flat3")+
    pc1("cord",artImg("item_red_cord"),20,14,20,12,"紅繩")+benchBtn("frame","改去量門框的刻痕",50,80);
}
function cordMount4(box,f){
  var ph=$("phone"),sv=box.querySelector(".cordline4"),el=box.querySelector('[data-piece="cord"]'),start=null;
  function pt(x,y){var r=sv.getBoundingClientRect();return [(x-r.left)/r.width*100,(y-r.top)/r.height*100]}
  function line(y){sv.innerHTML=y==null?"":'<path d="M64 14Q'+(66)+" "+(14+y)/2+" 63 "+y+'" fill="none" stroke="#c8322a" stroke-width="1.6"/>'}
  function done(){f.cordOk=true;threadSnd();line(66);S.busy=true;after3(500,function(){
    goBack();function told(){say([n2("繩子貼著孩子，從頭頂拉到腳跟。我在那個地方打了一個結，拉緊。")],renderHotspots)}
    if(f.boxTaken)told();else{f.boxTaken=true;pick4("box4",1,31,75,function(){say(tale4("box"),told)});renderHotspots()}
  })}
  /* 從頭開始往下拖，繩子跟著變長；沒有拖到腳就縮回去 */
  el.addEventListener("pointermove",function(e){
    if(!el.classList.contains("drag"))return;var p=pt(e.clientX,e.clientY);
    if(start==null&&p[1]<27&&Math.abs(p[0]-50)<20)start=1;
    if(start)line(Math.max(16,Math.min(84,p[1])));
  });
  wirePieces(box,function(p,t){
    dropSel1();
    if(t==="head"){f.cordHead=!!p;if(p){line(20);threadSnd()}return}
    var ok=start||f.cordHead;f.cordHead=false;start=null;
    if(p&&ok&&t==="foot")done();else line(null);
  },{onMiss:function(){start=null;line(null);slide4()}});
  /* 用點的：先點繩子點頭，再點繩子點腳 */
  onAct(box,"frame",function(){dropSel1();say(g4("這是上個月的。"))});
}
/* 題 4 後半：工作檯 */
var BAM4=[[60,18],[52,30],[56,14],[48,34]];
function bamboo4(i){return '<svg viewBox="0 0 200 16" preserveAspectRatio="none"><path d="M0 4L200 2V12L0 14Z" fill="#c2a35c" stroke="#4d3818" stroke-width="2"/><path d="M50 3V13M110 3V13M160 2V12" stroke="#7d6430" stroke-width="2"/></svg>'}
function benchView4(f){
  var h="",st=f.kidStep||0,inb=f.inb||{},on=f.onKid||{};
  if(!st){
    if(f.cordOk&&has("box4"))h+=ci1('<svg viewBox="0 0 200 20" preserveAspectRatio="none"><path d="M0 10Q50 5 100 10T194 10" stroke="#c8322a" stroke-width="7" fill="none"/><circle cx="194" cy="10" r="6" fill="#e0564a"/></svg>',14+28,24,56,2.6);
    BAM4.forEach(function(b,i){var t=f.tryB===i;h+=tg1("b"+i,(t?14:b[1])+b[0]/2,t?28.4:42+i*9,b[0],5.6,"竹篾",'<div class="bam4">'+bamboo4(i)+"</div>")});
    return h;
  }
  h+=tg1("kid",44,42,34,56,"紙人",'<div class="kid4w'+(f.kidTurn?" turn4":"")+'">'+artImg(st>1?"scene_kid_paper":"scene_kid_frame")+"</div>");
  if(st===1)return h+pc1("sheet",'<svg viewBox="0 0 100 80"><path d="M6 12L88 4L96 68L12 76Z" fill="#e9e1cb" stroke="#6b5a34" stroke-width="3"/></svg>',80,66,24,13,"白紙和漿糊");
  THING4.forEach(function(t,i){
    if(!inb[t[0]])return;
    if(on[t[0]])h+=tg1("o_"+t[0],[44,56,44,44][i],[40,17,25,14][i],[24,11,14,17][i],[13,6.4,8.4,8][i],"紙人身上的"+t[2],thing4Img(t));
    else h+=pc1("t_"+t[0],thing4Img(t),82,[17,31,45,58][i],17,10,t[2]);
  });
  h+=tg1("pen",20,72,18,12,"硃砂筆",'<img src="'+brushSvg("#9c1d1a")+'" alt="">')+tg1("stool",70,76,24,12,"旁邊的小凳，把紙人扶起來坐好",STOOL4);
  return h;
}
function kidMiss4(ls){return miss2("kid",ls,q4("你爹寫了，哪些東西是命？"))}
function benchMount4(box,f){
  wirePieces(box,function(p,t){
    dropSel1();if(f.kidOk)return;var st=f.kidStep||0,on=f.onKid=f.onKid||{};
    if(!st){
      if(!f.cordOk||!has("box4")){say(kidMiss4(g4("不知道多長。")));return}
      var i=+t.slice(1);f.tryB=i;dropSnd();renderCloseupItems();
      after3(650,function(){
        if(BAM4[i][0]!==56){say(kidMiss4(g4("不齊。")),function(){f.tryB=null;renderCloseupItems()});return}
        f.tryB=null;f.kidStep=1;crackSnd();renderCloseupItems();
      });return;
    }
    if(p==="sheet"){f.kidStep=2;paperSnd();renderCloseupItems();return}
    if(p&&p.slice(0,2)==="t_"){if(t!=="pen"&&t!=="stool"){on[p.slice(2)]=1;paperSnd();renderCloseupItems()}return}
    if(t.slice(0,2)==="o_"){delete on[t.slice(2)];f.kidTurn=false;paperSnd();renderCloseupItems();return}
    if(t==="pen"){say(seenT4("eyes"));return}
    if(t==="stool")sitKid4();
  });
}
function sitKid4(){
  var f=S.flags,on=f.onKid||{};
  if(on.hair||on.sketch||on.hat){
    $("phone").classList.add("blink4");noiseBurst(.4,.12,500);
    after3(900,function(){$("phone").classList.remove("blink4");f.kidTurn=true;renderCloseupItems();say(kidMiss4(tale4("badKid")))});return;
  }
  if(!on.shirt){shakeEl(".kid4w");noiseBurst(.2,.16,900);say(kidMiss4(g4("它不認得路。")));return}
  f.kidOk=true;successSnd();goBack();
  pick4("kid4",1,62,66,function(){say(tale4("ans4"),function(){renderHotspots();updateObjective()})});renderHotspots();renderProgress();
}

/* ================= 題 5：誰在呼吸 ================= */
function stool4(){
  var f=S.flags,k=S.selected;dropSel1();
  if(k!=="kid4"){say(g4("放在這裡。"));return}                                                                                    /* [增] */
  f.kidSet=true;take("kid4");if(has("box4"))take("box4");f.inb={};renderHotspots();updateObjective();
  say(tale4("q5a",{"咳嗽就停了一下":coughSnd}),function(){
    S.busy=true;$("phone").classList.add("veil4");
    after3(900,function(){f.dawn=true;setSceneBg();$("phone").classList.remove("veil4");renderHotspots();
      say(tale4("q5b",{"他睡得很安穩":speak4("c"),"有人咳了一聲":coughSnd}),renderHotspots)});
  });
}
function hsDawn4(f){
  hs3(18,50,"程硯秋",tell4("yanCold"),18,10);
  /* 紙條比完以後，不論點哪一個都接著脫汗衫，不回到比完的近照 */
  function shirt(){dropSel1();enterCloseup("c4shirt")}
  hs3(54,61,"紙人小孩",f.stripsOk?shirt:kidLook4,16,23);
  hs3(72.5,45.4,f.stripsOk?"紙人小孩的汗衫":"桌上剪剩的紙條",f.stripsOk?shirt:function(){dropSel1();enterCloseup("c4breath")},15,7);
}
function kidLook4(){dropSel1();var f=S.flags;f.breathSeen=true;renderHotspots();say(seenT4("breath"))}
function strip4(m){return '<div class="strip4'+(m?" "+m:"")+'"><i></i></div>'}
function breathView4(f){
  var st=f.st5||{},h=tg1("a",46.5,47,13,20,"孩子的鼻子下",st.a!=null?"":'<i class="dash4"></i>')+tg1("b",59.5,47,13,20,"紙人的臉前",st.b!=null?"":'<i class="dash4"></i>');
  ["0","1"].forEach(function(i){var at=st.a===i?"a":st.b===i?"b":"";h+=pc1("p"+i,strip4(at==="b"?"blow4":at?"still4":"lie"),at==="a"?46.5:at==="b"?59.5:38+i*24,at?50:78,at?8:16,at?17:7,"紙條")});
  return h;
}
function breathMount4(box,f){
  wirePieces(box,function(p,t){
    dropSel1();if(!p||f.stripsOk)return;var st=f.st5=f.st5||{},i=p.slice(1);
    if(st.a===i)delete st.a;if(st.b===i)delete st.b;st[t]=i;paperSnd();renderCloseupItems();
    function next(){
      if(st.a!=null&&st.b!=null){after3(2600,function(){
        f.stripsOk=true;say(tale4("strips"),function(){swap3("c4shirt");say(tale4("sleeve"))});
      })}else after3(1300,function(){say(t==="a"?g4("……再放一條。"):q4("長生，你在做什麼？"))});
    }
    if(t==="b"&&!(f.told||{}).breath){f.breathSeen=true;say(seenT4("breath"),next)}else next();
  });
  /* 還沒擺好的紙條，放回桌上 */
}
function shirtView4(f){
  var s=f.sl||{},ln='<svg class="full3" viewBox="0 0 100 100" preserveAspectRatio="none">'+(s.L?"":'<path class="th4" d="M84 66Q70 52 49 53"/>')+(s.R?"":'<path class="th4" d="M17 64Q30 52 46 53"/>')+"</svg>";
  return ln+tg1("R",18,68,20,20,"它的右袖","")+tg1("L",82,64,20,16,"它的左袖","")+tg1("C",47,54,22,10,"領口","")+
    ci1('<div class="wave5">'+artImg("scene_hand_candy")+"</div>",74,33,34,19,"flat3")+(s.L?"":ci1('<div class="flip2">'+artImg("scene_hand_left")+"</div>",84,78,30,17,"flat3"));
}
function shirtMount4(box,f){
  function no(t){return miss2("slv",q4(t),q4("它右手抓著。先動沒在抓的那一邊。"))}
  wirePieces(box,function(p,t){
    dropSel1();var s=f.sl=f.sl||{};if(s[t]||f.shirtOff)return;
    if(t==="C"&&!(s.L&&s.R)){coughSnd();shakeEl(".full3");say(no("不行。"));return}
    if(t==="R"&&!s.L){tight4();shakeEl('[data-target="R"]');say(no("不放。"));return}
    s[t]=1;threadSnd();renderCloseupItems();
    if(t==="L"){say([n2("她的左手一動，袖口就鬆了。快得像在解一個打了很多年的結。")]);return}
    if(t==="R"){say(tale4("slR",{"糖紙沙沙":paperSnd}));return}
    f.shirtOff=true;paperSnd();showCloseup("c4shirt");renderHotspots();
    say(tale4("slC"),function(){
      goBack();S.history=[];renderHotspots();renderProgress();
      say(tale4("ans5",{"猛地吸了一大口氣":function(){windGust(.8)},"怎麼又燒了":speak4("c")}).concat(tale4("ans5b")),night15_4);
    });
  });
}
function night15_4(){
  blackSay(black4("two","yard4",{"九月十五":{lock:300}}),function(){
    var f=S.flags;f.d15=true;go4("work");pick4("medicine",4,45,64,function(){renderHotspots();updateObjective()});
  });
}

/* ================= 題 6：學話的門 ================= */
function takeLantern4(){
  var f=S.flags;dropSel1();f.lanternGot=true;renderHotspots();
  pick4("lantern4",1,48,31,function(){
    renderHotspots();
    say(tale4("lantern"),function(){if(!docRead("d4road"))say([n2("提燈拿下來，後面的牆上，露出一頁手記。")],function(){openDoc("d4road",renderHotspots)})});
  });
}
function workDoor4(){
  var f=S.flags;dropSel1();
  if(!f.d15){openMap4();return}
  if(f.alleyIn){go4("alley");return}
  if(!has("lantern4")){say(g4("太黑。"));return}
  doorOpenSnd();say(tale4("go"),function(){f.alleyIn=true;go4("alley")});
}
/* 她不說話，只比手勢。go 往前，ear 耳朵和門，back 耳朵和後面 */
function hush4(k){
  var ear='<svg viewBox="0 0 60 80"><path d="M16 34Q14 8 34 8Q54 10 50 34Q46 48 38 54Q36 70 24 68M24 34Q26 20 36 22Q42 28 34 36" fill="none" stroke="#f0dfb4" stroke-width="5" stroke-linecap="round"/></svg>',
      door='<svg viewBox="0 0 60 80"><path d="M10 6H50V74H10ZM30 6V74M24 42h2M34 42h2" fill="none" stroke="#f0dfb4" stroke-width="5"/></svg>',
      arr='<svg viewBox="0 0 60 80"><path d="M30 '+(k==="back"?"12V64M12 48L30 66L48 48":"68V16M12 32L30 14L48 32")+'" fill="none" stroke="#f0dfb4" stroke-width="6" stroke-linecap="round"/></svg>';
  playUseAnimation(fig4("portrait_qing_hush")+'<p>'+(k==="go"?arr:ear+(k==="ear"?door:arr))+"</p>","hush4",1900);
}
var DOOR4={rice:{a:"cu_door_rice",v:"rice",l:["樓梯堆了米袋，我下不來。","門板下面有個洞，你從那裡遞。"]},tailor:{a:"cu_door_tailor",v:"c",l:["他睡得很安穩。","怎麼又燒了？他剛才明明好了！"]},smith:{a:"cu_door_smith",v:"smith",l:["門栓重，我一隻手抱著他。","你聞到沒有？爐子剛熄。"]}};
/* 敲兩下，門裡說一句，畫面上有聲紋 */
function doorSay4(v,t,more){
  var f=S.flags;S.busy=true;knockHit();setTimeout(knockHit,480);
  after3(1250,function(){
    $("useAnim").innerHTML='<div class="waves4">'+wave4(v,t)+"</div>";
    say([["門裡",t,function(){murmur4(v,t)}]].concat(more||[]),function(){$("useAnim").innerHTML=""});
  });
}
/* 藥包先暫放在門上，三戶都對才一起交出去。手上＋門上永遠是四份 */
function packAt4(k,how){return how==="hand"?(k==="rice"?[37,58]:[50,51]):[50,70.5]}
function doorView4(k){return function(f){
  var put=(f.put||{})[k],a=put?packAt4(k,put):[50,80],h=tg1("door",50,34,56,40,"敲門","");
  h+=tg1("gap",50,53,22,15,"門縫，交到手裡",put==="hand"?"":'<i class="dash4"></i>')+(k==="rice"?tg1("hole",33,58,14,9,"門板下的洞，交到手裡",""):"")+tg1("sill",50,71,58,8,"門檻，放在上面",put==="sill"?"":'<i class="dash4"></i>');
  if(put)h+=tg1("back",50,82,40,9,"手邊，把藥拿回來","");
  return h+pc1("pk",artImg("item_medicine"),a[0],a[1],17,9.6,put?"門上的藥包，點一下拿回來":"藥包");
}}
function doorMount4(k){return function(box,f){
  wirePieces(box,function(p,t){
    dropSel1();var put=f.put=f.put||{},hd=f.heard4=f.heard4||{};
    if(t==="back"){if(p&&put[k])back();return}
    if(!p){var n=hd[k]||0;hd[k]=n+1;doorSay4(DOOR4[k].v,DOOR4[k].l[n%2]);return}
    if(t==="door")t="gap";
    if(!hd[k]){say(g4("先聽。"));return}
    if(!put[k]&&S.inv.medicine>1)take("medicine");
    put[k]=t==="sill"?"sill":"hand";paperSnd();renderCloseupItems();
  });
  function back(){delete f.put[k];give("medicine",1);paperSnd();renderCloseupItems()}
  /* 已經放在門上的藥包：拖過去換位置，點一下拿回手上 */
  if((f.put||{})[k]){var pk=box.querySelector('[data-piece="pk"]');pk.addEventListener("click",function(){if(!S.busy&&pk.isConnected&&pk.classList.contains("picked"))back()})}
}}
function deepGo4(){
  var f=S.flags,put=f.put||{},hd=f.heard4||{};dropSel1();
  if(f.three){enterCloseup("c4deep");return}
  if(!(hd.rice&&hd.tailor&&hd.smith)){say(g4("先聽。"));return}
  if(!(put.rice&&put.tailor&&put.smith)){hush4("ear");return}
  if(put.rice==="hand"&&put.smith==="hand"&&put.tailor==="sill"){
    f.three=true;if(has("medicine"))S.inv.medicine=1;renderInv();
    blackSay(black4("ans6","rice4",{"米行的門板底下":{over:[[artImg("scene_hand_rice"),36,68,22,22]],snd:paperSnd},"打鐵鋪的門":{bg:"smith4",snd:doorOpenSnd,over:[['<i class="slit4 wide4"></i>',50,42,5,40]]},"多謝少掌櫃":{snd:function(){murmur4("smith","多謝少掌櫃。")},over:[['<i class="slit4 wide4"></i>',50,42,5,40]]},
      "最後是裁縫鋪":{bg:"tailor4",over:[[artImg("item_medicine"),50,70.5,15,8.5]]},"提燈晃了一下":{lock:700,snd:function(){windGust(1)},over:[]},"樓上有個女孩":{snd:coughSnd}}),function(){
      f.deepIn=true;S.history=[{scene:"alley",view:null}];S.view="c4deep";showCloseup("c4deep");renderHotspots();say(tale4("deep"));
    });return;
  }
  /* 放法和上次一樣：不重演，也不算錯 */
  var lp=f.lastPut;if(lp&&["rice","tailor","smith"].every(function(k){return lp[k]===put[k]})){say(g4("還是一樣。"));return}
  /* 有一戶不對：只看得到那隻手，看不出是哪一扇門。藥包留在門上 */
  f.lastPut=JSON.parse(JSON.stringify(put));
  $("useAnim").innerHTML='<div class="wethand4">'+artImg("scene_hand_wet")+"</div>";windGust(1.4);S.busy=true;
  var m=f.miss=f.miss||{};m.door=(m.door||0)+1;
  after3(1700,function(){
    $("useAnim").innerHTML="";failSnd();
    say((m.door===1?[n2("我猛地把手收回來。")]:[]).concat([[GS,"有一戶不對。"]]),function(){if(m.door%3===0)hush4("ear")});
  });
}
/* 巷底：放下，退三步，不應聲 */
var hold4=null;
function deepView4(f){
  var h="",sc=[1.26,1.17,1.08,1][f.step||0];
  $("closeupBg").style.transform="scale("+sc+")";
  h+='<div class="deep4" style="transform:scale('+sc+')">'+tg1("door",50,40,54,46,f.dput?"門":"敲門","");
  if(!f.dput)h+=tg1("gap",50,53,20,14,"門縫","")+tg1("sill",50,70,58,8,"門檻，放在上面",'<i class="dash4"></i>');
  if(f.dput&&!f.dgone)h+=(f.step?ci1(artImg("item_medicine"),50,70,14,8,"slip4"):tg1("got",50,70,18,10,"門檻上的藥",artImg("item_medicine")));
  h+="</div>"+'<div class="gloom4 g'+(f.step||0)+'"></div>';
  if(!f.dput)h+=pc1("pk",artImg("item_medicine"),50,83,17,9.6,"藥包");
  else if((f.step||0)<3)h+=benchBtn("back","往後退一步",50,80);
  return h;
}
function deepMount4(box,f){
  if(f.dput&&S.history.length){S.history=[];updateBack()}
  wirePieces(box,function(p,t){
    dropSel1();if(f.dgone)return;
    if(t==="got"&&!p){f.dput=false;S.history=[{scene:"alley",view:null}];paperSnd();renderHotspots();return}
    if(f.dput){if(t==="door")out4();return}
    if(!p){
      if(t==="sill")return;
      var n=f.dk||0;f.dk=n+1;
      doorSay4("q",n%2?"外面風大，進來坐坐。":"藥放門口就好，別敲門。",n?null:tale4("deepK",null,1));return;
    }
    if(!f.dk){say(g4("先聽。"));return}
    if(t!=="sill"){out4();return}
    f.dput=true;f.step=0;S.history=[];paperSnd();renderHotspots();
  });
  onAct(box,"back",function(){
    dropSel1();f.step=(f.step||0)+1;steps4(1);renderCloseupItems();
    if(f.step<3){after3(700,function(){});return}
    after3(600,function(){say(tale4("back3",{"應該的":function(){murmur4("g","應該的。");$("useAnim").innerHTML='<div class="waves4">'+wave4("g","應該的。")+"</div>"}}),function(){$("useAnim").innerHTML="";wait4()})});
  });
}
/* 操作權還在玩家手上：約五秒不碰門，才往下 */
function wait4(){
  var f=S.flags;clearTimeout(hold4);S.history=[];updateBack();
  /* 等的時候，藥一寸一寸往門縫裡移 */
  var sl=document.querySelector("#closeupItems .slip4");if(sl){sl.classList.remove("creep4");void sl.offsetWidth;sl.classList.add("creep4");[900,1900,2900,3900].forEach(function(t){setTimeout(function(){if(S&&S.flags===f&&sl.isConnected&&f.step===3&&isIdle())noiseBurst(.18,.035,700)},t)})}
  hold4=setTimeout(function again(){
    if(!S||S.flags!==f||S.view!=="c4deep"||f.step!==3||f.dgone)return;
    if(!isIdle()){hold4=setTimeout(again,1200);return}
    say(tale4("hold",{"不見了":function(){f.dgone=true;noiseBurst(.2,.08,900);renderCloseupItems()},"咳了一聲":coughSnd}),function(){
      take("medicine",S.inv.medicine);if(has("lantern4"))take("lantern4");
      blackSay(black4("out6","alley4",{"走出巷口":{lock:300}}),day16_4);
    });
  },5000);
}
function out4(){
  var f=S.flags,m=f.miss=f.miss||{};clearTimeout(hold4);m.deep=(m.deep||0)+1;
  $("phone").classList.add("out4");windGust(1.4);failSnd();S.busy=true;
  after3(1500,function(){$("phone").classList.remove("out4");f.dput=false;f.step=0;S.history=[{scene:"alley",view:null}];renderHotspots();if(m.deep%3===0)hush4("back")});
}
function dollsView4(){return ""}
