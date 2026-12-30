"use strict";
/* ================= 第二章〈還命〉後半：內房、題 8～12、結尾、登記 =================
   共用的東西在 chapter2.js。標 [增] 的句子列在 docs/劇本修正清單.md。 */

/* ================= 內房 ================= */
/* 桌邊拆下來的舊架，和材料桌上師傅留的兩片試骨 */
var RACK2='<svg viewBox="0 0 270 110" style="display:block;width:100%;height:100%" aria-hidden="true"><g fill="none" stroke-linecap="round">'+["M20 92L232 40","M34 34L250 78","M12 66L214 88","M60 28L92 98","M176 34L196 94","M110 24L240 58"].map(function(d,i){return '<path d="'+d+'" stroke="#120b05" stroke-width="12"/><path d="'+d+'" stroke="'+["#8c7748","#7a673d","#94804f"][i%3]+'" stroke-width="7"/><path d="'+d+'" stroke="#c0aa74" stroke-width="1.6" transform="translate(-1 -2)" opacity=".7"/>'}).join("")+'<path d="M70 58l12 14M82 56l-12 16M184 62l12 12M196 60l-12 14" stroke="#6e1f1a" stroke-width="4"/></g></svg>';
function bamboo2(d,c){return '<g fill="none" stroke-linecap="round"><path d="'+d+'" stroke="#1a1007" stroke-width="22"/><path d="'+d+'" stroke="'+c+'" stroke-width="15"/><path d="'+d+'" stroke="#fff" stroke-width="2.5" opacity=".28" transform="translate(0 -4)"/></g>'}
function testView2(f){
  var s=bamboo2;
  return tg1("wet",50,36,66,20,"顏色深的試骨",'<svg viewBox="0 0 300 140" class="try5">'+s(f.testWet?"M20 104Q150 -10 280 104":"M20 78H280","#6f7440")+(f.testWet?'<g fill="#bcd4d6" stroke="#34494d" stroke-width="2"><path d="M22 122q-7 11 0 14q8-3 0-14M280 118q-7 12 0 16q8-4 0-16M150 66q-6 11 0 15q7-4 0-15"/></g>':"")+"</svg>")+
    tg1("dry",50,60,66,20,"顏色淺的試骨",'<svg viewBox="0 0 300 140" class="try5" id="dry2">'+s("M20 78H280","#b99a5a")+"</svg>");
}
function testUse2(p,t){
  var f=S.flags;dropSel1();
  function next(){if(f.testWet&&f.testDry)say(tale2("testBoth"),function(){if(S.view==="c2test")goBack()})}
  if(t==="wet"){if(f.testWet)return;f.testWet=true;noiseBurst(.2,.12,900);dropSnd();renderCloseupItems();say(tale2("testWet"),next);return}
  S.busy=true;var e=$("dry2");if(e)e.innerHTML=bamboo2("M20 104Q150 -10 280 104","#b99a5a");creakSnd();
  setTimeout(function(){noiseBurst(.05,.3,2200);if(e){e.innerHTML=bamboo2("M20 78H280","#b99a5a");e.classList.add("spring2")}},500);
  setTimeout(function(){S.busy=false;if(f.testDry)return;f.testDry=true;say(tale2("testDry"),next)},1000);
}
function brideStage2(f){var s=f.bs||0;return f.benchDone||s<2?null:s<4?"cu_frame_bare":s<5?"cu_frame_paper":s<7&&!f.faceOn?"cu_frame_blank":"cu_frame_dress"}
function brideItems2(f){
  var h="",k=brideStage2(f),bed=(f.put||{}).bed||[];
  if(k)h+=it2('<div class="fig2" style="background-image:url('+art(k)+')"></div>',21,41,30,34,"lite2");
  if(f.letterDone&&!f.boxed)h+=it2(PAPER2,59,43,9,3.2,"take");
  if(!f.boxed)h+=it2(artImg("item_moon_box"),49,43,13,6.2,f.wipeDone?"take":"");
  var tmp=(f.put||{}).temp||[];if(tmp.length)h+=it2(itemIcon(tmp[0]),49,43,12,5.6,"take");
  if(bed.length)h+=it2(itemIcon(bed[0]),62,76,15,6.6);
  if(!f.stripsTaken&&!f.benchDone)h+=it2(RACK2,15,75.6,27,11,f.testDry&&f.testWet?"take":"");
  return h;
}
function hsBride2(f){
  var road=f.roadOn&&!f.roadDone;
  /* 題 8 解完就結束，佈完路才接轉折 */
  if(f.benchDone){if(f.roadDone)hs1(20,41,"紙人新娘",function(){
    dropSel1();
    if(f.threadSeen){enterCloseup("c2thread");return}
    f.threadSeen=true;
    say(tale2("red"),function(){enterCloseup("c2thread")});
  },28,40)}
  else hs1(20,59,"材料桌",function(){
    f.benchSeen=true;
    if(!f.bs){
      if(S.selected==="strips"||has("strips")){dropSel1();take("strips");f.stripsOut=true;f.bs=1;noiseBurst(.1,.2,1800);renderHotspots();enterCloseup("c2bench");say(tale2("bench"));return}
      dropSel1();
      if(f.testWet&&f.testDry){say(tale2("testBoth",null,1));return}
      enterCloseup("c2test");return;
    }
    enterCloseup("c2bench");
  },42,18);
  if(!f.stripsTaken&&!f.benchDone)hs1(15,75.6,"拆下來的舊架",function(){
    dropSel1();
    if(!(f.testWet&&f.testDry)){say(seen2x("rackOld"));return}
    if(handFull2())return;
    f.stripsTaken=true;crackSnd();renderHotspots();
    say(tale2("strips"),function(){pick2("strips",1,15,75,function(){say(tale2("strips2"))})});
  },28,12);
  /* 喜床先放，信和木盒才會在它上面 */
  var hide=f.boxed&&!f.roadOn&&has("moonBox");
  function bed(){
    if(road&&(S.selected||roadList2("bed").length)||hide&&S.selected==="moonBox"){put2("bed");return}
    dropSel1();if(!f.roadDone)say(seen2x("wedBed"));
  }
  var bedOn=road?!roadSet2("bed"):!f.roadDone;
  if(bedOn)hs1(77,58,"喜床",bed,42,28);
  if((road||hide)&&bedOn)hs1(72,76.5,"床底",bed,52,10);   /* 放下去的東西畫在床腳前，要點得到 */
  if(!(f.wipeDone&&f.letterDone))hs1(61,29.5,"銅鏡",mirrorTap2,18,17);
  if(f.benchDone&&f.letterDone&&!f.boxed)hs1(60,43,"寫好的信",boxLetter2,11,7);
  if(road)hs1(49,43.4,"梳妝台上的空位",temp2,17,9);
  if(!f.boxed)hs1(48,43,"月亮木盒",function(){
    if(f.wipeDone){boxLetter2();return}
    dropSel1();say(seen2x("moonBox"));
  },13,8);
}
function mirrorTap2(){
  var f=S.flags;dropSel1();
  if(!f.benchDone){
    enterCloseup("c2self");
    if((f.bs||0)>=6&&!f.selfSeen){f.selfSeen=true;say(tale2("self"))}
    return;
  }
  if(f.wipeDone){enterCloseup("c2mirror");return}
  enterCloseup("c2mirror");
  if(!f.mirSeen){f.mirSeen=true;say(tale2("glass"))}
  else if(f.mirDone&&!f.letterDone)writeLetter2();
}

/* ================= 題 8：扎一個自己 =================
   bs：1 選骨長　2 手指與袖口　3 漿糊　4 穿衣　5 接髮　6 描臉點腮 */
var STICK2={b51:["五尺一",62,0],b48:["四尺八",58,0],b45:["四尺五",54,0],a24:["二尺四",29,1],a16:["一尺六",19.4,1],a12:["一尺二",14.5,1]};
/* 桌沿的身量刻線長度和四尺八一樣；量繩等長，摺三折就是手骨 */
function edge2(f){
  var fold=f.fold,rope=fold?"M2 6H98M98 6Q104 14 98 20H2M2 20Q-4 28 2 34H98":"M1 20H99";
  return target("mark",33,53.4,60,4.6,"桌沿的刻線",'<svg viewBox="0 0 580 46" preserveAspectRatio="none"><path d="M10 28H570" stroke="#120a04" stroke-width="9"/><path d="M10 25H570" stroke="#c9a567" stroke-width="2.5"/><path d="M10 6V42M570 6V42" stroke="#120a04" stroke-width="12"/><path d="M8 6V42M568 6V42" stroke="#d8b678" stroke-width="3"/></svg>')+
    bx('<b class="moon2">☾</b>',66.5,53,6,4)+
    target("fold",fold?13.7:33,58,fold?20.4:60,4.4,fold?"摺成三折的量繩":"量身的繩子",'<svg viewBox="0 0 100 40" preserveAspectRatio="none" style="overflow:visible"><g fill="none" vector-effect="non-scaling-stroke"><path d="'+rope+'" stroke="#180f07" stroke-width="'+(fold?9:11)+'" vector-effect="non-scaling-stroke"/><path d="'+rope+'" stroke="#a8885a" stroke-width="5" vector-effect="non-scaling-stroke"/></g>'+(fold?"":'<path d="M33.3 10V30M66.6 10V30" stroke="#8c1d1b" stroke-width="3" vector-effect="non-scaling-stroke"/>')+"</svg>");
}
/* 把竹篾比到刻線或量繩上，長短當場看得出來 */
function measure2(k,t,cb){
  var arm=t==="fold"||t!=="mark"&&k.charAt(0)==="a",f=S.flags;if(arm&&!f.fold){f.fold=true;renderCloseupItems()}
  var x0=arm?3.6:4.2,w=STICK2[k][1],e=document.querySelector('[data-piece="'+k+'"]');if(e)e.style.visibility="hidden";
  S.busy=true;noiseBurst(.05,.15,1800);$("closeupItems").insertAdjacentHTML("beforeend",bx(stick2(k),x0+w/2,arm?58:53.4,w,4.6,"measure2"));
  setTimeout(function(){S.busy=false;if(e)e.style.visibility="";var m=$("closeupItems").querySelector(".measure2");if(m)m.remove();cb()},1150);
}
function stick2(k){return '<span class="stick2"><b>'+STICK2[k][0]+"</b></span>"}
function skeleton2(f){
  function st(p,w,on){return on?'<path d="'+p+'" stroke="#3a2812" stroke-width="'+(w+5)+'"/><path d="'+p+'" stroke="#b89a5c" stroke-width="'+w+'"/>':'<path d="'+p+'" stroke="#cbb98f" stroke-width="2.5" stroke-dasharray="6 9" opacity=".6"/>'}
  return '<svg viewBox="0 0 300 420"><g fill="none" stroke-linecap="round">'+st("M150 100V400",9,f.boneB)+st("M150 142L74 214L58 290M150 142L226 214L242 290",7,f.boneA)+'<ellipse cx="150" cy="58" rx="34" ry="42" stroke="#b89a5c" stroke-width="6"/><path d="M118 176Q150 192 182 176M112 220Q150 238 188 220M118 264Q150 280 182 264" stroke="#8f7642" stroke-width="4"/></g></svg>';
}
/* 兩隻竹骨手：它面對玩家，右手在畫面左邊。一隻手畫成一張圖，可放的位置照同一套座標換算 */
var HANDB2={w:40,cx:{R:26,L:74},top:23};
function handBox2(){var p=$("phone");return {w:HANDB2.w,h:HANDB2.w*1.3*p.clientWidth/p.clientHeight}}
function handSpot2(side,x,y){var b=handBox2();return [HANDB2.cx[side]+(side==="R"?1:-1)*(x/200-.5)*b.w,HANDB2.top+y/260*b.h]}
function handB2(side,f){
  function st(p,w){return '<path d="'+p+'" stroke="#3a2812" stroke-width="'+(w+5)+'"/><path d="'+p+'" stroke="#b89a5c" stroke-width="'+w+'"/><path d="'+p+'" stroke="#e0c98d" stroke-width="'+w*.25+'" transform="translate(-1.5 0)"/>'}
  var c=f["cuff"+side]||0,pk=side==="R"&&f.pinkyR,g="";
  g+=st("M100 34L132 92",5)+st("M100 34L112 96",5)+st("M100 34L90 96",5)+st("M100 34L70 90",5);
  g+=st("M128 74L166 116",9)+st("M132 92L146 206",9)+st("M112 96L116 228",9)+st("M90 96L84 216",9);
  g+=pk?st("M70 90L46 184",8):'<path d="M70 90L46 184" stroke="#e3d2a6" stroke-width="4" stroke-dasharray="4 10" opacity=".8"/>';
  g+=st("M64 62Q100 50 136 62L142 92Q104 112 60 92Z",7);
  var q=16*c;g+='<path d="M22 0H178L'+(166-q)+" 50Q100 "+(64-c*3)+" "+(34+q)+' 50Z" fill="#d4c6a0" stroke="#54431f" stroke-width="3"/><path d="M'+(35+q)+" 44Q100 "+(58-c*3)+" "+(165-q)+' 44" stroke="#8c1d1b" stroke-width="'+(7+c*2)+'"/><path d="M60 0L'+(70+q*.6)+" 46M140 0L"+(130-q*.6)+' 46" stroke="#9c8b62" stroke-width="2"/>';
  return '<svg viewBox="0 0 200 260"'+(side==="L"?' class="flip2"':"")+'><g fill="none" stroke-linecap="round" stroke-linejoin="round">'+g+"</g></svg>";
}
function hands2(f){
  var out="",b=handBox2();
  ["R","L"].forEach(function(side){
    var who="它的"+(side==="L"?"左":"右"),p=handSpot2(side,54,140),q=handSpot2(side,100,26);
    out+=bx(handB2(side,f),HANDB2.cx[side],HANDB2.top+b.h/2,b.w,b.h)+target("pk"+side,p[0],p[1],14,b.h*.46,who+"手小指的位置")+target("cuff"+side,q[0],q[1],b.w*.84,b.h*.25,who+"袖口");
  });
  return out;
}
function lock2(d){return '<svg viewBox="0 0 100 150"><g fill="none" stroke-linecap="round"><path d="'+d+'" stroke="#0c0807" stroke-width="30"/><path d="'+d+'" stroke="#2a1d18" stroke-width="22"/><path d="'+d+'" stroke="#4c372c" stroke-width="3" transform="translate(-5 0)"/><path d="'+d+'" stroke="#4c372c" stroke-width="2" transform="translate(5 0)"/></g><path d="M34 40Q50 50 68 38" stroke="#8c1d1b" stroke-width="9" fill="none"/></svg>'}
function benchView2(f){
  var s=f.bs||1,h="",i;
  if(s===1){
    h+=bx(skeleton2(f),50,31,56,39)+target("body",50,34,15,30,"身骨的位置")+target("arms",32,32,18,19,"手骨的位置")+target("arms",68,32,18,19,"手骨的位置")+edge2(f);
    [["b51",64.4],["b48",70.4],["b45",76.4]].forEach(function(p){if(!f.boneB)h+=piece(p[0],stick2(p[0]),4+STICK2[p[0]][1]/2,p[1],STICK2[p[0]][1],5.4,"竹篾，"+STICK2[p[0]][0])});
    [["a24",64.4],["a16",70.4],["a12",76.4]].forEach(function(p){if(!f.boneA)h+=piece(p[0],stick2(p[0]),68+STICK2[p[0]][1]/2,p[1],STICK2[p[0]][1],5.8,"竹篾，"+STICK2[p[0]][0])});
    return h;
  }
  if(s===2){
    h+=bx('<div class="dim2"></div>',50,45,120,60)+hands2(f);
    var pk='<svg viewBox="0 0 90 30"><path d="M10 15H80" stroke="#54401d" stroke-width="14" stroke-linecap="round"/><path d="M10 15H80" stroke="#b89a5c" stroke-width="9" stroke-linecap="round"/></svg>';
    if(!f.pinkyR)h+=piece("pk1",pk,37,66,20,6,"一小截竹骨");
    h+=piece("pk2",pk,f.pinkyR?50:63,66,20,6,"一小截竹骨");
    return h+benchBtn("look","看自己的手",27,78)+benchBtn("tie","綁線收尾",73,78);
  }
  if(s===3){
    var fl=f.flour||0,wa=f.water||0,n=fl+wa,r=fl?wa/fl:9,c=!n?"":!fl?"rgba(150,160,160,.35)":r<1.5?"#b3a47c":r<2.4?"#aea27f":r<2.9?"#a89e80":"rgba(150,146,130,.72)";
    if(n)h+=ci1('<div class="paste2'+(r<1.5?" lump":"")+'" style="background:radial-gradient(ellipse at 42% 36%,rgba(255,250,232,.5),transparent 60%),'+c+'"></div>',50,66.5,Math.min(56,32+n*2.5),Math.min(27,14+n*1.35));
    function tally(x,n,col){var s="";for(i=0;i<n;i++)s+='<ellipse cx="'+(16+i*22)+'" cy="16" rx="9" ry="12" fill="'+col+'" stroke="#1a0f07" stroke-width="3"/>';return n?ci1('<svg viewBox="0 0 200 32">'+s+"</svg>",x,45.6,34,3.4):""}
    h+=tally(20,fl,"#eadfc2")+tally(82,wa,"#5f7276");
    h+=ci1('<svg viewBox="0 0 120 60"><path d="M50 30L116 14" stroke="#1a0f07" stroke-width="12" stroke-linecap="round"/><path d="M50 30L116 14" stroke="#7d5a30" stroke-width="7" stroke-linecap="round"/><ellipse cx="32" cy="34" rx="29" ry="21" fill="#8a6536" stroke="#1a0f07" stroke-width="4"/><text x="32" y="40" text-anchor="middle" font-size="17" font-weight="700" fill="#f0ddb0">半碗</text></svg>',50,40,22,6.2);
    return h+tg1("flour",20,32,34,22,"粉缸")+tg1("water",81,32,34,22,"水缸")+tg1("bowl",50,67,62,32,"碗")+benchBtn("mix","攪勻",32,81)+benchBtn("dump","倒掉",70,81);
  }
  if(s===4)return h+(f.blouseOn?ci1(artImg("item_blouse"),50,71,116,50):"")+tg1("fig",50,58,70,60,"紙人的身子");
  if(s===5){
    h+=tg1("head",43,25,40,24,"紙人的頭");
    if(!f.hairCut)h+=target("hair",84,68,22,26,"我的頭髮",lock2("M60 4C40 40 66 74 46 144"));
    else h+=piece("lock",lock2("M60 30C48 56 60 80 48 112"),82,70,18,18,"一束頭髮","glow");
    return h;
  }
  if(f.faceOn&&!f.rougeOn)h+=crop2("cu_frame_dress",42.6,31,20,5,"soft2")+crop2("cu_frame_dress",43.6,36,9,5,"soft2");
  if(f.rougeOn&&!f.faceOn)h+=crop2("cu_frame_dress",35.4,34.8,9,6,"soft2")+crop2("cu_frame_dress",52,34.4,10,6.4,"soft2");
  if(f.hairOn)h+=ci1('<svg viewBox="0 0 200 200" preserveAspectRatio="none"><g fill="none" stroke-linecap="round"><path d="M36 10C16 60 22 120 12 188M164 10C184 60 176 120 190 188" stroke="#120c09" stroke-width="15"/><path d="M34 14C16 62 24 120 16 180M168 14C186 62 180 120 186 180M28 30C16 70 18 120 8 170" stroke="#3d2b21" stroke-width="2.5"/></g></svg>',43.6,30,37,27);
  return h+tg1("face",43,30,34,24,"紙人的臉")+piece("ink",'<span class="pad2"><img src="'+brushSvg("#14100e",false)+'" alt=""></span>',28,76,20,12,"墨筆")+piece("rouge",'<span class="pad2">'+artImg("item_brush_rouge")+"</span>",72,76,20,12,"胭脂筆");
}
function benchUse2(p,t){
  var f=S.flags,s=f.bs,sel=S.selected;
  if(s===1){
    if(!p){
      if(t==="mark")say(seen2x("mark"));
      if(t==="fold"&&!f.fold){f.fold=true;threadSnd();renderHotspots();say(tale2("fold"))}
      return;
    }
    var arm=t==="arms";
    if(t==="mark"||t==="fold"){measure2(p,t,function(){say(w2(p===(t==="mark"?"b48":"a16")?"剛剛好。":"對不上。"))});return}          /* [增] */
    var ok=arm?p==="a16":p==="b48";
    if(arm&&f.boneA||!arm&&f.boneB)return;
    if(!ok){measure2(p,t,function(){say(miss2("bone",w2("對不上。"),w2("我多高，桌沿刻著。那條繩摺三折，就是手骨。")))});return}
    f[arm?"boneA":"boneB"]=true;noiseBurst(.07,.2,1800);
    if(f.boneA&&f.boneB){f.bs=2;f.cuffL=f.cuffR=0;tone(560,.2,"triangle",.08);S.busy=true;renderCloseupItems();setTimeout(function(){S.busy=false;showCloseup("c2bench");renderHotspots()},700);return}
    renderHotspots();return;
  }
  if(s===2){
    if(p){
      if(t==="pkL"){say(miss2("bone",w2("多了一根。"),w2("量過我自己嗎？")));return}
      if(t==="pkR"&&!f.pinkyR){f.pinkyR=true;noiseBurst(.05,.2,2200);renderHotspots()}
      return;
    }
    if(t.indexOf("cuff")===0){f[t]=((f[t]||0)+1)%3;threadSnd();renderHotspots()}
    return;
  }
  if(s===3){
    if(t==="bowl")return;
    var k=t==="flour"?"flour":"water";if((f[k]||0)>=8)return;
    f[k]=(f[k]||0)+1;if(k==="water")dropSnd();else noiseBurst(.12,.12,2400);renderHotspots();return;
  }
  if(s===4){
    if(sel==="blouse"){
      take("blouse");f.blouseOn=true;paperSnd();renderHotspots();
      say(tale2("cloth",{"外面再糊一層白紙":paperSnd}),function(){f.bs=5;showCloseup("c2bench");renderHotspots()});return;
    }
    if(sel){dropSel1();say(miss2("cloth",w2("用不上。"),w2("要穿過的。")));return}
    say(w2("要有衣。"));return;
  }
  if(s===5){
    if(t==="hair"){
      if(sel!=="smallScissors"){dropSel1();say(w2("要有剪刀。"));return}
      dropSel1();f.hairCut=true;noiseBurst(.06,.25,3600);setTimeout(function(){noiseBurst(.05,.2,3200)},160);renderHotspots();
      say(tale2("hair"));return;
    }
    if(p==="lock"){f.hairOn=true;f.bs=6;threadSnd();showCloseup("c2bench");renderHotspots();return}
    if(sel)nope2();return;
  }
  if(!p){if(sel)nope2();return}
  if(!f.selfSeen){say(w2("我自己長什麼樣？……照一下。"));return}
  if(p==="ink"&&f.faceOn){say(w2("停。點了眼睛，它就聽得見名字了。"));return}
  if(p==="rouge"&&f.rougeOn)return;
  f[p==="ink"?"faceOn":"rougeOn"]=true;noiseBurst(.14,.06,3000);tone(560,.2,"triangle",.06);
  if(!(f.faceOn&&f.rougeOn)){renderHotspots();return}
  f.bs=7;showCloseup("c2bench");renderCloseupItems();
  say(tale2("face"),function(){
    S.busy=true;$("closeupBg").classList.add("tilt2x");creakSnd();
    setTimeout(function(){
      S.busy=false;f.benchDone=true;successSnd();renderProgress();
      say(tale2("benchDone"),function(){
        $("closeupBg").classList.remove("tilt2x");goBack();setSceneBg();setTint();renderHotspots();updateObjective();
      });
    },1700);
  });
}
/* 低頭看自己的兩隻手：左手小指根的疤、兩邊袖口的寬窄 */
function lookHands2(box){
  function sleeve(l){return l?'<svg viewBox="0 0 200 130"><path d="M58 0H138L176 130H20Z" fill="#3c4a63" stroke="#111722" stroke-width="5"/><path d="M57 6Q98 18 139 6M55 16Q98 28 142 16M53 26Q98 38 145 26" stroke="#9fb0c9" stroke-width="4" fill="none"/></svg>':'<svg viewBox="0 0 200 130"><path d="M22 0H178L190 130H10Z" fill="#3c4a63" stroke="#111722" stroke-width="5"/><path d="M22 6Q100 22 178 6" stroke="#9fb0c9" stroke-width="4" fill="none"/></svg>'}
  box.insertAdjacentHTML("beforeend",'<button class="bt lookhand2" aria-label="把手放下" style="left:50%;top:50%;width:110%;height:104%"><span class="lh2 l">'+hand2("L",true,true)+sleeve(true)+'</span><span class="lh2 r">'+hand2("R",true)+sleeve(false)+"</span></button>");
  box.querySelector(".lookhand2").addEventListener("click",function(e){e.stopPropagation();clickSnd();this.remove()});
}
/* 試糊：太稀紙條往下滑，太濃起皺 */
function pasteTry2(kind,cb){
  S.busy=true;$("closeupItems").insertAdjacentHTML("beforeend",ci1('<svg viewBox="0 0 200 120" class="strip2 '+kind+'"><path d="'+(kind==="thick"?"M10 20Q24 6 40 20T72 20T104 20T136 20T168 20T192 18L188 98Q172 112 156 98T124 98T92 98T60 98T28 98T12 100Z":"M10 14H190V104H10Z")+'" fill="#e6dcc0" stroke="#5a4a2a" stroke-width="3"/>'+(kind==="thick"?'<path d="M40 22Q30 60 44 98M76 22Q90 60 72 98M110 20Q98 58 114 98M146 22Q160 62 142 98" stroke="#8f7d54" stroke-width="5" fill="none"/>':'<path d="M30 40H170M30 70H140" stroke="#cbbd98" stroke-width="3"/>')+"</svg>",50,58,38,15));
  setTimeout(function(){S.busy=false;var e=$("closeupItems").querySelector(".strip2");if(e)e.parentNode.remove();cb()},1500);
}
function benchMount2(box,f){
  wirePieces(box,benchUse2);
  onAct(box,"look",function(){dropSel1();lookHands2(box)});
  onAct(box,"tie",function(){
    if(!f.pinkyR||(f.cuffL||0)<=(f.cuffR||0)){noiseBurst(.1,.2,1600);say(miss2("bone",w2("不像。"),w2("量過我自己嗎？")));return}
    f.bs=3;f.flour=f.water=0;threadSnd();successSnd();
    say(tale2("bone"),function(){showCloseup("c2bench");renderHotspots()});
  });
  onAct(box,"dump",function(){if(!f.flour&&!f.water)return;f.flour=f.water=0;dropSnd();renderHotspots()});
  onAct(box,"mix",function(){
    var a=f.flour||0,b=f.water||0;if(!a&&!b)return;
    noiseBurst(.5,.1,900);
    if(a*5===b*2){
      pasteTry2("ok",function(){f.bs=4;successSnd();
      say(tale2("paste"),function(){showCloseup("c2bench");renderHotspots()})});return;
    }
    pasteTry2(b*2<a*5?"thick":"thin",function(){say(miss2("paste",w2(b*2<a*5?"紙都皺了。這是餅。":"紙滑下來了。這是湯。"),w2("手記上的水，今天要少放。今天是什麼日子？")))});
  });
}

/* ================= 題 9：鏡中字與信 =================
   字要反著寫。8、9 兩塊沒有反寫；6、7 左右說反了。 */
var MIR2=["結從心起","線從手來","先鬆左","後放右","紅線引路","門自開","先鬆右","後放左","結從心起","線從手來"],MIR2_MIX=[4,8,2,7,1,5,0,6,9,3];
function mirRows2(f){return f.mirDone?[0,1,2,3,4,5]:f.mir||[]}
var HMIR2='<svg viewBox="0 0 160 90" aria-hidden="true"><path d="M100 50L152 72" stroke="#120a05" stroke-width="18" stroke-linecap="round"/><path d="M100 50L152 72" stroke="#6b4a26" stroke-width="11" stroke-linecap="round"/><ellipse cx="60" cy="42" rx="54" ry="37" fill="#6b4a26" stroke="#120a05" stroke-width="5"/><ellipse cx="60" cy="42" rx="43" ry="28" fill="#9aa39a" stroke="#2c1b0c" stroke-width="3"/><path d="M34 34Q46 20 70 20" stroke="#e8efe6" stroke-width="4" fill="none" opacity=".7"/></svg>';
function mirrorView2(f){
  var h="",rows=mirRows2(f),wipe=f.letterDone&&f.mirCheck&&!f.wipeDone;
  rows.forEach(function(w,r){
    var t=MIR2[w],flip=w<8,x0=56+(t.length-1)*5;
    t.split("").forEach(function(c,i){
      var x=flip?x0-i*10:112-x0+i*10,y=20.5+r*6.7,id=r+"-"+i,gone=(f.wipe||[]).indexOf(id)>=0;
      var inner='<b class="gch2'+(flip?" flip2":"")+(gone?" gone":"")+'">'+c+"</b>";
      h+=wipe?tg1("g"+id,x,y,10,6.6,"鏡上的「"+c+"」",inner):ci1(inner,x,y,10,6.6);
    });
  });
  if(f.letterDone&&!f.wipeDone){
    if(!f.mirCheck)h+=tg1("stand",50,64.5,34,11,"他會站的地方",'<span class="stand2"></span>')+pc1("hm",HMIR2,50,77,20,9,"手鏡","glow");
    else h+=ci1('<div class="hmir2">'+[0,1,2,3,4,5].map(function(r){return "<b>"+MIR2[r].split("").map(function(c,i){return (f.wipe||[]).indexOf(r+"-"+i)>=0?"　":c}).join("")+"</b>"}).join("")+"</div>",50,67.6,70,13.5)+((f.wipe||[]).length?benchBtn("breath","呵一口氣",50,80):"");
  }
  if(!f.mirDone){
    h+=tg1("glass",56,36,46,42,"鏡面");
    MIR2_MIX.forEach(function(w,i){
      var on=rows.indexOf(w)>=0;
      h+='<button class="bp tile-btn" data-word="'+w+'" aria-label="'+MIR2[w]+(w<8?"（反寫）":"（正寫）")+'"'+(on?" disabled":"")+' style="left:'+(i<8?14.5+(i%4)*23.7:38.2+(i-8)*23.7)+"%;top:"+(64.5+Math.floor(i/4)*7.4)+'%;width:22.6%;height:6.6%"><span class="tile paper'+(w<8?"":" real2")+'"><span>'+MIR2[w]+"</span></span></button>";
    });
  }
  return h;
}
function mirrorMount2(box,f){
  if(f.wipeDone)return;
  if(!f.mirDone){
    Array.prototype.forEach.call(box.querySelectorAll("[data-word]"),function(b){
      b.addEventListener("click",function(){
        if(S.busy)return;audio();
        f.mir=(f.mir||[]).concat(+b.getAttribute("data-word"));noiseBurst(.12,.08,2000);renderHotspots();
        if(f.mir.length<6)return;
        S.busy=true;
        if(f.mir.join("")!=="012345"){
          setTimeout(function(){$("closeupItems").classList.add("steam2")},300);
          setTimeout(function(){S.busy=false;$("closeupItems").classList.remove("steam2");f.mir=[];renderHotspots();
            say([n2("水氣漫上來，字糊掉了。")].concat(miss2("mirror",w2("不是這樣。"),w2("前兩句，娘教過我。後兩句，我的手知道。"))))},1300);
          return;
        }
        setTimeout(function(){S.busy=false;f.mirDone=true;successSnd();renderHotspots();
          say(tale2("glassDone"),writeLetter2)},700);
      });
    });
    var g=box.querySelector('[data-target="glass"]');
    g.addEventListener("click",function(){if(S.busy||!(f.mir&&f.mir.length))return;clickSnd();f.mir=f.mir.slice(0,-1);renderHotspots()});
    return;
  }
  if(!f.letterDone)return;
  if(!f.mirCheck){
    wirePieces(box,function(p,t){
      if(p!=="hm"){dropSel1();say(w2("他站在這裡，會看見什麼？拿手鏡照照看。"));return}                 /* [增] */
      f.mirCheck=true;f.wipe=[];clickSnd();renderHotspots();say(tale2("wipe2"));
    });return;
  }
  onAct(box,"breath",function(){
    S.busy=true;noiseBurst(.6,.09,700);$("closeupItems").classList.add("steam2");
    setTimeout(function(){S.busy=false;$("closeupItems").classList.remove("steam2");f.wipe=[];renderHotspots()},900);
  });
  Array.prototype.forEach.call(box.querySelectorAll("[data-target]"),function(b){
    var id=b.getAttribute("data-target").slice(1);
    function rub(){
      if(!S||S.busy)return;audio();f.wipe=f.wipe||[];
      if(f.wipe.indexOf(id)>=0)return;
      if(f.wipe.length>=2){say(w2("先呵一口氣，讓字回來。"));return}                                 /* [增] */
      f.wipe.push(id);noiseBurst(.2,.1,2000);b.firstChild.classList.add("gone");
      S.busy=true;
      if(f.wipe.length<2){setTimeout(function(){S.busy=false;renderHotspots()},350);return}
      setTimeout(function(){
        S.busy=false;
        if(f.wipe.slice().sort().join()==="2-2,3-2"){wipeSolve2();return}
        renderHotspots();say(miss2("wipe",w2("抹這個，他也猜不到。呵口氣，讓字回來。"),w2("呵口氣再來。要抹的，是信裡已經告訴他的那兩個字。")));
      },800);
    }
    b.addEventListener("pointerdown",function(e){e.preventDefault();rub()});
    b.addEventListener("click",function(e){if(e.detail===0)rub()});
  });
}
function writeLetter2(){
  say(tale2("write",{"揉成一團":paperSnd,"這一張，也撕了":crackSnd}),function(){
    openDoc("letter",function(){
      say(tale2("wrote").concat(tale2("wipe")),function(){S.flags.letterDone=true;renderHotspots()});
    });
  });
}
function wipeSolve2(){
  var f=S.flags;f.wipeDone=true;successSnd();renderProgress();renderCloseupItems();
  say(tale2("wiped"),goBack);
}
function boxLetter2(){
  var f=S.flags;dropSel1();
  if(!f.wipeDone){openDoc("letter");return}
  f.boxed=true;renderHotspots();
  say(tale2("boxed",{"喀答一聲":cupSnd},0,2),function(){
    pick2("moonBox",1,49,43,function(){renderHotspots();say(tale2("boxed",null,2),updateObjective)});
  });
}

/* ================= 題 10：佈下生路 =================
   f.put[地方]＝放在那裡的東西。放錯的拿得回來；放對了那個地方就結束，不能再放也不能再拿（Jim，2026-12-27）。 */
var ROAD2=[
  {k:"shrineKey",loc:"trap",name:"神龕鑰匙",where:"活板門"},{k:"copperKey",loc:"incense",name:"銅鑰匙",where:"香爐底座"},
  {k:"coin",loc:"child",name:"銅錢",where:"紙人小孩手裡放一枚"},{k:"coin",loc:"well",n:2,name:"銅錢",where:"井底放兩枚"},
  {k:"poleCut2",loc:"basket",name:"竹竿",where:"到工房鋸成兩截，放回竹籃"},{k:"contract",loc:"photo",name:"還命契",where:"神龕的照片後面"},
  {k:"halfKnot",loc:"knot",name:"半個同心結",where:"神龕鎖孔旁"},{k:"moonBox",loc:"bed",name:"月亮木盒",where:"內房床底"},
  {k:"newLock",loc:"door",name:"新銅鎖",where:"內房門"},{k:"copperKey",loc:"hook",name:"另一把銅鑰匙",where:"師傅的桌上"},{k:"ladderRope",loc:"clock",name:"閣樓梯",where:"繩頭在前鋪櫃檯後面，掛到古鐘的鐘錘"}
];
function roadList2(loc){return (S.flags.put||{})[loc]||[]}
/* 這個地方已經放對了。井裡可以同時有好幾樣，放錯的沒拿回來以前不算結束 */
function roadEnough2(loc){var r=ROAD2.filter(function(r){return r.loc===loc})[0];return count2(roadList2(loc),r.k)>=(r.n||1)}
function roadSet2(loc){return roadEnough2(loc)&&count2(roadList2(loc),ROAD2.filter(function(r){return r.loc===loc})[0].k)===roadList2(loc).length}
function count2(a,k){return a.filter(function(x){return x===k}).length}
function where2(k){var p=S.flags.put||{};return Object.keys(p).filter(function(l){return p[l].indexOf(k)>=0})[0]}
function roadAt2(k){return !!where2(k)}
function clockOk2(f){return f.clockH===7&&f.clockM===9}
function roadHint2(){
  if(!S)return "";
  var p=roadStop2(S.flags);   /* 只指出目前第一個走不通的地方 */
  return p?p.tip:"都通了。點神龕前的影子，讓他一路走到神龕。";
}
/* 梳妝台上留一格，先放還沒決定去處的東西 */
function temp2(){
  var f=S.flags,k=S.selected,p=f.put=f.put||{},a=p.temp=p.temp||[],old=a[0],n=a.length;
  if(!k){
    if(!n){say(w2("還沒想好放哪裡的，可以先擱在這裡。"));return}                                        /* [增] */
    if(!has(old)&&handFull2())return;
    p.temp=[];give(old,n);paperSnd();renderInv();renderHotspots();return;
  }
  if(ROAD_KEYS2.indexOf(k)<0){nope2();return}
  p.temp=[];for(var i=S.inv[k];i>0;i--)p.temp.push(k);take(k,S.inv[k]);
  if(n)give(old,n);dropSel1();paperSnd();renderInv();renderHotspots();
}
function startRoad2(f){
  if(!f.boxed||f.roadOn||S.view)return;
  f.roadOn=true;renderHotspots();
  say(tale2("road"),function(){
    function on(){f.ghostSeen=true;renderHotspots();say(tale2("ghost"),updateObjective)}
    if(has("halfKnot")||roadAt2("halfKnot")){on();return}
    pick2("halfKnot",1,50,70,function(){renderHotspots();on()});
  });
}
var PUT2_SAY={
  "shrineKey@trap":"putTrap",/* copperKey@incense 的話，等紅線壓好才說 */
  "coin@child":"putKid","coin@well":"putWell","poleCut2@basket":"putPole",
  "contract@photo":"putPact","halfKnot@knot":"putKnot","moonBox@bed":"putBox",
  "newLock@door":"putLock","copperKey@hook":"putSpare","ladderRope@clock":"putLadder"};
var ROAD_KEYS2=["shrineKey","copperKey","coin","poleCut2","pole2","contract","halfKnot","moonBox","newLock","ladderRope"];
function put2(loc){
  var f=S.flags,k=S.selected,p=f.put=f.put||{},a=p[loc]=p[loc]||[],want=ROAD2.filter(function(r){return r.loc===loc})[0].k,i;
  /* 井底要兩枚：已經有一枚，再點一次井就接著丟 */
  if(!k&&loc==="well"&&has("coin")&&a.length===1&&a[0]==="coin")k="coin";
  if(!k){
    for(i=a.length-1;i>=0&&a[i]===want;)i--;   /* 只有放錯的拿得回來 */
    if(i<0){if(loc==="photo"&&a.length)openDoc("d2contract");return}   /* 契是文件，仍可重看 */
    if(!has(a[i])&&handFull2())return;
    var back=a.splice(i,1)[0];give(back);if(loc==="well")dropSnd();else paperSnd();renderInv();renderHotspots();return;
  }
  if(roadSet2(loc)){if(loc==="photo")openDoc("d2contract");return}   /* 放對了：不取消手上的東西 */
  if(k===want&&roadEnough2(loc)){dropSel1();return}
  if(ROAD_KEYS2.indexOf(k)<0){nope2();return}
  if(loc==="child"&&k!=="coin"){dropSel1();say([[K,"不要。不要。"]]);return}                /* 沿用第一章 */
  if(loc!=="well"&&a.length&&S.inv[k]>1&&!has(a[a.length-1])&&handFull2())return;
  take(k);if(loc!=="well"&&a.length)give(a.pop());
  a.push(k);if(loc==="well"&&k==="coin"&&has(k)&&!roadEnough2(loc))S.selected=k;renderInv();   /* take() 會取消選取；井底要兩枚，手上還有就繼續拿著 */
  if(loc==="well")dropSnd();else if(loc==="door"||loc==="incense"||loc==="trap")clickSnd();else paperSnd();
  renderHotspots();
  if(loc==="well")splash2();
  if(loc==="incense"&&needThread2(f)){dropSel1();enterCloseup("c2wrist");return}
  var key=k+"@"+loc,line=PUT2_SAY[key];f.ps=f.ps||{};
  if(loc==="well"&&count2(a,"coin")<2)line=null;
  if(line&&!f.ps[key]){f.ps[key]=true;dropSel1();say(tale2(line),function(){if(!f.roadOn){updateObjective();startRoad2(f)}})}
}
/* 井水：一圈一圈往外 */
function splash2(){
  noiseBurst(.22,.16,1500);
  $("sceneItems").insertAdjacentHTML("beforeend",it2('<svg class="ripple2" viewBox="0 0 120 50"><ellipse cx="60" cy="25" rx="50" ry="18"/><ellipse cx="60" cy="25" rx="30" ry="11"/><path d="M50 20L44 4M61 18L62 0M72 20L80 5"/></svg>',27,82.6,15,4.6));
}
/* 香爐：鑰匙放好以後，從左腕剪一截紅線壓在旁邊 */
var SNIP2='<svg viewBox="0 0 90 40" style="display:block;width:100%;height:100%"><path d="M6 26C22 4 34 38 50 20S74 10 84 24" fill="none" stroke="#4b0c0b" stroke-width="10" stroke-linecap="round"/><path d="M6 26C22 4 34 38 50 20S74 10 84 24" fill="none" stroke="#c22f29" stroke-width="6" stroke-linecap="round"/></svg>';
/* ps 有記錄的是舊存檔：那時紅線已自動剪好 */
function needThread2(f){return !!f.roadOn&&!f.roadDone&&!f.redThread&&has("smallScissors")&&roadList2("incense")[0]==="copperKey"&&!(f.ps||{})["copperKey@incense"]}
function wristView2(f){
  var cut=f.threadCut;
  return ci1('<div class="dim2"></div>',50,42,130,60)+
    ci1(DARK_HOLE,41.5,69.4,27,14,"compartment-open")+ci1(SCENE_ITEM_ART.copperKey,40,69,19,13)+(f.redThread?ci1(SNIP2,46,72,11,4):"")+
    /* 閨房那隻左手轉橫，手腕接一截袖子；袖子伸到畫面外 */
    ci1('<svg viewBox="0 0 360 200"><g transform="translate(0 200) rotate(-90)">'+hand2("L",true).replace(/^<svg[^>]*>|<\/svg>$/g,"")+'</g><path d="M252 50Q262 100 250 152L360 166V36Z" fill="#6f6350" stroke="#1d150d" stroke-width="4"/><path d="M262 54Q272 100 261 150M300 52L360 60M296 146L360 140" stroke="#40382b" stroke-width="3" fill="none"/>'+(cut?"":'<path d="M241 118C226 122 236 142 222 150S220 172 206 182" stroke="#4b0c0b" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M241 118C226 122 236 142 222 150S220 172 206 182" stroke="#c22f29" stroke-width="6" fill="none" stroke-linecap="round"/>')+"</svg>",64,34,84,26.2)+
    (cut||f.redThread?"":tg1("thread",75,38,26,20,"左腕的紅線"))+
    tg1("hole",41.5,69.4,30,15,"香爐底座")+
    (cut&&!f.redThread?pc1("snip",SNIP2,66,60,19,6.5,"一小截紅線","glow"):"");
}
function wristUse2(p,t){
  var f=S.flags,k=S.selected;if(f.redThread)return;
  if(t==="thread"){
    if(k!=="smallScissors"){if(k){nope2();return}say(w2("要有剪刀。"));return}
    dropSel1();f.threadCut=true;noiseBurst(.05,.22,3600);threadSnd();renderHotspots();return;
  }
  if(p==="snip"){f.redThread=true;take("smallScissors");threadSnd();successSnd();renderHotspots();say(tale2("putThread"),goBack);return}
  if(k)nope2();
}
/* 影子試走（Jim，2026-12-30）：三段各自能試，先試哪一段都可以，只停在第一個走不通的地方。
   回傳 {at 停在哪裡, how 停下來的樣子, say 平常的一句, tip 答錯第三次和提示用的一句}；走得通回傳 null */
function roadStop2(f,seg){
  var L=function(l,k){return count2(roadList2(l),k)};
  /* 東西放錯地方，就指那一件；還沒拿到，就指它在哪裡 */
  function at(k,l,tip){
    var w=Object.keys(f.put||{}).filter(function(x){return x!==l&&x!=="temp"&&L(x,k)&&!ROAD2.some(function(r){return r.loc===x&&r.k===k})})[0];
    var r=ROAD2.filter(function(r){return r.k===k&&r.loc===l})[0];
    return w?r.name+"放錯地方了。先拿回來。":tip;
  }
  function A(){
    if(!clockOk2(f))return {at:"gate",how:"wait",id:"clock",dir:"古鐘在前鋪。去看看它指著幾點。",say:"時辰不對。契上寫得清清楚楚。",tip:"是鐘。船班牌寫過，戌時是七點。三刻開門。"};
    if(!L("clock","ladderRope"))return {at:"up",how:"gone",id:"ladder",dir:"櫃檯後面那條繩，得去看看。",say:"梯子還在。他一進門就上樓去了。",tip:at("ladderRope","clock","櫃檯後面有繩頭。解下來，掛到古鐘的鐘錘上。")};
    return null;
  }
  function B(){
    if(f.kidOpen&&!f.kidDone)return {at:"child",how:"reach",id:"kid",dir:"去把鑰匙拿過來。",say:"那孩子的手張開了。鑰匙還在它手心裡。",tip:"點那孩子手心裡的鑰匙。"};
    if(!f.kidDone)return {at:"child",how:"reach",id:"kid",dir:"得先哄那孩子，把鑰匙給我。",say:"那孩子的手還握著。它不收別的。",tip:"那孩子手裡的鑰匙，還沒拿到。"};
    if(!L("child","coin"))return {at:"child",how:"reach",id:"kidCoin",dir:"那孩子手裡，得先替他留一樣東西。",say:"他攤開手，那孩子沒有東西給他。",tip:!f.coinsTaken?"櫃檯的零錢匣裡，還有三枚舊錢。":at("coin","child","一枚銅錢，交給紙人小孩收著。")};
    if(L("basket","pole2"))return {at:"well",how:"fast",id:"pole",dir:"竹竿太長了。工房裡有鋸子。",say:"太快了。整根拿來就能撈。",tip:"竹竿先拿回來，到工房鋸成兩截。"};
    if(!L("basket","poleCut2"))return {at:"basket",how:"reach",id:"basket",dir:"竹籃和竹竿，去看看。",say:"竹籃裡沒有他要的。他撈不到井底。",tip:f.poleTaken?at("poleCut2","basket","竹竿到工房鋸成兩截，再放回竹籃。"):"竹籃裡那根長竹竿，先拿出來。"};
    if(L("well","coin")<2)return {at:"well",how:"reach",id:"well",dir:"井底的錢，得再看看。",say:"撈上來一數，不夠三文。",tip:!f.coinsTaken?"櫃檯的零錢匣裡，還有三枚舊錢。":at("coin","well","井底要兩枚。")};
    if(!L("trap","shrineKey"))return {at:"trap",how:"reach",id:"trap",dir:"天井地上那塊板子，打開看看。",say:L("trap","coin")?"錢在板子底下響。他拿不到。":"板子打開了。底下沒有鑰匙。",tip:at("shrineKey","trap","神龕鑰匙，要三文錢才買得到。哪一塊板子收錢？")};
    return null;
  }
  function C(){
    if(!f.newLockTaken)return {at:"door",how:"fast",id:"lock",dir:"得換一把他算不出來的。師傅房裡找找。",say:"日子鎖擋不住他。他一算就開了。",tip:"師傅房裡的桌上，還有一把新鎖。"};
    if(L("bed","copperKey"))return {at:"door",how:"reach",id:"bedKey",dir:"鑰匙放錯邊了。去內房床底看看。",say:"鑰匙在門裡面，他在門外面。",tip:"銅鑰匙從床底拿回來。敬過天地人，才進得了內房。"};
    if(!L("incense","copperKey"))return {at:"gate",how:"reach",id:"incense",dir:"他敬過香，手上該多一樣東西。去看看香爐。",say:"他拜完了，手上還是空的。",tip:at("copperKey","incense","一把銅鑰匙，放進香爐底座。")};
    if(needThread2(f))return {at:"gate",how:"reach",id:"thread",dir:"旁邊得留一樣他認得的東西。",say:"他看了鑰匙一眼，沒有拿。他認不出是我留的。",tip:"左腕上的紅線剪一小截，壓在香爐的鑰匙旁邊。"};
    if(!L("door","newLock"))return {at:"door",how:"fast",id:"lockOn",dir:"內房門上的鎖，得換。",say:"日子鎖擋不住他。他一算就開了。",tip:at("newLock","door","新鎖換到內房門上。")};
    if(!L("hook","copperKey"))return {at:"door",how:"wait",id:"spare",dir:"師傅房裡，再去看看。",say:"鎖有兩把鑰匙。另一把，還沒有著落。",tip:"另一把銅鑰匙，留在師傅桌上。"};
    if(!L("bed","moonBox"))return {at:"door",how:"wait",id:"box",dir:"內房床底，去看看。",say:"門開了。床底下，沒有我要留給他的東西。",tip:at("moonBox","bed","月亮木盒，推到內房床底。")};
    return null;
  }
  function D(){
    if(!L("knot","halfKnot"))return {at:"shrine",how:"reach",id:"knot",dir:"神龕的鎖旁邊，去看看。",say:"他手裡那半個結，沒有地方接。",tip:at("halfKnot","knot","我的半個結，繫在神龕的鎖旁邊。")};
    if(!L("photo","contract"))return {at:"shrine",how:"reach",id:"photo",dir:"神龕的照片後面，去看看。",say:"他翻過照片。後面什麼也沒有。",tip:at("contract","photo","還命契，藏到神龕的照片後面。")};
    return null;
  }
  return seg?{A:A,B:B,C:C,D:D}[seg]():A()||B()||C()||D();
}
var GHOST2='<svg viewBox="0 0 100 220"><path d="M50 6C66 6 72 20 70 34C68 48 60 54 50 54S32 48 30 34C28 20 34 6 50 6ZM50 56C78 58 84 78 86 112L80 150L74 148L74 214H26V148L20 150L14 112C16 78 22 58 50 56Z" fill="#cfd8dc"/></svg>';
var GHOST_ID2=[61,56,11,21];   /* 影子平常站在神龕前 */
var GHOST_AT2={gate:[12,68],up:[-14,34],child:[40,64],well:[34,72],basket:[78,66],trap:[52,75],door:[43,47],shrine:[70,54]};
var GHOST_WAY2={A:["gate","child"],B:["gate","child","basket","well","trap"],C:["gate","door"],D:["gate","child","basket","well","trap","door","shrine"]};
var GHOST_OK2={A:"門開，梯子落下來。他先往院子走。",B:"三文錢，換到一把鑰匙。",C:"他拿鑰匙開了門，停在門外。"},SEG2=[["A","進門"],["B","買神龕的鑰匙"],["C","開內房的門"]];
function walkGhost2(path,step,hold,cb){
  var box=$("useAnim");box.innerHTML='<div class="ghost2" id="ghost2">'+GHOST2+'<i class="hold2">'+(hold?itemIcon(hold):"")+"</i></div>";
  var g=$("ghost2"),i=0;
  function to(p){var a=seen2(GHOST_AT2[p][0],GHOST_AT2[p][1]);g.style.left=a.x+"%";g.style.top=a.y+"%"}
  g.style.transitionDuration=step+"ms";to(path[0]);void g.offsetWidth;g.classList.add("on");
  (function next(){if(++i>=path.length){setTimeout(cb,step);return}setTimeout(function(){to(path[i]);noiseBurst(.08,.05,500);next()},step)})();
}
function endGhost2(cb){var g=$("ghost2");if(g)g.classList.remove("on");setTimeout(function(){$("useAnim").innerHTML="";cb()},700)}
/* 點影子：平常走全程，下面另列單獨一段。走通過的段落做記號，東西又拿走就取消 */
function askGhost2(){
  dropSel1();var f=S.flags,ok=f.segOk||{},all=!roadStop2(f);
  openModal(modalHead("讓影子走一遍","閉上眼睛，想他會怎麼走。")+
    '<button class="choice-btn paper-strip full2'+(all?" ready2":"")+'" data-seg="D">試走全程<small>'+(all?"每一處都放好了。讓他走到神龕前。":"他會在第一個走不通的地方停下。離開這裡，補好再試。")+"</small></button>"+
    '<p class="segs2">只試一段</p><div class="tri">'+SEG2.map(function(x){var d=ok[x[0]]&&!roadStop2(f,x[0]);return '<button class="choice-btn paper-strip" data-seg="'+x[0]+'">'+x[1]+(d?"<small>這段已通</small>":"")+"</button>"}).join("")+"</div>"+closeBtnHtml());wireClose();
  Array.prototype.forEach.call($("modalCard").querySelectorAll("[data-seg]"),function(b){b.addEventListener("click",function(){clickSnd();closeModal();walkRoad2(b.getAttribute("data-seg"))})});
}
/* 走不通：免費說停在哪裡、往哪裡查；同一處第三次起說清楚 */
function ghostFail2(p){
  var f=S.flags,m=f.miss=f.miss||{},k="road_"+p.id,n=m[k]=(m[k]||0)+1;
  failSnd();
  openModal(modalHead("他停下來了","<p>"+p.say+"</p><p>"+(n>=3?p.tip:p.dir)+"</p>")+'<div class="tri"><button class="choice-btn paper-strip" id="ghBack">回天井</button><button class="choice-btn paper-strip" id="ghHint">看提示</button></div>');
  $("ghBack").addEventListener("click",function(){clickSnd();closeModal()});
  $("ghHint").addEventListener("click",function(){closeModal();$("hintBtn").click()});
}
function walkRoad2(seg){
  var f=S.flags,p=roadStop2(f,seg==="D"?"":seg),all=GHOST_WAY2[seg],i=p?all.indexOf(p.at):-1;
  var path=!p?all:i>0?all.slice(0,i+1):["gate",p.at],hold=null,step=p&&p.how==="fast"?380:620;
  /* 整段走時，錢那條路先走完，再回後宅門走內房那條 */
  if(seg==="D"&&p&&!roadStop2(f,"A")&&!roadStop2(f,"B")&&roadStop2(f,"C"))path=GHOST_WAY2.B.concat(p.at==="gate"?["gate"]:["gate",p.at]);
  if(!p)hold={B:"shrineKey",C:"copperKey",D:"halfKnotJ"}[seg];
  S.busy=true;$("sceneItems").classList.add("walk2");
  function end(cb){endGhost2(function(){$("sceneItems").classList.remove("walk2");S.busy=false;cb()})}
  walkGhost2(path,step,hold,function(){
    if(!p){if(seg==="D"){end(roadPass2);return}if(seg==="A")mechanismSnd();else successSnd();f.segOk=f.segOk||{};f.segOk[seg]=true;
      setTimeout(function(){end(function(){say([n2("這段已通。")].concat(w2(GHOST_OK2[seg]),roadStop2(f)?[]:w2("都放好了。讓他從頭走到神龕前。")))})},700);return}
    if(p.how==="reach"){$("ghost2").classList.add("reach2");creakSnd()}
    if(p.at==="up")stepsSnd2();
    setTimeout(function(){end(function(){ghostFail2(p)})},p.how==="fast"?500:1300);
  });
}
function roadPass2(){
  var f=S.flags;successSnd();
  say(tale2("pass",{"照片翻過來":paperSnd,"神龕的門關上了":mechanismSnd}),function(){
    f.roadDone=true;S.inv={};S.selected=null;renderInv();renderProgress();renderHotspots();updateObjective();
  });
}
function shrineView2(f){
  if(!f.roadOn||f.roadDone)return "";
  var ph=roadList2("photo"),kn=roadList2("knot");
  return (ph.length?ci1(ph[0]==="contract"?'<div class="behind2"><img src="'+B+'scene_contract.png" alt=""></div>':itemIcon(ph[0]),67,41.6,26,11):"")+(kn.length?ci1(itemIcon(kn[0]),84,33,20,11):ci1('<svg viewBox="0 0 60 80"><ellipse cx="30" cy="40" rx="24" ry="33" fill="#7c5b2d" stroke="#1b0f05" stroke-width="4"/><path d="M30 26a9 9 0 0 1 5 16l4 18H21l4-18a9 9 0 0 1 5-16Z" fill="#0a0503"/></svg>',84,33,7,5.6))+
    tg1("photo",50,56,46,34,"照片後面")+(ph.length?tg1("photo",67,41.6,26,11,"照片後面露出來的東西"):"")+(roadSet2("knot")?"":tg1("knot",84,33,24,16,"鎖孔旁"));
}
function shrineMount2(box,f){
  if(!f.roadOn||f.roadDone)return;
  wirePieces(box,function(p,t){put2(t)});
}
function clockView2(f){
  var a=roadList2("clock");
  return clockDialHtml()+tg1("bob",50.5,68,44,30,"鐘錘",a.length?'<span class="rope2">'+itemIcon(a[0])+"</span>":"");
}

/* ================= 轉折：紅線 ================= */
function threadView2(){
  return bx('<div style="width:100%;height:100%;background:radial-gradient(ellipse at 50% 40%,rgba(0,0,0,.1),rgba(0,0,0,.72))"></div>',50,50,100,100)+
    bx('<svg viewBox="0 0 220 180"><path d="M220 122C160 112 120 104 84 92C60 86 30 80 22 90S44 106 66 112C40 116 26 124 34 132S70 132 92 134C74 142 78 152 92 150C140 150 180 164 220 172Z" fill="#cda483" stroke="#4d2f1f" stroke-width="4"/><path d="M160 106Q150 138 158 162" stroke="#8f1f1c" stroke-width="8" fill="none"/><path d="M66 112l22 6" stroke="#8d5a45" stroke-width="4"/></svg>',72,66,40,22)+
    target("thread",42,54,50,20,"紅線",'<svg viewBox="0 0 200 120" preserveAspectRatio="none"><path d="M8 14C50 4 44 74 88 60S134 30 190 84" fill="none" stroke="#a3221f" stroke-width="6" stroke-linecap="round"/></svg>');
}
function threadUse2(){
  var f=S.flags;dropSel1();threadSnd();S.view=null;S.history=[];hideCloseup();
  blackSay(black2("redTie","thread",{"油燈矮了一截":{lock:700},"同時轉過頭來":{lock:900},"是我。":{lock:900},"景——":{lock:900}}).concat([["","……",null,{snd:gong,auto:3000,lock:1600}]],
    black2("june","inside2",{"前鋪的門響了":{snd:doorOpenSnd},"鑰匙插進鎖孔":{bg:"insideDoor2",snd:openSnd2},"他退了出去":{bg:"inside2",snd:lockSnd2}})),function(){
    f.inside=true;f.day=0;f.heard=false;f.moved=0;S.inv={};S.history=[];setPov("bride");goScene("inside");S.view="c2inside";showCloseup("c2inside");renderInv();renderHotspots();playDay2();
  });
}

/* 鏡裡垂在肩上的那束頭髮：剪之前到胸口，剪了只剩一截齊頭 */
function mirLock2(h,d){return '<svg viewBox="0 0 50 '+h+'" preserveAspectRatio="none" style="display:block;width:100%;height:100%" aria-hidden="true"><path d="'+d+'" fill="#0d0a0b" stroke="#2b2020" stroke-width="1.5"/></svg>'}
var LOCK_LONG2=mirLock2(190,"M14 0Q4 40 12 84Q18 130 10 184Q26 176 32 188Q42 130 36 84Q30 40 34 0Z"),LOCK_CUT2=mirLock2(90,"M14 0Q4 40 10 86L36 82Q30 40 34 0Z");

/* ================= 題 11：紙裡三個月 ================= */
function openSnd2(){tone(1240,.1,"triangle",.1);noiseBurst(.06,.3,2400);setTimeout(doorOpenSnd,260)}
function patSnd2(){[0,300,600].forEach(function(t){setTimeout(function(){noiseBurst(.1,.28,420)},t)})}
function wipeSnd2(){[0,340,680].forEach(function(t){setTimeout(function(){noiseBurst(.24,.1,2800)},t)})}
function shutSnd2(){noiseBurst(.1,.4,300);tone(90,.25,"triangle",.16,60)}
function lockSnd2(){tone(900,.08,"triangle",.12);noiseBurst(.05,.4,2600);setTimeout(function(){tone(620,.1,"triangle",.12);noiseBurst(.05,.35,2000)},220)}
function stepsSnd2(){[0,520,1080,1700].forEach(function(t,i){setTimeout(function(){noiseBurst(.09,.2-i*.04,260)},t)})}
var SO2=["開鎖聲，門外",openSnd2],SP2=["拍被子聲，很近",patSnd2],SW2=["擦拭聲，很近",wipeSnd2],SC2=["關門聲",shutSnd2],SL2=["鎖聲，門外",lockSnd2];
var DAY2=[
  {d:"六月底",s:[SO2,SP2,SW2,SC2,SL2],auto:true},
  {d:"七月",s:[[J+"（門外）","挽月？……妳不在這裡，我知道。我就是說說。"],[J+"（門外）","杯子我洗好了。茶沒泡，妳自己回來泡。"],SO2,SP2,SW2,SC2,SL2]},
  {d:"八月",s:[["雨聲",rainSnd],SO2,SP2,SW2,SC2]},
  {d:"九月初",s:[[J+"（門外）","兩個多月了。鎮上的人都說，她不會回來了。"],[J+"（門外）","……我不信。"],SO2,SP2,SW2,SC2,SL2,["咳嗽聲，很近",coughSnd]]},
  {d:"九月十五，夜裡",s:[SO2,SP2,SW2,[G+"（聲音）","景行，店可以關。人，要活。"],SC2,SL2,["腳步聲，很慢，走遠",stepsSnd2]],auto:true},
  {d:"九月十六",s:[["一整天，沒有開鎖聲",function(){}],["喪鑼聲，外面",funeralSnd],["壓著的哭聲",function(){tone(300,1.1,"sine",.05,240);setTimeout(function(){tone(280,1.2,"sine",.04,220)},900)}]]}
];
function capHtml2(s){return typeof s[1]==="function"?'<p class="snd2">〔'+s[0]+"〕</p>":"<p><b>"+s[0]+"</b>"+s[1]+"</p>"}
function insideView2(f){
  var d=DAY2[f.day||0],at=f.heard&&(f.day===2||f.day===3)?"bed":"out",mv=f.moved||0;
  var h='<div class="inw2" style="transform:scale('+(1.04+.12*mv)+')">'+ci1('<i class="gapL2" id="gapL2"><i></i></i>',64.2,53.8,27,1)+ci1('<div class="watch2 '+at+'" id="watch2">'+GHOST2+"</div>",60,58,24,46)+"</div>"+
    bx('<div class="slit2"></div>',50,50,102,102)+bx('<div class="paperhand2'+(f.day===1&&mv?" rise2":"")+'" id="paperHand2">'+hand2("R",true)+"</div>",50,(mv?86:96),18,22,"flat3");
  h+=bx('<b class="day2">'+d.d+"</b>",50,16,70,5)+bx('<div class="caps2" id="caps2">'+(f.heard?d.s.map(capHtml2).join(""):"")+"</div>",50,37.5,92,36);
  if(!f.heard)h+=benchBtn("play","聽",50,80);
  else if(!d.auto)h+=benchBtn("again","再聽一次",50,69.5)+benchBtn("move","動",28,78)+benchBtn("still","不動",72,78);
  return h;
}
function insideMount2(box,f){
  var bg=$("closeupBg");bg.style.transformOrigin="8% 26%";bg.style.transform="scale("+(1.04+.12*(f.moved||0))+")";
  onAct(box,"play",playDay2);onAct(box,"again",function(){f.heard=false;renderHotspots();playDay2()});
  onAct(box,"move",function(){answerDay2(true)});onAct(box,"still",function(){answerDay2(false)});
}
/* 門縫的光和影子跟著聲音走：開鎖進門、走到床邊、關門離開。關了門人還在的那幾天，影子留在床邊 */
function watch2(s,stay){
  var e=$("watch2"),g=$("gapL2");if(!e)return;
  function to(c){e=$("watch2");if(e)e.className="watch2 "+c}
  function lit(c){if(g){g.className="gapL2";void g.offsetWidth;g.className="gapL2 "+c}}
  if(s===SO2){lit("wide");if(S.flags.day)setTimeout(function(){to("door")},500)}
  else if(s===SP2||s===SW2)to(S.flags.day?"bed":"out");   /* 六月底那天，圖上就有他 */
  else if(s===SC2){if(stay)lit("");else{lit("wide");if(S.flags.day)to("door");setTimeout(function(){to("out");lit("away")},650)}}
  else if(s===SL2){if(!stay)lit("away")}
  else if(/腳步聲/.test(s[0]))lit("away");
  else if(/門外/.test(s[0]))lit("feet");
}
function playDay2(){
  var f=S.flags,d=DAY2[f.day||0],i=0;
  f.heard=false;renderCloseupItems();S.busy=true;var c=$("caps2"),b=$("closeupItems").querySelector('[data-act="play"]');if(b)b.remove();
  (function next(){
    if(!S||S.flags!==f)return;
    if(i>=d.s.length){S.busy=false;f.heard=true;if(d.auto)autoDay2(f);else renderHotspots();return}
    var s=d.s[i++],voice=typeof s[1]!=="function";
    if(c)c.insertAdjacentHTML("beforeend",capHtml2(s));if(!voice)s[1]();watch2(s,f.day===2||f.day===3);
    if(f.day===0&&(s===SP2||s===SC2))$("closeupBg").style.backgroundImage="url('"+art(s===SP2?"bg_inside_dust":"bg_inside_view")+"')";
    setTimeout(next,voice?2300:1350);
  })();
}
function nextDay2(f){f.day++;f.heard=false;showCloseup("c2inside");renderHotspots();autosave(true);playDay2()}   /* 播到一半關掉，也從這一天接 */
function autoDay2(f){
  if(f.day===0){
    say(tale2("day0",{"手指，輕輕動了一下":paperSnd}),function(){nextDay2(f)});return;
  }
  S.busy=true;setTimeout(function(){S.busy=false;say(tale2("day4"),function(){nextDay2(f)})},1500);
}
function insideArt2(k){$("closeupBg").style.backgroundImage="url('"+art(k)+"')"}
function answerDay2(mv,shown){
  var f=S.flags;
  if(S.busy)return;
  if(mv&&!shown&&f.day<4){                                   /* 先看得到紙手動，再出對話 */
    var ph=$("paperHand2");
    if(f.day===1){f.moved=1;paperSnd();renderHotspots()}else if(ph)ph.classList.add("stiff2");
    S.busy=true;setTimeout(function(){if(S.flags!==f)return;S.busy=false;answerDay2(true,true)},f.day===1?1300:700);return;
  }
  var stiff=mv?[n2("身子僵住了。")]:[];
  if(f.day===2||f.day===3){var iw=$("closeupItems").querySelector(".inw2");if(iw)iw.remove()}
  if(f.day===1){
    if(!mv){say([[CS,"再聽一次。"]],playDay2);return}
    say(tale2("day1"),function(){nextDay2(f)});return;
  }
  if(f.day===2){
    $("caps2").innerHTML="";insideArt2("bg_inside_door");
    say(stiff.concat(tale2("day2")),function(){
      blackSay(black2("sept1","doubleA2",{"慢慢揭了下來":{bg:"doubleB2",snd:paperSnd},"白布蓋住紙人":{bg:null,snd:function(){stepsSnd2();setTimeout(mechanismSnd,2000);setTimeout(lockSnd2,3500)}}}),function(){nextDay2(f)});
    });return;
  }
  if(f.day===3){
    $("caps2").innerHTML="";$("closeupItems").insertAdjacentHTML("afterbegin",ci1('<div class="sit2" style="background-image:url('+art("bg_workshop")+')"></div>',55,60,40,38));
    say(stiff.concat(tale2("day3")),function(){nextDay2(f)});return;
  }
  if(!mv){say([[CS,"沒有人會來了。"]],playDay2);return}
  f.moved=3;renderHotspots();S.busy=true;setTimeout(function(){S.busy=false;
    say(tale2("day5",{"破了一個小洞":crackSnd}),insideEnd2)},1200);
}
function insideEnd2(){
  $("closeupBg").style.transformOrigin="";
  blackSay([].concat(
    black2("hole","hole2",{"天井裡掛滿了白的":{lock:900}}),
    black2("seventh","shrine2",{"滲出一點紅":{snd:gong}}),
    black2("myHand","inside2"),
    black2("outHand","hand2"),[["","叩。叩。叩。","hand2",{snd:function(){knock(3)},lock:2300}]],black2("outHand2","hand2"),
    black2("card","front2",{"塞了進來":{snd:paperSnd,over:[['<div class="slip2"><img src="'+B+'item_invitation.png" alt=""></div>',54.5,58,15,9]]}}),
    black2("open","inside2",{"鎖，從外面打開了":{snd:openSnd2},"線鬆了":{bg:null},"我等了三個月":{auto:3400,lock:2600},"他也叫了我三個月":{auto:3400,lock:2600}})),startEpilogue2);
}

/* ================= 尾聲：頭七夜 ================= */
function startEpilogue2(){
  var f=S.flags;f.inside=false;f.insideDone=true;f.epi=true;
  S.inv={};S.selected=null;S.history=[];S.view=null;setPov("bride");goScene("courtyard");renderInv();renderProgress();startAmbient();
  say(tale2("epi"),startLook);
}
/* 他會來回張望：看著時她不能動。敲門框前左右轉頭，敲過以後低頭、抬頭 */
var lookTimer=null,looking=true;
function clearLook(){clearTimeout(lookTimer);lookTimer=null}
function lookOn2(){return !!(S&&S.flags.epi&&S.chapter===2&&!S.flags.nodDone)}
function startLook(){
  clearLook();if(!lookOn2())return;
  looking=!S.flags.knockDone;paintLook();lookTimer=setTimeout(flipLook,looking?2200:4200);
}
function flipLook(){
  if(!lookOn2()){clearLook();return}
  if(!S.busy&&$("dialogue").hidden){looking=!looking;paintLook()}
  lookTimer=setTimeout(flipLook,looking?2100:3600);
}
function paintLook(){var e=$("lookFigure");if(!e)return;e.classList.toggle(S.flags.knockDone?"down2":"away",!looking);if(S.flags.knockDone)e.classList.remove("away")}
function knockFrame(){
  var f=S.flags;dropSel1();
  if(looking){tone(120,.3,"sine",.06);say([[CS,"……他在看。動不了。"]]);return}
  f.knockDone=true;clearLook();softKnock();S.busy=true;
  setTimeout(function(){S.busy=false;
    say(tale2("knocked",{"看著自己空空的兩隻手":function(){looking=false;paintLook()}}),function(){renderHotspots();updateObjective();startLook()});
  },1900);
}
function nodHead2(){
  var f=S.flags;dropSel1();
  if(looking){tone(120,.3,"sine",.06);say([[CS,"……再等一下。"]]);return}
  f.nodDone=true;clearLook();paperSnd();S.busy=true;
  var fr=$("fringe2");if(fr)fr.classList.add("nod2");
  setTimeout(function(){S.busy=false;var e=$("lookFigure");if(e)e.classList.remove("down2");
    say(tale2("nod",{"很輕的一聲":paperSnd}),function(){
      setPov("jingxing");S.inv={halfKnotJ:1};go2("courtyard");renderInv();renderProgress();
      say(tale2("rules"),updateObjective);
    });
  },1500);
}
function fringeHtml2(){
  var s="",i;for(i=0;i<15;i++){var x=8+i*20,l=34+((i*37)%5)*9+Math.abs(7-i)*7;s+='<path d="M'+x+" 0V"+l+'" stroke="#5e1512" stroke-width="2.4"/>';for(var y=12;y<l;y+=11)s+='<circle cx="'+x+'" cy="'+y+'" r="3.6" fill="#8f221d"/>'}
  return '<div class="fringe2" id="fringe2"><svg viewBox="0 0 296 130" preserveAspectRatio="none">'+s+"</svg></div>";
}
function epiItems2(f){
  var h="";
  if(f.debtPaid)h+=it2('<div class="woman-figure">'+artImg("portrait_wanyue")+"</div>",60,51,42,28,"figure")+(f.knotJoined?"":it2(artImg("item_half_knot"),68.5,53,7,4.8));
  else if(f.nodDone)h+=it2(artImg("scene_bride"),60,50,21,30,"figure");
  else h+='<div class="look-figure" id="lookFigure">'+artImg("portrait_jingxing")+"</div>"+fringeHtml2();
  return h;
}
function epiHotspots2(f){
  if(S.scene==="hall"){
    hs1(90,50,"天井的門",function(){dropSel1();go2("courtyard")},17,42);
    hs1(50,45,"棺木",j2("師傅，再等我一下。"),46,20);return;                                  /* [增] */
  }
  if(S.scene==="shop"){
    hotspot(53,38,"後宅門",function(){dropSel1();go2("hall")},27,40);
    if(!f.eyesOpen)hotspot(27,76,"顏料桌",function(){
      dropSel1();
      enterCloseup("c2brush");
      if(!f.brushSeen){f.brushSeen=true;say(tale2("brush"))}
    },46,22);return;
  }
  if(!f.knockDone){hotspot(47,42,"天井門框",knockFrame,24,46);return}
  if(!f.nodDone){hotspot(50,18,"紙人的頭",nodHead2,96,20);hotspot(28,64,"陸景行",nodHead2,50,44);return}
  hs1(60,50,f.debtPaid?"蘇挽月":"紙人新娘",function(){
    if(f.debtPaid){dropSel1();say(seen2x("half"));return}
    var first=!f.brideNear;f.brideNear=true;
    enterCloseup("c2bride");if(first&&!S.selected)say(tale2("brideNear"));
  },17,34);
  hs1(80,46,"神龕",shrineEpi2,20,32);
  hs1(22,83.4,"水井",j2("井裡只剩我的臉。"),40,14);
  hs1(CHILD1.x-3,CHILD1.y,"紙人小孩",[[K,"守夜。守夜。"]],13,18);
}

/* ================= 題 12：點睛叫名 ================= */
function pack2(c,t){return '<div class="pack2">'+powderPack(c)+"<b>"+t+"</b></div>"}
function brushView2(f){
  var w=f.wet,h=bx('<div class="paper note2">紅糖別跟硃砂放一起。景行，你要是拿錯，我做鬼也要笑你。<br><span>——挽月　☾</span></div>',40,26,64,18)+
    bx(artImg("scene_water_bowl"),50,52,46,24)+(w?bx('<div class="wet2 '+(w==="sink"?"sink":"float")+'"></div>',50,50.4,31,11):"")+target("bowl",50,52,46,24,"一碗清水");
  if(!f.gotBrush)h+=target("brushes",83,42.5,25,15,"兩枝乾掉的紅筆",'<span class="two2">'+artImg("item_brush_dry")+artImg("item_brush_dry")+"</span>");
  h+=f.packs?piece("eye",pack2("#7d1712","點眼"),25,76,26,11,"紙包，寫著點眼")+piece("cheek",pack2("#a8434f","點腮"),72,76,26,11,"紙包，寫著點腮"):target("drawer",50,79,70,10,"桌子抽屜",'<span class="drawer2x"><i></i></span>');
  return h;
}
function dip2(sink,line){
  var f=S.flags;f.wet=null;renderCloseupItems();dropSnd();f.wet=sink?"sink":"float";S.busy=true;renderCloseupItems();
  setTimeout(function(){S.busy=false;if(line)say(j2(line))},1900);
}
function brushMount2(box,f){
  wirePieces(box,function(p,t){
    var k=S.selected;
    if(t==="drawer"){dropSel1();f.packs=true;drawerSnd();renderHotspots();say(tale2("packs"));return}
    if(t==="brushes"){dropSel1();f.gotBrush=true;renderHotspots();takeIntoInventory("brushL2",1,78,40,function(){takeIntoInventory("brushR2",1,86,40,function(){renderHotspots()})});return}
    if(p==="eye"){dip2(true,"沉了。");return}
    if(p==="cheek"){dip2(false,"浮著。");return}
    if(k==="brushL2"||k==="brushR2"){dropSel1();dip2(k==="brushR2");return}
    if(k)dropSel1();
  });
}
var EYE2=[[35.4,32],[46.9,29.8]];
function brideView2(f){
  var h="";
  EYE2.forEach(function(p,i){
    var on=f["eye"+i];
    h+=ci1('<div class="eye-dot'+(on?" on":"")+'" style="width:100%;height:100%"></div>',p[0],p[1],5.8,2.8)+(f.eyesOpen||on?"":tg1("eye"+i,p[0],p[1],13,9,"紙人新娘的"+(i?"左眼":"右眼")));
  });
  if(f.eyesOpen)h+=ci1('<div class="tear" style="height:100%"></div>',EYE2[0][0]+.8,EYE2[0][1]+7,1,11);
  return h+benchBtn("call","叫她的名字",50,78);
}
function brideMount2(box,f){
  wirePieces(box,function(p,t){
    var k=S.selected;
    if(f.eyesOpen||f[t])return;
    if(k==="brushL2"){
      var e=$("closeupItems").querySelectorAll(".eye-dot")[+t.slice(3)];if(e)e.classList.add("smear2");S.busy=true;   /* 紅色暈開，自己褪掉 */
      setTimeout(function(){S.busy=false;if(e)e.classList.remove("smear2");say(miss2("eyes",j2("不是這枝。"),j2("硃砂是石頭磨的。重的。")))},1200);return;
    }
    if(k!=="brushR2"){if(k){dropSel1();say(j2("用不上。"))}else say(j2("先點眼睛，才能叫她。"));return}
    if(!f.eyeSaid){f.eyeSaid=true;say(tale2("eyes",null,0,2),function(){dotEye2(t)});return}
    dotEye2(t);
  });
  function dotEye2(t){
    f[t]=true;tone(660,1.2,"sine",.08,520);
    if(!(f.eye0&&f.eye1)){renderCloseupItems();return}
    f.eyesOpen=true;["brushL2","brushR2"].forEach(function(b){if(has(b))take(b)});dropSel1();renderHotspots();S.busy=true;
    setTimeout(function(){S.busy=false;say(tale2("eyes",null,2))},1300);
  }
  onAct(box,"call",callName2);
}
function callName2(){
  var f=S.flags;dropSel1();
  if(!f.eyesOpen){
    say(tale2("called0",{"鑼聲一響":function(){gong();var p=$("phone");p.classList.remove("knock-shake");void p.offsetWidth;p.classList.add("knock-shake")}}));
    return;
  }
  say(tale2("called"),function(){
    f.called=true;renderProgress();S.view=null;S.history=[];hideCloseup();
    function bell(n){return function(){for(var i=0;i<n;i++)setTimeout(function(){tone(262,1.4,"triangle",.12,258)},i*420)}}
    blackSay([].concat(
      black2("three","court2",{"十一點三刻":{snd:bell(3),lock:900}}),
      black2("two","shrine2",{"自己浮了起來":{snd:gong},"不行。景行":{bg:"court2"},"來來回回地變":{bg:"shrine2",snd:paperSnd},"一直敲到十二下":{snd:bell(12),lock:2200},"都不動了":{lock:900}}),
      black2("stairs",null,{"店裡沒有別的人了":{snd:function(){creakSnd();stepsSnd2()},lock:1400}}),
      black2("walkin","walkin2",{"一個人走進了天井":{lock:900},"它抬起手":{bg:"face2",snd:crackSnd,lock:900}}),
      black2("gu","face2",{"那個被裁掉一半的字":{snd:gong},"我扎不出來":{lock:900}}),
      black2("bow","shrine2",{"人，要活":{lock:900}}),
      black2("ash","court2",{"一起化成了灰":{snd:gong,lock:1200},"沒有被風吹走":{lock:900}})),function(){
      f.debtPaid=true;go2("courtyard");renderInv();updateObjective();
    });
  });
}
function shrineEpi2(){
  var f=S.flags;
  if(!f.debtPaid){dropSel1();say(j2("鎖孔邊還留著一點紅。是她那半個結。"));return}
  if(!useSel("halfKnotJ")){dropSel1();say(j2("鎖孔邊還留著一點紅。是她那半個結。"));return}
  take("halfKnotJ");f.knotJoined=true;threadSnd();successSnd();renderProgress();renderHotspots();
  say(tale2("joined"),function(){
    blackSay([].concat(black2("dawn","dawn"),black2("page","dawn",{"沒有風":{snd:paperSnd}}),
      [["","叩。叩。叩。","dawn",{snd:function(){knock(3)},lock:2400}]],black2("last","dawn",{"〈還命〉完":{bg:null}})),endChapter);
  });
}

/* ================= 登記 ================= */
var detail2b=null;
CHAPTERS[2]={
  label:"第二章〈還命〉",title:"〈還命〉",endSub:"第 二 章 完",endArt:"item_full_knot",
  endText:"她等了三個月。<br>他叫了她三個月。<br>這一次，她聽見了。",
  progress:["火漆辨印","半個同心結","帳本夾層","會走的紙人","對質與入門","日子鎖","紙人小孩","扎一個自己","鏡中字與信","佈下生路","紙裡三個月","點睛叫名"].map(function(t,i){return "謎題 "+(i+1)+"・"+t}),
  done:function(f){return ["sealDone","knotDone","ledgerDone","tried","touDone","dateDone","kidDone","benchDone","wipeDone","roadDone","insideDone","called"].map(function(k){return !!f[k]&&(k!=="tried"||!!f.tied)})},
  current:current2,goal:goal2,itemHints:itemHints2,
  bg:bg2,tint:tint2,entered:entered2,rise:rise2,sceneItems:items2,hotspots:hotspots2,detail:detail2,
  resume:function(f){slim2(f);at2=S.scene;if(f.epi&&!f.nodDone)startLook();else clearLook()},
  viewAlias:function(v,f){
    if(v==="c2bench"){var s=f.bs||1;return s===1?"b1":s===2?"b2":s===3?"b3":s===4?"b4":s<7?"b5":"b7"}
    if(v==="c2double")return f.figIn?"dblA":"dblA";
    return v;
  },
  over:{c2clock:function(f){return roadSet2("clock")&&clockOk2(f)},c2ledger:function(f){return !!f.ledgerDone},c2kid:function(f){return !!f.kidDone}},
  views:{
    b1:{art:"cu_workbench"},b2:{art:"cu_frame_bare"},b3:{art:"cu_paste"},b4:{art:"cu_frame_paper"},b5:{art:"cu_frame_blank"},b7:{art:"cu_frame_dress"},dblA:{art:"cu_double_face"},
    c2seal:{art:"cu_desk",html:sealView2,mount:sealMount2},
    c2back:{art:"cu_desk",html:backView2,mount:function(b){wirePieces(b,backUse2)}},
    c2drawer:{art:"cu_drawer",html:drawerView2},
    c2knot:{art:"cu_desk",html:knotView2,mount:function(b){wirePieces(b,knotUse2)}},
    c2ledger:{art:"cu_ledger",html:ledgerView2,mount:function(b){wirePieces(b,ledgerUse2)}},
    c2coins:{art:"cu_drawer2",html:coinsView2},
    c2brazier:{art:"cu_brazier",html:brazierView2,mount:brazierMount2},
    c2double:{art:"cu_double_face",html:doubleView2,mount:doubleMount2},
    c2tea:{art:"cu_tea_table",html:teaView2,mount:teaMount2},
    c2gate:{img:B+"cu_inner_lock.webp",html:gateView2,mount:gateMount2},
    c2date:{art:"cu_date_lock",html:dateView2,mount:dateMount2},
    c2kid:{art:"cu_child",html:kidView2,mount:kidMount2},
    c2clock:{img:B+"cu_clock.webp",html:clockView2,mount:function(b){if(!clockOk2(S.flags))bindClockHands(function(){var f=S.flags;if(clockOk2(f)){f.clockDone=true;mechanismSnd();renderHotspots()}});wirePieces(b,function(){put2("clock")})}},
    c2wrist:{img:B+"cu_incense.webp",html:wristView2,mount:function(b){wirePieces(b,wristUse2)}},
    c2shrine:{img:B+"cu_shrine_open.webp",html:shrineView2,mount:shrineMount2},
    c2bench:{art:"cu_workbench",html:benchView2,mount:benchMount2},
    c2test:{art:"cu_workbench",html:testView2,mount:function(b){wirePieces(b,testUse2)}},
    c2self:{art:"cu_mirror",html:function(f){return ci1('<div class="self2'+(f.hairCut?" cut2":"")+'">'+artImg("portrait_wanyue")+"</div>",56,36.5,45,43)+(f.hairCut?ci1(LOCK_CUT2,65.6,37,5,9):ci1(LOCK_LONG2,65.6,42,5,19))}},
    c2mirror:{art:"cu_mirror",html:mirrorView2,mount:mirrorMount2},
    c2thread:{img:B+"bg_inner_room.webp",html:threadView2,mount:function(b){wirePieces(b,threadUse2)}},
    c2inside:{art:"bg_inside_view",html:insideView2,mount:insideMount2},
    c2brush:{art:"cu_desk",html:brushView2,mount:brushMount2},
    c2bride:{art:"cu_bride",html:brideView2,mount:brideMount2}
  },
  start:function(skip){
    S.pov="wanyue";S.flags.r4=S.flags.r5=S.flags.slim=true;
    if(skip){S.flags.yardIn=true;go2("yard");return}
    S.flags.yardIn=true;go2("yard");S.flags.yardIn=false;
    blackSay([].concat(black2("op1","dusk"),black2("op2",null,{"門在身後關上":{snd:doorOpenSnd}}),black2("op3","enter"),black2("op4",null)),function(){renderHotspots();entered2()});
  }
};

/* ---------------- 測試捷徑（網址加 #test） ---------------- */
function jumpCh2(n,scene,inv,extra){
  startChapter(2,true);
  var f=S.flags;
  [["sealDone","sealSeen","sheetSeen"],["knotDone","knotMap","mapSeen","drawerSeen","scissorsTaken","stitchCut","backSeen"],["ferryIn","shopWay","shopIn","shopFloor","ledgerDone","ledgerSeen","blotSeen","contractTaken","doc_d2contract"],["atticIn","figIn","ropeTaken","ropeOn","wrapL","tied","tried","figSeen","borrowed","handSeen"],
    ["badFaceTaken","brazierSeen","ashOff","brazierDone","doc_d2drafts","rosterTaken","rosterOut","yardSeen","waitSeen","nameHers","stamped","touDone"],["gateSeen","gateOpen","dateSeen","dateDone"],["sugarTaken","noteLeft","kidMeet","kidSugar","kidOpen","kidDone"],["benchSeen","stripsTaken","stripsOut","blouseTaken","hairCut","selfSeen","benchDone","brideIn"],["mirSeen","mirDone","letterDone","mirCheck","wipeDone","boxed"],["roadOn","ghostSeen","coinsTaken","newLockTaken","poleTaken","roadDone"]].slice(0,n).forEach(function(a){a.forEach(function(k){f[k]=true})});
  if(n>7)f.bs=7;
  S.inv=inv||{};if(extra)extra(f);renderInv();renderProgress();go2(scene);
}
var CH2_JUMPS=[
  ["第二章・開頭",function(){startChapter(2)}],
  ["題1 火漆辨印",function(){jumpCh2(0,"home")}],
  ["題2 半個同心結",function(){jumpCh2(1,"home")}],
  ["題3 帳本夾層",function(){jumpCh2(2,"front",{letter2:1,smallScissors:1})}],
  ["題4 會走的紙人",function(){jumpCh2(3,"attic",{letter2:1,smallScissors:1,contract:1})}],
  ["題5 對質",function(){jumpCh2(5,"workshop",{letter2:1,smallScissors:1,contract:1,badFace:1},function(f){f.rosterOut=f.rosterTaken=f.waitSeen=f.nameHers=f.stamped=f.touDone=false})}],
  ["天井的字鎖",function(){jumpCh2(5,"workshop",{smallScissors:1,contract:1})}],
  ["題6 日子鎖",function(){jumpCh2(5,"courtyard",{smallScissors:1,contract:1},function(f){f.gateSeen=f.gateOpen=true})}],
  ["題7 紙人小孩",function(){jumpCh2(6,"courtyard",{smallScissors:1,contract:1,sugarBag:1},function(f){f.sugarTaken=true})}],
  ["題8 扎一個自己",function(){jumpCh2(7,"bride",{smallScissors:1,contract:1,strips:1,blouse:1,shrineKey:1},function(f){f.brideIn=f.stripsTaken=f.blouseTaken=true})}],
  ["題9 鏡中字與信",function(){jumpCh2(8,"bride",{smallScissors:1,contract:1,shrineKey:1})}],
  ["題10 佈下生路",function(){jumpCh2(9,"courtyard",{smallScissors:1,contract:1,shrineKey:1},function(f){f.put={bed:["moonBox"]};f.ps={"moonBox@bed":true}})}],
  ["轉折 紅線",function(){jumpCh2(10,"bride")}],
  ["題11 紙裡三個月",function(){jumpCh2(10,"bride",{},function(f){f.threadSeen=true});S.view=null;S.history=[];S.flags.inside=true;S.flags.day=0;setPov("bride");goScene("inside");S.view="c2inside";showCloseup("c2inside");renderHotspots()}],
  ["尾聲 題12",function(){jumpCh2(10,"courtyard");startEpilogue2()}]
];
