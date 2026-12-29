"use strict";
/* ================= 標題、章節解鎖、測試入口 ================= */
function chapterOpen(n){return n===1||TEST||!!SAVE.cleared[n-1]}
function renderTitle(){
  var p=SAVE.point,r=$("resumeBtn");
  r.hidden=!(p&&CHAPTERS[p.chapter]);
  if(!r.hidden)r.textContent="繼續"+CHAPTERS[p.chapter].label.slice(0,3);
  [2,3,4,5].forEach(function(n){$("startCh"+n).disabled=!chapterOpen(n)});
  $("titleFoot").innerHTML=(chapterOpen(5)?"":"完成前一章，才會打開下一章")+
    "<br>建議開聲音玩"+
    (saveOk?"<br>進度會自動存在這個瀏覽器":"<br>這個瀏覽器目前無法存檔，關掉就會重來");
}
function goTitle(){
  autosave();stopAmbient();clearLook();
  S=null;hideCloseup();updateBack();
  $("phone").className="phone";
  ["endScreen","topbar","inventory","hintBtn","shopScreen","portrait","blackScreen","modal","invTag"].forEach(function(id){$(id).hidden=true});
  dlgEl.hidden=true;hotEl.innerHTML="";$("sceneItems").innerHTML="";sceneEl.style.backgroundImage="";
  $("titleScreen").hidden=false;renderTitle();
}
/* 重新開始會蓋掉目前進度，先問一次 */
function askStart(n){
  if(!chapterOpen(n))return;
  var pts=Object.keys(SAVE.checks[n]||{});
  if(!SAVE.point&&!pts.length){startChapter(n);return}
  openModal(modalHead(pts.length?"從哪裡開始？":"從頭開始？",(SAVE.point?"目前的進度會被蓋掉。":"")+"金幣與已完成的章節會保留。")+
    '<button class="choice-btn" id="askYes">從'+CHAPTERS[n].label+"開頭玩</button>"+
    pts.map(function(k,i){return '<button class="choice-btn" data-pt="'+i+'">從'+k+"開始</button>"}).join("")+
    '<button class="choice-btn paper-strip" id="askNo">先不要</button>');
  $("askYes").addEventListener("click",function(){clickSnd();closeModal();startChapter(n)});
  pts.forEach(function(k,i){$("modalCard").querySelector('[data-pt="'+i+'"]').addEventListener("click",function(){clickSnd();closeModal();loadPoint(n,k)})});
  $("askNo").addEventListener("click",function(){clickSnd();closeModal()});
}
$("resumeBtn").addEventListener("click",function(){audio();clickSnd();resumeSave()});
[1,2,3,4,5].forEach(function(n){$("startCh"+n).addEventListener("click",function(){audio();clickSnd();askStart(n)})});
$("endNext").addEventListener("click",function(){clickSnd();startChapter(S.chapter+1)});
$("endReplay").addEventListener("click",function(){clickSnd();startChapter(S.chapter)});
$("endHome").addEventListener("click",function(){clickSnd();goTitle()});

/* ---- 測試入口：網址加 #test，或標題連點遊戲名稱七下 ---- */
(function(){
  var n=0,t=0;
  document.querySelector(".game-title").addEventListener("click",function(){
    var now=Date.now();n=now-t<900?n+1:1;t=now;
    if(n>=7){location.hash=TEST?"":"#test";location.reload()}
  });
})();
window.addEventListener("hashchange",function(){location.reload()});
/* 第一章測試入口：把前面該有的狀態補齊再跳過去 */
function jump1(scene,keys,inv){
  startChapter(1,true);
  ["clockDone","clockSeen","streetIn","hallIn","masterIn","courtyardSeen","matchesTaken","lanternOpen","candleTaken","candlePlaced","matchesOut","standLit","candleGot"].concat(keys).forEach(function(k){S.flags[k]=true});
  Object.keys(inv).forEach(function(k){S.inv[k]=inv[k]});renderInv();go1(scene);
}
var JUMPS=[
  ["第一章・開頭",function(){startChapter(1)}],
  ["第一章・櫃檯後面",function(){startChapter(1,true)}],
  ["第一章・燭台（火柴、白燭在身）",function(){startChapter(1,true);S.flags.matchesTaken=S.flags.lanternOpen=S.flags.candleTaken=true;S.inv.matches=S.inv.candle=1;renderInv();renderHotspots()}],
  ["第一章・靈堂（白燭在身）",function(){jump1("hall",["doc_notice"],{candleLit:1})}],
  ["第一章・閣樓（紙臉在身）",function(){jump1("attic",["doc_notice","doc_diary","doc_news","doc_bill","doc_manual","cabOpen","faceTaken"],{candleLit:1,paperFace:1})}],
  ["第一章・天井（紅糖、麻繩在身）",function(){jump1("courtyard",["doc_notice","doc_diary","doc_news","doc_bill","cabOpen","faceTaken","atticLit","clothOff","facePut","headTurned","ropeTaken","sugarDone","sugarTaken"],{candleLit:1,sugar:1,rope:1})}],
  ["第一章・內房（銅鏡前）",function(){jump1("bride",["doc_notice","incenseDone","incenseOpen","copperKeyTaken","innerSeen","innerUnlocked"],{candleLit:1})}],
  ["第一章・神龕前（都齊了）",function(){jump1("courtyard",["doc_notice","doc_diary","doc_news","doc_bill","doc_letter","cabOpen","faceTaken","atticLit","clothOff","facePut","headTurned","ropeTaken","sugarDone","sugarTaken","incenseDone","incenseOpen","copperKeyTaken","innerSeen","innerUnlocked","brideIn","brideSeen","mirrorIntro","mirrorWiped","mirrorDone","boxOut","boxOpen","shrineSeen","knotDone","childDone","childCoinTaken","bambooTaken","poleOut","joinOver","joinTight","bambooJoined","wellDone","wellCoinsTaken","trapDone","trapOpen","shrineKeyTaken"],{shrineKey:1})}]
].concat(CH2_JUMPS,CH3_JUMPS,CH4_JUMPS,CH5_JUMPS);
if(TEST){
  $("testPanel").hidden=false;$("testPanel").classList.add("test");
  JUMPS.forEach(function(j){
    var b=document.createElement("button");b.className="dev-btn";b.textContent=j[0];
    b.addEventListener("click",function(){audio();clickSnd();clearLook();j[1]();renderProgress()});
    $("jumpBtns").appendChild(b);
  });
}
function wireToggle(id,fn){
  var el=$(id);
  el.addEventListener("click",function(){
    var on=el.getAttribute("aria-checked")!=="true";
    el.setAttribute("aria-checked",String(on));fn(on);
  });
}
wireToggle("tglSound",function(on){soundOn=on;if(!on)stopAmbient();else if(S)startAmbient()});
wireToggle("tglScare",function(on){scareOn=on});
renderTitle();
/* 新圖探查完再重畫一次目前畫面 */
probeArt(function(){if(S&&isIdle()){setSceneBg();if(S.view)showCloseup(S.view);renderHotspots()}});
