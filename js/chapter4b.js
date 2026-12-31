"use strict";
/* ================= 第四章〈借壽〉後半：題 7～12、結尾、登記 =================
   共用、文件、題 1～6 在 chapter4.js。 */
var DRAWER4='<svg viewBox="0 0 100 60" preserveAspectRatio="none"><path d="M3 5L96 3L97 55L4 57Z" fill="#2c1a0d" stroke="#0d0704" stroke-width="4"/><path d="M12 12L88 11L89 47L13 49Z" fill="none" stroke="#5a3a1e" stroke-width="2"/><circle cx="50" cy="31" r="5" fill="#8a6a34" stroke="#150c05" stroke-width="2"/></svg>';
var LEDG4='<svg viewBox="0 0 120 60"><path d="M6 20L58 10L114 18L112 48L60 42L8 52Z" fill="#1a120c" stroke="#050302" stroke-width="3"/><path d="M10 18Q36 6 59 14Q84 6 110 16L108 43Q84 34 60 40Q36 34 12 46Z" fill="#d6c598" stroke="#54401f" stroke-width="2"/><path d="M59 14V40M20 22L50 16M20 29L50 23M70 18L102 21M70 25L102 28" stroke="#6b5532" stroke-width="2"/></svg>';
var TABLE4='<svg viewBox="0 0 200 100" preserveAspectRatio="none"><path d="M18 4H184L198 34H2Z" fill="#5c1614" stroke="#160404" stroke-width="2"/><path d="M2 34H198V86Q180 94 160 87T118 90T76 87T36 91T2 86Z" fill="#431010" stroke="#160404" stroke-width="2"/><path d="M30 36L28 86M70 36V86M112 36L114 88M156 36L158 86" stroke="#2a0808" stroke-width="3"/></svg>';
var BRUSH4='<svg viewBox="0 0 60 120"><path d="M52 4L34 74" stroke="#1a0f06" stroke-width="9" stroke-linecap="round"/><path d="M52 4L34 74" stroke="#8a6236" stroke-width="5" stroke-linecap="round"/><path d="M28 72L41 76Q38 98 18 114Q20 90 28 72Z" fill="#3a2a1e" stroke="#120a05" stroke-width="2"/><path d="M22 98L31 100Q26 108 18 114Z" fill="#b3231c"/></svg>';
var CUP4='<svg viewBox="0 0 100 80"><path d="M14 18H76Q76 62 46 68Q14 62 14 18Z" fill="#c9c2ae" stroke="#2c241a" stroke-width="4"/><ellipse cx="45" cy="18" rx="31" ry="9" fill="#7a5a2c" stroke="#2c241a" stroke-width="3"/><path d="M75 26Q96 26 88 44Q82 54 70 50" fill="none" stroke="#c9c2ae" stroke-width="7"/><path d="M24 38Q34 46 46 36T66 40" stroke="#54708a" stroke-width="3" fill="none"/></svg>';
var SCIS4='<svg viewBox="0 0 80 120"><path d="M30 78L46 6M50 78L34 6" stroke="#20242a" stroke-width="11" stroke-linecap="round"/><path d="M30 78L46 6M50 78L34 6" stroke="#8c949c" stroke-width="6" stroke-linecap="round"/><circle cx="40" cy="60" r="4" fill="#1a1d22"/><ellipse cx="22" cy="96" rx="14" ry="18" fill="none" stroke="#3a3f46" stroke-width="8"/><ellipse cx="58" cy="96" rx="14" ry="18" fill="none" stroke="#3a3f46" stroke-width="8"/></svg>';
function cuph4(){return '<div class="cuph4">'+artImg("scene_hand_left")+artImg("scene_hand_left")+"</div>"}

/* ================= 九月十六：前鋪與老掌櫃的房間 ================= */
function day16_4(){
  var f=S.flags;f.d16=true;f.dgone=true;S.inv={roster4:1};S.selected=null;renderInv();setPov("gu");go4("shop");renderProgress();
  say(tale4("s5",{"帳本自己翻開了":paperSnd,"一頁，一頁":function(){[0,230,430,600,900].forEach(function(t){setTimeout(paperSnd,t)})}}),function(){renderHotspots();updateObjective()});
}
function items4b(f){
  var h="",s=S.scene;
  if(s==="courtyard"){
    h+=si3(TABLE4,63,70,68,20,"flat3")+si3(artImg("scene_long_lamp"),63,56.5,11,14.6,"")+(f.court?si3(FIRE4,63,49,9,7,"glowbox"):"");
    LAMP4.concat([["景行",0,7]]).forEach(function(a,i){var x=i<7?35+i*9.3:63,y=i<7?64.4:69.2,on=i<7?f.lp&&f.lp.lit[i]:f.eightOk;h+=si3(artImg("scene_small_lamp"),x,y,8.4,3.5,"")+(on?si3(FIRE4,x,y-3,7.4,6,"glowbox"):"")});
    h+=si3('<i class="cardb4'+(f.sealed?" sealed4":"")+'"></i>',77,68.4,9,3,"flat3")+si3('<i class="rosb4"></i>',47,68.6,11,3.4,"flat3");
    h+=si3(artImg("scene_baby_basket"),46,83.2,21,8.9,"");
    return h+si3(artImg("scene_kid_candy"),f.kidUp?80:89,f.kidUp?57:79,10,14.6,"");
  }
  if(s!=="shop")return h;
  h+=si3(CURTAIN4,31.5,41.6,13,11.4,"flat3");
  if(f.now||f.cutOn)return h;
  h+=si3(DRAWER4,29,54.5,8.6,3.8,"flat3")+si3(artImg("scene_kid_candy"),f.d19?44:47,f.d19?56:60,8.6,12.6,"");
  if(f.d19){
    h+=si3(LEDG4,8,51,15,5.2,"flat3")+si3('<i class="rosb4 on4"></i>',19,49.6,8,2.8,"flat3");
    if(!f.gone)h+=si3(artImg("scene_gifts"),27.5,45.2,17,6,"");
    h+=si3('<div class="news4"><b>縣聞</b></div>',62,61,11,4,"flat3");
    if(f.houseOk&&!f.byeOk)h+=si3(BRUSH4,14,45,5,6,"take");
    return h+sign4("工作間",78,83);
  }
  h+=si3(DRAWER4,11,61,9,4,"flat3")+si3('<i class="lock4"></i>',11,61.6,1.8,1,"flat3")+si3('<i class="rosb4 on4"></i>',24,49.4,9,2.8,"flat3");
  if(f.qing9||f.wroteG)h+=si3('<i class="cardb4"></i>',46,75,15,5,"flat3");
  if(!f.qing9)h+=si3(fig4("portrait_qing"),66,68,26,38,"lite2");
  return h;
}
function hs4b(f){
  var s=S.scene;
  if(s==="courtyard"){hsCourt4(f);return}
  if(s==="old"){
    hs3(35,76,"床沿",tell4("bedside"),26,8);
    if(!f.keyGot)hs3(42,65,"老掌櫃的手",function(){dropSel1();enterCloseup("c4fist");if(!(f.told||{}).fist)say(seenT4("fist"))},18,10);
    hs3(20,54,"老掌櫃",tell4("old7"),16,10);
    hs3(90,45,"回前鋪",function(){dropSel1();go4("shop")},16,30);
    return;
  }
  if(s==="work"){hs3(34,71.6,"老掌櫃的手記",doc3("d4kid"),20,7);hs3(48,30,"牆上那一頁手記",doc3("d4road"),13,10);hs3(21,38,"回前鋪",function(){dropSel1();go4("shop")},22,24);return}
  if(f.now||f.cutOn)return;
  if(f.d19){hsMorn4(f);return}
  var q=!!f.qing9;
  hs3(12,50,"帳本",function(){
    dropSel1();var m=f.told=f.told||{};
    function open(){openDoc("d4acc",function(first){renderHotspots();if(q&&!m.acc9){m.acc9=1;say(tale4("acc9"))}else if(!q&&first)say(tale4("acc"))})}
    if(q||m.ledger)open();else say(seenT4("ledger"),open);
  },19,8);
  hs3(24,46.5,"名冊",function(){dropSel1();openDoc("d4roster",q?function(){say(seenT4("ros9"))}:null)},10,6);
  if(q){
    hs3(50,40,"門",tell4("door9"),24,30);
    hs3(41,75,"桌上的喜帖",function(){dropSel1();enterCloseup("c4sign")},36,13);
    return;
  }
  hs3(86,38,"架上的紙人",tell4("puppets"),24,26);
  hs3(47,60,"紙人小孩",tell4("kid5"),11,14);
  if(!f.pageGot)hs3(11,61,"櫃檯的暗屜",drawer7_4,15,8);
  if(!f.cardOn)hs3(29,54.5,"放喜帖的抽屜",cardDrawer4,11,7);
  if(f.pageGot)hs3(41,75,"桌子",function(){dropSel1();enterCloseup("c4write")},36,13);
  hs3(52,38,"門口",tell4("door5"),20,28);
  hs3(31.5,41,"後間的布簾，老掌櫃的房間",function(){dropSel1();go4("old")},13,10);
}

/* ================= 題 7：他不肯放手 ================= */
var FIST4=[["ros","名冊",19,60,18,10],["cloth","擰乾的濕布",81,60,20,10],["water","水碗，沾濕他的嘴唇",81,76,18,9]];
function fistArt4(k){return {ros:function(){return artImg("item_roster")},
  cloth:function(){return '<svg viewBox="0 0 120 70"><path d="M8 30Q30 6 58 16T112 22Q116 44 100 58Q70 48 46 60T10 54Z" fill="#c9c4b2" stroke="#3d382c" stroke-width="4"/><path d="M22 34Q48 22 98 30M20 46Q52 36 94 46" fill="none" stroke="#8f8a78" stroke-width="3"/></svg>'},
  water:function(){return '<svg viewBox="0 0 120 74"><path d="M10 22H110Q104 66 60 68Q16 66 10 22Z" fill="#b9b09a" stroke="#241c12" stroke-width="4"/><ellipse cx="60" cy="22" rx="50" ry="14" fill="#5e7780" stroke="#241c12" stroke-width="4"/><path d="M34 20Q56 12 84 20" stroke="#cfe0e2" stroke-width="3" fill="none" opacity=".7"/></svg>'}}[k]()}
function fistView4(f){
  return tg1("fist",50,31,44,34,f.hand7?"兩隻手，按住不放":"老掌櫃的手",f.hand7?'<div class="over7">'+artImg("scene_hand_gu")+'<i class="hold4"></i></div>':"")+tg1("thumb",37,20,12,7,"他的拇指","")+
    FIST4.map(function(a){return pc1(a[0],fistArt4(a[0]),a[2],a[3],a[4],a[5],a[1])}).join("")+(f.hand7?"":pc1("hand",artImg("scene_hand_gu"),50,69,24,28,"顧長生的手"));
}
function fistMount4(box,f){
  var fist=box.querySelector('[data-target="fist"]'),tm=null,over=false,taps=0;if(!fist)return;
  function hint(ls){var a=miss2("fist",ls,q4("長生。你把東西放下。"));if(a&&a.length)say(a)}
  function done(){clearTimeout(tm);tm=null;open7_4()}
  function begin(){if(tm)return;tm=setTimeout(done,2800);var i=box.querySelector(".hold4");if(i)i.classList.add("go")}
  function stop(){if(!tm)return;clearTimeout(tm);tm=null;var i=box.querySelector(".hold4");if(i)i.classList.remove("go")}
  wirePieces(box,function(p,t){
    if(f.keyGot)return;
    if(t==="thumb"&&!p){dropSel1();say(seenT4("thumb"));return}
    if(p==="hand"){stop();dropSel1();f.hand7=true;cupSnd();renderCloseupItems();toast("按住，別放開");return}
    if(f.hand7&&!p){if(++taps>=3)done();return}
    dropSel1();
    /* 兒子會做的事：不算按錯鍵，但一樣數次數，第三次才給方向 */
    if(p==="cloth"||p==="water"){
      noiseBurst(.25,.06,p==="cloth"?900:1700);var c=f.miss=f.miss||{},ls=seenT4(p+"7");c.fist=(c.fist||0)+1;
      say(c.fist%3?ls:ls.concat(q4("長生。你把東西放下。")));return;
    }
    if(p){tight4();shakeEl('[data-target="fist"]');hint([]);return}
    say(miss2("fist",q4("會痛的。"),q4("長生。你把東西放下。")));
  },{onMove:function(id,x,y){
      if(id!=="hand")return;var r=fist.getBoundingClientRect(),in1=x>r.left&&x<r.right&&y>r.top&&y<r.bottom+r.height*.3;
      if(in1&&!over)threadSnd();over=in1;$("closeupBg").classList.toggle("loose4",in1);if(in1)begin();else stop();
    },onMiss:function(){stop();$("closeupBg").classList.remove("loose4")}});
  if(!f.hand7)return;
  fist.addEventListener("pointerdown",function(e){if(!S||S.busy)return;try{fist.setPointerCapture(e.pointerId)}catch(x){}audio();begin()});
  ["pointerup","pointercancel"].forEach(function(n){fist.addEventListener(n,function(){if(tm){stop();if(taps<1)tight4()}})});
}
function open7_4(){
  var f=S.flags;if(f.keyGot)return;f.keyGot=true;$("closeupBg").classList.remove("loose4");
  say(tale4("ans7",{"一根，一根":function(){successSnd();showCloseup("c4fist");renderCloseupItems()}}),function(){pick4("key4",1,55,29,function(){goBack();renderHotspots();renderProgress();updateObjective()})});
}
function drawer7_4(){
  var f=S.flags;
  if(f.drawOpen){dropSel1();enterCloseup("c4ring");return}
  if(!useSel("key4")){dropSel1();say(seenT4("secret"));return}
  f.drawOpen=true;take("key4");enterCloseup("c4ring");
  say(tale4("key7",{"鑰匙轉了":function(){tickSnd(true);setTimeout(drawerSnd,350)}}));
}
function ringMount4(box,f){
  wirePieces(box,function(){
    if(f.pageGot||f.ringing)return;f.ringing=true;f.pageGot=true;
    pick4("ring4",1,32,20,function(){
      say(tale4("ring7",null,0,"盒底還壓著"),function(){
        say(tale4("ring7",null,"盒底還壓著"),function(){
          give("page4",1);swap3("c4page");
          say(tale4("q8",{"燈花爆了一聲":crackSnd}),function(){S.view=null;S.history=[];hideCloseup();renderHotspots();renderProgress();updateObjective()});
        });
      });
    });
  });
}
function pageView4(f){return ci1('<div class="pgtxt4">'+DOCS.d4page.body.map(function(l){return "<p>"+l.replace(/[{}]/g,"").replace(/<\/?b>/g,"")+"</p>"}).join("")+"</div>",55.5,49,60,48,"flat3")}

/* ================= 題 8：寫契 ================= */
function cardDrawer4(){
  var f=S.flags;dropSel1();
  if(!f.pageGot){say(seenT4("drawer"));return}
  if(f.cardOn){enterCloseup("c4write");return}
  takeCard4(function(){enterCloseup("c4write")});
}
function takeCard4(cb){var f=S.flags;drawerSnd();say(tale4("card8",{"鋪平":paperSnd}),function(){f.cardOn=true;renderHotspots();cb();updateObjective();say(tale4("count8"))})}
/* 喜帖背面的字：row 是寫好的契，lamp 是燈在後面時透過來的影子 */
function deed4(o){
  function col(x,top,name,cls){return ci1('<div class="deed4"><small>'+top+"</small></div>",x,23.5,9,12,"flat3")+(name?ci1('<div class="dname4 '+(cls||"")+'">'+name+"</div>",x,45,12,31,"flat3"):"")}
  var h="";
  if(o.lamp)h+=ci1('<i class="glowc4"></i>',50,41,64,50,"flat3");
  if(o.lamp&&!o.gu)h+=ci1('<div class="dname4 sh4">顧長生</div>',69,45,12,31,"flat3");
  if(o.lamp&&!o.qing)h+=ci1('<div class="dname4 sh4 big4b">沈青蘅</div>',40,45,14,35,"flat3");
  if(o.gu)h+=col(69,"立契人","顧長生","mir4")+ci1('<div class="deed4">借壽二十年</div>',56,34,8,30,"flat3")+ci1('<div class="deed4 sm4">民國三年九月十六立</div>',25.5,42,8,46,"flat3")+col(40,"見證人",o.qing?"沈青蘅":"","mir4 big4b");
  if(o.seal)h+=ci1('<b class="seal4">生</b>',56,57.5,14,7.9,"flat3");
  return h;
}
function lampPiece4(f){return tg1("lamp",f.lampB?50:84,f.lampB?11:33,16,14,f.lampB?"把燈移回來":"把燈移到喜帖後面",'<div class="lampt4">'+LAMP4SVG+"</div>")}
function abacus4(n){
  function rod(n,x){var s='<path d="M'+x+' 4V96" stroke="#2a180b" stroke-width="3"/>',up=n>=5,lo=n%5,i;
    s+='<ellipse cx="'+x+'" cy="'+(up?24:12)+'" rx="12" ry="6.5" fill="#6d3c1a" stroke="#1c0d04" stroke-width="2"/>';
    for(i=0;i<4;i++)s+='<ellipse cx="'+x+'" cy="'+(i<lo?41+i*12.5:52+i*12.5)+'" rx="12" ry="6" fill="#6d3c1a" stroke="#1c0d04" stroke-width="2"/>';return s}
  var t=n*25;   /* 每個孩子兩年半；三排是十、個、半 */
  return '<svg viewBox="0 0 100 100" preserveAspectRatio="none"><rect x="2" y="2" width="96" height="96" rx="4" fill="#a37a42" stroke="#1c0d04" stroke-width="4"/><path d="M4 32H96" stroke="#2a180b" stroke-width="4"/>'+rod(Math.floor(t/100),21)+rod(Math.floor(t/10)%10,50)+rod(t%10,79)+"</svg>";
}
var CN4="〇一二三四五六七八九";
function year4(c){var n=Math.floor(c*2.5),h=c%2?"半":"",o=n%10;return (n<10?(n===2?"兩":CN4[n]):(n>19?"二":"")+"十"+(o?CN4[o]:""))+"年"+h}
/* 名冊攤在算盤旁邊：點一個名字，加兩年半。墨色不變，只在旁邊記一筆 */
function countView4(f){
  var c=f.cnt||[],h=ci1('<div class="ros11"></div>',50,40,80,36,"flat3"),k=ink4(f).a;
  KIDS4.forEach(function(n,i){var on=c.indexOf(i)>=0;h+=tg1("n"+i,50+(3.5-i)*9.6,40,9.4,34,n+(on?"，算過了":""),'<div class="cnt4"><span style="opacity:'+(.42+k[i]*.5)+'">'+n+"</span>"+(on?"<i></i>":"")+"</div>")});
  return h+ci1(abacus4(c.length),33,70,34,14,"flat3")+ci1('<b class="yr4">'+year4(c.length)+"</b>",33,79.6,34,4,"flat3")+benchBtn("year","就這個數",74,73);
}
function writeView4(f){
  if(!f.cardOn)return tg1("white",28,28,34,22,"一張白紙",paper4("","blank4"))+tg1("bill",71,28,34,22,"生記的送貨單",paper4("生記紙舖<br>送貨單","bill4"))+tg1("ros",28,55,34,20,"名冊",artImg("item_roster"))+tg1("draw",71,56,36,13,"抽屜",DRAWER4)+ci1(DISH4,50,75,24,9,"flat3");
  var h=deed4({lamp:f.lampB,gu:f.wroteG})+lampPiece4(f);
  if(f.wroteG)return h;
  if(!f.yearOk)return countView4(f);
  h+=tg1("gu",69,45,17,32,"靠右的位置","")+tg1("qing",40,45,17,35,"靠左的位置","");
  h+=tg1("dish",21,77,28,16,"研硃砂",f.ground?"":'<i class="grit4"></i>');
  return h+pc1("brush",BRUSH4,82,71,13,13,"筆");
}
function writeMount4(box,f){
  function m(k,a,b){say(miss2(k,q4(a),q4(b)))}
  var PP="它得先認得你。";
  wirePieces(box,function(p,t){
    if(f.wroteG)return;dropSel1();
    if(!f.cardOn){
      if(t==="draw"){takeCard4(function(){showCloseup("c4write");renderHotspots()});return}
      dropSnd();shakeEl('[data-target="'+t+'"]');
      if(t!=="ros")$("useAnim").innerHTML='<i class="bead4"></i>';
      m("paper",{white:"它不認。",bill:"這是店的名字，不是你的。",ros:"那是要救的人。"}[t],PP);return;
    }
    if(t==="lamp"){f.lampB=!f.lampB;creakSnd();renderCloseupItems();return}
    if(!f.yearOk){
      var i=+t.slice(1),c=f.cnt=f.cnt||[];if(c.indexOf(i)>=0)return;
      c.push(i);tickSnd(true);murmur4("g",KIDS4[i]);renderCloseupItems();toast(KIDS4[i]+"。");
      var ls=(i===7?tale4("lu8"):[]).concat(c.length===4?tale4("four8"):[]);if(ls.length)say(ls);return;
    }
    if(t==="dish"){if(f.ground)return;f.ground=true;noiseBurst(.6,.12,1500);renderCloseupItems();toast("硃砂研好了");return}
    if(p!=="brush")return;
    if(!f.ground){shakeEl('[data-target="dish"]');return}
    if(!f.lampB){slide4();var ls=miss2("pos",[],q4("照名字寫。你的名字。"));if(ls.length)say(ls);return}
    if(t==="qing"){slide4();say(miss2("pos",g4("……不是這裡。"),q4("照名字寫。你的名字。")));return}
    f.wroteG=true;paperSnd();renderCloseupItems();box.classList.add("inkin4");
    after3(1500,function(){box.classList.remove("inkin4");say(tale4("ans8",{"把燈移開了":function(){f.lampB=false;creakSnd();renderCloseupItems()}}),steal4)});
  });
  onAct(box,"year",function(){
    dropSel1();if((f.cnt||[]).length<8){say(q4("還沒完。名冊上還有人。"));return}
    f.yearOk=true;successSnd();renderCloseupItems();
  });
}

/* ================= 題 9：少念的四個字 ================= */
function steal4(){
  var f=S.flags;S.view=null;S.history=[];hideCloseup();f.qing9=true;f.lampB=false;setPov("qing");renderHotspots();renderProgress();doorOpenSnd();
  say(tale4("sign0",{"腳步聲往巷口走":function(){steps4(5,true)},"撞上了架子":function(){noiseBurst(.2,.2,500)}}).concat(tale4("open9",{"重新攤開":paperSnd})),function(){renderHotspots();updateObjective();omit4()});
}
/* 找出沒念的那一句：缺頁一句一句可以點，翻過去是剛才念的 */
function omit4(){
  var f=S.flags,side=0,top=[0,0],msg="";
  function page(){return DOCS.d4page.body.map(function(l){return l?"<p>"+l.replace(/[{}]/g,"").replace(/<\/?b>/g,"").match(/[^。]+。/g).map(function(s){return '<button class="omit4s">'+s+"</button>"}).join("")+"</p>":'<p class="doc-gap"></p>'}).join("")}
  function said(){return TALE4.recite9.map(function(s){return s.charAt(0)==="n"?'<p class="doc-note">（'+s.slice(1)+"）</p>":"<p>"+s.slice(1)+"</p>"}).join("")}
  (function draw(){
    openModal('<div class="doc doc-manual" id="docPaper">'+(side?'<h3 class="doc-title">我剛才念的</h3>'+said():'<h3 class="doc-title">借　壽</h3>'+page())+'</div><p class="omit4m" id="omM" aria-live="polite">'+(side?"":msg||"少念的，是哪一句？")+'</p><div class="omit4b"><button class="choice-btn paper-strip" id="omF">'+(side?"看缺頁":"我剛才念的")+'</button><button class="card-x" id="mClose" aria-label="放回去">✕</button></div>',true);
    var card=$("modalCard"),paper=$("docPaper"),done=false;card.classList.add("doc-card");paper.scrollTop=top[side];
    $("omF").addEventListener("click",function(){if(done)return;paperSnd();top[side]=paper.scrollTop;side=1-side;draw()});
    $("mClose").addEventListener("click",function(){if(done)return;clickSnd();closeModal();renderHotspots()});
    Array.prototype.forEach.call(paper.querySelectorAll(".omit4s"),function(b){b.addEventListener("click",function(){
      if(done)return;
      if(b.textContent!=="證者亦同。"){
        var m=f.miss=f.miss||{};m.omit=(m.omit||0)+1;failSnd();
        msg="沈青蘅："+(m.omit%3?"這句念了。":"我念完「不作數」，燈花響了。");$("omM").textContent=msg;
        b.classList.remove("shake");void b.offsetWidth;b.classList.add("shake");return;
      }
      done=true;f.omitOk=true;f.doc_d4page=true;b.classList.add("hit4s");$("omM").textContent="";tone(300,.7,"sine",.05,190);
      after3(1500,function(){closeModal();renderHotspots();if(S.view)renderCloseupItems();updateObjective();say(tale4("page9"),libo4)});
    })});
  })();
}
/* 漏句找到、燈也在後面：紙上只有兩個名字 */
function libo4(){var f=S.flags;if(f.liboSaid||!f.omitOk||!f.lampB||S.view!=="c4sign")return;f.liboSaid=true;say(tale4("libo9"))}
function signView4(f){
  if(f.signOn){
    var n=f.tn||0,h='<div class="dim4"></div>';
    for(var i=0;i<n;i++)h+=ci1('<div class="done4c mir4x">'+"沈青蘅"[i]+"</div>",30+i*20,68,14,8,"flat3");
    return h+(n<3?ci1('<canvas class="tr4" role="button" tabindex="0" aria-label="沿著影子寫「'+"沈青蘅"[n]+'」"></canvas>',50,40,62,34.9):"");
  }
  return deed4({lamp:f.lampB,gu:1})+lampPiece4(f)+tg1("cell",40,45,17,34,"見證人那一格",'<i class="dash4"></i>')+tg1("other",69,45,17,34,"立契人那一格","")+pc1("brush",BRUSH4,82,69,13,13,"筆")+(f.omitOk?"":benchBtn("page","再看缺頁",27,81))+benchBtn("wait","等他回來",f.omitOk?50:66,81);
}
function signMiss4(ls){return miss2("sign",ls,q4("這張紙上，還有誰的名字？"))}
function signMount4(box,f){
  if(f.signOn){traceMount4(box,f);return}
  wirePieces(box,function(p,t){
    dropSel1();
    if(t==="lamp"){f.lampB=!f.lampB;creakSnd();renderCloseupItems();libo4();return}
    if(p!=="brush"){shakeEl('[data-piece="brush"]');return}
    if(!f.omitOk){say(q4("再看一次。"),omit4);return}
    if(!f.lampB){slide4();say(signMiss4(q4("看不清楚。")));return}
    if(t==="other"){slide4();say(signMiss4(q4("不收。")));return}
    markPoint("題 9・簽名以前");
    say(tale4("pre9"),function(){f.signOn=true;f.tn=0;f.tr=[];renderHotspots()});
  });
  onAct(box,"page",function(){dropSel1();omit4()});
  onAct(box,"wait",function(){dropSel1();say(seenT4("wait9",{"哭到一半":function(){babyCry4()}}))});
}
/* 沿著影子寫：墨只落在筆畫上，寫滿一個字就停 */
function traceMount4(box,f){
  S.history=f.tn||(f.tr||[]).length?[]:S.history;updateBack();
  var cv=box.querySelector(".tr4");if(!cv)return;
  var W=cv.width=cv.height=Math.max(80,Math.round(cv.clientWidth*2)),x=cv.getContext("2d"),ch="沈青蘅"[f.tn||0],pts=f.tr=f.tr||[],down=false,R=.075;
  var g=document.createElement("canvas"),q=g.getContext("2d"),ink=document.createElement("canvas"),k=ink.getContext("2d");g.width=g.height=ink.width=ink.height=W;
  q.translate(W,0);q.scale(-1,1);q.font="900 "+W*.84+"px "+getComputedStyle($("phone")).fontFamily;q.textAlign="center";q.textBaseline="middle";q.fillStyle="#000";q.fillText(ch,W/2,W*.52);
  var d=q.getImageData(0,0,W,W).data,cells=[],st=Math.round(W/22);
  for(var yy=st>>1;yy<W;yy+=st)for(var xx=st>>1;xx<W;xx+=st)if(d[(yy*W+xx)*4+3]>140)cells.push([xx/W,yy/W]);
  function left(){return cells.filter(function(c){return !pts.some(function(p){return Math.hypot(p[0]-c[0],p[1]-c[1])<R})})}
  function draw(all){
    x.clearRect(0,0,W,W);x.globalAlpha=.42;x.drawImage(g,0,0);x.globalAlpha=1;
    k.globalCompositeOperation="source-over";k.clearRect(0,0,W,W);k.fillStyle=all?"#170a06":"#e2422f";
    if(all)k.fillRect(0,0,W,W);else pts.forEach(function(p){k.beginPath();k.arc(p[0]*W,p[1]*W,R*W,0,7);k.fill()});
    k.globalCompositeOperation="destination-in";k.drawImage(g,0,0);x.drawImage(ink,0,0);
  }
  function add(a,b){
    var l=pts[pts.length-1];if(l&&Math.hypot(l[0]-a,l[1]-b)<.022)return;
    pts.push([+a.toFixed(3),+b.toFixed(3)]);if(S.history.length){S.history=[];updateBack()}
    draw();if(left().length<=cells.length*.1)finish();
  }
  function finish(){
    down=false;var n=f.tn||0;f.tn=n+1;f.tr=[];draw(true);tone(300,.5,"sine",.05,190);
    after3(700,function(){
      if(n<2)renderHotspots();
      say(tale4("zi"+(n+1),n===2?{"鑼響了一聲":gong}:null),n<2?function(){renderHotspots()}:guBack4);
    });
  }
  function can(){return S&&!S.busy&&cv.isConnected}
  function at(e){var r=cv.getBoundingClientRect();return [(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height]}
  var pv=null;
  cv.addEventListener("pointerdown",function(e){if(!can())return;audio();down=true;pv=at(e);try{cv.setPointerCapture(e.pointerId)}catch(z){}add(pv[0],pv[1]);e.preventDefault()});
  cv.addEventListener("pointermove",function(e){
    if(!down||!can())return;var p=at(e),s=Math.max(1,Math.ceil(Math.hypot(p[0]-pv[0],p[1]-pv[1])/.045)),o=pv;pv=p;
    for(var i=1;i<=s&&down;i++)add(o[0]+(p[0]-o[0])*i/s,o[1]+(p[1]-o[1])*i/s);
  });
  ["pointerup","pointercancel"].forEach(function(n){cv.addEventListener(n,function(){down=false})});
  cv.addEventListener("keydown",function(e){if((e.key!=="Enter"&&e.key!==" ")||!can())return;e.preventDefault();left().slice(0,16).forEach(function(c){if(can())add(c[0],c[1])})});
  draw();
}
function guBack4(){
  var f=S.flags;f.signOn=false;f.signed=true;S.view=null;S.history=[];hideCloseup();renderHotspots();renderProgress();
  say(tale4("guBack",{"門開了":doorOpenSnd}),function(){
    f.court=true;setPov("gu");go4("courtyard");
    say(tale4("yard",{"布包動了一下":threadSnd}),function(){renderHotspots();updateObjective()});
  });
}

/* ================= 天井 ================= */
function hsCourt4(f){
  hs3(17,84,"水井",tell4("well"),26,12);
  if(!f.eightOk)hs3(63,53,"長明燈",tell4("lamp"),15,14);
  hs3(46,82,"竹籃裡的嬰兒",function(){dropSel1();say(f.lp7?seenT4("cloth"):seenT4("babyY"))},22,9);
  if(!f.sealed)hs3(77,68.4,"壓在燈下的喜帖",function(){enterCloseup("c4seal")},15,7);
  if(!f.eightOk)hs3(f.sealed?63:52,64.5,"一排小燈",function(){
    dropSel1();
    if(!f.sealed){say(tale4("yard",null,"摸到了那枚扳指"));return}
    enterCloseup("c4lamps");if(!f.lp){f.lp={lit:[0,0,0,0,0,0,0],hand:-1,back:[]};renderHotspots();say(tale4("lamps0"))}
  },f.sealed?62:36,7);
  if(f.eightOk&&!f.rosDone)hs3(47,68.4,"長桌上的名冊",roster10_4,18,8);
  else if(!f.eightOk)hs3(41,70.6,"名冊",function(){dropSel1();openDoc("d4roster")},16,4.6);
}
function sealView4(f){return deed4({gu:1,qing:1,seal:f.sealed})+(f.sealed?"":tg1("seal",56,57,20,12,"用印的地方",'<i class="dash4"></i>'))}
function sealMount4b(box,f){
  wirePieces(box,function(){
    if(f.sealed)return;
    if(!useSel("ring4")){dropSel1();shakeEl('[data-target="seal"]');return}
    f.sealed=true;knockHit();renderCloseupItems();
    after3(700,function(){
      take("ring4");if(has("page4"))take("page4");
      say(tale4("seal"),function(){
        say(tale4("seal2",{"一起彎了一下":function(){windGust(1.2)},"啪。":function(){noiseBurst(.12,.5,900);knockHit()}}),function(){S.view=null;S.history=[];hideCloseup();renderHotspots();renderProgress();updateObjective()});
      });
    });
  });
}

/* ================= 題 10：分燈 ================= */
/* 名字、還剩幾筆、名冊第幾行 */
var LAMP4=[["阿弟",8,5],["桂花",8,6],["阿滿",8,3],["秀英",8,4],["石頭",5,2],["阿桃",3,1],["程硯秋",2,0]];
function lit4(a){return a.reduce(function(s,v){return s+(v?1:0)},0)}
function stroke4(lp,i){return LAMP4[i][1]-lit4(lp.lit)}
function nb4(a,i){return !!(a[i-1]||a[i+1])}
function free4(a,h){return h<0||!a[h]||h<4||nb4(a,h)}
/* 從這一步還有沒有辦法把七盞都點亮 */
function solv4(a,h){
  var n=lit4(a);if(n===7)return true;
  for(var i=0;i<7;i++){
    if(a[i])continue;var h2=h;
    if(i>3&&!nb4(a,i)&&h!==i){if(!free4(a,h))continue;h2=i}
    var bad=false;for(var j=0;j<7;j++)if(j!==i&&!a[j]&&LAMP4[j][1]-n-1<1)bad=true;
    if(bad)continue;var b=a.slice();b[i]=1;if(solv4(b,h2))return true;
  }
  return false;
}
function oil4(f){return 40-2.5*((f.lp?lit4(f.lp.lit):0)+(f.eightOk?1:0))}
function gauge4(f){var o=oil4(f),s="",i;for(i=0;i<=40;i+=2)s+='<path d="M'+(i%10?26:18)+" "+(96-i*2.3)+'H36" stroke="#d9bf86" stroke-width="'+(i%10?1:2)+'"/>';return '<svg viewBox="0 0 60 100" preserveAspectRatio="none" role="img" aria-label="長明燈的油，剩'+o+'格"><rect x="36" y="4" width="16" height="92" fill="#120a05" stroke="#8a6a34" stroke-width="2"/><rect x="38" y="'+(96-o*2.3)+'" width="12" height="'+o*2.3+'" fill="#e7a63c"/>'+s+"</svg>"}
function lx4(i){return 15.2+i*11.6}
function lampsView4(f){
  var lp=f.lp||{lit:[],hand:-1},h=ci1(artImg("scene_long_lamp"),50,20,13.5,18,"flat3")+ci1(FIRE4,50,10.5,13,10,"flat3 nofx4")+ci1(gauge4(f),64,20,9,17,"flat3")+tg1("long",50,20,14,18,"長明燈","");
  h+=ci1('<div class="base4">一燈起，餘名減一筆。<br>弱火須相依，無鄰，以手護之。</div>',50,33,84,5.6,"flat3");
  LAMP4.forEach(function(a,i){
    var x=lx4(i),on=lp.lit[i],s=on?9:stroke4({lit:lp.lit||[]},i);
    h+=tg1("l"+i,x,47,11.6,17,a[0]+"的燈，"+(on?"亮著":s<6?"名字剩"+s+"筆":"還沒亮"),'<div class="lamp4c'+(i>3?" thin4":"")+(on?" on4":"")+'">'+(on?FIRE4:'<i class="wk4"></i>')+artImg("scene_small_lamp")+"<b>"+a[0]+"</b>"+(!on&&s<7?tally4(s):"")+"</div>");
    if(lp.hand===i)h+=ci1(cuph4(),x,46.5,19,10,"flat3 cup4");
  });
  if(f.lp7)h+=tg1("eight",50,63,20,10,"第八盞燈",'<div class="lamp4c">'+(f.eightOk?FIRE4:"")+artImg("scene_small_lamp")+"</div>");
  else h+=pc1("hq",cuph4(),26,73,32,14,"沈青蘅的手")+pc1("hg",'<div class="torch4">'+FIRE4+artImg("scene_hand_gu")+"</div>",74,72,18,16,"顧長生的手，帶著火");
  return h;
}
function lampsMount4(box,f){
  function back(){var lp=f.lp,c;while(!solv4(lp.lit,lp.hand)&&lp.back.length){c=lp.back.pop();lp.lit=c[0];lp.hand=c[1]}autosave(true)}
  function miss(ls,cls,i){
    var lp=f.lp,t=box.querySelector('[data-target="l'+i+'"]');if(t)t.classList.add(cls);
    /* 這一步已經來不及救誰：先讓那個名字閃，再退回 */
    if(!solv4(lp.lit,lp.hand)){var w=-1;lp.lit.forEach(function(v,j){if(!v&&(w<0||stroke4(lp,j)<stroke4(lp,w)))w=j});t=box.querySelector('[data-target="l'+w+'"]');if(t)t.classList.add("blur4c")}
    ls=miss2("lamp",ls,q4("剩兩筆的，能等到第幾盞？"));S.busy=true;
    after3(1500,function(){back();renderCloseupItems();say(ls)});
  }
  wirePieces(box,function(p,t){
    dropSel1();var lp=f.lp;if(!lp||t==="long")return;
    if(t==="eight"){if(f.eightOk)return;enterCloseup("c4eight");if(!(f.told||{}).eight)say(seenT4("eight"));return}
    if(f.lp7||!p)return;
    var i=+t.slice(1),a=lp.lit;
    if(p==="hq"){
      if(lp.hand===i)return;
      if(!free4(a,lp.hand)){miss(q4("還不行。"),"lean4c",lp.hand);return}
      lp.back.push([a.slice(),lp.hand]);lp.hand=i;threadSnd();renderCloseupItems();return;
    }
    if(a[i])return;
    if(i>3&&!nb4(a,i)&&lp.hand!==i){noiseBurst(.4,.14,1600);miss(q4("再來。"),"out4c",i);return}
    for(var j=0;j<7;j++)if(j!==i&&!a[j]&&LAMP4[j][1]-lit4(a)-1<1){tone(300,.6,"sine",.06,150);miss(q4("停！"),"blur4c",j);return}
    var n=lit4(a);lp.back.push([a.slice(),lp.hand]);a[i]=1;if(lit4(a)===7)f.lp7=true;   /* 先記下，這時重新整理才接得到第八盞 */
    strikeSnd();babyCry4(500);renderCloseupItems();autosave(true);
    after3(900,function(){
      /* 每個孩子的一句只說一次；退回重點不重說 */
      var m=f.litSaid=f.litSaid||{},kk=["kid6","kid5b","kid3","kid4","kid1","kid2"][i],ls=[];
      if(i===6){if(!m[6])ls=n||m.first?tale4("yanLit"):tale4("firstYan")}
      else ls=(n||m.first?[]:tale4("first")).concat(m[i]?[]:tale4(kk));
      m[i]=m.first=1;
      if(f.lp7)ls=ls.concat(tale4("seven"));
      renderCloseupItems();if(ls.length)say(ls,renderHotspots);
    });
  });
}
/* 後半：第八盞 */
/* 燈座圖上七道淺槽的外端和內端 */
var GROOVE4=[[25.7,36.9,45,36.9],[27.5,41.6,45.6,38.1],[34.4,46.3,46.2,39.6],[49.8,48.3,50,39.9],[65.3,46.3,53.6,39.4],[72.4,41.7,54.5,38],[73.9,36.9,55,36.9]];
var newWk4=-1;   /* 剛抽出來的那一絲，畫它落進淺槽 */
function eightView4(f){
  var wk=f.wk||[],h="",all=wk.length===7&&lit4(wk.map(function(v){return v===2}))===7;
  h+=tg1("long",17,60,14,18,"長明燈",artImg("scene_long_lamp"))+ci1('<div class="base4 b84">陸景行。未滿月，無芯，不計筆。</div>',50,68,60,4,"flat3");
  if(!f.twist)h+=ci1('<svg class="full3" viewBox="0 0 100 100" preserveAspectRatio="none">'+GROOVE4.map(function(g,i){return wk[i]===2?'<path d="M'+g[0]+" "+g[1]+"L"+g[2]+" "+g[3]+'" stroke="#f4e8c8" stroke-width="4" vector-effect="non-scaling-stroke" stroke-linecap="round" fill="none"'+(i===newWk4?' class="wkin4"':"")+"/>":""}).join("")+"</svg>",50,50,100,100,"flat3");newWk4=-1;
  h+=tg1("plate",50,36.5,74,32,"第八盞的燈座","");
  h+=tg1("bowl",50,33,16,9,"燈座中間",f.twist?'<svg viewBox="0 0 40 60"><path d="M20 58Q12 46 20 36T20 14" stroke="#f4e8c8" stroke-width="6" fill="none"/></svg>':"");
  LAMP4.forEach(function(a,i){var x=lx4(i);
    h+=tg1("s"+i,x,77.6,11.6,9,a[0]+"的燈"+(wk[i]?"，抽過一絲":""),'<div class="lamp4c sm4c on4">'+FIRE4+artImg("scene_small_lamp")+"<b>"+a[0]+"</b>"+(wk[i]?'<i class="nick4"></i>':"")+"</div>");
  });
  if(all&&!f.twist)h+=benchBtn("twist","捻成一條",50,57);
  return h+pc1("fire",'<div class="torch4 t84">'+FIRE4+"</div>",82,59,15,12,"火");
}
function eightMount4(box,f){
  function no(ls){say(miss2("wick",ls,q4("他的衣服，是七家的布。燈芯也一樣。")))}
  function quiet(){failSnd2_4();var m=f.miss=f.miss||{};m.wick=(m.wick||0)+1;if(m.wick%3===0)say(q4("他的衣服，是七家的布。燈芯也一樣。"))}
  wirePieces(box,function(p,t){
    dropSel1();if(f.eightOk)return;var wk=f.wk=f.wk||[0,0,0,0,0,0,0],n=lit4(wk.map(function(v){return v===2}));
    if(t==="long"){if(p!=="fire")no(q4("你的不行。你的要留著。"));return}
    if(p==="fire"){
      if(t!=="bowl"&&t!=="plate")return;
      if(!n){noiseBurst(.3,.12,1800);quiet();return}
      if(n<7){noiseBurst(.4,.12,1500);no(q4("不夠。"));return}
      if(!f.twist){noiseBurst(.4,.12,1500);no(q4("還沒捻。"));return}
      f.eightOk=true;strikeSnd();renderCloseupItems();
      after3(500,function(){
        blackSay(black4("lit8","eight4",{"站住了。":{lock:400},"然後，他哭了":{snd:function(){babyCry4()},lock:500},"此起彼落":{snd:function(){babyCry4();babyCry4(700);babyCry4(1500)}}}),function(){S.view=null;S.history=[];hideCloseup();renderHotspots();renderProgress();updateObjective()});
      });return;
    }
    if(t.charAt(0)!=="s")return;
    /* 點一盞燈就抽一絲，自己落進朝著它的槽 */
    if(!wk[+t.slice(1)]){newWk4=+t.slice(1);wk[newWk4]=2;threadSnd();renderCloseupItems();return}
    {shakeEl('[data-target="'+t+'"]');no(g4("拿過了。"))}
  });
  onAct(box,"twist",function(){dropSel1();f.twist=true;threadSnd();renderCloseupItems()});
}
function failSnd2_4(){tone(190,.18,"sine",.06,120)}
function roster10_4(){
  var f=S.flags;dropSel1();
  say(tale4("ros10"),function(){
    f.rosDone=true;
    openDoc("d4roster",function(){
      say(tale4("kid10",{"爬上了長凳":function(){f.kidUp=true;paperSnd();renderHotspots()},"最小的那點火，歪了":function(){windGust(.8)}}),function(){blackSay(black4("kid10b","court4",{}),day19_4)});
    });
  });
}

/* ================= 九月十九：前鋪 ================= */
function day19_4(){
  var f=S.flags;f.d19=true;S.inv={roster4:1};S.selected=null;renderInv();setPov("qing");go4("shop");renderProgress();
  (f.told=f.told||{}).cradle=1;   /* 陸嬸的事一定會聽到；之後再點搖籃，只說最後一句 */
  say(tale4("s7",{"粥匙輕輕碰著碗":cupSnd}).concat(tale4("hum7"),tale4("cradle")),function(){renderHotspots();updateObjective()});
}
function hsMorn4(f){
  hs3(24,78,"搖籃",tell4("cradle"),38,18);
  hs3(62,61,"門口的報紙",tell4("news"),14,7);
  hs3(44,57,"紙人小孩",tell4("kid7"),11,13);
  hs3(54,37,f.byeOk?"店門，跨出去":"街上",f.byeOk?function(){dropSel1();enterCloseup("c4out");if(!(f.told||{}).door12)say(seenT4("door12"))}:tell4("street7"),20,28);
  hs3(31.5,41,"深藍布簾",function(){dropSel1();if(f.byeOk){say(tale4("ans12",null,"店裡沒有人回答我","我提起筆"));return}say(tale4("s7",null,"深藍布簾","量過了"))},13,9);
  if(!f.cardOut)hs3(29,54.5,"放喜帖的抽屜",function(){
    dropSel1();
    f.cardOut=true;drawerSnd();
    say(tale4("card11",null,0,"我把喜帖放在"),function(){pick4("card4",1,29,54,function(){say(tale4("card11",{"一起淡了一分":function(){tone(300,.9,"sine",.05,160)}},"我把喜帖放在"),function(){renderHotspots();updateObjective()})})});
  },11,7);
  /* 帳認完以後，只剩封面內側那一頁可以讀 */
  if(f.accOk)hs3(8,51,"帳本",doc3("d4cover"),15,6);
  else hs3(8,51,"帳本",function(){dropSel1();enterCloseup("c4acc");if(!(f.told||{}).acc11)say(seenT4("acc11"))},15,6);
  hs3(19,47.8,"名冊",function(){dropSel1();openDoc("d4roster")},9,5);
  if(!f.houseOk)hs3(29,45.5,"櫃檯上的聘禮",function(){dropSel1();if(f.cardOut&&f.accOk&&!f.houseOk)enterCloseup("c4house");else say(tale4("s7",null,"誰跟你計較","我把那一小卷布"))},12,6);
  if(f.houseOk&&!f.byeOk)hs3(14,44,"筆",function(){
    dropSel1();if(f.penOn){enterCloseup("c4bye");return}
    markPoint("題 12・寫退婚書以前");say(tale4("paper12"),function(){f.penOn=true;enterCloseup("c4bye")});
  },11,6);
  hs3(78,82,"工作間",function(){dropSel1();go4("work")},22,7);
}
function house4(f){
  if(f.byeOk||!f.cardOut)return .95;
  if(f.houseOk&&!f.outBoth)return .5;
  var o=f.out||{};return .5+(o.card?.22:0)+(o.gifts?.23:0);
}
/* 操作一：讓結果改變的那一行 */
function accView4(f){
  var h="";ACC4.concat([["民國三年","借 顧長生","證 沈青蘅","救八人",""]]).forEach(function(r,i){
    var t=i===5?"<b>　"+r[0]+"，"+r[1]+"</b><span>"+r[3]+"　"+r[4]+"</span>":"<b>"+r[0]+"　"+r[1]+"</b><span>"+r[2]+"　"+r[3]+"　"+r[4]+"</span>";
    h+=tg1("r"+i,50,27.6+i*7.1,84,6.7,r.join("，"),'<div class="acc4'+(f.accOk&&i===5?" hit4":"")+'">'+t+"</div>")});
  return h+benchBtn("cover","翻到封面內側",50,80.5);
}
function accMount4(box,f){
  wirePieces(box,function(p,t){
    dropSel1();var i=+t.slice(1);if(i===6){say(seenT4("acc11"));return}
    if(f.accOk||!f.cardOut)return;
    if(i!==5){say(miss2("acc",q4(i===4?"這時候還沒事。":"這一對，從頭到尾沒變過。"),q4("白玉枝做了什麼，本來沒事，後來有事？")));return}
    f.accOk=true;successSnd();renderCloseupItems();
    say(tale4("ans11a"),function(){swap3("c4house")});
  });
  onAct(box,"cover",function(){dropSel1();openDoc("d4cover",renderHotspots)});
}
/* 操作二：一樣一樣拿到門檻外 */
var HOUSE4=[["card","喜帖",18,15,9],["gifts","聘禮",36,20,8],["cup","茶杯",52,13,6.4],["box","藥箱",69,17,9],["pin","髮上的藥簪",83.5,13,8]];
function houseArt4(k){return {card:function(){return artImg("item_couple_card")},gifts:function(){return artImg("scene_gifts")},cup:function(){return CUP4},box:function(){return artImg("item_medicine_box")},pin:function(){return artImg("item_hairpin")}}[k]()}
function houseView4(f){
  var o=f.out||{},k=house4(f),h=ci1('<div class="outer4" style="background-image:url('+art("bg_shop_morning")+')"></div>',50,21,100,26,"flat3")+tg1("out",50,19,92,20,"門檻外面","")+ci1('<b class="sign3">門檻</b>',50,32,16,3,"flat3");
  h+=ci1('<div class="ros11">'+KIDS4.map(function(n){return '<span style="opacity:'+k+'">'+n+"</span>"}).join("")+"</div>",50,49,72,23,"flat3")+tg1("in",50,73,94,17,"櫃檯","");
  HOUSE4.forEach(function(a){if(o[a[0]])h+=tg1("o_"+a[0],a[2],20,a[3],a[4],"門檻外的"+a[1]+"，拿回來",houseArt4(a[0]));else h+=pc1(a[0],houseArt4(a[0]),a[2],73,a[3],a[4],a[1])});
  return h;
}
function houseMount4(box,f){
  wirePieces(box,function(p,t){
    dropSel1();if(f.houseOk)return;var o=f.out=f.out||{},b=house4(f);
    if(t.slice(0,2)==="o_"){if(p)t="out";else{delete o[t.slice(2)];dropSnd();renderCloseupItems();return}}
    if(!p||t!=="out")return;
    if(p==="pin"){threadSnd();say(tale4("pin"));return}
    o[p]=1;dropSnd();renderCloseupItems();
    if(p==="cup"){say(q4("客人也有杯子。"));return}
    if(p==="box"){say(q4("這是我的。"));return}
    if(house4(f)>b)tone(240,.8,"sine",.05,330);
    if(!(o.card&&o.gifts))return;
    f.outBoth=true;
    after3(900,function(){
      say(tale4("ans11b",{"碰著碗":cupSnd,"墨又淡了下去":function(){f.houseOk=true;f.outBoth=false;f.out={};renderCloseupItems();tone(300,.9,"sine",.05,160)}}),function(){
        f.houseOk=true;f.outBoth=false;f.out={};S.view=null;S.history=[];hideCloseup();renderHotspots();renderProgress();updateObjective();
      });
    });
  });
}

/* ================= 題 12：退婚書與三下 ================= */
var BYE4=["見字，勿來。","因我作了見證。","我不喜歡你了。","沈青蘅，退顧長生婚約。","聘禮奉還。","等孩子大了，再說。"];
var BYEX4={1:"看見這句，他今天就會追來。",2:"墨不沾。它知道我在說謊。",5:"他會等。他真的會等。"};
function byeView4(f){
  var bs=f.bs||[],h=tg1("sheet",42,35,62,35,"退婚書",paper4("","sheet4"+(f.byeOk?"":"")));
  bs.forEach(function(i,n){h+=tg1("p"+i,42,24+n*11,54,8.6,"紙上的「"+BYE4[i]+"」，拿下來",'<div class="stp4 on4">'+hw3("q",BYE4[i])+"</div>")});
  BYE4.forEach(function(t,i){if(bs.indexOf(i)<0)h+=pc1("s"+i,'<div class="stp4">'+t+"</div>",i%2?70.3:29.7,57+(i>>1)*10,40,8,"紙條，"+t)});
  return h+tg1("pen",83,40,17,20,"沾墨的筆，寫上去",BRUSH4);
}
function byeMount4(box,f){
  wirePieces(box,function(p,t){
    dropSel1();if(f.byeOk)return;var bs=f.bs=f.bs||[],i;
    if(p&&t!=="pen"){if(bs.length>2){shakeEl('[data-target="sheet"]');return}bs.push(+p.slice(1));paperSnd();renderCloseupItems();return}
    if(t.charAt(0)==="p"&&t!=="pen"){i=bs.indexOf(+t.slice(1));bs.splice(i,1);paperSnd();renderCloseupItems();return}
    if(t!=="pen")return;
    if(bs.length<3){shakeEl('[data-target="sheet"]');return}
    if(bs.slice().sort().join()!=="0,3,4"){
      box.classList.add("blot4b");after3(1100,function(){box.classList.remove("blot4b");
        /* 紙條留在原位。第六次起，每錯三次有一張洇掉 */
        var ls=miss2("bye",q4("……留不住。"),q4("理由、假話、日子。哪一樣都不能給他。")),c=f.miss.bye,x;
        if(c>=6&&c%3===0){x=bs.filter(function(v){return BYEX4[v]})[0];bs.splice(bs.indexOf(x),1);ls=q4(BYEX4[x])}
        renderCloseupItems();say(ls)});return;
    }
    f.bs=[3,4,0];successSnd();renderCloseupItems();
    after3(900,function(){
      say(tale4("ans12",{"一起濃回來了":function(){f.byeOk=true;S.view=null;S.history=[];hideCloseup();renderHotspots();tone(240,.8,"sine",.05,330)}}),function(){if(has("card4"))take("card4");renderHotspots();renderProgress();updateObjective()});
    });
  });
}
var kn4=0,knT4=null;
function outView4(f){return f.near?"":tg1("frame",13,45,26,62,"門框，敲門","")+ci1('<b class="sign3">門框</b>',12,47,14,3,"flat3")+tg1("sill",56,82,70,8,"門檻，回店裡",'<b class="sign3 mid4">回店裡</b>')}
function outMount4(box,f){
  clearTimeout(knT4);kn4=0;   /* 離開再回來，從頭數 */
  wirePieces(box,function(p,t){
    dropSel1();if(f.near)return;
    if(t==="sill"){clearTimeout(knT4);kn4=0;goBack();return}
    kn4++;knockHit();$("closeupBg").classList.remove("knk4");void $("closeupBg").offsetWidth;$("closeupBg").classList.add("knk4");
    clearTimeout(knT4);knT4=setTimeout(function(){if(!S||S.flags!==f||S.view!=="c4out")return;var n=kn4;kn4=0;judgeKnock4(n)},2000);
  });
}
function judgeKnock4(n){
  var f=S.flags;
  if(n===3){
    f.near=true;S.history=[];updateBack();steps4(4);
    after3(1300,function(){showCloseup("c4out");renderCloseupItems();say(tale4("knock3",{"簾子動了一下":threadSnd}),leave4)});return;
  }
  steps4(4);S.busy=true;
  after3(1400,function(){
    say(miss2("knock",n<3?q4("……不行。"):q4("這樣敲，連隔壁都會出來。"),q4("他一定會來開的。除非，是不許開的那種敲法。")),function(){steps4(3,true)});
  });
}
function leave4(){
  var f=S.flags;S.view=null;S.history=[];hideCloseup();f.gone=true;setPov("gu");go4("shop");
  say(tale4("after12",{"帳本自己翻開":paperSnd,"搖籃裡的孩子哭了":function(){babyCry4()},"他哭得更響了":function(){babyCry4();babyCry4(900)}}),end4);
}

/* ================= 結尾 ================= */
function end4(){
  function nm(c){return [['<div class="lname4 '+(c||"")+'">沈青蘅</div>',28,48,16,42]]}
  blackSay(black4("end1","ring4",{"遠處有人家放鞭炮":{snd:function(){for(var i=0;i<14;i++)setTimeout(crackSnd,i*150+Math.random()*90)}},"把店門關上了":{snd:doorOpenSnd},"後來，沈青蘅嫁了人":{bg:"mother4"},"幾年後的一個深夜":{bg:"led4",snd:paperSnd,over:nm("pale4")},"忽然濃得像剛寫上去":{over:nm("dark4"),lock:900},"民國十五年":{bg:"visit4"}}),function(){
    var f=S.flags;f.cutOn=true;S.inv={};S.selected=null;renderInv();S.scene="shop";S.history=[];S.view="c4cut";setSceneBg();showCloseup("c4cut");renderHotspots();renderProgress();
    say(tale4("cut"),updateObjective);
  });
}
/* 沿著線剪。剪歪了就停住，從停的地方接著剪 */
function cutView4(f){
  var y=f.cutY||0;
  return ci1('<div class="deedp4"><div><b>還命契</b></div><div>民國三年九月十六立</div><div>立契人　顧長生</div><div>借壽二十年</div><div>借者親還，須有身</div><div class="wit4'+(f.cutDone?" gone4":"")+'"><i></i>見證人　沈青蘅</div></div>',50,44,84,54,"flat3")+
    ci1('<div class="cutln4"><i style="height:'+y+'%"></i></div>',29,44,3,50,"flat3")+(f.cutDone?"":'<button class="bp scis4" aria-label="剪刀，沿著線往下剪" style="'+scisPos4(y)+'">'+SCIS4+"</button>");
}
function scisPos4(y){var p=fr1(29,19+y*.5+4.5,17,14);return "left:"+p[0]+"%;top:"+p[1]+"%;width:"+p[2]+"%;height:"+p[3]+"%"}
function cutMount4(box,f){
  var el=box.querySelector(".scis4"),ln=box.querySelector(".cutln4"),st=null;if(!el)return;
  function set(y){f.cutY=Math.min(100,y);el.style.cssText=scisPos4(f.cutY);ln.firstChild.style.height=f.cutY+"%";if(f.cutY>=100)done()}
  function done(){
    st=null;if(f.cutDone)return;f.cutDone=true;paperSnd();dropSnd();renderCloseupItems();
    after3(900,function(){say(tale4("cutOk"),now4)});
  }
  function can(){return S&&!S.busy&&!f.cutDone&&el.isConnected}
  el.addEventListener("pointerdown",function(e){if(!can())return;audio();st={x:e.clientX,y:e.clientY,b:f.cutY||0,m:false};try{el.setPointerCapture(e.pointerId)}catch(z){}e.preventDefault()});
  el.addEventListener("pointermove",function(e){
    if(!st||!can())return;var r=ln.getBoundingClientRect(),dx=e.clientX-st.x,dy=e.clientY-st.y;if(Math.hypot(dx,dy)<6)return;st.m=true;
    if(Math.abs(dx)>r.height*.075){st=null;tight4();el.classList.remove("shake");void el.offsetWidth;el.classList.add("shake");return}
    var y=st.b+dy/r.height*100,o=f.cutY||0;if(y>o){if(Math.floor(y/8)>Math.floor(o/8))crackSnd();set(y)}
  });
  el.addEventListener("pointerup",function(){if(st&&!st.m&&can()){crackSnd();set((f.cutY||0)+14)}st=null});
  el.addEventListener("pointercancel",function(){st=null});
  el.addEventListener("click",function(e){if(e.detail===0&&can())set((f.cutY||0)+14)});
}
function now4(){
  var f=S.flags;f.now=true;f.cutOn=false;S.inv={};S.history=[];S.view="c4now";S.scene="shop";setPov("wanyue");setSceneBg();showCloseup("c4now");renderHotspots();
  say(tale4("now",{"民國二十三年":dropSnd}),updateObjective);
}
function guard4(){return ci1('<b class="zhang3 all3">掌櫃</b>',80,67,8,10,"flat3")}
function nowView4(f){
  return ci1('<div class="lname4 dark4">沈青蘅</div>',73,42,13,34,"flat3")+ci1('<div class="lname4 dent4'+(f.nowLit?" on4":"")+'">沈青蘅</div>',62,42,13,34,"flat3")+guard4()+tg1("pg",73,45,46,42,"帳本第一頁",f.nowLit?'<i class="slant4"></i>':"")+(f.nowLit?ci1(artImg("item_lantern"),55,66,20,13,"flat3"):pc1("lan",artImg("item_lantern"),24,79,22,13,"提燈"));
}
function nowMount4(box,f){
  wirePieces(box,function(p){
    if(!p||f.nowLit)return;f.nowLit=true;creakSnd();renderCloseupItems();
    after3(900,function(){say(tale4("nowLamp"),fin4)});
  });
}
function fin4(){
  function q7(c){return [['<div class="lname4 dark4">沈青蘅</div>',73,42,13,34],['<div class="lname4 q7 '+(c||"")+'">七七</div>',62,42,12,22]]}
  var nm=[['<div class="lname4 dark4">沈青蘅</div>',73,42,13,34]];
  blackSay(black4("fin","finger4",{"聲音不在門外":{over:nm,snd:function(){knockSequence?[0,620,1240].forEach(function(t){setTimeout(knockHit,t)}):knockHit()},lock:1500},"門外有風":{bg:"night4",snd:function(){windGust(1.4)}},"護指套已經滑落":{bg:"finger4",over:nm,snd:dropSnd,lock:700},"多了兩個字":{over:q7(),lock:900},"鑼響了一聲":{snd:gong,over:q7("tear4"),lock:1400},"〈借壽〉完":{bg:null}}),endChapter);
}

/* 2026-12-31 改版以前的存檔：把改過的幾題接上 */
function old4(f){
  /* 題 6：送錯以後退回手上的藥，照上次的放法放回門上 */
  if(f.lastPut&&f.d15&&!f.three){f.put=f.put||{};["rice","tailor","smith"].forEach(function(k){if(f.lastPut[k]&&!f.put[k]&&S.inv.medicine>1){f.put[k]=f.lastPut[k];S.inv.medicine--}})}
  if(f.yearOk){f.cnt=[0,1,2,3,4,5,6,7];if(f.gr)f.ground=true}
  if(f.signOn||f.signed)f.omitOk=true;
  if(f.wk)f.wk=f.wk.map(function(v){return v?2:0});
}
/* 舊的「簽名以前」存檔點，是選了自己的名字才留的 */
(function(){var c=(SAVE.checks||{})[4],p=c&&c["題 9・簽名以前"];if(p&&p.flags&&!p.flags.r7){p.flags.omitOk=true;p.flags.r7=true}})();

/* ================= 登記 ================= */
CHAPTERS[4]={
  label:"第四章〈借壽〉",title:"〈借壽〉",endSub:"第 四 章 完",endHtml:'<div class="end-names">見證人　沈青蘅<small>七七</small></div>',
  endText:"他借壽，她見證。<br>她離開他，好讓孩子們活。",
  progress:["抽屜不可信","只夠三份","藥給誰","什麼能給紙人","誰在呼吸","學話的門","他不肯放手","寫契","少念的四個字","分燈","帳算一戶","三下，不許應"].map(function(t,i){return "謎題 "+(i+1)+"・"+t}),
  done:function(f){return ["herbOk","notesOk","drank","kidOk","shirtOff","d16","keyGot","wroteG","signed","eightOk","houseOk","gone"].map(function(k){return !!f[k]})},
  current:current4,goal:goal4,itemHints:itemHints4,
  portraits:{"沈青蘅":"portrait_qing","陸嬸":"portrait_lu","程母":"portrait_cheng_mother"},
  bg:bg4,tint:tint4,entered:entered4,rise:rise4,sceneItems:items4,hotspots:hotspots4,
  viewAlias:function(v,f){
    if(v==="c4shirt"&&f.shirtOff)return "shirtB4";
    if(v==="c4write"&&f.cardOn)return "cardB4";
    if(v==="c4fist"&&f.keyGot)return "palm4";
    if(v==="c4out"&&f.near)return "near4";
    return v;
  },
  resume:function(f){
    if(!f.r7){old4(f);f.r7=true;renderInv();renderHotspots();if(S.view)renderCloseupItems();updateObjective()}
    if(S.view==="c4card0"&&f.tilt&&!f.bye)goBack();
    if(f.lp&&lit4(f.lp.lit)===7&&!f.lp7){f.lp7=true;renderHotspots();if(S.view)renderCloseupItems()}   /* 舊存檔：七盞都亮，第八盞沒出現 */
    if(S.view==="c4breath"&&f.stripsOk)swap3("c4shirt");   /* 舊存檔停在比完的紙條上 */
    if(S.view==="c4deep"&&f.step===3&&!f.dgone)wait4();
  },
  over:{c4acc:function(f){return !!f.accOk},c4notes:function(f){return !!f.notesOk}},
  views:{
    shirtB4:{art:"cu_kid_bare"},cardB4:{art:"cu_card_back"},palm4:{art:"cu_palm"},near4:{art:"cu_door_outside_near"},
    c4card0:{art:"cu_desk",html:card0View4,mount:function(b,f){onAct(b,"tilt",function(){f.tilt=true;paperSnd();renderCloseupItems();after3(1100,function(){say(tale4("tilt0"),goBack)})})}},
    c4map:{art:"cu_desk",html:mapView4,mount:mapMount4},
    c4cab:{art:"cu_cabinet",html:cabView4,mount:cabMount4},c4pot:{art:"cu_stove",html:potView4,mount:potMount4},
    c4notes:{art:"cu_notes_door",html:notesView4,mount:notesMount4},
    c4dolls:{art:"cu_wedding_dolls",html:dollsView4},c4cord:{art:"cu_child_bed",html:cordView4,mount:cordMount4},c4bench:{art:"cu_workbench",html:benchView4,mount:benchMount4},
    c4breath:{art:"cu_breath",html:breathView4,mount:breathMount4},c4shirt:{art:"cu_kid_shirt",html:function(f){return f.shirtOff?"":shirtView4(f)},mount:shirtMount4},
    c4d_rice:{art:"cu_door_rice",html:doorView4("rice"),mount:doorMount4("rice")},c4d_tailor:{art:"cu_door_tailor",html:doorView4("tailor"),mount:doorMount4("tailor")},c4d_smith:{art:"cu_door_smith",html:doorView4("smith"),mount:doorMount4("smith")},
    c4deep:{art:"cu_silent_door",html:deepView4,mount:deepMount4},
    c4fist:{art:"cu_fist",html:function(f){return f.keyGot?"":fistView4(f)},mount:fistMount4},
    c4ring:{art:"cu_ring_drawer",html:function(f){return f.pageGot?"":tg1("box",32,20,34,20,"扳指盒","")},mount:ringMount4},
    c4page:{art:"cu_page_hands",html:pageView4},
    c4write:{art:"cu_desk",html:writeView4,mount:writeMount4},c4sign:{art:"cu_card_back",html:signView4,mount:signMount4},c4seal:{art:"cu_card_back",html:sealView4,mount:sealMount4b},
    c4lamps:{art:"cu_lamp_table",html:lampsView4,mount:lampsMount4},c4eight:{art:"cu_eighth_lamp",html:eightView4,mount:eightMount4},
    c4acc:{art:"cu_ledger",html:accView4,mount:accMount4},c4house:{art:"cu_desk",html:houseView4,mount:houseMount4},
    c4bye:{art:"cu_desk",html:byeView4,mount:byeMount4},c4out:{art:"cu_door_outside",html:outView4,mount:outMount4},
    c4cut:{art:"cu_desk",html:cutView4,mount:cutMount4},c4now:{art:"cu_paper_finger",html:nowView4,mount:nowMount4}
  },
  start:function(skip){
    S.pov="qing";S.flags.r6=S.flags.r7=true;bcOn4=false;newWk4=-1;kn4=0;clearTimeout(knT4);clearTimeout(hold4);go4("shop");
    if(skip)return;
    blackSay(black4("op","twenty4",{}),renderHotspots);
  }
};
/* 顧長生：燈點完以後，鬢邊有一縷白；紙人小孩在這一章沒有五官 */
Object.defineProperty(CHAPTERS[4].portraits,"顧長生",{get:function(){return S.flags.eightOk?"portrait_gu_white":"portrait_gu_young"}});
Object.defineProperty(CHAPTERS[4].portraits,"紙人小孩",{get:function(){return S.flags.now?"portrait_child":"scene_kid_candy"}});

/* ---------------- 測試捷徑（網址加 #test） ---------------- */
var CH4_STEPS=[["cardSeen","bye","herbOk"],["notesOk","sent"],["boatIn","in_boat","fed","oldIn","in_old1","bowlSeen","adultGot","drank"],["chengIn","cordOk","boxTaken","in_work","kidStep","kidOk"],["kidSet","dawn","breathSeen","stripsOk","shirtOff","d15"],["lanternGot","alleyIn","in_alley","three","deepIn","dgone","d16"],
  ["in_old7","hand7","keyGot"],["drawOpen","ringing","pageGot","cardOn","yearOk","ground","wroteG","qing9"],["omitOk","signed","court","sealed"],["lp7","eightOk","rosDone","kidUp","d19"],["cardOut","accOk","houseOk"],["penOn","byeOk"]];
function jumpCh4(n,scene,inv,pov,extra){
  startChapter(4,true);var f=S.flags;
  CH4_STEPS.slice(0,n).forEach(function(a){a.forEach(function(k){f[k]=true})});
  if(n>3)f.kidStep=2;if(n>9)f.lp={lit:[1,1,1,1,1,1,1],hand:-1,back:[]};
  S.inv=inv||{};if(extra)extra(f);setPov(pov||"gu");renderInv();renderProgress();go4(scene);
}
var CH4_JUMPS=[
  ["第四章・開頭",function(){startChapter(4)}],
  ["第四章・題1 抽屜",function(){jumpCh4(0,"ph",{},"qing",function(f){f.cardSeen=f.bye=true})}],
  ["題2 只夠三份",function(){jumpCh4(1,"ph",{},"qing")}],
  ["題3 藥給誰",function(){jumpCh4(2,"ph",{roster4:1,medicine:3})}],
  ["題4 什麼能給紙人",function(){jumpCh4(3,"boat",{roster4:1,medicine:1})}],
  ["題5 誰在呼吸",function(){jumpCh4(4,"cheng",{roster4:1,box4:1,kid4:1})}],
  ["題6 學話的門",function(){jumpCh4(5,"work",{roster4:1,medicine:4})}],
  ["題7 他不肯放手",function(){jumpCh4(5,"work",{roster4:1});day16_4()}],
  ["題8 寫契",function(){jumpCh4(7,"shop",{roster4:1,ring4:1,page4:1},"gu",function(f){f.drawOpen=f.ringing=f.pageGot=true})}],
  ["題9 少念的四個字",function(){jumpCh4(8,"shop",{roster4:1,ring4:1,page4:1},"qing")}],
  ["第四章・天井",function(){jumpCh4(8,"courtyard",{roster4:1,ring4:1,page4:1},"gu",function(f){f.signed=f.court=true})}],
  ["題10 分燈",function(){jumpCh4(9,"courtyard",{roster4:1})}],
  ["題10 第八盞",function(){jumpCh4(9,"courtyard",{roster4:1},"gu",function(f){f.lp={lit:[1,1,1,1,1,1,1],hand:-1,back:[]};f.lp7=true})}],
  ["題11 帳算一戶",function(){jumpCh4(10,"shop",{roster4:1},"qing")}],
  ["題12 三下",function(){jumpCh4(11,"shop",{roster4:1,card4:1},"qing")}],
  ["第四章・結尾",function(){jumpCh4(12,"shop",{},"gu",function(f){f.gone=true});end4()}]
];
