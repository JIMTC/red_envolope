"use strict";
/* ================= 第三章〈新帖〉後半：題 7～12、結尾、登記 ================= */

/* ---------------- 場景裡的物件 ---------------- */
var GX3=[20,48,76],fall3=null;   /* fall3：剛剪錯、塌在地上的那一件（只在演出時有值，不存檔） */
/* 轎夫：0 高輕、1 高重、2 矮輕、3 矮重。位置：0 前左、1 前右、2 後左、3 後右（轎子正對著玩家，它的左邊在畫面右邊） */
var BEAR3=["tall light","tall heavy","short light","short heavy"],BEARN3=["高的轎夫，腳印淺","高的轎夫，腳印深","矮的轎夫，腳印淺","矮的轎夫，腳印深"],SLOTN3=["前左","前右","後左","後右"];
function bear3(b){return '<div class="bearer '+BEAR3[b]+'"><i></i>'+artImg(b%2?"scene_bearer_heavy":"scene_bearer")+"</div>"}
function bears3(f){return f.bear||(f.bear=[2,0,3,1])}
var ROBE3='<svg viewBox="0 0 160 80" preserveAspectRatio="none" style="display:block;width:100%;height:100%"><path d="M8 40L74 8L152 30L144 62L78 76L12 58Z" fill="#1d2a40" stroke="#080c14" stroke-width="4"/><path d="M12 40L78 54L150 32M78 54V74" stroke="#0b111c" stroke-width="3" fill="none"/><path d="M34 32L80 14L104 22L58 42Z" fill="#26354f" stroke="#080c14" stroke-width="3"/></svg>';
function items3b(f,s){
  var h="";
  if(s==="emb"){
    h+=si3('<b class="notice3">明日喜事<br>歇業三日</b>',53,30,10,11)+si3(BOOK3,42,66,15,4.2);
    if(!f.scisGot)h+=si3(artImg("item_embroidery_scissors"),24,68,16,7.6,"bright3"+(f.hoopBackSeen?" take":""));
    if(f.backOpen)h+=si3('<i class="ajar3"></i>',74.5,38,2.4,34,"flat3");
  }
  if(s==="back"){
    if(f.freed)return h+[0,2].map(function(i){return si3(artImg("scene_gown_back"),GX3[i],57,24,28,"figure")}).join("")+si3(artImg("scene_couple"),48,65,31,36,"figure");
    [0,1,2].forEach(function(i){
      if(fall3===i){h+=si3(artImg("scene_gown_scraps"),GX3[i],76,29,12,"figure");return}
      h+=si3('<div class="breath3 b'+i+(i===2?" flip2":"")+'">'+artImg(f.found&&i!==1?"scene_gown_back":"scene_gown")+"</div>",GX3[i],61,27,32,"figure");
    });
  }
  if(s==="lane"&&!f.laneDone){
    var b=bears3(f),k=f.laneNear?1.12:1,y=f.laneNear?3:0;
    [[70,50],[30,50]].forEach(function(p,i){h+=si3(bear3(b[i+2]),50+(p[0]-50)*k,p[1]+y,13*k,20*k,"figure")});
    h+=si3(artImg("scene_sedan_front"),50,56+y,46*k,22.7*k,"figure");
    if(f.tasselTied)h+=si3(artImg("item_tassel"),50-13*k,60+y,5,4.4);
    [[80,66],[20,66]].forEach(function(p,i){h+=si3(bear3(b[i]),50+(p[0]-50)*k,p[1]+y,16*k,25*k,"figure")});
  }
  if(s==="lane"&&f.pinned)h+=si3('<div class="pin3">'+draw3(2,f)+draw3(3,f)+"</div>",17,33,20,6,"flat3");
  if(s==="hall"){
    h+=si3('<b class="couplet">一生紙上渡人</b>',72.5,26,7,28)+si3('<b class="couplet">半句口中無他</b>',28.5,26,7,28);
    h+=f.ringDone?si3(ROBE3,34,75,19,6.4):si3(ROBE3,34,74.6,17,6);
    h+=si3(artImg("scene_bue_round"),63,77,6,3.4)+si3(artImg("scene_bue_flat"),69,77.4,6,3.4);
  }
  if(s==="courtyard")h+=si3('<i class="cloud3"></i>',77,3.4,44,17,"flat3");
  return h;
}
function nightItems3(f){
  if(!f.night)return "";
  var h="",turned=!f.wrote;
  if(!f.retDone)h+=si3(artImg("scene_sedan_front"),51,54,36,17.8,"figure");
  if(f.shoesOff&&!f.shoeGot)h+=si3(artImg("scene_shoes"),80,61,9,4.6,f.backSeen?"take":"");
  if(f.bye)return h+si3(artImg("item_cake"),18,46.8,9,5,"take");
  h+=si3(artImg(f.tCouple&&turned?"scene_couple_back":"scene_couple"),86,79,26,30.3,"figure");
  h+=si3(artImg(f.tJing&&turned?"scene_jingxing_back":"scene_jingxing"),65.5,79,17.5,30.3,"figure");
  h+=si3(artImg(f.tChild&&turned?"scene_child_cover":"scene_child"),48.5,80,10.5,15.6,"figure");
  if(f.knotOut&&!f.tJing)h+=si3(artImg("item_full_knot"),61,80,7,4.4,"take");
  return h;
}

/* ---------------- 進場 ---------------- */
function entered3b(f,s,once){
  if(s==="back"&&!f.freed&&once("backIn",c3("小——").concat([n2("蘇挽月一把按住他的手臂。")],w3("（很輕）別叫。"),[n2("三件嫁衣的領口，同時停了一下。又開始起伏。")])))return;
  if(s==="lane"&&!f.laneDone&&!f.laneIn){
    f.laneIn=true;
    say(j3("裡面沒有人。").concat(x3("它在催。"),[n2("蘇挽月回頭看小滿。再轉回來，轎子近了一步。",function(){f.laneNear=true;knockHit();renderSceneItems()})],w3("……剛才有這麼近嗎？")),renderHotspots);return;
  }
  if(!f.night)return;
  if(s==="shop"&&f.homeIn&&!f.shopNight){
    f.shopNight=true;
    say(x3("它先到了。").concat([n2("蘇挽月在門邊把鞋脫了，放在椅子旁邊。",function(){f.shoesOff=true;renderSceneItems()})],w3("這雙鞋，我現在不想穿。"),[n2("紙人小孩從後面跟出來，站在櫃檯邊看她。")]),renderHotspots);return;
  }
  if(s==="hall"&&f.noSeen&&once("hallIn3",j3("師傅。您在的話，答一聲。").concat([n2("香的煙停在半空。一對筊杯，自己翻了一面。",cupSnd)],w3("……在。"))))return;
  if(s==="shop"&&f.ringDone&&!f.retOn){
    f.retOn=true;f.rs=0;
    say([n2("街鐘響了。七點三刻。",function(){tone(330,1.6,"sine",.16,326)}),n2("鑼聲從很遠的地方過來。",gong),n2("空轎的簾子從裡面鼓了一下，又垂回去。")].concat(x3("它在等我上去。"),j3("帖要怎麼退？"),c3("……沒有人教過。","媒人只教過，怎麼成親。")),updateObjective);
  }
}

/* ---------------- 熱區 ---------------- */
function hs3b(f,s){({emb:hsEmb3,back:hsBack3,lane:hsLane3,hall:hsHall3,courtyard:hsYard3})[s](f)}
function hsEmb3(f){
  hs3(42,66,"派工簿",doc3("d3work",function(){say(w3("別人的寫主顧。她自己的，寫「自用」。"))}),17,7);
  if(!f.scisGot)hs3(23,68,"櫃檯上的繡剪",function(){
    dropSel1();if(!f.hoopBackSeen){say(w3("繡剪。柄上纏著青線。別亂動人家的。"));return}
    f.scisGot=true;renderHotspots();pick3("embScissors",1,23,68,function(){say(c3("她的剪刀，從不借人。").concat(w3("這次是救她。")))});
  },17,8.4);
  hs3(24,33,"繡線櫃",function(){dropSel1();if(!f.msgRead){say(w3("光是紅色，就有十九種。"));return}enterCloseup("c3threads")},40,38);
  hs3(53,30,"紅紙",[n2("明日喜事，歇業三日。")],12,13);
  hs3(68,38,"後間的門",function(){
    if(f.backOpen){dropSel1();go3("back");return}
    if(useSel("backKey")){take("backKey");f.backOpen=true;noiseBurst(.08,.3,1900);setTimeout(doorOpenSnd,260);renderProgress();go3("back");return}
    dropSel1();say([n2("門裡有很輕的聲音，像很多件衣服互相摩擦。",function(){noiseBurst(.5,.05,1400)})].concat(j3("鎖著。")));
  },21,38);
}
var SPX3=[18,40.5,62,83],SPY3=[18,34.5,50.5,67,83];
function threadsView3(f){
  var h="",r,c;
  if(f.spool){
    h+=ci1('<div class="hole3"></div>',40.5,83,15,13);
    if(!f.keyGot)h+=tg1("key",40.5,83,17,13,"線軸後面的鑰匙",artImg("item_back_key"));
  }
  for(r=0;r<5;r++)for(c=0;c<4;c++)if(!(f.spool&&r===4&&c===1))h+=tg1("s"+r+c,SPX3[c]-(r+c===3&&!r?3:0),SPY3[r]+(r+c===3&&!r?5.5:0),18,r+c===3&&!r?8:14,["深紅","紅","金","綠","青"][r]+"線軸");
  return h;
}
function threadsMount3(box,f){
  wirePieces(box,function(p,t){
    dropSel1();
    if(t==="key"){if(f.keyGot)return;f.keyGot=true;renderCloseupItems();pick3("backKey",1,40.5,83,renderHotspots);return}
    if(f.keyGot)return;
    if(t==="s41"){f.spool=true;drawerSnd();renderCloseupItems();say([n2("青色線軸往裡一推，後面露出一把鑰匙。")]);return}
    noiseBurst(.12,.1,1200);say([n2("線軸轉了半圈，後面是木板。")]);
  });
}

/* ================= 題 7：哪一件是她 ================= */
function hsBack3(f){
  hs3(75,34,f.freed?"往後巷的門":"門",function(){
    dropSel1();if(!f.freed){say(w3("開著就好。別關。"));return}
    go3("lane");
  },24,f.freed?40:22);
  if(!f.freed)[0,1,2].forEach(function(i){
    hs3(GX3[i],62,["左邊","中間","右邊"][i]+"的嫁衣",function(){
      if(S.selected&&S.selected!=="embScissors")dropSel1();
      if(f.found){if(i===1)untie3();return}
      f.at=i;enterCloseup("c3gown");
    },24,31);
  });
  hs3(15,f.freed?69:78,"繡架",j3("布上是空的。針還插著。"),f.freed?24:26,11);   /* 疊在嫁衣上面，窄螢幕才點得到 */
}
function gownView3(f){
  var m=f.at===2,x=function(v){return m?100-v:v},h="";
  if(f.at===0)h+=ci1('<i class="bead3"></i>',36.8,53.6,1.7,.95,"flat3")+ci1('<i class="bead3"></i>',63.4,53.6,1.7,.95,"flat3");
  return h+tg1("eyes",50,55,46,9,"鴛鴦的眼睛")+tg1("flower",50,72,70,18,"衣上的花樣")+tg1("hem",x(17),48,14,20,"收邊")+tg1("lapel",x(33),33,24,8,"襟口")+tg1("button",50,27,18,7,"第一顆盤扣");
}
function gownMount3(box,f){
  $("closeupBg").classList.toggle("flip3",f.at===2);
  wirePieces(box,function(p,t){
    if(t==="button"&&S.selected==="embScissors"){cutGown3(f.at);return}
    dropSel1();
    var i=f.at,q={eyes:[37,53.6,4.2],flower:[50,70,1.9],hem:[15,47,3.6],lapel:[33,31.5,3],button:[50,27,3.8]}[t];
    var dot=t==="eyes"&&i===0,roll=dot&&!f.eyeSeen;if(dot)f.eyeSeen=true;
    zoom3(zoomArt3("cu_gown_shut",q[0],q[1],q[2],i===2,dot?'<i class="eye3'+(roll?" roll3":"")+'"></i>':""),"sq","",function(){
      if(i===2&&(t==="lapel"||t==="hem")&&!f.leftSeen){f.leftSeen=true;say(w3("這是給死人穿的襟。"))}
    });
  });
}
function cutGown3(i){
  var f=S.flags;noiseBurst(.05,.2,3000);dropSel1();
  if(i===1){
    f.found=true;successSnd();renderProgress();S.history.pop();S.view=null;setSceneBg();hideCloseup();enterCloseup("c3found");
    say([n2("領口裡露出一雙眼睛，眨了眨。嘴被紅線封著。"),n2("程硯秋往前一步，張開口，又閉上。")].concat(w3("她看見你了。這樣就夠。"),[n2("另外兩件嫁衣慢慢轉過去，面對牆。",creakSnd)]),function(){swap3("c3untie");untieTalk3()});return;
  }
  var m=f.miss=f.miss||{};m.gown=(m.gown||0)+1;var n=m.gown;
  goBack();fall3=i;S.busy=true;crackSnd();noiseBurst(.6,.16,1800);renderSceneItems();
  say([n2("盤扣鬆開，領口裡是空的。整件嫁衣塌下來，變成一地紅紙屑，中間露出紙紮的竹骨。")],function(){
    S.busy=true;
    setTimeout(function(){
      if(!S||S.flags!==f)return;
      fall3=null;S.busy=false;noiseBurst(.5,.1,1500);renderHotspots();
      say([n2("過了一會兒，紙屑又站起來。")].concat(n===1?j3("……紙扎的。"):n%3?w3("不是她。"):i===0?c3("她說過，點了眼，牠們就飛走了。"):w3("她自己的那件，衣襟往哪邊掩？")));
    },1700);
  });
}

/* ================= 題 8：解嫁衣（兩雙手） ================= */
var KN3={L:[84,64,"左袖"],R:[16,64,"右袖"],W:[50,76,"腰"],C:[50,31.5,"領口"],M:[50,22.6,"嘴上的線"]},EDGE3=[["L","C"],["C","W"],["W","R"],["C","M"]];
function near3(f,k){var c=f.cuts||{};return EDGE3.filter(function(e){return e.indexOf(k)>=0&&!c[e[0]]&&!c[e[1]]}).map(function(e){return e[0]===k?e[1]:e[0]})}
function untie3(){dropSel1();enterCloseup("c3untie");untieTalk3()}
function untieTalk3(){var f=S.flags;if(f.untieSeen)return;f.untieSeen=true;say(c3("我來剪。").concat(w3("你按著。站到她看得見的地方。")))}
var LINE3={LC:"M84 64C80 48 62 40 50 31.5",CW:"M50 31.5C46 46 54 60 50 76",WR:"M50 76C38 84 26 78 16 64",CM:"M50 31.5C47 28 53 26 50 22.6"};
function scis3(open){return '<div class="cuth3">'+hand2("R",false)+artImg("item_embroidery_scissors")+"</div>"}
function untieView3(f){
  var c=f.cuts||{},h="",ls=EDGE3.filter(function(e){return !c[e[0]]&&!c[e[1]]}).map(function(e){return '<path id="ln'+e.join("")+'" d="'+LINE3[e.join("")]+'"/>'}).join("");
  h+=ci1('<svg viewBox="0 0 100 100" preserveAspectRatio="none" class="lines3">'+ls+"</svg>",50,50,100,100,"flat3");
  Object.keys(KN3).forEach(function(k){if(!c[k])h+=tg1(k,KN3[k][0],KN3[k][1],k==="M"?20:17,k==="M"?6.4:9.4,KN3[k][2]+(k==="M"?"":"的結"),k==="M"?"":knot3("#c8322a"))});
  var at=f.hold&&!c[f.hold]?KN3[f.hold]:null;
  h+=pc1("hold",hand2("L",false),at?at[0]+(at[0]<30?11:-12):27,at?at[1]+3.4:81,19,13.4,"程硯秋的手","sleeve3");
  h+=pc1("cut",scis3(),72,81,21,14,"蘇挽月的手，拿著繡剪","glow");
  return h;
}
function untieMount3(box,f){
  wirePieces(box,function(p,t){
    if(!p){
      if(S.selected&&S.selected!=="embScissors")dropSel1();
      if(S.selected==="embScissors"){cutKnot3(t);return}
      threadSnd();shakeEl('[data-target="'+t+'"]');near3(f,t).forEach(function(k){shakeEl('[data-target="'+k+'"]');["ln"+t+k,"ln"+k+t].forEach(function(i){var e=$(i);if(e)e.classList.add("tight3")})});
      setTimeout(function(){Array.prototype.forEach.call(document.querySelectorAll(".tight3"),function(e){e.classList.remove("tight3")})},700);return;
    }
    if(p==="hold"){f.hold=t;clickSnd();renderCloseupItems();return}
    if(p==="cut")cutKnot3(t);
  });
}
function cutKnot3(k){
  var f=S.flags,c=f.cuts=f.cuts||{};if(c[k])return;
  dropSel1();
  if(!f.hold||c[f.hold]){threadSnd();$("closeup").classList.remove("squeeze3");void $("closeup").offsetWidth;$("closeup").classList.add("squeeze3");say([n2("嫁衣猛地收緊。")].concat(c3("等等！")));return}
  if(k==="M"){say(w3("先鬆開衣服，最後才是她的嘴。"));return}                                      /* [增] */
  var nb=near3(f,k),ok=nb.length===1&&nb[0]===f.hold;
  if(!ok){
    var m=f.miss=f.miss||{};m.untie=(m.untie||0)+1;failSnd();
    $("closeup").classList.remove("squeeze3");void $("closeup").offsetWidth;$("closeup").classList.add("squeeze3");
    say(m.untie%3===0?w3(nb.length>1?"一剪，跟它連著的就會緊。先挑只連著一處的。":"剛才跟著緊的，是哪一處？"):m.untie%3===1?[n2("嫁衣收緊，她的呼吸變急。剛才那個結又打了回去。")].concat(w3("停。")):w3("不對。"));return;
  }
  c[k]=true;noiseBurst(.05,.2,3000);threadSnd();
  var n=Object.keys(c).length;
  if(n<4){renderCloseupItems();say([n2(["袖子鬆開。她的手指動了一下。","布料沙沙地響，慢慢鬆下來。","她吸了一大口氣。"][n-1])]);return}
  successSnd();renderCloseupItems();
  say([n2("程硯秋按住她嘴邊的線。剪刀一合，紅線自己散開，落了一地。")],function(){
    take("embScissors");f.freed=true;f.at=null;renderProgress();
    S.view=null;S.history=[];go3("back");
    say([n2("白小滿跌出嫁衣，程硯秋接住她。")].concat(x3("硯秋……你沒叫我名字。"),c3("我這輩子，沒忍過這麼難的事。"),x3("我以為我先進轎子，你就不用去了。"),c3("我剛才也想簽名換妳。"),x3("我才寫到最後一筆，紅線就動了。","我念了一聲自己的名字，它就勒緊。","我怕你回來，看見那件衣裳。就把它帶回繡坊了。"),w3("……你們倆，真該成親。"),
      [n2("白小滿笑了一下，眼淚掉下來。"),n2("程硯秋從懷裡拿出紅蓋頭，放回她手裡。繡剪也還給了她。"),n2("窗外的光變成橘紅色。後面的巷子裡，有人敲木頭。叩。叩。叩。",function(){knock(3)})],x3("別應。它敲了一個下午了。")),updateObjective);
  });
}

/* ================= 題 9：紙轎倒退 ================= */
function hsLane3(f){
  if(f.laneDone){hs3(50,30,"巷口",function(){walkHome3()},30,40);return}
  var k=f.laneNear?1.12:1,y=f.laneNear?3:0;
  hs3(48,26,"巷口",function(){
    dropSel1();
    if(f.drawTaken){lane3();return}
    say(f.drawSeen?w3("不知道它平常怎麼站。……孩子畫過。"):c3("……這頂轎子。我班上的孩子畫過。"));
  },26,18);
  hs3(50,57+y,"紙轎",lane3,30,20);
  [[80,66],[20,66],[72,49],[28,49]].forEach(function(p,i){
    var w=i<2?16:12;
    hs3(50+(p[0]-50)*k,p[1]+y,SLOTN3[i]+"的轎夫",function(){
      dropSel1();var b=bears3(f)[i];
      zoom3(bear3(b),"bear","",function(){if(b%2&&!f.heavySeen){f.heavySeen=true;say(j3("這兩個，扛的是重的那一邊。"))}});
    },w,i<2?26:16);
  });
}
function lane3(){
  var f=S.flags;if(S.selected&&S.selected!=="drawings"&&S.selected!=="tassel")dropSel1();
  enterCloseup("c3lane");
  if(!f.laneSeen){f.laneSeen=true;if(!f.tasselTied)say(j3("轎簾少了一根穗子。"))}
}
var SLOT3=[[80,64],[20,64],[72,39],[28,39]];
function laneView3(f){
  var h="",b=bears3(f);
  h+=tg1("wall",33,20.5,44,13,"巷子的牆",f.pinned?'<div class="pin3">'+draw3(2,f)+draw3(3,f)+"</div>":"");
  h+=ci1('<div id="sedan3" class="sedan-box">'+artImg("scene_sedan_front")+"</div>",50,52,50,24.6)+tg1("curtain",50,54,27,20,"轎簾",f.tasselTied?'<div class="tied3">'+artImg("item_tassel")+"</div>":"");
  [2,3,0,1].forEach(function(i){
    var s=SLOT3[i],w=i<2?22:18,q=i<2?25:20.5;
    h+=tg1("s"+i,s[0],s[1],w,q,SLOTN3[i]+"的位置")+pc1("b"+b[i],bear3(b[i]),s[0],s[1],w,q,SLOTN3[i]+"："+BEARN3[b[i]])+ci1('<span class="pole-tag">'+SLOTN3[i]+"</span>",s[0],s[1]+(i<2?14.2:-11.6),12,3,"top4");
  });
  return h+benchBtn("push","推轎槓",50,80.5);
}
function laneMount3(box,f){
  wirePieces(box,function(p,t){
    if(!p){
      if(t==="wall"){
        if(f.pinned){dropSel1();zoom3('<div class="two-up3">'+draw3(2,f)+draw3(3,f)+"</div>","draw");return}
        if(useSel("drawings")){take("drawings");f.pinned=true;paperSnd();renderHotspots();return}
        if(S.selected)nope2();return;
      }
      if(t==="curtain"){
        if(f.tasselTied){dropSel1();return}
        if(useSel("tassel")){take("tassel");f.tasselTied=true;threadSnd();renderHotspots();return}
        if(S.selected)nope2();else say(j3("轎簾少了一根穗子。"));return;
      }
      return;
    }
    if(t==="wall"||t==="curtain")return;
    var o=bears3(f).slice(),a=o.indexOf(+p.slice(1)),b=t.charAt(0)==="b"?o.indexOf(+t.slice(1)):+t.slice(1);
    if(a===b)return;f.bear[a]=o[b];f.bear[b]=o[a];paperSnd();renderHotspots();
  },{swap:true});
  onAct(box,"push",function(){
    dropSel1();
    if(!f.pinned){say(w3("不知道它平常怎麼站，換了也不知道對不對。"));return}
    var o=f.bear.join("");knockHit();
    if(o!=="0123"){
      shakeEl("#sedan3");var swap=o==="1032";
      say(miss2("lane",swap?[n2("轎子往一邊偏過去。")].concat(j3("歪了。")):[n2("轎子晃一下，卡在牆上，又滑回原地。")].concat(j3("卡住了。")),
        !docRead("d3manual")?j3("師傅的手記裡，寫過轎子。"):swap?j3("手記寫的是斜著換，不是前後兩排。"):w3("先照孩子的畫擺一次，再換。")));return;
    }
    if(!f.tasselTied){shakeEl("#sedan3");say([n2("轎子往後挪了一點，又滑回來。")].concat(x3("它還缺一樣。")));return}
    say([n2("轎子沒有動。")].concat(c3("不對嗎？"),w3("對的。是我們在看。")),laneTurn3);
  });
}
function laneTurn3(){
  var f=S.flags;f.laneDone=true;autosave(true);function st(n){return function(){for(var i=0;i<n;i++)setTimeout(function(){noiseBurst(.16,.16,700)},i*620)}}
  blackSay([["","四個人轉過身，畫面也跟著轉向巷口。","lane3"],["","背後響起腳步聲。一步。","lane3",{snd:st(1),lock:700}],["","一步。紙摩擦石頭的聲音，慢慢遠了。","lane3",{snd:st(4),lock:2200}]],function(){
    renderProgress();S.view=null;S.history=[];go3("lane");
    say([n2("再回頭，巷子是空的。")].concat(j3("……它認得回去的路。")),walkHome3);
  });
}

/* ================= 過場：是妳 ================= */
function walkHome3(){
  var f=S.flags;f.night=true;f.walk=f.walk||0;
  if(f.homeIn){go3("shop");return}
  autosave(true);
  if(f.walk===0){
    blackSay([["","天黑了。霧裡的街，家家戶戶掛著燈籠，沒有人出來賞月。","cross3"],["","前面一直有腳步聲。走快它就快，看過去什麼也沒有。","cross3",{snd:function(){[0,500,1000].forEach(function(t){setTimeout(function(){noiseBurst(.1,.14,300)},t)})}}]],function(){
      go3("cross");
      say([n2("豆腐攤前，阿桃把一盞提燈塞給蘇挽月。燈光往下照，照亮她的鞋。"),[A3,"晚上看不清路。拿著。"]].concat(f.ataoMet?[]:[[A3,"昨夜兩點，我叫妳兩聲，妳怎麼都不理我？"]]),function(){pick3("lantern3",1,24,60,function(){f.walk=1;walkHome3()})});
    });return;
  }
  if(f.walk===1){
    blackSay([["","白小滿停下腳步。","shoes3"],[X,"蘇姑娘。昨夜送帖來的人……","shoes3"],[X,"我只從窗縫看見一雙鞋，一截很白的小指。","shoes3"],["","提燈照著鞋面。小滿第一次看清那雙鞋。","shoes3",{lock:700}],[X,"是妳。","shoes3",{lock:700}],
      ["","程硯秋把小滿拉到身後。陸景行往前站了一步，擋在挽月前面。","cross3"],[W,"景行。讓開。","cross3"],["","他沒有動。","cross3",{lock:900}],[W,"……站旁邊就好。","cross3"],["","陸景行慢慢退了一步，站到她旁邊。","cross3"],["","沒有人再說話。","cross3"]],function(){f.walk=2;walkHome3()});return;
  }
  if(S.scene!=="cross")go3("cross");
  say([n2("走過茶攤，桂花把包好的糕塞到陸景行手裡。"),[H3,"兩塊。替你留的。"]],function(){pick3("cake3",2,78,56,function(){f.walk=3;f.homeIn=true;autosave(true);doorOpenSnd();go3("shop");updateObjective()})});
}

/* ================= 夜裡的前鋪、櫃檯、街口 ================= */
function nightHs3(f,s){
  if(s==="cross"){
    if(!f.homeIn){hs3(50,60,"回店裡的路",walkHome3,70,50);return}
    hs3(54,24,"街鐘",w3("拜堂是今晚。").concat(j3("來得及。")),16,17);
    hs3(23,64,"豆腐攤",[n2("攤子收了。街上只剩燈籠。")],36,22);hs3(78,55,"茶攤",[n2("攤子收了。街上只剩燈籠。")],34,20);
    crossRoads3(f);return;
  }
  if(s==="front"){
    hs3(54.5,36,"往街上的門",function(){dropSel1();if(f.bye)return;doorOpenSnd();go3("cross")},27,32);
    hs3(14,73.5,"帳本",function(){dropSel1();if(f.retOn&&!f.retDone){go3("shop");ret3();return}if(!f.bye)say(w3("那一橫還在。"))},28,12);                     /* [增] */
    hs3(51,75,"扎紙手記",doc3("d3manual"),40,11);hs3(84,78,"救濟名冊",doc3("d3roster"),17,6.6);hs3(89,70.5,"程白兩家的喜帖",doc3("d3wed"),19,7.6);return;
  }
  if(f.bye){hs3(17,48,"桂花糕",cake3,34,16);return}
  hs3(13,52,"櫃檯",function(){dropSel1();go3("front")},25,15);
  hs3(53,31,"往後面的門",function(){dropSel1();go3("hall")},26,24);
  hs3(31,33,"月份牌",doc3("d3cal"),12,8);
  hs3(82,28,"紙人架",rack3,28,32);
  if(!f.retDone)hs3(51,54,"空轎",function(){if(f.retOn){ret3();return}dropSel1();say(j3("先別碰。"))},30,16);
  if(!f.selfKnown)hs3(64,60.8,f.paperOff?"地上的腳印":"地上的油紙",floor3,20,7);
  if(f.shoesOff&&!f.shoeGot&&!f.selfKnown)hs3(80.5,60.8,"椅邊的繡鞋",function(){
    dropSel1();if(!f.backSeen){say(w3("這雙鞋，我現在不想穿。"));return}
    f.shoeGot=true;renderHotspots();pick3("shoe3",1,80,61,renderHotspots);
  },12,6.8);
  hs3(87,77.5,"程硯秋和白小滿",couple3,24,24);
  hs3(66,77.5,"陸景行",jing3,14,24);
  hs3(48.5,80,"紙人小孩",child3,12,16);
  if(f.knotOut&&!f.tJing)hs3(61,80,"同心結",knotTie3,11,7);
  hs3(25,78,"顏料桌",function(){dropSel1();if(f.writeOn&&!f.noSeen)enterCloseup(f.wrote?"c3done":"c3write")},36,18);
}
function turning3(f){return f.writeOn&&!f.wrote}
function rack3(){
  var f=S.flags;dropSel1();
  if(turning3(f)&&!f.tRack){f.tRack=true;creakSnd();setSceneBg();turned3([n2("陸景行把架子推過去，一整排紙人面對牆。")]);return}
  if(!f.writeOn)say(j3("全都看著櫃檯。"));                                                       /* [增] */
}
function couple3(){
  var f=S.flags;dropSel1();
  if(turning3(f)){if(f.tCouple)return;f.tCouple=true;turned3(x3("我們不看。").concat([n2("兩個人轉過去，手牽著手。")]));return}
  if(!f.wrote)tk3("couple",x3("蘇姑娘。妳救我的時候，手很穩。","我不信那是妳想做的。"))();
}
function child3(){
  var f=S.flags;
  if(turning3(f)&&!f.tChild&&useSel("cake3")){take("cake3");f.tChild=true;turned3([n2("它接過一塊糕，另一隻手把眼睛蒙起來。"),[K,"甜。不看。"]]);return}
  dropSel1();if(f.tChild)return;
  if(turning3(f)&&!f.childNo){f.childNo=true;say([[K,"不走。"]]);return}
  say([[K,"給糖。"]]);
}
function jing3(){
  var f=S.flags;dropSel1();
  if(turning3(f)&&!f.tJing){var first=!f.knotOut;f.knotOut=true;renderHotspots();say(j3("我不轉。").concat(first?[n2("他握住她的手腕。袖口露出同心結。")]:[]));return}
  if(!f.writeOn)say(j3("……我在。"));                                                            /* [增] */
}
function knotTie3(){
  var f=S.flags;dropSel1();if(f.tJing)return;f.tJing=true;threadSnd();
  turned3([n2(f.tBlind?"陸景行把同心結的兩頭，各套在兩人的手腕上。":"她把同心結的兩頭，各套在兩人的手腕上。")].concat(w3("你摸得到我。"),j3("……拉一下，我就回頭。"),[n2("他轉過去。")]));
}
function allTurned3(f){return !!(f.tRack&&f.tChild&&f.tCouple&&f.tJing&&f.tBlind)}
function turned3(ls){
  var f=S.flags;renderHotspots();
  if(!allTurned3(f)){say(ls.concat([n2("筆尖抖了一下。",function(){noiseBurst(.05,.1,2600)})]));return}
  say(ls.concat([n2("筆尖抖了一下，又停住。店裡沒有一雙眼睛對著她。",function(){noiseBurst(.05,.1,2600)})],w3("……還有誰在看我？")),function(){if(S.view!=="c3write")enterCloseup("c3write");else renderHotspots()});
}

/* ---------------- 題 10 前半：回來的腳印 ---------------- */
var BACK3=[[48,29.5],[57,37],[53,46.5],[66,54],[62,63.5],[76,71.5]];   /* 朝玩家走來；奇數是左腳 */
function floor3(){
  var f=S.flags;
  if(!f.paperOff){dropSel1();f.paperOff=true;paperSnd();renderHotspots();enterCloseup("c3floor");say(j3("早上看過了。只有出去的。").concat(w3("阿桃看見我，小滿也看見我。","出去了，總要回來。")));return}
  if(S.selected&&S.selected!=="lantern3"&&S.selected!=="shoe3")dropSel1();
  enterCloseup("c3floor");
}
var lamp3=null;   /* 燈的位置：[x%, y%, 放低了沒有]，圖上座標 */
function floorView3(f){
  var h="",seen=f.back||{};
  h+=tg1("floor",50,58,96,56,"地板");   /* 放最底下，才不會蓋住腳印 */
  FOOT3.forEach(function(p,i){h+=ci1(print3(i%2===0,p[2]*.42,i%2?4:-4),p[0],p[1],8.6,10.4,"dry3 flat3")});
  if(lamp3)f.lamp=lamp3;else if(f.lamp&&has("lantern3"))lamp3=f.lamp;   /* 重新整理後，燈還在原來的地方 */
  if(lamp3)h+=ci1('<div class="'+(lamp3[2]?"low3":"high3")+'"></div>',lamp3[2]?lamp3[0]:50,lamp3[2]?lamp3[1]:50,lamp3[2]?58:120,lamp3[2]?30:90,"flat3");
  BACK3.forEach(function(p,i){
    var on=f.backSeen||seen[i],pr=print3(i%2===1,on?.92:0,158);
    h+=tg1("b"+i,p[0],p[1],12,9.4,on?"回來的腳印":"地板",'<div class="dust3">'+pr+"</div>");
  });
  if(lamp3)h+=pc1("lamp",artImg("item_lantern"),lamp3[0]-(lamp3[2]?9:0),lamp3[2]?lamp3[1]+1:22,15,12,"提燈","glow")+(lamp3[2]?"":benchBtn("low","把燈放低",50,78));
  return h;
}
function lampAt3(x,y){
  var f=S.flags,n=0,b=f.back=f.back||{},hit=false;
  lamp3=f.lamp=[Math.max(27,Math.min(88,x)),Math.max(26,Math.min(80,y)),1];
  BACK3.forEach(function(p,i){if(!b[i]&&Math.hypot((p[0]-lamp3[0]),(p[1]-lamp3[1])*1.4)<17){b[i]=true;hit=true}if(b[i])n++});
  if(hit)noiseBurst(.07,.06,3200);
  return n===6;
}
function backSeen3(){
  var f=S.flags;if(f.backSeen)return;f.backSeen=true;successSnd();renderHotspots();
  say([n2("斜斜的光裡，浮出另一排腳印。沒有水，只有細細的紙粉。從門檻，走到她的椅子前。")].concat(j3("……回來的。")));
}
function toPic3(cx,cy){   /* 螢幕上的點 → 圖上座標 */
  var r=$("phone").getBoundingClientRect(),a=picPos(0,0),b=picPos(100,100);
  return [((cx-r.left)/r.width*100-a.x)/(b.x-a.x)*100,((cy-r.top)/r.height*100-a.y)/(b.y-a.y)*100];
}
function floorMount3(box,f){
  onAct(box,"low",function(){lamp3=[50,24,1];lampAt3(40,26);renderCloseupItems()});
  wirePieces(box,function(p,t){
    var i=t.charAt(0)==="b"?+t.slice(1):-1;
    if(p==="lamp"){if(lamp3[2]&&i>=0){if(lampAt3(BACK3[i][0],BACK3[i][1]))backSeen3();renderCloseupItems()}return}
    if(S.selected==="lantern3"&&!f.backSeen){
      if(!lamp3){lamp3=[50,22,0];renderCloseupItems();say([n2("燈還高。只看得到早上那六個乾掉的印子。")]);return}
      if(lamp3[2]&&i>=0){if(lampAt3(BACK3[i][0],BACK3[i][1]))backSeen3();renderCloseupItems()}
      return;
    }
    if(S.selected==="shoe3"){
      if(!f.backSeen||i<0&&f.backSeen){if(f.backSeen)say(miss2("shoe",j3("再看一次。"),j3("早上那六個，左腳都有一塊補丁。")));return}
      if(i%2===0){say(miss2("shoe",j3("再看一次。"),j3("早上那六個，左腳都有一塊補丁。")));return}
      self3();return;
    }
    if(S.selected){nope2();return}
    if(!f.backSeen&&lamp3&&lamp3[2]&&i>=0){if(lampAt3(BACK3[i][0],BACK3[i][1]))backSeen3();renderCloseupItems()}
  },{onMove:function(id,x,y){
    if(id!=="lamp"||!lamp3||!lamp3[2]||f.backSeen)return;
    var q=toPic3(x,y),b=f.back||{},n=Object.keys(b).length;lampAt3(q[0]+9,q[1]-1);
    /* 燈本體跟著光圈一起被擋在畫面裡 */
    var l=box.querySelector('[data-piece="lamp"]'),h=$("phone").getBoundingClientRect(),to=picPos(lamp3[0]-9,lamp3[1]+1);
    if(l){l.style.setProperty("--dx",(to.x-parseFloat(l.style.left))/100*h.width+"px");l.style.setProperty("--dy",(to.y-parseFloat(l.style.top))/100*h.height+"px")}
    var g=box.querySelector(".low3");if(g){var z=fr1(lamp3[0],lamp3[1],58,30);g.parentNode.style.left=z[0]+"%";g.parentNode.style.top=z[1]+"%"}
    if(Object.keys(f.back).length!==n)BACK3.forEach(function(p,i){if(f.back[i]){var e=box.querySelector('[data-target="b'+i+'"] .print3');if(e)e.style.opacity=.92}});
  }});
  /* 放手以後燈留在原地 */
  var l=box.querySelector('[data-piece="lamp"]');
  if(l)l.addEventListener("pointerup",function(){setTimeout(function(){if(S&&S.flags===f&&S.view==="c3floor"&&!S.busy){if(f.back&&Object.keys(f.back).length===6)backSeen3();else if(!l.classList.contains("picked"))renderCloseupItems()}},0)});
}
function self3(){
  var f=S.flags;dropSel1();successSnd();f.selfKnown=true;renderCloseupItems();
  say([n2("少的那一針，和腳印上的缺口疊在一起。")].concat(w3("……這塊補丁，是我自己縫的。"),[n2("她坐到那張椅子上。最後一個腳印，就在她腳邊。")],w3("我睡著以後，自己走出去的。","我摘掉護指套。讓它寫。"),j3("不行。"),w3("不知道它寫什麼，怎麼退？"),[n2("陸景行沒有回答。他把白紙鋪好，磨了墨，用白布把筆擦乾淨，布留在筆旁。")]),function(){
    lamp3=null;f.writeOn=true;S.view=null;S.history=[];hideCloseup();go3("shop");enterCloseup("c3write");
    say([n2("帳頁上，慢慢浮出一個墨字：替。所有人都看著。",function(){f.tiSeen=true;renderCloseupItems();noiseBurst(.3,.06,2400)})].concat(x3("它自己寫的。"),[n2("白紙還是空的。蘇挽月手裡的筆沒有動。"),n2("她轉頭去看小滿。筆尖往下沉了一點，懸在紙上。",function(){nib3("dip3")}),n2("陸景行看過來。筆尖又抬起來。",function(){nib3("")})],j3("……剛才它動了。")),updateObjective);
  });
}

/* ---------------- 題 10 後半：別看它，它才寫 ---------------- */
function nib3(c){var e=$("nib3");if(e)e.className="crop2 soft2 nib3 "+c}
var idle3=null;
function writeView3(f){
  return '<div class="push3" data-push="1" role="button" tabindex="0" aria-label="眼前的畫面"></div>'+crop2("cu_writing",31,51,40,26,"soft2 nib3","nib3")+(f.tiSeen?ci1('<b class="word3">替</b>',34,23,18,12,"flat3"):"")+
    (f.half&&!f.wrote?ci1('<b class="word3 half3">替</b>',62,59,18,12,"flat3"):"")+(f.tBlind?ci1('<div class="gonecloth3"></div>',83,89,34,20,"flat3"):tg1("cloth",81,84.5,28,9,"筆旁的白布"));
}
/* 用手指把整個畫面推開。放開就彈回來，推到底才算 */
function pushLayer3(box,can,done,part){
  var e=box.querySelector("[data-push]"),st=null,bg=$("closeupBg"),it=$("closeupItems");
  function shift(x){bg.style.animation="none";bg.style.transform=x?"translateX("+x+"px)":"";it.style.transform=x?"translateX("+x+"px)":""}
  function end(){if(!st)return;st=null;shift(0)}
  e.addEventListener("pointerdown",function(v){if(!S||S.busy)return;audio();st={x:v.clientX,go:false};try{e.setPointerCapture(v.pointerId)}catch(z){}v.preventDefault()});
  e.addEventListener("pointermove",function(v){
    if(!st||!S||S.busy)return;
    var d=v.clientX-st.x,w=$("phone").clientWidth;
    if(Math.abs(d)<14)return;
    if(!can(Math.abs(d)>w*.12)){if(Math.abs(d)>w*.12)end();else shift(d*.5);return}
    shift(d);if(!st.go){st.go=true;if(part)part()}
    if(Math.abs(d)>w*.4){st=null;shift(0);done()}
  });
  e.addEventListener("pointerup",end);e.addEventListener("pointercancel",end);
  e.addEventListener("keydown",function(v){if(v.key==="Enter"||v.key===" "){v.preventDefault();v.stopPropagation();if(S&&!S.busy&&can(true))done()}});
}
function writeMount3(box,f){
  $("closeupItems").style.transform="";clearTimeout(idle3);
  pushLayer3(box,function(far){
    if(allTurned3(f))return true;
    if(far)say(miss2("push",w3("還沒有。"),w3("還有誰在看我？")));return false;
  },wall3,function(){nib3("dip3");noiseBurst(.14,.1,2600)});
  wirePieces(box,function(p,t){
    dropSel1();if(t!=="cloth"||f.tBlind||!f.tiSeen)return;
    f.tBlind=true;paperSnd();turned3([n2("蘇挽月用右手拿起白布，矇住自己的眼睛。")]);
  });
  /* 都轉開了還停著：筆尖朝畫面外面抬一下 */
  if(allTurned3(f))idle3=setTimeout(function(){if(S&&S.flags===f&&S.view==="c3write"&&!S.busy){nib3("up3");say([n2("筆尖朝著畫面外面，微微抬了一下。")])}},7000);
}
var wallT3=[],wall3s={caps:[],ok:false};
function wall3(){
  var f=S.flags;clearTimeout(idle3);f.wallOn=true;
  S.history.push({scene:S.scene,view:"c3write"});S.view="c3wall";startWall3();showCloseup("c3wall");renderHotspots();
}
function scratch3(n){for(var i=0;i<n;i++)setTimeout(function(){noiseBurst(.24,.1,2700)},i*430)}
function startWall3(){
  var f=S.flags;wallT3.forEach(clearTimeout);wall3s={caps:[],ok:false};
  wallT3=[[700,"沙。沙。沙。",function(){scratch3(3)}],[2900,"停了。"],[4700,"沙。沙。沙。沙。",function(){scratch3(4)}],[7600,"喀。筆擱下了。",function(){noiseBurst(.05,.35,900);tone(210,.12,"triangle",.14)}]].map(function(a,i){
    return setTimeout(function(){
      if(!S||S.flags!==f||S.view!=="c3wall")return;
      wall3s.caps=[a[1]];if(i===3)wall3s.ok=true;if(a[2])a[2]();renderCloseupItems();
    },a[0]);
  });
}
function wallView3(){return '<div class="push3" data-push="1" role="button" tabindex="0" aria-label="牆"></div><div class="caps3" aria-live="polite">'+wall3s.caps.map(function(t){return "<p>"+t+"</p>"}).join("")+"</div>"}
function wallMount3(box){$("closeupItems").style.transform="";pushLayer3(box,function(){return true},function(){goBack()})}
/* 從牆上轉回來 */
function backEarly3(f){
  if(!f.wallOn||S.view==="c3wall")return false;
  f.wallOn=false;wallT3.forEach(clearTimeout);
  if(!wall3s.ok){f.half=true;renderHotspots();say([n2("紙上只有半個字。筆停在那裡。")].concat(miss2("early",w3("再一次。"),w3("剛才停了一下，後來又寫了。"))));return true}
  f.wrote=true;setSceneBg();swap3("c3done");successSnd();
  say([n2("滿滿一張。全部都是同一個字。替。替。替。"),n2("每一筆，都和帳本上那個字一樣。")].concat(x3("它想讓我寫的，就是這個。"),[n2("筆已經擱下，手也收回來了。大家都看著。紙上卻還有很輕的聲音。",function(){scratch3(2)})],w3("景行。筆擱下了，怎麼還在寫？")),updateObjective);
  return true;
}
function doneView3(f){
  var s="",i;for(i=0;i<24;i++)s+="<span>"+(f.noSeen||f.noShow?"<u>不</u>":"<u></u>")+"替</span>";
  return ci1('<b class="word3">替</b>',36,23,18,12,"flat3")+(f.noShow?ci1('<div class="low3"></div>',34,64,90,44,"flat3"):"")+tg1("paper",57,61.5,70,35,"寫滿的紙",'<div class="ti3">'+s+"</div>")+(f.noShow?ci1(artImg("item_lantern"),14,68,17,14):"");
}
function doneMount3(box,f){
  wirePieces(box,function(){
    if(f.noSeen||f.noShow)return;
    if(!useSel("lantern3")){dropSel1();scratch3(1);say([n2("紙上還有很輕的聲音。")]);return}                 /* [增] */
    f.noShow=true;successSnd();renderCloseupItems();
    say([n2("每個「替」的前面，慢慢壓出一個沒有墨的字：不。",function(){scratch3(3)})].concat(j3("我們看著，它也寫。","跟剛才的，不是同一個。","是誰？"),[n2("蘇挽月用右手的指尖，摸過那個「不」。收筆往上挑。")],w3("……我不敢猜。","可是它在幫我們。"),
      [n2("提燈留在桌上。她把鞋穿回腳上，同心結解下來繫回去。陸景行替她把護指套重新戴好。")]),function(){
      take("lantern3");if(has("shoe3"))take("shoe3");f.shoeGot=true;f.noSeen=true;renderProgress();goBack();updateObjective();
    });
  });
}

/* ================= 天井 ================= */
function wrong3(base){
  var f=S.flags;dropSel1();if(f.ringDone)return;
  if(f.askBody&&f.askCoffin){say(miss2("where",w3("不是這裡。"),w3("師傅昨夜回來，借的是誰的身體？")));return}   /* 短句 [增] */
  say(base);
}
function hsYard3(f){
  hs3(77.5,46,"神龕",function(){if(f.noSeen&&!f.ringDone)wrong3(j3("先問清楚。"));else{dropSel1();say(j3("昨夜我們在這裡拜了一拜。"))}},33,34);
  hs3(22,83.4,"水井",function(){
    if(S.selected!=="newCard")dropSel1();
    enterCloseup("c3well");
    if(!f.wellAsk&&!f.retOn&&has("newCard")){f.wellAsk=true;say(c3("能不能把名字洗掉？"))}
  },41,14);
}
var wellFx3=0;
function wellView3(f){
  return ci1('<i class="cloud3 dark3"></i>',57,36,20,17,"flat3")+tg1("water",50,33,72,40,"井水",'<div class="refl3'+(wellFx3===2?" to3":"")+'">'+(wellFx3?artImg("portrait_bai"):"")+artImg("portrait_wanyue")+"</div>")+(wellFx3?ci1(cardFace3(true,"wet3c"),50,66,28,17):"");
}
function wellMount3(box,f){
  wirePieces(box,function(){
    var off=f.writeOn&&!f.noSeen;
    if(S.selected==="newCard"&&!f.wellSeen&&!off){
      dropSel1();wellFx3=1;noiseBurst(.4,.14,800);renderCloseupItems();
      say([n2("墨沒有化開。它順著水紋往上爬，爬到蘇挽月的護指套上，寫成半個「掌」字。"),n2("水面上，白小滿的倒影慢慢換成蘇挽月的臉。",function(){var e=box.querySelector(".refl3");if(e)e.classList.add("to3")})].concat(w3("洗不掉。它認得我。"),j3("帖子拿起來。")),function(){
        wellFx3=0;f.wellSeen=true;swap3("c3hand");setTimeout(function(){if(S&&S.flags===f&&S.view==="c3hand"&&!S.busy)goBack()},2600);
      });return;
    }
    dropSel1();
  });
}

/* ================= 靈堂與題 11：問師傅 ================= */
function hsHall3(f){
  hs3(9,50,"師傅的房門",function(){wrong3(j3("先問清楚。"))},18,42);
  hs3(90,50,"天井的門",function(){dropSel1();go3("courtyard")},17,42);
  hs3(50,45,"棺木",function(){if(f.askBody&&f.askCoffin&&!f.ringDone)wrong3([]);else tk3("coffin",j3("不行。","……師傅不在裡面。"))()},46,9);
  hs3(50,69,"香爐",j3("三炷香。昨夜點的，還沒燒完。"),17,13);
  hs3(34,74.8,"摺好的長衫",function(){dropSel1();altar3("robe")},20,8);
  hs3(66,77,"筊杯",function(){dropSel1();altar3("bue")},16,7);
}
function altar3(w){
  var f=S.flags;if(f.ringDone)return;
  if(!f.noSeen){say(w==="robe"?j3("我的長衫。師傅最後穿的。"):j3("先弄清楚昨夜的事，再來問師傅。"));return}          /* 後者 [增] */
  enterCloseup("c3altar");
}
var Q3=[["burn","帖子燒得掉嗎","rr"],["wash","帖子洗得掉嗎","rr"],["back","帖退得回去嗎","fr",[[W,"退得回去。"]]],["seal","要用印嗎","fr",[[J,"師傅的印。……在哪裡？"]]],["body","印在您身上嗎","fr",[[N,"兩個人看向棺木。"]]],["coffin","印在棺木裡嗎","rr",[[W,"不在棺木裡。"]]],["harm","用印的人，會不會有事","ff",[[W,"他不想說。"]]]];
var RES3={fr:"一平一凸。",rr:"兩凸。",ff:"兩平。"};
function altarView3(f){
  var r=f.bue||"fr",h=tg1("robe",48,54,84,30,"摺好的長衫");
  if(f.robeN===1)h+=crop2("cu_robe",31,46,50,18,"lift2");
  h+=tg1("bue",44,79,34,12,"筊杯",'<div class="bue3 '+(tossing3?"toss3":"")+'">'+artImg(r.charAt(0)==="f"?"scene_bue_flat":"scene_bue_round")+artImg(r.charAt(1)==="f"?"scene_bue_flat":"scene_bue_round")+"</div>");
  h+=tg1("note",78,76.5,17,9,"壓在底下的紙",'<div class="lie3">'+sheet3("#cbb98a")+"</div>");
  if(f.robeN===2&&!f.ringGot)h+=tg1("ring",70,69,15,9,"銅扳指",'<div class="rollin3">'+artImg("item_ring")+"</div>");
  return h;
}
var tossing3=false;
function altarMount3(box,f){
  wirePieces(box,function(p,t){
    dropSel1();
    if(t==="note"){openDoc("d3bue",renderHotspots);return}
    if(t==="ring"){ring3();return}
    if(f.robeN===2)return;
    if(t==="bue"){askList3();return}
    if(!(f.askBody&&f.askCoffin)){say(j3("我的長衫。師傅最後穿的。"));return}
    f.robeN=(f.robeN||0)+1;paperSnd();
    if(f.robeN===1){renderCloseupItems();return}
    showCloseup("c3altar");renderHotspots();dropSnd();say([n2("左邊袖子裡，有東西滾出來，在供桌上轉了兩圈，停住。")]);
  });
}
function askList3(){
  var f=S.flags,a=f.asked=f.asked||{},q=Q3.filter(function(x){return (x[0]!=="body"&&x[0]!=="coffin")||a.seal});
  openModal(modalHead("問師傅","想好一句，再擲。")+q.map(function(x){return '<button class="choice-btn paper-strip" data-q="'+x[0]+'">'+x[1]+"</button>"}).join("")+'<button class="close-btn" id="mClose">先不問</button>');wireClose();
  q.forEach(function(x){$("modalCard").querySelector('[data-q="'+x[0]+'"]').addEventListener("click",function(){clickSnd();closeModal();toss3(x)})});
}
function toss3(x){
  var f=S.flags;S.busy=true;tossing3=true;f.bue=x[2];renderCloseupItems();cupSnd();
  setTimeout(function(){
    if(!S||S.flags!==f)return;
    S.busy=false;tossing3=false;dropSnd();renderCloseupItems();
    var first=!f.asked[x[0]],ls=[n2(RES3[x[2]])];f.asked[x[0]]=true;
    if(first&&x[3])ls=ls.concat(x[3]);
    if(x[0]==="body")f.askBody=true;if(x[0]==="coffin")f.askCoffin=true;
    if(f.askBody&&f.askCoffin&&!f.askBoth){f.askBoth=true;ls=ls.concat(w3("在他身上，不在裡面？"))}
    say(ls);
  },1100);
}
function ring3(){
  var f=S.flags;if(f.ringGot)return;f.ringGot=true;renderCloseupItems();
  pick3("ring",1,70,69,ringTalk3);
}
function ringTalk3(){
  var f=S.flags;
  blackSay([["","昨夜的天井一閃而過。師傅慢慢拜下去。","court3",{lock:900}]],function(){
    say([n2("扳指裡，傳出師傅的聲音。"),[G+"（扳指裡）","莫簽名。退帖。"],[G+"（扳指裡）","帳，別接。"],n2("陸景行自己拿起筊杯。")].concat(j3("師傅。用這個印的人，會不會有事？"),[n2("兩平。",function(){f.bue="ff";cupSnd();renderCloseupItems()}),n2("他撿起來，再擲。還是兩平。",cupSnd)],j3("他不答。"),w3("他答了。"),[n2("香斷了。",crackSnd)]),function(){
      f.ringDone=true;renderProgress();if(S.view)goBack();updateObjective();
    });
  });
}

/* ================= 題 12：退帖 ================= */
var WHO3=[[X],[X],[X,C],[C],[J],[J,W],[W]],FACE3=[[X,"portrait_bai"],[C,"portrait_cheng"],[J,"portrait_jingxing"],[W,"portrait_wanyue"]];
function face3(k,cls){return '<div class="face3 '+(cls||"")+'"><i style="background-position:50% '+(k===C||k===J?14:23)+'%;background-image:url('+art(FACE3.filter(function(a){return a[0]===k})[0][1])+')"></i><b>'+k.slice(1)+"</b></div>"}
function faces3(y){return FACE3.map(function(a,i){return pc1(a[0],face3(a[0]),20+i*20,y,17,10.6,a[0])}).join("")}
function ret3(){
  var f=S.flags;if(f.retDone)return;
  if(S.selected&&S.selected!=="newCard"&&S.selected!=="ring")dropSel1();
  enterCloseup(f.ringHand?"c3seal":"c3ret");
}
var BRUSH3=brushSvg("#b3241c",false);
function retView3(f){
  var r=f.rs||0,h=ci1('<div class="plank3"></div>',50,23.4,96,8),p=f.pole||{};
  [1,2].forEach(function(i){if((f.adv||0)>0)h+=ci1('<div class="come3" style="transform:scale('+(.7+f.adv*.14)+')'+(i>1?" scaleX(-1)":"")+'">'+artImg("scene_bearer")+"</div>",i===1?13:87,55,18,32,"flat3")});
  if(r<2)h+=tg1("veil",24,21.5,19,8.4,"紅蓋頭",artImg("item_veil"));
  h+=tg1("brush",50,21.5,16,8.6,"硃砂筆",'<img src="'+BRUSH3+'" alt="">')+tg1("book",77,21.8,21,7.6,"帳本",'<svg viewBox="0 0 120 60"><path d="M6 18L60 10L114 18V50L60 44L6 50Z" fill="#cbb586" stroke="#3a2a14" stroke-width="4"/><path d="M60 10V44M18 24H50M18 32H48M70 24H104" stroke="#3a2a14" stroke-width="2.4"/></svg>');
  if(r===0)h+=tg1("curtain",51,63,46,34,"轎簾");
  else{
    h+=tg1("seat",51,64,40,28,"轎子裡面");
    if(r>=2)h+=ci1(artImg("item_veil"),51,69,24,10,"flat3");
    if(r>=4)h+=ci1(CARD_SMALL,51,66.4,17,6,"flat3");
  }
  h+=tg1("door",51,35,56,9,"轎門")+tg1("poleL",18,68.5,18,11,"左邊的轎槓",p.L?face3(p.L,"small3"):"")+tg1("poleR",83,68.5,18,11,"右邊的轎槓",p.R?face3(p.R,"small3"):"");
  return h+faces3(83);
}
function wrongRet3(type,who,pre){
  var f=S.flags,m=f.miss=f.miss||{};m.ret=(m.ret||0)+1;gong();
  var ls=pre||[];
  if((f.adv||0)<3){f.adv=(f.adv||0)+1;ls=ls.concat([n2("鑼聲近一點。所有紙人往前一步。")])}
  ls=ls.concat(m.ret%3?(type==="who"?[[who,"不成。"]]:pre&&type!=="side"&&type!=="word"?[]:w3("不成。")):{order:w3("接人，是一步一步來的。退呢？"),who:j3("紅紙上寫了，哪一步是誰做的。"),two:x3("各寫各的。"),side:c3("紅紙上，新娘是站哪一邊？"),word:w3("剛才那張白紙上，不只一個字。"),seal:w3("誰出的帖，誰收回去。")}[type]);
  renderCloseupItems();say(ls);
}
function retMount3(box,f){
  wirePieces(box,function(p,t){
    var r=f.rs||0,k={curtain:0,veil:1,brush:2,door:4,poleL:5,poleR:5,book:6}[t];
    if(t==="seat"){
      if(S.selected==="newCard")k=3;
      else if(p===J&&r===4)k=4;                       /* 敲轎子哪裡都算敲轎門 */
      else if(p===X&&r===1)k=1;
      else{if(p&&r===3)say(w3("帖子呢？"));return}                                                  /* [增] */
    }
    if(t==="book"&&S.selected!=="ring"){if(p&&r===6)say(w3("要用印。"));else if(p)judgeRet3(6,p,t);return}          /* [增] */
    if(!p){if(k<r)return;say(w3("誰來？"));return}                                                /* [增] */
    judgeRet3(k,p,t);
  });
}
function judgeRet3(k,who,t){
  var f=S.flags,r=f.rs||0;
  if(k<r)return;
  if(k>r){wrongRet3("order",who);return}
  if(k!==6||who!==J){if(WHO3[k].indexOf(who)<0){wrongRet3(k===6?"seal":"who",who);return}}
  if(k===0){f.rs=1;paperSnd();showCloseup("c3ret");renderHotspots();say([n2("轎裡沒有人。坐墊上有一個凹下去的印子，慢慢彈回來。")].concat(x3("空的。","就讓它空著。")));return}
  if(k===1){f.rs=2;paperSnd();renderHotspots();say([n2("她把紅蓋頭摺好，放在坐墊上。")].concat(c3("妳繡了半年。"),x3("再繡就有了。")));return}
  if(k===2){f.signer=who;enterCloseup("c3sign");return}
  if(k===3){take("newCard");f.rs=4;paperSnd();renderHotspots();say([n2("帖子放在蓋頭上面。")].concat(c3("這門親事，我們自己定。")));return}
  if(k===4){
    say([n2("鑼聲停了。")],function(){
      S.busy=true;knock(3);
      setTimeout(function(){
        if(!S||S.flags!==f)return;S.busy=false;f.rs=5;renderHotspots();
        say([n2("叩。叩。叩。"),n2("轎裡很安靜。"),n2("過了一會兒，裡面也敲了一下。叩。",function(){setTimeout(knockHit,350)}),n2("白小滿抓住程硯秋的袖子。")].concat(j3("（很輕）不許應。")));
      },2600);
    });return;
  }
  if(k===5){
    var q=f.pole=f.pole||{},s=t==="poleL"?"L":"R",o=s==="L"?"R":"L";
    if(q[o]===who){say([n2("轎子原地轉了半圈，又轉回來。",creakSnd)].concat(j3("一個人推不動。")));return}
    q[s]=who;clickSnd();renderCloseupItems();if(!q.L||!q.R)return;
    f.rs=6;creakSnd();
    say(w3("一起。").concat(j3("一起。"),[n2("轎子一寸一寸往後退，停在櫃檯前。轎門正對著攤開的帳本。",creakSnd),n2("鑼聲又響起來，就在門外。",gong)]),renderHotspots);return;
  }
  if(who===J){wrongRet3("seal",who,[n2("陸景行剛伸手，帳頁上的墨就縮了一下。")]);return}                  /* [增] */
  dropSel1();
  say([n2("陸景行先伸手，拿走了扳指。")].concat(j3("我也是徒弟。我來蓋。"),w3("你又在替我。"),[n2("他的手停住。")],j3("師傅叫妳別接帳。"),w3("我沒有要接。","我只是把我送出去的東西，收回來。"),j3("蓋下去，它會怎麼算？"),w3("不知道。")),function(){
    blackSay([["","很久。","seal3",{lock:1200}],["","他把扳指放進她手心，握住她的左手。","seal3"],[J,"妳的手，我來護。","seal3"],[J,"妳的名字，我不替妳簽。","seal3"],[J,"我站旁邊。","seal3"]],function(){f.ringHand=true;S.selected=null;renderInv();swap3("c3seal")});
  });
}
/* 帖背：左右各一塊空白 */
function signView3(f){
  var g=f.sg=f.sg||{};
  function side(k){var w=k==="R"?X:C;return g[w]?'<b class="redword3">'+(k==="R"?"不":"替")+"</b>":'<span class="blank3"></span>'}
  return ci1('<div class="back3"></div>',50,39,78,36)+tg1("L",32,39,29,28,"帖背左邊",side("L"))+tg1("R",68,39,29,28,"帖背右邊",side("R"))+
    [["no","不"],["ti","替"],["name","自己的名字"]].map(function(a,i){return pc1(a[0],'<div class="slipw3 pick3w"><b'+(i===2?' class="sm3"':"")+">"+a[1]+"</b></div>",23+i*27,66.5,22,9,a[1],"glow")}).join("")+
    FACE3.map(function(a,i){return tg1("f"+i,20+i*20,81.5,17,10.6,a[0],face3(a[0],f.signer===a[0]?"on3":""))}).join("");
}
function signMount3(box,f){
  wirePieces(box,function(p,t){
    dropSel1();
    if(t.charAt(0)==="f"){f.signer=FACE3[+t.charAt(1)][0];renderCloseupItems();return}
    if(!p)return;
    var g=f.sg,who=f.signer,sideW=t==="R"?X:C;
    if(who!==X&&who!==C){wrongRet3("who",who);return}
    if(p==="name"){wrongRet3("word",who,[n2("名字寫到第一筆，墨就往下滲。")].concat(j3("停。"),[n2("那一筆自己褪掉。")]));return}
    if(g[who]){if(g[X]&&g[C])return;wrongRet3("two",who,[n2("第二個字寫下去，變成名字的第一筆，又褪掉。")].concat(x3("……不成。")));return}
    if(g[sideW])return;
    if(who!==sideW){wrongRet3("side",who,[n2("字褪掉了。")]);return}
    if(p!==(who===X?"no":"ti")){wrongRet3("word",who,[n2("字褪掉了。")]);return}
    g[who]=true;successSnd();noiseBurst(.25,.08,2400);renderCloseupItems();
    var ls=who===X?x3("我昨夜填的，不算。"):c3("我今早想簽的，也不算。");
    if(!(g[X]&&g[C])){say(ls);return}
    say(ls.concat([n2("兩個字並在一起。墨乾了，沒有褪。")],c3("我一直以為，肯替她死，才算對得起她。"),w3("替死聽起來深情。活下來陪她，才難。"),[n2("陸景行看了她一眼。")],c3("……我學。")),function(){f.rs=3;goBack()});
  });
}
function sealView3(f){
  return ci1('<div class="vtext name3">陸景行</div>',38,43,14,30)+ci1('<svg viewBox="0 0 100 40"><path d="M10 22Q46 12 88 16Q92 20 86 24Q46 22 14 30Z" fill="#1b110a"/></svg>',22,33,17,9)+
    tg1("page",73,50,40,44,"攤開的帳頁",f.sealed?'<div class="bigseal3">生</div>':"")+(f.sealed?"":ci1(hand2("L",false,true),73,78,26,18,"flat3")+ci1(artImg("item_ring"),66,72,11,7,"flat3"));
}
function sealMount3(box,f){
  wirePieces(box,function(p,t){
    if(f.sealed)return;dropSel1();f.sealed=true;autosave(true);knockHit();successSnd();renderCloseupItems();
    say([n2("她把扳指按下去。"),n2("一枚圓印。中間一個「生」字。")],function(){
      blackSay([["","轎裡的帖子，字一個一個褪掉。空轎縮小，縮成一張薄薄的紅紙，飄進帳頁裡。","fold3",{snd:paperSnd,lock:900}],["","帳本合上了。","fold3"],["","鑼聲沒有了。紙人都退回架子邊。","fold3"],[N,"兩個人，都活著。","fold3",{lock:700}]],function(){
        if(has("ring"))take("ring");f.retDone=true;f.adv=0;renderProgress();farewell3();
      });
    });
  });
}

/* ================= 尾聲與結尾 ================= */
function farewell3(){
  var f=S.flags;S.view=null;S.history=[];hideCloseup();go3("shop");
  say([n2("程硯秋和白小滿站在門口。")].concat(c3("明日成親，請你們來喝喜酒。"),x3("蓋頭沒了，我拿紅布先頂著。日子不改。"),w3("日子不改，就對了。"),j3("喜酒我們去。茶，我不泡。"),c3("顧師傅那一桌，我還是留著。"),[n2("陸景行點了點頭。"),n2("門關上。霧散了，中秋的月亮這時才出來。",doorOpenSnd)]),function(){
    f.bye=true;S.history=[];if(has("cake3"))take("cake3",S.inv.cake3);renderHotspots();updateObjective();
  });
}
function cake3(){
  dropSel1();
  blackSay([["","櫃檯上剩一塊桂花糕，已經涼了。","cake3"],[J,"……只剩一塊。","cake3"],[W,"我吃不下。","cake3"],["","陸景行把糕掰成兩半，大的那一半推給她。","cake3"],[J,"我看過妳的信了。","cake3"],["","她低下頭笑，沒有說話。","cake3"],["","兩個人坐在櫃檯邊，慢慢吃完。","cake3",{lock:900}]],ending3);
}
/* 結尾時帳頁上寫到哪裡：0 只有那一橫、1 蘇、2 蘇挽月、3 加上掌櫃 */
function ledInk3(n){
  var o=[['<div class="vtext name3">陸景行</div>',38,43,14,30]];
  o.push(n?['<div class="vtext name3 col3">'+(n>1?"蘇挽月":"蘇")+"</div>",22,49,12,42]:['<svg viewBox="0 0 100 40"><path d="M10 22Q46 12 88 16Q92 20 86 24Q46 22 14 30Z" fill="#1b110a"/></svg>',22,33,17,9]);
  if(n>2)o.push(['<div class="vtext name3 col3 sub3">生記紙舖　掌櫃</div>',12.5,49,8,42]);
  return o;
}
var GUARDINK3=[['<b class="zhang3 all3">掌櫃</b>',32.6,42,8,10]];
/* 第一頁的見證人。3：名冊、藥方、喜帖的字疊上去；4：疊好了；5：墨暈開 */
function WIT3(n){
  var o=[['<div class="wit3'+(n?"":" faded3")+'">見證人　'+hw3("q","沈青蘅")+"</div>",15,47,12,42]];
  if(n===3)[["名冊",62],["藥方",74],["喜帖",86]].forEach(function(a,i){o.push(['<div class="wit3 fly3" style="animation-delay:'+(.3+i*.9)+'s"><small>'+a[0]+"</small>"+hw3("q",["桂花","青蘅","程硯秋"][i])+"</div>",a[1],46,11,40])});
  if(n===5)o.push(['<i class="tear3"></i>',22,49,11,7]);
  return o;
}
function ending3(){
  var f=S.flags;
  blackSay([["","帳本自己翻開，翻到最後一頁。那一橫，慢慢寫下去。","led3",{snd:paperSnd,over:ledInk3(0)}],["","蘇。","led3",{lock:900,over:ledInk3(1)}],["","蘇挽月。","led3",{lock:900,over:ledInk3(2)}],["","下面一行小字：生記紙舖，掌櫃。","led3",{over:ledInk3(3)}],
    ["",f.wellSeen?"護指套上，半個「掌」字補全，旁邊再浮出一個「櫃」。":"護指套上，也浮出兩個字：掌櫃。","guard3",{over:GUARDINK3}],[W,"……出帖的是掌櫃，收帖的也是掌櫃。","guard3",{over:GUARDINK3}],[J,"師傅不肯答的，就是這個。","guard3",{over:GUARDINK3}],[J,"寫了不算。妳沒答應。","guard3",{over:GUARDINK3}],
    ["","所有紙人轉向她，慢慢低下頭。","bow",{lock:1500,snd:function(){windGust(2)}}],[K,"掌櫃。","bow"],[K,"給糖，不給命。","bow"],[J,"店可以關。師傅說的。","bow"],[W,"店可以關。帳，關不掉。","bow"],["","她看著自己的名字，沒有伸手去碰。","led3",{over:ledInk3(3)}],[W,"景行。那張契，裁掉的是誰的名字？","led3",{over:ledInk3(3)}],
    ["","帳本往前翻。一頁，一頁，越翻越快，停在第一頁。","led3",{over:[],snd:function(){[0,260,480,660,800].forEach(function(t){setTimeout(paperSnd,t)})},lock:1200}],["","頁邊有一行褪色的字，工整，收筆往上挑。","led3",{over:WIT3(0)}],["","見證人，沈青蘅。","led3",{lock:900,over:WIT3(0)}],["","名冊。藥方。喜帖。三樣東西的字，一樣一樣疊上去。","led3",{over:WIT3(3)}],[W,"……娘。","led3",{over:WIT3(4)}],
    [N,"沈青蘅。蘇挽月的母親。",null],[N,"二十年前，她先簽了名。",null],["","鑼聲一聲，很遠。沈青蘅的名字旁，墨慢慢暈開，像一滴淚。","led3",{snd:gong,lock:1600,over:WIT3(5)}],[N,"〈新帖〉完。",null]],endChapter);
}

/* ================= 登記 ================= */
function handView3(f){return f.wellSeen?ci1('<b class="zhang3">掌</b>',33,42.5,9,7,"flat3"):""}
CHAPTERS[3]={
  label:"第三章〈新帖〉",title:"〈新帖〉",endSub:"第 三 章 完",endHtml:'<div class="end-names">見證人　沈青蘅</div>',
  endText:"帖子退回去了。<br>兩個人，都活著。<br>帳本，卻寫完了。",
  progress:["往外走的腳印","帳頁的壓痕","護住紙指","誰填的名字","繡繃背面","孩子們的畫","哪一件是她","解嫁衣","紙轎倒退","別看它，它才寫","問師傅","退帖"].map(function(t,i){return "謎題 "+(i+1)+"・"+t}),
  done:function(f){return ["paperOn","rosterDone","guardDone","cardDone","msgRead","drawTaken","found","freed","laneDone","noSeen","ringDone","retDone"].map(function(k){return !!f[k]})},
  current:current3,goal:goal3,itemHints:itemHints3,
  bg:bg3,tint:tint3,entered:entered3,rise:rise3,sceneItems:items3,hotspots:hotspots3,
  viewAlias:function(v,f){
    if(v==="c3hoop")return f.hoopBack?"hoopB":v;
    if(v==="c3altar")return f.robeN===2?"altarB":v;
    if(v==="c3ret")return f.rs?"retB":v;
    return v;
  },
  /* 過場演到一半關掉：從那一段的開頭接著演 */
  resume:function(f){
    if(S.view==="c3wall")startWall3();
    else if(f.footOk&&f.tasselGot&&!f.paperOn){f.paperOn=true;if(S.view)goBack();renderHotspots();renderProgress()}
    else if(f.laneDone&&!f.shopNight)walkHome3();
    else if(f.ringGot&&!f.ringDone){if(!has("ring"))give("ring",1);ringTalk3()}
    else if(f.sealed&&!f.bye){if(has("ring"))take("ring");f.retDone=true;farewell3()}
  },
  views:{
    hoopB:{art:"cu_hoop_back"},altarB:{art:"cu_robe_open"},retB:{art:"cu_sedan_open"},
    c3foot:{art:"cu_threshold",html:footView3,mount:footMount3},
    c3ledger:{art:"cu_ledger",html:ledgerView3,mount:ledgerMount3},
    c3roster:{art:"cu_ledger",html:rosterView3,mount:rosterMount3},
    c3table:{art:"cu_workbench",html:tableView3,mount:tableMount3},
    c3hand:{art:"cu_hand_guard",html:handView3},
    c3door:{art:"cu_cheng_door",html:doorView3,mount:doorMount3},
    c3mirror:{art:"cu_study_mirror",html:mirrorView3,mount:mirrorMount3},
    c3hoop:{art:"cu_hoop_pair",html:hoopView3,mount:hoopMount3},
    c3draw:{art:"bg_school",html:drawView3,mount:drawMount3},
    c3threads:{art:"cu_threads",html:threadsView3,mount:threadsMount3},
    c3gown:{art:"cu_gown_shut",html:gownView3,mount:gownMount3},
    c3found:{art:"cu_gown_found",html:function(){return ""}},
    c3untie:{art:"cu_gown_found",html:untieView3,mount:untieMount3},
    c3lane:{art:"bg_backlane",html:laneView3,mount:laneMount3},
    c3floor:{art:"cu_threshold",html:floorView3,mount:floorMount3},
    c3write:{art:"cu_writing",html:writeView3,mount:writeMount3},
    c3wall:{art:"cu_wall",html:wallView3,mount:wallMount3},
    c3done:{art:"cu_writing_done",html:doneView3,mount:doneMount3},
    c3well:{art:"cu_well",html:wellView3,mount:wellMount3},
    c3altar:{art:"cu_robe",html:altarView3,mount:altarMount3},
    c3ret:{art:"cu_sedan_shut",html:retView3,mount:retMount3},
    c3sign:{art:"cu_desk",html:signView3,mount:signMount3},
    c3seal:{art:"cu_ledger",html:sealView3,mount:sealMount3}
  },
  start:function(skip){
    S.pov="wanyue";S.flags.r5=true;fall3=lamp3=null;wellFx3=0;go3("shop");
    if(skip)return;
    blackSay([[N,"民國二十三年，九月廿三。","dawn"],[N,"頭七夜過了。門外，剛剛有人敲了三下。","dawn"],[W,"景行。我的手，什麼時候沾的墨？","dawn"],["","她攤開左手。紙做的小指尖，黑了一小點。","dawn"],[J,"妳剛才沒碰帳本。","dawn"],[W,"我知道。我一直捧著杯子。","dawn"],
      ["","陸景行放下杯子，走過去，拉開門。","dawn",{snd:doorOpenSnd}],["","門外只有霧。",null],[N,"門外沒有人。",null],[N,"腳印，卻在門裡。",null]],renderHotspots);
  }
};
/* ---------------- 測試捷徑（網址加 #test） ---------------- */
var CH3_STEPS=[["footSeen","footOk","tasselOut","tasselGot","footDone","paperOn"],["dent","charGot","rubA","rubB","rubC","rubAll","rosterDone","doc_d3roster","doc_d3wed"],["sleeveCut","scrapTried","guardDone","crossIn","doc_d3manual"],["ataoMet","chengIn","mirSeen","mirOpen","cardSeen","cardMir","mG","mB","cardDone","doc_d3card","doc_d3back","doc_d3dowry","doc_d3rite"],["hoopSeen","hoopBack","hoopBackSeen","embIn","scisGot","msgRead","veilTaken"],
  ["schoolIn","drawSeen","planSeen","drawOrder","drawTaken","peek"],["spool","keyGot","backOpen","backIn","found"],["untieSeen","freed"],["laneIn","laneNear","laneSeen","pinned","tasselTied","laneDone","night","homeIn","shopNight","shoesOff"],["paperOff","backSeen","selfKnown","shoeGot","writeOn","tiSeen","tRack","tChild","tCouple","knotOut","tJing","tBlind","wrote","noShow","noSeen"],["hallIn3","askBody","askCoffin","askBoth","ringGot","ringDone"]];
function jumpCh3(n,scene,inv,extra){
  startChapter(3,true);var f=S.flags;
  CH3_STEPS.slice(0,n).forEach(function(a){a.forEach(function(k){f[k]=true})});
  if(n>4)f.thR=f.thG=2;if(n>5)f.dr=[0,1,2,3,4];if(n>7)f.cuts={L:1,R:1,W:1,C:1};if(n>8)f.bear=[0,1,2,3];if(n>8)f.walk=3;if(n>10){f.robeN=2;f.asked={seal:true}}
  S.inv=inv||{};if(extra)extra(f);renderInv();renderProgress();go3(scene);
}
var CH3_JUMPS=[
  ["第三章・開頭",function(){startChapter(3)}],
  ["第三章・題1 腳印",function(){jumpCh3(0,"shop")}],
  ["題2 帳頁壓痕",function(){jumpCh3(1,"front",{tassel:1})}],
  ["題3 護住紙指",function(){jumpCh3(2,"shop",{tassel:1})}],
  ["第三章・街口",function(){jumpCh3(3,"cross",{tassel:1})}],
  ["題4 誰填的名字",function(){jumpCh3(3,"study",{tassel:1},function(f){f.chengIn=true})}],
  ["題5 繡繃背面",function(){jumpCh3(4,"study",{tassel:1,newCard:1})}],
  ["題6 孩子們的畫",function(){jumpCh3(5,"school",{tassel:1,newCard:1,embScissors:1})}],
  ["題7 哪一件是她",function(){jumpCh3(6,"back",{tassel:1,newCard:1,embScissors:1,drawings:1},function(f){f.spool=f.keyGot=f.backOpen=true})}],
  ["題8 解嫁衣",function(){jumpCh3(7,"back",{tassel:1,newCard:1,embScissors:1,drawings:1})}],
  ["題9 紙轎倒退",function(){jumpCh3(8,"lane",{tassel:1,newCard:1,drawings:1})}],
  ["第三章・是妳",function(){jumpCh3(8,"lane",{newCard:1},function(f){f.laneIn=f.laneNear=f.pinned=f.tasselTied=f.laneDone=true});walkHome3()}],
  ["題10 別看它",function(){jumpCh3(9,"shop",{newCard:1,lantern3:1,cake3:2})}],
  ["題10 讓它寫",function(){jumpCh3(9,"shop",{newCard:1,lantern3:1,cake3:2,shoe3:1},function(f){["paperOff","backSeen","selfKnown","shoeGot","writeOn","tiSeen"].forEach(function(k){f[k]=true})})}],
  ["題11 問師傅",function(){jumpCh3(10,"hall",{newCard:1,cake3:1})}],
  ["題12 退帖",function(){jumpCh3(11,"shop",{newCard:1,cake3:1,ring:1})}],
  ["第三章・結尾",function(){jumpCh3(11,"shop",{cake3:1},function(f){f.retOn=f.sealed=f.retDone=true});farewell3()}]
];
