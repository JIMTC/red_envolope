"use strict";
/* ================= 第三章「中秋夜行」試玩原型（2027-01-02） =================
   題卡以 docs/五章解謎優先改版計畫.md 第二節、docs/Claude_五章改版工作清單.md 第一批為準。
   獨立頁 night.html 使用，存檔鍵另開（NIGHT_KEY），不碰正式章節、金幣與通關紀錄。
   座標：x、y 都是圖片百分比；SVG 全圖層用 100 × 177.78 的單位（x 一格等於 y 一格）。 */
var NCH=31,NJ="陸景行",NJH="陸景行（心聲）",NW="蘇挽月",NV="攤主";
var NRM=!!(window.matchMedia&&matchMedia("(prefers-reduced-motion:reduce)").matches);
var U=1.7778;
function nFr(x,y,w,h){var a=picPos(x-w/2,y-h/2),b=picPos(x+w/2,y+h/2);return [(a.x+b.x)/2,(a.y+b.y)/2,b.x-a.x,b.y-a.y]}
function nCi(html,x,y,w,h,cls){var p=nFr(x,y,w,h);return bx(html,p[0],p[1],p[2],p[3],cls)}
function nPc(id,html,x,y,w,h,label,cls){var p=nFr(x,y,w,h);return piece(id,html,p[0],p[1],p[2],p[3],label,cls)}
function nTg(id,x,y,w,h,label,html){var p=nFr(x,y,w,h);return target(id,p[0],p[1],p[2],p[3],label,html)}
function nSi(html,x,y,w,h,cls){var p=nFr(x,y,w,h);return sceneItem(html,p[0],p[1],p[2],p[3],cls)}
function nHs(x,y,w,h,label,fn){var p=nFr(x,y,w,h),l=Math.max(0,p[0]-p[2]/2),r=Math.min(100,p[0]+p[2]/2);hotspot((l+r)/2,p[1],label,fn,r-l,p[3])}
function nSvg(body,cls){return '<svg class="'+(cls||"")+'" viewBox="0 0 100 177.78" preserveAspectRatio="none" aria-hidden="true">'+body+"</svg>"}
function nFull(body,cls){return nCi(nSvg(body),50,50,100,100,"flatN "+(cls||""))}
/* 演到一半換了進度、回標題、重玩：後面的都不再執行 */
function nLater(ms,fn){var f=S.flags;S.busy=true;setTimeout(function(){if(!S||S.flags!==f)return;S.busy=false;fn()},ms)}
function nSeq(steps,done){var i=0;(function go(){if(i>=steps.length){done();return}var s=steps[i++];if(s[1])s[1]();nLater(s[0],go)})()}
function nMiss(k){var m=S.flags.miss=S.flags.miss||{};m[k]=(m[k]||0)+1;autosave(true);failSnd();return m[k]%3===0}
function nMark(k){var t=S.flags.t=S.flags.t||{};if(t[k]===undefined)t[k]=S.elapsed+Date.now()-S.startTime}
function nSwap(v){S.view=v;showCloseup(v);renderHotspots()}
function nRope(){if(!smp("rope",.5))noiseBurst(.12,.16,1500)}
function nPaper(){paperSnd()}
function nWater(){if(!smp("splash",.07,1.5))tone(700,.2,"sine",.05,320)}
var NB="assets/base/",N3="assets/ch3/";

/* ---------------- 場景 ---------------- */
[["nday","assets/ch3/bg_shop_dawn.webp","前鋪"],["nshop","assets/ch3/bg_shop_turned.webp","前鋪"],["nstreet","assets/ch3/bg_crossroad_night.webp","夜街"],["nbridge","assets/base/story_town.webp","橋頭"],["nferry","assets/ch2/bg_ferry.webp","渡口"]]
  .forEach(function(a){SCENES[a[0]]={img:a[1],name:a[2]}});
STORY_BG.nsedan="assets/ch3/story_sedan_leave.webp";
REC_CH[NCH]=true;
AMB1.nday={night:[.12,400]};AMB1.nshop={night:[.4,650]};AMB1.nstreet={night:[1,5000]};AMB1.nbridge={night:[.8,4200],river:[.8,1300]};AMB1.nferry={night:[.6,3000],river:[1,1500]};

/* ================= 共用圖形 ================= */
function nHand(flesh){
  var h='<path transform="translate(-6.8 -14) scale(.068)" d="M60 220V130Q20 110 26 82Q44 78 66 104L58 34Q66 18 78 32L88 92L92 16Q104 2 114 18L112 92L128 26Q142 16 148 32L134 98L158 58Q172 52 174 68L146 142Q140 170 142 220Z" fill="'+(flesh?"#c9a077":"#0c0603")+'"/>';
  if(flesh)h+='<path transform="translate(-6.8 -14) scale(.068)" d="M134 98L158 58Q172 52 174 68L152 126Z" fill="#efe6cf" stroke="#8b7a55" stroke-width="5"/>';
  return '<g transform="scale(-1 1)">'+h+'<path d="M-3.4 0H3L6.4 14H-6.4Z" fill="'+(flesh?"#1e2b42":"#0c0603")+'"/><path d="M1.5 -8L-8.4 3.4" stroke="'+(flesh?"#5c3b1e":"#0c0603")+'" stroke-width="1" stroke-linecap="round"/><path d="M-7.4 2.2L-9.6 5" stroke="#0c0603" stroke-width="1.7" stroke-linecap="round"/></g>';
}
/* 鞋底印：miss 是少掉的那一針（0～4），-1 是整排都在，null 是沒有補丁 */
function nSole(miss){
  var s="",xs=[14,22,30.5,39,46.5],ys=[49,57.5,61,57.5,49];
  if(miss!==null){
    s='<path d="M13 36Q30 60 48 34Q46 58 30 60Q16 58 13 36Z" fill="#150d08" fill-opacity=".35" stroke="currentColor" stroke-width="2.6"/>';
    xs.forEach(function(x,i){if(i!==miss)s+='<path d="M'+(x-(i-2)*1.1)+" "+(ys[i]-5)+"L"+(x+(i-2)*1.5)+" "+(ys[i]+5)+'" stroke="currentColor" stroke-width="3.4" stroke-linecap="round"/>'});
  }
  return '<svg viewBox="0 0 60 130" aria-hidden="true"><path d="M30 4C46 4 53 24 51 44C50 60 43 68 43 84C45 104 40 126 28 126C16 126 14 108 15 90C16 72 8 60 8 40C8 18 16 4 30 4Z" fill="currentColor" fill-opacity=".34" stroke="currentColor" stroke-opacity=".8" stroke-width="2"/><path d="M15 92Q28 98 42 92" stroke="#1a110a" stroke-opacity=".4" stroke-width="2" fill="none"/>'+s+"</svg>";
}
function nCord(d,w){return '<path d="'+d+'" fill="none" stroke="#1a0605" stroke-width="'+(w*1.7)+'" stroke-linecap="round" opacity=".6"/><path d="'+d+'" fill="none" stroke="#a5281f" stroke-width="'+w+'" stroke-linecap="round"/><path d="'+d+'" fill="none" stroke="#e58a70" stroke-width="'+(w*.22)+'" stroke-dasharray="1.1 1.7"/>'}
function nKink(x,y,k){k=k||1;return '<path d="M'+(x-1.7*k)+" "+y+"Q"+x+" "+(y-5.4*k)+" "+(x+1.7*k)+" "+y+'" fill="none" stroke="#ef7c60" stroke-width="'+1.35*k+'" stroke-linecap="round"/>'}

/* ================= 前情一：白天試護指套 ================= */
var nPull=null;   /* 演出中的紅線：{t:繃緊, me:自己這頭的折痕, her:她那頭的折痕} */
function dayView(f){
  var h="",q=nPull||{t:0,me:f.learned?1:0,her:f.learned?2:0};
  if(!f.guardOn)return nTg("finger",33,43,18,20,"左手小指")+nPc("guard",'<img src="assets/ch3/item_guard.png" alt="">',74,73,24,15,"護指套","glow");
  var d=q.t?"M47 119L86 138":"M47 119Q62 146 86 138";
  h+=nFull(nCord(d,1.3)+(q.me?nKink(80,q.t?134.5:139.5):"")+(q.her>0?nKink(53,q.t?121.5:127.5):"")+(q.her>1?nKink(58.5,q.t?124:133):""),q.t?"tautN":"");
  return h+nTg("pull",80,78,28,15,"紅線，自己這一頭",'<svg viewBox="0 0 100 60">'+'<path d="M12 30Q34 8 58 24T92 36" fill="none" stroke="#a5281f" stroke-width="7" stroke-linecap="round" opacity="0"/><ellipse cx="56" cy="34" rx="30" ry="15" fill="none" stroke="#1a0605" stroke-width="9" opacity=".6"/><ellipse cx="56" cy="32" rx="30" ry="15" fill="none" stroke="#a5281f" stroke-width="6"/><ellipse cx="56" cy="32" rx="22" ry="9" fill="none" stroke="#c34a38" stroke-width="4"/></svg>');
}
function dayMount(box,f){
  wirePieces(box,function(p,t){
    if(t==="finger"){if(p!=="guard")return;f.guardOn=true;autosave(true);if(!smp("cloth",.4))nPaper();showCloseup("nguard");renderCloseupItems();say([[NJ,"太緊要說。"]]);return}
    if(t==="pull"&&f.guardOn&&!f.learned)dayPull(f);
  });
}
function dayPull(f){
  function set(t,me,her,snd){return function(){nPull={t:t,me:me,her:her};if(snd)nRope();renderCloseupItems()}}
  nSeq([[420,set(1,1,0,true)],[620,set(0,1,0)],[300,set(1,1,1,true)],[240,set(0,1,1)],[300,set(1,1,2,true)],[500,set(0,1,2)]],function(){
    nPull=null;f.learned=true;f.ropeLearned=true;autosave(true);renderCloseupItems();dayEnd();
  });
}
function dayEnd(){
  say([[NW,"你拉一下，我回兩下。"],[NW,"回兩下，就是我還在。"]],toShop);
}
function toShop(){
  blackSay([["","當天夜裡，轎子退了出去。","nsedan",{snd:creakSnd,lock:500}]],function(){
    S.flags.dayDone=true;S.view=null;S.history=[];nMark("shop");goScene("nshop");autosave(true);
  });
}

/* ================= 前情二：回舖，椅子空了 ================= */
function cardN(){return '<div class="cardN"><p>新郎　程硯秋</p><p>新娘　白小滿</p></div>'}
function shopView(){   /* 桌上的喜帖 */
  return nCi(cardN(),50,45,62,40);
}
function sheetView(){
  return nCi('<div class="oilN">'+'<i>'+nSole(2)+"</i></div>",50,46,62,56);
}
function shopHs(f){
  nHs(32,82,36,13,"喜帖",function(){f.cardSeen=true;enterCloseup("ncard")});
  nHs(88,55,22,15,"挽月的椅子",function(){if(!f.chairSeen){f.chairSeen=true;say([[NJH,"茶還溫著。人不在。"]])}});
  nHs(66,73,24,13,"椅子前的油紙",function(){enterCloseup("nsheet");if(!f.sheetGot){f.sheetGot=true;say([[NJH,"早上鋪的。她左腳的印子。"]])}});
  nHs(50,40,22,32,"店門",function(){
    if(!f.sheetGot){say([[NJH,"外面全是腳印。得先認得她的。"]]);return}
    doorOpenSnd();S.history=[];nMark("street");f.out=true;goScene("nstreet");
  });
}

/* ================= 夜街：認腳印 ================= */
var PRN=[{id:"p0",x:24,y:42,m:-1,r:-7},{id:"p1",x:50,y:38,m:4,r:5},{id:"p2",x:76,y:43,m:2,r:9}];
function printsView(f){
  var h=PRN.map(function(p){
    var on=f.matched&&p.id==="p2";
    return nTg(p.id,p.x,p.y,24,31,"濕腳印",'<div class="wetN'+(on?" onN":"")+'" style="transform:rotate('+p.r+'deg)">'+nSole(p.m)+"</div>");
  }).join("");
  if(f.matched)return h+nFull([[72,46],[62,36],[69,27],[60,19]].map(function(a,i){return '<g transform="translate('+a[0]+" "+a[1]*.9+") rotate("+(i%2?6:-2)+") scale("+(.1-.014*i)+')" opacity="'+(.8-.12*i)+'"><path d="M30 4C46 4 53 24 51 44C50 60 43 68 43 84C45 104 40 126 28 126C16 126 14 108 15 90C16 72 8 60 8 40C8 18 16 4 30 4Z" fill="#cfd9dc"/></g>'}).join(""));
  return h+nPc("sheet",'<div class="oilN smN"><i>'+nSole(2)+"</i></div>",50,76,27,25,"油紙上的鞋印","glow");
}
function printsMount(box,f){
  wirePieces(box,function(p,t){
    if(f.matched)return;
    if(p!=="sheet"){if(t!=="sheet")shakeEl('[data-piece="sheet"]');return}
    if(t==="p2"){
      f.matched=f.shoeMatched=true;nPaper();successSnd();nMark("wall");renderCloseupItems();autosave(true);
      say([[NJH,"少的是同一針。她往街裡去了。"]],goBack);return;
    }
    var third=nMiss("print");shakeEl('[data-target="'+t+'"]');
    say([[NJH,third?"月牙上的針腳，一針一針對。":t==="p0"?"這雙的針腳，一針沒少。":"少了一針，可是不在那裡。"]]);
  });
}
function streetHs(f){
  nHs(50,81,46,15,"地上的濕腳印",function(){enterCloseup("nprints")});
  if(f.matched)nHs(25,44,32,30,"白牆",function(){enterCloseup("nwall");wallIn(f)});
  if(f.wallDone)nHs(51,52,22,26,"橋頭",toBridge);
}

/* ================= N1 燈籠夜街 =================
   每盞燈各有高低四格（h 0 最高、3 最低）與遮不遮（c）。影子照燈的位置實算，
   物體離牆越遠，影子移得越多：影 = 燈 + (物 − 燈) × k */
var LVY=[36,46,56,66],LX={L:15,R:85};
var NOBJ={hand:{x:55,y:49,k:1.7}};
function lamps(f){if(!f.lp)f.lp={L:{h:1,c:0},R:{h:0,c:0}};return f.lp}
function cast(l,h,x,y,k){return [LX[l]+(x-LX[l])*k,(LVY[h]+(y-LVY[h])*k)*U]}
function wallOk(f){var q=lamps(f);return !!q.L.c&&!q.R.c&&q.R.h===2}
var PPL=[[44,60,4],[54,62,3.6],[62,59,4.2],[78,61,4]];
function person(x,y,r,c){return '<path d="M'+(x-r)+" "+y+"a"+r+" "+r*1.15+" 0 1 1 "+2*r+" 0q0 "+r*.9+" -"+r*.45+" "+r*1.3+"Q"+(x+r*2)+" "+(y+r*1.7)+" "+(x+r*2.1)+" "+(y+46)+"H"+(x-r*2.1)+"Q"+(x-r*2)+" "+(y+r*1.7)+" "+(x-r*.55)+" "+(y+r*1.3)+"Q"+(x-r)+" "+(y+r*.9)+" "+(x-r)+" "+y+'Z" fill="'+c+'"/>'}
function rack(x,y0,y1,w,c,lit){   /* 掛滿兔子燈的架子 */
  var h='<path d="M'+x+" "+y0+"V"+y1+'" stroke="'+c+'" stroke-width="'+w*.14+'"/>',i,y,n=4,g=(y1-y0)/5.2;
  for(i=0;i<n;i++){y=y0+g*(i+.55);h+='<path d="M'+(x-w/2)+" "+(y-g*.42)+"H"+(x+w/2)+'" stroke="'+c+'" stroke-width="'+w*.07+'"/>';
    [-1,1].forEach(function(s){var cx=x+s*w*.27;h+='<ellipse cx="'+cx+'" cy="'+y+'" rx="'+w*.23+'" ry="'+g*.36+'" fill="'+(lit?"#5a3a1c":c)+'"/><path d="M'+(cx-w*.07)+" "+(y-g*.3)+"l-"+w*.05+" -"+g*.34+"M"+(cx+w*.07)+" "+(y-g*.3)+"l"+w*.05+" -"+g*.34+'" stroke="'+(lit?"#5a3a1c":c)+'" stroke-width="'+w*.08+'" stroke-linecap="round"/>'})}
  return h;
}
function banner(x,y0,y1,w,c){return '<path d="M'+(x-w/2)+" "+y0+"H"+(x+w/2)+"V"+y1+"L"+x+" "+(y1-w*.5)+"L"+(x-w/2)+" "+y1+'Z" fill="'+c+'"/>'}
function shadowsOf(f,l,a,who){
  var h=lamps(f)[l].h,c="#0c0603",g="",p,q,k;
  p=cast(l,h,24.5,36,2);q=cast(l,h,24.5,66,2);g+=banner(p[0],p[1],q[1],11,c);
  p=cast(l,h,70,36,1.25);q=cast(l,h,70,66,1.25);if(!f.wallDone||nWall==="write")g+=rack(p[0],p[1],q[1],15,c);
  PPL.forEach(function(o){if(f.wallDone&&o[0]>50&&o[0]<70)return;p=cast(l,h,o[0],o[1],1.2);g+=person(p[0],p[1],o[2]*1.2,c)});
  p=cast(l,h,28,53,1.15);q=cast(l,h,46,53,1.15);k=7;g+='<path d="M'+(p[0]-1)+" "+(p[1]+k)+"L"+(p[0]+3)+" "+p[1]+"H"+(q[0]-3)+"L"+(q[0]+1)+" "+(p[1]+k)+"V"+(p[1]+60)+"H"+(p[0]-1)+'Z" fill="'+c+'"/>';
  if(who!==false){p=cast(l,h,NOBJ.hand.x,NOBJ.hand.y,NOBJ.hand.k);g+='<g transform="translate('+p[0]+" "+p[1]+')"><g class="wrN bigN">'+nHand(false)+"</g></g>"}
  return '<g opacity="'+a+'">'+g+"</g>";
}
var HALF="M46.6 62Q44.6 72 43.8 82.4",REST="M43.8 82.4Q43.4 91 51 90.4Q59 89.4 64.5 83.6";
var nWall=null;   /* 演出：look 直視她的手；write 影子補完那一筆 */
function wallArt(f){
  var q=lamps(f),on=["L","R"].filter(function(l){return !q[l].c}),done=f.wallDone,wr=nWall==="write",g="";
  var wy0=33.5*U,wy1=66*U;
  g+='<defs><clipPath id="wcN"><rect x="0" y="'+wy0+'" width="100" height="'+(wy1-wy0)+'"/></clipPath>'+["L","R"].map(function(l){return '<radialGradient id="g'+l+'N" gradientUnits="userSpaceOnUse" cx="'+LX[l]+'" cy="'+LVY[q[l].h]*U+'" r="88"><stop offset="0" stop-color="#ffc877" stop-opacity=".62"/><stop offset=".45" stop-color="#e59a44" stop-opacity=".34"/><stop offset="1" stop-color="#8a4f1c" stop-opacity=".08"/></radialGradient>'}).join("")+"</defs>";
  g+='<g clip-path="url(#wcN)"><rect x="0" y="'+wy0+'" width="100" height="'+(wy1-wy0)+'" fill="#050302" opacity="'+[.86,.42,.2][on.length]+'"/>';
  on.forEach(function(l){g+='<rect x="0" y="'+wy0+'" width="100" height="'+(wy1-wy0)+'" fill="url(#g'+l+'N)"/>'});
  g+='<path d="'+HALF+'" fill="none" stroke="#120a06" stroke-width="2.7" stroke-linecap="round"/>';
  if(done||wr)g+='<path class="'+(wr?"restN":"")+'" d="'+REST+'" fill="none" stroke="#120a06" stroke-width="2.5" stroke-linecap="round" pathLength="1"/>';
  on.forEach(function(l){g+=shadowsOf(f,l,on.length===2?.45:.82,!(done||wr))});
  if(wr)g+='<g opacity=".82"><g class="writeN"><g transform="translate(34 78.2)">'+nHand(false)+"</g></g></g>";
  if(done&&!wr)g+='<g opacity=".8" transform="translate(63 74) rotate(-78)">'+nHand(false)+'<path d="M-6.4 13H6.4L8.5 27H-8.5Z" fill="#0c0603"/></g>';
  return g+"</g>";
}
function crowdArt(f){
  var g=banner(24.5,36*U,58*U,5.6,"#2b1210")+'<path d="M24.5 '+34*U+"V"+74*U+'" stroke="#1a0f08" stroke-width=".9"/>';
  if(!f.wallDone||nWall==="write")g+=rack(70,36*U,66*U,12,"#1c110a",true);
  if(!f.wallDone)g+='<g transform="translate(55 '+NOBJ.hand.y*U+') scale(.62)"><g class="wrN">'+nHand(true)+"</g></g>";
  PPL.forEach(function(o){if(f.wallDone&&o[0]>50&&o[0]<70)return;g+=person(o[0],o[1]*U,o[2],"#0d0907")+'<path d="M'+(o[0]-o[2])+" "+o[1]*U+"a"+o[2]+" "+o[2]*1.15+" 0 0 1 "+2*o[2]+' 0" fill="none" stroke="#8a5a2a" stroke-width=".35" opacity=".8"/>'});
  g+='<path d="M27 '+(53*U+6)+"L31 "+53*U+"H43L47 "+(53*U+6)+'Z" fill="#33201a" stroke="#0c0705" stroke-width=".6"/><path d="M28.5 '+(53*U+6)+"V"+72*U+"M45.5 "+(53*U+6)+"V"+72*U+'" stroke="#1c110a" stroke-width="1"/><rect x="29" y="'+62*U+'" width="16" height="14" fill="#160d08"/>';
  return g;
}
/* 攤主的小燈：左、右、高三個位置，紙屏上的兔影往反方向走 */
var VPOS=[[38,75],[62,75],[50,68.6]];
function vendArt(f){
  var v=VPOS[f.vend||0],cx=50,cy=75.6,k=1.55,sx=v[0]+(cx-v[0])*k,sy=(v[1]+(cy-v[1])*k)*U;
  function rab(x,y,s,c){return '<g transform="translate('+x+" "+y+") scale("+s+')"><ellipse rx="4.4" ry="3.2" fill="'+c+'"/><circle cx="3.6" cy="-2.6" r="2.3" fill="'+c+'"/><path d="M3 -4.4L2 -9M4.6 -4.4L5.4 -9" stroke="'+c+'" stroke-width="1.5" stroke-linecap="round"/></g>'}
  return '<path d="M26 '+83*U+"H74L79 "+90*U+'H21Z" fill="#2a1a10" stroke="#0c0705" stroke-width=".7"/><rect x="29" y="'+67*U+'" width="42" height="'+14*U+'" fill="#d9b97e" stroke="#4a2f17" stroke-width="1.1"/><clipPath id="vcN"><rect x="29.5" y="'+(67*U+.5)+'" width="41" height="'+(14*U-1)+'"/></clipPath><g clip-path="url(#vcN)"><circle cx="'+v[0]+'" cy="'+v[1]*U+'" r="26" fill="#fff0c0" opacity=".45"/><g opacity=".75" filter="none">'+rab(sx,sy,1.35,"#1a0e07")+"</g></g>"+
    rab(cx,82*U,.8,"#efe0bd");
}
function wallView(f){
  var q=lamps(f),done=f.wallDone,h=nCi('<div class="plasterN"></div>',50,49.75,100,32.5,"flatN");
  h+=nFull(wallArt(f));
  h+=nFull('<path d="M0 '+26*U+"H100V"+33.5*U+'H0Z" fill="#090605"/>'+Array.apply(null,Array(13)).map(function(_,i){return '<path d="M'+(i*8.2-3)+" "+33.5*U+"V"+26.5*U+"q3.6 -4 7.2 0V"+33.5*U+'q-3.6 3.4 -7.2 0Z" fill="#17120f" stroke="#040302" stroke-width=".7"/>'}).join("")+'<path d="M0 '+27*U+'H100" stroke="#2a211b" stroke-width="2"/><path d="M0 '+66*U+"H100V177.8H0Z"+'" fill="#0a0705" opacity=".8"/><path d="M0 '+66*U+'H100" stroke="#3a2818" stroke-width=".8"/>');
  h+=nFull(crowdArt(f));
  if(done){
    h+=nFull('<path d="M38 177V'+70*U+"H100V177Z"+'" fill="url(#brN)"/><defs><radialGradient id="brN" cx=".62" cy=".3" r=".6"><stop stop-color="#56708c" stop-opacity=".75"/><stop offset="1" stop-color="#0a0705" stop-opacity="0"/></radialGradient></defs><path d="M52 '+84*U+"Q70 "+70*U+" 90 "+84*U+"H83Q71 "+77*U+" 60 "+84*U+'Z" fill="#8a8a80" stroke="#15130f" stroke-width=".8"/><path d="M54 '+82*U+"Q70 "+67.6*U+" 88 "+82*U+'" fill="none" stroke="#a9a594" stroke-width="1"/><circle cx="55" cy="'+79*U+'" r="1.6" fill="#ffc46a"/><circle cx="55" cy="'+79*U+'" r="6" fill="#ffb24a" opacity=".25"/>');
    h+=nTg("exit",71,78,44,15,"往橋頭");
  }else{
    h+=nFull(vendArt(f));
    var v=VPOS[f.vend||0];
    h+=nCi('<img src="assets/ch4/item_lantern.png" alt="">',v[0],v[1],11,7,"flatN slideN")+nTg("vend",50,76.5,54,17,"攤主的小燈");
  }
  ["L","R"].forEach(function(l){
    h+=nFull('<path d="M'+LX[l]+" "+30*U+"V"+92*U+'" stroke="#24160c" stroke-width="2.2"/><path d="M'+(LX[l]-.6)+" "+30*U+"V"+92*U+'" stroke="#5d3f22" stroke-width=".5"/>'+LVY.map(function(y){return '<path d="M'+(LX[l]-3.4)+" "+(y-4.6)*U+"q3.4 2.4 6.8 0"+'" fill="none" stroke="#9a7138" stroke-width="1.2" stroke-linecap="round"/>'}).join(""));
    if(!done)LVY.forEach(function(y,i){h+=nTg(l+i,LX[l],y,19,10,(l==="L"?"左":"右")+"邊燈柱，第"+(i+1)+"個鉤")});
    var lamp='<div class="lampN'+(q[l].c?" hoodN":"")+'"><img src="assets/ch4/item_lantern.png" alt="">'+(q[l].c?'<svg viewBox="0 0 100 100"><path d="M50 12Q80 20 86 44L92 92Q76 84 66 94Q52 84 40 94Q26 84 8 92L14 44Q20 20 50 12Z" fill="#1b2433" stroke="#06080c" stroke-width="3"/><path d="M50 14Q40 50 40 90M58 16Q70 50 67 90M36 20Q24 50 24 84" stroke="#33415a" stroke-width="2.4" fill="none"/></svg>':"")+"</div>";
    h+=done?nCi(lamp,LX[l],LVY[q[l].h],19,11.5,"flatN"):nPc(l,lamp,LX[l],LVY[q[l].h],19,11.5,(l==="L"?"左":"右")+"邊的燈"+(q[l].c?"，遮著":""));
  });
  if(!done){h+=nTg("wall",49,46,50,22,"牆上的影子");h+=nTg("real",55,51,13,11,"人群裡的手")}
  if(nWall==="look")h+=nCi('<div class="dimN"></div>',50,50,140,140,"flatN topN")+nFull('<g transform="translate(50 84) scale(2.1)">'+nHand(true)+"</g>","topN lookN");
  return h;
}
function wallDraw(){renderCloseupItems()}
function wallMount(box,f){
  wirePieces(box,function(p,t){
    if(t==="exit"){if(f.wallDone)toBridge();return}
    if(f.wallDone)return;
    var q=lamps(f),l=t.charAt(0);
    if(/^[LR][0-3]$/.test(t)){
      if(p&&p!==l){shakeEl('[data-piece="'+p+'"]');return}
      if(q[l].h===+t.charAt(1))return;
      q[l].h=+t.charAt(1);nRope();wallDraw();wallClean(f);return;
    }
    if(p)return;
    if(t==="vend"){f.vend=((f.vend||0)+1)%3;tickSnd(true);wallDraw();return}
    if(t==="real"){look1(f);return}
    if(t==="wall")wallTry(f);
  },{onTap:function(id){
    if(f.wallDone)return true;
    var q=lamps(f)[id];q.c=q.c?0:1;if(!smp("cloth",.35,q.c?.9:1.15))nPaper();wallDraw();wallClean(f);return true;
  }});
}
function wallClean(f){if(wallOk(f)&&!f.cleanSeen){f.cleanSeen=true;say([[NJH,"……只剩一隻手。"]])}}
function look1(f){
  nWall="look";wallDraw();
  nLater(NRM?900:1300,function(){
    nWall=null;wallDraw();
    if(!f.looked){f.looked=true;say([[NJH,"我一看，她的筆就停了。"]])}
  });
}
function wallTry(f){
  var q=lamps(f),a=q.L.c,b=q.R.c,t;
  if(wallOk(f)){
    f.wallDone=true;nMark("bridge");nWall="write";autosave(true);wallDraw();
    if(!smp("page2",.25,.7))noiseBurst(.5,.07,2600);
    nLater(NRM?900:2700,function(){nWall=null;wallDraw();say([[NJH,"燈沒動。是它自己寫完的。"]])});return;
  }
  var third=nMiss("wall");
  if(a&&b)t=third?"沒有燈，就沒有影子。":"牆上什麼都沒有了。";
  else if(!a&&!b)t=third?"兩盞燈，各照出一層影子。":"影子疊著影子，分不出哪隻手。";
  else if(!b)t=third?"燈高一點低一點，影子也跟著走。":["只剩幾根手指露在棚子上面。","袖口和棚子黏在一起了。","",  "指尖伸進屋簷裡，看不全。"][q.R.h];
  else t=third?"這盞燈，老把架子照到她手上。":"兔子燈的架子，擋在手上面。";
  say([[NJH,t]]);
}
function wallIn(f){
  if(f.wallSeen)return;f.wallSeen=true;
  say([[NJH,"牆上那一筆，只寫了一半。"],[NV,"借過，我挪個燈。",function(){
    f.vend=1;renderCloseupItems();setTimeout(function(){if(S&&S.flags===f&&S.view==="nwall"&&!f.wallDone&&f.vend===1){f.vend=2;if(!S.busy||!dlgEl.hidden)renderCloseupItems()}},1100);
  }]]);
}
function toBridge(){goScene("nbridge",true)}

/* ================= N2 水鄉石橋 =================
   三段，每段三塊；腳下那塊永遠是踩過的真石。ROWN 是每段的真石 */
var ROWN=[2,0,1],SX=[14,37,58.5,80];
var nTas=null;   /* 演出：{i:第幾束, a:穗子角度, b:倒影角度, pole:竿子在不在} */
function rowOf(f){return Math.min(2,f.row||0)}
function tasG(x,y,a,s,flip){
  return '<g transform="translate('+x+" "+y+") scale("+s+" "+(flip?-s:s)+") rotate("+a+')"><path d="M0 0V5" stroke="#6e2018" stroke-width=".8"/><path d="M-1.7 5H1.7L2.6 15L1.3 13.6L.5 15.4L-.5 13.6L-1.4 15.4L-2.6 14.6Z" fill="'+(flip?"#7a2a22":"#b5281e")+'" stroke="#3d0c08" stroke-width=".4"/><circle cy="5" r="1.5" fill="#c99a45"/></g>';
}
/* 停手前後兩格 */
function frameN(a,b){
  return '<svg viewBox="0 0 40 46" aria-hidden="true"><rect x="1" y="1" width="38" height="44" fill="#101a24" stroke="#8b7148" stroke-width="1.2"/><path d="M4 3H36V8H4Z" fill="#817d70"/><rect x="1.6" y="26" width="36.8" height="18.4" fill="#1f3a4c"/><path d="M1.6 26H38.4" stroke="#8fb1bd" stroke-width=".8"/>'+tasG(20,8,a,1,false)+'<g opacity=".85">'+tasG(20,44,b,1,true)+"</g></svg>";
}
function pairN(real,x,lab){return nCi(frameN(-34,-34),x-9.2,25.6,17.6,13.6,"flatN")+nCi(frameN(0,real?0:-34),x+9.2,25.6,17.6,13.6,"flatN")+nCi('<div class="capN">'+lab+"</div>",x,34.2,38,3.4,"flatN")}
function slabN(x,w,wrk,shore){
  var x0=x-w/2,x1=x+w/2,y0=42*U,y1=50*U;
  var g='<path d="M'+(x0+1.4)+" "+(y0-6)+"H"+(x1-1.4)+"L"+x1+" "+y0+"V"+y1+"H"+x0+"V"+y0+'Z" fill="#6f6c62" stroke="#16140f" stroke-width=".8"/><path d="M'+x0+" "+y0+"H"+x1+"V"+y1+"H"+x0+'Z" fill="#4d4b45"/><path d="M'+(x0+2)+" "+(y0+4)+"l5 2 3 -2M"+(x1-8)+" "+(y1-4)+"l5 -2M"+(x0+4)+" "+(y0-3.4)+"h6M"+(x1-7)+" "+(y0-2.4)+'h4" stroke="#2b2923" stroke-width=".7" fill="none"/><path d="M'+x0+" "+y0+"H"+x1+'" stroke="#a5a193" stroke-width=".6"/>';
  if(wrk)g+='<path d="M'+(x0+1)+" "+(y0-5)+"L"+(x0+w*.35)+" "+(y0+5)+"L"+(x0+w*.2)+" "+y1+"M"+(x0+w*.35)+" "+(y0+5)+"L"+(x0+w*.62)+" "+(y0-3)+"L"+(x0+w*.8)+" "+(y0+7)+"L"+x1+" "+(y0+1)+"M"+(x0+w*.8)+" "+(y0+7)+"L"+(x0+w*.68)+" "+y1+'" stroke="#e9dfc3" stroke-width="1.1" fill="none"/><path d="M'+(x0+w*.35)+" "+(y0+5)+"L"+(x0+w*.62)+" "+(y0-3)+"L"+(x0+w*.6)+" "+(y0+10)+'Z" fill="#cfc4a4" opacity=".7"/>';
  return g;
}
function bridgeView(f){
  var r=rowOf(f),key=function(i){return i?"r"+r+i:"s"},w=20,g="",bad=f.bad||{},ts=f.tested||{};
  g+='<defs><linearGradient id="waN" x2="0" y2="1"><stop stop-color="#1d3a4e"/><stop offset=".5" stop-color="#122634"/><stop offset="1" stop-color="#070d13"/></linearGradient></defs><path d="M0 '+35*U+"H100V"+62*U+'H0Z" fill="#0b131c" opacity=".82"/><path d="M0 '+62*U+'H100V177.8H0Z" fill="url(#waN)"/>';
  SX.forEach(function(x,i){g+=slabN(x,i?w:27,bad[key(i)],!i)});
  g+='<path d="M0 '+62*U+'H100" stroke="#86a9b6" stroke-width=".7" opacity=".8"/>';
  SX.forEach(function(x,i){
    var m=nTas&&nTas.i===i,tx=x+(i?0:-1);
    g+='<g class="swN">'+tasG(tx,50*U,m?nTas.a:0,1.15,false)+'</g><g opacity=".7">'+tasG(tx,74*U,m?nTas.b:0,1.15,true)+"</g>";
    g+='<path d="M'+(x-8)+" "+76*U+"h6M"+(x+1)+" "+77.6*U+'h7" stroke="#4f7284" stroke-width=".5" opacity=".6"/>';
  });
  if(nTas&&nTas.pole){var px=SX[nTas.i]-(nTas.i?0:1);g+='<path d="M'+(px+3.5)+" "+58*U+"L"+(px<50?px+36:px-30)+" "+88*U+'" stroke="#1a120a" stroke-width="2.9" stroke-linecap="round"/><path d="M'+(px+3.5)+" "+58*U+"L"+(px<50?px+36:px-30)+" "+88*U+'" stroke="#a98a52" stroke-width="1.8" stroke-linecap="round"/>'}
  var h=nFull(g);
  if(ts.s)h+=pairN(true,30,"岸邊真石");
  if(f.last&&f.last!=="s"&&f.last.charAt(1)===String(r))h+=pairN(+f.last.charAt(2)===ROWN[r]+1,70,"第"+"一二三".charAt(+f.last.charAt(2)-1)+"塊");
  SX.forEach(function(x,i){
    if(i&&!bad[key(i)])h+=nTg("b"+i,x,43.6,21,12,"第"+"一二三".charAt(i-1)+"塊橋面");
    h+=nTg("t"+i,x-(i?0:1),56.6,21,13.4,i?"第"+"一二三".charAt(i-1)+"束垂穗":"岸邊真石旁的垂穗");
  });
  if(!(nTas&&nTas.pole))h+=nPc("pole",'<svg viewBox="0 0 200 40"><path d="M8 30L192 12" stroke="#120b06" stroke-width="13" stroke-linecap="round"/><path d="M8 29L192 11" stroke="#a98a52" stroke-width="8" stroke-linecap="round"/><path d="M52 24l2 8M98 20l2 8M146 15l2 8" stroke="#5e4522" stroke-width="3"/><path d="M178 10q16 12 4 26" stroke="#a5281f" stroke-width="3.4" fill="none"/></svg>',50,83,56,7,"試水的短竿","glow");
  return h+nFull([0,1,2].map(function(i){return '<path d="M'+(41+i*9-3.4)+" "+91*U+"h6.8l-1 -3.4h-4.8Z"+'" fill="'+((f.row||0)>i?"#b9b29c":"none")+'" stroke="#8a8472" stroke-width=".6"/>'}).join(""));
}
function bridgeMount(box,f){
  wirePieces(box,function(p,t){
    if(f.crossed)return;
    if(t.charAt(0)==="t"){poke(f,+t.charAt(1));return}
    if(p){shakeEl('[data-piece="pole"]');return}
    step(f,+t.charAt(1));
  });
}
function poke(f,i){
  var r=rowOf(f),real=!i||i-1===ROWN[r],k=i?"r"+r+i:"s";
  function set(a,b,pole){return function(){nTas={i:i,a:a,b:b,pole:pole};renderCloseupItems()}}
  nWater();
  nSeq([[260,set(0,0,true)],[620,set(-34,-34,true)],[real?900:1500,set(0,real?0:-34,false)]],function(){
    nTas=null;(f.tested=f.tested||{})[k]=true;f.last=k;autosave(true);renderCloseupItems();
    if(!i&&!f.shoreSaid){f.shoreSaid=true;say([[NJH,"上面停，水裡也停。"]])}
  });
}
function step(f,i){
  var r=rowOf(f),k="r"+r+i;
  if(!(f.tested||{}).s){say([[NJH,"有幾塊是補過的。竿子在手邊，先試岸邊這塊。"]]);return}
  if(i-1!==ROWN[r]){
    (f.bad=f.bad||{})[k]=true;nPaper();var third=nMiss("bridge");autosave(true);renderCloseupItems();$("closeup").classList.remove("dipN");void $("closeup").offsetWidth;$("closeup").classList.add("dipN");
    say([[NJH,third?"穗子停的時候，看一眼水裡。":"腳下皺了。是紙糊的。"]]);return;
  }
  f.row=r+1;f.last=null;(f.path=f.path||[]).push(k);autosave(true);
  if(!smp("wood",.35,.7))knockHit();
  if(f.row>=3){
    f.crossed=true;nMark("lag");autosave(true);nSwap("nlag");return;
  }
  renderCloseupItems();var ci=$("closeupItems");ci.classList.remove("walkN");void ci.offsetWidth;ci.classList.add("walkN");
}
/* 對岸：她放下左手，水裡的慢了 */
var nLag=null;   /* 演出：[岸上的手, 水裡的手]，1 舉著 0 放下 */
function figN(up){
  return '<div class="sheN"><i></i><svg viewBox="0 0 100 200" aria-hidden="true"><g transform="translate(33 36) scale(.88) rotate('+(up?132:8)+')"><path d="M-9 -4Q0 -11 9 -4L11 44H-10Z" fill="#33465d" stroke="#131a24" stroke-width="2"/><path d="M-6 44H7L6 56Q9 66 3 72Q-5 70 -6 58Z" fill="#c9a077" stroke="#3a2415" stroke-width="1.4"/><path d="M7 58L11 69L7 71L3 61Z" fill="#efe6cf" stroke="#8b7a55" stroke-width="1"/><path d="M-8 43H9" stroke="#8c2a20" stroke-width="2"/></g></svg></div>';
}
function lagFr(a,b){return '<div class="lagfN"><div class="upN">'+figN(a)+'</div><div class="dnN">'+figN(b)+"</div></div>"}
function lagView(f){
  var q=nLag||(f.lagSeen?[0,0]:[1,1]),h=nFull('<path d="M0 0H100V177.8H0Z" fill="#0a131c" opacity=".55"/><path d="M0 '+58*U+'H100V177.8H0Z" fill="#14293a" opacity=".9"/><path d="M14 '+57*U+"H86L94 "+60*U+'H6Z" fill="#5f5c52" stroke="#15130f" stroke-width=".8"/>');
  h+=nCi(figN(q[0]),50,45,32,27,"flatN")+nCi('<div class="dnN reflN">'+figN(q[1])+"</div>",50,73.5,32,27,"flatN");
  if(f.lagSeen)h+=nCi(lagFr(1,1),29,23.5,18,14,"flatN")+nCi(lagFr(0,1),50,23.5,18,14,"flatN")+nCi(lagFr(0,0),71,23.5,18,14,"flatN");
  return h+(f.lagSeen?nTg("go",50,46,40,30,"跟上去"):nTg("her",50,46,40,30,"挽月"));
}
function lagMount(box,f){
  wirePieces(box,function(p,t){
    if(t==="go"){toFerry();return}
    if(f.lagSeen)return;
    say([[NJ,"挽月。"]],function(){
      nSeq([[500,function(){nLag=[1,1];renderCloseupItems()}],[1700,function(){nLag=[0,1];nWater();renderCloseupItems()}],[500,function(){nLag=[0,0];renderCloseupItems()}]],function(){
        nLag=null;f.lagSeen=f.paperHandSeen=true;autosave(true);renderCloseupItems();say([[NJH,"水裡的左手，慢了。"]]);
      });
    });
  });
}
function toFerry(){if(S.flags.t&&S.flags.t.ferry===undefined)nMark("ferry");goScene("nferry",true)}
function bridgeHs(f){
  nHs(24,60,44,34,"石橋",function(){enterCloseup(f.crossed?"nlag":"nbridgeV");if(!f.bridgeSeen){f.bridgeSeen=true;say([[NJH,"她過去了。橋面有補過的。"]])}});
}

/* ================= N3 無人渡口 =================
   座位由船頭到船尾 POSN；每具紙人的輕重 WTN 只在這裡算，畫面不寫數字 */
var POSN=[-3,-1,1,3],WTN={a:1,b:2,c:3},SEATX=[25,41.7,58.3,75],DOCKX={a:26,b:50,c:74},FNAME={a:"撐傘的紙人",b:"挑擔的紙人",c:"抱藥杵的紙人"};
var nSel=null,nZoom=null;   /* 手上選著誰、正在細看哪個座位：不存檔 */
function seats(f){return f.seats||(f.seats=[null,null,null,null])}
function torque(f){return seats(f).reduce(function(s,k,i){return s+(k?WTN[k]*POSN[i]:0)},0)}
function loadN(f){return seats(f).reduce(function(s,k){return s+(k?WTN[k]:0)},0)}
function boatOk(f){return loadN(f)===6&&torque(f)===0&&seats(f)[1]==="c"}
var TOOLN={
  a:'<path d="M50 6V92" stroke="#3b2413" stroke-width="5"/><path d="M50 8Q66 30 64 66L50 74L36 66Q34 30 50 8Z" fill="#8f3a24" stroke="#2a100a" stroke-width="2.5"/><path d="M50 8V72M50 8Q56 34 57 70M50 8Q44 34 43 70" stroke="#3a150d" stroke-width="1.8" fill="none"/><path d="M47 92H53V97H47Z" fill="#bfae86"/>',
  b:'<path d="M38 4Q60 48 46 96L56 97Q72 48 49 3Z" fill="#a27c45" stroke="#2e1c0c" stroke-width="2.5"/><path d="M50 22Q58 50 52 84" stroke="#5f4320" stroke-width="2" fill="none"/><path d="M44 12H56M47 86H59" stroke="#2e1c0c" stroke-width="4"/>',
  c:'<path d="M42 6Q50 0 58 6L55 52H45Z" fill="#8b8b84" stroke="#23231f" stroke-width="2.5"/><path d="M40 50H60Q72 72 64 92Q50 99 36 92Q28 72 40 50Z" fill="#74746c" stroke="#23231f" stroke-width="2.5"/><ellipse cx="50" cy="91" rx="14.5" ry="5" fill="#a3a399" stroke="#23231f" stroke-width="2"/>'
};
function figB(k,sel){return '<div class="figB figB'+k+(sel?" selB":"")+'"><i></i><i class="hdB"></i><svg viewBox="0 0 100 100">'+TOOLN[k]+"</svg></div>"}
/* 座板上的痕跡：長痕、圓印；第三座蓋著濕葉子，船對了才露出來 */
function markN(i,f){
  if(i===1)return '<circle cx="50" cy="32" r="19" fill="#1d120a" opacity=".75"/><circle cx="50" cy="32" r="19" fill="none" stroke="#d3b27a" stroke-width="3.4"/><circle cx="50" cy="32" r="11" fill="none" stroke="#a98a57" stroke-width="2.2"/>';
  if(i!==2)return '<path d="M24 41Q50 23 77 24" stroke="#1d120a" stroke-width="10" stroke-linecap="round" opacity=".8" fill="none"/><path d="M24 38Q50 20 77 21" stroke="#d3b27a" stroke-width="2.6" stroke-linecap="round" fill="none"/>';
  if(!f.boatDone)return '<path d="M12 40Q24 12 46 30Q34 50 12 40Z" fill="#4c4a22" stroke="#1a190a" stroke-width="2"/><path d="M36 22Q58 4 72 26Q56 42 36 22Z" fill="#5d4a20" stroke="#1a190a" stroke-width="2"/><path d="M56 44Q72 22 92 36Q80 56 56 44Z" fill="#45481f" stroke="#1a190a" stroke-width="2"/>';
  return '<g fill="#d9c08a" opacity=".9"><ellipse cx="34" cy="38" rx="11" ry="10"/><path d="M25 32L20 16L24 15L30 29ZM30 28L29 10L33 10L35 28ZM36 28L40 11L44 12L41 30ZM42 32L50 18L53 21L46 36Z"/></g><path d="M18 31L11 20L14 17L24 28Z" fill="#fbf6e6" stroke="#8b7a55" stroke-width="1"/><rect x="62" y="12" width="26" height="38" fill="none" stroke="#b3281e" stroke-width="2.6"/><text x="75" y="30" font-size="16" text-anchor="middle" fill="#b3281e" font-weight="900">掌</text><text x="75" y="46" font-size="16" text-anchor="middle" fill="#b3281e" font-weight="900" opacity=".72">櫃</text>';
}
function boatView(f){
  var s=seats(f),t=torque(f),a=Math.max(-10,Math.min(10,t*1.15)),rise=(6-loadN(f))*.42,done=f.boatDone,i,h="";
  h+=nFull('<path d="M0 0H100V177.8H0Z" fill="#070d14" opacity=".5"/>');
  var hull='<svg class="hullN" viewBox="0 0 80 60" aria-hidden="true"><path d="M1 27Q5 46 15 52Q40 57 65 52Q75 46 79 25L72 33H8Z" fill="#4b3520" stroke="#120b06" stroke-width=".8"/><path d="M8 33H72" stroke="#8c6a3e" stroke-width="1.6"/><path d="M5 40Q9 46 15 46H65Q72 45 75 38" fill="none" stroke="#2a1b0f" stroke-width=".7"/><path d="M5.5 47H15M65 47H74.2" stroke="#e6ddc2" stroke-width="1.1"/><path d="M6.5 48.6H13M67 48.6H73" stroke="#b9ae8c" stroke-width=".5"/>'+
    SEATX.map(function(x,n){x=x*.8;return '<path d="M'+(x-6)+" 32H"+(x+6)+"V44H"+(x-6)+'Z" fill="#6a4c2b" stroke="#1a1008" stroke-width=".6"/><g transform="translate('+(x-5.6)+" 33.6) scale(.112 .16)"+'">'+markN(n,f)+"</g>"}).join("")+"</svg>";
  h+='<div class="bx boatwN" style="'+(function(p){return "left:"+p[0]+"%;top:"+p[1]+"%;width:"+p[2]+"%;height:"+p[3]+"%"})(nFr(50,47-rise,80,34))+'"><div class="boatN" style="transform:rotate('+a+'deg)">';
  if(!done)for(i=0;i<4;i++)h+=target("s"+i,SEATX[i],47,16.6,66,["船頭第一座","第二座","第三座","船尾第四座"][i]);
  h+=hull;
  for(i=0;i<4;i++)if(s[i])h+=done?bx(figB(s[i]),SEATX[i],31,19,54,"flatN"):piece(s[i],figB(s[i],nSel===s[i]),SEATX[i],31,19,54,FNAME[s[i]]);
  h+="</div></div>";
  h+=nCi('<div class="waterN"></div>',50,69.4,100,25.4,"flatN wtopN");
  h+=nFull('<path d="M6 '+74*U+"H94L100 "+91*U+'H0Z" fill="#3a2b1c" stroke="#0e0905" stroke-width=".8"/><path d="M5 '+78*U+"H96M3 "+82.4*U+"H98M1 "+87*U+"H99M30 "+74*U+"L26 "+91*U+"M52 "+74*U+"V"+91*U+"M73 "+74*U+"L77 "+91*U+'" stroke="#160e07" stroke-width=".7"/>',"wtopN");
  if(!done){
    h+=nTg("dock",50,81,88,17,"碼頭");
    ["a","b","c"].forEach(function(k){if(s.indexOf(k)<0)h+=nPc(k,figB(k,nSel===k),DOCKX[k],78,19,19,FNAME[k],"dockB")});
    if(nSel)h+=nCi('<div class="closeN"><svg viewBox="0 0 100 100">'+TOOLN[nSel]+"</svg></div>",29,26,28,14,"flatN");
    if(nZoom!==null)h+=nCi('<div class="closeN"><svg viewBox="0 0 100 64" preserveAspectRatio="xMidYMid meet"><path d="M4 4H96V60H4Z" fill="#6a4c2b" stroke="#1a1008" stroke-width="2"/><path d="M4 20H96M4 48H96" stroke="#4d351c" stroke-width="1.4"/>'+markN(nZoom,f)+"</svg></div>",64,26,38,14,"flatN");
  }else{
    h+=nCi('<div class="closeN"><svg viewBox="0 0 100 64"><path d="M4 4H96V60H4Z" fill="#6a4c2b" stroke="#1a1008" stroke-width="2"/>'+markN(2,f)+"</svg></div>",50,20.5,46,17,"flatN");
    h+=nCi('<div class="sheN farN"><i></i></div>',50,79,19,20,"flatN topN")+nFull(nCord("M46 146Q36 160 20 176",1),"topN")+nTg("cord",44,82,46,18,"她腕上的紅線");
  }
  return h;
}
function boatMount(box,f){
  function seatOf(k){return seats(f).indexOf(k)}
  function put(k,i){
    var s=seats(f),from=s.indexOf(k),occ=s[i];nSel=null;
    if(from===i){renderCloseupItems();return}
    if(from>=0)s[from]=occ;s[i]=k;
    if(!smp("wood",.3,.8))knockHit();nWater();nZoom=null;
    autosave(true);renderCloseupItems();settle(f);
  }
  function back(k){var i=seatOf(k);nSel=null;if(i>=0){seats(f)[i]=null;nWater();f.judged=""}renderCloseupItems()}
  wirePieces(box,function(p,t){
    if(t==="cord"){if(f.boatDone)toRope(f);return}
    if(f.boatDone)return;
    p=p||nSel;
    if(t==="dock"){if(p)back(p);else if(nZoom!==null){nZoom=null;renderCloseupItems()}return}
    var i=+t.charAt(1);
    if(p)put(p,i);else{nZoom=nZoom===i?null:i;renderCloseupItems()}
  },{onTap:function(k){
    if(f.boatDone)return true;
    if(!nSel)nSel=k;else if(nSel===k)nSel=null;
    else{
      var a=seatOf(nSel),b=seatOf(k);
      if(b>=0){put(nSel,b);return true}
      if(a>=0){seats(f)[a]=k;nSel=null;nWater();renderCloseupItems();settle(f);return true}
      nSel=k;
    }
    renderCloseupItems();return true;
  }});
}
/* 三個都坐好才判：同一種坐法只說一次 */
function settle(f){
  var s=seats(f),j=s.join();
  if(loadN(f)<6){f.judged="";return}
  if(f.judged===j)return;f.judged=j;
  if(boatOk(f)){
    nSel=nZoom=null;f.boatDone=true;nMark("rope");autosave(true);S.busy=true;
    nLater(900,function(){renderCloseupItems();if(!smp("wood2",.3,.6))knockHit();say([[NJH,"船平了。留下來的，是空位。"],[NJH,"她正往那裡走。"]])});return;
  }
  var t=torque(f),third=nMiss("boat");
  say([[NJH,third?"座上有磨痕，船頭船尾有舊水痕。兩樣都要對。":t<0?"船頭沉下去了。":t>0?"船尾沉下去了。":"船平了，圓印子卻空著。"]]);
}

/* ================= 回拉 ================= */
var nR=null;   /* 演出：{t, me, her, water, near} */
function toRope(f){nMark("pull");enterCloseup("nrope");if(!f.ropeSeen){f.ropeSeen=true;say([[NJH,"別追。先問她。"]])}}
function ropeView(f){
  var log=f.rope||[],q=nR||{t:0},h="",d,near=f.wokeUp?1:0,x1=14.6,y1=49*U,x2=87-near*0,y2=55.4*U,mx=(x1+x2)/2;
  h+=nCi('<div class="blackN"></div>',50,50,130,110,"flatN")+nCi('<div class="wristN L"></div>',50,50,100,100,"flatN")+nCi('<div class="wristN R'+(near?" nearN":"")+(q.curl?" curlN":"")+'"></div>',50,50,100,100,"flatN scrN");
  if(!near){
    d="M"+x1+" "+y1+(q.t?"Q"+mx+" "+((y1+y2)/2+1)+" ":"Q"+mx+" "+(y2+24)+" ")+x2+" "+y2;
    function at(u){var cy=q.t?(y1+y2)/2+1:y2+24,v=1-u;return [v*v*x1+2*u*v*mx+u*u*x2,v*v*y1+2*u*v*cy+u*u*y2]}
    var g='<path d="M0 '+64*U+'H100" stroke="#35505f" stroke-width=".5" opacity=".7"/>';
    if(q.water)g+=[7,13,20].map(function(r,i){return '<ellipse cx="'+mx+'" cy="'+61*U+'" rx="'+r+'" ry="'+r*.24+'" fill="none" stroke="#8fb9c8" stroke-width="'+(1-.22*i)+'" opacity="'+(.95-.25*i)+'"/>'}).join("");
    g+=nCord(d,1.05);
    if(q.me)g+=nKink(at(.13)[0],at(.13)[1]);
    if(q.mid)g+=nKink(at(.5)[0],at(.5)[1]);
    if(q.her>0)g+=nKink(at(.88)[0],at(.88)[1]);if(q.her>1)g+=nKink(at(.8)[0],at(.8)[1]);
    h+=nFull(g,q.t?"tautN":"");
  }
  /* 前幾次拉線留下的折痕：左邊是自己拉的，右邊是回來的；水波過去的那次底下有一圈水紋 */
  log.slice(-3).forEach(function(r,i){
    var y=70.5+i*3.4,g='<path d="M4 10H96" stroke="#8e2219" stroke-width="2.6"/>'+kk(14);
    function kk(x){return '<path d="M'+(x-3)+" 10Q"+x+" -2 "+(x+3)+' 10" fill="none" stroke="#ef7c60" stroke-width="2.8" stroke-linecap="round"/>'}
    g+=r===1?kk(52)+'<path d="M40 16q6 -3 12 0t12 0" stroke="#8fb9c8" stroke-width="1.8" fill="none"/>':kk(78)+kk(87);
    h+=nCi('<svg viewBox="0 0 100 20" preserveAspectRatio="none">'+g+"</svg>",50,y,56,3.2,"flatN");
  });
  if(!f.wokeUp){
    h+=nTg("tug",16,48,32,22,"自己腕上的紅線");
    h+=nTg("wind",50,85,44,9.6,"繞線板",'<svg viewBox="0 0 120 50"><path d="M6 8H30V16H90V8H114V42H90V34H30V42H6Z" fill="#6a4a28" stroke="#150c06" stroke-width="3"/><path d="M34 14V36M41 14V36M48 14V36M55 14V36" stroke="#a5281f" stroke-width="5"/><path d="M68 20V30M78 20V30M84 20V30" stroke="#e0c48e" stroke-width="2.6" stroke-linecap="round"/></svg>');
  }
  return h;
}
function ropeMount(box,f){
  wirePieces(box,function(p,t){if(f.wokeUp)return;if(t==="tug")tug(f);else if(t==="wind")wind(f)});
}
function tug(f){
  var n=(f.n||0)+1,two=n>1,me={me:1};
  function set(o,snd){return function(){nR=Object.assign({},me,o);if(snd===1)nRope();else if(snd===2)nWater();renderCloseupItems()}}
  var s=[[380,set({t:1},1)],[650,set({t:0})]];
  if(two)s.push([340,set({t:1,her:1,curl:1},1)],[260,set({t:0,her:1})],[340,set({t:1,her:2,curl:1},1)],[700,set({t:0,her:2})]);
  else s.push([500,set({t:0,water:1},2)],[420,set({t:1,water:1,mid:1})],[700,set({t:0,water:1,mid:1})]);
  nSeq(s,function(){nR=null;f.n=n;(f.rope=f.rope||[]).push(two?2:1);if(f.rope.length>6)f.rope.shift();autosave(true);renderCloseupItems()});
}
function wind(f){
  var log=f.rope||[],last=log[log.length-1];
  if(last!==2){
    var third=nMiss("rope");f.n=0;f.rope=[];autosave(true);
    nSeq([[420,function(){nR={t:1};nRope();renderCloseupItems()}],[420,function(){nR={t:0};renderCloseupItems()}]],function(){
      nR=null;renderCloseupItems();
      say([[NJH,third?"白天說好的。她會怎麼回我？":last===1?"線鬆了。剛才那一下，是水。":"線鬆了。她沒有抓著。"]]);
    });return;
  }
  f.wokeUp=true;nMark("end");nRope();autosave(true);renderCloseupItems();
  nLater(NRM?400:1500,wake);
}
function wake(){
  say([[NW,"……我的鞋，怎麼是濕的？"],[NJ,"妳走到渡口了。"],[NW,"寫字的，不是我。"],[NW,"回舖。拿紙來，驗我的字。"]],nightEnd);
}
function fmt(ms){var s=Math.max(0,Math.round(ms/1000));return Math.floor(s/60)+" 分 "+("0"+s%60).slice(-2)+" 秒"}
function nightEnd(){
  var f=S.flags,t=f.t||{},m=f.miss||{};
  f.handoff={shoeMatched:!!f.shoeMatched,paperHandSeen:!!f.paperHandSeen,ropeLearned:!!f.ropeLearned,wokeUp:true};
  function seg(a,b){return t[a]!==undefined&&t[b]!==undefined?fmt(t[b]-t[a]):"—"}
  CHAPTERS[NCH].endText="兩個人往回走。那條線，還繫著。"+
    '<div class="qN"><b>想請你回答</b><ol><li>直接看時，什麼停了？</li><li>哪次比較讓你換路？</li><li>為什麼船平了還可能不對？</li><li>你怎麼確定是她在回應？</li></ol><b>這次的紀錄</b><p>夜街 '+seg("street","bridge")+"，試錯 "+((m.print||0)+(m.wall||0))+" 次<br>石橋 "+seg("bridge","ferry")+"，踩錯 "+(m.bridge||0)+" 次<br>渡口 "+seg("ferry","end")+"，坐錯 "+(m.boat||0)+" 次、收錯線 "+(m.rope||0)+" 次</p></div>";
  endChapter();
}
function ferryHs(f){
  nHs(58,46,58,20,"渡船",function(){nSel=nZoom=null;enterCloseup("nboat");if(!f.boatSeen){f.boatSeen=true;say([[NJH,"沒有船夫。四個座，三個紙人在等。"]])}});
}

/* ================= 提示 ================= */
Object.assign(HINTS,{
  n_guard:["小指那一截露在外面。","護指套是照那根小指做的。","把護指套拖到左手小指上，或先點護指套、再點小指。"],
  n_rope1:["紅線兩頭，各繫著一個人。","自己這一頭在右下角。","點右下角那圈紅線，拉一下，看她怎麼回。"],
  n_shop:["她的椅子空了，地上還有早上鋪的油紙。","油紙上留著她左腳的鞋印。","點椅子前的油紙，看清楚鞋印，再點店門出去。"],
  n_print:["三個腳印都不一樣，看補丁那一塊。","每個月牙有五針的位置。比一比哪一針不見了。","把油紙放到右邊那個腳印上，它和油紙少的是同一針。"],
  n_wall:["攤主一挪燈，兔子的影子就往另一邊跑。燈越高，影子越低。","兩盞都亮，會照出兩層影子。先想哪一盞把架子、布招照到她手上，再想手的影子該落在棚子和屋簷中間。","點左邊的燈把它遮住，右邊的燈留著，掛到由上往下第三個鉤。看清楚以後，點牆上那隻手的影子。"],
  n_toBridge:["那隻手的袖口，朝著一個方向。","人群散開的地方，看得見一座橋。","點白牆右下方的石橋，或回到街上，點街道盡頭。"],
  n_bridge:["每塊石頭旁都掛著一樣的穗子，水裡也各有一束。","先撥岸邊真石的穗子，看停手以後水裡怎麼樣。再撥別束，和那兩格比。","停手以後，水裡的穗子也跟著停的那塊才能踩。三段依序是第三塊、第一塊、第二塊。"],
  n_lag:["她站在對岸，左手舉著。","叫她一聲，同時看岸上和水裡。","點挽月。看完以後再點她一次，跟上去。"],
  n_boat:["座板上有磨痕，船頭船尾各有一道舊水痕。點座位、點紙人，都能拿近看。","藥杵的底是圓的。另外兩樣都會留下長痕，坐哪一頭要看船往哪邊沉。","從船頭數：撐傘的坐第一座，抱藥杵的坐第二座，第三座空著，挑擔的坐第四座。"],
  n_cord:["她往空位走過去了。紅線還在。","線的一頭在你手上。","點碼頭上她腕間的那條紅線。"],
  n_pull:["拉一下，看線上多了什麼。繃緊不一定是她。","水紋碰到線，也會緊一下。白天她回的是兩下。","點自己手腕拉線，第一次只有水波，再拉一次。看到她那頭連著兩道折痕，再點下方的繞線板。"]
});
function nCur(f){
  if(!f.dayDone)return f.guardOn?"n_rope1":"n_guard";
  if(!f.out)return "n_shop";
  if(!f.matched)return "n_print";
  if(!f.wallDone)return "n_wall";
  if(S.scene==="nstreet"&&!f.crossed)return "n_toBridge";
  if(!f.crossed)return "n_bridge";
  if(!f.lagSeen)return "n_lag";
  if(!f.boatDone)return S.scene==="nferry"?"n_boat":"n_lag";
  return f.ropeSeen?"n_pull":"n_cord";
}
var NGOAL={n_guard:"她的小指露在外面，先護好。",n_rope1:"試試這條線，兩頭通不通。",n_shop:"挽月不在椅上。先看她留下什麼。",n_print:"滿街腳印，找出她走的那一行。",n_wall:"牆上有她的手。先把它看清楚。",n_toBridge:"跟著她指的方向走。",n_bridge:"平安過橋。",n_lag:"她在對岸，別跟丟。",n_boat:"弄清楚這條船在等誰。",n_cord:"別讓她坐上去。",n_pull:"確定是她，再收線。"};

/* ================= 登記 ================= */
function streetItems(f){
  var h="";
  if(f.matched)h+=nSi('<div class="farwallN'+(f.wallDone?" doneN":"")+'"><svg viewBox="0 0 60 60" aria-hidden="true"><path d="M18 12Q17 24 20 33'+(f.wallDone?"Q23 42 42 36":"")+'" stroke="#160c06" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M0 60V47Q6 38 11 47Q16 36 22 46Q29 35 35 47Q42 38 47 46Q54 37 60 48V60Z" fill="#0c0705"/>'+(f.wallDone?"":'<path d="M31 42V26L28 17L31 16L34 24L34 13L37 13L38 24L41 15L44 16L42 32L42 42Z" fill="#0c0705" opacity=".75"/>')+"</svg></div>",25,44,30,24);
  h+=nSi('<div class="farprN">'+[[36,72,-12],[52,60,8],[66,76,10],[47,30,4],[58,38,-6]].map(function(a,i){return '<i style="left:'+a[0]+"%;top:"+a[1]+"%;transform:rotate("+a[2]+"deg) scale("+(i>2?.6:1)+')">'+nSole(i===2?2:-1)+"</i>"}).join("")+"</div>",50,80,70,18);
  if(f.wallDone)h+=nSi('<svg viewBox="0 0 60 40" aria-hidden="true"><path d="M4 34Q30 4 56 34H46Q30 16 14 34Z" fill="#77786f" stroke="#12100c" stroke-width="2"/><circle cx="8" cy="22" r="2.6" fill="#ffc46a"/></svg>',51,55,20,8);
  return h;
}
CHAPTERS[NCH]={
  label:"第三章・中秋夜行",title:"〈中秋夜行〉",endSub:"試 玩 結 束",endText:"",
  progress:["白天試線","認腳印","夜街","石橋","渡口","回拉"],
  done:function(f){return ["learned","matched","wallDone","crossed","boatDone","wokeUp"].map(function(k){return !!f[k]})},
  current:nCur,goal:function(f){return NGOAL[nCur(f)]},
  tint:function(s){return s==="nstreet"||s==="nbridge"?"t-moon":""},
  sceneItems:function(f){
    if(S.scene==="nshop")return nSi('<div class="minicardN">'+cardN()+"</div>",34,80,19,9)+nSi('<div class="oilN farN2"><i>'+nSole(2)+"</i></div>",66,73,17,11);
    if(S.scene==="nstreet")return streetItems(f);
    if(S.scene==="nbridge")return nSi('<div class="warm-glow"></div>',17,46,26,10)+(f.crossed?nSi('<svg viewBox="0 0 60 16" aria-hidden="true">'+[10,30,50].map(function(x){return '<path d="M'+(x-7)+' 12h14l-2 -6h-10Z" fill="#c9c2aa" stroke="#15130f"/>'}).join("")+"</svg>",18,50,15,3):"");
    if(S.scene==="nferry")return nSi('<svg viewBox="0 0 100 50" aria-hidden="true"><path d="M4 20Q12 40 24 42H76Q90 40 97 18L88 27H12Z" fill="#3c2a19" stroke="#0c0704" stroke-width="2"/><path d="M12 27H88" stroke="#8c6a3e" stroke-width="2"/>'+(f.boatDone?[26,42,74]:[]).map(function(x){return '<path d="M'+(x-5)+" 27V14a5 6 0 0 1 10 0V27Z"+'" fill="#b9a982" stroke="#1a1209" stroke-width="1.4"/>'}).join("")+"</svg>",60,46,50,14);
    return "";
  },
  hotspots:function(f){({nshop:shopHs,nstreet:streetHs,nbridge:bridgeHs,nferry:ferryHs,nday:function(){}})[S.scene](f)},
  viewAlias:function(v,f){return v==="nguard"&&f.guardOn?"nguardB":v},
  views:{
    nguard:{img:N3+"cu_hand.webp",html:dayView,mount:dayMount},nguardB:{img:N3+"cu_hand_guard.webp"},
    ncard:{img:N3+"bg_shop_turned.webp",zoom:{x:34,y:80,k:2.2,ty:50},html:shopView},
    nsheet:{img:N3+"cu_threshold.webp",html:sheetView},
    nprints:{img:N3+"bg_crossroad_night.webp",zoom:{x:52,y:84,k:2,ty:60},html:printsView,mount:printsMount},
    nwall:{img:N3+"bg_crossroad_night.webp",html:wallView,mount:wallMount},
    nbridgeV:{img:"assets/ch2/bg_ferry.webp",html:bridgeView,mount:bridgeMount},
    nlag:{img:"assets/ch2/bg_ferry.webp",zoom:{x:66,y:30,k:1.6,ty:40},html:lagView,mount:lagMount},
    nboat:{img:"assets/ch2/bg_ferry.webp",zoom:{x:66,y:30,k:1.6,ty:38},html:boatView,mount:boatMount},
    nrope:{img:"assets/ch5/cu_wrists.webp",html:ropeView,mount:ropeMount}
  },
  /* 完成的那一刻關掉：結果已記，從下一步接著演 */
  resume:function(f){
    nPull=nWall=nTas=nLag=nR=nSel=nZoom=null;
    if(f.learned&&!f.dayDone)dayEnd();
    else if(f.wokeUp)wake();
  },
  start:function(){
    nPull=nWall=nTas=nLag=nR=nSel=nZoom=null;
    S.scene="nday";S.view="nguard";S.history=[];setSceneBg();showCloseup("nguard");renderHotspots();nMark("day");
    say([[NW,"做好了？"],[NJ,"手給我。"]]);
  }
};

/* ================= 獨立頁的標題 ================= */
function nTitle(){
  autosave();stopAmbient();S=null;hideCloseup();updateBack();$("phone").className="phone";
  ["endScreen","topbar","inventory","hintBtn","shopScreen","portrait","blackScreen","modal","invTag"].forEach(function(id){$(id).hidden=true});
  dlgEl.hidden=true;hotEl.innerHTML="";$("sceneItems").innerHTML="";sceneEl.style.backgroundImage="";
  $("titleScreen").hidden=false;$("resumeBtn").hidden=!(SAVE.point&&SAVE.point.chapter===NCH);
  $("nStart").textContent=SAVE.point?"從頭重玩":"開始試玩";
  $("nFoot").innerHTML="建議開聲音玩，靜音也能過關"+(saveOk?"<br>這裡的進度、金幣都和正式遊戲分開":"<br>這個瀏覽器目前無法存檔，關掉就會重來");
}
$("resumeBtn").addEventListener("click",function(){audio();clickSnd();resumeSave()});
$("nStart").addEventListener("click",function(){
  audio();clickSnd();
  if(!SAVE.point){startChapter(NCH);return}
  openModal(modalHead("從頭重玩？","這次試玩的進度會清掉。正式遊戲不受影響。")+'<button class="choice-btn" id="askYes">從頭玩</button><button class="choice-btn paper-strip" id="askNo">先不要</button>');
  $("askYes").addEventListener("click",function(){clickSnd();closeModal();startChapter(NCH)});
  $("askNo").addEventListener("click",function(){clickSnd();closeModal()});
});
$("endReplay").addEventListener("click",function(){clickSnd();startChapter(NCH)});
$("endHome").addEventListener("click",function(){clickSnd();nTitle()});
nTitle();
