"use strict";
/* ================= 第三章〈新帖〉（2026-12-27 改版） =================
   台詞以 docs/第三章_心聲版逐句劇本.md 為準，長對話在 script3.js；標 [增] 的句子是接操作時補的，
   列在 docs/劇本修正清單.md。文件全文、提示、道具以 docs/第三章_新版規劃.md 為準。
   地點：前鋪 shop、櫃檯後面 front、街口 cross、程家書房 study、書塾 school、
   繡坊前間 emb、繡坊後間 back、後巷 lane、靈堂 hall、天井 courtyard。
   這個檔案：共用、文件、提示、白天的場景、題 1～6。題 7～12 與結尾在 chapter3b.js。 */
var C="程硯秋",X="白小滿",A3="阿桃",H3="桂花";
var j3=j2,w3=w2;
function c3(){return lines(C,Array.prototype.slice.call(arguments))}
function x3(){return lines(X,Array.prototype.slice.call(arguments))}
function dropSel(){if(!S.selected)return false;S.selected=null;renderInv();return true}   /* 第四章也用 */
/* 第四章也用 */
var ROSTER3=[["taohua","阿桃",.92],["shitou","石頭",.88],["aman","阿滿",.95],["xiuying","秀英",.86],["cheng","程硯秋",.3],["adi","阿弟",.9],["guihua","桂花",.94],["lu","陸景行",.85]];
var CARD_SMALL='<svg viewBox="0 0 120 80"><path d="M10 22L92 8L112 56L28 74Z" fill="#8d2320" stroke="#2e0909" stroke-width="4"/><path d="M26 28L88 18L100 52L38 64Z" fill="none" stroke="#c9a24a" stroke-width="3"/></svg>';

["cross","study","school","emb","back","lane"].forEach(function(k,i){SCENES[k]={img:"",name:["街口","程家書房","書塾教室","繡坊前間","繡坊後間","後巷"][i]}});
STORY_BG.dawn3="bg_shop_dawn";STORY_BG.lane3="bg_backlane";STORY_BG.cross3="bg_crossroad_night";STORY_BG.shoes3="story_shoes";STORY_BG.seal3="story_seal";STORY_BG.fold3="story_sedan_fold";STORY_BG.open3="cu_sedan_open";STORY_BG.cake3="story_cake";
STORY_BG.court3="bg_courtyard_night";STORY_BG.night3="bg_shop_night";STORY_BG.led3="cu_ledger";STORY_BG.guard3="cu_hand_guard";

/* ---------------- 道具 ---------------- */
item2("tassel","轎穗","紅色的穗子，穗頭繡著喜字，沾著晨霧的水氣。紙轎的轎簾上才有這種穗子。","item_tassel","它是從一頂紙轎的轎簾上掉下來的。找到那頂轎子，再把它繫回去。",{red:true});
item2("charcoal","炭條","師傅打樣用的炭條。輕輕塗過去，凹下去的地方不會沾上。","item_charcoal3","帳本最後一頁有凹痕。選它，在帳頁上來回塗。");
item2("newCard","新帖","紅色喜帖，新郎寫著程硯秋，新娘那一欄是空的。右下角有一枚很淡的圓印。","assets/base/item_invitation.png","這張帖子不能燒、不能撕。先帶著，要退的時候會用到。",{red:true,doc:"d3card"});
item2("embScissors","繡剪","白小滿的繡剪，柄上纏著青色絲線，還繫著一條布條。「借用，歸架。」","item_embroidery_scissors","繡繃背面太緊的線頭、嫁衣上的盤扣和線結，都用它。");
item2("backKey","後間鑰匙","藏在青色線軸後面的鑰匙，柄上纏著青線。","item_back_key","選它，點繡坊前間後面那扇門。");
item2("drawings","孩子的畫","石橋和書塾外兩張畫，疊在一起。看得到四個轎夫的高矮，也看得到腳印的深淺。","item_drawings3","畫的是轎子接人時的站法。在後巷可以點左上方的牆，釘著對照。不釘也沒關係。");
item2("lantern3","提燈","阿桃塞過來的提燈。燈光往下照，看得見地上很細的東西。","item_lantern","掀開地上的油紙，選它，把燈放低，慢慢移過去。");
item2("cake3","桂花糕","桂花包好的糕，還溫著。兩塊，替他們留的。","item_cake","紙人小孩只認甜的。剩下的那塊，先留著。");
item2("shoe3","繡鞋","左腳那一隻，鞋底朝上。前掌縫著一塊月牙形的補丁，少了一針。","item_shoe","翻過來的鞋底，和地上的腳印比比看。");
item2("ring","銅扳指","顧長生的銅扳指，磨得發亮，內側刻著一個小小的「生」字。","item_ring","師傅的印。最後一步才用得到，想清楚該由誰來蓋。",{keep:true});
ART.item_charcoal3={src:svgUri('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256"><path d="M40 190L188 46L216 70L66 216Z" fill="#23201d" stroke="#0a0908" stroke-width="6"/><path d="M58 192L196 60M72 204L206 72" stroke="#5d574e" stroke-width="5" opacity=".7"/><path d="M40 190L66 216L34 222Z" fill="#3a352f"/></svg>')};
function itemHints3(k,f){
  if(k==="newCard"&&f.retOn)return "蓋頭放回去、帖背也寫好以後，由新郎把它放回轎裡。";
  if(k==="embScissors"&&f.found)return "一個人按住，一個人剪。選好手，再選要剪的結。";
  if(k==="lantern3"&&f.wrote)return "筆擱下了，紙上還有聲音。選它，從旁邊低低地照那張紙。";
  if(k==="cake3"&&S.inv.cake3===1)return "只剩一塊了。先留著，兩個人慢慢吃。";
}

/* ---------------- 可讀文件 ---------------- */
function hw3(k,t){return '<span class="hw3 hw-'+k+'">'+t.split("").map(function(c){return "<i>"+c+"</i>"}).join("")+"</span>"}
DOCS.d3cal={style:"calendar",body:["民國二十三年","#九月","#廿三","星期日","","~舊曆八月十五","~中秋"]};
DOCS.d3card={style:"invite",flip:"d3back",body:["謹訂於中秋之夜","新郎　"+hw3("q","程硯秋"),"新娘　　　　　","戌時三刻，開門迎親。","子時正，拜堂。","",'<span class="stamp3" aria-label="一枚很淡的圓印，中間一個生字">生</span>']};
DOCS.d3back={style:"invite",flip:"d3card",body:["~（背面）","","{新郎不來，新娘可替。新娘不來，新郎可替。}",""]};
DOCS.d3roster={style:"manual",title:"時疫病童",body:["~望津鎮　民國三年",'<span class="faint3" id="faint3">程硯秋</span>　兩歲　　鎮東書塾後',"阿桃　　　　　　北巷底","石頭　　三歲　　打鐵鋪","阿滿　　　　　　米行樓上","秀英　　　　　　裁縫鋪","阿弟　　　　　　渡口邊","桂花　　　　　　街口","陸景行　未滿月","","{八人，皆於九月十六夜退熱。}"]};
DOCS.d3wed={style:"invite",body:["謹訂於國曆九月廿四日","程硯秋　白小滿","結為夫婦","敬備薄酒，恭請","顧師傅　光臨","","~您說記錯人了。我沒有。您那一桌，我留了二十年的位子。","~硯秋"]};
DOCS.d3manual={style:"manual",title:"扎紙手記",body:["#傘與燈","傘要桐油。油過的紙，水站不住。","燈要礬水。礬過再晾，火舔不進。","{上了油的紙，不吃礬。}","#轎","轎從出帖的門口起，到落名的人那裡接人。","四個人，四個樣。腳下的印子深，肩上的就重。","接人，有接人的站法。{要它退，四個人斜著對換。}","轎身少一件，它來得了，接不了人，也回不了頭。","","~誰出的帖，誰收回去。別人代收，不作數。"]};
DOCS.d3recipe={style:"bill",title:"沈家藥鋪",body:[hw3("q","程硯秋")+"　兩歲","柴胡　鉤藤　麥冬　各一錢","退熱、鎮驚、護心，按次序下。","{夜裡若不哭了，不是好了。立刻來敲門，幾更都行。}","","民國三年九月",">"+hw3("q","青蘅")]};
DOCS.d3dowry={style:"letter",title:"嫁　妝",body:["被面兩床　枕頭一對","繡架一座（要放書房，他答應了）","紅蓋頭一方　自己繡","喜服一件　他的。袖口多繞一圈線，他寫字會磨破。","嫁衣一件　我的。最後才繡。","{別的線都可以拆。青線是我收尾的，不能拆。}",">"+hw3("x","白小滿")]};
DOCS.d3notes={style:"letter",title:"備　課",body:["國文　第十二課","先認字，再抄寫。每字三遍。","小寶把「行」寫成了「街」，明天再教一次。",">"+hw3("c","程硯秋")]};      /* 內文 [增] */
DOCS.d3rite={style:"invite",title:"迎親次序",body:["一　掌櫃用印，出帖","二　起轎。店裡兩個人扶轎槓，一左一右","三　到門。守店的敲三下","四　新郎應門，從轎裡取帖","五　新人在帖背落名。男左女右，各寫各的","六　新娘從轎裡取蓋頭，自己蓋上","七　新娘上轎，放下轎簾","","{一步接一步，不可跳，不可倒。倒了，就不成親。}"]};
DOCS.d3work={style:"manual",title:"派工簿",body:["李家　牡丹　金線收邊　對襟","~九月初十已交","周家　鴛鴦　金線收邊　右襟","~九月十五已交","#自用　鴛鴦　青線收邊　右襟","","{自用這件，鴛鴦不點睛。點了眼，牠們就飛走了。}"]};
DOCS.d3plan={style:"letter",title:"教　案",body:["這個禮拜，每天都有一個孩子畫紅轎子。問了，都說是夢到的。","禮拜六，小寶交的是白紙。先掛著，禮拜一再補。"]};
DOCS.d3bue={style:"notice",body:["一平一凸，是。","兩凸，不是。","兩平，不答。"]};

/* ---------------- 三級提示與目標句 ---------------- */
HINTS.c3a=["磚上有半個印子。另一半能被風吹走嗎？","水痕接好後，看看哪隻腳一路帶著碎紙。","櫃檯放燕尾，中間放雲頭，門邊放花瓣。用鑷子補齊燕尾，從缺口沿左印追到門邊。"];   /* 依進度改，見 footHints3 */
HINTS.c3b=["帳頁上有凹痕，拿炭條塗塗看。","「禾」在左邊，又是新郎。同一個人，名冊上有，慰問信底下也有。","顏料桌拿炭條，在帳頁上塗出字痕。打開名冊，掀開旁邊的慰問信，兩張紙都選程硯秋。"];
HINTS.c3c=["手記有一頁寫傘和燈。","兩樣都要塗。先拿碎紙試，哪一種次序兩樣都擋得住。","先塗礬水，掛到線上晾乾，再塗桐油。碎紙試過，在套子上再做一次。"];
HINTS.c3d=["新娘欄用眼睛看不到，屋裡有一面蓋著的鏡子。","兩個名字是兩個人寫的。牆上和桌上有他們的字。","照鏡後，新郎欄對藥方，新娘欄對嫁妝單子。"];
HINTS.c3go=["帖子在新郎家裡。","街口往書塾後面走，就是程家。","到程家，照門上紅紙寫的，敲兩下，停一會兒。"];                         /* [增] */
HINTS.c3e=["留言在背面。哪一根，是她自己收的邊？","拿嫁妝單子，對程先生的袖口。兩股並著走的青線，不能拆。","hoop"];
/* 第三級看繡繃在哪裡、剪刀拿了沒有 */
function hoopHint3(f){
  var cut="拆紅線，再拆金線，留青線。";
  if(!f.hoopBackSeen)return "書桌上的繡繃，翻到背面。剪刀在繡坊的櫃檯上。";
  if(f.hoopAt==="emb")return has("embScissors")?"繡坊櫃檯上的繡繃。"+cut:"繡坊櫃檯上，先拿繡剪，再點旁邊的繡繃。"+cut;
  return has("embScissors")?"書桌上的繡繃。選繡剪，"+cut:"直接去繡坊，程先生會帶著繡繃。櫃檯上拿繡剪，"+cut;
}
HINTS.c3f=["畫上沒有日期，看天上。","月亮一天比一天圓。站法要看側面和背後那兩張。","生記門口、街口、石橋、書塾外、繡坊後巷；再選石橋和書塾外。"];
HINTS.c3key=["留言說了鑰匙在哪裡。","繡坊前間那面線櫃，找青色最深的那一軸。","線櫃最下面一排、左邊數來第二個，推一下，再拿鑰匙開後間的門。"];                 /* [增] */
HINTS.c3g=["她自己的嫁衣，派工簿有寫。","看哪一邊的襟在上面，再看鴛鴦的眼睛。","中間那件。選繡剪，剪第一顆盤扣。"];
HINTS.c3h=["看線從哪裡牽到哪裡。","先剪只連著一處的，把連著的那處按住。","左袖按領口，右袖按腰，腰按領口，最後剪領口，按住嘴上的線。"];
HINTS.c3i=["轎槓上的磨痕和地上的泥印，留著它來接人時的站法。","先照痕跡認出原來的四個人，再斜著對換。","前左高輕、前右高重、後左矮輕、後右矮重，再繫回轎穗，推轎槓。"];
HINTS.c3j=["掀開油紙，把燈放低。","椅子旁邊那雙鞋，翻過來看鞋底。","掀開油紙，選提燈，放低，從門檻照到椅子前；再選繡鞋，兩排腳印都對一個有月牙印的左腳。"];             /* 依規劃第 10 題拆成前後兩段 */
HINTS.c3k=["筆尖什麼時候抬起來？有人看著的時候。","","紙人轉牆、桂花糕給小孩、兩人轉身、同心結給景行、布矇眼，最後點「轉開視線」，聽到擱筆再回頭。"];
/* 第二級說出還有誰朝著桌面 */
function eyesHint3(f){
  var a=[["tRack","架上的紙人"],["tChild","紙人小孩"],["tCouple","程先生和小滿"],["tJing","我"],["tBlind","挽月自己"]].filter(function(x){return !f[x[0]]}).map(function(x){return x[1]});
  return a.length?"還朝著桌面的，有"+a.join("、")+"。":"大家都轉開了。剩下的那一雙，在畫面外面。";
}
HINTS.c3l=["筆擱下了，紙上還有聲音。","腳印是怎麼看見的，紙也一樣。","選提燈，低低地照那張紙。"];                                                  /* [增] */
HINTS.c3m=["先問印在哪裡。","在他身上，不在棺木裡。他昨夜用的是誰的身體？","打開供桌上摺好的長衫。"];
HINTS.c3n=["程先生把迎親的次序帶來了，攤在櫃檯上。","倒過來走，每一步做相反的事。誰出的帖，誰收。","reverse"];
HINTS.c3o=["櫃檯上還有一塊糕。","他答應了三個月。","點櫃檯上的桂花糕。"];                                                                     /* [增] */
var RET_HINT3=["選白小滿，再點轎簾。","選白小滿，再點紅蓋頭。","選白小滿，點硃砂筆，在右邊寫「不」；換程硯秋，在左邊寫「替」。","選程硯秋，再選新帖，點轎子裡面。","選陸景行，點轎門。","選陸景行扶一邊的轎槓，再選蘇挽月扶另一邊。","選蘇挽月，再選銅扳指，點帳本。"];
function readyHoop3(f){return f.hoopBackSeen&&!f.msgRead}
function current3(f){
  if(!f.footDone){footHints3(f);return "c3a"}
  if(!f.rosterDone)return "c3b";
  if(!f.guardDone)return "c3c";
  if(f.bye)return "c3o";
  if(f.ringDone){HINTS.c3n[2]=RET_HINT3[Math.min(6,f.rs||0)];return "c3n"}
  if(f.noSeen)return "c3m";
  if(f.wrote)return "c3l";
  if(f.selfKnown){HINTS.c3k[1]=eyesHint3(f);return "c3k"}
  if(f.night)return "c3j";
  if(f.freed)return S.scene==="school"&&!f.drawTaken?"c3f":laneHint3(f);   /* 畫是選做的，不叫人回書塾 */
  if(f.found)return "c3h";
  if(S.scene==="school"&&!f.drawTaken)return "c3f";
  if(!f.chengIn)return "c3go";
  if(!f.cardDone)return "c3d";
  if(!f.msgRead){HINTS.c3e[2]=hoopHint3(f);return "c3e"}
  if(!f.backOpen)return "c3key";
  return "c3g";
}
/* 站對了，只剩轎穗 */
function laneHint3(f){
  var ok=(f.bear||[]).join("")==="0123";
  HINTS.c3i[0]=ok?"站對了。轎簾上還缺一樣。":LANE_H3[0];HINTS.c3i[1]=ok?"清晨撿到的轎穗，是它掉的。":LANE_H3[1];HINTS.c3i[2]=ok?(f.tasselTied?"推轎槓。":"選轎穗，點轎簾，再推轎槓。"):LANE_H3[2];
  return "c3i";
}
var LANE_H3=HINTS.c3i.slice();
function goal3(f){
  if(f.bye)return "還剩一塊桂花糕。";                                                              /* [增] */
  if(f.retOn)return "接人是一步一步來的。退呢？";
  if(f.ringDone)return "誰出的帖，誰收回去。先回前鋪。";
  if(f.noSeen)return "帖退得回去嗎？去問師傅。";
  if(f.night)return "昨夜我做了什麼，我要知道。";
  if(f.freed)return "轎子還在等。讓它退回去。";
  if(f.msgRead)return "繡坊後間。誰都別叫她的名字。";
  if(f.hoopAt==="emb")return "繡繃背面壓著她的話。剪刀，坊裡就有。";                                  /* [增] */
  if(f.cardDone)return "她替他去了。她留下的東西，都在這間書房和繡坊。";
  if(f.rosterDone)return "帖子在程家。先去找新郎。";
  if(f.footDone&&f.dent)return "它走之前寫了東西。寫給誰？";
  return f.footOk?"門檻縫裡，夾著一點紅的。":"這串腳印，是進來的，還是出去的？";
}

/* ---------------- 走動與座標 ---------------- */
var PATH3={shop:[],front:["shop"],cross:["shop","front"],study:["shop","front","cross"],school:["shop","front","cross"],emb:["shop","front","cross"],back:["shop","front","cross","emb"],lane:["shop","front","cross","emb","back"],hall:["shop"],courtyard:["shop","hall"]};
function go3(id){S.history=PATH3[id].map(function(s){return {scene:s,view:null}});goScene(id)}
/* 書房的門與銅鏡貼近兩側，窄螢幕改成以寬度為準、靠上對齊 */
function wide3(){var p=$("phone");return S.scene==="study"&&!S.view&&p.clientWidth/p.clientHeight<.5625}
function pos3(x,y){var p=$("phone");return wide3()?{x:x,y:y*(p.clientWidth/.5625)/p.clientHeight}:picPos(x,y)}
function fr3(x,y,w,h){var a=pos3(x-w/2,y-h/2),b=pos3(x+w/2,y+h/2);return [(a.x+b.x)/2,(a.y+b.y)/2,b.x-a.x,b.y-a.y]}
function si3(html,x,y,w,h,cls){var p=fr3(x,y,w,h);return sceneItem(html,p[0],p[1],p[2],p[3],cls)}
function hs3(x,y,label,fn,w,h){
  var p=fr3(x,y,w,h),l=Math.max(0,p[0]-p[2]/2),r=Math.min(100,p[0]+p[2]/2);
  if(r-l<9){if(l<=0)r=9;else l=r-9}
  hotspot((l+r)/2,p[1],label,typeof fn==="function"?fn:function(){dropSel1();say(fn)},r-l,p[3]);
}
var RISE3={courtyard:91};
function rise3(s){return RISE3[s]?picPos(50,RISE3[s]).y/100*$("phone").clientHeight-$("inventory").offsetTop:0}
function pick3(k,n,x,y,cb){var p=pos3(x,y);takeIntoInventory(k,n,p.x,p.y-(S.view?0:Math.max(0,rise3(S.scene))/$("phone").clientHeight*100),cb)}
function doc3(id,after){return function(){dropSel1();openDoc(id,function(first){renderHotspots();if(first&&after)after()})}}
/* 換一張近照，不留在返回的路上 */
function swap3(v){S.view=v;showCloseup(v);renderHotspots()}
function zoom3(html,cls,btns,cb){
  openModal('<div class="zoom3 '+(cls||"")+'">'+html+"</div>"+(btns||"")+'<button class="card-x" id="mClose" aria-label="放回去">✕</button>',true);
  $("mClose").addEventListener("click",function(){clickSnd();closeModal();if(cb)cb()});
}
/* 把近照的一小塊放大來看：k 是放大倍數，x、y 是圖上要看的點 */
function zoomArt3(key,x,y,k,flip,over){
  return '<div class="za3'+(flip?" flip2":"")+'" style="background-image:url('+art(key)+");background-size:"+k*100+"% auto;background-position:"+((x/100*k-.5)/(k-1)*100)+"% "+((y/100*k*16/9-.5)/(k*16/9-1)*100)+'%"></div>'+(over||"");
}
function bg3(s,f){
  return art({shop:!f.night?"bg_shop_dawn":f.tRack&&!f.wrote?"bg_shop_turned":"bg_shop_night",front:"bg_front",cross:f.night?"bg_crossroad_night":"bg_crossroad_dawn",study:"bg_study",school:"bg_school",
    emb:"bg_embroidery_front",back:f.freed?"bg_backroom_dusk":"bg_backroom",lane:"bg_backlane",hall:"bg_hall",courtyard:"bg_courtyard_night"}[s]);
}
function tint3(s,f){
  var t=s==="study"&&$("phone").clientWidth/$("phone").clientHeight<.5625?"wide-bg":"";
  if(s==="courtyard")return "t-moon";
  if(f.night)return t+(s==="study"?" t-late3":"");
  if(f.freed&&/^(shop|front|cross|study|school|emb)$/.test(s))return t+" t-dusk3";
  if(s==="front")return "t-early3";
  return t;
}

/* 走進一個地方 */
function entered3(){
  var f=S.flags,s=S.scene;
  if(backEarly3(f))return;
  if(f.night)f.riteTaken=true;
  if(S.view)return;
  function once(k,ls,cb){if(f[k])return false;f[k]=true;say(ls,cb);return true}
  if(s==="cross"&&!f.night&&once("crossIn",tale3("street",{"挑起一個角":paperSnd})))return;
  /* 離開程家：蓋頭、儀注一起帶走；繡繃還沒解開，就由程硯秋帶著 */
  if(s==="study"&&f.hoopAt==="cheng"){f.hoopAt="";renderSceneItems();renderHotspots();say(tale3("carryBack"));return}
  if(s!=="study"&&!f.night&&f.hoopBackSeen){
    var go=[],take3=!f.msgRead&&!f.hoopAt;
    if(!f.veilTaken){f.veilTaken=f.riteTaken=true;go=tale3("veilAuto")}
    if(take3){f.hoopAt="cheng";if(!f.carried){f.carried=true;go=go.concat(tale3("carry"))}}
    if(go.length){say(go,function(){entered3()});return}
  }
  if(s==="school"){
    if(once("schoolIn",tale3("school")))return;
    if(f.drawTaken&&!f.peek){f.peek=true;peek3();return}
  }
  if(s==="emb"){
    var em=[];
    if(!f.embIn){f.embIn=true;em=tale3("emb")}
    if(f.hoopAt==="cheng"){f.hoopAt="emb";renderSceneItems();renderHotspots();updateObjective();em=em.concat(tale3("carryEmb"),f.scisGot?[]:tale3("embStudy"))}
    if(em.length){say(em);return}
  }
  if(entered3b)entered3b(f,s,once);
}

/* ================= 圖案 ================= */
var PATCH3='<path d="M13 36Q30 60 48 34Q46 58 30 60Q16 58 13 36Z" fill="none" stroke="currentColor" stroke-width="3"/><path d="M15 46l-4 4M19 54l-4 5M41 55l4 5M46 45l4 3" stroke="currentColor" stroke-width="3"/>';   /* 中間那一針少了 */
var SOLE3="M30 4C46 4 53 24 51 44C50 60 43 68 43 84C45 104 40 126 28 126C16 126 14 108 15 90C16 72 8 60 8 40C8 18 16 4 30 4Z";
function print3(left,o,rot,cls){
  return '<svg class="print3 '+(cls||"")+'" viewBox="0 0 60 130" preserveAspectRatio="none" aria-hidden="true" style="opacity:'+o+";transform:rotate("+(rot||0)+'deg)"><g'+(left?"":' transform="translate(60 0) scale(-1 1)"')+'><path d="'+SOLE3+'" fill="currentColor" fill-opacity=".55" stroke="currentColor" stroke-opacity=".5" stroke-width="2"/><path d="M12 66Q28 74 46 66M15 92Q28 98 42 92" stroke="#1a110a" stroke-opacity=".4" stroke-width="2" fill="none"/>'+(left?'<g style="color:#1a110a">'+PATCH3+"</g>":"")+"</g></svg>";
}
var FOOT3=[[41,79.5,1],[53,73.5,.8],[42,66,.62],[54.5,56.5,.46],[45,45.5,.33],[56,32.5,.21]];
var OILP3='<svg viewBox="0 0 200 120" preserveAspectRatio="none" style="display:block;width:100%;height:100%"><path d="M8 20L150 4L194 88L30 116Z" fill="#8a6c38" fill-opacity=".9" stroke="#2c1d0a" stroke-width="3"/><path d="M40 26L62 108M96 14L122 100M20 60L176 42" stroke="#5c4520" stroke-width="2" opacity=".7"/><path d="M60 40L130 30L140 52L74 64Z" fill="#c9a660" opacity=".35"/></svg>';
var BAR3='<svg viewBox="0 0 24 200" preserveAspectRatio="none" style="display:block;width:100%;height:100%"><path d="M4 4L18 2L21 196L8 198Z" fill="#54391f" stroke="#120a04" stroke-width="3"/><path d="M10 14L13 186" stroke="#2c1b0d" stroke-width="2"/></svg>';
var BOOK3='<svg viewBox="0 0 120 60" preserveAspectRatio="none" style="display:block;width:100%;height:100%"><path d="M10 18L96 6L114 40L24 54Z" fill="#2c3a4c" stroke="#0c1016" stroke-width="3"/><path d="M24 54L114 40V48L26 60Z" fill="#cdbb8e" stroke="#3a2c16" stroke-width="2"/><path d="M58 19L80 16L84 25L62 28Z" fill="#c9b98f"/></svg>';
function sheet3(c){return '<svg viewBox="0 0 100 130" preserveAspectRatio="none" style="display:block;width:100%;height:100%"><path d="M5 6L94 3L97 125L4 127Z" fill="'+c+'" stroke="#2a1a0c" stroke-width="3"/><path d="M78 18V104M64 18V96M50 18V108M36 18V84M22 18V100" stroke="#241608" stroke-width="3" opacity=".6" stroke-dasharray="9 4 14 5"/></svg>'}
function clock3(h,m){
  var s="",i;for(i=0;i<12;i++)s+='<path d="M50 9V'+(i%3?14:19)+'" stroke="#2a1c10" stroke-width="'+(i%3?2.4:4)+'" transform="rotate('+i*30+' 50 50)"/>';
  return '<svg viewBox="0 0 100 100" class="clock3" aria-hidden="true">'+s+'<path d="M50 54V27" stroke="#1a110a" stroke-width="6" stroke-linecap="round" transform="rotate('+((h%12)*30+m/2)+' 50 50)"/><path d="M50 56V15" stroke="#1a110a" stroke-width="3.6" stroke-linecap="round" transform="rotate('+m*6+' 50 50)"/><circle cx="50" cy="50" r="4.5" fill="#1a110a"/></svg>';
}
function time3(f){return f.ringDone?[7,45]:f.night?[7,5]:f.freed?[5,30]:f.msgRead?[1,20]:f.cardDone?[10,30]:[8,0]}

/* ================= 場景裡的物件 ================= */
function items3(f){
  var h="",s=S.scene;
  if(s==="shop"){
    if(!f.night&&!f.paperOn)h+=c1Mini(f);
    if(f.paperOn&&!f.paperOff)h+=si3(OILP3,62,61.5,34,10,"flat3");
    return h+(nightItems3?nightItems3(f):"");
  }
  if(s==="front"){
    h+=si3(BOOK3,84,78,16,4.6);
    h+=si3(BAR3,69.6,47,2.4,23);
    if(!f.paperOn)h+=si3(c1Right(),50,63.5,3.4,2.2,"flat3")+si3(c1Right(),54,60,3.2,2,"flat3");
    else if(!f.paperOff)h+=si3(OILP3,55,62.5,30,7,"flat3");
    if(f.night&&f.riteTaken)h+=si3('<div class="lie3">'+sheet3("#8e2522")+"</div>",28,82,15,4);
    return h;
  }
  if(s==="cross"){
    var t=time3(f),p=f.night?[55,21.2,10]:[54.3,21,10.4];
    h+=si3(clock3(t[0],t[1]),p[0],p[1],p[2],p[2]*.5625,"flat3");
    [["書塾",36.5,33],["程家",47,38.5],["白家繡坊",79,27.5]].forEach(function(a){h+=si3('<b class="sign3">'+a[0]+"</b>",a[1],a[2],a[0].length>2?17:9,2.6,"flat3")});
    if(!f.homeIn){h+=si3(artImg("scene_atao"),23,58,16,17.6,"figure")+si3(artImg("scene_guihua"),82,52,14,15.6,"figure")}
    return h+si3('<i class="paste3"></i>',93,52,9,8,"flat3");
  }
  if(s==="study"){
    h+=si3('<div class="frame3">'+sheet3("#b9a477")+"</div>",52.3,29.5,8,11.5)+(f.riteTaken?"":si3(sheet3("#8e2522"),18.5,24,8.4,12))+si3('<div class="lie3">'+sheet3("#cbbb90")+"</div>",67.5,62.6,11,4)+si3(BOOK3,38.5,57.5,10,3.4);
    if(!f.mirOpen)h+=si3(artImg("scene_mirror_cloth"),90.5,51,19,24);
    if(!f.cardDone)h+=si3(CARD_SMALL,55.5,65.5,13,4.6,f.mirOpen?"take":"");
    if(!f.veilTaken)h+=si3(artImg("item_veil"),71,50,12,5.4);
    if(f.hoopAt)h+=si3(CLOTH3,85.2,67.5,25,10.4,"flat3");
    else if(!f.thR)h+=si3('<svg viewBox="0 0 60 40"><path d="M10 34Q24 10 40 14T54 6" fill="none" stroke="#d6382c" stroke-width="3"/></svg>',85,64,10,4,"flat3");
    return h;
  }
  if(s==="school"){
    var o=f.drawTaken?[0,1,-1,-1,4]:f.dr||DR0;
    o.forEach(function(d,i){if(d>=0)h+=si3('<div class="mini3">'+draw3(d,f)+"</div>",45.5+i*6.9,46.5,6.3,6.4,"flat3")});
    return h+si3('<div class="lie3">'+sheet3("#d8cca6")+"</div>",84,49.4,9,3)+si3('<b class="chalk3">中　秋</b>',60,28,26,8,"flat3");
  }
  return h+(items3b?items3b(f,s):"");
}

/* 繡繃畫在書房背景裡：拿走以後只剩底下墊的紅布；放到繡坊時，剪同一塊圖 */
var CLOTH3='<svg viewBox="0 0 240 180" preserveAspectRatio="none" style="display:block;width:100%;height:100%"><defs><radialGradient id="cl3" cx=".4" cy=".35"><stop stop-color="#6e201a"/><stop offset=".75" stop-color="#4a1310"/><stop offset="1" stop-color="#2c0b09"/></radialGradient><filter id="cb3"><feGaussianBlur stdDeviation="3"/></filter></defs><path d="M10 84Q18 34 78 14Q140 -2 196 20Q240 44 232 96Q222 146 160 166Q88 184 40 152Q4 126 10 84Z" fill="url(#cl3)" stroke="#1e0706" stroke-width="3"/><g filter="url(#cb3)" fill="none" stroke-linecap="round"><path d="M34 96Q90 60 160 78T222 60M50 136Q110 104 190 126M80 30Q104 60 92 104" stroke="#240806" stroke-width="7"/><path d="M36 86Q92 50 160 68T218 52M54 126Q112 94 190 116" stroke="#94352a" stroke-width="4" opacity=".7"/></g></svg>',HOOPIMG3='<div class="hoopimg3"></div>';
/* ================= 熱區 ================= */
function hotspots3(f){
  var s=S.scene;
  if(f.night&&(s==="shop"||s==="front"||s==="cross")){nightHs3(f,s);return}
  ({shop:hsShop3,front:hsFront3,cross:hsCross3,study:hsStudy3,school:hsSchool3}[s]||hs3b)(f,s);
}
function hsShop3(f){
  hs3(53,38,"往後面的門",tell3("hallDoor"),26,34);
  hs3(31,33,"月份牌",tk3doc3("d3cal","cal"),12,8);
  hs3(82,30,"紙人架",tell3("rack",{"都偏向了她":creakSnd}),28,36);
  hs3(92,56,"她的椅子",tell3("chair"),15,15);
  hs3(22,6,"牆角的紙傘",tell3("umbrella"),34,11);
  hs3(66,24.5,"屋簷的燈籠",tell3("lantern"),9,8);
  hs3(13,52,"櫃檯",function(){dropSel1();go3("front")},27,17);
  if(!f.guardDone)hs3(29,77,"顏料桌",table3,52,20);
  if(!f.footDone)hs3(55,63,"地上的水漬",foot3,20,14);
}
/* 月份牌：讀完接對話，之後只看紙 */
function tk3doc3(id,k){return doc3(id,function(){say(tale3(k))})}
function hsFront3(f){
  hs3(54.5,36,"往街上的門",street3,27,32);
  hs3(70,48,"門閂",tell3("bar"),7,24);
  if(!f.rosterDone)hs3(14,73.5,"帳本",ledger3,28,12);
  hs3(51,75,"扎紙手記",doc3("d3manual"),40,11);
  hs3(84,78,"救濟名冊",roster3,17,6.6);
  hs3(89,70.5,"一疊慰問信",function(){dropSel1();if(!f.lettersUp){f.lettersUp=true;paperSnd()}openDoc("d3wed",function(){renderHotspots();if(docRead("d3wed")&&!(f.told||{}).wed)say(seenT3("wed"))})},19,7.6);
  if(!f.footDone)hs3(54,61.5,"地上的水漬",foot3,20,10);
}
function street3(){
  var f=S.flags;dropSel1();
  if(!f.footDone){say(j3("腳印還沒看清楚，別踩過去。"));return}
  if(!f.rosterDone){say(w3("出去找誰？先弄清楚。"));return}
  if(!f.guardDone){
    say(tale3("fog",null,f.sleeveCut?1:0),function(){if(f.sleeveCut)enterCloseup("c3table");else cutSleeve3(function(){enterCloseup("c3table")},true)});return;
  }
  doorOpenSnd();go3("cross");
}

/* ================= 題 1：鞋底帶走了什麼 =================
   題卡 docs/第三章_C01_鞋底帶走了什麼.md（2027-01-02）。三張紙樣 a 燕尾、b 雲頭、c 花瓣。
   at：0～2 是三個左腳印（0 靠櫃檯、2 靠門檻），3～5 是散落的地方；r：1 代表上下顛倒；
   fr：兩片碎紙，"s" 還黏在原處、"t" 挑起來了、0／1 放在缺口的內側／尖角；path：畫過的腳印。
   紙的座標是 100 × 100，底邊（y=100）是和磚面相接的那一邊。 */
var C1S=[[46,80],[46,61],[46,42],[23,70],[77,54],[23,40]],C1H=12.4,C1TILT=[0,0,0,-9,7,6];
var C1NAME={a:"燕尾紙樣",b:"雲頭紙樣",c:"花瓣紙樣"},C1W={a:5,b:13,c:5};
var C1REST="M0 0H64L59 18L66 30L57 46L54 64L68 60L76 66L88 56L100 60V100H0Z";
var C1F={big:{d:"M66 30L57 46L54 64L68 60L76 66L88 56L100 60V22L82 30L76 24Z",x:77,y:44,w:46,h:44,host:"b",hx:50,hy:61,ha:128},tip:{d:"M64 0L59 18L66 30L76 24L82 30L100 22V0Z",x:79.5,y:15,w:41,h:30,host:"c",hx:51,hy:63,ha:-62}};
var c1Sel=null,c1Fx=null,c1Moved=false;
function c1(f){
  if(f.footSel!==undefined){delete f.footSel;delete f.footLit}                                   /* 舊版只選過首尾：清掉 */
  if(!f.c1)f.c1=f.footOk||f.footDone?{at:{a:0,b:1,c:2},r:{a:0,b:0,c:0},fr:{big:0,tip:1},path:[]}:{at:{a:4,b:5,c:3},r:{a:1,b:0,c:1},fr:{big:"s",tip:"s"},path:[]};
  return f.c1;
}
function c1On(q,slot){return ["a","b","c"].filter(function(k){return q.at[k]===slot})[0]||null}
function c1Papers(q){return [0,1,2].every(function(i){return c1On(q,i)==="abc".charAt(i)&&!q.r["abc".charAt(i)]})}
function c1Joined(q){return q.fr.big===0&&q.fr.tip===1}
function c1Ready(q){return c1Papers(q)&&c1Joined(q)}

/* ---------------- 圖 ---------------- */
var C1TOP="M30 101V62Q30 40 50 40Q70 40 70 62V101Z",C1BOT="M30 -1V18Q30 41 50 41Q70 41 70 18V-1Z",c1N=0;
function c1Tread(y0,y1,c,o){var s="",y;for(y=y0;y<y1;y+=5)s+="M28 "+(y+5)+"L72 "+(y-5);return '<path d="'+s+'" stroke="'+c+'" stroke-width="1.1" opacity="'+o+'" fill="none"/>'}
function c1Pat(k){
  var s='fill="none" stroke="#9c3a2a" stroke-width="2.6" stroke-linejoin="round" opacity=".85"';
  return '<path d="M5 5H95V95H5Z" fill="none" stroke="#9c3a2a" stroke-width="1" opacity=".4"/>'+
    (k==="a"?'<path d="M12 12H46L40 50L29 36L18 50Z" '+s+'/><path d="M21 18V30M29 18V27M37 18V30" '+s+'/><circle cx="60" cy="46" r="13" '+s+' stroke-width="3.4"/><circle cx="60" cy="46" r="7.5" '+s+"/>":
     k==="b"?'<path d="M10 34Q8 20 21 20Q24 8 37 12Q50 4 61 13Q76 8 79 21Q92 21 90 34Q82 38 78 30M21 20Q32 22 27 30M61 13Q52 18 58 26M79 21Q69 22 71 30M10 34Q19 38 22 31" '+s+"/>":
     [0,72,144,216,288].map(function(a){return '<path d="M24 24Q13 14 24 5Q35 14 24 24" '+s+' transform="rotate('+a+' 24 24)"/><path d="M78 24Q69 16 78 8Q87 16 78 24" '+s+' transform="rotate('+a+' 78 24)"/>'}).join(""));
}
function c1Scrap(k,bare){   /* 一片碎紙，畫在燕尾紙樣的座標上 */
  var id="s1_"+(++c1N);
  return '<clipPath id="'+id+'"><path d="'+C1F[k].d+'"/></clipPath><path d="'+C1F[k].d+'" fill="#dccda2" stroke="#3d2d17" stroke-width="'+(bare?1:1.6)+'"/><g clip-path="url(#'+id+')"><path d="'+C1TOP+'" fill="#8b7a50" opacity=".5"/>'+c1Tread(36,104,"#4d4024",.7)+c1Pat("a")+"</g>";
}
/* fx：pulse 乾白處亮起，ghost 碎片又出現在那裡 */
function c1Sheet(q,k,fx){
  var n=++c1N,rest=k==="a",w=C1W[k],wet="#54472c",g="",f,own=k==="b"?"big":k==="c"?"tip":null;
  g='<defs><clipPath id="p1_'+n+'"><path d="'+(rest?C1REST:"M0 0H100V100H0Z")+'"/></clipPath><clipPath id="q1_'+n+'"><path d="'+C1TOP+'"/></clipPath></defs>';
  g+='<g clip-path="url(#p1_'+n+')"><path d="M0 0H100V100H0Z" fill="#cbb98b"/><path d="M0 40Q50 34 100 46M0 72Q40 66 100 76" stroke="#a8956a" stroke-width="1" fill="none" opacity=".6"/>'+c1Pat(k);
  g+='<path d="'+C1TOP+'" fill="#8b7a50" opacity=".72" stroke="#6d5d38" stroke-width="1"/><g clip-path="url(#q1_'+n+')">'+c1Tread(36,104,"#4d4024",.6)+"</g>";
  g+='<path d="M'+(50-w)+" 0V100M"+(50+w)+" 0V"+'100" stroke="'+wet+'" stroke-width="3.4"/>';
  if(k==="a")g+='<ellipse cx="17" cy="100" rx="7.5" ry="15" transform="rotate(32 17 100)" fill="#120d09"/>';
  if(k==="b")g+='<path d="M63 84Q72 90 75 101" stroke="'+wet+'" stroke-width="3.4" fill="none"/>';
  if(k==="c")g+='<path d="M43 110L75 82" stroke="#e2d6b0" stroke-width="7"/>';
  g+="</g>";
  if(rest)g+='<path d="'+C1REST+'" fill="none" stroke="#3d2d17" stroke-width="1.6"/>';
  else g+='<path d="M0 0H100V100H0Z" fill="none" stroke="#3d2d17" stroke-width="1.6"/>';
  if(own){
    f=C1F[own];var tr="translate("+f.hx+" "+f.hy+") rotate("+f.ha+") translate("+-f.x+" "+-f.y+")";
    g+='<g clip-path="url(#q1_'+n+')"><path class="'+(fx&&fx.pulse?"dry1p":"")+'" d="'+f.d+'" transform="'+tr+'" fill="#efe6c8" stroke="#b7a679" stroke-width="1"/></g>';
    if(q.fr[own]==="s"||fx&&fx.ghost)g+='<g class="'+(q.fr[own]==="s"?"":"ghost1p")+'"><g transform="'+tr+'">'+c1Scrap(own)+'</g><g clip-path="url(#q1_'+n+')"><path d="'+C1TOP+'" fill="#8b7a50" opacity=".42"/>'+c1Tread(36,104,"#4d4024",.75)+"</g></g>";
  }
  if(rest)["big","tip"].forEach(function(s){var p=q.fr[s];if(typeof p==="number"){var o=C1F[p?"tip":"big"];if(!(fx&&fx.noScrap===s))g+='<g transform="translate('+(o.x-C1F[s].x)+" "+(o.y-C1F[s].y)+')">'+c1Scrap(s,c1Joined(q))+"</g>"}});
  return '<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><g'+(q.r[k]?' transform="rotate(180 50 50)"':"")+">"+g+'</g></svg>';
}
var C1CURL='<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M10 36L36 10L34 34Z" fill="#8d7a4d" stroke="#3d2d17" stroke-width="1.6"/><path d="M10 36Q20 22 36 10" fill="none" stroke="#e9dcb4" stroke-width="2"/></svg>';
/* 磚上的半個印子：viewBox 100 × 45，上緣接紙 */
function c1Brick(i,lit){
  var w=i===1?13:5,n=++c1N,c=lit?"#f0fbfd":"#c3d6da";
  return '<svg class="brick1'+(lit?" lit1":"")+'" viewBox="0 0 100 45" preserveAspectRatio="none" aria-hidden="true"><clipPath id="b1_'+n+'"><path d="M-20 0H120V60H-20Z"/></clipPath><clipPath id="c1_'+n+'"><path d="'+C1BOT+'"/></clipPath><g clip-path="url(#b1_'+n+')">'+
    '<path d="'+C1BOT+'" fill="#8fa9b0" opacity="'+(lit?.75:.42)+'"/><g clip-path="url(#c1_'+n+')">'+c1Tread(-4,48,"#1b2529",.55)+"</g>"+
    '<path d="M'+(50-w)+" 0V44M"+(50+w)+' 0V44" stroke="'+c+'" stroke-width="3.4"/>'+
    (i===0?'<ellipse cx="17" cy="0" rx="7.5" ry="15" transform="rotate(32 17 0)" fill="#050505" stroke="#a9b6b9" stroke-width="2"/><path d="M11.5 4L10 9" stroke="#e8f2f4" stroke-width="2" stroke-linecap="round"/>':"")+
    (i===1?'<path d="M75 0Q77 12 74 26" stroke="'+c+'" stroke-width="3.4" fill="none"/>':"")+
    (i===2?'<path d="M17 33L75 -18" stroke="#15100b" stroke-width="7"/><path d="M14.5 31L72 -19M19.5 36L78 -16" stroke="#57483a" stroke-width="1"/>':"")+"</g></svg>";
}
function c1Right(lit){var n=++c1N;return '<svg class="brick1'+(lit?" lit1":"")+'" viewBox="0 0 44 70" preserveAspectRatio="none" aria-hidden="true"><clipPath id="r1_'+n+'"><path d="M4 6Q22 0 40 6V64Q22 70 4 64Z"/></clipPath><path d="M4 6Q22 0 40 6V64Q22 70 4 64Z" fill="#8fa9b0" opacity="'+(lit?.75:.36)+'"/><g clip-path="url(#r1_'+n+')"><g transform="translate(-28 0)">'+c1Tread(-4,80,"#1b2529",.55)+"</g></g></svg>"}
function c1Line(path){
  var s="",i,a,b,m;
  for(i=0;i<path.length;i++){a=C1S[path[i]];s+='<circle cx="'+(a[0]-8)+'" cy="'+a[1]*1.7778+'" r="1.5" fill="#dff3f6"/>';
    if(i){b=C1S[path[i-1]];m=[30,(a[1]+b[1])/2*1.7778];s+='<path d="M'+(b[0]-8)+" "+b[1]*1.7778+"Q"+m[0]+" "+m[1]+" "+(a[0]-8)+" "+a[1]*1.7778+'" fill="none" stroke="#dff3f6" stroke-width="1" stroke-linecap="round" opacity=".85"/><path d="M-1.9 '+(a[1]<b[1]?1.4:-1.4)+"L0 "+(a[1]<b[1]?-1.2:1.2)+"L1.9 "+(a[1]<b[1]?1.4:-1.4)+'" transform="translate('+(m[0]+38)/2+" "+m[1]+')" fill="none" stroke="#dff3f6" stroke-width="1.1"/>'}}
  return s+'<path id="c1live" fill="none" stroke="#dff3f6" stroke-width="1" opacity=".5"/>';
}
/* 大場景裡小小的樣子 */
function c1Mini(f){
  var q=c1(f),p=[[51,68.5,7],[52,63.6,6],[53,59,5],[45.5,61.4,6],[62,64,6.4],[61.5,58.4,5]],h="";
  [0,1,2].forEach(function(i){h+=si3(c1Brick(i),p[i][0],p[i][1]+p[i][2]*.17,p[i][2],p[i][2]*.13,"flat3")+si3(c1Right(),p[i][0]+p[i][2]*.72,p[i][1]-.6,p[i][2]*.36,p[i][2]*.24,"flat3")});
  ["a","b","c"].forEach(function(k){var a=p[q.at[k]];h+=si3('<div class="sheet1" style="transform:rotate('+C1TILT[q.at[k]]*2+'deg)">'+c1Sheet(q,k)+"</div>",a[0],a[1]-a[2]*.15,a[2],a[2]*.3,"flat3")});
  return h;
}

/* ---------------- 地板近照：擺紙、畫路 ---------------- */
function foot3(){
  var f=S.flags;dropSel1();f.footSeen=true;c1Sel=null;enterCloseup("c3foot");
  if(f.footOk&&!f.footSaid&&!f.tasselGot){footSay3();return}
  if(!f.windSeen&&!f.footOk){f.windSeen=true;say(tale3("op",null,"一張紙樣翻過來"))}       /* 舊存檔沒看過風吹紙 */
}
function footView3(f){
  var q=c1(f),fx=c1Fx||{},lit=fx.lit||[],done=f.footOk,fix=done||c1Ready(q),h="";
  h+=ci1('<div class="puddle3"></div>',46,88,60,9,"flat3")+ci1('<div class="puddle3"></div>',52,25.5,60,6,"flat3");
  [0,1,2].forEach(function(i){
    var s=C1S[i];
    h+=ci1(c1Brick(i,done||lit.indexOf("l"+i)>=0),s[0],s[1]+2.79,22,5.58,"flat3")+ci1(c1Right(done||lit.indexOf("r"+i)>=0),64,s[1]-8.5,7,6.6,"flat3");
  });
  if(!done)C1S.forEach(function(s,i){h+=i<3?tg1("s"+i,s[0],s[1]-3.4,24,18,["櫃檯邊的半個印子","中間的半個印子","門檻邊的半個印子"][i]):tg1("s"+i,s[0],s[1]-6.2,24,13.4,"空著的磚面")});
  ["a","b","c"].forEach(function(k){
    var i=q.at[k],s=C1S[i],html='<div class="sheet1" style="transform:rotate('+(fix?0:C1TILT[i])+'deg)">'+c1Sheet(q,k,fx.at===i?fx:fx.noScrap&&k==="a"?fx:null)+"</div>";
    if(fix)h+=ci1(html,s[0],s[1]-C1H/2,22,C1H,"flat3");
    else{
      h+=pc1(k,html,s[0],s[1]-C1H/2,22,C1H,C1NAME[k],c1Sel===k?"picked":"")+tg1("k"+k,s[0]-10.4,s[1]-C1H+.6,10,5.8,C1NAME[k]+"的紙角，轉半圈",C1CURL);
      if(c1Sel===k)h+=tg1("z"+k,s[0]+10.6,s[1]-C1H+.6,10.6,6,"湊近看"+C1NAME[k],'<i class="lens1c"></i>');
    }
  });
  if(!done&&q.path.length)h+=ci1('<svg viewBox="0 0 100 177.78" preserveAspectRatio="none" aria-hidden="true">'+c1Line(q.path)+"</svg>",50,50,100,100,"flat3 line1");
  if(!done&&q.path.length&&q.path.length<3){var b=picPos(79,79);h+=benchBtn("undo","退一步",b.x,b.y)}
  if(done&&!f.tasselGot)h+=tg1("crack",54,18.4,26,6,"門檻縫",'<div class="crack3'+(f.tasselOut?" out3":"")+'">'+artImg("item_tassel")+"</div>");
  return '<div class="full3 c1v">'+h+"</div>";
}
function footMount3(box,f){
  var q=c1(f);
  wirePieces(box,function(p,t){
    dropSel1();
    if(c1Moved){c1Moved=false;return}
    if(t==="crack"){pullTassel3();return}
    if(f.footOk)return;
    var c=t.charAt(0),k=t.charAt(1);
    if(!p&&c==="k"){c1Turn(k);return}
    if(!p&&c==="z"){q.z=k;c1Sel=null;enterCloseup("c3bit");return}
    p=p||c1Sel;
    var slot=c==="s"?+k:q.at[k];
    if(p){c1Put(p,slot);return}
    if(slot<3)c1Tap(slot);
  },{onTap:function(id){c1Sel=c1Sel===id?null:id;renderCloseupItems();return true}});
  onAct(box,"undo",function(){q.path.pop();renderCloseupItems()});
  if(!f.footOk)[0,1,2].forEach(function(i){c1Draw(box.querySelector('[data-target="s'+i+'"]'),i,q)});
}
function c1Turn(k){var q=c1(S.flags);q.r[k]=q.r[k]?0:1;paperSnd();renderCloseupItems();c1Nudge()}
function c1Put(k,slot){
  var f=S.flags,q=c1(f),from=q.at[k],o=c1On(q,slot);c1Sel=null;
  if(from===slot){renderCloseupItems();return}
  if(o)q.at[o]=from;q.at[k]=slot;paperSnd();renderCloseupItems();
  if(c1Nudge())return;
  if(slot<3&&!c1Papers(q)&&[0,1,2].every(function(i){return c1On(q,i)}))say(c1Clash(q));
}
/* 紙和碎片都合好了：紙不用再搬，接著畫路 */
function c1Nudge(){var f=S.flags;if(!c1Ready(c1(f))||f.c1Said)return false;f.c1Said=true;c1Sel=null;autosave(true);renderCloseupItems();say(j3("它從哪一步，踩到哪一步？"));return true}    /* [增] */
/* 只說第一個對不上的地方 */
function c1Clash(q){
  var t="只有半個印子，接不起來。",i,k;                                                         /* [增] */
  for(i=0;i<3;i++){
    k=c1On(q,i);if(!k)break;
    if(k==="abc".charAt(i)&&!q.r[k])continue;
    t=(k==="b")!==(i===1)?"水痕一邊寬，一邊窄。":i===1?"水痕接上了，分岔卻跑到另一邊。":i===0?"兩道水痕接上了，這半滴墨卻懸著。":k==="a"&&!q.r[k]?"水痕接上了，紙上卻多出半滴墨。":"磚縫這裡斷了，紙上卻沒斷。";break;
  }
  return miss2("foot",j3(t),j3("先看兩道水痕離多遠，再看旁邊那點墨。"));
}
function c1Tap(i){
  var q=c1(S.flags),n=q.path.indexOf(i);
  if(n>=0)q.path.length=n===q.path.length-1?n:n+1;else{q.path.push(i);c1Wet()}
  renderCloseupItems();if(q.path.length===3)c1Judge();
}
function c1Wet(){noiseBurst(.08,.14,900)}
/* 從腳印上拖著走：經過一個就記一個 */
function c1Draw(el,i,q){
  var st=null;if(!el)return;
  function at(e){var r=$("phone").getBoundingClientRect(),b=-1,bd=1e9;[0,1,2].forEach(function(j){var p=picPos(C1S[j][0],C1S[j][1]-2),d=Math.hypot(e.clientX-r.left-p.x/100*r.width,e.clientY-r.top-p.y/100*r.height);if(d<bd){bd=d;b=j}});return bd<r.height*.075?b:-1}
  function live(e){var l=$("c1live"),r,o,z,a;if(!l)return;r=$("phone").getBoundingClientRect();o=picPos(0,0);z=picPos(100,100);a=C1S[q.path[q.path.length-1]];
    l.setAttribute("d","M"+(a[0]-8)+" "+a[1]*1.7778+"L"+((e.clientX-r.left)/r.width*100-o.x)/(z.x-o.x)*100+" "+((e.clientY-r.top)/r.height*100-o.y)/(z.y-o.y)*177.78)}
  function paint(){var s=$("closeupItems").querySelector(".line1 svg");if(!s){var d=document.createElement("div"),p=fr1(50,50,100,100);d.innerHTML=bx('<svg viewBox="0 0 100 177.78" preserveAspectRatio="none"></svg>',p[0],p[1],p[2],p[3],"flat3 line1");el.parentNode.appendChild(d.firstChild);s=$("closeupItems").querySelector(".line1 svg")}s.innerHTML=c1Line(q.path)}
  el.addEventListener("pointerdown",function(e){if(!S||S.busy||st||c1Sel||!isIdle()||(e.button&&e.button>0))return;st={id:e.pointerId,x:e.clientX,y:e.clientY,m:false};try{el.setPointerCapture(e.pointerId)}catch(x){}});
  el.addEventListener("pointermove",function(e){
    if(!st||e.pointerId!==st.id)return;
    if(!st.m){if(Math.hypot(e.clientX-st.x,e.clientY-st.y)<9)return;st.m=true;audio();if(q.path[q.path.length-1]!==i){q.path.length=0;q.path.push(i);c1Wet()}paint()}
    var j=at(e);if(j>=0&&q.path.indexOf(j)<0){q.path.push(j);c1Wet();paint()}
    live(e);
  });
  function end(e){if(!st||e.pointerId!==st.id)return;var m=st.m;st=null;if(!m)return;c1Moved=true;setTimeout(function(){c1Moved=false},0);renderCloseupItems();if(q.path.length===3)c1Judge()}
  el.addEventListener("pointerup",end);el.addEventListener("pointercancel",end);
}
function c1Play(steps,done){
  var f=S.flags,i=0;S.busy=true;
  (function go(){
    if(!S||S.flags!==f)return;
    if(i>=steps.length){c1Fx=null;S.busy=false;done();return}
    var s=steps[i++];c1Fx=s[1];if(s[2])s[2]();renderCloseupItems();setTimeout(go,s[0]);
  })();
}
function c1Judge(){
  var f=S.flags,q=c1(f),p=q.path.slice(),ids=p.map(function(i){return c1On(q,i)}).join(""),st=[],lit=[],torn=false;
  if(c1Ready(q)&&ids==="abc"){
    ["l0","r0","l1","r1","l2"].forEach(function(k){lit=lit.concat(k);st.push([k==="l2"?620:330,{lit:lit},function(){noiseBurst(.08,.16,300)}])});
    c1Play(st,function(){q.path=[];f.footOk=true;c1Fx=null;autosave(true);threadSnd();renderHotspots();footSay3()});return;
  }
  function again(ls){q.path=[];renderCloseupItems();say(ls)}
  if(!c1Papers(q)){again(c1Clash(q));return}
  var w=miss2("footPath",j3("這片紙，是從哪兒沾上的？"),j3("先踩破紙，鞋底才帶得走碎片。"));
  /* 照畫的次序重走一遍：還沒踩到破口，碎片已經掉在那裡 */
  p.forEach(function(i){
    lit=lit.concat("l"+i);if(!i)torn=true;
    st.push(torn?[360,{lit:lit},c1Wet]:[900,{lit:lit,at:i,pulse:true,ghost:true},paperSnd]);
  });
  c1Play(st,function(){again(w)});
}
function footSay3(){var f=S.flags;say(tale3("footOk"),function(){f.footSaid=true;autosave(true)})}
function pullTassel3(){
  var f=S.flags;if(f.footDone)return;
  if(!f.tasselOut){f.tasselOut=true;threadSnd();renderCloseupItems();return}
  f.footDone=f.tasselGot=true;
  pick3("tassel",1,54,18,function(){
    say(tale3("tassel",null,0,"從櫃檯下抽出"),function(){
      f.paperOn=true;paperSnd();goBack();renderProgress();
      say(tale3("tassel",null,"從櫃檯下抽出"));
    });
  });
  renderCloseupItems();
}

/* ---------------- 湊近看一張紙：竹鑷、碎片、缺口 ---------------- */
var C1B={x:50,y:19.5,w:62,h:34.9},C1T={big:[27,79],tip:[52,79]};
var TWZ1='<svg viewBox="0 0 120 50" aria-hidden="true"><path d="M116 12L60 8L4 24L60 15L116 19Z" fill="#b8924e" stroke="#2c1c0b" stroke-width="2"/><path d="M116 38L60 42L4 27L60 35L116 31Z" fill="#9a7638" stroke="#2c1c0b" stroke-width="2"/><path d="M104 9H118V41H104Z" fill="#7c5a2a" stroke="#2c1c0b" stroke-width="2"/></svg>';
function c1Pt(x,y,r){if(r){x=100-x;y=100-y}return [C1B.x+(x-50)/100*C1B.w,C1B.y+y/100*C1B.h]}
function c1ScrapImg(k,r){var s=C1F[k];return '<svg viewBox="'+(s.x-s.w/2)+" "+(s.y-s.h/2)+" "+s.w+" "+s.h+'" preserveAspectRatio="none" aria-hidden="true"'+(r?' style="transform:rotate(180deg)"':"")+">"+c1Scrap(k)+"</svg>"}
function bitView3(f){
  var q=c1(f),k=q.z||"a",i=q.at[k],r=q.r[k],own=k==="b"?"big":k==="c"?"tip":null,W=C1B.w/100,H=C1B.h/100,h="",p;
  /* 放歪的碎片改成可拿的物件，底圖就不再畫它 */
  var show={at:q.at,r:q.r,fr:{big:q.fr.big,tip:q.fr.tip}};if(show.fr.big===1)show.fr.big="t";if(show.fr.tip===0)show.fr.tip="t";
  if(i<3)h+=ci1(c1Brick(i),C1B.x,C1B.y+C1B.h*1.225,C1B.w,C1B.h*.45,"flat3");
  h+=ci1('<div class="sheet1">'+c1Sheet(show,k)+"</div>",C1B.x,C1B.y+C1B.h/2,C1B.w,C1B.h,"flat3");
  if(!c1Ready(q))h+=tg1("turn",C1B.x-C1B.w/2+1,C1B.y+1,14,8,"紙角，轉半圈",C1CURL);
  if(own&&q.fr[own]==="s"){p=c1Pt(C1F[own].hx,C1F[own].hy,r);h+=tg1("f"+own,p[0],p[1],34,17,"黏在印子上的碎紙")}
  if(k==="a"&&!c1Joined(q))["big","tip"].forEach(function(s,n){if(q.fr[s]===n)return;p=c1Pt(C1F[s].x,C1F[s].y,r);h+=tg1("g"+n,p[0],p[1],C1F[s].w*W,C1F[s].h*H,n?"缺口的尖角":"缺口的內側")});
  ["big","tip"].forEach(function(s,n){
    var a=q.fr[s],o,lab=s==="big"?"帶印花的碎紙":"尖角的碎紙";
    if(a==="t")h+=pc1(s,c1ScrapImg(s),C1T[s][0],C1T[s][1],C1F[s].w*W,C1F[s].h*H,lab);
    else if(k==="a"&&typeof a==="number"&&a!==n){o=C1F[a?"tip":"big"];p=c1Pt(o.x,o.y,r);h+=pc1(s,c1ScrapImg(s,r),p[0],p[1],C1F[s].w*W,C1F[s].h*H,lab)}
  });
  if(q.fr.big==="t"||q.fr.tip==="t"||k==="a")h+=tg1("tray",39,79,52,15,"空著的磚面");
  if(q.fr.big==="s"||q.fr.tip==="s")h+=pc1("tw",TWZ1,77,79,22,7.6,"竹鑷","glow");
  return '<div class="full3 c1v">'+h+"</div>";
}
function bitMount3(box,f){
  var q=c1(f);
  wirePieces(box,function(p,t){
    dropSel1();
    if(t==="turn"){c1Turn(q.z);return}
    if(t.charAt(0)==="f"){
      if(p!=="tw"){shakeEl('[data-piece="tw"]');return}
      q.fr[t.slice(1)]="t";paperSnd();renderCloseupItems();autosave();return;
    }
    if(!p||p==="tw"||t==="tw")return;
    if(t==="tray"){if(q.fr[p]!=="t"){q.fr[p]="t";paperSnd();renderCloseupItems()}return}
    var o=p==="big"?"tip":"big",n=t===o?q.fr[o]:+t.charAt(1);      /* 點一片再點另一片：對調 */
    if(typeof n!=="number"){renderCloseupItems();return}
    if(q.fr[o]===n)q.fr[o]=q.fr[p];
    q.fr[p]=n;paperSnd();renderCloseupItems();autosave();c1Nudge();
  },{swap:true});
}
/* 三級提示：做完的部分不再提 */
function footHints3(f){
  var h=HINTS.c3a,q=c1(f),d="",m=[];
  if(f.footOk){h[0]="門檻縫裡，夾著一點紅的。";h[1]="挑一下，看看是什麼。";h[2]=f.tasselOut?"再點一次穗頭，拿走。":"點門檻縫，挑出穗頭，再點一次拿走。";return}   /* [增] */
  ["a","b","c"].forEach(function(k,i){if(q.at[k]!==i)m.push(["櫃檯放燕尾","中間放雲頭","門邊放花瓣"][i])});
  if(m.length)d+=m.join("，")+"。";
  if(["a","b","c"].some(function(k){return q.r[k]}))d+="接不上的，點紙角轉半圈。";
  if(!c1Joined(q))d+="點紙，再點放大鏡，用鑷子挑下碎紙，補齊燕尾。";
  h[0]=c1Papers(q)?c1Joined(q)?"紙還沒踩破，鞋底帶得走碎片嗎？":"燕尾缺的那一角，去了哪裡？":"磚上有半個印子。另一半能被風吹走嗎？";
  h[1]=c1Ready(q)?"碎紙是從破口沾上的。":(c1Papers(q)?"":"水痕接好後，")+"看看哪隻腳一路帶著碎紙。";
  h[2]=d+"從燕尾的缺口，沿左印追到門邊。";
}

/* ================= 題 2：帳頁的壓痕 ================= */
function ledger3(){
  var f=S.flags;if(!f.footDone)dropSel1();
  enterCloseup("c3ledger");
}
function touchPage3(){
  var f=S.flags;
  if(f.rosterDone||f.rubAll)return;
  say(seenT3("page"));f.dent=true;updateObjective();
}
var RUB3={R:.115,cells:(function(){var a=[];for(var y=0;y<12;y++)for(var x=0;x<8;x++)a.push([(x+.5)/8,(y+.5)/12]);return a})(),
  zones:[["rubA",.8,.08,.6,"中秋。今晚。"],["rubB",.5,.08,.34,"是喜帖。"],["rubC",.5,.42,.58,"名字只剩半個。左邊是「禾」。"]]};
function rubLeft3(pts,cells){return cells.filter(function(c){return !pts.some(function(p){return Math.hypot(p[0]-c[0],p[1]-c[1])<RUB3.R*1.15})}).length}
function ledgerView3(f){
  return ci1('<div class="vtext name3">陸景行</div>',38,43,14,30)+tg1("stroke",22,33,17,9,"帳本上那一橫",'<svg viewBox="0 0 100 40"><path d="M10 22Q46 12 88 16Q92 20 86 24Q46 22 14 30Z" fill="#1b110a"/></svg>')+
    ci1('<div class="damp3"></div>',74,50,43,48)+ci1('<canvas class="rub3" role="button" tabindex="0" aria-label="帳頁上的凹痕"></canvas>',74,50,42,47);
}
function ledgerMount3(box,f){
  wirePieces(box,function(p,t){
    dropSel1();if(t!=="stroke")return;
    if(f.rosterDone)return;   /* 解完就結束；「那是寫誰？」解題時已經說過 */
    say(seenT3("stroke"));
  });
  var cv=box.querySelector(".rub3"),W=cv.width=Math.max(40,Math.round(cv.clientWidth*2)),H=cv.height=Math.max(40,Math.round(cv.clientHeight*2)),x=cv.getContext("2d"),pts=f.rub=f.rub||[],down=false;
  var full=document.createElement("canvas"),g,i,sd=77;full.width=W;full.height=H;g=full.getContext("2d");
  function rn(){sd=sd*16807%2147483647;return sd/2147483647}
  g.fillStyle="rgba(44,37,30,.82)";g.fillRect(0,0,W,H);
  for(i=0;i<900;i++){g.strokeStyle=rn()<.5?"rgba(20,15,10,.35)":"rgba(150,130,96,.28)";g.lineWidth=1+rn()*2;var a=rn()*W,b=rn()*H,l=6+rn()*26;g.beginPath();g.moveTo(a,b);g.lineTo(a+l,b-l*.7);g.stroke()}
  g.fillStyle="#d9c493";g.textAlign="center";g.textBaseline="middle";
  var fs=Math.min(H*.115,W*.24);g.font="900 "+fs+"px 'Noto Serif TC',serif";
  "中秋之夜".split("").forEach(function(c,n){g.fillText(c,W*.8,H*(.14+n*.13))});
  "新郎".split("").forEach(function(c,n){g.fillText(c,W*.5,H*(.14+n*.13))});
  /* 只剩左半個字，右半邊被水泡掉 */
  g.save();g.translate(W*.455,H*.5);g.scale(.62,1);g.fillText("禾",0,0);g.restore();
  for(i=0;i<9;i++){var px=W*(i<3?.6+rn()*.06:.08+rn()*.26),py=H*(i<3?.46+rn()*.08:.1+rn()*.8),r=fs*(.4+rn()*.7),q=g.createRadialGradient(px,py,0,px,py,r);q.addColorStop(0,"rgba(120,104,74,.8)");q.addColorStop(1,"rgba(120,104,74,0)");g.fillStyle=q;g.fillRect(px-r,py-r,r*2,r*2)}
  function dab(u,v){
    x.save();x.beginPath();
    for(var n=0;n<=22;n++){var an=n/22*6.283,rr=RUB3.R*(1+.16*Math.sin(an*5+u*40));x.lineTo((u+Math.cos(an)*rr)*W,(v+Math.sin(an)*rr)*H)}
    x.clip();x.drawImage(full,0,0);x.restore();
  }
  if(f.rubAll)x.drawImage(full,0,0);else pts.forEach(function(p){dab(p[0],p[1])});
  function add(u,v){
    if(pts.length&&Math.hypot(pts[pts.length-1][0]-u,pts[pts.length-1][1]-v)<.03)return;
    u=Math.round(u*100)/100;v=Math.round(v*100)/100;pts.push([u,v]);dab(u,v);
    if(pts.length%3===1)noiseBurst(.1,.07,2900);
    for(var z=0;z<3;z++){
      var q=RUB3.zones[z];if(f[q[0]])continue;
      var cells=[];for(var k=0;k<=4;k++)[-.07,.07].forEach(function(dx){cells.push([q[1]+dx,q[2]+(q[3]-q[2])*k/4])});
      if(rubLeft3(pts,cells)<=2){f[q[0]]=true;down=false;say(z===1?j3(q[4]):w3(q[4]));return}
    }
    if(f.rubA&&f.rubB&&f.rubC&&rubLeft3(pts,RUB3.cells)<RUB3.cells.length*.16){
      down=false;f.rubAll=true;f.rub=[];x.drawImage(full,0,0);take("charcoal");
      say(j3("其他的，被水泡掉了。"));
    }
  }
  function able(){
    if(!S||S.busy||f.rubAll||f.rosterDone)return false;audio();
    if(S.selected==="charcoal"){f.dent=true;return true}
    clickSnd();if(S.selected)dropSel1();touchPage3();return false;
  }
  function at(e){var r=cv.getBoundingClientRect();return [(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height]}
  cv.addEventListener("pointerdown",function(e){if(!able())return;down=true;try{cv.setPointerCapture(e.pointerId)}catch(z){}var p=at(e);add(p[0],p[1]);e.preventDefault()});
  cv.addEventListener("pointermove",function(e){if(!down||!S||S.busy)return;var p=at(e);if(p[0]>-.03&&p[0]<1.03&&p[1]>-.03&&p[1]<1.03)add(p[0],p[1])});
  ["pointerup","pointercancel"].forEach(function(n){cv.addEventListener(n,function(){down=false})});
  /* 鍵盤：每按一次塗一排 */
  function key(){if(!able())return;RUB3.cells.filter(function(c){return rubLeft3(pts,[c])}).slice(0,8).forEach(function(c){if(!S.busy&&!f.rubAll)add(c[0],c[1])})}
  cv.addEventListener("click",function(e){if(e.detail===0)key()});
  cv.addEventListener("keydown",function(e){if(e.key==="Enter"||e.key===" "){e.preventDefault();e.stopPropagation();key()}});
}
function roster3(){
  var f=S.flags;dropSel1();
  openDoc("d3roster",function(){
    function next(){if(!f.rosterDone&&f.footDone)enterCloseup("c3roster")}
    renderHotspots();if(!docRead("d3roster")||(f.told||{}).roster)next();else say(seenT3("roster"),next);
  });
}
/* 名冊在上，喜帖在下：兩張紙上點同一個人 */
function wedUp3(f){return f.lettersUp||docRead("d3wed")}
function rosterView3(f){
  var h=ci1('<div class="vtext rhead3">望津鎮　時疫病童</div>',92,49,8,44);
  ROSTER3.forEach(function(r,i){
    var x=[86,75.5,65,55,43,32.5,22,12.5][i];x=i<4?84-i*10.4:44-(i-4)*11;
    h+=tg1("r"+i,x,49,10,44,r[1],'<span class="vtext rname3'+(f.rSel==="r"+i?" rsel3":"")+'" style="opacity:'+(r[0]==="cheng"?(f.rosterDone?.42:.62):r[2])+'">'+r[1]+"</span>");
  });
  if(f.rubB&&f.rubC)h+=ci1('<div class="frag3"><i>新郎</i><b>禾</b></div>',19,82,20,12.6,"flat3");
  h+=wedUp3(f)?ci1('<div class="wedslip3"><small>九月廿四日</small></div>',62,82,56,12.6,"flat3")+[C,X].map(function(n,i){return tg1("w"+i,47+i*22,81.4,20,10.4,"喜帖上的"+n,'<span class="wname3'+(f.wSel==="w"+i?" rsel3":"")+'">'+n+"</span>")}).join("")
    :tg1("letters",62,82,44,12.6,"慰問信底下的紅角",'<svg viewBox="0 0 200 90"><path d="M118 16L190 30L182 78L120 66Z" fill="#a3241f" stroke="#3a0d0a" stroke-width="3"/><path d="M14 20L150 8L160 66L24 82Z" fill="#cfbf95" stroke="#3a2a14" stroke-width="3"/><path d="M22 12L144 4L152 58L30 72Z" fill="#dccda6" stroke="#3a2a14" stroke-width="3"/><path d="M44 24L128 18M46 36L130 30M48 48L110 43" stroke="#3a2a14" stroke-width="3" opacity=".6"/></svg>');
  return h;
}
function rosterMount3(box,f){
  wirePieces(box,function(p,t){
    dropSel1();if(f.rosterDone)return;
    if(!f.rubB||!f.rubC){say(w3("還不知道找誰。"));return}
    if(t==="letters"){
      f.lettersUp=true;
      say(tale3("wedFind",{"整疊移開":paperSnd}),function(){openDoc("d3wed",function(){renderCloseupItems();if(!(f.told||{}).wed)say(seenT3("wed"))})});return;
    }
    clickSnd();
    if(t.charAt(0)==="r"){f.rSel=f.rSel===t?null:t;if(f.rSel&&!wedUp3(f)&&!f.wedAsk){f.wedAsk=true;renderCloseupItems();say(w3("同一個人，別的紙上也該有。"));return}}
    else f.wSel=f.wSel===t?null:t;
    renderCloseupItems();if(!f.rSel||!f.wSel)return;
    var n=ROSTER3[+f.rSel.slice(1)][1],w=f.wSel==="w0"?C:X;f.rSel=f.wSel=null;
    if(n!==C||w!==C){say(miss2("roster",n==="秀英"?j3("「禾」在上頭。帳上的，在左邊。"):n!==C?w3("這兩個，不是同一個人。"):w3("新郎。不是新娘。"),w3("上面寫的是新郎。左邊是「禾」。")),renderCloseupItems);return}
    f.rosterDone=true;f.rubAll=true;f.rub=[];
    if(has("charcoal"))take("charcoal");
    successSnd();renderCloseupItems();renderProgress();
    function rest(){say(tale3("rosterDone"),function(){goBack();updateObjective()})}
    say(tale3("cheng"),rest);
  });
}

/* ================= 顏料桌與題 3：護住紙指 ================= */
function table3(){dropSel1();enterCloseup("c3table");var f=S.flags;if(f.rosterDone&&!f.guardDone&&!f.sleeveCut)cutSleeve3()}
function cutSleeve3(cb,door){
  var f=S.flags;f.sleeveCut=true;
  say((door?[n2("我把她帶回櫃檯邊。濕掉的帳頁，還攤在那裡。")]:[]).concat(tale3("sleeve",{"小小的紙套放在桌上":function(){paperSnd();renderHotspots()}})),cb);
}
function jar3(t,c,bowl){
  return bowl?'<svg viewBox="0 0 120 100"><path d="M8 38Q60 14 112 38Q108 88 60 94Q12 88 8 38Z" fill="#4a4a46" stroke="#14100c" stroke-width="4"/><ellipse cx="60" cy="38" rx="50" ry="17" fill="'+c+'" stroke="#14100c" stroke-width="3"/><path d="M42 58H78V84H42Z" fill="#cbb98a" stroke="#3a2a14" stroke-width="2"/><text x="60" y="77" text-anchor="middle" class="jt3" font-size="19">'+t+"</text></svg>"
    :'<svg viewBox="0 0 120 140"><path d="M42 18H78V34Q104 46 104 74V118Q104 132 60 132Q16 132 16 118V74Q16 46 42 34Z" fill="#33302b" stroke="#100c08" stroke-width="4"/><path d="M38 8H82V24H38Z" fill="'+c+'" stroke="#100c08" stroke-width="4"/><path d="M28 60Q24 96 30 118" stroke="#8d8776" stroke-width="5" opacity=".5" fill="none"/><path d="M36 64H86V108H36Z" fill="#cbb98a" stroke="#3a2a14" stroke-width="2"/><text x="61" y="96" text-anchor="middle" class="jt3" font-size="24">'+t+"</text></svg>";
}
var FLAME3='<svg viewBox="0 0 80 160"><defs><radialGradient id="fl3"><stop stop-color="#ffe9b0"/><stop offset=".4" stop-color="#ffab40" stop-opacity=".7"/><stop offset="1" stop-color="#ff7a10" stop-opacity="0"/></radialGradient></defs><circle cx="40" cy="42" r="40" fill="url(#fl3)"/><path d="M40 14C52 36 52 50 40 58C28 50 28 36 40 14Z" fill="#ffe39a"/><path d="M30 60H50V128H30Z" fill="#d9cdb0" stroke="#4a3b22" stroke-width="3"/><path d="M14 128H66L58 146H22Z" fill="#5d431c" stroke="#1c1108" stroke-width="3"/></svg>';
var BOWL3='<svg viewBox="0 0 160 100"><path d="M6 34Q80 6 154 34Q146 88 80 94Q14 88 6 34Z" fill="#6d6a60" stroke="#17120d" stroke-width="4"/><ellipse cx="80" cy="34" rx="70" ry="20" fill="#27404a" stroke="#17120d" stroke-width="3"/><path d="M40 30Q70 22 104 30M60 40Q86 46 116 38" stroke="#9cc0c8" stroke-width="3" fill="none" opacity=".7"/></svg>';
function paper3(p){
  var c=p.fx==="soft"?"#7d745a":p.o?(p.a?"#cda961":"#b78a3c"):p.a===2?"#f3efe2":p.a===1?"#93896c":"#d3c396",x="",op=p.fx==="soft"?.8:1;
  if(p.fx==="burn")return '<svg viewBox="0 0 120 100"><path d="M24 78Q60 58 98 78Q80 92 58 90Q36 92 24 78Z" fill="#2b2724" stroke="#0e0c0a" stroke-width="3"/><path d="M60 6Q86 40 74 66Q60 80 46 66Q34 40 60 6Z" fill="#ff9a30" opacity=".85" class="flash3"/></svg>';
  if(p.fx==="beads")x='<g fill="#cfe6ee" stroke="#5f7f8a" stroke-width="1.5"><circle cx="34" cy="40" r="6"/><circle cx="58" cy="58" r="8"/><circle cx="80" cy="38" r="5"/><circle cx="90" cy="66" r="6"/><circle cx="44" cy="76" r="5"/></g>';
  if(p.fx==="char")x='<path d="M94 20Q106 50 96 84L108 84L110 18Z" fill="#17110c" opacity=".85"/>';
  if(p.fx==="edge")x='<path d="M101 20Q106 50 102 84L108 84L110 18Z" fill="#3a2716" opacity=".7"/>';
  if(p.fx==="blob")x='<path d="M22 30Q60 70 98 34Q80 90 40 80Z" fill="#6b4a18" opacity=".8"/>';
  if(p.fx==="paste")x='<path d="M26 40Q60 20 94 46Q80 70 40 64Z" fill="#efe6cc" opacity=".9"/>';
  var shape=p.k==="sleeve"?'<path d="M34 12Q60 2 86 12L78 92Q60 98 44 92Z" fill="'+c+'" stroke="#4a371b" stroke-width="3"/><ellipse cx="60" cy="12" rx="26" ry="7" fill="#3a2a16"/><path d="M66 18L62 92" stroke="#4a371b" stroke-width="2" opacity=".6"/>'
    :'<path d="M14 24L52 14L108 18L104 50L110 82L60 88L18 84L10 52Z" fill="'+c+'" stroke="#4a371b" stroke-width="3"/>';
  return '<svg viewBox="0 0 120 100" style="opacity:'+op+(p.fx==="soft"?";transform:rotate(9deg) scaleY(.7)":"")+'">'+shape+(p.o?'<path d="M34 30L58 24M30 42L48 38" stroke="#fff1c4" stroke-width="4" opacity=".6"/>':"")+(p.a===1?'<path d="M40 82l-3 12M70 84l-2 12" stroke="#9cc0c8" stroke-width="4"/>':"")+x+"</svg>";
}
function tableView3(f){
  var h="",p=f.pp,q=[["alum","礬水","#d8d8cc",19],["oil","桐油","#a8742c",40],["paste","漿糊","#e6dcc0",61],["cinn","硃砂","#8c1d1b",81]];
  q.forEach(function(a,i){h+=pc1(a[0],jar3(a[1],a[2],i>1),a[3],i>1?25.5:24,17,i>1?9:13,a[1])});
  h+=ci1('<svg viewBox="0 0 300 40" preserveAspectRatio="none"><path d="M4 6Q150 34 296 8" stroke="#a88f5e" stroke-width="3" fill="none"/><circle cx="5" cy="6" r="5" fill="#2a1a0c"/><circle cx="295" cy="8" r="5" fill="#2a1a0c"/></svg>',36,37.6,48,3)+tg1("line",36,42,48,11,"桌邊的線");
  h+=tg1("mat",46,59,46,15,"桌面")+tg1("bowl",20,70,27,12,"水碗",BOWL3)+tg1("fire",81,62,14,19,"燭火",FLAME3)+tg1("scraps",43,78.5,22,9,"碎紙",'<svg viewBox="0 0 160 80"><path d="M10 50L60 26L92 58L38 74Z" fill="#c7b687" stroke="#4a371b" stroke-width="3"/><path d="M52 34L118 12L132 48L78 62Z" fill="#d8c99c" stroke="#4a371b" stroke-width="3"/><path d="M92 46L150 34L146 66L98 74Z" fill="#b9a675" stroke="#4a371b" stroke-width="3"/></svg>');
  if(f.sleeveCut&&!f.guardDone&&!(p&&p.k==="sleeve"))h+=tg1("sleeve",67,78,13,10,"紙捲的小套子",paper3(f.slv||{k:"sleeve"}));
  if(f.tst&&!f.guardDone)h+=ci1(testNote3(f.tst),73.5,44,30,15.5,"flat3");
  if(!f.charGot&&!f.rosterDone)h+=tg1("coal",81,41,16,8,"炭條",artImg("item_charcoal3"));
  if(p)h+=p.at==="line"?pc1("paper",paper3(p),36,43,15,8.4,"掛著的紙"):pc1("paper",paper3(p),p.k==="sleeve"?56:36,59,19,11,p.k==="sleeve"?"紙套子":"碎紙");
  return h;
}
function tableMount3(box,f){
  wirePieces(box,function(p,t){
    dropSel1();
    if(t==="coal"){
      if(!f.footDone){say(j3("上紙用的。現在用不到。"));return}
      f.charGot=true;renderCloseupItems();pick3("charcoal",1,81,41,function(){say(tale3("coal"))});return;
    }
    if(!f.sleeveCut||f.guardDone){if(!f.guardDone&&(p||t==="scraps"||t==="bowl"||t==="fire"))say(j3("上紙用的。現在用不到。"));return}
    var q=f.pp;
    if(!p){
      if(t==="scraps"){if(q&&q.k==="sleeve"){f.slv=q}f.pp={k:"scrap",a:0,o:false,at:"mat"};paperSnd();renderCloseupItems();return}
      if(t==="sleeve"){if(!f.scrapTried){say(j3("先拿碎紙試。"));return}f.pp=f.slv||{k:"sleeve",a:0,o:false,at:"mat"};f.slv=null;paperSnd();renderCloseupItems();return}
      return;
    }
    if(p==="paper"){
      if(!q)return;
      if(t==="line"){q.at="line";clickSnd();renderCloseupItems();return}
      if(t==="mat"){q.at="mat";renderCloseupItems();return}
      if(t!=="bowl"&&t!=="fire")return;
      if(q.k==="sleeve"){keep3(j3("這是要戴在她手上的。試，用碎紙。"));return}                             /* [增] */
      if(t==="bowl")water3(q);else fire3(q);
      return;
    }
    if(t!=="mat"&&t!=="line")return;
    if(!q){say(j3("先拿一張紙。"));return}                                                     /* [增] */
    brush3(p,q);
  });
  var q=f.pp;
  if(q&&q.at==="line"&&q.a===1)setTimeout(function(){if(S&&S.flags===f&&f.pp===q&&q.a===1&&q.at==="line"){q.a=2;if(S.view==="c3table"&&!S.busy)renderCloseupItems()}},2000);
}
var OILTIP3=function(){return miss2("guard",[],w3("油紙上潑水，水會滾掉。潑別的也一樣。"))};
/* 套子不拿來冒險：做錯只提醒，紙套留在原樣 */
function keep3(ls){say(miss2("guard",ls,w3("油紙上潑水，水會滾掉。潑別的也一樣。")))}
/* 試過的結果記在紙邊：ok 是水、火各擋不擋得住 */
function test3(q,by,ok){var f=S.flags,t=f.tst=f.tst||{},k=(q.a?"a":"")+(q.o?"o":"")||"n";(t[k]=t[k]||{})[by]=ok?1:2}
function testNote3(t){
  return '<div class="tnote3">'+[["n","白紙"],["a","礬水"],["o","桐油"],["ao","先礬後油"]].filter(function(a){return t[a[0]]}).map(function(a){
    var r=t[a[0]];return "<p>"+a[1]+"<b>"+(r.w?"水"+(r.w===1?"○":"✕"):"")+(r.f?"火"+(r.f===1?"○":"✕"):"")+(r.x?"礬✕":"")+"</b></p>"}).join("")+"</div>";
}
/* 演出結果；gone 表示這張紙不能再用了 */
function result3(q,fx,ls,gone,bad){
  var f=S.flags;q.fx=fx;f.scrapTried=true;renderCloseupItems();
  if(bad)ls=ls.concat(OILTIP3());
  say(ls,function(){q.fx="";if(gone)f.pp=null;renderCloseupItems()});
}
function brush3(m,q){
  var f=S.flags;noiseBurst(.2,.1,1500);
  if(m==="cinn"){say(j3("那是寫字用的。"));return}                                                /* [增] */
  if(m==="paste"){if(q.k==="sleeve")keep3(j3("這個是黏的。"));else result3(q,"paste",j3("這個是黏的。"),false,false);return}
  if(m==="alum"){
    if(q.o){test3(q,"x",0);result3(q,"beads",[n2("礬水聚成一顆一顆，全滾了下來。")],false,true);return}
    if(!q.a){q.a=1;renderCloseupItems()}return;
  }
  if(q.o)return;
  if(q.k==="sleeve"&&q.a!==2){keep3(q.a?j3("還是濕的。"):j3("先照碎紙試成的次序來。"));return}                /* [增] */
  if(q.a===1){result3(q,"blob",j3("還是濕的。"),true,true);return}
  q.o=true;renderCloseupItems();
  if(q.k==="sleeve"&&q.a===2)guardDone3();
}
function water3(q){
  test3(q,"w",q.o);
  noiseBurst(.25,.12,900);
  if(q.o&&q.a)result3(q,"beads",[n2("水珠滾下去，紙還挺著。")],false,false);
  else if(q.o)result3(q,"beads",[n2("水珠在紙上滾，紙還挺著。")],false,false);
  else result3(q,"soft",[n2("紙軟下去，沉到碗底。")],true,true);
}
function fire3(q){
  if(q.a===1&&!q.o){say(j3("還是濕的。"));return}
  test3(q,"f",q.a);
  if(q.o&&q.a)result3(q,"edge",[n2("紙邊微微發黑。沒有捲，也沒有燒起來。")],false,false);
  else if(q.a)result3(q,"char",[n2("紙邊黑了一點，沒有燒起來。")],false,false);
  else{noiseBurst(.5,.3,700);result3(q,"burn",[n2("轟的一下，只剩一點灰。")],true,true)}
}
function guardDone3(){
  var f=S.flags;f.guardDone=true;f.pp=null;successSnd();renderProgress();swap3("c3hand");
  say(tale3("guard"),function(){goBack();updateObjective()});
}

/* ================= 街口（白天） ================= */
function hsCross3(f){
  hs3(23,64,"豆腐攤",atao3,36,27);
  hs3(78,55,"茶攤",tell3("tea"),34,24);
  hs3(54,24,"街鐘",function(){dropSel1();say(f.cardDone||f.freed?clockLate3():seenT3("clock"))},16,17);
  hs3(93,43,"門邊空出來的牆",tell3("wall"),14,18);
  crossRoads3(f);
}
function clockLate3(){var m=S.flags.told=S.flags.told||{},first=!m.clockLate;m.clockLate=1;return (first?w3("拜堂是今晚。"):[]).concat(j3("來得及。"))}
function crossRoads3(f){
  hs3(35,38,"往書塾的路",function(){dropSel1();if(f.night){say(j3("今晚不去那邊。"));return}go3("school")},14,13);   /* 夜裡那句 [增] */
  hs3(47.5,46,"往程家的路",cheng3,11,16);
  hs3(78,24,"往繡坊的路",function(){dropSel1();if(f.night){say(j3("今晚不去那邊。"));return}go3("emb")},30,20);
}
function atao3(){
  var f=S.flags;dropSel1();
  if(!f.ataoMet){f.ataoMet=true;dropSnd()}
  say(seenT3("atao"));
}
/* 程家的門：點一次敲一下，停一會兒算敲完 */
function cheng3(){
  var f=S.flags;dropSel1();
  if(f.chengIn){
    if(f.night&&!f.litWalk){f.litWalk=true;say([n2("程硯秋提著燈，陪我們走過去。")],function(){go3("study")});return}
    go3("study");return;
  }
  enterCloseup("c3door");
}
var knocks3=0,knockT3=null;
function doorView3(f){return ci1('<div class="vtext doorpaper3">家有喜事<br>訪客請敲兩下</div>',50.2,27.6,13.6,27)+tg1("door",50,56,74,40,"程家的門")}
function doorMount3(box,f){
  knocks3=0;clearTimeout(knockT3);
  wirePieces(box,function(p,t){
    dropSel1();if(f.chengIn)return;
    knocks3++;knockHit();clearTimeout(knockT3);
    knockT3=setTimeout(function(){
      var n=knocks3;knocks3=0;
      if(!S||S.flags!==f||S.view!=="c3door"||S.busy)return;
      if(n===1){say([n2("沒有聲音。")]);return}
      if(n>2){say(seenT3("knock3"));return}
      f.chengIn=true;doorOpenSnd();
      say(tale3("door",{"讓開了門":function(){go3("study")}}),updateObjective);
    },1100);
  });
}

/* ================= 程家書房 ================= */
function hsStudy3(f){
  hs3(6.5,50,"出去的門",function(){dropSel1();go3("cross")},13,52);
  if(!f.riteTaken)hs3(18.5,24,"牆上的紅紙",doc3("d3rite",function(){say(tale3("rite"))}),11,14);
  hs3(52.3,29.5,"牆上的藥方",doc3("d3recipe",function(){say(tale3("recipe"))}),11,14);
  hs3(24,60,"喜服",tell3("robe"),17,30);
  hs3(38.5,56.5,"備課筆記",doc3("d3notes",function(){say(tale3("notes"))}),13,8);
  hs3(58,46,"紅燭",function(){if(S.selected==="newCard"){dropSel1();say(w3("不燒，不撕。這是規矩。"));return}dropSel1();say(seenT3("candle"))},9,11);
  hs3(71,30,"窗",tell3("window"),25,28);
  hs3(67.5,62.4,"嫁妝單子",doc3("d3dowry",function(){say(tale3("dowry"))}),12,6);
  if(!f.cardDone)hs3(54.5,65.6,"書桌上的紅帖",function(){dropSel1();f.cardSeen=true;openDoc("d3card",function(){renderHotspots();if(!f.cardTalk){f.cardTalk=true;say(tale3("card"))}})},14,6.6);
  if(!f.veilTaken)hs3(71,50,"窗台上的紅蓋頭",function(){
    dropSel1();say(seenT3("veil"));
  },15,7);
  if(!f.cardDone)hs3(90.5,50,"銅鏡",mirror3,18,20);
  if(!f.hoopAt)hs3(85.5,67.5,"繡繃",hoop3,23,13);
}

/* ================= 題 4：誰填的名字 ================= */
function mirror3(){
  var f=S.flags;
  dropSel1();
  if(!f.mirSeen){f.mirSeen=true;say(tale3("mirror"));return}
  if(!f.mirOpen){f.mirOpen=true;paperSnd();renderHotspots();enterCloseup("c3mirror");say([n2("紅布掀開了。鏡子裡只有一張空的書桌。")]);return}
  enterCloseup("c3mirror");
}
function cardFace3(bride,cls){
  return '<div class="card3 '+(cls||"")+'"><p class="cc3">新郎'+hw3("q","程硯秋")+'</p><p class="cc3">新娘'+(bride?hw3("x","白小滿"):'<span class="hw3">　　　</span>')+"</p></div>";
}
var HAND3=[["recipe","藥方","程硯秋","q","#c2ae80"],["dowry","嫁妝單子","白小滿","x","#dccfa8"],["notes","備課筆記","程硯秋","c","#cfc7b0"]];
var mirWait3=false;   /* 新娘的名字還沒浮出來（只在演出時有值，不存檔） */
function mirrorView3(f){
  var h="";
  if(!f.cardMir)return tg1("glass",51,31,44,42,"銅鏡")+(f.cardDone?"":pc1("card",cardFace3(false),50,77,25,17,"新帖","glow"));
  h+=ci1('<div class="flip2 glassy3">'+cardFace3(!mirWait3,(f.mG?"okg3 ":"")+(f.mB?"okb3":""))+"</div>",51,31,36,31);
  if(!f.cardDone){
    h+=tg1("groom",42.5,31,17,30,"新郎欄")+tg1("bride",59.5,31,17,30,"新娘欄");   /* 鏡裡左右相反：新郎在左邊 */
    HAND3.forEach(function(a,i){if(!(a[0]==="recipe"&&f.mG||a[0]==="dowry"&&f.mB))h+=pc1(a[0],'<div class="slipw3" style="background:'+a[4]+'"><small>'+a[1]+"</small>"+hw3(a[3],a[2])+"</div>",24+i*26,77,23.5,18,a[1])});
  }
  return h;
}
function mirrorMount3(box,f){
  wirePieces(box,function(p,t){
    dropSel1();if(f.cardDone)return;
    if(!f.cardMir){
      if(p!=="card")return;
      f.cardMir=f.cardSeen=mirWait3=true;paperSnd();renderCloseupItems();
      say(tale3("mirCard",{"白。小。滿。":function(){mirWait3=false;successSnd();renderCloseupItems()}}));return;
    }
    if(!p)return;
    if(p==="recipe"&&t==="groom"){f.mG=true;successSnd();renderCloseupItems();say(tale3("groom"),both3);return}
    if(p==="dowry"&&t==="bride"){f.mB=true;successSnd();renderCloseupItems();say(tale3("bride"),both3);return}
    if(t==="groom"&&f.mG||t==="bride"&&f.mB)return;
    /* 只放大兩邊的收尾 */
    var c=HAND3.filter(function(a){return a[0]===p})[0],o=t==="groom"?["q","程硯秋"]:["x","白小滿"];
    zoom3('<div class="ends3"><p><small>帖子上</small>'+hw3(o[0],o[1].slice(-1))+'</p><p><small>'+c[1]+"</small>"+hw3(c[3],c[2].slice(-1))+"</p></div>","ink","",function(){say(miss2("hand",w3("不像。"),w3("名字一樣，看收筆。")))});
  });
}
function both3(){
  var f=S.flags;if(!f.mG||!f.mB||f.cardDone)return;
  function rest(){
    say(tale3("cardDone"),function(){
      f.cardDone=true;renderProgress();goBack();
      pick3("newCard",1,55,65,function(){renderHotspots();updateObjective()});
    });
  }
  if(docRead("d3back"))rest();else say(tale3("flip",{"翻了過來":paperSnd}),function(){openDoc("d3back",rest)});
}

/* ================= 題 5：繡繃背面 ================= */
function hoop3(){
  var f=S.flags;if(S.selected&&S.selected!=="embScissors")dropSel1();
  enterCloseup("c3hoop");
  if(!f.hoopSeen){f.hoopSeen=true;say(tale3("hoop",{"紅線自己穿過布面":threadSnd,"又走了一針":threadSnd}))}
}
var TH3={r:["#c8322a","M34 62Q80 30 120 70T206 58T268 96M52 130Q110 96 150 140T256 128M40 190Q96 158 140 196T246 176M90 236Q140 206 196 240"],g:["#cf9d34","M52 84Q100 60 150 92T252 82M36 150Q96 126 146 164T264 150M64 214Q120 188 176 218T236 206"],
  c:["#3f8f92","M44 104Q92 82 138 110T250 106M56 172Q110 148 158 178T248 196"]};
/* 青線是兩股並著走的，不靠顏色也認得出來 */
function strand3(k,cut){return k==="c"?'<g transform="translate(0 -4)">'+cord3(TH3.c[1],TH3.c[0])+'</g><g transform="translate(0 5)">'+cord3(TH3.c[1],TH3.c[0])+"</g>":cord3(TH3[k][1],TH3[k][0],cut)}
var SLEEVE3='<svg viewBox="0 0 300 220"><path d="M0 0H300V220H0Z" fill="#1b1a20"/><path d="M0 40Q150 20 300 44V150Q150 172 0 148Z" fill="#2d3442"/><path d="M0 148Q150 172 300 150V172Q150 194 0 170Z" fill="#7d2620"/><g fill="none" stroke="#1c0504" stroke-width="8" opacity=".5"><path d="M0 130Q150 153 300 132M0 143Q150 166 300 145"/></g><g fill="none" stroke="#3f8f92" stroke-width="5"><path d="M0 128Q150 151 300 130M0 141Q150 164 300 143"/></g><g fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="2" stroke-dasharray="6 9"><path d="M0 128Q150 151 300 130M0 141Q150 164 300 143"/></g><path d="M20 158l14 4M70 165l12 3M210 166l16-3" stroke="#b9ad98" stroke-width="3" opacity=".6"/></svg>';
function cord3(d,c,cut){return '<g'+(cut?' opacity=".75" transform="translate(6 9)"':"")+' fill="none" stroke-linecap="round"><path d="'+d+'" stroke="#1c0504" stroke-width="6" opacity=".5" transform="translate(2 4)"/><path d="'+d+'" stroke="'+c+'" stroke-width="3.6"/><path d="'+d+'" stroke="#fff" stroke-opacity=".25" stroke-width="1.6" stroke-dasharray="4 7"/></g>'}
function knot3(c,cut){return '<svg viewBox="0 0 60 60"><g fill="none" stroke-linecap="round"><path d="M30 28Q8 8 14 34T34 36Q58 12 48 40T24 30" stroke="#1c0504" stroke-width="11" opacity=".5" transform="translate(1 3)"/><path d="M30 28Q8 8 14 34T34 36Q58 12 48 40T24 30" stroke="'+c+'" stroke-width="7"/><path d="'+(cut?"M34 38L26 58M40 40L46 56":"M36 40Q44 50 34 58")+'" stroke="'+c+'" stroke-width="6"/></g></svg>'}
function hoopView3(f){
  var h="";
  if(!f.hoopBack){
    if(!f.thR)h+=ci1('<svg viewBox="0 0 200 60" class="creep3"><path d="M4 50Q40 40 58 18" /><path d="M196 54Q166 42 148 18"/><circle cx="58" cy="18" r="4"/><circle cx="148" cy="18" r="4"/></svg>',50.6,14.6,44,7.6,"flat3")+tg1("sew",50,22,60,30,"自己動的紅線");
    return h+benchBtn("flip","翻到背面",50,72);
  }
  h+=ci1('<svg viewBox="0 0 300 300" preserveAspectRatio="none">'+(f.msgRead||f.thG===2?'<g class="msg3"><text x="150" y="128">後間。鑰在青線後。</text><text x="150" y="186">莫叫名。我會應。</text></g>':strand3("c"))+(f.thG===2?"":strand3("g",f.thG))+(f.thR===2?"":strand3("r",f.thR))+"</svg>",49.5,25,68,38,"flat3");
  if(f.thR!==2)h+=tg1("r",27,39,17,8,"紅色的線頭",knot3(TH3.r[0],f.thR));
  if(f.thG!==2)h+=tg1("g",50,42.6,17,8,"金色的線頭",knot3(TH3.g[0],f.thG));
  if(f.thG!==2)h+=tg1("c",73,39,17,8,"青色的線頭",knot3(TH3.c[0]));
  return h+benchBtn("flip","翻回正面",50,72);
}
function hoopMount3(box,f){
  onAct(box,"flip",function(){
    if(!f.hoopBack&&!f.cardDone){say(c3("……先看看那張帖。求你們。"));return}
    f.hoopBack=!f.hoopBack;paperSnd();showCloseup("c3hoop");renderHotspots();
    if(f.hoopBack&&!f.hoopBackSeen){f.hoopBackSeen=true;say(tale3("hoopBack").concat(tale3(has("embScissors")?"hoopScis":"hoopNoScis")),updateObjective)}
  });
  wirePieces(box,function(p,t){
    if(t==="sew"){dropSel1();threadSnd();say([n2("手一拿開，紅線又走了一針。")]);return}                /* [增] */
    if(f.msgRead)return;
    var key=t==="r"?"thR":t==="g"?"thG":"";
    /* 剪斷以後，徒手就抽得出來 */
    if(key&&f[key]===1){f[key]=2;threadSnd();renderCloseupItems();if(key==="thR")say(tale3("red"));else message3();return}
    if(S.selected!=="embScissors"){dropSel1();say(has("embScissors")?w3("線頭太緊，手拉不開。"):c3(f.hoopAt==="emb"?"她的剪刀，在那邊。":"別硬扯。她的傢伙，都在坊裡。"));return}
    if(t==="c"){shakeEl('[data-target="c"]');zoom3(SLEEVE3,"","",function(){say(miss2("hoop",f.sleeveSeen?c3("……這一根，等一下。"):tale3("hemBlue"),j3("哪一色的線，她說過不能拆？")));f.sleeveSeen=true});return}
    if(t==="g"&&f.thR!==2){shakeEl('[data-target="g"]');shakeEl('[data-target="r"]');say(miss2("hoop",w3("有東西壓著。"),w3("壓在上頭的，是哪一根？")));return}
    f[key]=1;noiseBurst(.05,.18,3000);renderCloseupItems();
  });
}
function message3(){
  var f=S.flags;successSnd();f.msgRead=true;renderCloseupItems();renderProgress();
  say(tale3("msg"),function(){dropSel1();updateObjective()});
}

/* ================= 書塾與題 6：孩子們的畫 ================= */
function hsSchool3(f){
  hs3(60,29,"黑板",tell3("board"),42,17);
  hs3(32,78,"課桌",tell3("desk"),52,18);
  hs3(84,51,"教案",function(){
    dropSel1();
    openDoc("d3plan",function(){renderHotspots();if(f.planSeen)return;f.planSeen=true;say(j3(f.drawTaken?"剛才那五張，沒有一張是白的。":"牆上沒有白紙。"))});
  },22,11);
  hs3(59,44.5,"牆上的畫",function(){
    dropSel1();enterCloseup("c3draw");
    if(!f.drawSeen){f.drawSeen=true;say(tale3("draws"))}
  },40,11);
}
/* 畫：0 生記門口、1 街口、2 石橋、3 書塾外、4 後巷。月亮從初十到十四，一天比一天圓 */
var DR0=[2,4,0,3,1],DRN=["生記門口","街口","石橋","書塾外","窄巷"],MOON3=[.3,.48,.65,.8,.92];
/* k：0 是半月，1 是滿月。左邊還是暗的 */
function moon3(x,y,r,k){return '<g transform="translate('+x+" "+y+')"><circle r="'+r+'" fill="#3b4152" stroke="#6b7080" stroke-width="1.5"/><path d="M0 '+-r+"A"+r+" "+r+" 0 0 1 0 "+r+"A"+(r*k).toFixed(1)+" "+r+" 0 0 1 0 "+-r+'Z" fill="#f2d98a"/></g>'}
function man3(x,y,t,deep,back){
  var h=t?44:30;
  return '<g transform="translate('+x+" "+y+')"><g stroke="#24406e" stroke-width="5" stroke-linecap="round" fill="none"><path d="M0 '+-(h*.62)+"V"+-(h*.26)+"M0 "+-(h*.26)+"L-6 0M0 "+-(h*.26)+'L6 0"/></g><circle cy="'+-(h*.78)+'" r="7" fill="'+(back?"#2a2420":"#e9dfc2")+'" stroke="#2a2420" stroke-width="2"/></g>'+
    (deep==null?"":'<g fill="#1d1712" opacity="'+(deep?.95:.28)+'">'+[8,20,32].map(function(d,i){return '<ellipse cx="'+(x+(i%2?5:-5))+'" cy="'+(y+d)+'" rx="'+(deep?5.4:3.4)+'" ry="'+(deep?4.4:2.4)+'"/>'}).join("")+"</g>");
}
function chair3(x,y,s,back,open,wet){
  return '<g transform="translate('+x+" "+y+") scale("+s+')"><path d="M-70 4H70" stroke="#8a5a24" stroke-width="7" stroke-linecap="round"/><path d="M-34 -34L0 -54L34 -34V40H-34Z" fill="'+(wet?"#e0261c":"#c33a2c")+'" stroke="#6d1512" stroke-width="4"/>'+(back?"":'<path d="M-20 -24V38M-8 -28V40M6 -28V40M20 -24V38" stroke="#7d1a16" stroke-width="3"/><circle cy="-30" r="7" fill="#e8d48a" stroke="#6d4a16" stroke-width="2.5"/>')+
    (open?'<path d="M2 -24L22 -24L24 38L2 38Z" fill="#150b0a"/><circle cx="13" cy="-6" r="7" fill="#efe8d8"/><path d="M4 4L22 4L23 36H3Z" fill="#b32a22"/>':"")+(wet?'<path d="M-18 40v14M8 40v20M26 40v9" stroke="#e0261c" stroke-width="4" stroke-linecap="round"/>':"")+"</g>";
}
function draw3(d,f,open){
  var g='<path d="M0 0H200V200H0Z" fill="#e2d8b8"/>',m=moon3(166,30,19,MOON3[d]);
  if(d===0)g+='<path d="M20 60L100 26L180 60V150H20Z" fill="#8f7a55" stroke="#4a3a20" stroke-width="4"/><path d="M74 78H126V150H74Z" fill="#3a2a18"/><path d="M50 74h14v30H50Z" fill="#d8452e"/><path d="M82 60h36v14H82Z" fill="#2a1c10"/><text x="100" y="72" font-size="12" fill="#e8d48a" text-anchor="middle">生記</text>'+chair3(100,142,.62);
  if(d===1)g+='<path d="M44 34H80V150H44Z" fill="#7a6a4e" stroke="#4a3a20" stroke-width="4"/><circle cx="62" cy="54" r="15" fill="#f4edd6" stroke="#2a1c10" stroke-width="3"/><path d="M62 54L51 57.5M62 54H50" stroke="#2a1c10" stroke-width="3" stroke-linecap="round"/>'+chair3(128,132,.6)+man3(86,152,0)+man3(172,152,1);
  /* 石橋：側面，走向左邊。前面兩個矮，後面兩個高 */
  if(d===2)g+='<path d="M0 170Q100 90 200 170V200H0Z" fill="#8d8f8c" stroke="#4c4e4c" stroke-width="4"/><path d="M66 184Q100 142 134 184V200H66Z" fill="#48708a"/><path d="M46 94L154 80" stroke="#8a5a24" stroke-width="5"/><g transform="translate(100 96)"><path d="M-26 -28L0 -42L26 -28V24H-26Z" fill="#c33a2c" stroke="#6d1512" stroke-width="4"/><path d="M-12 -20V22M4 -22V24M16 -20V22" stroke="#7d1a16" stroke-width="3"/><circle cx="-29" cy="-22" r="6" fill="#e8d48a" stroke="#6d4a16" stroke-width="2.5"/></g>'+man3(40,140,0)+man3(56,133,0)+man3(144,133,1)+man3(162,140,1);
  /* 書塾外：從背後看。左邊兩個腳印深，右邊淺 */
  if(d===3)g+='<path d="M8 40H70V120H8Z" fill="#9a865e" stroke="#4a3a20" stroke-width="4"/><path d="M18 54H60V84H18Z" fill="#33302a"/><text x="39" y="75" font-size="15" fill="#d8d2be" text-anchor="middle">書塾</text>'+man3(76,112,0,true,true)+man3(128,112,0,false,true)+chair3(102,112,.62,true)+man3(62,160,1,true,true)+man3(142,160,1,false,true);
  if(d===4)g+='<path d="M0 0H62L78 200H0ZM138 0H200V200H122Z" fill="#6f675a" stroke="#3a352c" stroke-width="4"/><path d="M62 0H138L122 200H78Z" fill="#b8b090"/>'+chair3(100,128,.72,false,open,true);
  return '<svg viewBox="0 0 200 200" class="crayon3">'+g+m+"</svg>";
}
/* 書塾牆面放大：板子中心在圖上 (59.5,43)，放大 2.3 倍後對到畫面上方 */
var WALL3={cx:59.5,cy:43,k:2.3};
function drawTop3(){return 36}
function zoomWall3(){
  var p=$("phone"),W=p.clientWidth,H=p.clientHeight,w=W*WALL3.k,h=w/.5625,b=$("closeupBg");
  b.style.backgroundSize=w+"px "+h+"px";b.style.backgroundPosition=(.5*W-WALL3.cx/100*w)+"px "+(.225*H-WALL3.cy/100*h)+"px";
}
function drawSpot3(i){return [11.5+i*19.25,22.5]}
function drawView3(f){
  var h="",i,o=f.drawTaken?[0,1,-1,-1,4]:f.dr||DR0,p=$("phone"),ph=18.6*p.clientWidth/p.clientHeight;
  function clip(i){return !f.drawOrder&&!f.drawTaken&&(f.clip||[]).indexOf(i)>=0}   /* 掛對的，夾住不動 */
  for(i=0;i<5;i++){
    var s=drawSpot3(i),y=s[1]+ph/2;
    h+=bx('<i class="nail3"></i>',s[0],s[1]-.6,2.6,1.6);
    if(clip(i)){h+=bx(draw3(o[i],f),s[0],y,18.6,ph)+bx('<i class="clip3"></i>',s[0],s[1]-.2,5,3.4);continue}
    if(!f.drawOrder&&!f.drawTaken)h+=target("s"+i,s[0],y,18.6,ph,"第"+(i+1)+"根釘子");
    if(o[i]<0)continue;
    h+=f.drawTaken?target("d"+o[i],s[0],y,18.6,ph,DRN[o[i]]+"那張",draw3(o[i],f)):f.drawOrder?target("d"+o[i],s[0],y,18.6,ph,DRN[o[i]]+"那張",'<div class="'+((f.two||[]).indexOf(o[i])>=0?"two3":"")+'">'+draw3(o[i],f)+"</div>"):
      piece("d"+o[i],draw3(o[i],f),s[0],y,18.6,ph,DRN[o[i]]+"那張");
  }
  if(f.drawOrder)h+=bx('<svg viewBox="0 0 500 20" preserveAspectRatio="none"><path d="M6 10Q120 2 250 11T494 8" stroke="#6d5636" stroke-width="7" fill="none" opacity=".75"/></svg>',50,22.5+ph+1.4,92,2);
  h+=bx('<div class="moons3">'+["初八","初九","初十","十一","十二","十三","十四","十五"].map(function(t,i){return '<span><svg viewBox="-22 -22 44 44">'+moon3(0,0,19,[0,.15,.3,.48,.65,.8,.92,1][i])+"</svg>"+t+"</span>"}).join("")+"</div>",50,51,96,13);
  h+=benchBtn("near","拿近看",f.drawTaken?50:28,66);
  if(!f.drawTaken)h+=benchBtn("ok",f.drawOrder?"看這兩張":"就這樣掛",70,66);
  return h;
}
function drawMount3(box,f){
  zoomWall3();
  if(!f.dr)f.dr=DR0.slice();
  var last=null;
  onAct(box,"near",function(){
    var e=box.querySelector(".picked"),d=e?+e.getAttribute("data-piece").slice(1):last!=null?last:f.drawTaken?4:(f.two||[])[(f.two||[]).length-1];
    if(d==null){say(w3("先點一張。"));return}                                                    /* [增] */
    nearDraw3(d);
  });
  onAct(box,"ok",function(){
    if(f.drawOrder){pickTwo3();return}
    if(f.dr.join("")!=="01234"){
      var k=0;while(k<3&&f.dr[k]<f.dr[k+1])k++;
      f.clip=[0,1,2,3,4].filter(function(i){return f.dr[i]===i});last=null;renderHotspots();
      zoom3('<div class="two-up3">'+[k,k+1].map(function(i){return '<svg viewBox="-24 -24 48 48">'+moon3(0,0,19,MOON3[f.dr[i]])+"</svg>"}).join("")+"</div>","moonz","",function(){say(miss2("draw",w3("不對。"),w3("孩子忘了寫日子。月亮沒忘。")))});return;
    }
    f.drawOrder=true;f.two=[];successSnd();renderHotspots();
    say(tale3("drawOk").concat(j3(f.chengIn?"帖子昨夜才送到。孩子禮拜二就畫了。":"帳本上的水都還沒乾。孩子禮拜二就畫了？"),tale3("drawNext")));
  });
  wirePieces(box,function(p,t){
    dropSel1();
    var a=p&&+p.slice(1),b=t&&+t.slice(1);
    if(f.drawTaken){nearDraw3(b);return}
    if(f.drawOrder){
      var i=f.two.indexOf(b);if(i>=0)f.two.splice(i,1);else{f.two.push(b);if(f.two.length>2)f.two.shift()}
      paperSnd();renderCloseupItems();return;
    }
    if(p==null)return;
    var x=f.dr.indexOf(a),y=t.charAt(0)==="s"?b:f.dr.indexOf(b);if(x===y)return;
    b=f.dr[y];f.dr[x]=b;f.dr[y]=a;paperSnd();renderHotspots();
  },{swap:true});
  if(!f.drawOrder&&!f.drawTaken)Array.prototype.forEach.call(box.querySelectorAll("[data-piece]"),function(e){e.addEventListener("pointerdown",function(){last=+e.getAttribute("data-piece").slice(1)})});
}
function nearDraw3(d){
  var f=S.flags;
  zoom3(draw3(d,f),"draw","",function(){
    if(f.drawTaken)return;   /* 解完就結束，只能放大看 */
    if(d===4&&!f.wetSeen){f.wetSeen=true;say(tale3("wet").concat(f.planSeen?j3("還是濕的。這張原本是白的。"):w3("……蠟筆會濕嗎？")))}
    else if(d===1&&!f.bellSeen){f.bellSeen=true;say(tale3("bell"))}
  });
}
function pickTwo3(){
  var f=S.flags,t=(f.two||[]).slice().sort().join("");
  if(t.length<2){say(j3("要兩張。"));return}                                                     /* [增] */
  if(t!=="23"){say(miss2("two",j3("看不清楚他們怎麼站。"),j3("一張看高矮，一張看腳印。")));return}
  f.drawTaken=true;successSnd();renderProgress();
  say(j3(f.laneIn?"換到孩子的座位上，另一邊也看得見了。":"我站在石橋上，倒也只看得見這一邊。").concat(tale3("two")),function(){
    pick3("drawings",1,50,34,function(){renderHotspots();if(f.chengIn)say(c3("我還誇他們畫得好。"))});renderHotspots();
  });
}
/* 離開牆邊時回頭看一眼 */
function peek3(){
  var f=S.flags,ls=tale3("peek",null,"裡面坐著"),more=[];
  if(f.chengIn)more.push(n2("程硯秋退了一步，撞歪了門邊的矮凳。"),[C,"……我掛上去的時候，裡面沒有人。"]);
  if(f.freed)more.push(n2("小滿一把抓住他的袖子，連連搖頭。"));
  ls=ls.slice(0,2).concat(more,ls.slice(2));
  say(tale3("peek",{"背後響了一聲":creakSnd},0,"裡面坐著"),function(){
    zoom3(draw3(4,S.flags,true),"draw","",function(){say(ls)});
  });
}
/* 道具圖示：石橋、書塾外兩張疊在一起 */
ART.item_drawings3={src:svgUri('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256">'+[[2,"translate(18 14) rotate(-7 100 100) scale(.92)"],[3,"translate(56 58) rotate(6 100 100) scale(.92)"]].map(function(a){return '<g transform="'+a[1]+'">'+draw3(a[0]).replace(/^<svg[^>]*>|<\/svg>$/g,"")+'<path d="M0 0H200V200H0Z" fill="none" stroke="#5c4a2a" stroke-width="5"/></g>'}).join("")+"</svg>")};
