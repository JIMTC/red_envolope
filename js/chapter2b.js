"use strict";
/* ================= 第二章〈還命〉後半：內房、題 8～12、結尾、登記 =================
   共用的東西在 chapter2.js。標 [增] 的句子列在 docs/劇本修正清單.md。 */

/* ================= 內房 ================= */
function brideStage2(f){var s=f.bs||0;return f.benchDone||s<2?null:s<4?"cu_frame_bare":s<5?"cu_frame_paper":s<7&&!f.faceOn?"cu_frame_blank":"cu_frame_dress"}
function brideItems2(f){
  var h="",k=brideStage2(f),bed=(f.put||{}).bed||[];
  if(k)h+=it2('<div class="fig2" style="background-image:url('+art(k)+')"></div>',21,41,30,34,"lite2");
  if(f.letterDone&&!f.boxed)h+=it2(PAPER2,59,43,9,3.2,"take");
  if(!f.boxed)h+=it2(artImg("item_moon_box"),49,43,13,6.2,f.wipeDone?"take":"");
  if(bed.length)h+=it2(itemIcon(bed[0]),62,76,15,6.6);
  return h;
}
function hsBride2(f){
  var road=f.roadOn&&!f.roadDone;
  if(f.benchDone)hs1(20,41,"紙人新娘",function(){
    dropSel1();
    if(!f.roadDone)return;   /* 題 8 解完就結束，佈完路才接轉折 */
    if(f.threadSeen){enterCloseup("c2thread");return}
    f.threadSeen=true;
    say([n2("紙人新娘站在喜床邊，蘇挽月站在它對面。兩個人一樣高，一樣歪著頭。")].concat(w2("衣有了，髮有了，臉有了。","缺的那一樣，我用紅線牽給你。")),function(){enterCloseup("c2thread")});
  },28,40);
  else hs1(20,59,"材料桌",function(){
    f.benchSeen=true;
    if(!f.bs){
      if(S.selected==="strips"||has("strips")){dropSel1();take("strips");f.stripsOut=true;f.bs=1;noiseBurst(.1,.2,1800);renderHotspots();enterCloseup("c2bench");return}
      dropSel1();say(w2("先要有骨。竹篾要乾透的，新的不行。"));return;
    }
    enterCloseup("c2bench");
  },42,18);
  /* 喜床先放，信和木盒才會在它上面 */
  function bed(){
    if(road&&(S.selected||roadList2("bed").length)){put2("bed");return}
    dropSel1();if(!f.roadDone)say(w2("紅被子，新的。摸起來像紙。"));
  }
  hs1(77,58,"喜床",bed,42,28);
  if(road)hs1(72,76.5,"床底",bed,52,10);   /* 放下去的東西畫在床腳前，要點得到 */
  hs1(61,29.5,"銅鏡",mirrorTap2,18,17);
  if(f.benchDone&&f.letterDone&&!f.boxed)hs1(60,43,"寫好的信",boxLetter2,11,7);
  if(!f.boxed)hs1(48,43,"月亮木盒",function(){
    if(f.wipeDone){boxLetter2();return}
    dropSel1();say(w2("我的木盒。放過糖，放過針線。","……他連這個都先搬進來了。"));                                   /* 第二句 [增] */
  },13,8);
}
function mirrorTap2(){
  var f=S.flags;dropSel1();
  if(!f.benchDone){
    enterCloseup("c2self");
    if((f.bs||0)>=6&&!f.selfSeen){f.selfSeen=true;say(w2("別笑。笑了就描不準。"))}
    return;
  }
  if(f.wipeDone){enterCloseup("c2mirror");return}
  enterCloseup("c2mirror");
  if(!f.mirSeen){f.mirSeen=true;say(w2("寫在鏡子上。他一定會來照。"))}
  else if(f.mirDone&&!f.letterDone)writeLetter2();
}

/* ================= 題 8：扎一個自己 =================
   bs：1 選骨長　2 手指與袖口　3 漿糊　4 穿衣　5 接髮　6 描臉點腮 */
var STICK2={b51:["五尺一",62,0],b48:["四尺八",58,0],b45:["四尺五",54,0],a24:["二尺四",29,1],a16:["一尺六",20,1],a12:["一尺二",15,1]};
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
    h+=bx(skeleton2(f),50,34,60,42)+target("body",50,37,15,32,"身骨的位置")+target("arms",31,35,18,20,"手骨的位置")+target("arms",69,35,18,20,"手骨的位置");
    [["b51",60],["b48",66.5],["b45",73]].forEach(function(p){if(!f.boneB)h+=piece(p[0],stick2(p[0]),4+STICK2[p[0]][1]/2,p[1],STICK2[p[0]][1],5.8,"竹篾，"+STICK2[p[0]][0])});
    [["a24",60],["a16",66.5],["a12",73]].forEach(function(p){if(!f.boneA)h+=piece(p[0],stick2(p[0]),68+STICK2[p[0]][1]/2,p[1],STICK2[p[0]][1],5.8,"竹篾，"+STICK2[p[0]][0])});
    return h;
  }
  if(s===2){
    h+=bx('<div class="dim2"></div>',50,45,120,60)+hands2(f);
    var pk='<svg viewBox="0 0 90 30"><path d="M10 15H80" stroke="#54401d" stroke-width="14" stroke-linecap="round"/><path d="M10 15H80" stroke="#b89a5c" stroke-width="9" stroke-linecap="round"/></svg>';
    if(!f.pinkyR)h+=piece("pk1",pk,37,66,20,6,"一小截竹骨");
    h+=piece("pk2",pk,f.pinkyR?50:63,66,20,6,"一小截竹骨");
    return h+benchBtn("tie","綁線收尾",50,78);
  }
  if(s===3){
    var fl=f.flour||0,wa=f.water||0,n=fl+wa,r=fl?wa/fl:9,c=!n?"":!fl?"rgba(150,160,160,.35)":r<1.5?"#b3a47c":r<2.4?"#aea27f":r<2.9?"#a89e80":"rgba(150,146,130,.72)";
    if(n)h+=ci1('<div class="paste2'+(r<1.5?" lump":"")+'" style="background:radial-gradient(ellipse at 42% 36%,rgba(255,250,232,.5),transparent 60%),'+c+'"></div>',50,66.5,Math.min(56,32+n*2.5),Math.min(27,14+n*1.35));
    function tally(x,n,col){var s="";for(i=0;i<n;i++)s+='<ellipse cx="'+(16+i*22)+'" cy="16" rx="9" ry="12" fill="'+col+'" stroke="#1a0f07" stroke-width="3"/>';return n?ci1('<svg viewBox="0 0 200 32">'+s+"</svg>",x,45.6,34,3.4):""}
    h+=tally(20,fl,"#eadfc2")+tally(82,wa,"#5f7276");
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
    if(!p)return;
    var arm=t==="arms",ok=arm?p==="a16":p==="b48";
    if(arm&&f.boneA||!arm&&f.boneB)return;
    if(!ok){noiseBurst(.1,.25,1600);say(miss2("bone",w2("不像。"),w2("量過我自己嗎？")));return}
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
      say(w2("穿了三年的，捨不得也得捨。",n2("她在外面再糊一層白紙嫁衣，一筆一筆描上牡丹。",paperSnd)),function(){f.bs=5;showCloseup("c2bench");renderHotspots()});return;
    }
    if(sel){dropSel1();say(miss2("cloth",w2("用不上。"),w2("要穿過的。")));return}
    say(w2("要有衣。"));return;
  }
  if(s===5){
    if(t==="hair"){
      if(sel!=="smallScissors"){dropSel1();say(w2("要有剪刀。"));return}
      dropSel1();f.hairCut=true;noiseBurst(.06,.25,3600);setTimeout(function(){noiseBurst(.05,.2,3200)},160);renderHotspots();
      say([n2("一束頭髮落進手心。")].concat(w2("剪短一點，看不出來。")));return;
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
  say(w2("一邊高，一邊低。算了，像我。"),function(){
    S.busy=true;$("closeupBg").classList.add("tilt2x");creakSnd();
    setTimeout(function(){
      S.busy=false;f.benchDone=true;successSnd();renderProgress();
      say([n2("紙人的頭，慢慢歪向她。")].concat(w2("……別學我。",[N,"她還不知道，這具紙身，是給誰住的。"],"留話給景行。只有他看得懂的那種。")),function(){
        $("closeupBg").classList.remove("tilt2x");goBack();setSceneBg();setTint();renderHotspots();updateObjective();
      });
    },1700);
  });
}
function benchMount2(box,f){
  wirePieces(box,benchUse2);
  onAct(box,"tie",function(){
    if(!f.pinkyR||(f.cuffL||0)<=(f.cuffR||0)){noiseBurst(.1,.2,1600);say(miss2("bone",w2("不像。"),w2("量過我自己嗎？")));return}
    f.bs=3;f.flour=f.water=0;threadSnd();successSnd();
    say(w2("四尺八，一尺六。","小指不接。手記上說，疤在哪一指，哪一指就空著。"),function(){showCloseup("c2bench");renderHotspots()});
  });
  onAct(box,"dump",function(){if(!f.flour&&!f.water)return;f.flour=f.water=0;dropSnd();renderHotspots()});
  onAct(box,"mix",function(){
    var a=f.flour||0,b=f.water||0;if(!a&&!b)return;
    noiseBurst(.5,.1,900);
    if(a*5===b*2){
      f.bs=4;successSnd();
      say(w2("一碗粉，兩碗半水。","景行每次都忘了夏至，難怪他的茶也像漿糊。"),function(){showCloseup("c2bench");renderHotspots()});return;
    }
    say(miss2("paste",w2(b*2<a*5?"這是餅。":"這是湯。"),w2("今天是什麼日子？")));
  });
}

/* ================= 題 9：鏡中字與信 =================
   字要反著寫。8、9 兩塊沒有反寫；6、7 左右說反了。 */
var MIR2=["結從心起","線從手來","先鬆左","後放右","紅線引路","門自開","先鬆右","後放左","結從心起","線從手來"],MIR2_MIX=[4,8,2,7,1,5,0,6,9,3];
function mirRows2(f){return f.mirDone?[0,1,2,3,4,5]:f.mir||[]}
function mirrorView2(f){
  var h="",rows=mirRows2(f),wipe=f.letterDone&&!f.wipeDone;
  rows.forEach(function(w,r){
    var t=MIR2[w],flip=w<8,x0=56+(t.length-1)*5;
    t.split("").forEach(function(c,i){
      var x=flip?x0-i*10:112-x0+i*10,y=20.5+r*6.7,id=r+"-"+i,gone=(f.wipe||[]).indexOf(id)>=0;
      var inner='<b class="gch2'+(flip?" flip2":"")+(gone?" gone":"")+'">'+c+"</b>";
      h+=wipe?tg1("g"+id,x,y,10,6.6,"鏡上的「"+c+"」",inner):ci1(inner,x,y,10,6.6);
    });
  });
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
          say([[N,"「結從心起，線從手來。先鬆左，後放右，紅線引路，門自開。」"]].concat(w2("反著寫，他才照得正。")),writeLetter2)},700);
      });
    });
    var g=box.querySelector('[data-target="glass"]');
    g.addEventListener("click",function(){if(S.busy||!(f.mir&&f.mir.length))return;clickSnd();f.mir=f.mir.slice(0,-1);renderHotspots()});
    return;
  }
  if(!f.letterDone)return;
  Array.prototype.forEach.call(box.querySelectorAll("[data-target]"),function(b){
    var id=b.getAttribute("data-target").slice(1);
    function rub(){
      if(!S||S.busy)return;audio();f.wipe=f.wipe||[];
      if(f.wipe.indexOf(id)>=0)return;
      f.wipe.push(id);noiseBurst(.2,.1,2000);b.firstChild.classList.add("gone");
      if(f.wipe.length<2)return;
      S.busy=true;
      setTimeout(function(){
        S.busy=false;
        if(f.wipe.slice().sort().join()==="2-2,3-2"){wipeSolve2();return}
        f.wipe=[];renderHotspots();
        say([n2("字又浮回來。")].concat(miss2("wipe",w2("抹這個，他也猜不到。"),w2("抹掉信裡已經告訴他的。"))));
      },800);
    }
    b.addEventListener("pointerdown",function(e){e.preventDefault();rub()});
    b.addEventListener("click",function(e){if(e.detail===0)rub()});
  });
}
function writeLetter2(){
  say([n2("她在梳妝台前坐下。寫了一張，撕掉。又寫一張，又撕掉。",function(){paperSnd();setTimeout(crackSnd,700)})].concat(w2("太像哭了。",n2("第三張寫完。",paperSnd))),function(){
    openDoc("letter",function(){
      say(w2("……就這樣吧。別的話，他會自己懂。","鏡子誰都能照。收帳的也能。","要留兩個字，只有他才補得出來。"),function(){S.flags.letterDone=true;renderHotspots()});
    });
  });
}
function wipeSolve2(){
  var f=S.flags;f.wipeDone=true;successSnd();renderProgress();renderCloseupItems();
  say(w2("八年都沒學會。","這次，你得學會。"),goBack);
}
function boxLetter2(){
  var f=S.flags;dropSel1();
  if(!f.wipeDone){openDoc("letter");return}
  f.boxed=true;cupSnd();renderHotspots();
  say([n2("信放進月亮木盒。")],function(){
    pick2("moonBox",1,49,43,function(){say(w2("把路鋪好。讓他來，但別讓他太快。"),function(){updateObjective();startRoad2(f)})});
  });
}

/* ================= 題 10：佈下生路 =================
   f.put[地方]＝放在那裡的東西。放錯的拿得回來；放對了那個地方就結束，不能再放也不能再拿（Jim，2026-12-27）。 */
var ROAD2=[
  {k:"shrineKey",loc:"trap",name:"神龕鑰匙",where:"活板門"},{k:"copperKey",loc:"incense",name:"銅鑰匙",where:"香爐底座"},
  {k:"coin",loc:"child",name:"銅錢",where:"紙人小孩手裡放一枚"},{k:"coin",loc:"well",n:2,name:"銅錢",where:"井底放兩枚"},
  {k:"poleCut2",loc:"basket",name:"竹竿",where:"到工房鋸成兩截，放回竹籃"},{k:"contract",loc:"photo",name:"還命契",where:"神龕的照片後面"},
  {k:"halfKnot",loc:"knot",name:"半個同心結",where:"神龕鎖孔旁"},{k:"moonBox",loc:"bed",name:"月亮木盒",where:"內房床底"},
  {k:"newLock",loc:"door",name:"新銅鎖",where:"內房門"},{k:"ladderRope",loc:"clock",name:"閣樓梯",where:"繩頭在前鋪櫃檯後面，掛到古鐘的鐘錘"}
];
function roadList2(loc){return (S.flags.put||{})[loc]||[]}
/* 這個地方已經放對了 */
function roadSet2(loc){var r=ROAD2.filter(function(r){return r.loc===loc})[0];return count2(roadList2(loc),r.k)>=(r.n||1)}
function count2(a,k){return a.filter(function(x){return x===k}).length}
function where2(k){var p=S.flags.put||{};return Object.keys(p).filter(function(l){return p[l].indexOf(k)>=0})[0]}
function roadAt2(k){return !!where2(k)}
function clockOk2(f){return f.clockH===7&&f.clockM===9}
function roadHint2(){
  if(!S)return "";
  var f=S.flags,a=ROAD2.filter(function(r){return count2(roadList2(r.loc),r.k)<(r.n||1)}).map(function(r){return r.name+"："+r.where});
  if(needThread2(f))a.push("紅線：點香爐，用小剪刀從左腕剪一截，壓在鑰匙旁");
  if(!clockOk2(f))a.push("古鐘：戌時三刻，七點四十五分");
  return a.length?"還沒放對的："+a.join("；")+"。":"都放對了。點神龕，把路走一遍。";
}
function startRoad2(f){
  if(!f.boxed||f.roadOn||S.view)return;
  f.roadOn=true;renderHotspots();
  say(w2("契上說，堂上要有兩個人。他不來，被救的那八個人就沒命了。","他得來。可是不能太早來。","頭七夜，子時正才收帳。在那以前，名字還換得了。","他要是早到，一定會搶著替我。","我要他走到這裡的時候，已經來不及換了。",
    n2("她看了一眼紙人新娘。"),"要是替身成了，明天我就把這些都收回來。","要是不成……他總要有路走。",
    n2("她解下腰間那半個同心結。")),function(){   /* 末句 [增] */
    if(has("halfKnot")||roadAt2("halfKnot")){updateObjective();return}
    pick2("halfKnot",1,50,70,function(){renderHotspots();updateObjective()});
  });
}
var PUT2_SAY={
  "shrineKey@trap":["三文錢，買得到。"],/* copperKey@incense 的話，等紅線壓好才說 */
  "coin@child":[[K,"一個。一個。"],"等他拿甜的來換。"],"coin@well":["他撈過比這更小的東西。我的耳環。"],"poleCut2@basket":["讓他自己接。接東西，他會。"],
  "contract@photo":["最後才看得到。"],"halfKnot@knot":["繫緊一點。……不要緊到他哭。"],"moonBox@bed":["他會掃床底。別人不會。"],
  "newLock@door":["日子鎖他算得出來。這把，他算不出來。"],"ladderRope@clock":["先看完樓下，再上去看你自己。"]};
var ROAD_KEYS2=["shrineKey","copperKey","coin","poleCut2","pole2","contract","halfKnot","moonBox","newLock","ladderRope"];
function put2(loc){
  var f=S.flags,k=S.selected,p=f.put=f.put||{},a=p[loc]=p[loc]||[],want=ROAD2.filter(function(r){return r.loc===loc})[0].k,i;
  /* 井底要兩枚：已經有一枚，再點一次井就接著丟 */
  if(!k&&loc==="well"&&has("coin")&&count2(a,"coin")===1)k="coin";
  if(!k){
    for(i=a.length-1;i>=0&&a[i]===want;)i--;   /* 只有放錯的拿得回來 */
    if(i<0){if(loc==="photo"&&a.length)openDoc("d2contract");return}   /* 契是文件，仍可重看 */
    if(!has(a[i])&&handFull2())return;
    var back=a.splice(i,1)[0];give(back);if(loc==="well")dropSnd();else paperSnd();renderInv();renderHotspots();return;
  }
  if(roadSet2(loc)){dropSel1();return}
  if(ROAD_KEYS2.indexOf(k)<0){nope2();return}
  if(loc==="child"&&k!=="coin"){dropSel1();say([[K,"不要。不要。"]]);return}                /* 沿用第一章 */
  if(loc!=="well"&&a.length&&S.inv[k]>1&&!has(a[a.length-1])&&handFull2())return;
  take(k);if(loc!=="well"&&a.length)give(a.pop());
  a.push(k);if(loc==="well"&&k==="coin"&&has(k)&&!roadSet2(loc))S.selected=k;renderInv();   /* take() 會取消選取；井底要兩枚，手上還有就繼續拿著 */
  if(loc==="well")dropSnd();else if(loc==="door"||loc==="incense"||loc==="trap")clickSnd();else paperSnd();
  renderHotspots();
  if(loc==="well")splash2();
  if(loc==="incense"&&needThread2(f)){dropSel1();enterCloseup("c2wrist");return}
  var key=k+"@"+loc,line=PUT2_SAY[key];f.ps=f.ps||{};
  if(loc==="well"&&count2(a,"coin")<2)line=null;
  if(line&&!f.ps[key]){f.ps[key]=true;dropSel1();say(w2.apply(null,line))}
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
  if(p==="snip"){f.redThread=true;take("smallScissors");threadSnd();successSnd();renderHotspots();say(w2("他認得這個。"),goBack);return}
  if(k)nope2();
}
/* 走一遍會碰到的第一個問題；都沒有就回傳 null */
function roadProblem2(f){
  var i,r,inv=S.inv;
  function at(l,k){return count2(roadList2(l),k)}
  function name(k){return k==="pole2"?"竹竿":ROAD2.filter(function(r){return r.k===k})[0].name}
  if(!f.coinsTaken)return {t:"miss",say:"櫃檯的零錢匣裡，還有三枚舊錢。"};
  if(!f.kidDone)return {t:"miss",say:"那孩子手裡的鑰匙，還沒拿到。"};
  if(!f.newLockTaken)return {t:"miss",say:"師傅桌上那把新鎖，還沒拿。"};
  for(i=0;i<ROAD_KEYS2.length;i++){r=ROAD_KEYS2[i];if((inv[r]||0)>(r==="copperKey"&&roadAt2(r)?1:0))return {t:"hand",name:name(r)}}
  if(needThread2(f))return {t:"hand",name:"小剪刀"};
  if(!clockOk2(f))return {t:"clock"};
  if(!at("clock","ladderRope"))return {t:"fast",k:"ladderRope"};
  if(roadAt2("poleCut2")?false:true)return {t:"fast",k:"pole2"};
  if(!at("basket","poleCut2"))return {t:"stuck",k:"poleCut2",name:"竹竿",at:"well"};
  /* 兩條路不分先後：打得開的地方就去拿，直到拿不到新的 */
  var got={},open={},more=true;
  function pickUp(l){if(open[l])return;open[l]=true;more=true;roadList2(l).forEach(function(k){got[k]=(got[k]||0)+1})}
  while(more){
    more=false;
    ["child","basket","well","incense","clock","door"].forEach(pickUp);
    if(got.coin>=3)pickUp("trap");
    if(got.copperKey)pickUp("bed");
    if(got.shrineKey){pickUp("photo");pickUp("knot")}
  }
  function bad(t,k,where){return {t:t,k:k,name:name(k),at:where}}
  if((got.coin||0)<3)return bad("stuck","coin","trap");
  if(!got.shrineKey)return bad("stuck","shrineKey","shrine");
  if(!got.copperKey)return bad("stuck","copperKey","door");
  if(!at("trap","shrineKey"))return bad("rule","shrineKey");
  if(!at("incense","copperKey"))return bad("rule","copperKey");
  if(at("trap","copperKey")+at("well","copperKey")+at("door","copperKey")+at("bed","copperKey")+at("photo","copperKey")+at("knot","copperKey")+at("basket","copperKey")+at("clock","copperKey"))return bad("rule","copperKey");
  if(!at("child","coin")||at("well","coin")<2)return bad("fast","coin");
  if(!at("door","newLock"))return bad("fast","newLock");
  if(!at("bed","moonBox"))return at("photo","moonBox")||at("knot","moonBox")?bad("stuck","moonBox","door"):bad("fast","moonBox");
  if(!at("photo","contract"))return bad("fast","contract");
  if(!at("knot","halfKnot"))return bad("stuck","halfKnot","shrine");
  return null;
}
var GHOST2='<svg viewBox="0 0 100 220"><path d="M50 6C66 6 72 20 70 34C68 48 60 54 50 54S32 48 30 34C28 20 34 6 50 6ZM50 56C78 58 84 78 86 112L80 150L74 148L74 214H26V148L20 150L14 112C16 78 22 58 50 56Z" fill="#cfd8dc"/></svg>';
var GHOST_AT2={gate:[12,68],child:[40,64],well:[34,72],trap:[52,75],incense:[62,62],door:[43,47],shrine:[74,54]};
function walkGhost2(path,step,cb){
  var box=$("useAnim");box.innerHTML='<div class="ghost2" id="ghost2">'+GHOST2+"</div>";
  var g=$("ghost2"),i=0;
  function to(p){var a=seen2(GHOST_AT2[p][0],GHOST_AT2[p][1]);g.style.left=a.x+"%";g.style.top=a.y+"%"}
  g.style.transitionDuration=step+"ms";to(path[0]);void g.offsetWidth;g.classList.add("on");
  (function next(){if(++i>=path.length){setTimeout(cb,step);return}setTimeout(function(){to(path[i]);noiseBurst(.08,.05,500);next()},step)})();
}
function endGhost2(cb){var g=$("ghost2");if(g)g.classList.remove("on");setTimeout(function(){$("useAnim").innerHTML="";cb()},700)}
function walkRoad2(){
  var f=S.flags,p=roadProblem2(f),third=false;dropSel1();
  if(p&&p.t==="miss"){say(w2(p.say));return}
  if(p){var m=f.miss=f.miss||{};m.road=(m.road||0)+1;third=m.road%3===0}
  if(p&&p.t==="hand"){failSnd();say(w2(third?p.name+"還在我身上。":"我手上還有東西沒放下。"));return}
  goBack();S.busy=true;
  var all=["gate","child","well","trap","incense","door","shrine"],path=all,step=620;
  if(p&&p.t==="clock")path=["gate","gate"];
  else if(p&&p.t==="fast"){path=["gate","shrine"];step=420}
  else if(p&&p.t==="stuck")path=all.slice(0,all.indexOf(p.at)+1);
  else if(p)path=["gate",p.k==="shrineKey"?"shrine":"door"];
  function go(){
    S.busy=true;
    walkGhost2(path,step,function(){
      if(!p){endGhost2(function(){S.busy=false;roadPass2()});return}
      if(p.t==="stuck"){$("ghost2").classList.add("reach2");creakSnd()}
      if(p.t==="rule"){$("useAnim").insertAdjacentHTML("beforeend",'<div class="redpact2"><img src="'+B+'scene_contract.png" alt=""></div>');gong()}
      setTimeout(function(){endGhost2(function(){
        S.busy=false;failSnd();
        var tip=p.t==="clock"?"是鐘。船班牌寫過，戌時是七點。":p.k==="pole2"?"是竹竿。整根拿來就能撈，太快了。":p.k==="ladderRope"?"是梯子。他一進門就會先上閣樓。":"是"+p.name+"。放在那裡不對。";
        say(w2(third?tip:p.t==="clock"?"時辰不對。契上寫得清清楚楚。":p.t==="stuck"?"他走到這裡，就過不去了。":p.t==="rule"?"不合規矩。這樣拜不成。":"太快了。他會趕上我。"));
      })},p.t==="fast"?500:1300);
    });
  }
  S.busy=false;
  if(f.ghostSeen)go();else{f.ghostSeen=true;say([n2("一個淡淡的影子從店門走進來。")].concat(w2("我是陸景行。我捲了袖子，走進來了。")),go)}
}
function roadPass2(){
  var f=S.flags;successSnd();
  say([n2("影子走到神龕前，抬起頭，慢慢散掉。")].concat(w2("……走通了。",n2("她把照片翻過來，在師傅的字底下寫字。",paperSnd),[N,"「它騙不過，我試過了。所以換我。」"],[N,"「別找我。先活下去。　☾」"],n2("神龕關上。暗格一個一個合起來。",mechanismSnd),"景行，走慢一點。",
    n2("她把另一把銅鑰匙放回師傅桌上。",cupSnd),"他要是還肯進來，就用這把。")),function(){
    f.roadDone=true;S.inv={};S.selected=null;renderInv();renderProgress();renderHotspots();updateObjective();
  });
}
function shrineView2(f){
  if(!f.roadOn||f.roadDone)return "";
  var ph=roadList2("photo"),kn=roadList2("knot");
  return (ph.length?ci1(ph[0]==="contract"?'<div class="behind2"><img src="'+B+'scene_contract.png" alt=""></div>':itemIcon(ph[0]),67,41.6,26,11):"")+(kn.length?ci1(itemIcon(kn[0]),84,33,20,11):ci1('<svg viewBox="0 0 60 80"><ellipse cx="30" cy="40" rx="24" ry="33" fill="#7c5b2d" stroke="#1b0f05" stroke-width="4"/><path d="M30 26a9 9 0 0 1 5 16l4 18H21l4-18a9 9 0 0 1 5-16Z" fill="#0a0503"/></svg>',84,33,7,5.6))+
    tg1("photo",50,56,46,34,"照片後面")+(ph.length?tg1("photo",67,41.6,26,11,"照片後面露出來的東西"):"")+tg1("knot",84,33,24,16,"鎖孔旁")+benchBtn("walk","把路走一遍",50,82);
}
function shrineMount2(box,f){
  if(!f.roadOn||f.roadDone)return;
  wirePieces(box,function(p,t){put2(t)});
  onAct(box,"walk",walkRoad2);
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
  blackSay([["","一頭繫上紙人的左手，一頭繫上她的左腕。油燈矮了一截。所有紙人的影子，同時轉向她。","thread",{lock:900}],
    [W,"……好冷。","thread"],[W,"手好輕。輕得像紙。","thread"],[N,"她低頭。左手小指的皮膚變成紙的白，邊緣起了一點毛邊。","thread"],
    [W,"原來替身認的不是它。","thread"],[W,"是我。","thread",{lock:900}],[N,"她以為她在扎替身。","thread"],[N,"契以為，她在報名。","thread"],
    ["","……",null,{snd:gong,auto:3000,lock:1600}],
    [N,"六月廿三。天亮。","inside2"],[J+"（門外）","師傅，桂花糕我買了兩塊。我先給挽月送去。","inside2"],[G+"（門外）","……先放著吧。","inside2"],["","她張口，沒有聲音。","inside2"],
    ["","內房門開了一條縫。顧長生看見喜床邊的紙人。左手少一根小指，頭歪著。他站了很久。","insideDoor2",{snd:doorOpenSnd}],[G,"……","insideDoor2"],
    ["","他退出去，把銅鎖扣上。","inside2",{snd:lockSnd2}],[J+"（門外）","內房怎麼鎖了？","inside2"],[G+"（門外）","……鑰匙丟了。","inside2"]],function(){
    f.inside=true;f.day=0;f.heard=false;f.moved=0;S.inv={};S.history=[];setPov("bride");goScene("inside");S.view="c2inside";showCloseup("c2inside");renderInv();renderHotspots();playDay2();
  });
}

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
  {d:"七月",s:[[J+"（門外）","挽月？……杯子我洗好了。茶沒泡，妳自己回來泡。"],SO2,SP2,SW2,SC2,SL2]},
  {d:"八月",s:[["雨聲",rainSnd],SO2,SP2,SW2,SC2]},
  {d:"九月初",s:[[J+"（門外）","兩個多月了。鎮上的人都說她不會回來了。我不信。"],SO2,SP2,SW2,SC2,SL2,["咳嗽聲，很近",coughSnd]]},
  {d:"九月十五，夜裡",s:[SO2,SP2,SW2,[G+"（聲音）","景行，店可以關。人，要活。"],SC2,SL2,["腳步聲，很慢，走遠",stepsSnd2]],auto:true},
  {d:"九月十六",s:[["一整天，沒有開鎖聲",function(){}],["喪鑼聲，外面",funeralSnd],["壓著的哭聲",function(){tone(300,1.1,"sine",.05,240);setTimeout(function(){tone(280,1.2,"sine",.04,220)},900)}]]}
];
function capHtml2(s){return typeof s[1]==="function"?"<p>〔"+s[0]+"〕</p>":"<p><b>"+s[0]+"</b>"+s[1]+"</p>"}
function insideView2(f){
  var d=DAY2[f.day||0],h=bx('<div class="slit2"></div>',50,50,102,102);
  if(f.day>=3)h+="";
  h+=bx('<b class="day2">'+d.d+"</b>",50,16,70,5)+bx('<div class="caps2" id="caps2">'+(f.heard?d.s.map(capHtml2).join(""):"")+"</div>",50,40,82,36);
  if(!f.heard)h+=benchBtn("play","聽",50,80);
  else if(!d.auto)h+=benchBtn("again","再聽一次",50,68)+benchBtn("move","動",28,78)+benchBtn("still","不動",72,78);
  return h;
}
function insideMount2(box,f){
  var bg=$("closeupBg");bg.style.transformOrigin="8% 26%";bg.style.transform="scale("+(1.04+.2*(f.moved||0))+")";
  onAct(box,"play",playDay2);onAct(box,"again",function(){f.heard=false;renderHotspots();playDay2()});
  onAct(box,"move",function(){answerDay2(true)});onAct(box,"still",function(){answerDay2(false)});
}
function playDay2(){
  var f=S.flags,d=DAY2[f.day||0],i=0;
  f.heard=false;renderCloseupItems();S.busy=true;var c=$("caps2"),b=$("closeupItems").querySelector('[data-act="play"]');if(b)b.remove();
  (function next(){
    if(!S||S.flags!==f)return;
    if(i>=d.s.length){S.busy=false;f.heard=true;if(d.auto)autoDay2(f);else renderHotspots();return}
    var s=d.s[i++],voice=typeof s[1]!=="function";
    if(c)c.insertAdjacentHTML("beforeend",capHtml2(s));if(!voice)s[1]();
    if(f.day===0&&(s===SP2||s===SC2))$("closeupBg").style.backgroundImage="url('"+art(s===SP2?"bg_inside_dust":"bg_inside_view")+"')";
    setTimeout(next,voice?2300:1350);
  })();
}
function nextDay2(f){f.day++;f.heard=false;showCloseup("c2inside");renderHotspots();playDay2()}
function autoDay2(f){
  if(f.day===0){
    say([[CS,"他在的時候，我一根手指都動不了。"],n2("鎖聲之後，她的手指動了一下。",paperSnd),[CS,"……走了，就能動。"]],function(){nextDay2(f)});return;
  }
  S.busy=true;setTimeout(function(){S.busy=false;nextDay2(f)},1500);
}
function insideArt2(k){$("closeupBg").style.backgroundImage="url('"+art(k)+"')"}
function answerDay2(mv){
  var f=S.flags,stiff=mv?[n2("她僵住。")]:[];
  if(f.day===1){
    if(!mv){say([[CS,"再聽一次。"]],playDay2);return}
    f.moved=1;paperSnd();renderHotspots();say([n2("她的右手慢慢抬起來。"),[CS,"一寸。再一寸。"]],function(){nextDay2(f)});return;
  }
  if(f.day===2){
    $("caps2").innerHTML="";insideArt2("bg_inside_door");
    say(stiff.concat([n2("門邊的陰影裡，站著一個人。"),[G,"妳要罵，就罵吧。"]]),function(){
      blackSay([[N,"九月一日，閣樓。","doubleA2"],["","只有閣樓的燭光。顧長生站在紙人前面。麻繩還綁著。","doubleA2"],[G,"……像。","doubleA2"],["","他伸出手，慢慢揭下紙人的臉。","doubleB2",{snd:paperSnd}],[G,"像也沒用。","doubleB2"],
        ["","他用白布蓋住紙人。下樓的腳步聲。",null,{snd:stepsSnd2}],["","包布，開櫃，轉輪轉了三次，上鎖。",null,{snd:function(){mechanismSnd();setTimeout(lockSnd2,1500)}}]],function(){nextDay2(f)});
    });return;
  }
  if(f.day===3){
    $("caps2").innerHTML="";$("closeupItems").insertAdjacentHTML("afterbegin",ci1('<div class="sit2" style="background-image:url('+art("bg_workshop")+')"></div>',55,60,40,38));
    say(stiff.concat([n2("他坐在床沿，背對著她。"),[G,"我以為妳會怕。"],[G,"……妳怎麼就不怕。"]]),function(){nextDay2(f)});return;
  }
  if(!mv){say([[CS,"沒有人會來了。"]],playDay2);return}
  f.moved=3;renderHotspots();S.busy=true;setTimeout(function(){S.busy=false;crackSnd();
    say([n2("她走到窗邊，用指尖戳破窗紙。")],insideEnd2)},1200);
}
function insideEnd2(){
  $("closeupBg").style.transformOrigin="";
  blackSay([["","窗洞看出去，天井搭起白幡。景行一個人跪著。","hole2",{lock:900}],[CS,"師傅。","hole2"],[J+"（聲音）","師傅，店我守著。帳也對完了。","hole2"],[J+"（聲音）","挽月那杯……我還是擺著。","hole2"],
    ["","頭七夜。契從神龕的縫裡滲出一張紅喜帖。","shrine2",{snd:gong}],[N,"新娘，蘇挽月。新郎，還是陸景行。","shrine2"],
    ["","內房。門還鎖著。她的左手自己抬起來，伸進床邊的暗處。手腕以下，不見了。","inside2"],[CS,"我的手……在哪裡？","inside2"],
    ["","店門外。濃霧裡伸出一隻紙手，沒有小指，指節碰上門板。","hand2"],["","叩。叩。叩。","hand2",{snd:function(){knock(3)},lock:2300}],[CS,"不是我要敲的。","hand2"],["","門板上留下三個濕印。","hand2"],
    ["","前鋪。火苗倒向門口。一封濕透的紅喜帖，從門縫慢慢塞進來。","front2",{snd:paperSnd}],[J,"不許應。我沒應。","front2"],
    ["","內房。她的手回來了，垂在袖子裡，指尖是濕的。","inside2"],[CS,"……聽話。別應。","inside2"],["","過了很久。鎖從外面打開。燭光照進來，又走遠。","inside2",{snd:openSnd2}],
    [N,"線鬆了。這一夜，她能走。只有在沒人看著的時候。",null],[N,"她等了三個月。",null,{auto:3400,lock:2600}],[N,"他叫了她三個月。",null,{auto:3400,lock:2600}],[N,"頭七夜，到了。",null,{auto:3400,lock:2600}]],startEpilogue2);
}

/* ================= 尾聲：頭七夜 ================= */
function startEpilogue2(){
  var f=S.flags;f.inside=false;f.insideDone=true;f.epi=true;
  S.inv={};S.selected=null;S.history=[];S.view=null;setPov("bride");goScene("courtyard");renderInv();renderProgress();startAmbient();
  say([[J,"她替我擋了。"],[J,"三個月。我貼了三個月的尋人啟事，貼在她出事的門口。"],[J,"那她現在在哪裡——"],[CS,"我在這裡。"],[CS,"他看著，我就不能動。"],[CS,"門框就在手邊。敲三下，他會記得。"]],startLook);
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
    say([[J,"……誰？"],[J,"敲三下。不許應。師傅說的。"],[N,"他盯著紙人新娘。她一動不動。他慢慢放下照片，走近一步。"],[J,"左邊袖口收得比右邊緊。左手少一根小指，位置和她的疤一模一樣。"],[J,"挽月的手法。我認得。"],[J,"……是妳嗎？"],
      n2("紙人沒有動。他等了很久。"),[J,"……我又在跟紙人說話了。"],n2("他低下頭，看自己空著的手。",function(){looking=false;paintLook()})],function(){renderHotspots();updateObjective();startLook()});
  },1900);
}
function nodHead2(){
  var f=S.flags;dropSel1();
  if(looking){tone(120,.3,"sine",.06);say([[CS,"……再等一下。"]]);return}
  f.nodDone=true;clearLook();paperSnd();S.busy=true;
  var fr=$("fringe2");if(fr)fr.classList.add("nod2");
  setTimeout(function(){S.busy=false;var e=$("lookFigure");if(e)e.classList.remove("down2");
    say([n2("他抬起頭。紙人的頭，已經低下去了。"),[J,"……"],[J,"是妳。"]],function(){
      setPov("jingxing");S.inv={halfKnotJ:1};go2("courtyard");renderInv();renderProgress();
      say(j2("先點眼睛，才能叫她。"),updateObjective);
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
    hotspot(27,76,"顏料桌",function(){
      dropSel1();if(f.eyesOpen)return;
      enterCloseup("c2brush");
      if(!f.brushSeen){f.brushSeen=true;say(j2("兩枝紅筆，都乾了。看不出哪枝是哪枝。","字條還在。……她說我拿錯，做鬼也要笑我。","她不會笑的。她等我這麼久。"))}
    },46,22);return;
  }
  if(!f.knockDone){hotspot(47,42,"天井門框",knockFrame,24,46);return}
  if(!f.nodDone){hotspot(50,18,"紙人的頭",nodHead2,96,20);hotspot(28,64,"陸景行",nodHead2,50,44);return}
  hs1(60,50,f.debtPaid?"蘇挽月":"紙人新娘",function(){
    if(f.debtPaid){dropSel1();say([[W,"看什麼。你那半個結呢？"]]);return}
    var first=!f.brideNear;f.brideNear=true;
    enterCloseup("c2bride");if(first&&!S.selected)say(j2("她站在這裡，等了一整夜。……不只一夜。"));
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
    if(t==="drawer"){dropSel1();f.packs=true;drawerSnd();renderHotspots();say([n2("兩包紅粉，紙包上是師傅的字：「點眼」「點腮」。")].concat(j2("師傅自己分裝的。他也怕拿錯。")));return}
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
    h+=ci1('<div class="eye-dot'+(on?" on":"")+'" style="width:100%;height:100%"></div>',p[0],p[1],5.8,2.8)+(f.eyesOpen?"":tg1("eye"+i,p[0],p[1],13,9,"紙人新娘的"+(i?"左眼":"右眼")));
  });
  if(f.eyesOpen)h+=ci1('<div class="tear" style="height:100%"></div>',EYE2[0][0]+.8,EYE2[0][1]+7,1,11);
  return h+benchBtn("call","叫她的名字",50,78);
}
function brideMount2(box,f){
  wirePieces(box,function(p,t){
    var k=S.selected;
    if(f.eyesOpen)return;
    if(k==="brushL2"){say([n2("紅色在紙上暈開，自己褪掉。")].concat(miss2("eyes",j2("不是這枝。"),j2("硃砂是石頭磨的。重的。"))));return}
    if(k!=="brushR2"){if(k){dropSel1();say(j2("用不上。"))}else say(j2("先點眼睛，才能叫她。"));return}
    if(f[t])return;
    f[t]=true;tone(660,1.2,"sine",.08,520);
    if(!(f.eye0&&f.eye1)){renderCloseupItems();return}
    f.eyesOpen=true;["brushL2","brushR2"].forEach(function(b){if(has(b))take(b)});dropSel1();renderHotspots();S.busy=true;
    setTimeout(function(){S.busy=false;say([[N,"筆尖落下，兩個黑點變成眼睛。紙人新娘的眼珠，慢慢轉向他。"],[N,"紙的臉上，滲出一點水痕。"]])},1300);
  });
  onAct(box,"call",callName2);
}
function callName2(){
  var f=S.flags;dropSel1();
  if(!f.eyesOpen){
    say([[J,"挽——"],n2("鑼聲一響。三炷香同時矮了一截。",function(){gong();var p=$("phone");p.classList.remove("knock-shake");void p.offsetWidth;p.classList.add("knock-shake")}),[N,"紙人沒點眼睛，不許叫名字。"],[J,"……我記著。師傅，我記著。"]]);
    return;
  }
  say([[J,"蘇挽月。"],[N,"紙人新娘張口。聲音像紙被風吹動，慢慢變成她的聲音。"],[W,"……景行。"],[W,"你叫得太慢了。我等了三個月。"],[J,"對不起。"],[J,"這次換我叫妳。妳聽見了，就回來。"]],function(){
    f.called=true;renderProgress();S.view=null;S.history=[];hideCloseup();
    function bell(n){return function(){for(var i=0;i<n;i++)setTimeout(function(){tone(262,1.4,"triangle",.12,258)},i*420)}}
    blackSay([["","遠處，街口的鐘響了。十一點三刻。","court2",{snd:bell(3),lock:900}],[W,"……三刻？還沒到子時正？","court2"],["","她看著他。","court2"],[W,"我把路鋪得那麼長。","court2"],[W,"你怎麼還是趕上了。","court2"],[J,"妳的字，妳的結。","court2"],[J,"我哪一樣認不出來。","court2"],
      ["","還命契自己浮起來。「蘇挽月」慢慢變淡，「陸景行」浮出來。","shrine2",{snd:gong}],[N,"契認的是自願拜堂的人。","shrine2"],[N,"現在，有兩個。","shrine2"],
      [W,"景行，退後。路是我鋪的，局是我進的。","court2"],[J,"不退。命是我欠師傅的。","court2"],[W,"你聽話一次行不行？先活下去——","court2"],[J,"妳先活下去。這句話，我還給妳。","court2"],
      ["","契上的兩個名字來回變，越變越快。","shrine2",{snd:paperSnd}],["","街口的鐘敲響十二下。","shrine2",{snd:bell(12),lock:2200}],[N,"子時正。","shrine2"],[N,"兩個人同時跪向神龕，誰也不肯先起身。","shrine2"],[N,"契上的兩個名字，忽然都不動了。","shrine2",{lock:900}],
      ["","樓梯響了一聲。一步，再一步。很慢，像紙踩在木頭上。",null,{snd:function(){creakSnd();stepsSnd2()},lock:1400}],[J,"……閣樓。",null],[J,"繩子是我解開的。",null],
      ["","閣樓的紙人走進天井。長衫是景行的，臉也是景行的。它從兩個人中間走過去，站到神龕前。","walkin2",{lock:900}],[W,"它不會說願意。我試過。","walkin2"],
      ["","紙人抬起手，從下巴開始，把景行的臉慢慢撕下來。底下是另一張臉。左手拇指上，戴著銅扳指。","face2",{snd:crackSnd,lock:900}],[J,"師傅。","face2"],[G,"都起來。","face2"],[G,"借的是我。我來還。","face2"],
      ["","契角被裁掉一半的字，慢慢補全：借者親還，須有身。","face2",{snd:gong}],[W,"師傅……","face2"],[G,"挽月。那杯茶，不算。","face2"],[W,"算的。","face2"],["","他看了她很久，沒有再說。","face2"],
      [J,"師傅，臉為什麼要做三十幾張？","face2"],[G,"……都不像。","face2"],[G,"你小時候愛笑。我扎不出來。","face2",{lock:900}],["","他轉向還命契，慢慢拜下去。","shrine2"],
      [G,"借壽二十年，救人無數。","shrine2"],[G,"今日還命，一拜了清。","shrine2"],[G,"店可以關。人，要活。","shrine2",{lock:900}],
      ["","鑼聲最後一響。契和喜帖一起化成紙灰，往上飄。衣服空了，慢慢塌下去。地上只剩一件長衫和一張撕下來的臉。","court2",{snd:gong,lock:1200}],
      [N,"蘇挽月身上的紙一點一點褪去。","court2"],[N,"左手小指停在紙的白，沒有再變回來。","court2"],["","陸景行撿起長衫，照師傅的樣子摺好。","court2"],[J,"師傅。這件，沒有被風吹走。","court2",{lock:900}]],function(){
      f.debtPaid=true;go2("courtyard");renderInv();updateObjective();
    });
  });
}
function shrineEpi2(){
  var f=S.flags;
  if(!f.debtPaid){dropSel1();say(j2("鎖孔邊還留著一點紅。是她那半個結。"));return}
  if(!useSel("halfKnotJ")){dropSel1();say(j2("鎖孔邊還留著一點紅。是她那半個結。"));return}
  take("halfKnotJ");f.knotJoined=true;threadSnd();successSnd();renderProgress();renderHotspots();
  say([n2("兩個半結接在一起。"),[J,"拜堂那天再繫。今天，就是那天。"],[N,"兩個人面對面，拜了一拜。拜的不是神龕，是彼此。"],[W,"我回來了。左手小指是紙的，沾水會軟，近火會捲。"],[W,"你要是嫌棄，現在說還來得及。"],[J,"不嫌棄。杯子我還擺著，茶妳自己泡。"],[W,"笨蛋。泡茶像熬漿糊的人，還敢提茶。"]],function(){
    blackSay([[N,"頭七夜過了。生記紙舖，還開著。","dawn"],[N,"顧長生的魂散在店裡，守著紙人，入不了輪迴。","dawn"],[N,"蘇挽月回來了。代價留在她左手上。","dawn"],[J,"桂花糕早就壞了。我明天再去買。","dawn"],[W,"兩塊。","dawn"],
      ["","帳本自己翻到最後一頁。","dawn",{snd:paperSnd}],[N,"陸景行的名字後面，慢慢浮出新名字的第一筆。","dawn"],["","叩。叩。叩。","dawn",{snd:function(){knock(3)},lock:2400}],
      [W,"景行。先問是誰。","dawn"],[J,"誰？","dawn"],[N,"門外無人應答。","dawn"],[N,"兩個人對看一眼，同時笑了，又同時收住笑。","dawn"],[N,"〈還命〉完。",null],[N,"下一封喜帖，寫的是誰的名字？",null]],endChapter);
  });
}

/* ================= 登記 ================= */
var detail2b=null;
CHAPTERS[2]={
  label:"第二章〈還命〉",title:"〈還命〉",endSub:"第 二 章 完",endArt:"item_full_knot",
  endText:"她等了三個月。<br>他叫了她三個月。<br>這一次，她聽見了。",
  progress:["火漆辨印","半個同心結","帳本夾層","會走的紙人","對質與入門","日子鎖","紙人小孩","扎一個自己","鏡中字與信","佈下生路","紙裡三個月","點睛叫名"].map(function(t,i){return "謎題 "+(i+1)+"・"+t}),
  done:function(f){return ["sealDone","knotDone","ledgerDone","tried","touDone","dateDone","kidDone","benchDone","wipeDone","roadDone","insideDone","called"].map(function(k){return !!f[k]})},
  current:current2,goal:goal2,itemHints:itemHints2,
  bg:bg2,tint:tint2,entered:entered2,rise:rise2,sceneItems:items2,hotspots:hotspots2,detail:detail2,
  resume:function(f){slim2(f);if(f.epi&&!f.nodDone)startLook();else clearLook()},
  viewAlias:function(v,f){
    if(v==="c2bench"){var s=f.bs||1;return s===1?"b1":s===2?"b2":s===3?"b3":s===4?"b4":s<7?"b5":"b7"}
    if(v==="c2double")return f.figIn?"dblA":"dblA";
    return v;
  },
  views:{
    b1:{art:"cu_workbench"},b2:{art:"cu_frame_bare"},b3:{art:"cu_paste"},b4:{art:"cu_frame_paper"},b5:{art:"cu_frame_blank"},b7:{art:"cu_frame_dress"},dblA:{art:"cu_double_face"},
    c2seal:{art:"cu_desk",html:sealView2,mount:sealMount2},
    c2drawer:{art:"cu_drawer",html:drawerView2},
    c2knot:{art:"cu_desk",html:knotView2,mount:function(b){wirePieces(b,knotUse2)}},
    c2ledger:{art:"cu_ledger",html:ledgerView2,mount:function(b){wirePieces(b,ledgerUse2)}},
    c2coins:{art:"cu_drawer2",html:coinsView2},
    c2brazier:{art:"cu_brazier",html:brazierView2,mount:brazierMount2},
    c2double:{art:"cu_double_face",html:doubleView2,mount:doubleMount2},
    c2tea:{art:"cu_tea_table",html:teaView2,mount:teaMount2},
    c2date:{art:"cu_date_lock",html:dateView2,mount:dateMount2},
    c2kid:{art:"cu_child",html:kidView2,mount:kidMount2},
    c2clock:{img:B+"cu_clock.webp",html:clockView2,mount:function(b){bindClockHands(function(){var f=S.flags;if(clockOk2(f)){f.clockDone=true;mechanismSnd()}});wirePieces(b,function(){put2("clock")})}},
    c2wrist:{img:B+"cu_incense.webp",html:wristView2,mount:function(b){wirePieces(b,wristUse2)}},
    c2shrine:{img:B+"cu_shrine_open.webp",html:shrineView2,mount:shrineMount2},
    c2bench:{art:"cu_workbench",html:benchView2,mount:benchMount2},
    c2self:{art:"cu_mirror",html:function(){return ci1('<div class="self2">'+artImg("portrait_wanyue")+"</div>",56,36.5,45,43)}},
    c2mirror:{art:"cu_mirror",html:mirrorView2,mount:mirrorMount2},
    c2thread:{img:B+"bg_inner_room.webp",html:threadView2,mount:function(b){wirePieces(b,threadUse2)}},
    c2inside:{art:"bg_inside_view",html:insideView2,mount:insideMount2},
    c2brush:{art:"cu_desk",html:brushView2,mount:brushMount2},
    c2bride:{art:"cu_bride",html:brideView2,mount:brideMount2}
  },
  start:function(skip){
    S.pov="wanyue";S.flags.r4=S.flags.slim=true;
    if(skip){S.flags.yardIn=true;go2("yard");return}
    S.flags.yardIn=true;go2("yard");S.flags.yardIn=false;
    blackSay([[N,"三個月前。","dusk"],[N,"蘇挽月還沒有失蹤。","dusk"],[N,"陸景行還不知道，他的日子是借來的。","dusk"],
      [W,"同心結一人一半。我的先給你，你的那半，拜堂那天再繫。","dusk"],[J,"還沒定日子。","dusk"],[W,"日子可以等。景行，你先答應我——不管聽見什麼，先活下去。","dusk"],[J,"妳今天說話，怎麼一句比一句怪？","dusk"],[W,"怪嗎？那我說句不怪的。紅糖在顏料桌上，別跟硃砂放一起，聽見沒？","dusk"],
      ["","陸景行低頭繼續扎紙馬。她的笑慢慢收起來。","dusk"],[W,"你扎紙人比跟我說話還認真。","dusk"],[W,"下次我站到紙人架上，你是不是也要先看我的袖口？","dusk"],[J,"什麼？","dusk"],[W,"沒什麼。走了，別送。","dusk"],
      ["","門外。她從袖子裡拿出一封信。封口寫著「挽月親啟」，火漆還沒拆。",null],[N,"信是今早到的。沒有署名。",null],
      ["","前一晚，生記門外。門縫裡漏出燈光。她手裡提著給景行的宵夜，停住腳步。","enter"],[G+"（門裡）","……不能是景行。","enter"],[G+"（門裡）","再給我一點時間。","enter"],["","沒有人回答他。","enter"],
      ["","黃昏。她低頭看著手裡的信。",null],[N,"她笑了一整天。現在，她笑不出來了。",null]],function(){renderHotspots();entered2()});
  }
};

/* ---------------- 測試捷徑（網址加 #test） ---------------- */
function jumpCh2(n,scene,inv,extra){
  startChapter(2,true);
  var f=S.flags;
  [["sealDone","sealSeen","sheetSeen"],["knotDone","knotMap","mapSeen","drawerSeen","scissorsTaken"],["ferryIn","shopWay","shopIn","shopFloor","ledgerDone","ledgerSeen","blotSeen","contractTaken","doc_d2contract"],["atticIn","figIn","ropeTaken","ropeOn","wrapL","tied","tried","figSeen"],
    ["badFaceTaken","brazierSeen","ashOff","brazierDone","doc_d2drafts","rosterTaken","rosterOut","yardSeen","waitSeen","nameHers","stamped","touDone"],["dateSeen","dateDone"],["sugarTaken","kidMeet","kidSugar","kidOpen","kidDone"],["benchSeen","stripsTaken","stripsOut","blouseTaken","hairCut","selfSeen","benchDone","brideIn"],["mirSeen","mirDone","letterDone","wipeDone","boxed"],["roadOn","ghostSeen","coinsTaken","newLockTaken","poleTaken","roadDone"]].slice(0,n).forEach(function(a){a.forEach(function(k){f[k]=true})});
  if(n>7)f.bs=7;
  S.inv=inv||{};if(extra)extra(f);renderInv();renderProgress();go2(scene);
}
var CH2_JUMPS=[
  ["第二章・開頭",function(){startChapter(2)}],
  ["題1 火漆辨印",function(){jumpCh2(0,"home")}],
  ["題2 半個同心結",function(){jumpCh2(1,"home",{letter2:1})}],
  ["題3 帳本夾層",function(){jumpCh2(2,"front",{letter2:1,smallScissors:1})}],
  ["題4 會走的紙人",function(){jumpCh2(3,"attic",{letter2:1,smallScissors:1,contract:1,rope:1},function(f){f.ropeTaken=true})}],
  ["題5 對質",function(){jumpCh2(5,"workshop",{letter2:1,smallScissors:1,contract:1,badFace:1},function(f){f.rosterOut=f.waitSeen=f.nameHers=f.stamped=f.touDone=false})}],
  ["題6 日子鎖",function(){jumpCh2(5,"courtyard",{smallScissors:1,contract:1})}],
  ["題7 紙人小孩",function(){jumpCh2(6,"courtyard",{smallScissors:1,contract:1,sugarBag:1},function(f){f.sugarTaken=true})}],
  ["題8 扎一個自己",function(){jumpCh2(7,"bride",{smallScissors:1,contract:1,strips:1,blouse:1,shrineKey:1},function(f){f.brideIn=f.stripsTaken=f.blouseTaken=true})}],
  ["題9 鏡中字與信",function(){jumpCh2(8,"bride",{smallScissors:1,contract:1,shrineKey:1})}],
  ["題10 佈下生路",function(){jumpCh2(9,"courtyard",{smallScissors:1,moonBox:1,contract:1,shrineKey:1})}],
  ["轉折 紅線",function(){jumpCh2(10,"bride")}],
  ["題11 紙裡三個月",function(){jumpCh2(10,"bride",{},function(f){f.threadSeen=true});S.view=null;S.history=[];S.flags.inside=true;S.flags.day=0;setPov("bride");goScene("inside");S.view="c2inside";showCloseup("c2inside");renderHotspots()}],
  ["尾聲 題12",function(){jumpCh2(10,"courtyard");startEpilogue2()}]
];
