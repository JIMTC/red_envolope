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
    h+=si3('<b class="notice3">明日喜事<br>歇業三日</b>',53,30,10,11)+si3(BOOK3,40,65.4,14,4);
    if(!f.scisGot)h+=si3(artImg("item_embroidery_scissors"),22,68,16,7.6,"bright3"+(f.hoopBackSeen?" take":""));
    else h+=si3('<i class="ringmark3"></i>',22,68.4,9,2.6,"flat3");
    if(f.hoopAt==="emb")h+=si3(HOOPIMG3,55,66.6,17,8.6,f.msgRead?"":"take");
    if(f.chengIn)h+=si3('<div class="lie3">'+sheet3("#cbbb90")+"</div>",74,61.8,9,3);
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
/* 顏料桌上那枝筆：每少一雙眼睛，筆尖就往紙上低一點，影子跟著變深 */
function eyes3(f){return ["tRack","tChild","tCouple","tJing","tBlind"].filter(function(k){return f[k]}).length}
function pen3(f){
  var n=f.wrote?6:eyes3(f),y=f.wrote?0:-(5-n)*7,down=f.wrote;
  return '<svg viewBox="0 -40 120 130" aria-hidden="true"><ellipse cx="'+(50-n)+'" cy="80" rx="'+(30-n*3)+'" ry="'+(6-n*.5)+'" fill="#120a05" opacity="'+(.18+n*.11)+'"/>'+
    '<g transform="'+(down?"translate(8 52) rotate(62 40 30)":"translate(0 "+y+")")+'"><path d="M46 62L92 -24" stroke="#1a0f08" stroke-width="9" stroke-linecap="round"/><path d="M47 60L91 -22" stroke="#8d5a2c" stroke-width="5" stroke-linecap="round"/><path d="M40 78L41 62L51 66Z" fill="#0c0705" stroke="#cdb98a" stroke-width="1"/></g></svg>';
}
function nightItems3(f){
  if(!f.night)return "";
  var h="",turned=!f.wrote;
  if(!f.retDone)h+=si3(artImg("scene_sedan_front"),51,54,36,17.8,"figure");
  if(f.shoesOff&&!f.shoeGot)h+=si3(artImg("scene_shoes"),80,61,9,4.6,f.backSeen?"take":"");
  if(f.bye)return h+si3(artImg("item_cake"),18,46.8,9,5,"take");
  if(f.writeOn&&!f.noSeen)h+=si3(pen3(f),30,71.5,15,11,"flat3");
  h+=si3(artImg(f.tCouple&&turned?"scene_couple_back":"scene_couple"),86,79,26,30.3,"figure");
  h+=si3(artImg(f.tJing&&turned?"scene_jingxing_back":"scene_jingxing"),65.5,79,17.5,30.3,"figure");
  h+=si3(artImg(f.tChild&&turned?"scene_child_cover":"scene_child"),48.5,80,10.5,15.6,"figure");
  if(f.knotOut&&!f.tJing)h+=si3(artImg("item_full_knot"),58.8,80,7,4.4,"take");
  return h;
}

/* ---------------- 進場 ---------------- */
function entered3b(f,s,once){
  if(s==="back"&&!f.freed&&once("backIn",tale3("back",{"領口，停住了":function(){hush3(true)},"又開始起伏":function(){hush3(false)}})))return;
  if(s==="lane"&&!f.laneDone&&!f.laneIn){
    f.laneIn=true;
    say(tale3("lane",{"轎子近了一步":function(){f.laneNear=true;knockHit();renderSceneItems()}}),renderHotspots);return;
  }
  if(!f.night)return;
  if(s==="shop"&&f.homeIn&&!f.shopNight){
    f.shopNight=true;
    say(tale3("home",{"把鞋脫了":function(){f.shoesOff=true;renderSceneItems()},"開了一條縫":creakSnd}),renderHotspots);return;
  }
  if(s==="hall"&&f.noSeen&&once("hallIn3",tale3("hall",{"翻了一面":cupSnd})))return;
  if(s==="shop"&&f.ringDone&&!f.retOn){
    f.retOn=true;f.rs=0;
    say(tale3("ret",{"七點三刻":function(){tone(330,1.6,"sine",.16,326)},"鑼聲從很遠":gong,"從裡面鼓了一下":function(){noiseBurst(.4,.08,500)}}),updateObjective);
  }
}

/* 嫁衣一起停下呼吸，再一起開始 */
function hush3(on){Array.prototype.forEach.call(document.querySelectorAll(".breath3,.breath3 img"),function(e){e.style.animationPlayState=on?"paused":""})}
/* 先讓畫面演完，再說話，才不會被人物擋住 */
function after3(ms,fn){var f=S.flags;S.busy=true;setTimeout(function(){if(!S||S.flags!==f)return;S.busy=false;fn()},ms)}
/* 整張近照動一下 */
function shot3(cls){var c=$("closeup");c.classList.remove(cls);void c.offsetWidth;c.classList.add(cls)}

/* ---------------- 熱區 ---------------- */
function hs3b(f,s){({emb:hsEmb3,back:hsBack3,lane:hsLane3,hall:hsHall3,courtyard:hsYard3})[s](f)}
function hsEmb3(f){
  hs3(39.5,65.4,"派工簿",doc3("d3work",function(){say(tale3("work"))}),13,7);
  /* 先逛繡坊的人也能先借走 */
  if(!f.scisGot)hs3(21,68,"櫃檯上的繡剪",function(){
    dropSel1();f.scisGot=true;renderHotspots();pick3("embScissors",1,22,68,function(){say(tale3(f.hoopBackSeen?"scisGet":"scis"))});
  },19,8.4);
  if(f.hoopAt==="emb")hs3(55,66.6,"繡繃",hoop3,17,9);
  if(f.chengIn)hs3(74,61.6,"嫁妝單子的副聯",doc3("d3dowry"),13,6);
  if(!f.keyGot)hs3(24,33,"繡線櫃",function(){dropSel1();if(!f.msgRead){say(seenT3("threads"));return}enterCloseup("c3threads")},40,38);
  hs3(53,30,"紅紙",[n2("明日喜事，歇業三日。")],12,13);
  hs3(68,38,"後間的門",function(){
    if(f.backOpen){dropSel1();go3("back");return}
    if(useSel("backKey")){take("backKey");f.backOpen=true;noiseBurst(.08,.3,1900);setTimeout(doorOpenSnd,260);renderProgress();go3("back");return}
    dropSel1();say(seenT3("backDoor",{"沙沙的":function(){noiseBurst(.5,.05,1400)}}));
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
    if(t==="s41"){f.spool=true;drawerSnd();renderCloseupItems();say(tale3("key"));return}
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
    if(f.found&&i!==1)return;
    hs3(GX3[i],62,["左邊","中間","右邊"][i]+"的嫁衣",function(){
      if(S.selected&&S.selected!=="embScissors")dropSel1();
      if(f.found){if(i===1)untie3();return}
      f.at=i;enterCloseup("c3gown");
    },24,31);
  });
  hs3(15,f.freed?69:78,"繡架",tell3("frame"),f.freed?24:26,11);   /* 疊在嫁衣上面，窄螢幕才點得到 */
}
function gownView3(f){
  var m=f.at===2,x=function(v){return m?100-v:v},h="";
  if(f.at===0)h+=ci1('<i class="bead3"></i>',36.8,53.6,1.7,.95,"flat3")+ci1('<i class="bead3"></i>',63.4,53.6,1.7,.95,"flat3");
  return h+tg1("eyes",50,55,46,9,"鴛鴦的眼睛")+tg1("flower",50,72,70,18,"衣上的花樣")+tg1("hem",x(17),48,14,20,"收邊")+tg1("lapel",x(33),33,24,8,"襟口")+tg1("button",50,27,18,7,"第一顆盤扣");
}
/* 錯的那一件，哪裡不合：左邊點了眼，右邊襟口反了 */
function gownWrong3(i,cb){
  var q=i===0?[37,53.6,4.2]:[33,31.5,3];
  zoom3(zoomArt3("cu_gown_shut",q[0],q[1],q[2],i===2,i===0?'<i class="eye3"></i>':""),"sq","",cb);
}
function gownMount3(box,f){
  $("closeupBg").classList.toggle("flip3",f.at===2);
  wirePieces(box,function(p,t){
    if(t==="button"&&S.selected==="embScissors"){cutGown3(f.at);return}
    dropSel1();
    var i=f.at,q={eyes:[37,53.6,4.2],flower:[50,70,1.9],hem:[15,47,3.6],lapel:[33,31.5,3],button:[50,27,3.8]}[t];
    var dot=t==="eyes"&&i===0,roll=dot&&!f.eyeSeen;if(dot)f.eyeSeen=true;
    zoom3(zoomArt3("cu_gown_shut",q[0],q[1],q[2],i===2,dot?'<i class="eye3'+(roll?" roll3":"")+'"></i>':""),"sq","",function(){
      if(roll){say([n2("那隻眼睛轉了一下。手不由得往回一縮。")]);return}
      if(i===2&&(t==="lapel"||t==="hem")&&!f.leftSeen){f.leftSeen=true;say(w3("這是給死人穿的襟。"))}
    });
  });
}
function cutGown3(i){
  var f=S.flags;noiseBurst(.05,.2,3000);dropSel1();
  if(i===1){
    f.found=true;successSnd();renderProgress();S.history.pop();S.view=null;setSceneBg();hideCloseup();enterCloseup("c3found");
    say(tale3("found",{"自己轉過身去":creakSnd}),function(){swap3("c3untie");untieTalk3()});return;
  }
  var m=f.miss=f.miss||{};m.gown=(m.gown||0)+1;var n=m.gown;
  goBack();fall3=i;S.busy=true;crackSnd();noiseBurst(.6,.16,1800);renderSceneItems();
  setTimeout(function(){
    if(!S||S.flags!==f)return;
    fall3=null;S.busy=false;noiseBurst(.5,.1,1500);renderHotspots();
    gownWrong3(i,function(){say(n===1?j3("……紙扎的。"):n%3?w3("不是她。"):i===0?c3("她說過，點了眼，牠們就飛走了。"):w3("她自己的那件，衣襟往哪邊掩？"))});
  },2300);
}

/* ================= 題 8：解嫁衣（兩雙手） ================= */
var KN3={L:[84,64,"左袖"],R:[16,64,"右袖"],W:[50,76,"腰"],C:[50,31.5,"領口"],M:[50,22.6,"嘴上的線"]},EDGE3=[["L","C"],["C","W"],["W","R"],["C","M"]];
function near3(f,k){var c=f.cuts||{};return EDGE3.filter(function(e){return e.indexOf(k)>=0&&!c[e[0]]&&!c[e[1]]}).map(function(e){return e[0]===k?e[1]:e[0]})}
function untie3(){dropSel1();enterCloseup("c3untie");untieTalk3()}
function untieTalk3(){var f=S.flags;if(f.untieSeen)return;f.untieSeen=true;say(tale3("untie"))}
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
      setTimeout(function(){Array.prototype.forEach.call(document.querySelectorAll(".tight3"),function(e){e.classList.remove("tight3")})},700);
      if(!f.pulled){f.pulled=true;after3(750,function(){say(tale3("pull"))})}
      return;
    }
    if(p==="hold"){f.hold=t;clickSnd();renderCloseupItems();return}
    if(p==="cut")cutKnot3(t);
  });
}
function cutKnot3(k){
  var f=S.flags,c=f.cuts=f.cuts||{};if(c[k])return;
  dropSel1();
  if(!f.hold||c[f.hold]){threadSnd();shot3("squeeze3");say(miss2("nohold",c3("等等！"),w3("你按著。站到她看得見的地方。")));return}
  if(k==="M"){f.hold=null;renderCloseupItems();shot3("squeeze3");say(miss2("mouth",w3("停。她喘不過氣了。"),w3("剛才跟著緊的，是哪一處？")));return}
  var nb=near3(f,k),ok=nb.length===1&&nb[0]===f.hold;
  if(!ok){
    var m=f.miss=f.miss||{};m.untie=(m.untie||0)+1;failSnd();
    f.hold=null;renderCloseupItems();                                   /* 只鬆這一次的手，剪斷的線都還在 */
    shot3("squeeze3");
    say(m.untie%3===0?w3(nb.length>1?"一剪，跟它連著的就會緊。先挑只連著一處的。":"剛才跟著緊的，是哪一處？"):k==="C"?w3("停。她喘不過氣了。"):m.untie%3===1?w3("停。"):w3("不對。"));return;
  }
  c[k]=true;noiseBurst(.05,.2,3000);threadSnd();
  var n=Object.keys(c).length;
  if(n<4){renderCloseupItems();say([n2(["袖子鬆開。裡面的手指動了一下，去找程硯秋的手。","布料沙沙地響，一寸一寸鬆下來。","小滿吸了一大口氣，像從水裡抬起頭。"][n-1])]);return}
  successSnd();renderCloseupItems();
  say([n2("程硯秋按住她嘴邊的線。剪刀一合，紅線自己散開，落了一地。")],function(){
    take("embScissors");f.freed=true;f.at=null;renderProgress();
    S.view=null;S.history=[];go3("back");
    say(tale3("free").concat(tale3("knock",{"有人在敲木頭":function(){knock(3)}})),updateObjective);
  });
}

/* ================= 題 9：紙轎倒退 ================= */
function hsLane3(f){
  if(f.laneDone){hs3(50,30,"巷口",function(){walkHome3()},30,40);return}
  var k=f.laneNear?1.12:1,y=f.laneNear?3:0;
  hs3(48,26,"巷口",lane3,26,18);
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
  if(!f.laneSeen){f.laneSeen=true;if(!f.tasselTied)say(seenT3("curtain"))}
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
  return h+benchBtn("marks","看磨痕和泥印",29,80.5)+benchBtn("push","推轎槓",74,80.5);
}
/* 接人時留下的痕跡。和近照同一個方向：後面兩個在上，前面兩個在下；前左在右手邊 */
function marksSvg3(){
  var C=[[230,222,"前左",0,1],[70,222,"前右",0,0],[230,60,"後左",1,1],[70,60,"後右",1,0]];   /* 高、深 */
  return '<svg viewBox="0 0 300 330"><path d="M0 0H300V330H0Z" fill="#2a2119"/><path d="M118 40H182V280H118Z" fill="#5d1713" stroke="#2a0807" stroke-width="4"/>'+C.map(function(c){
    var x=c[0],y=c[1];
    return '<g transform="translate('+x+" "+y+')"><path d="M-30 -44H30V22H-30Z" fill="#7a552d" stroke="#1c1108" stroke-width="3"/><path d="M-30 -32h12M-30 -20h8M-30 -8h12M-30 4h8M-30 16h12" stroke="#1c1108" stroke-width="2"/><path d="M-14 '+(c[3]?-32:6)+"q18 -7 40 0v9q-20 6 -40 0Z"+'" fill="#d9b67c" stroke="#3a2410" stroke-width="2"/><path d="M-42 28H42V70H-42Z" fill="#4c4234"/>'+[-14,14].map(function(dx){return '<ellipse cx="'+dx+'" cy="47" rx="'+(c[4]?10:7)+'" ry="'+(c[4]?17:12)+'" fill="'+(c[4]?"#080604":"#3a3126")+'" stroke="'+(c[4]?"#8b7a5e":"#5d5240")+'" stroke-width="'+(c[4]?3:1.5)+'"/>'}).join("")+'<text y="92" text-anchor="middle" font-size="17" font-weight="800" fill="#f0e2bf">'+c[2]+"</text></g>"}).join("")+"</svg>";
}
function marks3(){
  var f=S.flags;
  function show(){zoom3(marksSvg3()+'<p class="chip3">要它退，四個人斜著對換。</p>',"marks")}
  if(f.marksSeen){show();return}
  f.marksSeen=true;say(tale3("marks"),show);
}
function laneMount3(box,f){
  onAct(box,"marks",function(){dropSel1();marks3()});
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
        if(S.selected)nope2();else say(seenT3("curtain"));return;
      }
      return;
    }
    if(t==="wall"||t==="curtain")return;
    var o=bears3(f).slice(),a=o.indexOf(+p.slice(1)),b=t.charAt(0)==="b"?o.indexOf(+t.slice(1)):+t.slice(1);
    if(a===b)return;f.bear[a]=o[b];f.bear[b]=o[a];paperSnd();renderHotspots();
  },{swap:true});
  onAct(box,"push",function(){
    dropSel1();
    var o=f.bear.join("");knockHit();
    if(o!=="0123"){
      var swap=o==="1032";if(swap)move3("tilt3");else shakeEl("#sedan3");
      after3(900,function(){say(miss2("lane",j3(swap?"歪了。":"卡住了。"),
        !f.marksSeen?w3("轎槓上有磨痕，地上有泥印。先看它來的時候怎麼站。"):swap?j3("師傅寫的是斜著換，不是前後兩排。"):w3("先照痕跡擺一次，再換。")))});return;
    }
    if(!f.tasselTied){move3("slide3");after3(1100,function(){say(x3("它還缺一樣。"))});return}
    say(tale3("laneOk",{"轎子沒有動":knockHit},0,"背後響起了腳步聲"),laneTurn3);
  });
}
function move3(cls){var e=$("sedan3");if(!e)return;e.classList.remove(cls);void e.offsetWidth;e.classList.add(cls);noiseBurst(.4,.14,600)}
function laneTurn3(){
  var f=S.flags;f.laneDone=true;if(S.inv.drawings)take("drawings");autosave(true);function st(n){return function(){for(var i=0;i<n;i++)setTimeout(function(){noiseBurst(.16,.16,700)},i*620)}}
  blackSay(black3("laneOk","lane3",{"背後響起了腳步聲":{snd:st(1),lock:700},"一步。一步。":{snd:st(4),lock:1800}},"背後響起了腳步聲","巷子空了"),function(){
    renderProgress();S.view=null;S.history=[];go3("lane");
    say(tale3("laneOk",null,"巷子空了"),walkHome3);
  });
}

/* ================= 過場：是妳 ================= */
function walkHome3(){
  var f=S.flags;f.night=true;f.walk=f.walk||0;
  if(f.homeIn){go3("shop");return}
  autosave(true);
  if(f.walk===0){
    blackSay(black3("night","cross3",{"一直有腳步聲":{snd:function(){[0,500,1000].forEach(function(t){setTimeout(function(){noiseBurst(.1,.14,300)},t)})}}},0,"走到街口"),function(){
      go3("cross");
      say(tale3("night",null,"走到街口").concat(f.ataoMet?[]:tale3("ataoNew")),function(){pick3("lantern3",1,24,60,function(){f.walk=1;walkHome3()})});
    });return;
  }
  if(f.walk===1){
    blackSay(black3("you","shoes3",{"是妳。":{lock:700},"街上靜得":{bg:"cross3"},"我沒有動。":{lock:700}}).concat([[W,f.ataoMet?"阿桃說看見我，我說她看錯了。":"阿桃叫了我兩聲。我連一聲都不記得。","cross3"]],black3("you2","cross3"),[["陸景行（心聲）",f.ataoMet?"挽月看我的時候，我連想都沒想，就搖了頭。":"阿桃叫了兩聲。……那時候，我在哪裡？","cross3"]]),function(){f.walk=2;walkHome3()});return;
  }
  if(S.scene!=="cross")go3("cross");
  say(tale3("cake"),function(){pick3("cake3",2,78,56,function(){f.walk=3;f.homeIn=true;autosave(true);doorOpenSnd();go3("shop");updateObjective()})});
}

/* ================= 夜裡的前鋪、櫃檯、街口 ================= */
function nightHs3(f,s){
  if(s==="cross"){
    if(!f.homeIn){hs3(50,60,"回店裡的路",walkHome3,70,50);return}
    hs3(54,24,"街鐘",function(){dropSel1();say(clockLate3())},16,17);
    hs3(23,64,"豆腐攤",[n2("街上只剩燈籠。")],36,22);hs3(78,55,"茶攤",[n2("街上只剩燈籠。")],34,20);
    crossRoads3(f);return;
  }
  if(s==="front"){
    if(!f.bye)hs3(54.5,36,"往街上的門",function(){dropSel1();doorOpenSnd();go3("cross")},27,32);
    if(!f.bye)hs3(14,73.5,"帳本",function(){dropSel1();if(f.retOn&&!f.retDone){go3("shop");ret3();return}say(w3("那一橫還在。"))},28,12);                     /* [增] */
    if(f.riteTaken&&!f.bye)hs3(28,82,"迎親的次序",doc3("d3rite"),20,6);
  hs3(51,75,"扎紙手記",doc3("d3manual"),40,11);hs3(84,78,"救濟名冊",doc3("d3roster"),17,6.6);hs3(89,70.5,"程白兩家的喜帖",doc3("d3wed"),19,7.6);return;
  }
  if(f.bye){hs3(17,48,"桂花糕",cake3,34,16);return}
  hs3(13,52,"櫃檯",function(){dropSel1();go3("front")},25,15);
  hs3(53,31,"往後面的門",function(){dropSel1();go3("hall")},26,24);
  hs3(31,33,"月份牌",doc3("d3cal"),12,8);
  if(!f.writeOn||turning3(f)&&!f.tRack)hs3(82,28,"紙人架",rack3,28,32);
  if(!f.retDone)hs3(51,54,"空轎",function(){if(f.retOn){ret3();return}dropSel1();say(seenT3("sedan"))},30,16);
  if(!f.selfKnown)hs3(64,60.8,f.paperOff?"地上的腳印":"地上的油紙",floor3,20,7);
  if(f.shoesOff&&!f.shoeGot&&!f.selfKnown)hs3(80.5,60.8,"椅邊的繡鞋",function(){
    dropSel1();if(!f.backSeen){say(w3("這雙鞋，我現在不想穿。"));return}
    f.shoeGot=true;renderHotspots();pick3("shoe3",1,80,61,function(){renderHotspots();say(tale3("shoe"))});
  },12,6.8);
  if(turning3(f)?!f.tCouple:!f.wrote)hs3(87,77.5,"程硯秋和白小滿",couple3,24,24);
  if(!f.writeOn||turning3(f)&&!f.tJing)hs3(66,77.5,"陸景行",jing3,14,24);
  if(!f.tChild)hs3(48.5,80,"紙人小孩",child3,12,16);
  if(f.knotOut&&!f.tJing)hs3(58.8,80,"同心結",knotTie3,9,7);
  if(f.writeOn&&!f.noSeen)hs3(25,78,"顏料桌",function(){dropSel1();enterCloseup(f.wrote?"c3done":"c3write")},36,18);
}
function turning3(f){return f.writeOn&&!f.wrote}
function rack3(){
  var f=S.flags;dropSel1();
  if(turning3(f)&&!f.tRack){f.tRack=true;creakSnd();setSceneBg();turned3(f.tJing?[n2("我沒有回頭，伸手抵住身旁的架子，把一整排紙人推得面對著牆。")]:tale3("rackTurn"));return}
  if(!f.writeOn)say(j3("全都看著櫃檯。"));                                                       /* [增] */
}
function couple3(){
  var f=S.flags;dropSel1();
  if(turning3(f)){if(f.tCouple)return;f.tCouple=true;turned3(tale3("coupleTurn",null,0,f.tJing?1:2).concat(f.tJing?[n2("身後，兩個人的腳步一起轉向了門口。")]:[]));return}
  if(!f.wrote)say(seenT3("couple"));
}
function child3(){
  var f=S.flags;
  if(turning3(f)&&!f.tChild&&useSel("cake3")){take("cake3");f.tChild=true;turned3(f.tJing?[n2("我把糕往後遞。指尖碰到一隻涼涼的紙手，糕就不見了。")].concat(tale3("childTurn",null,1)):tale3("childTurn"));return}
  dropSel1();if(f.tChild)return;
  if(turning3(f)&&!f.childNo){f.childNo=true;say([[K,"不走。"]]);return}
  say([[K,"給糖。"]]);
}
function jing3(){
  var f=S.flags;dropSel1();
  if(turning3(f)&&!f.tJing){f.knotOut=true;renderHotspots();say(seenT3("jing"));return}
  if(!f.writeOn)say(j3("……我在。"));                                                            /* [增] */
}
function knotTie3(){
  var f=S.flags;dropSel1();if(f.tJing)return;f.tJing=true;threadSnd();
  turned3((f.tBlind?[n2("我替她解下同心結，一頭套上她的手腕，另一頭套上我的。")]:tale3("knotTie")).concat(tale3("knotEnd")));
}
function allTurned3(f){return !!(f.tRack&&f.tChild&&f.tCouple&&f.tJing&&f.tBlind)}
function turned3(ls){
  var f=S.flags;renderHotspots();
  function shiver(){noiseBurst(.05,.1,2600)}
  if(!allTurned3(f)){say(ls,function(){shiver();nib3("dip3");setTimeout(function(){nib3("")},400)});return}
  say(ls.concat(tale3("allTurned",{"筆尖刮了一下":shiver})),function(){if(S.view!=="c3write")enterCloseup("c3write");else renderHotspots()});
}

/* ---------------- 題 10 前半：回來的腳印 ---------------- */
var BACK3=[[48,29.5],[57,37],[53,46.5],[66,54],[62,63.5],[76,71.5]];   /* 朝玩家走來；奇數是左腳 */
function floor3(){
  var f=S.flags;
  if(!f.paperOff){dropSel1();f.paperOff=true;paperSnd();renderHotspots();enterCloseup("c3floor");say(tale3("floor"));return}
  if(S.selected&&S.selected!=="lantern3"&&S.selected!=="shoe3")dropSel1();
  enterCloseup("c3floor");
}
var lamp3=null;   /* 燈的位置：[x%, y%, 放低了沒有]，圖上座標 */
function floorView3(f){
  var h="",seen=f.back||{};
  h+=tg1("floor",50,58,96,56,"地板");   /* 放最底下，才不會蓋住腳印 */
  /* 早上拼回去的三張紙還在原處，左腳印的前半在紙上 */
  [0,2,4].forEach(function(i,n){h+=ci1('<div class="sheet1 night1">'+c1Sheet(c1(f),"abc".charAt(n))+"</div>",FOOT3[i][0],FOOT3[i][1]-3.3,13,7.3,"flat3")});
  FOOT3.forEach(function(p,i){h+=tg1("w"+i,p[0],p[1],8.6,8.6,"早上的腳印",'<div class="dry3">'+print3(i%2===0,f.shoeA===i?.95:Math.max(f.backSeen?.3:0,p[2]*.42),i%2?4:-4,f.shoeA===i?"lit3":"")+"</div>")});
  if(lamp3)f.lamp=lamp3;else if(f.lamp&&has("lantern3"))lamp3=f.lamp;   /* 重新整理後，燈還在原來的地方 */
  if(lamp3)h+=ci1('<div class="'+(lamp3[2]?"low3":"high3")+'"></div>',lamp3[2]?lamp3[0]:50,lamp3[2]?lamp3[1]:50,lamp3[2]?58:120,lamp3[2]?30:90,"flat3");
  BACK3.forEach(function(p,i){
    var on=f.backSeen||seen[i],pr=print3(i%2===1,on?.92:0,158,f.shoeB===i?"lit3":"");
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
  say(tale3("backStep"));
}
function toPic3(cx,cy){   /* 螢幕上的點 → 圖上座標 */
  var r=$("phone").getBoundingClientRect(),a=picPos(0,0),b=picPos(100,100);
  return [((cx-r.left)/r.width*100-a.x)/(b.x-a.x)*100,((cy-r.top)/r.height*100-a.y)/(b.y-a.y)*100];
}
function floorMount3(box,f){
  onAct(box,"low",function(){lamp3=[50,24,1];lampAt3(40,26);renderCloseupItems()});
  wirePieces(box,function(p,t){
    var i=t.charAt(0)==="b"?+t.slice(1):-1,wet=t.charAt(0)==="w"?+t.slice(1):-1;
    if(p==="lamp"){if(lamp3[2]&&i>=0){if(lampAt3(BACK3[i][0],BACK3[i][1]))backSeen3();renderCloseupItems()}return}
    if(S.selected==="lantern3"&&!f.backSeen){
      if(!lamp3){lamp3=[50,22,0];renderCloseupItems();say([n2("只看得到早上那六個乾掉的印子。")]);return}
      if(lamp3[2]&&i>=0){if(lampAt3(BACK3[i][0],BACK3[i][1]))backSeen3();renderCloseupItems()}
      return;
    }
    if(S.selected==="shoe3"){
      if(!f.backSeen)return;
      if(wet>=0?wet%2:i%2!==1){say(miss2("shoe",j3("再看一次。"),j3("有月牙補丁的，才是左腳。")));return}
      /* 兩排印都要對過；先對哪一排都可以 */
      if(wet>=0){if(f.shoeA!=null)return;f.shoeA=wet}else{if(f.shoeB!=null)return;f.shoeB=i}
      clickSnd();renderCloseupItems();
      if(f.shoeA==null||f.shoeB==null){say(tale3("shoeOne"));return}
      self3(wet>=0);return;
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
function self3(last){
  var f=S.flags;dropSel1();successSnd();f.selfKnown=true;renderCloseupItems();
  say((last?[n2("我把鞋挪到早上那一排。缺的還是那一針。")].concat(tale3("self",null,1)):tale3("self")).concat(tale3("guardOff",{"磨了墨":paperSnd})),function(){
    lamp3=null;f.writeOn=true;S.view=null;S.history=[];hideCloseup();go3("shop");enterCloseup("c3write");
    say(tale3("write",{"浮出一個墨字":function(){f.tiSeen=true;renderCloseupItems();noiseBurst(.3,.06,2400)},"筆尖往下沉了一點":function(){nib3("dip3")},"筆尖又抬了起來":function(){nib3("")}}),updateObjective);
  });
}

/* ---------------- 題 10 後半：別看它，它才寫 ---------------- */
function nib3(c){var e=$("nib3");if(e)e.className="crop2 soft2 nib3 "+c}
var idle3=null;
function writeView3(f){
  return '<div class="push3" data-push="1" role="button" tabindex="0" aria-label="眼前的畫面"></div>'+(allTurned3(f)&&!f.wrote?benchBtn("look","轉開視線",50,84):"")+crop2("cu_writing",31,51,40,26,"soft2 nib3","nib3")+(f.tiSeen?ci1('<b class="word3">替</b>',34,23,18,12,"flat3"):"")+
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
  if($("nib3"))$("nib3").style.setProperty("--n",eyes3(f));
  onAct(box,"look",function(){if(allTurned3(f))wall3()});
  pushLayer3(box,function(far){
    if(allTurned3(f))return true;
    if(far)say(miss2("push",w3("還沒有。"),w3("還有誰在看我？")));return false;
  },wall3,function(){nib3("dip3");noiseBurst(.14,.1,2600)});
  wirePieces(box,function(p,t){
    dropSel1();if(t!=="cloth"||f.tBlind||!f.tiSeen)return;
    f.tBlind=true;paperSnd();turned3(f.tJing?[n2("身後，布料窸窣了一聲。")].concat(w3("好了。我也看不見了。")):tale3("cloth"));
  });
  /* 都轉開了還停著：筆尖朝畫面外面抬一下 */
  function up(){if(!S||S.flags!==f||S.view!=="c3write"||f.wrote)return;if(!S.busy){nib3("up3");noiseBurst(.05,.08,2600);setTimeout(function(){nib3("")},1300)}idle3=setTimeout(up,5000)}
  if(allTurned3(f))idle3=setTimeout(up,5000);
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
      wall3s.caps=[a[1]];if(i===3)wall3s.ok=true;if(i===0||i===2)shot3("scr3");if(a[2])a[2]();renderCloseupItems();
    },a[0]);
  });
}
function wallView3(){return (wall3s.ok?ci1('<i class="rest3" style="background:url('+art("cu_wall")+') 6% 62%/'+(10000/34)+"% "+(10000/26)+'%"></i>',73,56,34,26,"flat3")+ci1('<svg viewBox="0 0 120 40"><path d="M6 26L112 14" stroke="#120b07" stroke-width="6" stroke-linecap="round" opacity=".85"/></svg>',76,67.5,24,5,"flat3"):"")+benchBtn("turn","回頭",50,84)+'<div class="push3" data-push="1" role="button" tabindex="0" aria-label="牆"></div><div class="caps3" aria-live="polite">'+wall3s.caps.map(function(t){return "<p>"+t+"</p>"}).join("")+"</div>"}
function wallMount3(box){$("closeupItems").style.transform="";onAct(box,"turn",function(){goBack()});pushLayer3(box,function(){return true},function(){goBack()})}
/* 從牆上轉回來 */
function backEarly3(f){
  if(!f.wallOn||S.view==="c3wall")return false;
  f.wallOn=false;wallT3.forEach(clearTimeout);
  if(!wall3s.ok){f.half=true;renderHotspots();say(miss2("early",w3("再一次。"),w3("剛才停了一下，後來又寫了。")));return true}
  f.wrote=true;setSceneBg();swap3("c3done");successSnd();
  say(tale3("wrote").concat(tale3("last",{"紙上卻還有聲音":function(){scratch3(2)}})),updateObjective);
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
    say(tale3("no",{"壓出了一個沒有墨的字":function(){scratch3(3)}}).concat(tale3("tidy")),function(){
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
  hs3(77.5,46,"神龕",function(){if(f.noSeen&&!f.ringDone)wrong3(j3("先問清楚。"));else{dropSel1();say(seenT3("shrine"))}},33,34);
  if(!f.wellSeen)hs3(22,83.4,"水井",function(){
    if(S.selected!=="newCard")dropSel1();
    enterCloseup("c3well");
    if(!f.wellSeen&&!f.retOn&&has("newCard"))say(seenT3("well"));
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
      say(tale3("wellCard",{"眉毛先變了":function(){var e=box.querySelector(".refl3");if(e)e.classList.add("to3")}}),function(){
        wellFx3=0;f.wellSeen=true;swap3("c3hand");setTimeout(function(){if(S&&S.flags===f&&S.view==="c3hand"&&!S.busy)goBack()},2600);
      });return;
    }
    dropSel1();
  });
}

/* ================= 靈堂與題 11：問師傅 ================= */
function hsHall3(f){
  if(!f.ringDone)hs3(9,50,"師傅的房門",function(){wrong3(j3("先問清楚。"))},18,42);
  hs3(90,50,"天井的門",function(){dropSel1();go3("courtyard")},17,42);
  hs3(50,45,"棺木",function(){dropSel1();if(f.askBody&&f.askCoffin&&!f.ringDone)wrong3([]);else say(seenT3("coffin"))},46,9);
  if(!f.ringDone)hs3(50,69,"香爐",tell3("censer"),17,13);
  if(!f.ringDone)hs3(34,74.8,"摺好的長衫",function(){dropSel1();altar3("robe")},20,8);
  if(!f.ringDone)hs3(66,77,"筊杯",function(){dropSel1();altar3("bue")},16,7);
}
function altar3(w){
  var f=S.flags;if(f.ringDone)return;
  if(!f.noSeen){say(w==="robe"?seenT3("gown"):j3("先弄清楚昨夜的事，再來問師傅。"));return}          /* 後者 [增] */
  enterCloseup("c3altar");
}
var Q3=[["burn","帖子燒得掉嗎","rr"],["wash","帖子洗得掉嗎","rr"],["back","帖退得回去嗎","fr",[[W,"退得回去。"]]],["seal","要用印嗎","fr",[[J,"師傅的印。……在哪裡？"]]],["body","印在您身上嗎","fr",[["","兩個人同時看向棺木。"]]],["coffin","印在棺木裡嗎","rr",[[W,"不在棺木裡。"]]],["harm","用印的人，會不會有事","ff",[[W,"他不想說。"]]]];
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
    /* 長衫本來就能查；問到了可以直接翻，沒問也猜得出來 */
    if(!(f.askBody&&f.askCoffin)&&!f.robeN&&!f.robeTry){f.robeTry=true;say(seenT3("gown"));return}
    f.robeN=(f.robeN||0)+1;paperSnd();
    if(f.robeN===1){renderCloseupItems();say((f.askBody&&f.askCoffin?[]:[["陸景行（心聲）","昨夜他走進來的時候，穿的就是這一件。"]]).concat(tale3("ring",null,0,1)));return}
    showCloseup("c3altar");renderHotspots();dropSnd();say(tale3("ring",null,1,2));
  });
}
function askList3(){
  var f=S.flags,a=f.asked=f.asked||{},q=Q3.filter(function(x){return (x[0]!=="body"&&x[0]!=="coffin")||a.seal});
  openModal(modalHead("問師傅","想好一句，再擲。")+'<div class="ask3">'+q.map(function(x){return '<button class="choice-btn paper-strip" data-q="'+x[0]+'">'+x[1]+(a[x[0]]?'<small class="asked3">'+RES3[x[2]].slice(0,-1)+"・"+{fr:"是",rr:"不是",ff:"不答"}[x[2]]+"</small>":"")+"</button>"}).join("")+'</div><button class="close-btn" id="mClose">先不問</button>');wireClose();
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
  var f=S.flags;if(f.ringGot)return;
  say(tale3("ring",null,2),function(){f.ringGot=true;renderCloseupItems();pick3("ring",1,70,69,ringTalk3)});
}
function ringTalk3(){
  var f=S.flags;
  blackSay(black3("ringMem","court3",{"閃了一下":{lock:900}},0,1),function(){
    say(tale3("ringMem",null,1).concat(tale3("ask",{"兩面都平":function(){f.bue="ff";cupSnd();renderCloseupItems()},"還是兩平":cupSnd,"同時斷了":crackSnd})),function(){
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
  if(f.riteTaken)h+=benchBtn("rite","迎親的次序",36,14.4);
  h+=r===6?benchBtn("who","誰出的帖",67,14.4):benchBtn("manual","翻手記",67,14.4);
  return h+faces3(83);
}
/* 收印以前，把整夜看到的擺在一起 */
function clue3(){
  dropSel1();
  openModal(modalHead("誰出的帖，誰收回去","別人代收，不作數。")+'<div class="clue3">'+[
    [print3(true,.95,0),"鞋底少一針。昨夜走出去、又走回來的，是這雙鞋。"],["<b>替</b>","她的左手寫滿了這個字，和帳本上的一樣。"],
    [face3(X),"「我從窗縫看見一雙鞋，還有一截很白的小指。」"],['<b class="st3">生</b>',"帖上那枚圓印，和扳指上刻的字一樣。"]
  ].map(function(a){return "<div><i>"+a[0]+"</i><p>"+a[1]+"</p></div>"}).join("")+'</div><p class="clueend3">帖是經她的手送出去的。可是，沒有一樣能說她願意。</p><button class="close-btn" id="mClose">放回去</button>');wireClose();
}
function wrongRet3(type,who,pre,t){
  var f=S.flags,m=f.miss=f.miss||{};m.ret=(m.ret||0)+1;gong();
  var ls=m.ret%3&&pre||[];   /* 第三次只說方向 */
  if((f.adv||0)<3)f.adv=(f.adv||0)+1;   /* 紙人往前一步，只看畫面 */
  ls=ls.concat(m.ret%3?(pre?[]:type==="order"?w3("不成。"):[[who,"不成。"]]):{order:w3("接人，是一步一步來的。退呢？"),who:c3("紅紙上寫了，哪一步是誰做的。"),two:x3("各寫各的。"),side:c3("紅紙上，新娘是站哪一邊？"),word:w3("剛才那張白紙上，不只一個字。"),seal:w3("誰出的帖，誰收回去。")}[type]);
  renderCloseupItems();if(t)shakeEl('[data-target="'+t+'"]');say(ls);
}
function retMount3(box,f){
  onAct(box,"manual",function(){dropSel1();openDoc("d3manual")});onAct(box,"who",clue3);
  if(f.riteTaken)onAct(box,"rite",function(){dropSel1();openDoc("d3rite")});
  wirePieces(box,function(p,t){
    var r=f.rs||0,k={curtain:0,veil:1,brush:2,door:4,poleL:5,poleR:5,book:6}[t];
    if(t==="seat"){
      if(S.selected==="newCard")k=3;
      else if(p===J&&r===4)k=4;                       /* 敲轎子哪裡都算敲轎門 */
      else if(p===X&&r===1)k=1;
      else{if(p&&r===3){shakeEl('[data-target="seat"]');say(w3("帖子呢？"))}return}                                                  /* [增] */
    }
    if(t==="book"&&S.selected!=="ring"){if(p&&r===6)say(w3("要用印。"));else if(p)judgeRet3(6,p,t);return}          /* [增] */
    if(!p){if(k<r)return;say(w3("誰來？"));return}                                                /* [增] */
    judgeRet3(k,p,t);
  });
}
/* 轎門上三處震紋，一處接一處停住 */
function ring3s(){
  [38,51,64].forEach(function(x,i){setTimeout(function(){if(S&&S.view==="c3ret")$("closeupItems").insertAdjacentHTML("beforeend",ci1('<i class="kn3"></i>',x,52,20,11,"flat3"))},i*330)});
}
function judgeRet3(k,who,t){
  var f=S.flags,r=f.rs||0;
  if(k<r)return;
  if(k>r){wrongRet3("order",who,null,t);return}
  if(k!==6||who!==J){if(WHO3[k].indexOf(who)<0){wrongRet3(k===6?"seal":"who",who,null,t);return}}
  if(k===0){f.rs=1;paperSnd();showCloseup("c3ret");renderHotspots();say(tale3("ret1"));return}
  if(k===1){f.rs=2;paperSnd();renderHotspots();say(tale3("ret2"));return}
  if(k===2){f.signer=who;enterCloseup("c3sign");return}
  if(k===3){take("newCard");f.rs=4;paperSnd();renderHotspots();say(tale3("ret4"));return}
  if(k===4){
    f.rs=5;renderHotspots();
    say(tale3("ret5",{"敲了三下":function(){knock(3);ring3s()},"也敲了一下":knockHit}));return;
  }
  if(k===5){
    var q=f.pole=f.pole||{},s=t==="poleL"?"L":"R",o=s==="L"?"R":"L";
    if(q[o]===who){creakSnd();shot3("turn3");after3(950,function(){say(j3("一個人推不動。"))});return}
    q[s]=who;clickSnd();renderCloseupItems();if(!q.L||!q.R)return;
    f.rs=6;creakSnd();
    say(tale3("ret6",{"一寸一寸往後退":creakSnd,"鑼聲又響了":gong}),renderHotspots);return;
  }
  if(who===J){wrongRet3("seal",who,[n2("我剛伸手，帳頁上的墨就縮了一下。")],t);return}                  /* [增] */
  dropSel1();
  say(tale3("ret7",{"門外的鑼聲又響了":gong},0,"放進她右手"),function(){
    blackSay(black3("ret7","seal3",{"放進她右手":{lock:900}},"放進她右手"),function(){f.ringHand=true;S.selected=null;renderInv();swap3("c3seal")});
  });
}
/* 帖背：左右各一塊空白 */
var inkFx3=null;   /* 剛寫下去、馬上褪掉的字：[左右, 字]，只在演出時有值 */
function signView3(f){
  var g=f.sg=f.sg||{};
  function side(k){var w=k==="R"?X:C;return g[w]?'<b class="redword3">'+(k==="R"?"不":"替")+"</b>":'<span class="blank3">'+(inkFx3&&inkFx3[0]===k?'<b class="redword3 fadeink3">'+inkFx3[1]+"</b>":"")+"</span>"}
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
    function fade(txt,type,pre){inkFx3=[t,txt];noiseBurst(.25,.08,2400);renderCloseupItems();inkFx3=null;after3(1500,function(){wrongRet3(type,who,pre)})}
    if(p==="name"){fade("丿","word",j3("停。"));return}
    if(g[who]){if(g[X]&&g[C])return;fade("丿","two",x3("……不成。"));return}
    if(g[sideW])return;
    if(who!==sideW){fade(p==="no"?"不":"替","side",[n2("字褪掉了。")]);return}
    if(p!==(who===X?"no":"ti")){fade(p==="no"?"不":"替","word",[n2("字褪掉了。")]);return}
    g[who]=true;successSnd();noiseBurst(.25,.08,2400);renderCloseupItems();
    var ls=tale3(who===X?"signX":"signC");if(who===X&&g[C])ls.splice(1,1);   /* 程硯秋已經寫好了，就不說「我等妳」 */
    if(!(g[X]&&g[C])){say(ls);return}
    say(ls.concat(tale3("signOk")),function(){f.rs=3;goBack()});
  });
}
function sealView3(f){
  return ci1('<div class="vtext name3">陸景行</div>',38,43,14,30)+ci1('<svg viewBox="0 0 100 40"><path d="M10 22Q46 12 88 16Q92 20 86 24Q46 22 14 30Z" fill="#1b110a"/></svg>',22,33,17,9)+
    tg1("page",73,50,40,44,"攤開的帳頁",f.sealed?'<div class="bigseal3">生</div>':"")+(f.sealed?"":ci1(hand2("L",false,true),73,78,26,18,"flat3")+ci1(artImg("item_ring"),66,72,11,7,"flat3"));
}
function sealMount3(box,f){
  wirePieces(box,function(p,t){
    if(f.sealed)return;dropSel1();f.sealed=true;autosave(true);knockHit();successSnd();renderCloseupItems();sealTalk3();
  });
}
function sealTalk3(){
    var f=S.flags;
    say(tale3("sealed",null,0,2),function(){
      var end=black3("sealed","open3",{"一個一個褪掉":{over:[[CARD_SMALL,51,56,22,8]]},"空轎往裡縮":{bg:"fold3",snd:paperSnd,lock:900},"帳本合上了":{bg:"night3",snd:paperSnd},"都退回了原來的位置":{bg:"night3"},"都活著":{lock:700}},"轎裡，帖子");
      if(!f.adv)end.forEach(function(l){if(l[1].indexOf("都退回了原來的位置")>=0)l[1]="鑼聲沒有了。架上的紙人，一動也不動。"});   /* 沒答錯過，紙人就沒往前走 */
      blackSay(end,function(){
        if(has("ring"))take("ring");f.retDone=true;f.adv=0;renderProgress();farewell3();
      });
    });
}

/* ================= 尾聲與結尾 ================= */
function farewell3(){
  var f=S.flags;S.view=null;S.history=[];hideCloseup();go3("shop");
  say(tale3("bye",{"門打開了":doorOpenSnd}),function(){
    f.bye=true;S.history=[];if(has("cake3"))take("cake3",S.inv.cake3);renderHotspots();updateObjective();
  });
}
function cake3(){
  dropSel1();S.flags.cakeEaten=true;autosave(true);
  blackSay(black3("cakeEat","cake3",{"吃了很久":{lock:700}}),ending3);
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
  function on(n){return {over:ledInk3(n)}}
  function guard(a){return a.map(function(l){l[3]={over:GUARDINK3};return l})}
  blackSay([].concat(
    black3("end1","cake3",{"紙翻動的聲音":{snd:paperSnd},"自己打開了":{bg:"led3",over:ledInk3(0)},"然後，它往下寫了":{lock:900,over:ledInk3(1)},"伸手去蓋":{lock:900,over:ledInk3(2)},"還有一行小字":on(3)}),
    guard([["",f.wellSeen?"護指套上，那半個「掌」字補全了，旁邊再浮出一個「櫃」。":"護指套上，也浮出了兩個字。掌櫃。","guard3"]].concat(black3("end2","guard3",null,0,"身後，有很多紙"))),
    black3("end2","bow",{"同時響了一聲":{snd:function(){windGust(2)}},"低下了頭":{lock:1200}},"身後，有很多紙","她看著自己的名字"),
    black3("end2","led3",{"沒有伸手去碰":on(3),"那張契":on(3),"還沒有開口":on(3),"它往前翻":{over:[],snd:function(){[0,260,480,660,800].forEach(function(t){setTimeout(paperSnd,t)})},lock:1200},"一行褪色的字":{over:WIT3(0)},"名冊。藥方。":{over:WIT3(3),lock:1200},"懸在那個名字上面":{over:WIT3(4)},"……娘。":{over:WIT3(4)},
      "蘇挽月的母親":{bg:null},"鑼響了一聲":{bg:"led3",snd:gong,lock:1600,over:WIT3(5)},"〈新帖〉完":{bg:null}},"她看著自己的名字")),endChapter);
}

/* ================= 登記 ================= */
function handView3(f){return f.wellSeen?ci1('<b class="zhang3">掌</b>',33,42.5,9,7,"flat3"):""}
CHAPTERS[3]={
  label:"第三章〈新帖〉",title:"〈新帖〉",endSub:"第 三 章 完",endHtml:'<div class="end-names">見證人　沈青蘅</div>',
  endText:"帖子退回去了。<br>兩個人，都活著。<br>帳本，卻寫完了。",
  progress:["半個腳印","帳頁的壓痕","護住紙指","誰填的名字","繡繃背面","哪一件是她","解嫁衣","紙轎倒退","別看它，它才寫","問師傅","退帖","孩子們的畫"].map(function(t,i){return i<11?"謎題 "+(i+1)+"・"+t:"另有調查・"+t}),
  extra:11,   /* 從這一項起是選做的，不算通關進度 */
  done:function(f){return ["paperOn","rosterDone","guardDone","cardDone","msgRead","found","freed","laneDone","noSeen","ringDone","retDone","drawTaken"].map(function(k){return !!f[k]})},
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
    if(f.night&&!f.riteTaken){f.riteTaken=true;renderSceneItems();renderHotspots()}                          /* 以前的存檔 */
    else if(f.veilTaken&&!f.riteTaken&&S.scene!=="study"){f.riteTaken=true}
    c1Sel=c1Fx=null;
    if(S.view==="c3wall")startWall3();
    else if(f.footOk&&!f.footSaid&&!f.tasselGot&&S.view==="c3foot")footSay3();
    else if(f.footOk&&f.tasselGot&&!f.paperOn){f.paperOn=true;if(S.view)goBack();renderHotspots();renderProgress()}
    else if(f.laneDone&&!f.night)laneTurn3();
    else if(f.laneDone&&!f.shopNight)walkHome3();
    else if(f.ringGot&&!f.ringDone){if(!has("ring"))give("ring",1);ringTalk3()}
    else if(f.sealed&&!f.retDone)sealTalk3();
    else if(f.sealed&&!f.bye)farewell3();
    else if(f.bye&&f.cakeEaten)cake3();
  },
  over:{c3threads:function(f){return !!f.keyGot},c3ledger:function(f){return !!f.rosterDone},c3mirror:function(f){return !!f.cardDone}},
  views:{
    hoopB:{art:"cu_hoop_back"},altarB:{art:"cu_robe_open"},retB:{art:"cu_sedan_open"},
    c3foot:{art:"cu_threshold",html:footView3,mount:footMount3},
    c3bit:{art:"cu_threshold",size:"260%",pos:"50% 76%",html:bitView3,mount:bitMount3},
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
    S.pov="wanyue";S.flags.r5=true;c1Sel=c1Fx=null;fall3=lamp3=inkFx3=null;wellFx3=0;mirWait3=false;go3("shop");
    if(skip)return;
    blackSay(black3("op","dawn3",{"捧起杯子":{bg:"dawn"},"把門拉開":{snd:doorOpenSnd},"霧從街上漫進來":{bg:null},"全掀了起來":{snd:function(){windGust(.6);paperSnd()}}}),function(){S.flags.windSeen=true;renderHotspots()});
  }
};
/* ---------------- 測試捷徑（網址加 #test） ---------------- */
var CH3_STEPS=[["footSeen","footOk","tasselOut","tasselGot","footDone","paperOn"],["dent","charGot","rubA","rubB","rubC","rubAll","rosterDone","doc_d3roster","doc_d3wed"],["sleeveCut","scrapTried","guardDone","crossIn","doc_d3manual"],["ataoMet","chengIn","mirSeen","mirOpen","cardSeen","cardMir","mG","mB","cardDone","doc_d3card","doc_d3back","doc_d3dowry","doc_d3rite"],["hoopSeen","hoopBack","hoopBackSeen","embIn","scisGot","msgRead","veilTaken","riteTaken","carried"],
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
  ["題5 在繡坊解",function(){jumpCh3(4,"emb",{tassel:1,newCard:1},function(f){f.hoopSeen=f.hoopBack=f.hoopBackSeen=f.embIn=f.veilTaken=f.riteTaken=f.carried=true;f.hoopAt="emb"})}],
  ["題6 孩子們的畫",function(){jumpCh3(5,"school",{tassel:1,newCard:1,embScissors:1})}],
  ["題7 哪一件是她",function(){jumpCh3(6,"back",{tassel:1,newCard:1,embScissors:1,drawings:1},function(f){f.spool=f.keyGot=f.backOpen=true})}],
  ["題8 解嫁衣",function(){jumpCh3(7,"back",{tassel:1,newCard:1,embScissors:1,drawings:1})}],
  ["題9 紙轎倒退",function(){jumpCh3(8,"lane",{tassel:1,newCard:1,drawings:1})}],
  ["題9 沒看過畫",function(){jumpCh3(8,"lane",{tassel:1,newCard:1},function(f){["schoolIn","drawSeen","planSeen","drawOrder","drawTaken","peek"].forEach(function(k){f[k]=false})})}],
  ["第三章・是妳",function(){jumpCh3(8,"lane",{newCard:1},function(f){f.laneIn=f.laneNear=f.pinned=f.tasselTied=f.laneDone=true});walkHome3()}],
  ["題10 別看它",function(){jumpCh3(9,"shop",{newCard:1,lantern3:1,cake3:2})}],
  ["題10 讓它寫",function(){jumpCh3(9,"shop",{newCard:1,lantern3:1,cake3:2,shoe3:1},function(f){["paperOff","backSeen","selfKnown","shoeGot","writeOn","tiSeen"].forEach(function(k){f[k]=true})})}],
  ["題11 問師傅",function(){jumpCh3(10,"hall",{newCard:1,cake3:1})}],
  ["題12 退帖",function(){jumpCh3(11,"shop",{newCard:1,cake3:1,ring:1})}],
  ["第三章・結尾",function(){jumpCh3(11,"shop",{cake3:1},function(f){f.retOn=f.sealed=f.retDone=true});farewell3()}]
];
