"use strict";
/* ================= 第五章〈退帖〉：題 7～12、結尾、登記 ================= */

/* ================= 題 7：哪一下是她【陸景行】 ================= */
function road5(){
  var f=S.flags;f.roadIn=true;S.history=[];updateBack();
  blackSay(black5("road","road5",{"它們一起轉了過來":{bg:"roadt5",lock:900,snd:function(){noiseBurst(.5,.3,2600)}},"我握住手腕上的結":{bg:"wrist5",lock:600}}),pullGo5);
}
function pullGo5(){
  var f=S.flags;f.turned=true;pd5(f);S.scene="broad";S.history=[];S.view="c5pull";setSceneBg();showCloseup("c5pull");renderHotspots();renderProgress();updateObjective();autosave(true);
}
/* 五次拉線：時間點內插。左股先緊、右股後到的才是她 */
var PULL5=[
  [[0,{}],[.22,{l:1}],[.48,{l:1}],[.62,{l:1,r:1}],[.85,{l:1,r:1,x:-1}],[1,{l:1,r:1,x:-1}]],
  [[0,{}],[.2,{}],[.38,{s:1}],[.5,{s:.3}],[.68,{s:1.1}],[.86,{s:.5}],[1,{s:1}]],
  [[0,{}],[.3,{}],[.44,{l:1,r:1}],[.8,{l:1,r:1,x:1}],[1,{l:1,r:1,x:1}]],
  [[0,{}],[.22,{l:1}],[.48,{l:1}],[.62,{l:1,r:1}],[.85,{l:1,r:1,x:1}],[1,{l:1,r:1,x:1}]],
  [[0,{}],[.2,{l:1}],[.55,{l:1}],[.61,{l:1,p:1}],[.68,{l:1,p:-.7}],[.75,{l:1,p:.6}],[.82,{l:1,p:-.3}],[1,{l:1,r:.2}]]
];
var PANS5=[1,0,0,1,1];
/* f.pd：五個決定，-1 還沒決定、1 跟、0 停；f.pi：正在看第幾次；f.ptry：走過的走法 */
function pd5(f){
  if(!f.pd){f.pd=[0,1,2,3,4].map(function(i){var v=(f.pl||[])[i];return v==null?-1:v});f.pi=Math.max(0,f.pd.indexOf(-1));f.pl=f.plOld=null}
  return f.pd;
}
var plQuiet5=false,plHelp5=false;   /* 這次重畫不重播／慢慢重播並說看見什麼 */
function pullView5(f){
  var d=pd5(f),n=f.pi,all=d.indexOf(-1)<0,h=ci1(strands5(),51,51,72,14,"flat3")+ci1('<div class="slv5"></div>',13,57.5,20,9,"flat3");
  h+=ci1('<b class="sign3">左</b>',51,41,6,3.2,"flat3")+ci1('<b class="sign3">右</b>',51,61.5,6,3.2,"flat3");
  d.forEach(function(v,i){h+=tg1("k"+i,18+i*16,22.8,15,8.4,"第"+CN4[i+1]+"次，"+(v<0?"還沒決定":v?"跟著走":"站著不動")+(i===n?"，正在看":""),'<div class="kn5'+(i===n?" on5":"")+(v<0?"":" set5")+'"><small>'+CN4[i+1]+"</small><b>"+(v<0?"　":v?"跟":"停")+"</b></div>")});
  h+=benchBtn("letter","懷裡的信",50,32)+benchBtn("slow","慢慢再看一次",all?30:50,70)+(all?benchBtn("walk","往前走",76,70):"")+benchBtn("go","跟著走",27,79)+benchBtn("stay","站著不動",73,79);
  return h;
}
function pullMount5(box,f){
  var q=box.querySelector(".rope5"),n=f.pi,quiet=plQuiet5,help=plHelp5;plQuiet5=plHelp5=false;q._sl=box.querySelector(".slv5");
  var seen=quiet;                                    /* 這一次的手看完了，才能決定 */
  function show(slow,cb){
    if(!q.isConnected)return;rope5(q,{});
    if(n===0||n===3||n===4){setTimeout(threadSnd,slow?900:480);setTimeout(threadSnd,slow?2400:1350)}else if(n===2)setTimeout(function(){tight4()},slow?1600:900);else setTimeout(function(){noiseBurst(.2,.12,2400)},slow?1400:760);
    playRope5(q,PULL5[n],slow?4600:2400,function(){
      var o=f.plS=f.plS||{},w=slow||!o[n];seen=true;o[n]=1;
      if(cb){cb();return}
      if(n===1&&w){say(lines("紙人",["景行，這邊。"]))}
      if(n===2&&w){say([n2("整隻手腕都被握住了。")])}
    });
  }
  if(!f.pullOk&&!S.busy&&!quiet)setTimeout(function go(){if(!S||S.flags!==f||S.view!=="c5pull"||!q.isConnected)return;if(!isIdle()){if(help)setTimeout(go,300);return}{if(help)show(true,function(){say(lines("陸景行（心聲）",[PSEE5[n]]))});else show(false)}},500);
  wirePieces(box,function(p,t){dropSel1();if(!t||t.charAt(0)!=="k"||f.pullOk)return;f.pi=+t.slice(1);clickSnd();renderCloseupItems()});
  onAct(box,"slow",function(){show(true)});
  onAct(box,"letter",function(){openDoc("d5letter",function(){renderHotspots();if(!(f.told||{}).let5)say(seenT5("let5"))})});
  function put(v){
    if(!seen){show(false);return}
    f.pd[n]=v;paperSnd();var x=f.pd.indexOf(-1);
    if(x<0)plQuiet5=true;else f.pi=x;
    renderCloseupItems();autosave(true);
  }
  function walk(){
    var k=f.pd.join(),T=f.ptry=f.ptry||[];if(f.pullOk||f.pd.indexOf(-1)>=0)return;
    if(k===PANS5.join()){
      f.pullOk=true;autosave(true);threadSnd();S.busy=true;
      after3(500,function(){blackSay(black5("pull","wrist5",{"叫聲全停了":{snd:function(){noiseBurst(.5,.1,900)}},"我睜開眼睛":{bg:"found5",lock:700},"紙人都停在路口":{bg:"found5"}}),function(){S.view=null;go5("briver");say(tale5("river",null,0,"我踩上船板"),function(){renderHotspots();updateObjective()})})});
      return;
    }
    if(T.indexOf(k)>=0){say(lines("陸景行（心聲）",["這樣走過了，會回到這裡。"]));return}
    T.push(k);box.classList.add("cold5");tone(70,.9,"sine",.4,40);steps4(6,true);
    after3(1500,function(){
      box.classList.remove("cold5");var ls=miss2("pull",lines("陸景行（心聲）",["……好冷。不是她。"]),lines("陸景行（心聲）",["她教了我八年。哪一隻手先？"])),c=f.miss.pull,w=[];
      /* 第六次起，每錯三次，慢慢重播一次決定錯的；要不要改，玩家自己決定 */
      if(c>=6&&c%3===0)f.pd.forEach(function(v,i){if(v!==PANS5[i])w.push(i)});
      say(ls,function(){if(w.length){f.pi=w[Math.floor(c/3)%w.length];plHelp5=true}else plQuiet5=true;renderCloseupItems()});
    });
  }
  onAct(box,"walk",walk);onAct(box,"go",function(){put(1)});onAct(box,"stay",function(){put(0)});
}
var PSEE5=["這一次，左邊先緊。","結沒有動。動的是袖子。","兩邊一起緊的。","左邊先緊，右邊才跟上。","左邊先緊。……右邊還彈了我一下。"];
TALE5.let5=["J不用看也背得出來。……還是看一下。"];

/* ================= 紙渡口、船【陸景行】 ================= */
function riverHs5(f){
  if(f.meOk){hs3(62,37,"河底的大路",function(){dropSel1();go5("boff")},32,28);return}
  hs3(54,47,"竹篷船",function(){
    dropSel1();if(f.boatIn){go5("bboat");return}
    say(tale5("river",{"我踩上船板":dropSnd,"還是撞到了":knockHit},"我踩上船板"),function(){f.boatIn=true;go5("bboat")});
  },36,22);
  hs3(82,44,"墨水的河",tell5("ink"),18,20);
}
function boatItems5(f){
  var h="";
  if(!f.shirtOff)h+=si3(artImg("scene_patch_shirt"),31,61.5,22,9,"take");else h+=si3(artImg("scene_patch_shirt"),48,76,13,5.4,"flat3");
  if(f.flip&&!f.meOk)h+=si3('<div class="crb5"><b>景行</b></div>',31,63,28,9,"flat3");
  h+=si3('<div class="wood5">八月三日<br>頭一回上油</div>',84,54,12.5,10,"flat3");
  if(!f.coal)h+=si3(artImg("item_charcoal"),74,77.6,12,6,"take coal6");
  h+=si3('<i class="rosb4 on4"></i>',50,81,16,4.6,"flat3")+sign4("寫名字",50,85.6);
  return h;
}
function boatHs5(f){
  if(!f.rubOk)hs3(31,63,f.shirtOff?"搖籃":"搖籃和小衣服",function(){
    dropSel1();
    if(f.flip){view5("c5crad");return}
    if(!f.shirtOff){say((f.crSeen?[]:tale5("cradle")).concat(tale5("shirt")),function(){f.crSeen=f.shirtOff=true;threadSnd();renderHotspots()});return}
    f.flip=true;dropSnd();view5("c5crad");say(tale5("flip"),renderHotspots);
  },44,22);
  hs3(84,54,"船尾的木牌",function(){dropSel1();wood5()},16,16);
  if(!f.coal)hs3(74,77.6,"船板的裂縫",function(){dropSel1();say(tale5("crack"),function(){f.coal=true;renderHotspots();pick5("charcoal5",74,77,renderHotspots)})},20,7);
  hs3(64,69.5,"船板",deck5,40,7);
  if(!f.rubOk)hs3(50,82.5,"攤開的名冊，寫名字",name5,24,9);
  hs3(20,35,"篷外的河",tell5("ink"),24,20);
  if(f.rubOk)hs3(50,82.5,"握筆，寫名字",function(){view5("c5me")},30,11);
}
var WOOD5="八月三日。船板、搖籃，頭一回上油。";
function wood5(){var t=S.flags.told||{};say((t.wood?[]:seenT5("wood")).concat([n2(WOOD5)]))}
/* 拿炭條要拓以前：先寫不上去，也先看過船尾的木牌 */
function coalOk5(){
  var f=S.flags;
  if(!f.tried){try5(function(){renderHotspots()});return false}
  if(!(f.told||{}).wood){say([n2("我拿著炭條蹲下來，看見船尾掛著一塊木牌。")].concat(seenT5("wood"),[n2(WOOD5)]));return false}                                  /* [增] */
  return true;
}
function deck5(){
  var f=S.flags,sel=S.selected;dropSel1();
  if(sel==="charcoal5"){if(coalOk5())badRub5();return}
  if(!f.rubOk&&sel==="lantern5"){
    /* 名字拓好以前，只照得到開頭 */
    creakSnd();zoom3('<div class="dkw5">景行：<i></i><i></i><i></i></div>',"deckz5","",function(){
      say([n2("「景行：」兩個字，把油面壓破了一點。底下還有好幾行。")].concat(f.tried&&!f.fear?tale5("fear"):[]));if(f.tried)f.fear=true;
    });return;
  }
  if(!f.rubOk||sel!=="lantern5"&&!docRead("d5deck")){say([n2("船板很平。摸上去，好像有一點凹凸。")]);return}
  creakSnd();openDoc("d5deck",renderHotspots);
}
function name5(){
  var f=S.flags,sel=S.selected;dropSel1();
  if(sel==="charcoal5"){if(coalOk5())badRub5();return}
  if(f.tried){openDoc("d5roster",renderHotspots);return}
  try5(renderHotspots);
}
function try5(cb){
  var f=S.flags;playUseAnimation('<div class="fade5n">陸景行</div>',"wrap5",1900,function(){noiseBurst(.4,.1,1300);say(tale5("try",{"師傅。我爹娘":function(){murmur4("c","師傅。我爹娘是不是不要我了？")}}),function(){f.tried=true;updateObjective();cb()})});
}
function badRub5(){noiseBurst(.5,.1,2200);playUseAnimation('<div class="fade5n coal5">景行</div>',"wrap5",1500,function(){say(miss2("rub",j2("留不住。"),w2("看油。先刻字，還是先上油？")))})}
function cradView5(f){
  var c=f.rubP||0;
  return tg1("bd",46,44,48,44,"搖籃底板，刻著景行",'<div class="carve5'+(f.oil?" oil5":"")+'">'+(f.rubOk?"":"<b>景</b><b>行</b>")+"</div>")+(f.rubOk?ci1('<div class="rubp5"><b>景</b><b>行</b></div>',46,44,44,42,"flat3"):"")+
    (f.rubOk?"":benchBtn("oil","用提燈照",50,81)+(has("charcoal5")?ci1('<b class="sign3">選炭條，再點要拓的地方</b>',50,72.5,62,3.6,"flat3"):""));
}
/* 拓好以後：說完、讀船板、握筆。重新整理從這裡接 */
function rubEnd5(){
      var f=S.flags;
      say(tale5("rub"),function(){
        S.view=null;S.history=[];hideCloseup();renderHotspots();creakSnd();
        say(tale5("deck",null,0,1),function(){openDoc("d5deck",function(){
          blackSay(black5("deck","boat5",{"我坐在船板上":{bg:"sit5",lock:500}},1),function(){f.rubEnd=true;view5("c5me");S.history=[];updateBack();updateObjective();say(tale5("me0",{"借的是我":function(){murmur4("g","借的是我。我來還。")}}))});
        })});
      });
}
function cradMount5(box,f){
  function lamp(){f.oil=true;creakSnd();renderCloseupItems();say([n2("木頭上只有一層桐油，連刻痕裡也有。")])}
  function rub(){
    if(!coalOk5())return;
    f.rubOk=true;take("charcoal5");noiseBurst(1.1,.12,2400);setTimeout(function(){noiseBurst(1,.12,2000)},700);renderCloseupItems();autosave(true);
    after3(1700,rubEnd5);
  }
  wirePieces(box,function(p,t){
    var sel=S.selected;dropSel1();if(f.rubOk){view5("c5me");return}
    if(sel==="charcoal5"){rub();return}
    if(sel==="lantern5"){lamp();return}
    if(f.tried&&!has("charcoal5")){say(j2("要有東西，才拓得下來。"));return}
    toast("刻得很深，兩個字。");
  });
  onAct(box,"oil",function(){dropSel1();lamp()});
}
/* 兩雙手：他握筆，她把手放上來 */
var ME5={k:"me",chars:"陸景行",at:function(i){return [27,33.8+i*10.2,18.5]},lock:function(){
  var f=S.flags;if(!f.hold)return true;if(f.hold===2)return false;
  if(!S.busy){$("closeupBg").classList.remove("knk4");void $("closeupBg").offsetWidth;$("closeupBg").classList.add("knk4");noiseBurst(.3,.1,2600);if(!f.aloneSaid){f.aloneSaid=true;say(w2("我在旁邊。"))}}return true;
},step:function(i,last){if(last)meDone5()}};
function meView5(f){
  var h=ci1('<div class="carve5 pg5"><b></b><b>景</b><b>行</b></div>',27,44,30,30.6,"flat3")+traceHtml5(f,ME5);
  if(f.meOk)return h;
  if(!f.hold)h+=pc1("jh",face5("portrait_jingxing","景行的手"),57,79,20,12,"陸景行的手")+pc1("wh",face5("portrait_wanyue_paper","挽月的手"),79,79,20,12,"蘇挽月的手")+tg1("pen",64,56,44,36,"筆","");
  else if(f.hold===1)h+=tg1("pen",64,56,44,36,"他握筆的手","")+pc1("wh",face5("portrait_wanyue_paper","挽月的手"),78,79,20,12,"蘇挽月的手");
  return h;
}
function meMount5(box,f){
  function act(p){
    if(p==="wh"&&!f.hold){say(j2("不替。妳教我的。"));return}
    if(p==="jh"){f.hold=1;dropSnd();showCloseup("c5me");renderHotspots();return}
    if(p==="wh"&&f.hold===1){f.hold=2;threadSnd();showCloseup("c5me");renderHotspots();say([n2("她的手放在我手背上，沒有用力。就只是放著。")])}
  }
  wirePieces(box,function(p,t){dropSel1();if(p&&t)act(p)});
  /* 點一下手就算伸出來，不用再點筆 */
  ["jh","wh"].forEach(function(p){var e=box.querySelector('[data-piece="'+p+'"]');if(e)e.addEventListener("click",function(){if(!S||S.busy||!e.isConnected)return;act(p)})});
  traceMount5(box,f,ME5);
}
function meDone5(){
  var f=S.flags;successSnd();f.meOk=true;autosave(true);renderCloseupItems();
  var i=at5("me","墨水的河往兩邊");
  say(tale5("me",{"船裡響起哭聲":function(){babyCry4();babyCry4(1300)}},0,i),function(){
    lampShow5(8,true,function(){
      blackSay(black5("me","river5",{"我看著那條路":{},"她指了指船板":{bg:"boat5",over:[['<div class="deckw5">你的名字是他取的。說做人，要走大路。</div>',60,56,80,8]]},"我把小衣服攤平":{over:null}},i),function(){setPov("wanyue");go5("briver");renderProgress()});
    });
  });
}

/* ================= 題 9：帳房【蘇挽月】 ================= */
function office5(){
  var f=S.flags;S.history=[];updateBack();
  say(tale5("off",{"推開門，一股舊墨":function(){doorOpenSnd()},"有人坐著，背對著門":function(){sand5(4)},"還站著另一個人":function(){f.fmOn=true;renderHotspots();noiseBurst(.3,.12,1800)}}).concat(tale5("off2"),tale5("off3",{"把手裡的筆":function(){S.view="c5pen";showCloseup("c5pen");renderHotspots()}})),function(){
    f.offIn=true;f.penAsk=true;S.view="c5pen";showCloseup("c5pen");renderHotspots();S.history=[];updateBack();updateObjective();
  });
}
function offItems5(f){
  var h="";
  if((f.fmOn||f.offIn)&&!f.pinOk)h+=si3(artImg("scene_false_mother"),46,58,24,40,"");
  if(f.pinOk)h+=si3(fig4("portrait_qing_book","50% 12%"),70,50,34,50,"lite2");
  if(f.pinOk)h+=si3('<i class="seam5"></i>',64,32,3,30,"glowbox");
  return h;
}
function offHs5(f){
  if(f.pinOk){hs3(62,30,"紙牆",function(){view5("c5wall")},22,18);hs3(70,48,QH,function(){view5("c5wall")},22,28);return}
  hs3(46,58,"站著的人",stand5,18,40);
  hs3(71,53,"坐著的人",sit5,20,22);
  hs3(22,74,"空著的桌子",tell5("desks"),34,16);
  hs3(84,76,"空著的桌子",tell5("desks"),20,18);
}
function stand5(){
  var f=S.flags,sel=S.selected;dropSel1();
  if(sel==="hairpin5"){
    dropSnd();playUseAnimation('<div class="fall5">'+artImg("item_hairpin")+"</div>","wrap5",1300,function(){say(miss2("pin",lines("站著的人",["長高了。來，站好。"]),lines("蘇挽月（心聲）",["這三句，我都聽過。……娘有沒有跟我說過別的？"])))});return;
  }
  var i=f.stI=((f.stI||0)+1)%3;
  if(i===1){say(lines("站著的人",["長高了。來，站好。"]));return}
  if(i===2){say(lines("站著的人",["結從心起，線從手來。"]));return}
  view5("c5pen");S.history=[];updateBack();say(lines("站著的人",["挽月，幫娘拿著，好不好？"]),function(){f.penAsk=true;renderCloseupItems()});
}
var SIT5=["中秋那夜，我敲了三下。妳師傅沒有教過妳規矩嗎？","剛才外面敲了那麼多次兩下，吵得我寫錯一行。","站在那裡做什麼？地上都是墨，鞋子要弄髒了。"];
function sit5(){
  var f=S.flags,sel=S.selected;dropSel1();
  if(sel==="hairpin5"){pinIn5();return}
  sand5(2);var i=f.siI||0;f.siI=(i+1)%3;say(lines("坐著的人",[SIT5[i]]));
}
function penView5(f){return f.penAsk?benchBtn("yes","好",28,83)+benchBtn("no","不回答",70,83):""}
function penMount5(box,f){
  onAct(box,"yes",function(){
    box.classList.add("crawl5");$("phone").classList.add("knock-shake");noiseBurst(.7,.2,2600);threadSnd();
    after3(1100,function(){box.classList.remove("crawl5");$("phone").classList.remove("knock-shake");f.penAsk=false;renderCloseupItems();say(tale5("yes"),function(){f.penAsk=true;renderCloseupItems()})});
  });
  onAct(box,"no",function(){f.penAsk=false;S.view=null;S.history=[];hideCloseup();renderHotspots();say([n2("她還是笑著，手一直伸著，沒有放下來。")],updateObjective)});
}
function pinIn5(){
  blackSay(black5("pinIn","back5",{"我把簪子插回去":{over:[[artImg("item_hairpin"),35,43,28,12]],snd:cupSnd,lock:600}}).concat(black5("mother","mhand5",{"身後有紙落地":{bg:"off5",snd:paperSnd,lock:600}}),black5("eight","off5",{"我把名冊攤在":{over:[['<div class="ros11 r55">'+KID5.map(function(a){return "<span>"+a[0]+"</span>"}).join("")+"</div>",50,40,70,24]]},"景行站在門邊":{over:null}}),black5("wall","off5",{"聲音從她背後":{snd:two5,lock:1200},"娘。兩下，是人":{snd:two5}})),function(){
    var f=S.flags;take("hairpin5");f.pinOk=true;f.q9=true;S.scene="boff";S.history=[];setSceneBg();view5("c5wall");S.history=[];renderHotspots();renderProgress();updateObjective();
  });
}
/* 紙牆：她把手放上去，沿著紙縫往下 */
var WALL5={k:"wl",x:49,y0:28,y1:76,w:26,h:16,label:"她的手，沿著紙縫往下",cls:"seaml5",tick:crackSnd,html:'<i class="dot5"></i>',done:function(){wallOpen5()}};
function wallView5(f){
  if(f.wlOn)return slideHtml5(f,WALL5);
  return tg1("wall",50,44,50,56,"紙牆",'')+pc1("qing",face5("portrait_qing_book","沈青蘅"),50,79,24,14,QH);
}
function wallMount5(box,f){
  if(f.wlOn){slideMount5(box,f,WALL5);return}
  function go(){f.wlOn=true;steps4(2,true);showCloseup("c5wall");renderHotspots()}
  wirePieces(box,function(p,t){dropSel1();if(p==="qing"){go();return}two5();after3(1100,function(){say(j2("還在敲。"))})});
  var e=box.querySelector('[data-piece="qing"]');e.addEventListener("click",function(){if(S&&!S.busy&&e.isConnected)go()});
}
function wallOpen5(){
  blackSay(black5("hall","wall5",{"牆後面，是我們的店":{lock:700,snd:function(){noiseBurst(.8,.2,2400)}},"可是掛滿了紅紙":{bg:"hall5"},"顧師傅站在牆邊":{bg:"wall5"}}),function(){
    var f=S.flags;f.wallOk=true;S.view=null;go5("bhall");renderProgress();
  });
}

/* ================= 紙喜堂【蘇挽月】 ================= */
/* 站著的四個人：[代號, 名字, 立繪, x, y, 寬, 高] */
function men5(f){return [["gu",G,"portrait_gu_flower",60,58,24,38],["qing",QH,f.q10?"portrait_qing_free":"portrait_qing_book",41,59,24,37],["jing",J,"portrait_jingxing",15,79,25,29],["wan",W,"portrait_wanyue_paper",87,79,25,29]]}
function hallItems5(f){
  var h="";
  if(!f.card5)h+=si3('<i class="call5"></i>',14.3,28,10.5,15,"glowbox");
  men5(f).forEach(function(m){h+=si3(fig4(m[2],m[0]==="jing"?"50% 4%":"50% 12%"),m[3],m[4],m[5],m[6],"lite2"+(f.who===m[0]?" who5":""));
    if(f.q10)h+=sign4(m[1],Math.max(18,Math.min(82,m[3])),Math.min(88.6,m[4]+m[6]*.4))});
  if(f.q10)h+=si3('<div class="cal4"><b>'+(f.calOk?"十月":"九月")+"</b><i>"+(f.calOk?"六":"十六")+"</i></div>",32,30,8,9,"flat3");
  if(f.eyes)h+=si3('<i class="eye5"></i>'.repeat(4),77,38.2,14,4,"flat3");
  if(f.letOk)h+=si3('<div class="torn5"><i></i><i></i><i></i></div>',67,84,14,4,"flat3");
  return h;
}
function hallHs5(f){
  if(!f.q10){
    hs3(14,29,"牆上的喜帖",function(){view5("c5card");if(!f.card5)cardFirst5()},16,16);
    hs3(32,30,"月份牌",[["","九月十六。後面還厚厚一疊，一張也沒有撕。"]],9,11);
    hs3(26,64,"椅子",tell5("chairs"),14,14);hs3(76,66,"椅子",tell5("chairs"),12,10);
    hs3(80,44,"喜偶",tell5("hdoll"),22,24);
    hs3(60,52,G,has("roster5")||!f.card5?tell5("hgu"):function(){view5("c5card")},14,26);
    hs3(41,55,QH,tell5("hqing"),14,30);
    return;
  }
  if(!f.calOk)hs3(32,30,"月份牌",function(){view5("c5cal")},10,12);
  if(!f.guests)hs3(54,37,"店門",guests5,12,14);
  if(!f.eyes)hs3(80,43,"喜偶",dolls5,22,18);
  men5(f).forEach(function(m){hs3(m[3],m[4]+(m[4]>70?4:0),m[1]+(f.who===m[0]?"，已經請過來了":""),function(){who5(m[0])},m[0]==="jing"||m[0]==="wan"?20:15,28)});
}
function cardFirst5(){
  var f=S.flags;f.side=1;
  say(tale5("card",{"我把它翻過來":paperSnd,"新郎，顧長生":function(){f.side=0;renderCloseupItems()}}),function(){f.card5=true;f.side=1;renderCloseupItems();updateObjective()});
}
/* 退契：先點人，再點要退的那一樣 */
function st5(id,x,y,w,h,label,html){return ci1(html,x,y,w,h,"flat3")}   /* 劃掉以後就點不到 */
function cardView5(f){
  if(!f.side)return tg1("front",50,38,60,48,"喜帖正面",'<div class="card5 fr5"><b>國曆十月六日</b><p>新郎　顧長生</p><p>新娘　沈青蘅</p></div>')+(f.card5?benchBtn("flip","翻到背面",50,68):"");
  var h=ci1('<div class="card5 bk5"><b>借壽契</b></div>',50,38,60,48,"flat3")+tg1("edge",24.5,38,9,46,"契紙的邊上，八道斷掉的筆畫",'<div class="edge5'+(f.join?" on5":"")+'">'+"<i></i>".repeat(8)+"</div>");
  h+=ci1('<div class="cw5 li5">立契人　顧長生</div>',68,38,8,34,"flat3")+(f.witDel?st5:tg1)("wit",52,31,11,27,"見證人那一格",'<div class="cw5'+(f.witDel?" del5":"")+'">見證人</div>')+(f.nameDel?st5:tg1)("name",39,36,11,33,"沈青蘅的名字",'<div class="cw5 nm5'+(f.nameDel?" del5":"")+'">沈青蘅</div>');
  if(!f.sealOff)h+=tg1("seal",40,50,15,8.4,"掌櫃的紅印",'<div class="seal5">生</div>');
  if(f.strike)return h+slideHtml5(f,STRK5[f.strike]);
  if(!f.card5)return h;
  men5(f).forEach(function(m,i){h+=pc1("m_"+m[0],face5(m[2],m[1]),20+i*20,79,18,12,m[1])});
  return h+benchBtn("flip","翻到正面",30,67)+benchBtn("lamp",f.lampOn?"把燈拿開":"提燈照著",70,67)+(f.lampOn?ci1('<i class="lampl5"></i>',50,38,70,54,"flat3"):"");
}
var STRK5={
  name:{k:"skN",x:39,y0:21,y1:51,w:20,h:12,label:"筆，從沈劃到蘅",cls:"ink5",html:BRUSH4,done:function(){strDone5("name")}},
  wit:{k:"skW",x:52,y0:19,y1:44,w:20,h:12,label:"筆，劃過見證人",cls:"ink5",html:BRUSH4,done:function(){strDone5("wit")}}};
var LAY5={seal:"紅印壓在「蘅」字上面。",name:"「沈」字的第一點，壓在「見證人」的「人」字上。",wit:"「人」字的收筆，往下頓一下。底下褪色的「立契人」，也是這樣。"};
function cardMount5(box,f){
  if(f.strike){slideMount5(box,f,STRK5[f.strike]);return}
  onAct(box,"flip",function(){dropSel1();f.side=f.side?0:1;paperSnd();renderCloseupItems()});
  onAct(box,"lamp",function(){dropSel1();f.lampOn=!f.lampOn;creakSnd();renderCloseupItems()});
  wirePieces(box,function(p,t){
    var sel=S.selected;dropSel1();if(!f.card5||!t)return;
    if(sel==="roster5"&&!p){if(!f.side){say(q5("那邊是喜事。別動。"));return}join5();return}
    if((f.lampOn||sel==="lantern5")&&!p){if(LAY5[t])say([n2(LAY5[t])]);return}
    if(!p){if(t==="edge"&&!f.join)toast("八道筆畫，都只有一半");return}
    if(t==="front"){say(q5("那邊是喜事。別動。"));return}
    if(!f.join){say(w2("先讓八個名字作數。"));return}
    if(t==="edge")return;
    retire5(p.slice(2),t);
  });
}
function join5(){
  var f=S.flags;if(f.join)return;f.join=true;take("roster5");paperSnd();threadSnd();renderCloseupItems();
  say(tale5("join"));
}
function retire5(m,t){
  var f=S.flags,hint=q5("最後蓋上去的，是哪一樣？");
  function no(ls){tone(240,.4,"sine",.06,170);shakeEl('[data-target="'+t+'"]');var l=miss2("ret",ls,hint),c=f.miss.ret;if(c>=6&&c%3===0)l=q5(!f.sealOff?"長生，那是你蓋的。":!f.nameDel?"我簽的，我來劃。":"長生，這一格是你留的。");say(l)}
  if(m==="jing"){no(g5("誰做的，誰收。"));return}
  if(m==="wan"){no(t==="seal"?g5("誰做的，誰收。"):q5("我自己簽的。"));return}
  if(t==="seal"){
    if(m==="qing"){no(g5("誰做的，誰收。"));return}
    S.view="c5seal";showCloseup("c5seal");renderHotspots();S.history=[];updateBack();
    say(tale5("s1",{"……放了":dropSnd,"那個地方，只剩下":function(){f.sealOff=true;S.view="c5card";showCloseup("c5card");renderCloseupItems()}}),function(){
      f.sealOff=true;S.view="c5card";S.history=[{scene:"bhall",view:null}];renderHotspots();markPoint("題 10・劃掉名字以前");
    });return;
  }
  if(!f.sealOff){no([n2("紅色壓著，劃不進去。")]);return}
  if(t==="name"){
    if(m==="gu"){no(q5("這三個字，不是你寫的。"));return}
    if(f.nameDel)return;
    say(tale5("s2a"),function(){f.strike="name";f.lampOn=false;renderHotspots()});return;
  }
  if(m==="qing"){no(q5("這一格，本來就在。"));return}
  if(!f.nameDel){no([n2("「沈」字的第一點還壓著，劃不進去。")]);return}                                                                       /* [增] */
  say(tale5("s3a"),function(){f.strike="wit";f.lampOn=false;renderHotspots()});
}
function strDone5(k){
  var f=S.flags;f.strike=null;
  if(k==="name"){f.nameDel=true;renderHotspots();say(tale5("s2"));return}
  f.witDel=true;renderHotspots();autosave(true);
  say(tale5("s3"),function(){
    blackSay(black5("off10","hall5",{"紙背上的字":{over:[['<div class="card5 bk5 fadec5"></div>',50,40,56,44]]},"娘把右手舉起來":{bg:"off5",over:[['<div class="rel5">'+[1,2,3,4,5,6].map(function(i){return '<i style="animation-delay:'+i*.35+'s">放</i>'}).join("")+"</div>",50,40,80,8]],snd:function(){for(var i=0;i<6;i++)setTimeout(paperSnd,i*350)},lock:2400},"她用那隻手":{bg:"hall5"}}),function(){
      f.q10=true;f.who=null;S.view=null;S.history=[];hideCloseup();go5("bhall");renderProgress();
      say(tale5("wed"),updateObjective);
    });
  });
}

/* ================= 題 11：遲到的婚禮 ================= */
/* 月份牌：民國三年九月十六撕到十月六日 */
var WK5="日一二三四五六";
function calHtml5(y,m,d,wd,old){return '<div class="bigcal5"><small>'+y+"</small><b>"+m+"</b><strong>"+d+"</strong><span>星期"+WK5.charAt(wd)+"</span>"+(old?"<em>"+old+"</em>":"")+"</div>"}
function num5(n){var a="〇一二三四五六七八九十";return n<=10?a.charAt(n):n<20?"十"+a.charAt(n-10):n===20?"二十":n<30?"廿"+a.charAt(n-20):n===30?"三十":"卅一"}
function calView5(f){
  var n=f.tn||0,d=16+n,m=d>30?10:9;if(d>30)d-=30;
  return ci1('<div class="calback5"></div>',50,44,60,46,"flat3")+tg1("cal",50,42,56,44,"月份牌，撕掉這一張",calHtml5("民國三年",m===9?"九月":"十月",num5(d),(3+n)%7))+(n<20?ci1('<b class="sign3">點一下撕一張，按住會一直撕</b>',50,72,62,3.6,"flat3"):"");
}
function hold5(el,fn){
  var t=null,go=false;
  function end(){clearTimeout(t);t=null}
  function rep(){if(!t)return;go=true;if(!S||S.busy||!fn())return end();t=setTimeout(rep,150)}
  el.addEventListener("pointerdown",function(e){if(!S||S.busy)return;audio();go=false;t=setTimeout(rep,420);e.preventDefault()});
  ["pointerup","pointerleave","pointercancel"].forEach(function(n){el.addEventListener(n,end)});
  el.addEventListener("click",function(){if(!S||S.busy||go){go=false;return}fn()});
}
function calMount5(box,f){
  var el=box.querySelector('[data-target="cal"]');
  hold5(el,function(){
    if((f.tn||0)>=20)return false;
    f.tn=(f.tn||0)+1;paperSnd();
    var d=16+f.tn,m=d>30?10:9;if(d>30)d-=30;
    el.innerHTML=calHtml5("民國三年",m===9?"九月":"十月",num5(d),(3+f.tn)%7);
    box.insertAdjacentHTML("beforeend",'<div class="tearp5"></div>');var q=box.lastChild;setTimeout(function(){q.remove()},700);
    if(f.tn===3){say(tale5("tear"));return false}
    if(f.tn===20){f.calOk=true;say(g5("……到了。"),function(){out5()});return false}
    return true;
  });
}
function who5(k){
  var f=S.flags;dropSel1();
  if(f.called){
    if(k==="gu"){f.bow1=true;f.who="gu";dropSnd();renderHotspots();return}
    if(k==="qing"){if(!f.bow1){say(q5("讓他先。他欠我的。"));return}vow5();return}
    return;
  }
  if(f.eyes&&k==="wan"){callNames5();return}
  if(f.who&&k==="gu"&&f.who!=="gu"&&!f.letOk){
    if(f.who!=="qing"){f.who=null;renderHotspots();say(g5("這張，不能給你們。"));return}
    f.who=null;say(tale5("letter",{"從他懷裡抽出":paperSnd}),function(){f.letOk=true;crackSnd();setTimeout(crackSnd,500);dropSnd();renderHotspots()});return;
  }
  if(f.who==="wan"&&k==="wan"){f.who=null;renderHotspots();say(w2("沒點眼睛，不許叫名字。"));return}
  f.who=f.who===k?null:k;clickSnd();renderHotspots();
  if(k==="gu"&&!f.letOk&&!(f.told||{}).guHand)say(seenT5("guHand"));   /* 看得到退婚書在哪裡 */
}
function guests5(){
  var f=S.flags;dropSel1();f.who=null;if(f.guests){renderHotspots();return}
  doorOpenSnd();
  after3(900,function(){f.guests=true;setSceneBg();renderHotspots();for(var i=0;i<4;i++)setTimeout(strikeSnd,i*160);say(tale5("guests"))});
}
function dolls5(){
  var f=S.flags,w=f.who;dropSel1();f.who=null;renderHotspots();
  if(f.eyes){if(!f.called&&w==="wan"){callNames5();return}say([n2("眼睛點好了，還沒有人叫他們的名字。")]);return}                              /* [增] */
  if(w==="wan"){threadSnd();say(w2("我的手不穩。你來。"));return}
  if(w!=="jing"){say(g5("扎好二十年了。"));return}
  var no=!f.calOk?"日子，還沒到。":!f.letOk?"帖子，還沒收。":!f.guests?"客人，還沒來。":"";
  if(no){say(miss2("eye",g5(no),q5("我們那天，為什麼沒有辦成？一樣一樣想。")));return}
  view5("c5eyes");S.history=[];updateBack();if(!(f.told||{}).eyeA){f.told=f.told||{};f.told.eyeA=1;say(tale5("eyes",null,0,"手，穩"))}
}
var EYE5=[[29.7,34.8],[42,36.2],[59,43],[68.8,42]];
function eyesView5(f){var e=f.ey||[];return EYE5.map(function(p,i){return tg1("e"+i,p[0],p[1],11,6,(i<2?"新郎":"新娘")+"的眼睛",'<div class="eyeb5'+(e[i]?" on5":"")+'"'+(e[i]?' style="background-image:url('+art("cu_dolls_eyes")+");background-position:"+(p[0]-5.5)/89*100+"% "+(p[1]-3)/94*100+'%"':"")+'></div>')}).join("")}
function eyesMount5(box,f){
  wirePieces(box,function(p,t){
    dropSel1();var e=f.ey=f.ey||[0,0,0,0],i=+t.slice(1);if(f.eyes||e[i])return;
    e[i]=1;tone(520+i*70,.7,"sine",.09,640+i*70);renderCloseupItems();
    if(e.join("")!=="1111")return;
    after3(700,function(){say(tale5("eyes",null,"手，穩"),function(){f.eyes=true;out5();S.history=[];updateBack()})});
  });
}
function callNames5(){
  var f=S.flags;f.who=null;say(tale5("call",{"喜偶動了一下":function(){creakSnd();threadSnd()}}),function(){f.called=true;renderHotspots();updateObjective()});
}
function vow5(){
  blackSay(black5("bow","halll5",{"他先彎下腰":{bg:"vow5",lock:600},"街上有聲音":{snd:function(){crackSnd();setTimeout(cupSnd,300);setTimeout(knockHit,700)}}}).concat(
    black5("bye","halll5",{"雞叫了。還有兩聲":{snd:cock5,lock:900},"我趕快把頭擺正":{bg:"hug5",lock:500},"師傅站在景行面前":{bg:"halll5"},"他跨過門檻":{bg:"leave5",lock:600}},0,goodAt5())),function(){
    var f=S.flags;f.bye=1;S.view=null;S.history=[];view5("c5good");S.history=[];updateBack();updateObjective();autosave(true);
  });
}
/* 題 9 不能說的「好」，這時由玩家自己按。f.bye：1 等她說、2 說了 */
function goodAt5(){return at5("bye","不會煮飯的事")+1}
function goodView5(f){return f.bye===1?benchBtn("good","好",28,83):""}
function goodMount5(box,f){
  var e=box.querySelector('[data-act="good"]');if(!e)return;
  /* 先等一下才看得到，連點不會順手按掉 */
  e.classList.add("good5");e.style.visibility="hidden";setTimeout(function(){if(e.isConnected)e.style.visibility=""},1200);
  onAct(box,"good",function(){f.bye=2;autosave(true);renderCloseupItems();tone(520,.9,"sine",.05,660);after3(500,byeEnd5)});
}
function byeEnd5(){
  blackSay(black5("bye","leave5",{"街道的邊捲了起來":{bg:"run5",snd:function(){cock5();paperSnd();setTimeout(paperSnd,400)},lock:600},"景行！挽月！雞叫了":{snd:two5,lock:900}},goodAt5()),dawn5);
}
function cock5(){tone(520,.22,"sawtooth",.04,760);setTimeout(function(){tone(740,.2,"sawtooth",.045,900)},240);setTimeout(function(){tone(980,.8,"sawtooth",.045,560)},460)}

/* ================= 尾聲：真正的喜帖【陸景行】 ================= */
function dawn5(){
  var f=S.flags;f.dawn=true;f.gone5=true;S.inv={candy5:1};S.selected=null;renderInv();setPov("jingxing");cock5();S.view=null;go5("shop");renderProgress();
  say(tale5("dawn"),updateObjective);
}
function dawnItems5(f){
  var h=si3('<i class="rosb4 on4 shutb5"></i>',11,51.5,14,4.6,"flat3");
  if(f.doorOk&&!f.stuck)h+=si3('<div class="cardb5"></div>',27,52,11,4.4,"glowbox");
  if(f.stuck)h+=si3(artImg("scene_kid_candy"),24,45,13,16,"");else h+=si3(artImg("scene_kid_candy"),84,63,9,13,"");
  return h;
}
function hsDawn5(f){
  hs3(11,51.5,"帳本",tell5("led"),16,7);
  if(!f.doorOk){
    hs3(50,42,"店門",function(){
      dropSel1();two5();
      after3(1100,function(){blackSay(black5("door","sun5",{"我打開門":{bg:"morn5",snd:doorOpenSnd,lock:500},"石頭把他那盞燈":{snd:dropSnd}}),function(){f.doorOk=true;renderHotspots();say(tale5("red"),function(){view5("c5rit");updateObjective()})})});
    },24,34);return;
  }
  if(!f.stuck){hs3(27,51,"空白的紅帖",function(){view5("c5rit")},16,8);return}
  hs3(24,45,"紙人小孩，伸著手",function(){
    var sel=S.selected;if(sel!=="candy5"){dropSel1();say(tale5("kid5",null,"給糖，不給命","我把那包喜糖"));return}
    dropSel1();take("candy5");dropSnd();autosave(true);
    say(tale5("kid5",null,"我把那包喜糖"),end5);
  },18,20);
}
/* 題 12：f.rs 0 研硃砂 1 空筆 2 新郎 3 新娘 4 日子 5 翻面 6 貼門 */
var DRY5={k:"dry",x:50,y0:22,y1:58,w:22,h:13,label:"沒沾墨的筆，沿著紙走一遍",cls:"dryl5",html:BRUSH4,done:function(){ritNext5(tale5("dry"))}};
var GRM5={k:"grm",chars:"陸景行",light:true,ink:"#140706",at:function(i){return [61,28+i*12.2,20]},step:function(i,last){if(last)ritNext5(tale5("groom"))}};
var BRD5={k:"brd",chars:"蘇挽月",light:true,ink:"#140706",at:function(i){return [39,28+i*12.2,20]},step:function(i,last){if(last)ritNext5(tale5("bride"))}};
function ritNext5(ls){
  var f=S.flags;f.rs=(f.rs||0)+1;successSnd();
  function on(){
    if(f.rs===3)setPov("wanyue");
    showCloseup("c5rit");renderHotspots();autosave(true);if(f.rs===3)say(tale5("bride1"));if(f.rs===4)dayAsk5();
  }
  renderCloseupItems();say(ls,on);
}
function dayAsk5(){var f=S.flags;if(f.dayAsk)return;f.dayAsk=true;say(tale5("day0"))}
var RIT5=["拖著墨條，在碟子裡轉三圈","用沒沾墨的筆，走一遍","新郎：順著筆畫寫","新娘：順著筆畫寫","翻到那一天，再點喜帖","翻面：點喜帖","把喜帖貼到門上"];
function dateRit5(n){var d=new Date(1934,10,4+n);return [d.getMonth()+1===12?"十二月":d.getMonth()+1===1?"一月":"十一月",num5(d.getDate()),d.getDay(),old5(n)]}
/* 舊曆：11 月 4 日是九月廿八；九月三十天、十月三十天 */
function old5(n){var k=27+n,m=k>=60?"十一月":k>=30?"十月":"九月",d=k%30+1;return "舊曆"+m+(d<=10?"初"+num5(d):num5(d))}
function ritCard5(f){
  var r=f.rs||0;if(r===6||r===7)return "";
  return '<div class="card5 rit5'+(r===6?" back":"")+'"><b>'+(r>4?"十二月六日":"")+"</b></div>";
}
function ritView5(f){
  var r=f.rs||0,h=ci1('<div class="base4 stp5">'+(r<7?RIT5[r]:"")+"</div>",50,r===6?12:11,90,4,"flat3");
  if(r===6)return h+tg1("door",52,49,48,42,"店門，四個舊的釘孔","")+pc1("card",'<div class="card5 rit5 mini5"><b>十二月六日</b><p>陸景行</p><p>蘇挽月</p></div>',50,77.8,27,15,"喜帖");
  h+=tg1("paper",50,41,62,50,"喜帖",ritCard5(f));
  if(r===0)h+=ci1('<i class="ringd5"></i>',21,79,25,14,"flat3")+'<button class="bp stick5" aria-label="墨條，在碟子裡轉三圈" style="'+stickPos5((f.ga||0))+'"><i></i></button>';
  if(r===1)h+=slideHtml5(f,DRY5);
  if(r>=2)h+=traceHtml5(f,GRM5);
  if(r>=3)h+=traceHtml5(f,BRD5);
  if(r===4){var q=dateRit5(f.dn||0);h+=ci1('<div class="calw5">'+calHtml5("民國二十三年",q[0],q[1],q[2],q[3])+"</div>",50,80,30,19,"flat3")+tg1("prev",20,80,20,11,"往前翻一天",'<b class="sign3">前一天</b>')+tg1("next",80,80,20,11,"往後翻一天",'<b class="sign3">後一天</b>')}
  return h;
}
function stickPos5(a){var p=fr1(21+Math.cos(a)*6.4,79+Math.sin(a)*3.4-2.5,9,11);return "left:"+p[0]+"%;top:"+p[1]+"%;width:"+p[2]+"%;height:"+p[3]+"%"}
function ritMount5(box,f){
  var r=f.rs||0;
  if(r===0){grind5(box,f);return}
  if(r===1){slideMount5(box,f,DRY5);return}
  if(r===2){traceMount5(box,f,GRM5);return}
  if(r===3){traceMount5(box,f,BRD5);return}
  if(r===4){
    ["prev","next"].forEach(function(k){hold5(box.querySelector('[data-target="'+k+'"]'),function(){
      var n=(f.dn||0)+(k==="next"?1:-1);if(n<0||n>57)return false;f.dn=n;paperSnd();var q=dateRit5(n);
      box.querySelector(".calw5").innerHTML=calHtml5("民國二十三年",q[0],q[1],q[2],q[3]);return true})});
  }
  if(r>=4)wirePieces(box,function(p,t){
    dropSel1();
    if(r===4){
      if(t!=="paper")return;
      if((f.dn||0)!==32){tone(260,.3,"sine",.05,200);say(f.dn===38?w2("看大的字。師傅他們也是。"):miss2("day",w2("不是這天。"),w2("下個月，六號。看大的字。")));return}
      ritNext5([n2("十二月六日，星期四，舊曆十月三十。")].concat(tale5("day")));return;
    }
    if(r===5&&t==="paper"){paperSnd();f.turnC=true;box.querySelector('[data-target="paper"]').classList.add("flipc5");after3(700,function(){box.querySelector('[data-target="paper"]').innerHTML='<div class="card5 rit5"></div>';Array.prototype.forEach.call(box.querySelectorAll(".done5"),function(e){e.style.opacity=0});ritNext5(tale5("back"))});return}
    if(r===6&&p==="card"&&t==="door"){
      f.rs=7;f.stuck=true;knockHit();[250,500,750].forEach(function(ms){setTimeout(knockHit,ms)});renderCloseupItems();
      box.insertAdjacentHTML("beforeend",ci1('<div class="card5 rit5"><b>十二月六日</b><p>新郎　陸景行</p><p>新娘　蘇挽月</p></div>',52,48.5,39,35.5,"flat3"));
      after3(1200,function(){say(tale5("stick"),function(){S.view=null;S.history=[];go5("shop");say(tale5("kid5",null,0,"我把那包喜糖"),function(){renderHotspots();updateObjective()})})});
    }
  });
}
function grind5(box,f){
  var el=box.querySelector(".stick5"),bg=null,last=0;
  function can(){return S&&!S.busy&&el.isConnected}
  function ang(e){var c=fr1(21,79,25,14),r=box.getBoundingClientRect();return Math.atan2((e.clientY-r.top)/r.height*100/c[3]-c[1]/c[3],(e.clientX-r.left)/r.width*100/c[2]-c[0]/c[2])}
  function turn(d){
    var b=f.ga||0;f.ga=b+d;f.gt=(f.gt||0)+Math.abs(d);el.style.cssText=stickPos5(f.ga);if(Math.floor(f.gt/1.2)>Math.floor((f.gt-Math.abs(d))/1.2))noiseBurst(.2,.09,900);
    var g=box.querySelector(".ringd5");if(g)g.style.setProperty("--g",Math.min(1,f.gt/(Math.PI*6)));
    if(f.gt>=Math.PI*6){bg=null;after3(300,function(){ritNext5(tale5("mill"))})}
  }
  el.addEventListener("pointerdown",function(e){if(!can())return;audio();bg={m:false};last=ang(e);try{el.setPointerCapture(e.pointerId)}catch(z){}e.preventDefault()});
  el.addEventListener("pointermove",function(e){if(!bg||!can())return;var a=ang(e),d=a-last;if(d>Math.PI)d-=Math.PI*2;if(d<-Math.PI)d+=Math.PI*2;last=a;if(Math.abs(d)<.01)return;bg.m=true;turn(d)});
  el.addEventListener("pointerup",function(){if(bg&&!bg.m&&can())turn(Math.PI*.75);bg=null});
  el.addEventListener("pointercancel",function(){bg=null});
  el.addEventListener("click",function(e){if(e.detail===0&&can())turn(Math.PI*.75)});
}

/* ================= 結尾 ================= */
function end5(){
  var cd='<div class="card5 rit5"><b>十二月六日</b><p>新郎　陸景行</p><p>新娘　蘇挽月</p></div>';
  blackSay(black5("end","step5",{"身後，紙響了一聲":{bg:"sun5",snd:paperSnd,lock:500},"架子上的紙人":{bg:"bow5",snd:creakSnd},"我們走出去":{bg:"step5"},"街口的鐘敲了十下":{bg:"morn5",snd:function(){for(var i=0;i<5;i++)setTimeout(bell5,i*420)}}}).concat([
    ["","","shut5",{over:[[cd,52,48.5,39,35.5]],snd:function(){$("phone").classList.add("bare5");doorOpenSnd();windGust(2)},lock:2200,auto:2300}],
    ["","","lift5",{snd:function(){windGust(1.6);paperSnd()},lock:1700,auto:1800}],
    ["","","blank5",{lock:5000,auto:5000}],
    ["","〈退帖〉完。",null,{lock:900}],
    ["","《喜帖》全五章，完。",null,{lock:1200}]
  ]),function(){$("phone").classList.remove("bare5");endChapter()});
}

/* ================= 登記 ================= */
CHAPTERS[5]={
  label:"第五章〈退帖〉",title:"〈退帖〉",endSub:"《喜帖》全五章　完",endHtml:'<div class="end-names">十二月六日<br><small>背面，空著</small></div>',
  endText:"借的還了，代的也還了。<br>剩下的日子，是他們自己的。",
  progress:["六張紙","誰可以進去","兩下，是人","認手","阿桃的時辰","沒有簽收的信","哪一下是她","最初的名字","哪一個是娘","退契","遲到的婚禮","真正的喜帖"].map(function(t,i){return "謎題 "+(i+1)+"・"+t}),
  done:function(f){return ["sixOk","street","q3","q4","q5","q6","pullOk","meOk","q9","q10","dawn","stuck"].map(function(k){return !!f[k]})},
  current:current5,goal:goal5,itemHints:itemHints5,
  portraits:{"阿桃":"scene_atao","桂花":"scene_guihua","石頭":"scene_shitou","阿滿":"scene_aman","秀英":"scene_xiuying","阿弟":"scene_adi","顧長生":"portrait_gu_flower","站著的人":"scene_false_mother"},
  bg:bg5,tint:function(s,f){return ""},entered:entered5,rise:function(s){return s==="shop"&&!S.flags.dawn&&!S.flags.q2?Math.max(0,picPos(50,95).y/100*$("phone").clientHeight-$("inventory").offsetTop):s==="bhall"||s==="bboat"?Math.max(0,picPos(50,91).y/100*$("phone").clientHeight-$("inventory").offsetTop):0},
  sceneItems:items5,hotspots:hotspots5,
  viewAlias:function(v,f){
    if(v==="c5door"&&(f.at==="d1"&&(f.d1open||f.q3)||f.at==="tao"&&f.taoOn))return "dopen5";
    if(v==="c5room")return "rm5_"+(f.look||"rice");
    if(v==="c5me")return f.hold===2||f.meOk?"me2_5":"c5me";
    if(v==="c5rit"&&f.rs===6)return "rdoor5";
    return v;
  },
  /* 重新打開遊戲時，接回演到一半的地方 */
  resume:function(f){
    var tn=f.tn5||{},rs=f.rs||0;
    /* 拿到一半就關掉的東西，補回手上 */
    [["lantern5",f.sixOk&&!f.dawn],["roster5",f.asked&&!f.join],["slip5",f.sSlip&&!f.four6],["hairpin5",f.pin&&!f.pinOk],["charcoal5",f.coal&&!f.rubOk]].forEach(function(a){if(a[1]&&!has(a[0]))give(a[0])});
    if(!f.sixSeen&&!f.sixOk&&!has("candy5")){open5();return}
    if(f.sixLit&&!f.sixOk){say(tale5("ans1"),function(){f.sixOk=true;out5();pick5("lantern5",50,60,q2_5)});return}
    if(f.sixOk&&!f.q2){out5();q2_5();return}
    if((tn.no||0)>=2&&!f.street){noDone5();return}
    if(f.knotOk&&!f.respOk&&S.view==="c5no"){f.resp=false;respGo5();return}
    if(f.q6&&!f.seven&&S.view==="c5di"){diEnd5();return}
    if(f.rubOk&&!f.meOk&&!f.rubEnd&&!f.hold&&S.view!=="c5me"){rubEnd5();return}
    if(f.q3&&f.q4&&f.q5&&f.q6&&!f.seven){out5();checkSeven5();return}
    if(f.roadIn&&!f.pullOk&&!S.view){pullGo5();return}
    if(f.pullOk&&S.scene==="broad"){S.view=null;go5("briver");return}
    if((tn.me||0)>=3&&!f.meOk){meDone5();return}
    if(f.meOk&&S.scene==="bboat"){S.view=null;setPov("wanyue");go5("briver");return}
    if(S.scene==="boff"&&!f.offIn){office5();return}
    if((f.wl||0)>=100&&!f.wallOk){wallOpen5();return}
    if(f.strike&&(f[STRK5[f.strike].k]||0)>=100){strDone5(f.strike);return}
    if(f.witDel&&!f.q10){strDone5("wit");return}
    if(S.view==="c5seal"){S.view="c5card";S.history=[{scene:"bhall",view:null}];showCloseup("c5card");renderHotspots();return}
    if(f.ey&&f.ey.join("")==="1111"&&!f.eyes){f.eyes=true;out5();return}
    if(f.bye===2&&!f.dawn){byeEnd5();return}
    if(f.stuck){if(!has("candy5")){end5();return}if(S.view){S.view=null;go5("shop")}return}
    if(rs>=3&&S.pov!=="wanyue")setPov("wanyue");
    if(rs===4)dayAsk5();
    if(rs===1&&(f.dry||0)>=100)ritNext5(tale5("dry"));
    else if(rs===2&&(tn.grm||0)>=3)ritNext5(tale5("groom"));
    else if(rs===3&&(tn.brd||0)>=3)ritNext5(tale5("bride"));
    else if(!rs&&(f.gt||0)>=Math.PI*6)ritNext5(tale5("mill"));
  },
  over:{c5clock:function(f){return !!f.q5},c5crad:function(f){return !!f.rubOk}},
  views:{
    dopen5:{art:"cu_book_door_open"},me2_5:{art:"cu_write_together"},rdoor5:{art:"cu_shop_door"},
    rm5_rice:{art:"cu_room_rice"},rm5_tea:{art:"cu_room_tea"},rm5_smith:{art:"cu_room_smith"},rm5_tailor:{art:"cu_room_tailor"},rm5_tofu:{art:"cu_room_tofu"},
    c5six:{art:"cu_desk",html:sixView5,mount:sixMount5},c5wit:{art:"cu_ledger",html:witView5,mount:witMount5},c5in:{art:"cu_ledger",html:inView5,mount:inMount5},
    c5knot:{art:"cu_wrists",html:knotView5,mount:knotMount5},c5no:{art:"cu_brush_two",html:noView5,mount:noMount5},
    c5stall:{art:"cu_tofu_stall_up",html:stallView5,mount:stallMount5},c5clock:{art:"cu_book_clock",html:clockView5,mount:clockMount5},
    c5door:{art:"cu_book_door",html:doorView5,mount:doorMount5},c5room:{art:"cu_room_rice",html:function(){return ""}},
    c5four:{art:"bg_book_street_mid",html:fourView5,mount:fourMount5},c5di:{art:"cu_book_door_open",html:diView5,mount:diMount5},c5bag:{art:"cu_slip_table",html:bagView5,mount:bagMount5},c5table:{art:"cu_slip_table",html:tableView5,mount:tableMount5},
    c5pull:{art:"cu_wrists",html:pullView5,mount:pullMount5},c5crad:{art:"cu_cradle_bottom",html:cradView5,mount:cradMount5},c5me:{art:"cu_write_alone",html:meView5,mount:meMount5},
    c5pen:{art:"cu_false_pen",html:penView5,mount:penMount5},c5wall:{art:"cu_paper_wall",html:wallView5,mount:wallMount5},
    c5card:{art:"cu_card_back",html:cardView5,mount:cardMount5},c5good:{art:"story_leave_together",html:goodView5,mount:goodMount5},c5seal:{art:"cu_seal_hands",html:function(){return ""}},c5cal:{art:"cu_desk",html:calView5,mount:calMount5},c5eyes:{art:"cu_wedding_dolls",html:eyesView5,mount:eyesMount5},
    c5rit:{art:"cu_card_back",html:ritView5,mount:ritMount5}
  },
  start:function(skip){
    S.pov="jingxing";kn5=0;clearTimeout(knT5);S.scene="shop";
    if(skip){go5("shop");return}
    go5("shop");open5();
  }
};
/* 立繪跟著劇情換：左手變成紙、母親的手變回來 */
Object.defineProperty(CHAPTERS[5].portraits,"蘇挽月",{get:function(){return S.flags.gone5?"portrait_wanyue":"portrait_wanyue_paper"}});
Object.defineProperty(CHAPTERS[5].portraits,"沈青蘅",{get:function(){return S.flags.q10?"portrait_qing_free":"portrait_qing_book"}});

/* ---------------- 測試捷徑（網址加 #test） ---------------- */
var CH5_STEPS=[["sixSeen","sixLit","sixRow","sixOk","q2"],["witOk","asked","inOk","knotOk","resp","respOk","noOk","street","in_st"],["d1on","d1open","q3","stall"],["fourOn","swapped","q4"],["taoOn","q5"],["di1","bag","sBook","sSeek","sSlip","four6","q6"],["in_ph","pin","stove","seven","roadIn","turned","pullOk"],["boatIn","crSeen","shirtOff","flip","coal","tried","oil","rubOk","meOk"],["offIn","fmOn","pinOk","q9","wallOk"],["card5","join","sealOff","nameDel","witDel","q10"],["calOk","letOk","guests","eyes","called","dawn","gone5"],["doorOk","stuck"]];
function jumpCh5(n,scene,inv,pov,extra){
  startChapter(5,true);var f=S.flags;
  CH5_STEPS.slice(0,n).forEach(function(a){a.forEach(function(k){f[k]=true})});
  S.inv=inv||{};if(extra)extra(f);S.history=[];setPov(pov||"wanyue");renderInv();renderProgress();go5(scene);
}
var R5={roster5:1,lantern5:1,candy5:1};
function inv5(o){return Object.assign({},R5,o||{})}
var CH5_JUMPS=[
  ["第五章・開頭",function(){startChapter(5)}],
  ["第五章・題1 六張紙",function(){jumpCh5(0,"shop",{candy5:1},"jingxing")}],
  ["題2 誰可以進去",function(){jumpCh5(1,"shop",{candy5:1,lantern5:1})}],
  ["題2 何人入帳",function(){jumpCh5(1,"shop",inv5(),"wanyue",function(f){f.witOk=f.asked=f.doc_d5rite=f.doc_d5wit=true;f.told={rite:1,wit:1}})}],
  ["題2 寫不替",function(){jumpCh5(1,"shop",inv5(),"wanyue",function(f){f.witOk=f.asked=f.doc_d5rite=f.doc_d5wit=f.inOk=f.knotOk=f.resp=f.respOk=true;f.told={rite:1,wit:1}});view5("c5no")}],
  ["題3 兩下，是人",function(){jumpCh5(2,"bst",inv5())}],
  ["題4 認手",function(){jumpCh5(3,"bmid",inv5())}],
  ["題5 阿桃的時辰",function(){jumpCh5(4,"bst",inv5())}],
  ["題6 沒有簽收的信",function(){jumpCh5(5,"bmid",inv5())}],
  ["紙藥鋪",function(){jumpCh5(5,"bph",inv5())}],
  ["往渡口（簪子還沒拿）",function(){jumpCh5(6,"bmid",inv5(),"jingxing",function(f){f.seven=true})}],
  ["題7 哪一下是她",function(){jumpCh5(6,"bmid",inv5({hairpin5:1}),"jingxing",function(f){f.in_ph=f.pin=f.stove=f.seven=true})}],
  ["題8 最初的名字",function(){jumpCh5(7,"bboat",inv5({hairpin5:1}),"jingxing",function(f){f.boatIn=true})}],
  ["題8 兩雙手",function(){jumpCh5(7,"bboat",inv5({hairpin5:1}),"jingxing",function(f){f.boatIn=f.crSeen=f.shirtOff=f.flip=f.coal=f.tried=f.oil=f.rubOk=f.doc_d5deck=true});view5("c5me")}],
  ["題9 哪一個是娘",function(){jumpCh5(8,"boff",inv5({hairpin5:1}))}],
  ["題10 退契",function(){jumpCh5(9,"bhall",inv5())}],
  ["題11 遲到的婚禮",function(){jumpCh5(10,"bhall",{lantern5:1,candy5:1})}],
  ["題11 對拜",function(){jumpCh5(10,"bhall",{lantern5:1,candy5:1},"wanyue",function(f){f.calOk=f.letOk=f.guests=f.eyes=f.called=true})}],
  ["題12 真正的喜帖",function(){jumpCh5(11,"shop",{candy5:1},"jingxing")}],
  ["第五章・結尾",function(){jumpCh5(12,"shop",{candy5:1});end5()}]
];
