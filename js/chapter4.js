"use strict";
/* ================= 第四章〈借壽〉 =================
   台詞以劇本為準；劇本沒有、為了補線索或接操作而加的句子都標 [增]，
   並列在 docs/劇本修正清單.md。
   操控顧長生（墨黑邊）；題八、題十換成沈青蘅（暗紅邊）。 */
var QH="沈青蘅",OLD4="老掌櫃";
function g4(){return lines(G,Array.prototype.slice.call(arguments))}
function q4(){return lines(QH,Array.prototype.slice.call(arguments))}

ITEMS.medicine={name:"退熱藥包",desc:"三味藥包成的藥包，繩結是沈青蘅打的。退熱、鎮驚、護心，順序一味不錯。一包只夠一個孩子。"};
ITEMS.roster4={name:"救濟名冊",desc:"沈青蘅親手記的名冊，全鎮病孩子的名字都在上面。墨色會自己變淡：越淡，孩子越危險。最後一個名字是嬰兒陸景行。"};
ITEMS.paperKid={name:"替病紙人",desc:"扎來替程硯秋生病的小紙人，腮紅兩團，沒有點睛。今夜，它要去坐在病孩子床邊。"};
ITEMS.lantern={name:"夜巡提燈",desc:"沈家藥鋪的提燈，火苗會偏向不乾淨的地方。夜巡送藥時，燈比眼睛可靠。"};
ITEMS.ring4={name:"銅扳指",desc:"生記紙舖掌櫃的印，內側刻著「生」字。壓契時用它，帳本才認。"};
ITEMS.tornPage={name:"帳本缺頁",desc:"從老帳本撕下的借壽一節，折痕很舊。老掌櫃把它藏在銅扳指盒裡，不想讓兒子看見。"};
ITEMS.terms={name:"借壽契文",desc:"缺頁上的三條契文：借壽人以壽抵命，見證人以魂作保，徒弟拜堂還命。契成，不悔。"};
ITEMS.coupleCard={name:"兩人的喜帖",red:true,desc:"顧長生與沈青蘅的喜帖，吉時下月初六。字寫歪了，新娘的名字比新郎還大。"};
ITEMS.cardDraft={name:"寫契的喜帖",red:true,desc:"正面是下月初六的婚期，背面寫著借壽契。見證人一欄，還空著。"};
ITEMS.cardSigned={name:"簽好的借壽契",red:true,desc:"喜帖背面，借壽人顧長生，見證人沈青蘅，硃砂字跡已變墨黑。契成，不悔。"};
ITEMS.lamp4={name:"長明燈",desc:"顧長生的壽命燈。分燈後火焰矮了一截，燈油還夠燒二十年，但不再是滿的。"};
ITEMS.annul={name:"退婚書",desc:"沈青蘅親手寫的退婚書，只寫退婚，不寫理由。字跡工整，一筆不抖——除了最後一筆。"};
ITEM_FILES.medicine="item_medicine";ITEM_FILES.roster4="item_roster";ITEM_FILES.paperKid="scene_kid";ITEM_FILES.lantern="item_lantern";ITEM_FILES.ring4="item_ring";
ITEM_FILES.tornPage="item_torn_page";ITEM_FILES.terms="item_torn_page";ITEM_FILES.coupleCard=ITEM_FILES.cardDraft=ITEM_FILES.cardSigned="item_couple_card";ITEM_FILES.lamp4="item_lamp";ITEM_FILES.annul="item_annul";
ITEM_HINTS.medicine="先送墨最淡的孩子。櫃檯上的名冊，記著誰先誰後。";
ITEM_HINTS.roster4="墨越淡，孩子越危險。最後一個名字，記住它。";
ITEM_HINTS.paperKid="它要去程家，坐在硯秋床邊。從門口出發。";
ITEM_HINTS.lantern="火苗偏向哪一扇門，那扇門就不能推，也不能應聲。";
ITEM_HINTS.ring4="掌櫃的印。先收著。";
ITEM_HINTS.tornPage="選帳本缺頁，再點櫃檯上的帳本，把它放回原來的位置讀。";
ITEM_HINTS.terms="借壽人、見證人、還命法，少一方，契不成。";
ITEM_HINTS.coupleCard="契要寫在寫過名字的紙上。選喜帖，再點顏料桌，那裡有硃砂。";
ITEM_HINTS.cardDraft="見證人一欄還空著。它一直在等一個名字。";
ITEM_HINTS.cardSigned="契成，不悔。名字劃不掉，也換不了。";
ITEM_HINTS.lamp4="每分出一點火，它就矮一分。";
ITEM_HINTS.annul="寫好了。接著把聘禮退回去。";

HINTS.c4herb=["退熱、鎮驚、護心。順序不能錯。","拉開抽屜，看裡面的字，別看顏色。兩歲的孩子，藥量減半。","依柴胡、鉤藤、麥冬的順序把藥放上秤，再把秤砣撥到一錢。"];
HINTS.c4roster=["墨越淡，孩子越危險。","不哭的孩子，比哭的危險。","由淡到深點名字：陸景行、程硯秋、阿桃、石頭。"];
HINTS.c4leave=["藥和名冊都有了。","外面的人還在等。","點藥鋪的門，出去送藥。"];
HINTS.c4kid=["扎紙講順序，眼睛絕不能點。","骨架先，糊紙後，腮紅最後。","圓圈放頭、十字放身、長篾放腿，再糊白紙，最後兩邊臉頰各點一次腮紅。硃砂別碰。"];
HINTS.c4go=["紙人扎好了，要送去該去的地方。","它是替硯秋病的。","點工作間的門，帶紙人去程家。"];
HINTS.c4lantern=["外面天黑了，巷子裡沒有燈。","藥鋪的提燈掛在門邊牆上。","拿下提燈，再點門出去。"];
HINTS.c4alley=["哭得響的還能等。先點門，聽一聽。","細的先送，斷斷續續的第二，沒聲的最後。","選藥包，依序點右邊近的那戶、左邊遠的那戶、巷子盡頭那戶。"];
HINTS.c4silent=["藥要交到，門不一定要開。","學人說話的，不是人。別應聲，別推門。","選藥包，點巷子盡頭那戶。敲門後，把藥包放在門檻上，再退三步。"];
HINTS.c4shrine=["還有一個辦法，寫在帳本裡。","老掌櫃說過，帳本在神龕下。","點天井右邊的神龕。"];
HINTS.c4torn=["借壽一節少了一頁，撕口留著半邊字。","別猜意思，看筆畫。左半邊和右半邊要接得起來。","碎紙由上到下拼成：扳、指、盒、中。"];
HINTS.c4ring=["四個字說了缺頁在哪裡。","扳指盒，收在櫃檯的抽屜裡。","點櫃檯正面的抽屜，拿出銅扳指與缺頁。"];
HINTS.c4read=["缺頁要放回帳本上讀。先有借壽人，才有見證人。","誰借、誰證、怎麼還，帳本認順序。","選缺頁點帳本，由上到下排：借壽者、見證者、還命法，再逐條點過。"];
HINTS.c4write=["契要寫在寫過名字的紙上。","店裡寫過名字的紙，只有抽屜裡的喜帖。寫的時候，還沒有的人就空著。","抽屜拿喜帖，選它點顏料桌，翻到背面。研硃砂、放鎮紙，再拿筆寫借壽人，見證人留空，寫還命法。"];
HINTS.c4sign=["李伯病了。帳本認的人，在店裡。","先看帳本第一頁，再看名冊最後一個名字。喜帖背面，她的名字自己透過去了。","看過帳本與名冊後，點桌上的喜帖，一筆一筆寫完「沈青蘅」。"];
HINTS.c4lamps=["分燈順序和送藥一樣，只有一支例外。","墨最淡的先點。燈芯最短的那支，等別人都亮了再點。","點石桌，從長明燈取火：程硯秋、阿桃、石頭，再點其餘四支，最後是陸景行。"];
HINTS.c4small=["三天了。帳本還有話沒說完。","缺頁的邊角，浮出一行小字。","點櫃檯上的帳本。"];
HINTS.c4annul=["見證人不能與借壽人同戶。先把話寫清楚。","退婚書只寫退婚，不寫理由。理由寫了，他就追。","點顏料桌，依序放上：婚約作罷、聘禮奉還、沈青蘅。"];
HINTS.c4gifts=["退婚書寫好了，東西也要退。","他送的，一樣一樣放回去。有一支，她捨不得。","點櫃檯上的聘禮，把布匹、首飾、禮金放回木盤。"];
HINTS.c4strike=["喜帖上還有她的名字。","喜帖收在櫃檯抽屜裡。","點抽屜，拿筆劃喜帖上的「沈青蘅」。"];
HINTS.c4bye=["都做完了，只剩告別。","他在簾子後面，不必進去。","在店門上敲三下。"];

SCENES.pharmacy={img:"",name:"沈家藥鋪"};
SCENES.workroom={img:"",name:"後宅工作間"};
SCENES.alley={img:"",name:"夜巷"};

/* ---------------- 底圖、色調、場景物件 ---------------- */
function bgCh4(scene){return art({pharmacy:"bg_pharmacy",workroom:"bg_workroom",alley:"bg_alley_night",shop:"bg_shop_past",courtyard:"bg_courtyard_past"}[scene])}
function tintCh4(scene,f){
  if(scene==="shop")return f.riteDone?"t-day4":"t-night";
  if(wide4(scene))return "wide-bg";
  return "";
}
/* 藥鋪與工作間的東西左右都靠邊：瘦長螢幕改用整張寬度顯示，不裁兩側 */
function wide4(scene){var p=$("phone");return (scene==="pharmacy"||scene==="workroom")&&p.clientWidth/p.clientHeight<.5625}
function pos4(x,y){var p=$("phone");return wide4(S.scene)?{x:x,y:y*(p.clientWidth*16/9)/p.clientHeight}:picPos(x,y)}
function at4(html,x,y,w,h){var p=pos4(x,y);return sceneItem(html,p.x,p.y,w,h)}
var DRAWER_SVG='<svg viewBox="0 0 130 100" preserveAspectRatio="none"><path d="M4 26L126 4V76L4 97Z" fill="#4a2c14" stroke="#150a04" stroke-width="5"/><path d="M13 32L117 13V70L13 88Z" fill="none" stroke="#7a4d24" stroke-width="3"/><circle cx="65" cy="44" r="5" fill="#a98a4c"/><ellipse cx="65" cy="56" rx="9" ry="12" fill="none" stroke="#a98a4c" stroke-width="4"/></svg>';
var GIFTS_SVG='<svg viewBox="0 0 120 80"><path d="M8 46L70 34L112 48L50 66Z" fill="#7d1a1a" stroke="#260707" stroke-width="4"/><path d="M8 46V58L50 78V66M50 78L112 60V48" fill="#5e1412" stroke="#260707" stroke-width="4"/><path d="M34 32L78 24L98 34L54 44Z" fill="#33415a" stroke="#0e1420" stroke-width="4"/><path d="M30 40L90 56M60 36V62" stroke="#c9a24a" stroke-width="3"/></svg>';
function sceneItemsCh4(f){
  var h="",sc=S.scene;
  if(sc==="workroom"&&f.kidSent&&!has("lantern"))h+=at4(artImg("item_lantern"),46,38,14,10);
  if(sc==="shop"){
    h+=sceneItem(DRAWER_SVG,9.5,60.5,13,5.6);     /* 瘦長螢幕會裁掉圖上原本的抽屜，另外畫一個 */
    if(!f.riteDone)h+=sceneItem(artImg("scene_kid"),62,66,17,18);
    if(f.guOut&&!f.signed)h+=sceneItem(artImg("item_roster"),32,46.5,13,6)+sceneItem(CARD_SMALL,30,74,17,6.5);
    if(f.smallRead&&!f.giftsDone)h+=sceneItem(GIFTS_SVG,32,46,16,6);
  }
  if(sc==="courtyard"&&f.signed)h+=sceneItem(artImg("item_lamp"),67,62,13,10)+sceneItem(artImg("scene_kid"),45,64,17,18);
  return h;
}

/* ---------------- 熱區 ---------------- */
function hp4(x,y,label,fn,w,h){var p=pos4(x,y);hotspot(p.x,p.y,label,typeof fn==="function"?fn:function(){dropSel();say(fn)},w,h)}
function hd4(x,y,label,ls,w,h){hotspot(x,y,label,function(){dropSel();say(typeof ls==="function"?ls():ls)},w,h)}
/* 第一次說 first，之後說 again */
function once4(k,first,again){return function(){var f=S.flags;if(f[k])return again;f[k]=true;return first}}
function hotspotsCh4(f){
  var sc=S.scene;
  if(sc==="pharmacy"){
    hp4(10,38,"藥鋪的門",pharmacyDoor4,20,36);
    hp4(61,39,"百子櫃",cabinet4,46,22);
    hp4(35,59,"櫃檯上的名冊",roster4Open,34,8);
    hp4(85,71,"煎藥爐",function(){dropSel();say(f.herbDone?[[G,"藥煎好了。走。"],[QH,"走。路上你抱藥，我看名冊。"]]:[[G,"爐子沒熄過。三天了。"],[QH,"熄了，排隊的人就散了。爐子在，人心就在。"]])},24,20);
  }
  if(sc==="workroom"){
    hp4(26,36,"工作間的門",workDoor4,26,28);
    hp4(27,11.5,"古鐘",f.kidSent?[[QH,"天黑透了。"],[G,"拿燈。走。"]]:[[QH,"鐘走得好好的。可我覺得，今天特別長。"],[G,"藥送完了。天黑前，再扎一個。"]],18,12);
    hp4(66,38,"病床的布簾",f.kidSent?[[OLD4,"……給孩子。"],[G,"爹，我知道。"]]:[[OLD4,"長生。帳本，在神龕下。"],[G,"爹，別說話。"],[OLD4,"帳，別接。接了，就別放。"]],26,32);    /* 前者 [增]：回應他說過的話 */
    hp4(89,34,"大紅喜偶",function(){dropSel();say(once4("dollSeen",[[QH,"喜偶扎得真好。下月初六，它們替我們站門口迎客。"],[G,"眼睛還沒點。"],[QH,"成親那天點。點了眼，就要看著我們過一輩子了。"],[G,"嗯。一輩子。"]],[[QH,"眼睛沒點。它們還看不見我們。"]])())},20,22);
    if(f.kidSent&&!has("lantern"))hp4(46,38,"牆上的提燈",function(){if(has("lantern"))return;var p=pos4(46,38);takeIntoInventory("lantern",1,p.x,p.y,function(){renderHotspots();say(q4("提燈跟著我爹走了三十年夜路。火苗一偏，我們就繞開。"))})},16,13);        /* [增]：事前線索 */
    hp4(44,71,"扎紙工作檯",workbench4,80,18);
  }
  if(sc==="alley"){
    DOORS4.forEach(function(d){hp4(d.x,d.y,d.label,function(){alleyDoor4(d)},d.w,d.h)});
  }
  if(sc==="courtyard"){
    if(f.signed){
      hotspot(67,69,"石桌上的長明燈",lamps4,26,20);
      hotspot(45,64,"替病紙人",function(){dropSel();say([[N,"替病紙人坐在長桌邊，頭偏向名冊。它不咳嗽了。"],[QH,"它今夜不咳了。它知道，要換法子了。"],[G,"天亮燒它。"],[QH,"別燒。它替硯秋病了一夜，是功臣。留著，教它規矩。"]])},17,18);
      hd4(20,87,"井台",[[QH,"井水映著燈。燈在水裡，比在桌上還亮。"],[G,"水裡的，是倒影。倒影不算命。"],[QH,"那我的影子呢？還算不算？"],[G,"算。你站我身邊，就算。"]],42,19);
      hd4(79,43,"神龕",[[G,"先人在上。長生今夜，借一筆壽。"]],34,28);                                    /* [增] */
    }else{
      hotspot(79,45,"神龕",ledgerTake4,34,30);
      hd4(20,87,"水井",[[QH,"井水低了一截。全鎮都在煎藥。"]],42,19);                                    /* [增] */
      hd4(67,70,"神龕前的石桌",[[G,"桌子空著。敬先人用的。"]],24,19);                                   /* [增] */
    }
  }
  if(sc==="shop")(f.riteDone?shopDay4:shopNight4)(f);
}
function shopNight4(f){
  hotspot(53,38,"店門",function(){dropSel();say(f.guOut?q4("他的腳步聲遠了。帶著燈，走得很快。"):g4("天亮前，不開門。"))},27,40);         /* [增] */
  hd4(86,34,"紙人架",f.guOut?[[N,"架上的紙人，全都朝著桌上的喜帖。"]]:[[N,"架上紙人全都面朝櫃檯。"],[QH,"它們都在看我們。看我們想辦法。"],[G,"看帳本。"]],27,36);  /* 首句前者 [增] */
  hd4(31,25,"古鐘",f.guOut?q4("鐘走得真快。"):[[QH,"子時了。孩子們的燒，夜裡最兇。"],[G,"天亮前，定下來。"]],20,16);                     /* 前者 [增] */
  hotspot(62,66,"替病紙人",function(){dropSel();say([[N,"替病紙人坐在櫃檯邊，頭偏向沈青蘅。"],[QH,"它不咳了。可我總覺得，它在聽。"]])},17,18);
  hotspot(13,51,"櫃檯上的帳本",ledger4,26,8.5);
  hotspot(16,60,"櫃檯的抽屜",drawer4,28,7.5);
  hotspot(27,75,"顏料桌",table4,46,21);
  if(f.guOut)hotspot(33,46,"名冊",babyName4,14,7.5);
}
function shopDay4(f){
  hotspot(53,38,"店門",bye4,27,40);
  hd4(86,34,"紙人架",[[QH,"喜偶的眼睛，還沒點。……不用點了。"]],27,36);                                  /* [增] */
  hd4(31,25,"古鐘",[[QH,"三天了。鐘又走回平常的樣子。"]],20,16);                                         /* [增] */
  hotspot(13,51,"櫃檯上的帳本",smallText4,26,8.5);
  hotspot(16,60,"櫃檯的抽屜",strike4,28,7.5);
  hotspot(27,75,"顏料桌",annul4,46,21);
  if(f.smallRead&&!f.giftsDone)hotspot(33,46,"櫃檯上的聘禮",gifts4,14,7.5);
}

/* ================= 沈家藥鋪 ================= */
/* 題一：九格抽屜。先看藥性，再依口訣上秤，最後減半 */
var HERBS4=[["dahuang","大黃","瀉火"],["gouteng","鉤藤","鎮驚"],["renshen","人參","大補"],["yuanzhi","遠志","安神"],["chaihu","柴胡","退熱"],["huanglian","黃連","清心火"],["maidong","麥冬","護心"],["mahuang","麻黃","發汗"],["tianma","天麻","止暈"]];
var HERB_OK4=["chaihu","gouteng","maidong"];
var HERB_BAD4={dahuang:"那是瀉火的，孩子受不住。看抽屜上的字，別看顏色。",
  mahuang:"那是發汗的。孩子已經燒乾了，再發汗會虛脫。",yuanzhi:"那是安神的。睡得沉，壓不住抽搐。",tianma:"那是止暈的。他不是暈，是驚厥。",huanglian:"那是清心火的，太苦寒。",renshen:"那是大補的。燒還沒退，補了火更旺。"};   /* 後五句 [增] */
function herbSvg(i){var c=["#7a4a22","#5d6b3a","#b08d52","#6b5a34","#8a7a3c","#a9822c","#c9b98a","#77803f","#9a7f5a"][i],s="",k;for(k=0;k<9;k++)s+='<path d="M'+(16+k*7.6)+" "+(66-(k%3)*13)+"q8 -18 18 -6t10 12"+'" stroke="'+c+'" stroke-width="7" fill="none" stroke-linecap="round"/>';return '<svg viewBox="0 0 100 80"><ellipse cx="50" cy="64" rx="42" ry="13" fill="#1d1109" opacity=".5"/>'+s+"</svg>"}
function pharmacyDoor4(){
  var f=S.flags;dropSel();
  if(!f.rosterDone){
    say(once4("queueSeen",[[N,"門外影子排到街口，全是抱著孩子的婦人。沒有人說話，只有孩子細細的哭聲。",function(){cry4("thin")}],[QH,"全鎮的孩子，燒了一半。藥鋪的藥，只夠三天。"],[G,"三天後呢？"],[QH,"三天後……再想辦法。"]],
      f.herbDone?[[QH,"先把名冊看清楚。誰先誰後，不能亂。"]]:[[QH,"藥還沒配。空著手出去，救不了人。"]])());return;                               /* 後兩句 [增] */
  }
  take("medicine");
  blackSay([[N,"先是陸家，再是程家。一碗一碗，照著墨色送。","town"],[N,"藥送完第一輪，天已經黃昏。","town"],[N,"藥櫃，見底了。","town"]],function(){   /* [增]：接場景 */
    S.history=[];goScene("workroom");
    say([[N,"沈青蘅從簾後出來，臉色很差。"],[QH,"你爹也燒起來了。藥……我給他留了一份。"],[G,"給孩子。"],[QH,"長生。"],[G,"他醒著，也這麼說。"],[OLD4,"給孩子。"],[QH,"你們顧家的人，說話都一個樣。"]]);
  });
}
function cabinet4(){
  var f=S.flags;dropSel();
  if(f.herbDone){say(q4("百子櫃，一百個抽屜。空了大半了。"));return}                                       /* 後句 [增] */
  if(f.cabSeen){enterCloseup("c4herb");return}
  f.cabSeen=true;enterCloseup("c4herb");
  say([[QH,"百子櫃，一百個抽屜。我爹說，抓錯藥的人，不配站在櫃後。"],[G,"你站。沒錯過。"],[QH,"那是因為你每次都替我覆秤。別以為我不知道。"],[QH,"硯秋兩歲，藥量減半。退熱的先抓，手穩一點。"],[G,"穩。"]]);
}
function herbHtml4(f){
  var o=f.drawers||{},n=f.herbStep||0,h="";
  HERBS4.forEach(function(d,i){
    var p=picPos(24.2+(i%3)*25.8,22.6+Math.floor(i/3)*11.2),used=HERB_OK4.indexOf(d[0]);used=used>=0&&used<n;
    h+=target("d"+i,p.x,p.y,29,10.6,d[1]+"的抽屜"+(o[i]?"，藥性"+d[2]:""),
      '<span class="drawer4'+(o[i]?" open":"")+'"><b class="paper">'+d[1]+(o[i]?"<small>"+d[2]+"</small>":"")+"</b></span>");
    if(o[i]&&!used&&n<3)h+=piece(d[0],herbSvg(i),p.x,p.y+2.8,19,6,d[1]);
  });
  h+=bx('<div class="paper note4">大人一劑<br>三味<br>各二錢</div>',84,65,25,13);
  var g="";for(var k=0;k<n;k++)g+='<g transform="translate('+(52+k*44)+' 78) scale(.62)">'+herbSvg(HERBS4.findIndex(function(x){return x[0]===HERB_OK4[k]})).replace(/<\/?svg[^>]*>/g,"")+"</g>";
  h+=target("pan",35,65,56,14,"戥子的秤盤",'<svg viewBox="0 0 260 150"><path d="M20 20H246" stroke="#1a0d05" stroke-width="11"/><path d="M20 20H246" stroke="#a98a4c" stroke-width="6"/><path d="M40 22L30 104M40 22L226 104" stroke="#8a7448" stroke-width="2.5"/><path d="M16 104H240Q214 146 128 146T16 104Z" fill="#7b6033" stroke="#1a0d05" stroke-width="5"/>'+g+"</svg>");
  if(n>=3)[["w1","一錢",24],["w2","二錢",50],["w3","三錢",76]].forEach(function(w){h+=benchBtn(w[0],w[1],w[2],78)});
  return h;
}
function herbMount4(box,f){
  wirePieces(box,function(p,t){
    var n=f.herbStep||0;
    if(!p){if(t.charAt(0)==="d"){f.drawers=f.drawers||{};var i=+t.slice(1);if(!f.drawers[i]){f.drawers[i]=true;noiseBurst(.12,.2,900);renderHotspots()}}
      else say(q4(n>=3?"三味齊了。硯秋兩歲，秤砣要撥到多少？":"退熱先，鎮驚中，護心最後。記住。"));return}                       /* 前句 [增] */
    if(t!=="pan"||n>=3)return;
    if(HERB_BAD4[p]){failSnd();say([[QH,HERB_BAD4[p]],[G,"……重抓。"]]);return}
    if(p!==HERB_OK4[n]){f.herbStep=0;failSnd();renderHotspots();
      say([[N,"戥子上冒出一絲怪味，沈青蘅一把按住顧長生的手。"],[QH,"停。鎮驚的先下，退熱的就壓不住了。先退熱，後鎮驚，護心收尾。"],[QH,"扎紙人你講順序，抓藥也一樣。"]]);return}
    f.herbStep=n+1;paperSnd();renderHotspots();
    if(n===2)say(q4("三味齊了。方子上是大人的量。"));                                                      /* [增]：事前線索 */
  });
  ["w1","w2","w3"].forEach(function(w){onAct(box,w,function(){
    if(w!=="w1"){failSnd();say(q4(w==="w2"?"那是大人的量。他才兩歲，減半。":"太重了。這是要他的命。"));return}                 /* [增] */
    f.herbDone=true;S.busy=true;successSnd();noiseBurst(1.2,.08,2600);renderProgress();
    setTimeout(function(){S.busy=false;
      say([[N,"沈青蘅包成藥包，繩結打得極快。煎藥爐上水汽升起，藥香蓋過哭聲一瞬。"]],function(){
        goBack();takeIntoInventory("medicine",1,50,60,function(){
          say([[QH,"好了。硯秋這一份包好了，剩下的按名冊來。"],[G,"名冊？"],[QH,"全鎮病孩子，我都記下來了。誰先誰後，不能亂。"]]);        /* 首句改字：先送誰由題二決定 */
        });
      });
    },500);
  })});
}
/* 題二：墨由淡到深 */
var INK4={lu:.13,cheng:.3,taohua:.47,shitou:.64},INK_ORDER4=["lu","cheng","taohua","shitou"];
function roster4Open(){
  var f=S.flags;dropSel();
  if(f.rosterDone){say(q4("墨還在淡。送藥，快一點。"));return}
  if(!f.herbDone){say(q4("名冊等一下看。先把硯秋的藥配好。"));return}                                       /* [增] */
  if(f.rosterSeen){enterCloseup("c4roster");return}
  f.rosterSeen=true;enterCloseup("c4roster");
  say([[QH,"奇怪。我寫的時候，墨都是一樣的濃。"],[G,"現在不一樣。"],[N,"名冊上，幾個名字明顯比旁邊的淡。最淡的是最後一個：陸景行，嬰兒，墨跡只剩一層灰影。"],[QH,"……長生。名字淡的孩子，剛才他娘說，已經不哭了。"],[G,"不哭，是好是壞？"],[QH,"壞。哭是還有力氣。"],[QH,"先送墨最淡的。照著墨色，一個一個點給我。"]]);   /* 末句 [增]：操作 */
}
function namesHtml4(ink,mark){
  var h=bx('<div class="paper new4" style="width:100%;height:100%"></div>',50,38,92,40);
  ROSTER3.forEach(function(r,i){
    var m=mark?mark.indexOf(r[0]):-1;
    h+=target(r[0],89-i*11.1,36,10.8,28,"名冊上的名字："+r[1],'<span class="roster-name" style="color:rgba(24,14,6,'+(ink[r[0]]||.95)+')">'+r[1]+"</span>"+(m>=0?'<i class="seq4">'+"一二三四"[m]+"</i>":""));
  });
  return h;
}
function rosterMount4(box,f){
  wirePieces(box,function(p,t){
    var n=f.inkStep||0;if(INK_ORDER4.indexOf(t)>=0&&INK_ORDER4.indexOf(t)<n)return;
    if(t!==INK_ORDER4[n]){
      failSnd();var e=box.querySelector('[data-target="'+t+'"] .roster-name');if(e){e.classList.remove("dip4");void e.offsetWidth;e.classList.add("dip4")}
      say(f.inkErr?q4("快。別讓它淡完。"):q4("不對。先送墨最淡的。墨淡一分，人就遠一分。","快。別讓它淡完。"));f.inkErr=true;return}
    f.inkStep=n+1;paperSnd();renderHotspots();
    if(n<3)return;
    f.rosterDone=true;successSnd();renderProgress();
    say([[N,"送藥順序定下。沈青蘅把名冊合上，手在抖，又很快穩住。"],[QH,"先去陸家。那孩子才幾天大，娘抱著他，已經跪在藥鋪門口了。"],[G,"藥不夠分。"],[QH,"我知道。先救最淡的。剩下的……我再想辦法。"],[G,"辦法，我想。"]],function(){   /* 「才幾個月」改「才幾天大」 */
      goBack();var p=picPos(35,59);takeIntoInventory("roster4",1,p.x,p.y,function(){});
    });
  });
}

/* ================= 後宅工作間 ================= */
var BONE4={
  hoop:["圓竹圈",'<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="36" fill="none" stroke="#54401d" stroke-width="13"/><circle cx="50" cy="50" r="36" fill="none" stroke="#c2a25c" stroke-width="7"/></svg>'],
  cross:["十字竹架",'<svg viewBox="0 0 100 100"><path d="M50 6V94M8 30H92" stroke="#54401d" stroke-width="13"/><path d="M50 6V94M8 30H92" stroke="#c2a25c" stroke-width="7"/><path d="M40 20L60 40M60 20L40 40" stroke="#7d5a2a" stroke-width="5"/></svg>'],
  legs:["兩根長篾",'<svg viewBox="0 0 100 100"><path d="M36 6L30 94M64 6L70 94" stroke="#54401d" stroke-width="13"/><path d="M36 6L30 94M64 6L70 94" stroke="#c2a25c" stroke-width="7"/></svg>'],
  paper:["一疊白紙",'<svg viewBox="0 0 100 100"><path d="M12 40L70 22L92 66L34 86Z" fill="#b9ab86" stroke="#4d4027" stroke-width="4"/><path d="M10 32L68 14L90 58L32 78Z" fill="#e6dcc0" stroke="#4d4027" stroke-width="4"/></svg>'],
  rouge:["腮紅",'<svg viewBox="0 0 100 100"><ellipse cx="50" cy="60" rx="42" ry="25" fill="#3a2412" stroke="#160b04" stroke-width="4"/><ellipse cx="50" cy="54" rx="32" ry="16" fill="#c9637a"/></svg>'],
  cinnabar:["硃砂筆",'<svg viewBox="0 0 100 100"><path d="M88 8L94 14L42 66L34 58Z" fill="#8a6a36" stroke="#33210c" stroke-width="3"/><path d="M34 58L42 66Q32 82 10 90Q16 70 34 58Z" fill="#b3241c" stroke="#2a0c0a" stroke-width="2"/></svg>']
};
function workbench4(){
  var f=S.flags;dropSel();
  if(f.kidDone){say(has("paperKid")?q4("快送去。硯秋等不了。"):g4("紙用完了。竹篾也是。"));return}               /* [增] */
  if(f.benchSeen){enterCloseup("c4kid");return}
  f.benchSeen=true;enterCloseup("c4kid");
  say([[G,"藥不夠。紙人替病，老法子。"],[QH,"替病？紙人能替人燒？"],[G,"能替一夜。一夜，夠藥煎好。"],[G,"骨架先。糊紙後。腮紅最後。"]]);   /* 末句由錯誤回饋移前：事前線索 */
}
function kidHtml4(f){
  var b=f.bones||{},s=f.kidStage||0,h="",all=b.hoop&&b.cross&&b.legs;
  /* 紙人圖 420×952，高度占畫面 48%；臉頰與眼睛的位置跟著圖走 */
  var iw=$("phone").clientHeight*48*420/952/$("phone").clientWidth,kx=function(u){return 50+(u-.5)*iw};
  var parts=[["hoop",'<circle cx="384" cy="205" r="140"/>'],["cross",'<path d="M384 350V670M250 400H518"/>'],["legs",'<path d="M330 670L316 960M430 670L442 970"/>']];
  if(!all)h+=bx('<svg viewBox="174 40 420 952" fill="none">'+parts.map(function(p){return b[p[0]]?'<g stroke="#5c4218" stroke-width="30">'+p[1]+'</g><g stroke="#c2954a" stroke-width="20">'+p[1]+"</g>":'<g stroke="#f0e0b4" stroke-width="8" stroke-dasharray="18 16" opacity=".6">'+p[1]+"</g>"}).join("")+"</svg>",50,36,64,48);
  else h+=bx('<div id="kid4" class="kid4">'+artImg(s>=2?"scene_kid":s===1?"scene_kid_paper":"scene_kid_frame")+"</div>",50,36,64,48);
  h+=target("head",50,20,34,15,"紙人的頭")+target("body",50,36,46,16,"紙人的身體")+target("legs",50,52,38,15,"紙人的腿");
  if(s===1){
    var c=f.cheeks||{},blush='<i class="blush4"></i>';
    h+=target("eyes",50,20.8,30,4,"眼睛的位置")+target("cl",kx(.308),25.2,12,5.8,"左邊的臉頰",c.cl?blush:"")+target("cr",kx(.63),25.2,12,5.8,"右邊的臉頰",c.cr?blush:"");
  }
  [["paper",20,69],["hoop",50,69],["cinnabar",80,69],["legs",20,80],["rouge",50,80],["cross",80,80]].forEach(function(m){
    if(b[m[0]]||(m[0]==="paper"&&s>0))return;
    h+=piece(m[0],BONE4[m[0]][1],m[1],m[2],18,9.5,BONE4[m[0]][0]);
  });
  return h;
}
function kidUse4(p,t){
  var f=S.flags,b=f.bones=f.bones||{},s=f.kidStage||0,all=b.hoop&&b.cross&&b.legs;if(!p||s>=2)return;
  if(p==="cinnabar"){
    var k=$("kid4");if(k){k.classList.remove("tilt4");void k.offsetWidth;k.classList.add("tilt4")}failSnd();
    say([[N,all?"硃砂筆剛抬起，紙人的頭極慢地偏向顧長生。沈青蘅一把攥住他的手腕。":"硃砂筆剛抬起，沈青蘅一把攥住他的手腕。"],[QH,"眼睛不能點！你教我的，點了眼，它就認主了。"],[G,"……對。不能點。"],[QH,"你手在抖。顧長生，你也會怕。"]]);return}
  if(BONE4[p]&&(p==="hoop"||p==="cross"||p==="legs")){
    var want={hoop:"head",cross:"body",legs:"legs"}[p];
    if(t!==want){failSnd();say(g4("接不上。看地方。"));return}                                               /* [增] */
    b[p]=true;crackSnd();renderHotspots();if(b.hoop&&b.cross&&b.legs)say(q4("這麼小。跟硯秋一樣高。"));return;    /* [增] */
  }
  if(!all||(p==="rouge"&&s<1)){failSnd();say([[G,"骨架先。糊紙後。腮紅最後。"],[QH,"先鬆左，後放右，領口最後——扎紙和穿衣一個道理，我記著呢。"]]);return}
  if(p==="paper"){f.kidStage=1;paperSnd();renderHotspots();return}
  if(t!=="cl"&&t!=="cr"){say(g4("腮紅點臉頰。左右各一。"));return}                                           /* [增] */
  var c=f.cheeks=f.cheeks||{};c[t]=true;tone(420,.2,"sine",.05);
  if(!(c.cl&&c.cr)){renderHotspots();return}
  f.kidStage=2;f.kidDone=true;successSnd();renderProgress();renderHotspots();
  say([[N,"小紙人立在工作檯上，腮紅兩團，沒有眼睛。顧長生把它抱起來，動作像抱孩子。"],[QH,"它看著……像硯秋。"],[G,"替他一夜。天亮，燒它。"]],function(){
    goBack();takeIntoInventory("paperKid",1,50,60,function(){});
  });
}
function workDoor4(){
  var f=S.flags;dropSel();
  if(!f.kidDone){say(q4("下一份藥還在爐上煎，空手去也沒用。先扎紙人。"));return}                                         /* [增] */
  if(!f.kidSent){
    take("paperKid");
    blackSay([[N,"夜。程家床邊，紙人坐在小凳上。程硯秋的燒退了，睡得很沉。","bedside"],[N,"沈青蘅靠在門邊，剛鬆一口氣——","bedside"],[N,"紙人的肩膀輕輕聳動，發出細細的咳嗽聲。一聲，兩聲。和孩子白天的咳法，一模一樣。","bedside",{snd:coughSnd,lock:1500}],
      [QH,"長生。它在學硯秋咳嗽。","bedside"],[G,"替病。就是這樣。","bedside"],[QH,"那天亮燒它，它會不會……哭？","bedside"],[N,"顧長生沒有回答。紙人的咳嗽聲停了，頭慢慢轉向兩人。沒有眼睛，卻像在看。","bedside",{lock:900}]],function(){
      f.kidSent=true;renderHotspots();
      say([[QH,"硯秋穩住了。可是紙人只能替一個，只能替一夜。"],[G,"爐上最後三份，煎好了。"],[QH,"現在就送。提燈掛在門邊。"]]);return;                      /* [增]：接操作 */
    });return;
  }
  if(!has("lantern")){say(q4("提燈。沒有燈，那條巷子不能走。"));return}                                       /* [增] */
  doorOpenSnd();S.history=[];goScene("alley");
  say([[QH,"夜裡送藥，聽哭聲分先後。哭得響的，還能等。"],[G,"哭得細的，先送。"],[QH,"對。斷斷續續的，排第二。沒聲的……"],[G,"巷底那家。放最後。"],[QH,"為什麼？"],[G,"沒聲的門，裡面不一定是人。"]],function(){          /* 後半 [增]：統一次序、事前線索 */
    give("medicine",3);openItemDetail("medicine",{pickup:true,count:3,onClose:function(){}});
  });
}

/* ================= 夜巷 ================= */
/* 題四 */
var DOORS4=[
  {k:"loud",label:"左邊近的那戶",x:16,y:49,w:20,h:34,txt:"哭得很響，一聲接一聲。"},
  {k:"thin",label:"右邊近的那戶",x:86,y:49,w:20,h:34,txt:"聲音細細的，像一根線，隨時會斷。"},
  {k:"broken",label:"左邊遠的那戶",x:35,y:47,w:14,h:19,txt:"哭一下，停很久，又哭一下。"},
  {k:"silent",label:"巷子盡頭那戶",x:63,y:46,w:18,h:17,txt:"沒有光，也沒有聲音。提燈的火苗，朝那扇門偏過去。"}];
function cry4(k){
  var a=k==="loud"?[[0,.1],[420,.1],[840,.11],[1260,.1]]:k==="thin"?[[0,.03],[520,.025],[1040,.022]]:k==="broken"?[[0,.05],[1500,.035]]:[];
  a.forEach(function(x){setTimeout(function(){tone(k==="loud"?520:620,.36,"triangle",x[1],k==="loud"?380:540)},x[0])});
}
function wave4(k){
  if(k==="silent")return "";
  var d=k==="loud"?"M4 40Q14 0 24 40T44 40T64 40T84 40T104 40T124 40T144 40":k==="thin"?"M4 40Q9 32 14 40T24 40T34 40T44 40T54 40T64 40T74 40T84 40T94 40T104 40T114 40T124 40T134 40T144 40":"M4 40Q12 16 20 40T36 40M96 40Q104 20 112 40T128 40";
  return '<svg class="wave4" viewBox="0 0 148 80"><path d="'+d+'"/></svg>';
}
function alleyDoor4(d){
  var f=S.flags,n=f.packs||0,order=["thin","broken","silent"];
  if(S.selected&&S.selected!=="medicine"){dropSel();say(g4("送藥。別的收著。"));return}                          /* [增] */
  if(d.k==="silent"&&f.packPlaced){enterCloseup("c4silent");return}
  if(S.selected!=="medicine"){
    if(order.indexOf(d.k)>=0&&order.indexOf(d.k)<n){say([[N,"藥收了。門裡安穩下來。"]]);return}                  /* [增] */
    var p=picPos(d.x,d.y);$("useAnim").innerHTML='<div class="cry4" style="left:'+p.x+"%;top:"+(p.y-d.h/2-3)+'%">'+wave4(d.k)+"</div>";
    cry4(d.k);if(d.k==="silent")windGust(1.4);
    say([[N,d.txt]],function(){$("useAnim").innerHTML=""});return;                                            /* 聲音描述 [增]：關聲音也能玩 */
  }
  if(d.k==="loud"){dropSel();failSnd();cry4("loud");say(q4("那家哭得響，還有力氣。先去細哭的那家，快。"));return}
  if(order.indexOf(d.k)<n){dropSel();say(q4("這家送過了。"));return}                                           /* [增] */
  if(d.k!==order[n]){dropSel();failSnd();say(d.k==="silent"?g4("還不到這家。先送聽得見的。"):q4("這家還能換氣。聲音最細的那家先，快。"));return}   /* [增] */
  if(d.k==="silent"){
    dropSel();enterCloseup("c4silent");
    if(!f.silentSeen){f.silentSeen=true;say([[N,"巷子最深處一戶，門縫沒有光，裡面一點聲音都沒有。名冊上這家的名字，墨淡得只剩筆畫的影子。"],[QH,"阿桃家。白天她娘還來排隊。"]])}
    return;
  }
  take("medicine");f.packs=n+1;softKnock();successSnd();
  say([[N,d.k==="thin"?"門開了一條縫，一雙手把藥接了進去。細細的哭聲，停了一下，又接上。":"一個老人接過藥，沒有說話，深深彎下腰。"],[QH,d.k==="thin"?"還有兩家。":"剩最後一份。……巷底那家。"]]);                         /* [增] */
}
function silentHtml4(f){
  var h="",b=f.backSteps||0;
  h+=bx('<div class="lampglow4'+(f.knocked4?" lean":"")+'">'+artImg("item_lantern")+"</div>",17,64,24,19);
  h+=target("panel",50,38,58,40,"緊閉的門板");
  h+=target("sill",56,70,46,11,"門檻",f.packPlaced?'<div class="pack4">'+artImg("item_medicine")+"</div>":"");
  if(!f.knocked4)h+=benchBtn("knock","敲門三下",50,82);
  else if(!f.packPlaced)h+=benchBtn("answer","應一聲",24,82)+piece("pack",artImg("item_medicine"),72,81,20,10,"退熱藥包");
  else h+=benchBtn("step","退後一步（"+["一","二","三"][b]+"）",50,82);
  return h;
}
function silentMount4(box,f){
  function bad(){
    failSnd();windGust(2.2);$("closeupBg").classList.add("shake");setTimeout(function(){$("closeupBg").classList.remove("shake")},500);
    say([[N,"風聲驟起，燈火幾乎熄滅。門縫裡伸出一截濕冷的紙邊。"],[G,"別應。別推。"],[QH,"那是我的聲音……它學我的聲音。"],[G,"學人說話的，不是人。藥放下，走。"]]);
  }
  wirePieces(box,function(p,t){
    if(f.packPlaced){if(t==="panel")bad();return}
    if(p==="pack"){
      if(t!=="sill"){bad();return}
      f.packPlaced=true;take("medicine");paperSnd();renderHotspots();say(g4("放好了。退三步。別轉頭。"));return;                 /* [增]：操作 */
    }
    if(t==="panel"){if(f.knocked4)bad();else say(g4("先敲門。三下。"));return}                                     /* [增] */
    say(q4(f.knocked4?"藥放在門檻上。快。":"門檻是濕的。"));                                                     /* [增] */
  });
  onAct(box,"knock",function(){
    S.busy=true;knock(3);setTimeout(function(){S.busy=false;f.knocked4=true;renderHotspots();
      say([[N,"門內寂靜。然後，門後傳來一個聲音。"],["門後的聲音","藥放門口就好。進來坐坐。"],[N,"是沈青蘅自己的聲音。提燈的火苗猛地偏向門縫。沈青蘅攥住顧長生的袖子。"]])},2600);
  });
  onAct(box,"answer",bad);
  onAct(box,"step",function(){
    f.backSteps=(f.backSteps||0)+1;noiseBurst(.1,.2,500);$("closeupBg").style.transform="scale("+(1-f.backSteps*.03)+")";
    if(f.backSteps<3){renderHotspots();if(f.backSteps===2)say([["門後的聲音","藥放門口就好。"],[N,"那個聲音又說了一遍。這次，學的是顧長生。"]]);return}
    f.backSteps=2;                                                                                       /* 過場中斷時可以重來 */
    say([[N,"兩人轉身走出巷子，誰都沒回頭。名冊上阿桃的名字，墨色停住了，沒有再淡。"],[QH,"名字沒再淡。藥，它收了。"],[G,"收了藥，就得放人。規矩。"],[QH,"長生，這鎮上的規矩，你到底懂多少？"],[G,"懂一點。夠用。"]],function(){
      f.alleyDone=true;successSnd();renderProgress();$("closeupBg").style.transform="";take("lantern");S.history=[];goScene("courtyard");
      say([[N,"深夜。兩人從後門回到天井。"],[QH,"藥沒了。紙人替病，只能替一個，一夜。"],[QH,"藥只壓得住一時。名冊上，八個名字又在淡了。"],[QH,"長生，普通辦法，用完了。"],[G,"還有一個辦法。"],[QH,"什麼辦法？"],[G,"帳本裡。神龕下。"]]);    /* 首句 [增]；「十幾個」改「八個」 */
    });
  });
}

/* ================= 天井取帳本 → 前鋪・深夜 ================= */
function ledgerTake4(){
  var f=S.flags;dropSel();S.busy=true;shrineOpenSnd();
  setTimeout(function(){S.busy=false;
    say([[N,"神龕下，帳本躺在暗格裡，封皮寫著「生記」二字。"],[N,"顧長生把它捧到前鋪的櫃檯上。帳本自己翻開，頁頁掠過，停在一節，標題兩個字：借壽。",paperSnd],[N,"替病紙人已經坐在櫃檯邊。沒有人抱它回來。"],[QH,"它自己翻的。長生，它知道我們要找什麼。"],[G,"它等很久了。"]],function(){
      f.ledgerOut=true;S.history=[];goScene("shop")});
  },700);
}
function ledger4(){
  var f=S.flags,k=S.selected;
  if(f.guOut){dropSel();enterCloseup("c4names");return}
  if(!f.tornDone){dropSel();
    if(!f.tornSeen){f.tornSeen=true;enterCloseup("c4torn");
      say([[QH,"借壽這一節，少了一頁。撕口還新……不對，撕口是舊的。"],[G,"我爹撕的。他不想我看。"],[QH,"難怪。他病倒那天，連扳指都摘下來收進盒子了。"],[QH,"頁邊有字。『缺頁在……』後面沒了。"],[QH,"夾縫裡還有碎紙。撕掉的半邊，說不定在裡面。"]]);return}            /* 末句 [增]：事前線索 */
    enterCloseup("c4torn");return}
  if(!f.pageDone){dropSel();say(q4("扳指盒中。……你爹的扳指，收在哪裡？"));return}                                  /* [增] */
  if(!f.readDone){
    if(f.readSeen||useSel("tornPage")){dropSel();enterCloseup("c4read");if(!f.readSeen){f.readSeen=true;say([[QH,"我念。你聽。"],[QH,"三條，次序是亂的。誰借、誰證、怎麼還，先理清楚。"]])}return}   /* 後句 [增]：事前線索 */
    dropSel();say(q4("把缺頁放回來。它要在帳本上才讀得全。"));return}                                           /* [增] */
  dropSel();say(k==="coupleCard"?g4("不寫在這裡。硃砂在顏料桌上。"):q4("最後一格還空著。它在等字。"));                  /* [增] */
}
/* 題五：字的左半留在撕口，右半在碎紙上 */
var TORN4=["扳","指","盒","中"],SCRAP4=[["s0","燭"],["s1","中"],["s2","扳"],["s3","燈"],["s4","帳"],["s5","指"],["s6","鏡"],["s7","盒"]];
function half4(ch,side){return '<span class="half4 '+side+'"><b>'+ch+"</b></span>"}
function tornHtml4(f){
  var d=f.torn||{},h=bx('<div class="vtext" style="font-size:25px;font-weight:900;color:#3a1c10">借壽</div>',15,31,12,12)+bx('<div class="vtext" style="font-size:20px;color:#2f2010">缺頁在</div>',31,35,10,14);
  h+=bx('<svg viewBox="0 0 100 300" preserveAspectRatio="none"><path d="M0 0H52L44 22L56 40L46 66L54 92L43 118L56 146L45 170L55 198L44 226L56 252L47 280L52 300H0Z" fill="#a98f5e" opacity=".55"/></svg>',47,49,22,46);
  TORN4.forEach(function(c,i){h+=target("t"+i,49,32+i*11,19,10.5,"撕口上的半個字",'<span class="join4">'+half4(c,"L")+(d[i]?half4(c,"R"):'<span class="half4 R gap"></span>')+"</span>")});
  SCRAP4.forEach(function(s,i){if(TORN4.some(function(c,j){return d[j]&&c===s[1]}))return;
    h+=piece(s[0],'<span class="scrap4">'+half4(s[1],"R")+"</span>",72+(i%2)*18,32+Math.floor(i/2)*11,15,9.5,"碎紙，某個字的右半邊")});
  return h;
}
function tornUse4(p,t){
  var f=S.flags,d=f.torn=f.torn||{};if(!p)return;
  var ch=SCRAP4[+p.slice(1)][1],i=+t.slice(1);if(d[i])return;
  if((ch==="扳"&&i===1)||(ch==="指"&&i===0)){failSnd();say(q4("兩個都是提手旁。留下來的那一點筆畫，和它接不上，上下換一換。"));return}   /* [增] */
  if(ch!==TORN4[i]){failSnd();say(q4("殘字對不上。看筆畫，別看意思——和名冊上淡掉的字一個道理。"));return}
  d[i]=true;paperSnd();renderHotspots();
  if(!(d[0]&&d[1]&&d[2]&&d[3]))return;
  f.tornDone=true;successSnd();
  say([[N,"殘字拼出四個字：扳指盒中。"],[G,"扳指盒。在櫃檯抽屜裡。"]],function(){goBack()});                             /* 後句 [增]：操作 */
}
function drawer4(){
  var f=S.flags;dropSel();
  if(f.guOut){say(q4("喜帖已經不在裡面了。"));return}                                                        /* [增] */
  if(f.tornDone&&!f.pageDone){enterCloseup("c4ring");return}
  if(f.readDone&&!f.cardTaken){
    say([[G,"契，要寫在寫過名字的紙上。"],[QH,"店裡寫過名字的紙……只有我們的喜帖。"],[N,"沈青蘅拉開抽屜，取出喜帖，看著正面自己的名字，笑了一下，笑得很輕。"],[QH,"寫背面。正面，是我們成親用的。背面借給帳本用一下。"],[G,"青蘅。"],[QH,"寫。孩子等不了。"]],function(){
      f.cardTaken=true;takeIntoInventory("coupleCard",1,16,60,function(){})});return}
  if(f.cardTaken){say(g4("空了。"));return}                                                                /* [增] */
  say(once4("drawerSeen",[[QH,"喜帖還在抽屜裡。下月初六，還有二十天。"],[G,"嗯。"],[QH,"你『嗯』什麼？日子不改，對不對？"],[G,"日子，不改。"]],[[QH,"喜帖寫好了。字還是歪的，新娘的名字比新郎大。"]])());
}
function ringHtml4(f){
  var h="",p=picPos(38,26.5);
  if(!has("tornPage"))h+=target("page",p.x,p.y+1,30,14,"盒底折著的紙",artImg("item_torn_page"));
  if(!has("ring4"))h+=target("ring",p.x+1,p.y-.5,19,9,"銅扳指",artImg("item_ring"));
  return h;
}
function ringUse4(p,t){
  var f=S.flags,c=picPos(38,26.5);
  function done(){
    if(!has("ring4")||!has("tornPage"))return;
    f.pageDone=true;successSnd();renderProgress();goBack();
    say([[N,"缺頁展開，帳本同時翻到第一頁。歷代見證人的名字一列排開，墨色深淺不一。最後一個位置空著，紙面微微發亮，像在等字。",paperSnd],[QH,"見證人……這麼多。最後一個，空著。"],[G,"等下一個。"]]);
  }
  if(t==="page"&&!has("ring4")){say(g4("先拿扳指。壓在上面。"));return}                                         /* [增] */
  if(t==="ring")takeIntoInventory("ring4",1,c.x,c.y,function(){renderHotspots();say([[N,"扳指內側，刻著小小的「生」字。"],[QH,"銅扳指。你爹的。"],[G,"掌櫃的印。壓契用的。"],[QH,"底下還有一張紙。"]])});   /* 末句 [增] */
  else takeIntoInventory("tornPage",1,c.x,c.y,function(){renderHotspots();done()});
}
/* 題六 */
var TERM4={debt:"借壽者，以己之壽，抵他人之命。借壽二十年，滿期還命。",wit:"見證者，簽名作保。死後魂留帳中，不得輪迴，直至下一任掌櫃接帳。",back:"還命法：借壽人死後，由其徒弟拜堂還命。契成，不悔。"},TERM_ORDER4=["debt","wit","back"];
function readHtml4(f){
  var sl=f.slots||[null,null,null],h=bx('<div class="paper" style="width:100%;height:100%;opacity:.85"></div>',50,33,94,42);
  [0,1,2].forEach(function(i){
    var k=sl[i],y=20+i*13;
    h+=target("r"+i,50,y,86,11.5,k?"契文："+TERM4[k]:"第"+"一二三"[i]+"格",'<span class="slot4'+(k?" full":"")+(f.readOk&&f.readT&&f.readT[k]?" read":"")+'">'+(k?TERM4[k]:"")+"</span>");
  });
  ["back","wit","debt"].forEach(function(k,i){if(sl.indexOf(k)<0)h+=piece(k,'<span class="slot4 full strip">'+TERM4[k]+"</span>",50,61+i*10.5,84,9.5,"契文："+TERM4[k])});
  return h;
}
function readUse4(p,t){
  var f=S.flags,i=+t.slice(1),sl=f.slots=f.slots||[null,null,null];
  if(f.readOk){
    if(p)return;
    var k=sl[i],R=f.readT=f.readT||{},first=!R[k];R[k]=true;renderHotspots();
    var L={debt:[[QH,"『借壽者，以己之壽，抵他人之命。借壽二十年，滿期還命。』"],[G,"八個孩子。我的壽，夠。"],[QH,"你閉嘴。接著念。"]],                       /* 「一年壽換一命」「十幾個」改為與第二章還命契一致 */
      wit:[[QH,"『見證者，簽名作保。死後魂留帳中，不得輪迴，直至下一任掌櫃接帳。』"],[N,"沈青蘅的聲音停了一瞬，又繼續，穩得很。"]],
      back:[[QH,"『還命法：借壽人死後，由其徒弟拜堂還命。契成，不悔。』"]]}[k];
    say(L,function(){
      if(!(first&&R.debt&&R.wit&&R.back))return;
      say([[QH,"讀懂了。借壽的人拿命換命，見證的人拿死後的魂作保。"],[QH,"還命，要等你的徒弟拜堂。你連徒弟都沒有。"],[G,"以後會有。"],[QH,"見證人，你打算找誰？"],[G,"鎮上老人。李伯。他……"],[QH,"李伯七十了，魂留帳本，你忍心？"],[G,"不忍心。也沒別人。"],
        [N,"沈青蘅看著帳本第一頁那個空位，看了很久。替病紙人的頭，慢慢轉向她。"],[QH,"有別人。先寫契。寫在哪？"],[G,"寫過名字的紙。"]],function(){                                        /* 末句 [增]：操作 */
        f.readDone=true;take("tornPage");successSnd();renderProgress();goBack();give("terms",1);openItemDetail("terms",{pickup:true,onClose:function(){}});
      });
    });return;
  }
  if(!p){if(sl[i]){sl[i]=null;paperSnd();renderHotspots()}return}
  if(sl[i])return;
  sl[i]=p;paperSnd();renderHotspots();
  if(sl.indexOf(null)>=0)return;
  if(sl.join()!==TERM_ORDER4.join()){
    failSnd();f.slots=null;$("closeupBg").classList.add("hot4");setTimeout(function(){$("closeupBg").classList.remove("hot4");if(S&&S.view==="c4read")renderHotspots()},700);
    say([[N,"帳本頁面微微發燙，字跡浮起。"],[QH,"順序不對。先有借壽人，才有見證人，最後才是還命。帳本認順序。"]]);return}
  f.readOk=true;successSnd();renderHotspots();say(q4("次序對了。一條一條，看清楚代價。"));                               /* [增]：操作 */
}
/* 題七 */
function table4(){
  var f=S.flags;
  if(f.guOut){dropSel();
    if(!f.namesRead||!f.babySeen){say(q4(f.namesRead?"名冊最後那個名字，我得再看一眼。":"簽之前，先看看前面的人。帳本第一頁。"));return}   /* [增]：操作 */
    if(!f.signN&&!f.signP)markPoint("簽下見證之前");enterCloseup("c4sign");return}
  if(!f.cardTaken){dropSel();say(g4(f.readDone?"硃砂有。還缺紙。喜帖在抽屜裡。":"硃砂，竹篾，剪刀。都在。"));return}        /* [增] */
  if(!f.writeSeen&&!useSel("coupleCard")){dropSel();say(g4("喜帖放上來。"));return}                                /* [增] */
  dropSel();f.writeSeen=true;enterCloseup("c4write");
}
function cardFront4(cls){return '<div class="red-card new4card"><div class="vtext" style="line-height:1.9;text-align:center"><span style="font-size:17px">新郎　顧長生</span><br><span style="font-size:25px" class="'+(cls||"")+'">新娘　沈青蘅</span><br><span style="font-size:14px">吉時　下月初六</span></div></div>'}
var INKSTONE4='<svg viewBox="0 0 100 80"><path d="M8 20H92V68H8Z" fill="#241f1c" stroke="#0b0807" stroke-width="5"/><ellipse cx="50" cy="44" rx="34" ry="17" fill="INK"/></svg>';
function writeHtml4(f){
  var s=f.wStep||0,h="";
  if(!f.wFlip)return bx(cardFront4(),50,36,58,42)+benchBtn("flip","翻到背面",50,70);
  h+=bx('<div class="red-card new4card"></div>',50,33,76,44);
  h+=target("c0",74,33,20,38,"借壽人那一欄",'<span class="col4'+(f.wBlack?" black":"")+'"><small>借壽人</small>'+(s>=3?"<b>顧長生</b>":"")+"</span>")+
     target("c1",50,33,20,38,"見證人那一欄",'<span class="col4"><small>見證人</small>'+(s>=4?'<b class="ghost4">沈青蘅</b>':"")+"</span>")+
     target("c2",26,33,20,38,"還命法那一欄",'<span class="col4"><small>還命法</small>'+(s>=4?"<b>徒弟拜堂</b>":"")+"</span>");
  if(s>=2)h+=bx('<div class="weight4"></div>',50,53.5,60,3.4);
  h+=target("stone",24,66,28,12,"硯台",INKSTONE4.replace("INK",f.wBlack?"#0c0807":s>=1?"#a3221f":"#3a322d"));
  if(s<4){
    if(s<1||f.wBlack)h+=piece("cin",'<svg viewBox="0 0 100 80"><path d="M20 22L70 10L84 48L34 62Z" fill="#a3221f" stroke="#360a09" stroke-width="5"/><path d="M30 28L66 20" stroke="#e08a78" stroke-width="4"/></svg>',22,80,18,8.5,"硃砂");
    if(s<2)h+=piece("weight",'<div class="weight4" style="height:46%;margin-top:14%"></div>',52,80,30,7,"鎮紙");
    h+=piece("brush",'<svg viewBox="0 0 100 100"><path d="M88 6L95 13L40 68L32 60Z" fill="#8a6a36" stroke="#33210c" stroke-width="3"/><path d="M32 60L40 68Q30 84 8 92Q14 72 32 60Z" fill="'+(s>=1&&!f.wBlack?"#a3221f":"#2a211a")+'"/></svg>',80,72,22,14,"毛筆");
  }
  return h;
}
function writeUse4(p,t){
  var f=S.flags,s=f.wStep||0;if(!p||s>=4)return;
  function bad(){f.wBlack=true;f.wStep=Math.max(0,s-1);failSnd();renderHotspots();say([[N,"硃砂在硯裡泛黑，筆尖發澀。"],[QH,"順序錯了。研硃砂，鎮紙，再落筆。扎紙人講順序，寫契也一樣。"]])}
  if(p==="cin"){
    if(t!=="stone"){say(q4("硃砂在硯台裡研。"));return}                                                       /* [增] */
    f.wBlack=false;if(s<1)f.wStep=1;noiseBurst(.7,.1,1500);renderHotspots();return}
  if(f.wBlack){failSnd();say(q4("墨是黑的。硃砂重新研過。"));return}                                             /* [增] */
  if(p==="brush"&&t==="stone"){say(s<1?q4("硯裡還沒有硃砂。先研。"):q4("筆蘸好了。落在紙上。"));return}                       /* [增] */
  if(p==="weight"&&t==="stone"){say(q4("鎮紙壓在紙上。"));return}                                            /* [增] */
  if(p==="weight"){if(t.charAt(0)!=="c")return;if(s!==1){bad();return}f.wStep=2;crackSnd();renderHotspots();return}
  if(p!=="brush"||t.charAt(0)!=="c")return;
  if(s<2){bad();return}
  if(t==="c1"){say([[G,"見證人。"],[QH,"還沒有。先空著。"]]);return}                                               /* [增] */
  if(t==="c0"&&s===2){f.wStep=3;paperSnd();renderHotspots();return}
  if(t==="c0")return;
  if(s===2){f.wBlack=true;failSnd();renderHotspots();say([[N,"硃砂在硯裡泛黑，筆尖發澀。"],[QH,"先寫誰借。還沒借，拿什麼還？"]]);return}      /* 後句 [增] */
  f.wStep=4;paperSnd();renderHotspots();
  say([[N,"硃砂字跡透過紙背，正面「沈青蘅」三字的影子，恰好壓在見證人的空位上。"],[QH,"你看。我的名字，透到背面來了。"],[G,"紙薄。"],[QH,"紙薄，還是帳本挑的？"],[N,"古鐘敲了一下。紙人架上所有紙人，同時轉向櫃檯。替病紙人的頭偏向沈青蘅，一動不動。",gong]],function(){
    f.writeDone=true;take("coupleCard");successSnd();renderProgress();goBack();give("cardDraft",1);
    openItemDetail("cardDraft",{pickup:true,onClose:function(){
      say([[G,"我去請李伯。你守店。"],[QH,"去吧。路上小心，燈帶著。"],[N,"門關上。沈青蘅站著沒動，聽腳步聲遠去。",doorOpenSnd]],function(){
        f.guOut=true;take("cardDraft");take("roster4");setPov("qing");renderHotspots();
        say([[N,"然後她走到櫃檯後，把帳本翻到第一頁。喜帖攤在桌上，見證人一欄，還空著。"]]);                               /* 後句 [增]：操作 */
      });
    }});
  });
}

/* ================= 題八：沈青蘅 ================= */
var WITNESS4=[["周守義",.86],["何阿水",.74],["林王氏",.66],["顧承業",.52],["杜小滿",.4]];
function namesView4(f){
  var h=bx('<div class="vtext" style="font-size:19px;font-weight:900;color:#5a1c12">歷代見證人</div>',90,40,10,24);
  WITNESS4.forEach(function(w,i){h+=bx('<div class="vtext" style="font-size:21px;font-weight:900;color:rgba(24,14,6,'+w[1]+')">'+w[0]+"</div>",76-i*13,42,10,22)});
  return h+target("list",50,42,66,34,"歷代見證人的名字")+target("blank",10,42,14,28,"最後一個空位",'<span class="glow4"></span>');
}
function namesUse4(p,t){
  var f=S.flags;
  if(t==="blank"){say([[N,"空位微微發亮，摸起來是暖的。"]]);return}                                             /* [增] */
  f.namesRead=true;say([[QH,"歷代見證人……你們簽的時候，怕不怕？"],[N,"帳本沒有回答。"]]);
}
function babyName4(){dropSel();enterCloseup("c4baby")}
function babyUse4(p,t){
  var f=S.flags;
  if(t!=="lu"){say(q4({cheng:"硯秋。燒又起來了。",taohua:"阿桃。撐住。",shitou:"石頭。嗓子都哭啞了。"}[t]||"也開始淡了。"));return}         /* [增] */
  f.babySeen=true;say([[N,"嬰兒陸景行的名字，淡得只剩一層灰。"],[QH,"小傢伙，你還沒滿月。你的命，我保了。"]]);
}
var SIGN4=["沈","青","蘅"];
function signHtml4(f){
  var n=f.signN||0,h=bx('<div class="red-card new4card"></div>',50,44,84,59);
  h+=bx('<span class="col4 big"><small>借壽人</small><b>顧長生</b></span>',80,44,20,53)+bx('<span class="col4 big"><small>還命法</small><b>徒弟拜堂</b></span>',20,44,20,53)+bx('<span class="col4 big"><small>見證人</small></span>',50,44,20,53);
  SIGN4.forEach(function(c,i){
    h+=target("n"+i,50,33+i*13.5,30,13,"見證人的空位，"+c,'<span class="sign4"><b class="ghost4">'+c+'</b><b class="ink4" style="clip-path:inset(0 0 '+(i<n?0:i===n?100-(f.signP||0):100)+'% 0)">'+c+"</b></span>");
  });
  return h+(n<3?benchBtn("wait","等他回來",50,82):"");
}
function signMount4(box,f){
  /* 在字上來回寫，墨跡就一點一點落下；點一下也算一筆 */
  Array.prototype.forEach.call(box.querySelectorAll("[data-target]"),function(t,i){
    var last=null,moved=0;
    function add(v){
      var n=f.signN||0;if(!S||S.busy||i!==n)return;
      f.signP=Math.min(100,(f.signP||0)+v);t.querySelector(".ink4").style.clipPath="inset(0 0 "+(100-f.signP)+"% 0)";
      if(f.signP<100)return;
      last=null;f.signN=n+1;f.signP=0;noiseBurst(.2,.14,2400);
      if(f.signN<3){renderHotspots();return}
      signed4();
    }
    t.addEventListener("pointerdown",function(e){if(!S||S.busy)return;audio();last=[e.clientX,e.clientY];moved=0;try{t.setPointerCapture(e.pointerId)}catch(x){}});
    t.addEventListener("pointermove",function(e){if(!last)return;var d=Math.hypot(e.clientX-last[0],e.clientY-last[1]);if(d<5)return;last=[e.clientX,e.clientY];moved+=d;add(d*.42)});
    t.addEventListener("pointerup",function(){if(last&&moved<8){noiseBurst(.12,.1,2600);add(26)}last=null});
    t.addEventListener("pointercancel",function(){last=null});
    t.addEventListener("click",function(e){if(e.detail===0)add(26)});
  });
  onAct(box,"wait",function(){
    cry4("thin");
    say(f.waited?[[N,"門外的哭聲，又弱了一點。"],[QH,"等不了了。"]]:                                               /* 首句 [增] */
      [[N,"門外傳來細細的哭聲，一聲比一聲弱。名冊上，程硯秋的名字又淡了一筆。"],[QH,"等不了了。他回來，一定不讓我簽。"],[QH,"他不讓，我就不簽——那孩子怎麼辦？"]]);
    f.waited=true;
  });
}
function signed4(){
  var f=S.flags;S.busy=true;renderHotspots();$("closeupItems").classList.add("dry4");gong();
  setTimeout(function(){S.busy=false;$("closeupItems").classList.remove("dry4");
    f.signed=true;f.signDone=true;renderProgress();S.view=null;S.history=[];hideCloseup();renderHotspots();
    blackSay([[N,"最後一筆落下，硃砂變成墨黑。帳本第一頁的空位，同時浮出她的名字。","sign",{lock:900}],[N,"店裡所有紙人，慢慢低下頭。","sign"],[N,"沈青蘅看著燈下的影子。影子比剛才淡了一分，邊緣像被水洇開。","sign"],[QH,"簽好了。","sign"],[QH,"顧長生，你回來，別生氣。生氣也沒用，契成，不悔。","sign"],
      [N,"門外腳步聲近了。沈青蘅把喜帖翻回正面，撫平，笑著迎出去，和寫喜帖的時候一模一樣。","sign",{snd:softKnock}]],function(){
      say([[QH,"李伯請到了嗎？"],[G,"李伯病了。來不了。"],[QH,"那正好。見證人，我找好了。"],[G,"誰？"],[QH,"我。"]],function(){
        give("roster4",1);give("cardSigned",1);openItemDetail("cardSigned",{pickup:true,onClose:function(){
          setPov("gu");goScene("courtyard");
          say([[N,"天井。長桌上擺著一盞長明燈，八支小蠟燭。顧長生看著簽好的契，很久沒有說話。沈青蘅站在他身邊，影子淡得像一層霧。"],[G,"為什麼。"],[QH,"李伯病了。鎮上老人，死的死，病的病。"],[QH,"帳本認我。喜帖背面，我的名字自己透過去的，你看見了。"],[G,"我不借了。"],[QH,"不借，名冊上的名字，今夜淡完。包括那個沒滿月的。"],
            [N,"顧長生看著名冊。嬰兒的名字，只剩最後一筆的影子。"],[G,"……分燈。"],[QH,"這才對。你借壽，我見證。我們一起救人。"]]);      /* 首句改自舞台指示 */
        }});
      });
    });
  },1500);
}

/* ================= 題九：分燈 ================= */
var CANDLES4=["aman","lu","shitou","guihua","cheng","xiuying","adi","taohua"],CANDLE_INK4={cheng:.42,taohua:.56,shitou:.7,lu:.3};
function lamps4(){
  var f=S.flags;dropSel();enterCloseup("c4lamps");
  if(f.lampSeen)return;f.lampSeen=true;
  say([[G,"燈油滿的。分吧。"],[QH,"順序和送藥一樣。墨最淡的，先點。"],[G,"我記得。"],[QH,"你記得所有事。就是不說。"],[QH,"只有沒滿月的那個，留到最後。他的燈芯最短，要等別人都亮了，才接得住。"]]);          /* 末句 [增]：事前線索 */
}
function lampsHtml4(f){
  var lit=f.lit||{},n=Object.keys(lit).length,h=bx('<div class="bigflame4" style="--k:'+(1-n*.075)+'"><i></i>'+artImg("item_lamp")+"</div>",50,24,30,19);
  CANDLES4.forEach(function(k,i){
    var r=ROSTER3.filter(function(x){return x[0]===k})[0],len=k==="lu"?26:58,on=!!lit[k];
    h+=target(k,16+(i%4)*22.6,46+Math.floor(i/4)*20,21,18.5,r[1]+"的蠟燭"+(on?"，亮著":""),
      '<span class="cand4"><svg viewBox="0 0 60 100">'+(on?'<g class="fl4" transform="translate(30 '+(92-len)+')"><circle r="26" fill="#ffb84a" opacity=".22"/><path d="M0 -26C9 -12 8 -4 0 0C-8 -4 -9 -12 0 -26Z" fill="#ffd27a"/></g>':"")+
      '<path d="M30 '+(92-len)+"V"+(97-len)+'" stroke="#120a05" stroke-width="3"/><rect x="22" y="'+(96-len)+'" width="16" height="'+len+'" rx="3" fill="#b23a2e" stroke="#3b0b0b" stroke-width="2.5"/></svg><b class="paper" style="color:rgba(24,14,6,'+(on?1:CANDLE_INK4[k]||.92)+')">'+r[1]+"</b></span>");
  });
  if(n<8)h+=piece("fire",'<svg viewBox="0 0 80 80"><path d="M74 74L34 34" stroke="#4a2f14" stroke-width="8" stroke-linecap="round"/><circle cx="26" cy="24" r="20" fill="#ffb84a" opacity=".25"/><path d="M28 34C14 28 16 14 24 4C36 14 40 28 28 34Z" fill="#ffd27a"/></svg>',80,24,19,10,"從長明燈取的火");
  return h;
}
function lampUse4(p,t){
  var f=S.flags,lit=f.lit=f.lit||{},n=Object.keys(lit).length;
  if(!p){if(!lit[t])say(g4("從長明燈取火。"));return}                                                         /* [增] */
  if(lit[t])return;
  var want=n<3?["cheng","taohua","shitou"][n]:null,ok=n<3?t===want:n<7?t!=="lu":true;
  if(!ok){
    failSnd();noiseBurst(.3,.12,1200);
    say(t==="lu"?[[N,"蠟燭火苗一晃，熄了。"],[QH,"他留到最後。燈芯太短，現在點，他接不住。"]]:                                /* 後句 [增] */
      [[N,"蠟燭火苗一晃，熄了。名冊上，那個名字又淡了一筆。"],[QH,"順序錯了。先淡後濃，別急。急，燈就滅。"]]);return}
  lit[t]=true;noiseBurst(.2,.1,2600);tone(430+n*40,.5,"sine",.07);renderHotspots();
  if(t==="cheng"){cry4("loud");say([[N,"程硯秋的名字，一筆一筆濃回來。鎮東傳來孩子響亮的哭聲。"],[QH,"硯秋哭了。哭得響，有力氣了。"],[G,"嗯。活了。"]]);return}
  if(n+1<8)return;
  successSnd();
  blackSay([[N,"最後一支，嬰兒陸景行。火苗湊過去的瞬間，顧長生鬢邊多了一縷白髮，在燈下很清楚。","lamps",{lock:1000}],[N,"沈青蘅伸手，替他把白髮別到耳後，手停了一停。","lamps"],[QH,"白頭髮。顧長生，你老了。","lamps"],[G,"八個孩子，換二十年。不多。","lamps"],[QH,"不多？你本來能活到八十的。","lamps"],[G,"還有二十年，夠了。夠看他們長大。","lamps"],   /* 年數改為與「借壽二十年」一致 */
    [N,"滿鎮的哭聲此起彼伏，不再是細細的，是響亮的、活的。名冊上所有名字，墨色濃得發亮。","lamps",{snd:function(){cry4("loud")}}],[N,"那一夜，滿鎮的孩子，退燒了。","lamps"],[N,"顧長生的壽，只剩二十年。沈青蘅的影子，淡了兩分。","lamps"]],function(){
    f.lampDone=true;renderProgress();goBack();give("lamp4",1);
    openItemDetail("lamp4",{pickup:true,onClose:function(){
      blackSay([[N,"三天後。",null],[N,"孩子們一個一個，好了起來。",null]],function(){                                   /* 後句 [增] */
        f.riteDone=true;S.history=[];S.inv={};S.selected=null;renderInv();setPov("qing");goScene("shop");
        say([[N,"白日。顧長生在簾後照顧父親。沈青蘅一個人整理櫃檯。"]]);                                             /* 改自玩法說明 */
      });
    }});
  });
}

/* ================= 題十：退婚 ================= */
function smallText4(){
  var f=S.flags;dropSel();
  if(f.smallRead){say(once4("ros10",[[QH,"名字都濃回來了。一個不少。"]],[[QH,"同戶者，帳算一戶。……我看見了。"]])());return}        /* 後句 [增] */
  say([[N,"缺頁邊角，一行小字浮出來，先前沒有。"],[QH,"『見證人不得與借壽人同戶。同戶者，帳算一戶，借命收回，先收孩子。』"],[N,"沈青蘅看著那行字，看了很久。門外傳來孩子痊癒後的笑聲。程硯秋被娘抱著，站在街口朝店裡揮手。"],[QH,"成親，就要收回。不成親，孩子活。"],[QH,"帳本，你算得真準。"],
    [QH,"寫清楚，退乾淨，把名字劃掉，再跟他說一聲。一件一件來。"],[N,"她回了一趟藥鋪，把顧家送來的聘禮抱來，擺上櫃檯。"]],function(){f.smallRead=true;renderHotspots();markPoint("寫退婚書之前")});                                       /* 末句 [增]：事前線索 */
}
function early10(){say(q4("先把帳本收好。那張缺頁……邊角好像有字。"))}                                           /* [增] */
function annul4(){
  var f=S.flags;dropSel();if(!f.smallRead){early10();return}
  if(f.annulDone){say(q4("寫完了。再看下去，我就捨不得了。"));return}                                             /* [增] */
  enterCloseup("c4annul");
  if(!f.annulSeen){f.annulSeen=true;say(q4("他要是知道為什麼，一定會追來。只寫退婚。"))}                 /* [增]：事前線索 */
}
var ANNUL4=[["why","因見證之故"],["end","婚約作罷"],["ret","聘禮奉還"],["name","沈青蘅"]],ANNUL_ORDER4=["end","ret","name"];
function annulHtml4(f){
  var n=f.annulN||0,h=target("letter",50,34,66,42,"退婚書",'<span class="paper letter4"><span class="vtext"><small>退婚書</small>'+ANNUL_ORDER4.slice(0,n).map(function(k){return "<br>"+ANNUL4.filter(function(a){return a[0]===k})[0][1]}).join("")+(f.blot?'<br><i class="blot4">因見證</i>':"")+"</span></span>");
  ANNUL4.forEach(function(a,i){if(ANNUL_ORDER4.indexOf(a[0])>=0&&ANNUL_ORDER4.indexOf(a[0])<n)return;
    h+=piece(a[0],'<span class="paper name-strip" style="font-size:17px">'+a[1]+"</span>",16+i*22.6,71,15,19,"寫「"+a[1]+"」")});
  return h;
}
function annulUse4(p,t){
  var f=S.flags,n=f.annulN||0;if(t!=="letter"||f.annulDone)return;
  if(!p){say(q4("退婚書。要寫什麼？"));return}                                                               /* [增] */
  if(p==="why"){f.blot=true;failSnd();renderHotspots();
    say([[N,"筆尖落下「因見證」三字，墨跡自己洇開，字跡模糊。"],[QH,"理由不能寫。寫了，他就追。追上了，帳就收回。"],[QH,"退婚書，只寫退婚。不寫為什麼。"]],function(){f.blot=false;renderHotspots()});return}
  if(p!==ANNUL_ORDER4[n]){failSnd();say(q4(p==="name"?"話還沒寫完，先別署名。":"先寫退婚。別的，後面再說。"));return}                 /* [增] */
  f.annulN=n+1;paperSnd();renderHotspots();
  if(n<2)return;
  f.annulDone=true;successSnd();
  say([[N,"字跡工整，一筆不抖。最後一筆，歪了一點。"]],function(){goBack();takeIntoInventory("annul",1,27,72,function(){})});           /* 改自道具卡 */
}
function gifts4(){
  var f=S.flags;dropSel();
  if(!f.annulDone){say(q4("先寫退婚書。沒寫清楚就退東西，他會以為我在賭氣。"));return}                                  /* [增] */
  enterCloseup("c4gifts");
}
var GIFT4={
  cloth:["布匹",'<svg viewBox="0 0 120 90"><path d="M10 34L88 16L110 34L32 54Z" fill="#a52a22" stroke="#360a09" stroke-width="4"/><path d="M10 34V60L32 82V54M32 82L110 60V34" fill="#7d1a1a" stroke="#360a09" stroke-width="4"/><path d="M12 46L32 66L110 46" stroke="#360a09" stroke-width="3" fill="none"/></svg>'],
  jewel:["首飾",'<svg viewBox="0 0 120 90"><path d="M16 40H104V80H16Z" fill="#4a2f16" stroke="#160b04" stroke-width="5"/><path d="M16 40L28 14H92L104 40Z" fill="#6d1716" stroke="#160b04" stroke-width="5"/><circle cx="46" cy="42" r="13" fill="none" stroke="#d9b45e" stroke-width="6"/><circle cx="74" cy="44" r="11" fill="none" stroke="#7fae9a" stroke-width="6"/></svg>'],
  money:["禮金",'<svg viewBox="0 0 120 90"><path d="M20 26L100 14L108 66L28 80Z" fill="#9c241f" stroke="#360a09" stroke-width="5"/><path d="M20 26L68 50L100 14" fill="none" stroke="#d9b45e" stroke-width="4"/></svg>']
};
function giftsHtml4(f){
  var b=f.gb||{},h=target("tray",50,30,78,28,"退回聘禮的木盤",'<svg viewBox="0 0 300 200" preserveAspectRatio="none"><path d="M10 30H290L270 180H30Z" fill="#4a2f16" stroke="#160b04" stroke-width="8"/><path d="M36 50H264L250 160H50Z" fill="#331f0d" stroke="#160b04" stroke-width="4"/></svg>');
  ["cloth","jewel","money"].forEach(function(k,i){
    if(b[k])h+=bx(GIFT4[k][1],27+i*23,30,21,10,"top4");else h+=piece(k,GIFT4[k][1],22+i*28,62,25,12,GIFT4[k][0]);
  });
  return h+piece("pin",artImg("item_hairpin"),50,78,24,12,"藥簪");
}
function giftsUse4(p,t){
  var f=S.flags,b=f.gb=f.gb||{};if(!p)return;
  if(p==="pin"){say([[N,"沈青蘅從髮間取下藥簪，看了看，又握回手裡。"],[QH,"這支……先等等。"]]);return}                         /* [增] */
  b[p]=true;paperSnd();renderHotspots();
  if(!(b.cloth&&b.jewel&&b.money))return;
  f.giftsDone=true;successSnd();
  say([[N,"布匹、首飾、禮金，都放回櫃檯。退婚書壓在最上面。"],[N,"最後剩下一支藥簪。顧長生送的，簪頭刻著小小的藥草。她看了看，又插回去。"],[QH,"聘禮退回。簪子……簪子是我自己的，不算聘禮。"],[QH,"留一支簪子，不過分吧。"]],function(){take("annul");goBack()});   /* 首句後半 [增] */
}
function strike4(){
  var f=S.flags;dropSel();if(!f.smallRead){say(q4("喜帖收在這裡。正面，是我們成親用的。"));return}                              /* [增] */
  if(!f.giftsDone){say(q4(f.annulDone?"聘禮還在桌上。先退乾淨。":"先寫退婚書。一件一件來。"));return}                         /* [增] */
  if(f.strikeDone){say(q4("劃不掉。那就留著吧。"));return}
  enterCloseup("c4strike");
}
function strikeHtml4(f){
  return bx(cardFront4(),50,36,62,44)+target("nameQ",50,36,20,38,"喜帖上的名字，沈青蘅",f.st1?'<svg class="avoid4" viewBox="0 0 60 200" preserveAspectRatio="none"><path d="M30 6C4 40 2 90 6 130S20 190 32 196" stroke="#120806" stroke-width="6" fill="none"/></svg>':"")+
    piece("brush",'<svg viewBox="0 0 100 100"><path d="M88 6L95 13L40 68L32 60Z" fill="#8a6a36" stroke="#33210c" stroke-width="3"/><path d="M32 60L40 68Q30 84 8 92Q14 72 32 60Z" fill="#17100b" stroke="#9a8a72" stroke-width="2.5"/></svg>',74,74,24,14,"毛筆");
}
function strikeUse4(p){
  var f=S.flags;if(!p){say(q4("提筆，劃掉它。"));return}                                                       /* [增] */
  if(!f.st1){f.st1=true;threadSnd();renderHotspots();say([[N,"筆尖落下，墨自己避開。字跡完好如初，硃砂紅得刺眼。"],[QH,"劃不掉。"],[QH,"……再一次。"]]);return}   /* 末句 [增] */
  failSnd();f.strikeDone=true;
  say([[N,"墨又繞開了。"],[QH,"帳本留著我的名字。喜帖也留著。"],[QH,"那就留著吧。下月初六……日子，改了。"]],function(){goBack()});           /* 首句 [增] */
}
function bye4(){
  var f=S.flags;dropSel();
  if(!f.smallRead){early10();return}
  if(!f.strikeDone){say(q4(!f.annulDone?"還不能走。話要先寫下來。":!f.giftsDone?"還不能走。聘禮還沒退。":"還有一件。喜帖上，我的名字。"));return}   /* [增] */
  f.byeN=(f.byeN||0)+1;knockHit();$("useAnim").innerHTML='<div class="knock4">'+["叩","叩　叩","叩　叩　叩"][f.byeN-1]+"</div>";
  sceneEl.classList.remove("jolt4");void sceneEl.offsetWidth;sceneEl.classList.add("jolt4");
  if(f.byeN===1){say(q4("敲三下。這是店裡的規矩。"));return}                                                  /* [增]：事前線索 */
  if(f.byeN<3)return;
  f.byeN=0;S.busy=true;
  setTimeout(function(){S.busy=false;$("useAnim").innerHTML="";
    say([[N,"叩。叩。叩。簾後，顧長生的腳步聲停住，沒有出來。"],[QH,"顧長生。退婚書在櫃檯上。聘禮退回了。"],[QH,"你別問。問了，我也不說。"],[N,"簾後沉默很久。"],[G,"簪子。留著。"],[N,"沈青蘅的眼淚掉下來，她笑著擦掉，歪頭，和寫喜帖的那天一模一樣。"],[QH,"留著呢。一輩子留著。"]],function(){
      f.byeDone=true;successSnd();renderProgress();doorOpenSnd();ending4();
    });
  },900);
}
function ending4(){
  blackSay([[N,"沈青蘅走出店門，影子淡得幾乎看不見。","leave",{lock:900}],[N,"街口的孩子朝她揮手。她揮回去，走進晨光裡，沒有回頭。","leave"],
    [N,"老掌櫃病逝。顧長生戴上銅扳指，站在櫃檯後。架上那對喜偶的眼睛，始終沒有點。","ringman",{lock:700}],                   /* 改自舞台指示 */
    [N,"沈青蘅嫁了人，生了女兒，叫挽月。","mother",{lock:700}],[N,"顧長生守著紙舖，守著一本有她名字的帳。","ringman"],[N,"她死後，魂被帳本收走。見證人的代價，一分不少。",null,{snd:gong,lock:900}],
    [N,"他帶大了兩個孩子。一個是他救下的嬰兒，一個是她的女兒。","disciples",{lock:900}],
    [N,"現在。深夜的生記紙舖，帳本攤在櫃檯上，第一頁：見證人，沈青蘅。","bow",{lock:700}],[W,"我母親簽了見證，退了婚，救了滿鎮的孩子。","bow"],[W,"師傅守了一輩子店，就守著她的名字。","bow"],[J,"挽月。帳，別接。","bow"],[W,"師傅也這麼說。可是景行，她還在帳本裡。","bow"],
    ["","叩。叩。叩。","bow",{snd:function(){knock(3)},lock:2400}],[N,"不是門外。是紙頁裡面。","bow"],[N,"蘇挽月的紙小指自己抬起，在母親名字旁邊，一筆一筆寫下兩個字：七七。","bow",{snd:paperSnd,lock:900}],
    [K,"掌櫃。七七夜，開帳。","bow"],[W,"七七夜。師傅死後七七……我母親的名字，在帳上留了二十年。","bow"],[J,"我陪妳進去。","bow"],[W,"不替。一起。","bow"],["","","",{snd:gong,auto:1500,lock:1500}]],endChapter);
}

/* ================= 登記 ================= */
function wp4(fn){return function(b){wirePieces(b,fn)}}
CHAPTERS[4]={
  label:"第四章〈借壽〉",title:"〈借壽〉",endSub:"第 四 章 完",endHtml:'<div class="end-names">見證人　沈青蘅<small>七七</small></div>',
  endText:"他借壽，她見證。<br>她離開他，好讓孩子們活。",
  portraits:{"顧長生":"portrait_gu_young","沈青蘅":"portrait_qing"},
  progress:["藥方三味","名冊墨色，定先後","扎紙人替病","夜巷裡，聽哭聲","老帳本的缺頁","讀懂借壽契","喜帖背面寫契","搶簽見證","分燈借壽","退婚書"],
  done:function(f){return [!!f.herbDone,!!f.rosterDone,!!f.kidDone,!!f.alleyDone,!!f.pageDone,!!f.readDone,!!f.writeDone,!!f.signDone,!!f.lampDone,!!f.byeDone]},
  current:function(f){return !f.herbDone?"c4herb":!f.rosterDone?"c4roster":S.scene==="pharmacy"?"c4leave":!f.kidDone?"c4kid":!f.kidSent?"c4go":S.scene==="workroom"?(has("lantern")?"c4go2":"c4lantern"):!f.alleyDone?((f.packs||0)<2?"c4alley":"c4silent"):!f.ledgerOut?"c4shrine":!f.tornDone?"c4torn":!f.pageDone?"c4ring":!f.readDone?"c4read":!f.writeDone?"c4write":!f.signDone?"c4sign":!f.riteDone?"c4lamps":!f.smallRead?"c4small":!f.annulDone?"c4annul":!f.giftsDone?"c4gifts":!f.strikeDone?"c4strike":"c4bye"},
  itemHints:function(k,f){
    if(k==="medicine"&&f.rosterDone)return S.scene==="alley"?((f.packs||0)<1?"選藥包，再點要送的門。先送哭聲最細的。":(f.packs===1?"選藥包，送左邊遠的那戶，哭聲斷斷續續的那家。":"最後一份，送巷子盡頭那戶。放在門檻上，別應聲，別推門。")):"藥和名冊都有了。點藥鋪的門，出去送藥。";
    if(k==="roster4"&&f.guOut)return "最後一個名字，快看不見了。";
    return ITEM_HINTS[k];
  },
  bg:bgCh4,tint:tintCh4,sceneItems:sceneItemsCh4,hotspots:hotspotsCh4,
  /* 走出店門後都是過場，不會存檔；這裡只是保險 */
  resume:function(f){if(f.byeDone)ending4()},
  views:{
    c4herb:{art:"cu_cabinet",html:herbHtml4,mount:herbMount4},
    c4roster:{art:"cu_desk",html:function(f){return namesHtml4(INK4,INK_ORDER4.slice(0,f.inkStep||0))},mount:rosterMount4},
    c4kid:{art:"cu_workbench",html:kidHtml4,mount:wp4(kidUse4)},
    c4silent:{art:"cu_silent_door",html:silentHtml4,mount:silentMount4},
    c4torn:{art:"cu_ledger",html:tornHtml4,mount:wp4(tornUse4)},
    c4ring:{art:"cu_ring_drawer",html:ringHtml4,mount:wp4(ringUse4)},
    c4read:{art:"cu_desk",html:readHtml4,mount:wp4(readUse4)},
    c4write:{art:"cu_desk",html:writeHtml4,mount:function(b,f){wirePieces(b,writeUse4);onAct(b,"flip",function(){f.wFlip=true;paperSnd();renderHotspots();say(q4("研硃砂，鎮紙，再落筆。你寫，我看著。"))})}},   /* 首句由錯誤回饋移前：事前線索 */
    c4names:{art:"cu_ledger",html:namesView4,mount:wp4(namesUse4)},
    c4baby:{art:"cu_desk",html:function(){return namesHtml4({lu:.09,cheng:.2,taohua:.36,shitou:.5,aman:.7,xiuying:.7,adi:.7,guihua:.7})},mount:wp4(babyUse4)},
    c4sign:{art:"cu_desk",html:signHtml4,mount:signMount4},
    c4lamps:{art:"cu_lamp_table",html:lampsHtml4,mount:wp4(lampUse4)},
    c4annul:{art:"cu_desk",html:annulHtml4,mount:wp4(annulUse4)},
    c4gifts:{art:"cu_desk",html:giftsHtml4,mount:wp4(giftsUse4)},
    c4strike:{art:"cu_desk",html:strikeHtml4,mount:wp4(strikeUse4)}
  },
  start:function(skip){
    S.pov="gu";goScene("pharmacy");
    if(skip)return;
    blackSay([[N,"二十年前。",null],[N,"顧長生二十四歲。沈青蘅二十二歲。","twenty",{lock:700}],[N,"下月，他們成親。","twenty"],[N,"新郎顧長生，新娘沈青蘅，吉時下月初六。沈青蘅伸手把帖子轉正。","twenty"],
      [QH,"字寫歪了。新娘的名字，寫得比新郎還大。","twenty"],[G,"應該的。","twenty"],[QH,"應該的？你這個人，一輩子就這三個字好聽。","twenty"],["","叩叩叩叩叩——","twenty",{snd:function(){for(var i=0;i<6;i++)setTimeout(knockHit,i*190)},lock:1300}],
      ["門外的婦人","顧少掌櫃！我家硯秋燒得說胡話了！","twenty"],[N,"顧長生把喜帖收進抽屜，動作很快。","twenty"],[QH,"程家。兩歲那個。走，先看孩子。","twenty"],[G,"藥箱。我拿。","twenty"],[N,"那一年，鎮上大疫。","town"],[N,"先倒下的，全是孩子。","town"]],function(){
      renderHotspots();
      say([[QH,"硯秋的脈我摸過了。高燒，驚厥，藥要快。"],[QH,"退熱、鎮驚、護心，三味，順序不能錯。錯一味，藥就白煎。"],[G,"你說。我抓。"]]);
    });
  }
};
HINTS.c4go2=["燈有了，藥也有了。","三戶人家，還在等。","點工作間的門，進夜巷送藥。"];
/* ---------------- 測試捷徑 ---------------- */
var CH4_STEPS=[["cabSeen","herbDone"],["queueSeen","rosterSeen","rosterDone"],["benchSeen","kidDone"],["kidSent","silentSeen","alleyDone"],["ledgerOut","tornSeen","tornDone","pageDone"],["readSeen","readOk","readDone"],["cardTaken","writeSeen","wFlip","writeDone","guOut"],["namesRead","babySeen","signed","signDone"],["lampSeen","lampDone","riteDone"]];
function jumpCh4(n,scene,inv,pov){
  startChapter(4,true);
  CH4_STEPS.slice(0,n).forEach(function(a){a.forEach(function(k){S.flags[k]=true})});
  S.inv=inv;setPov(pov||"gu");renderInv();goScene(scene);
}
var CH4_JUMPS=[
  ["第四章・開頭",function(){startChapter(4)}],
  ["第四章・題1 藥方",function(){jumpCh4(0,"pharmacy",{})}],
  ["題2 墨色",function(){jumpCh4(1,"pharmacy",{medicine:1})}],
  ["題3 扎紙",function(){jumpCh4(2,"workroom",{roster4:1})}],
  ["題4 夜巷",function(){jumpCh4(3,"alley",{roster4:1,lantern:1,medicine:3});S.flags.kidSent=true}],
  ["題5 缺頁",function(){jumpCh4(4,"shop",{roster4:1});S.flags.ledgerOut=true;renderHotspots()}],
  ["題6 讀契",function(){jumpCh4(5,"shop",{roster4:1,ring4:1,tornPage:1})}],
  ["題7 寫契",function(){jumpCh4(6,"shop",{roster4:1,ring4:1,terms:1})}],
  ["題8 簽見證",function(){jumpCh4(7,"shop",{ring4:1,terms:1},"qing")}],
  ["題9 分燈",function(){jumpCh4(8,"courtyard",{roster4:1,ring4:1,terms:1,cardSigned:1})}],
  ["題10 退婚",function(){jumpCh4(9,"shop",{},"qing")}],
  ["第四章・結尾",function(){jumpCh4(9,"shop",{},"qing");["smallRead","annulDone","giftsDone","strikeDone"].forEach(function(k){S.flags[k]=true});renderHotspots()}]
];
