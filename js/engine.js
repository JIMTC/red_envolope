"use strict";
/* ================= 存檔 =================
   一個自動存檔。每 0.5 秒檢查一次，只在沒有對話、動畫或視窗時記錄，
   所以每解完一題、每拿一件道具都會存，重新整理後不會卡在半途。 */
var TEST=location.hash==="#test",SAVE_KEY=window.NIGHT_KEY||(TEST?"shengji_test_v1":"shengji_save_v1"),saveOk=true;
var SAVE=(function(){
  var d={v:1,gold:0,cleared:{},point:null,checks:{}};
  try{
    var s=JSON.parse(localStorage.getItem(SAVE_KEY)||"null");
    if(s&&s.v===1){d.gold=s.gold>0?Math.floor(s.gold):0;d.cleared=s.cleared||{};d.point=s.point||null;d.checks=s.checks||{};
      /* 第一章改版，舊版進度接不上：清掉，已解鎖的章節保留 */
      if(d.point&&d.point.chapter===1&&!(d.point.flags||{}).r3)d.point=null;
      /* 第二章改版（2026-12-26），同上 */
      if(d.point&&d.point.chapter===2&&!(d.point.flags||{}).r4)d.point=null;
      /* 第三章改版（2026-12-27），同上 */
      if(d.point&&d.point.chapter===3&&!(d.point.flags||{}).r5)d.point=null;
      if(d.point&&d.point.chapter===4&&!(d.point.flags||{}).r6)d.point=null}
    localStorage.setItem(SAVE_KEY+"_probe","1");localStorage.removeItem(SAVE_KEY+"_probe");
  }catch(e){saveOk=false}
  return d;
})();
function writeSave(){try{localStorage.setItem(SAVE_KEY,JSON.stringify(SAVE));saveOk=true}catch(e){saveOk=false}}
var SAVE_FIELDS=["chapter","scene","view","history","inv","selected","flags","coins","pov","hintLevel","itemHintSeen","hintsUsed"];
function isIdle(){
  return !!(S&&S.scene&&!S.busy&&!S.ended)&&["dialogue","modal","blackScreen","shopScreen","adScreen","scare","titleScreen","endScreen"].every(function(id){return $(id).hidden});
}
var lastSaved="";
/* now：演出途中也要記住（章節的 resume 要能從這裡接回去） */
function autosave(now){
  if(now!==true&&!isIdle())return;   /* 也掛在 pagehide 等事件上，會收到事件物件 */
  var p={};SAVE_FIELDS.forEach(function(k){p[k]=S[k]});
  var j=JSON.stringify(p);if(j===lastSaved)return;
  lastSaved=j;p=JSON.parse(j);p.elapsed=S.elapsed+Date.now()-S.startTime;
  SAVE.point=p;writeSave();
}
/* 不可逆的選擇前另留一份，標題重玩該章時可以從這裡開始 */
function markPoint(label){
  var p={};SAVE_FIELDS.forEach(function(k){p[k]=S[k]});p=JSON.parse(JSON.stringify(p));
  p.elapsed=S.elapsed+Date.now()-S.startTime;
  (SAVE.checks[S.chapter]=SAVE.checks[S.chapter]||{})[label]=p;writeSave();
}
function loadPoint(ch,label){var c=SAVE.checks[ch];if(!c||!c[label])return;SAVE.point=JSON.parse(JSON.stringify(c[label]));writeSave();resumeSave()}
/* 提示花了金幣就要立刻記下，不等視窗關閉 */
function saveHints(){
  var p=SAVE.point;if(!p||p.chapter!==S.chapter)return;
  ["hintLevel","itemHintSeen","hintsUsed"].forEach(function(k){p[k]=JSON.parse(JSON.stringify(S[k]))});
  writeSave();
}
setInterval(autosave,500);
window.addEventListener("pagehide",autosave);
document.addEventListener("visibilitychange",function(){if(document.hidden)autosave()});
/* 從存檔接續 */
function resumeSave(){
  var p=SAVE.point;if(!p||!CHAPTERS[p.chapter])return false;
  S=freshState(p.chapter);p=JSON.parse(JSON.stringify(p));
  SAVE_FIELDS.forEach(function(k){if(p[k]!==undefined)S[k]=p[k]});
  S.elapsed=p.elapsed||0;
  openGameUi();renderGold();renderInv();audio();startAmbient();
  setSceneBg();if(S.view)showCloseup(S.view);else hideCloseup();
  renderHotspots();renderInv();renderProgress();
  if(chap().resume)chap().resume(S.flags);
  return true;
}

/* ---------------- state ---------------- */
var ITEMS={
  invitation:{name:"紅色喜帖",red:true,doc:"invite",desc:"褪色暗紅的喜帖，紙邊潮濕。新郎寫著陸景行，新娘寫著蘇挽月。"},
  sugar:{name:"紅糖",desc:"結塊的紅糖，有淡淡甜香。蘇挽月以前買的，說扎紙人也要吃甜的。"},
  copperKey:{name:"銅鑰匙",desc:"生了銅鏽的舊鑰匙，齒口卻磨得發亮。看大小，是開內房門的。"},
  bambooShort:{name:"竹竿（兩截）",desc:"兩截舊竹竿，斷口還新。單截太短，夠不到井底。"},
  rope:{name:"麻繩",desc:"一捆麻繩，纖維粗糙。原本綁在閣樓紙人的腰上。"},
  bamboo:{name:"長竹竿",desc:"兩截舊竹竿以麻繩接長，竿身乾黃，帶井邊潮氣。長度足以探到井底。"},
  coin:{name:"銅錢",desc:"邊緣磨損的舊銅錢，正面字跡已模糊。"},
  shrineKey:{name:"神龕鑰匙",desc:"小巧的舊銅鑰匙，鑰匙柄做成喜帖形狀，邊緣有銅鏽。"},
};

/* Every prop — invitation, brown sugar, keys, coins, bamboo, letter,
   ash, scissors — is painted in the scenes' own dark ink-wash style
   (aged, dusty, muted vermilion / ochre / tarnished copper), never a
   clean vector icon. The inventory picture and the object lying in the
   scene are the same aged thing. */
var ITEM_FILES={
  invitation:"assets/base/item_invitation.png",
  sugar:"assets/base/item_sugar.png",
  copperKey:"assets/base/item_copper_key.png",
  bambooShort:"assets/base/item_bamboo_short.png",
  rope:"assets/base/item_rope.png",
  bamboo:"assets/base/item_bamboo.png",
  coin:"assets/base/item_coin.png",
  shrineKey:"assets/base/item_shrine_key.png",
};
function itemHint(k){var h=chap().itemHints;return (h&&h(k,S.flags))||ITEM_HINTS[k]}
function itemIcon(k){var s=ITEM_FILES[k];if(!s)return "";if(ART[s])s=art(s);return '<img src="'+s+'" alt="">'}

var ITEM_HINTS={
  invitation:"喜帖寫著戌時三刻開門，古鐘要撥到那個時候。之後內房的銅鏡要用喜帖邊角擦，神龕鎖孔也要放喜帖。",
  sugar:"紙人小孩只認甜的。選紅糖的圖片，再點天井角落的紙人小孩，把紅糖放進它手裡的紅包袋。",
  copperKey:"銅鑰匙開內房門。選鑰匙圖片，點天井中間的格子門靠近看鎖，再點近照裡的銅鎖。",
  bambooShort:"一截太短，要有繩子才接得起來。繩子在閣樓。都有了再點天井的竹籃。",
  rope:"天井竹籃邊有兩截竹竿。兩樣都拿到後點竹籃，斷口對齊，再用麻繩纏緊。",
  bamboo:"選長竹竿的圖片，再點水井，撈起井底兩枚銅錢。",
  coin:"活板門要三枚銅錢：紙人小孩一枚、井底兩枚。湊齊點活板門靠近，再點近照裡的錢槽。",
  shrineKey:"神龕要鑰匙和喜帖一起放，但同心結沒解開之前鎖孔露不出來。先進內房看銅鏡，再解結。",
};
var S=null;
function freshState(chapter){
  return {chapter:chapter,scene:null,view:null,history:[],inv:{},selected:null,flags:{},coins:0,pov:null,
    hintLevel:{},itemHintSeen:{},hintsUsed:0,elapsed:0,startTime:Date.now(),dialogueQueue:[],onDialogueEnd:null,busy:false};
}
/* 各章在自己的檔案裡登記：名稱、進度、提示、場景物件、熱區 */
var CHAPTERS={};
function chap(){return CHAPTERS[S.chapter]}
function has(item){return !!S.inv[item]}
/* the item lands in the inventory first; the pickup window then pops
   over the scene showing it (see openItemDetail) — no toast needed */
function give(item,count){S.inv[item]=(S.inv[item]||0)+(count||1);renderInv();pickupSnd()}
function take(item,count){S.inv[item]-=(count||1);if(S.inv[item]<=0)delete S.inv[item];if(S.selected===item)S.selected=null;renderInv()}
function toast(msg){var t=$("toast");t.textContent=msg;t.classList.add("show");clearTimeout(t._h);t._h=setTimeout(function(){t.classList.remove("show")},2200)}

/* ---------------- gold coins & shop ---------------- */
var gold=SAVE.gold||0;
function renderGold(){SAVE.gold=gold;writeSave();$("coinAmt").textContent=gold;$("shopAmt").textContent=gold}
function addGold(n){
  gold+=n;renderGold();pickupSnd();
  var pill=$("coinPill");pill.classList.remove("pulse");void pill.offsetWidth;pill.classList.add("pulse");
  toast("＋"+n+" 金幣（試玩版直接入帳）");
}
function spendGold(){
  if(gold<1)return false;
  gold-=1;renderGold();
  var pill=$("coinPill");pill.classList.remove("pulse");void pill.offsetWidth;pill.classList.add("pulse");
  return true;
}
var PACKS=[[14,"$34.00"],[30,"$68.00"],[80,"$170.00"],[190,"$340.00"],[380,"$680.00"]];
function coinPile(tier){
  var rows=[2,3,4,5,6][tier];
  var size=Math.min(36,90/(1+(rows-1)*.52),72/(1+(rows-1)*.27)),html="";
  for(var r=0;r<rows;r++){
    var n=Math.max(1,rows-r);
    for(var i=0;i<n;i++){
      var x=46-(n-1)*(size*.26)+i*size*.52+(r%2?size*.1:0)-size/2;
      var y=70-r*size*.27-size;
      var rot=((r*7+i*13)%17)-8;
      html+='<img src="assets/base/item_coin.png" alt="" style="left:'+x.toFixed(1)+'px;top:'+y.toFixed(1)+'px;width:'+size.toFixed(1)+'px;height:'+size.toFixed(1)+'px;transform:rotate('+rot+'deg)">';
    }
  }
  return html;
}
function buildShop(){
  var grid=$("shopGrid");grid.innerHTML="";
  PACKS.forEach(function(p,i){
    var b=document.createElement("button");b.className="pack";
    b.setAttribute("aria-label","購買 "+p[0]+" 金幣，"+p[1]+"（試玩版直接入帳）");
    b.innerHTML='<span class="pack-amt"><span class="coin-ico"></span>'+p[0]+"</span>"+
      '<span class="pack-pile">'+coinPile(i)+"</span>"+
      '<span class="pack-price">'+p[1]+"</span>";
    b.addEventListener("click",function(){audio();addGold(p[0])});
    grid.appendChild(b);
  });
}
$("coinPill").addEventListener("click",function(){if(S&&S.busy)return;audio();clickSnd();renderGold();$("shopScreen").hidden=false});
$("shopClose").addEventListener("click",function(){
  clickSnd();$("shopScreen").hidden=true;
  /* a hint window may be waiting under the shop — refresh its balance */
  ["itemHintCost","sceneHintCost"].forEach(function(id){
    var c=$(id);if(c)c.textContent="目前 "+gold+" 枚金幣";
  });
});
buildShop();renderGold();

/* ---------------- dialogue ---------------- */
function say(lines,onEnd){
  S.dialogueQueue=lines.slice();S.onDialogueEnd=onEnd||null;S.busy=true;
  $("phone").classList.add("dialogue-open");nextLine();
}
var PORTRAITS={"陸景行":"portrait_jingxing","蘇挽月":"portrait_wanyue","顧長生":"portrait_gu","紙人小孩":"portrait_child","紙人新娘":"portrait_bride","程硯秋":"portrait_cheng","白小滿":"portrait_bai"};
/* 短敘述和心聲的字和說出口的話不同，一眼分得出來 */
function voice(w){return !w?" telling":w.indexOf("心聲")>=0?" thinking":""}
/* 台詞格式：[說話者, 文字, 顯示時執行的函式(可省略)]。「蘇挽月（心聲）」會用蘇挽月的立繪 */
function nextLine(){
  if(!S.dialogueQueue.length){if(dlgEl.hidden)return;dlgEl.hidden=true;$("portrait").hidden=true;$("phone").classList.remove("dialogue-open");S.busy=false;var cb=S.onDialogueEnd;S.onDialogueEnd=null;if(cb)cb();return}
  var line=S.dialogueQueue.shift();
  spkEl.textContent=line[0];spkEl.hidden=!line[0];   /* 沒有名字的是短敘述 */
  dlgEl.className="dialogue"+voice(line[0]);
  spkEl.className="speaker"+(line[0]==="紙人小孩"?" ghost":/^(程硯秋|白小滿)/.test(line[0])?" guest":"");
  var who=line[0].split("（")[0],portraitSrc=art((chap().portraits||{})[who]||PORTRAITS[who]);if(/門外|門後|聲音/.test(line[0]))portraitSrc="";
  if(portraitSrc){
    var img=$("portraitImg");
    if(img.getAttribute("src")!==portraitSrc)img.src=portraitSrc;
    img.alt=line[0];
    var p=$("portrait");
    if(p.hidden){p.hidden=false;p.style.animation="none";void p.offsetWidth;p.style.animation=""}
  }else{
    $("portrait").hidden=true;
  }
  dtxtEl.textContent=line[1];dlgEl.hidden=false;
  if(typeof line[2]==="function")line[2]();
}
dlgEl.addEventListener("click",function(){clickSnd();nextLine()});
document.addEventListener("keydown",function(e){
  if(e.key!==" "&&e.key!=="Enter")return;
  if(!$("shopScreen").hidden||!$("adScreen").hidden||!$("modal").hidden)return;
  if(!$("blackScreen").hidden){e.preventDefault();if(blackLock)return;clickSnd();nextBlack()}
  else if(!dlgEl.hidden){e.preventDefault();clickSnd();nextLine()}
});

/* story narration over a scene backdrop (per reference) */
/* line: "text" or [speaker, text, sceneId] */
var blackQueue=[],blackCb=null,blackBg=null;
function makePetals(){
  var box=$("petals");if(box.childNodes.length)return;
  for(var i=0;i<9;i++){
    var p=document.createElement("span");p.className="petal";
    p.style.left=(4+Math.random()*92)+"%";
    p.style.top=(-4-Math.random()*30)+"%";
    p.style.animationDuration=(7+Math.random()*7)+"s";
    p.style.animationDelay=(-Math.random()*9)+"s";
    p.style.transform="scale("+(0.6+Math.random()*0.8)+")";
    box.appendChild(p);
  }
}
/* 敘事底圖：直接給網址，或給 ART 的 key */
var STORY_BG={town:B+"story_town.webp",dusk:"story_shop_dusk",thread:"story_thread",dawn:"story_shop_dawn",release:"story_release",sedan:"story_sedan_leave",bow:"story_bow",twenty:"story_twenty",bedside:"story_bedside",sign:"story_sign",lamps:"story_lamps",leave:"story_leave",ringman:"story_ringman",mother:"story_mother",disciples:"story_disciples",inner:B+"bg_inner_room.webp"};
Object.keys(STORY_BG1).forEach(function(k){STORY_BG[k]=STORY_BG1[k]});
/* opts：snd 顯示時的聲音、auto 幾毫秒後自動往下、lock 播完前不可點掉 */
var blackTimer=null,blackLock=false,blackOver="";
function blackSay(lines,onEnd){
  blackQueue=lines.slice();blackCb=onEnd||null;blackBg=null;
  $("storyBg").style.backgroundImage="";$("petals").hidden=false;
  makePetals();
  $("blackScreen").hidden=false;nextBlack();
}
function nextBlack(){
  clearTimeout(blackTimer);blackLock=false;
  if(!blackQueue.length){if($("blackScreen").hidden)return;$("blackScreen").hidden=true;var cb=blackCb;blackCb=null;if(cb)cb();return}
  var line=blackQueue.shift(),o;
  if(typeof line==="string")line=["",line,null];
  o=line[3]||{};
  $("storySpeaker").textContent=line[0];
  $("storySpeaker").className="speaker";
  $("storySpeaker").hidden=!line[0];
  $("blackLine").className="black-line"+voice(line[0]);
  $("blackLine").textContent=line[1];
  var bg=line[2];
  if(bg&&bg!==blackBg){
    blackBg=bg;
    var el=$("storyBg"),src=STORY_BG[bg],a=ART[src];
    el.style.backgroundImage="url('"+(a?art(src):src)+"')";
    el.className="story-bg"+(a&&a.tint?" "+a.tint:a&&!a.src&&a.fbTint?" "+a.fbTint:"");
  }else if(!bg&&blackBg!==null){
    blackBg=null;$("storyBg").style.backgroundImage="";
  }
  $("petals").hidden=!bg;
  /* 畫面上浮出來的字：[[html, x, y, 寬, 高]]，圖上座標 */
  var ov=bg&&o.over?o.over.map(function(q){var a=picPos(q[1]-q[3]/2,q[2]-q[4]/2),b=picPos(q[1]+q[3]/2,q[2]+q[4]/2);return '<div style="position:absolute;left:'+a.x+"%;top:"+a.y+"%;width:"+(b.x-a.x)+"%;height:"+(b.y-a.y)+'%">'+q[0]+"</div>"}).join(""):"";
  if(ov!==blackOver||!$("storyBg").firstChild){blackOver=ov;$("storyBg").innerHTML=ov}   /* 字沒變就不重畫，免得又淡入一次 */
  if(o.snd)o.snd();
  if(o.lock){blackLock=true;setTimeout(function(){blackLock=false},o.lock)}
  if(o.auto)blackTimer=setTimeout(nextBlack,o.auto);
}
$("blackScreen").addEventListener("click",function(){if(blackLock)return;clickSnd();nextBlack()});

/* ---------------- inventory UI ----------------
   五章統一：點一下選取，浮出放大鏡與名稱；再點一下取消；點放大鏡開道具卡。
   選取狀態跨場景保留，對話時隱藏，道具用完自動清除。 */
function renderInv(){
  var box=$("invItems");box.innerHTML="";
  var keys=Object.keys(S.inv);
  if(!keys.length)box.innerHTML='<span class="inv-empty">沒有物品</span>';
  keys.forEach(function(k){
    var it=ITEMS[k],b=document.createElement("button");
    b.className="item"+(it.red?" red-item":"")+(S.selected===k?" selected":"");
    b.setAttribute("aria-label",it.name);b.setAttribute("data-item",k);
    b.setAttribute("aria-pressed",String(S.selected===k));
    b.innerHTML=itemIcon(k)+
      (S.inv[k]>1?'<span class="count">×'+S.inv[k]+"</span>":"");
    b.addEventListener("click",function(){
      if(S.busy)return;audio();clickSnd();
      S.selected=S.selected===k?null:k;renderInv();
      /* 近照裡已經拿在手上的道具，點道具欄也算動手 */
      var ci=$("closeupItems");if(S.view&&S.selected&&isIdle()&&ci.onItem&&ci.querySelector(".pole-grip"))ci.onItem(k);
    });
    box.appendChild(b);
  });
  placeInvTag();
}
function placeInvTag(){
  var tag=$("invTag"),k=S&&S.selected;
  if(!k||!S.inv[k]){tag.hidden=true;return}
  $("invTagName").textContent=ITEMS[k].name;tag.hidden=false;
  var el=document.querySelector('[data-item="'+k+'"]'),ph=$("phone").getBoundingClientRect();
  if(!el)return;
  var r=el.getBoundingClientRect(),w=tag.offsetWidth;
  tag.style.left=Math.max(6,Math.min(ph.width-w-6,r.left-ph.left+r.width/2-w/2))+"px";
}
$("invTag").addEventListener("click",function(){
  if(!S||S.busy||!S.selected)return;audio();clickSnd();var k=S.selected,look=chap().itemLook;
  openItemDetail(k,look?{onClose:function(){look(k)}}:null);
});
$("invItems").addEventListener("scroll",placeInvTag);
var resizeTimer;
window.addEventListener("resize",function(){
  if(!S)return;renderInv();
  /* 熱區依畫面比例換算，尺寸變了要重排 */
  clearTimeout(resizeTimer);resizeTimer=setTimeout(function(){if(S&&isIdle()){setTint();var zv=S.view&&(chap().views||{})[S.view];if(zv&&zv.zoom)zoomBg(zv.zoom);renderHotspots()}},180);
});
/* 用選取的道具：比對並清掉選取 */
function useSel(k){if(S.selected!==k)return false;S.selected=null;renderInv();return true}
/* ---------------- item window & hint buttons ----------------
   Picking an item up always pops this window (per reference): the item
   is already in the inventory, the card shows its name and description,
   and the hint can be opened by watching an ad (left button) or
   spending one gold coin (right button). The glowing ✕ below the card
   closes it; only then does the pickup dialogue continue. The screens
   are built now — the real ad service and payment are wired up later:
   the ad is a placeholder countdown and coins credit directly in the
   demo shop, exactly like the shop itself. */
var AD_ICON='<svg viewBox="0 0 26 20" fill="none" aria-hidden="true"><rect x="1.5" y="1.5" width="23" height="17" rx="2.5" stroke="#bfe3ff" stroke-width="1.8"/><path d="M7 1.5v17M19 1.5v17M1.5 6h5.5M1.5 14h5.5M19 6h5.5M19 14h5.5" stroke="#bfe3ff" stroke-width="1.4"/><path d="M11 6.2 16.5 10 11 13.8Z" fill="#eaf6ff"/></svg>';
function hintButtonsHtml(prefix,label){
  label=label||"查看提示";
  return '<div class="hint-btns">'+
    '<button class="view-hint-btn" id="'+prefix+'AdBtn" aria-label="看廣告'+label+'">'+AD_ICON+label+"</button>"+
    '<button class="view-hint-btn" id="'+prefix+'CoinBtn" aria-label="花一枚金幣'+label+'">'+
      '<span class="coin-stack"><span class="coin-ico"></span><span class="coin-cost-n">1</span></span>'+label+"</button>"+
  "</div>"+
  '<span class="hint-cost" id="'+prefix+'HintCost">目前 '+gold+" 枚金幣</span>";
}
function wireHintButtons(prefix,reveal){
  var ad=$(prefix+"AdBtn"),coin=$(prefix+"CoinBtn");
  if(ad)ad.addEventListener("click",function(){audio();clickSnd();playAdPlaceholder(reveal)});
  if(coin)coin.addEventListener("click",function(){
    audio();
    if(!spendGold()){failSnd();noGoldInZone(prefix);return}
    reveal();
  });
}
/* not enough coins: say so inside the card and offer the shop, which
   opens over the card — closing the shop returns to this same window,
   so a pickup dialogue waiting behind it is never lost */
function noGoldInZone(prefix){
  var c=$(prefix+"HintCost");if(!c)return;
  c.innerHTML="金幣不足（目前 "+gold+' 枚）<button class="hint-shop-btn" id="'+prefix+'ShopBtn">去買金幣</button>';
  $(prefix+"ShopBtn").addEventListener("click",function(){
    clickSnd();renderGold();$("shopScreen").hidden=false;
  });
}
var adPlaying=false;
function playAdPlaceholder(done){
  if(adPlaying)return;adPlaying=true;
  var scr=$("adScreen"),n=3;
  $("adCount").textContent=n;scr.hidden=false;
  var iv=setInterval(function(){
    n--;
    if(n<=0){clearInterval(iv);scr.hidden=true;adPlaying=false;if(done)done()}
    else{$("adCount").textContent=n;clickSnd()}
  },900);
}
/* opts.pickup: just picked up (✕ runs opts.onClose);
   opts.count: how many were picked up at once (the well coins) */
function openItemDetail(k,opts){
  opts=opts||{};
  var it=ITEMS[k],seen=!!S.itemHintSeen[k];
  openModal(
    '<div class="item-card">'+
      '<div class="item-head"><div class="item-orb'+(it.red?" red-orb":"")+'">'+itemIcon(k)+
        (opts.count>1?'<span class="item-count">×'+opts.count+"</span>":"")+"</div>"+
      '<div><h3 class="item-name">'+it.name+'</h3><p class="item-desc">'+it.desc+"</p>"+(it.doc&&!opts.pickup?'<button class="hint-shop-btn" id="itemDocBtn">展開來看</button>':"")+"</div></div>"+
      '<div class="hint-zone" id="itemHintZone">'+
        (seen?'<div class="hint-text">'+itemHint(k)+"</div>":hintButtonsHtml("item"))+
      "</div>"+
      (seen?"":'<p class="hint-note" id="itemHintNote">提示透過觀看廣告或消耗金幣獲得</p>')+
    "</div>"+
    '<button class="card-x" id="mClose" aria-label="關閉道具視窗">✕</button>',true);
  $("mClose").addEventListener("click",function(){
    clickSnd();closeModal();if(opts.onClose)opts.onClose();
  });
  if($("itemDocBtn"))$("itemDocBtn").addEventListener("click",function(){clickSnd();if(it.open)it.open();else openDoc(it.doc)});
  if(!seen)wireHintButtons("item",function(){
    S.itemHintSeen[k]=true;S.hintsUsed++;saveHints();successSnd();
    $("itemHintZone").innerHTML='<div class="hint-text">'+itemHint(k)+"</div>";
    var note=$("itemHintNote");if(note)note.remove();
  });
}

/* ---------------- scenes & hotspots ---------------- */
/* backgrounds are the clean versions: pickable items are NOT baked in,
   they are drawn by renderSceneItems() and removed once picked up */
var SCENES={
  shop:{img:"assets/base/bg_shop.webp",name:"紙紮店前鋪"},
  courtyard:{img:"assets/base/bg_courtyard.webp",name:"後宅天井"},
  bride:{img:"assets/base/bg_inner_room.webp",name:"後宅內房"}
};
/* props as they lie in the scene, painted to match it */
var SCENE_ITEM_ART={
  invitation:'<img src="assets/base/scene_invitation.png" alt="">',
  sugar:'<img src="assets/base/scene_sugar.png" alt="">',
  bamboo:'<img src="assets/base/scene_bamboo.png" alt="">',
  ash:'<img src="assets/base/scene_ash.png" alt="">',
  coin:'<img src="assets/base/scene_coin.png" alt="">',
  coinPair:'<span class="coin-pair"><img src="assets/base/scene_coin.png" alt=""><img class="second" src="assets/base/scene_coin.png" alt=""></span>',
  scissors:'<img src="assets/base/scene_scissors.png" alt="">',
  copperKey:'<img src="assets/base/scene_copper_key.png" alt="">',
  shrineKey:'<img src="assets/base/scene_shrine_key.png" alt="">',
  trapdoor:'<img src="assets/base/scene_trapdoor.png" alt="">',
  trapdoorOpen:'<img src="assets/base/scene_trapdoor_open.png" alt="">'
};
function renderSceneItems(){
  var box=$("sceneItems");if(!box)return;
  box.innerHTML=S?chap().sceneItems(S.flags):"";
}
function sceneItem(html,left,top,width,height,cls){
  return '<div class="scene-item'+(cls?" "+cls:"")+'" style="left:'+left+'%;top:'+top+'%;width:'+width+'%;height:'+height+'%">'+html+"</div>";
}
/* ---- navigation ----
   No arrows, and no mere zoom. Which objects get a close-up is judged by
   what the player does there:
   - Approach close-up (whole picture swaps to a dedicated close-up image,
     never a crop or zoom of the wide scene): locks and containers the
     player opens and takes things out of — the inner-door padlock, the
     shrine padlock, the incense burner's base compartment, the coin-slot
     trapdoor — and hand-worked mechanisms that need the object in front
     of the player: the antique wall clock (drag its iron hands; no
     digital readout, no buttons) and the three incense sticks (lit in
     the close-up picture itself, wooden 天/地/人 tags on the rim).
     Inside the close-up the player taps the lock / slot / item;
     using a key plays the hand-insert-and-turn animation, and whatever
     the opened container holds is tapped to pick it up into the inventory.
     Every tap-to-interact screen is painted in the scenes' own style —
     aged paper, dark wood, tarnished copper — never a modern panel.
   - Direct events in the wide scene (no close-up): observation dialogue
     (paper-figure rack, counter, wedding bed, paper bride, dresser),
     hand puzzles worked on the spot (paper child, well,
     seals, craft table, red thread, her own hand) with the use animation
     playing at the object itself.
   - Plain-sight pickups (tap = pick up at once, item leaves the scene):
     red paper on the floor, brown sugar, bamboo pole, ash, scissors.
   The back key at the top-left returns to the previous view or scene.
   Moving between rooms is done by tapping the door drawn in the scene.
   Once the inner-door lock is open it drops out of the back history:
   returning from the inner room goes straight to the courtyard scene,
   never back to the lock close-up. */
var CLOSEUPS={
  clock:{img:"assets/base/cu_clock.webp"},
  incense:{img:"assets/base/cu_incense.webp"},
  trap:{img:"assets/base/cu_trapdoor.webp"},
  innerLock:{img:"assets/base/cu_inner_lock.webp"},
  shrine:{img:"assets/base/cu_shrine_closed.webp"},
  shrineOpen:{img:"assets/base/cu_shrine_open.webp"}
};
function setSceneBg(){
  var sc=SCENES[S.scene],src=chap().bg?chap().bg(S.scene,S.flags):null;
  sceneEl.style.backgroundImage="url('"+(src||sc.img)+"')";
  setTint();ambScene();
}
/* 時段色調與目前視角（對話框邊色）都掛在 phone 上 */
function setTint(){
  var t=chap().tint?chap().tint(S.scene,S.flags):"";
  $("phone").className="phone"+(t?" "+t:"")+(S.pov?" pov-"+S.pov:"")+($("phone").classList.contains("dialogue-open")?" dialogue-open":"");
}
function setPov(p){S.pov=p;setTint()}
function showCloseup(viewId){
  if(chap().viewAlias)viewId=chap().viewAlias(viewId,S.flags);
  var v=(chap().views||{})[viewId],cfg=v||CLOSEUPS[viewId],bg=$("closeupBg"),src=cfg.art?art(cfg.art):cfg.img;
  bg.style.backgroundImage="url('"+src+"')";
  bg.style.backgroundSize=cfg.size||"cover";
  bg.style.backgroundPosition=cfg.pos||"center";bg.style.transform="";bg.classList.remove("lean","flip3");$("closeupItems").style.transform="";
  if(cfg.art&&!artReady(cfg.art)&&cfg.crop){
    /* 暫代圖：把既有大圖的一小塊放大到畫面指定位置 */
    var W=$("phone").clientWidth,H=$("phone").clientHeight,w=cfg.crop.k*W,h=w*16/9;
    bg.style.backgroundSize=w+"px "+h+"px";
    bg.style.backgroundPosition=(.5*W-cfg.crop.x*w)+"px "+(cfg.crop.ty*H-cfg.crop.y*h)+"px";
  }
  if(cfg.zoom)zoomBg(cfg.zoom);
  bg.style.animation="none";void bg.offsetWidth;bg.style.animation="";
  $("closeup").hidden=false;
  $("useAnim").innerHTML="";
}
/* 大場景的一角放大當近照：圖片的 (x,y)% 對到畫面中線、高度 ty% 的位置，圖寬是畫面的 k 倍 */
function zoomBg(z){
  var W=$("phone").clientWidth,H=$("phone").clientHeight,w=z.k*W,h=w*16/9,bg=$("closeupBg");
  bg.style.backgroundSize=w+"px "+h+"px";
  bg.style.backgroundPosition=(W/2-z.x/100*w)+"px "+(z.ty/100*H-z.y/100*h)+"px";
}
function hideCloseup(){
  $("closeup").hidden=true;
  $("closeupItems").innerHTML="";
  $("useAnim").innerHTML="";
}
function updateBack(){
  $("backBtn").hidden=!(S&&S.history&&S.history.length);
}
function pushHistory(){
  S.history.push({scene:S.scene,view:S.view});
}
function enterCloseup(viewId){
  if(S.view===viewId)return;
  pushHistory();
  S.view=viewId;
  showCloseup(viewId);
  renderHotspots();
}
function goBack(){
  if(!S||S.busy||!S.history.length)return;
  var prev=S.history.pop();
  /* the inner-door lock is already open: never return to its close-up,
     go straight back to the courtyard scene */
  if(prev.view==="innerLock"&&S.flags.innerUnlocked)prev.view=null;
  S.view=prev.view;
  if(prev.scene!==S.scene){if(chap().moved)chap().moved(S.scene,prev.scene);S.scene=prev.scene;setSceneBg()}
  if(prev.view)showCloseup(prev.view);else hideCloseup();
  renderHotspots();updateObjective();
  if(chap().entered)chap().entered();
}
$("backBtn").addEventListener("click",function(){
  if(!isIdle())return;   /* 對話和演出播放時不換場景 */
  audio();clickSnd();goBack();
});
function goScene(id,push){
  if(chap().moved&&S.scene&&S.scene!==id)chap().moved(S.scene,id);
  if(push&&S.scene&&S.scene!==id)pushHistory();
  S.scene=id;S.view=null;hideCloseup();
  setSceneBg();
  renderHotspots();updateObjective();
  if(chap().entered)chap().entered();
}
function hotspot(x,y,label,fn,w,h){
  var b=document.createElement("button");
  b.className="hotspot";
  b.style.left=x+"%";b.style.top=y+"%";
  b.style.width=(w||20)+"%";b.style.height=(h||14)+"%";
  b.setAttribute("aria-label",label);
  b.addEventListener("click",function(e){if(S.busy)return;audio();clickSnd();fn(e)});
  hotEl.appendChild(b);
}
/* wide scene: tapping an approach object swaps in its close-up picture */
function closeupHotspot(x,y,label,viewId,w,h){
  hotspot(x,y,label,function(){enterCloseup(viewId)},w,h);
}
/* inside a close-up, coordinates are the close-up picture's own */
function detailHotspot(x,y,label,fn,w,h){
  hotspot(x,y,label,fn,w||40,h||26);
}
function closeupItem(html,left,top,width,height){
  return '<div class="closeup-item" style="left:'+left+'%;top:'+top+'%;width:'+width+'%;height:'+height+'%">'+html+"</div>";
}
/* the shrine's aged copper padlock, painted to match the carved doors;
   the shackle is its own piece so it can pop open in the animation */
function padlockSvg(){
  return '<svg viewBox="0 0 120 150" aria-hidden="true">'+
    '<path class="padlock-shackle" d="M34 66 V44 a26 26 0 0 1 52 0 V66" fill="none" stroke="#5f4a2e" stroke-width="13" stroke-linecap="round"/>'+
    '<path d="M34 66 V44 a26 26 0 0 1 52 0 V66" fill="none" stroke="#8a6d42" stroke-width="4" stroke-linecap="round" opacity=".55"/>'+
    '<rect x="16" y="60" width="88" height="80" rx="15" fill="#54402a"/>'+
    '<rect x="16" y="60" width="88" height="80" rx="15" fill="none" stroke="#3d2c1c" stroke-width="3"/>'+
    '<ellipse cx="42" cy="84" rx="17" ry="11" fill="#7d6440" opacity=".5"/><ellipse cx="34" cy="118" rx="13" ry="9" fill="#2e2114" opacity=".55"/><path d="M28 66 l7 68 M92 68 l-6 64 M48 62 l3 74" stroke="#2e2114" stroke-width="2" opacity=".35"/>'+
    '<ellipse cx="82" cy="122" rx="15" ry="10" fill="#4e6b5a" opacity=".4"/>'+
    '<ellipse cx="88" cy="76" rx="9" ry="6" fill="#4e6b5a" opacity=".35"/>'+
    '<circle cx="60" cy="100" r="26" fill="none" stroke="#7d6440" stroke-width="2.5" opacity=".65"/>'+
    '<circle cx="60" cy="94" r="8.5" fill="#170e05"/>'+
    '<path d="M54 98 h12 l4 24 h-20 Z" fill="#170e05"/>'+
    '<circle cx="27" cy="71" r="3.4" fill="#3d2c1c"/><circle cx="93" cy="71" r="3.4" fill="#3d2c1c"/>'+
    '<circle cx="27" cy="129" r="3.4" fill="#3d2c1c"/><circle cx="93" cy="129" r="3.4" fill="#3d2c1c"/>'+
    '<path d="M60 140 v14 M52 148 q8 7 16 0" stroke="#8f2a2e" stroke-width="4" fill="none" stroke-linecap="round"/>'+
  "</svg>";
}
/* the antique clock's face: hand-painted Chinese numerals and black iron
   hands over the blank dial of the close-up picture. No digits, no
   buttons — the player drags the hands themselves. */
var CLOCK_NUMERALS=["十二","一","二","三","四","五","六","七","八","九","十","十一"];
function clockAngles(){
  var f=S.flags,h=(f.clockH==null?6:f.clockH),m=(f.clockM==null?6:f.clockM);
  return {h:h,m:m,hourDeg:(h%12)*30+m*2.5,minDeg:m*30};
}
function clockDialHtml(){
  var a=clockAngles(),ticks="",nums="",i,ang,x,y;
  for(i=0;i<60;i++){
    ang=i*6*Math.PI/180;
    var r1=i%5===0?168:178,r2=190;
    ticks+='<line x1="'+(200+Math.sin(ang)*r1).toFixed(1)+'" y1="'+(200-Math.cos(ang)*r1).toFixed(1)+
      '" x2="'+(200+Math.sin(ang)*r2).toFixed(1)+'" y2="'+(200-Math.cos(ang)*r2).toFixed(1)+
      '" stroke="#4a3826" stroke-width="'+(i%5===0?3.4:1.6)+'" opacity="'+(i%5===0?.75:.45)+'"/>';
  }
  for(i=0;i<12;i++){
    ang=i*30*Math.PI/180;
    x=200+Math.sin(ang)*138;y=200-Math.cos(ang)*138;
    nums+='<text class="numeral" x="'+x.toFixed(1)+'" y="'+y.toFixed(1)+'" font-size="'+(CLOCK_NUMERALS[i].length>1?27:34)+
      '" text-anchor="middle" dominant-baseline="central" transform="rotate('+((i%3-1)*2.4)+' '+x.toFixed(1)+' '+y.toFixed(1)+')">'+CLOCK_NUMERALS[i]+"</text>";
  }
  function hand(len,wid,deg,cls){
    return '<g class="hand '+cls+'" transform="rotate('+deg+' 200 200)">'+
      '<path d="M200 '+(200-len)+' L'+(200+wid)+' '+(200-len*.42)+' L'+(200+wid*.42)+' 200 L'+(200+wid*.8)+' '+(200+34)+
      ' L'+(200-wid*.8)+' '+(200+34)+' L'+(200-wid*.42)+' 200 L'+(200-wid)+' '+(200-len*.42)+' Z" fill="#211710" stroke="#0d0805" stroke-width="1.6"/>'+
      '<circle cx="200" cy="'+(200-len*.62)+'" r="'+(wid*.72)+'" fill="none" stroke="#211710" stroke-width="3.4"/>'+
    "</g>";
  }
  return '<div class="clock-dial" id="clockDial" tabindex="0" role="slider" aria-label="古掛鐘，用手撥時針和分針">'+
    '<svg viewBox="0 0 400 400" aria-hidden="true">'+ticks+nums+
      hand(104,13,a.hourDeg,"hour-hand")+hand(156,9.5,a.minDeg,"minute-hand")+
      '<circle cx="200" cy="200" r="13" fill="#8a6d42" stroke="#3d2c1c" stroke-width="2.5"/>'+
      '<circle cx="200" cy="200" r="4.5" fill="#2a1c0f"/>'+
    "</svg></div>";
}
/* the three sticks in the incense close-up picture: tip positions in %,
   the wooden tag each stick carries (left 地, middle 天, right 人) */
var INCENSE_STICKS=[
  {c:"地",x:40.2,y:18.0,tagX:42.3,rot:-3},
  {c:"天",x:50.9,y:17.9,tagX:51.0,rot:1.6},
  {c:"人",x:61.3,y:18.4,tagX:60.2,rot:-2}
];
/* the close-up picture is cover-cropped to the phone frame, so on a
   taller-than-9:16 screen a stick's tip sits further from center than
   its picture %; map picture % to frame % so tags and embers stay on
   the sticks (picture aspect 896/1600) */
function picPos(x,y){return incenseVisual(x,y)}
function incenseVisual(x,y){
  var ph=$("phone"),W=ph.clientWidth,H=ph.clientHeight;
  if(!W||!H)return{x:x,y:y};
  var dispW=Math.max(W,H*0.56),dispH=Math.max(H,W/0.56);
  return{x:50+(x-50)*dispW/W,y:50+(y-50)*dispH/H};
}
/* what is visible inside the close-up right now: the clock's hands, the
   incense tags and embers, the shrine padlock or its opened portrait,
   an opened container with the item still inside it */
/* 近照裡看得到的東西。各章的 views 可提供 html 與 mount（綁定操作） */
function renderCloseupItems(){
  var box=$("closeupItems");if(!box)return;
  box.innerHTML="";
  if(!S||!S.view)return;
  var v=(chap().views||{})[S.view];
  if(v){
    box.innerHTML=v.html(S.flags);if(v.mount)v.mount(box,S.flags);
    /* 這張近照的用途都結束了：裡面的東西只看，不再接收點擊、拖曳和鍵盤（Jim，2026-12-30） */
    var over=(chap().over||{})[S.view];
    if(over&&over(S.flags))Array.prototype.forEach.call(box.querySelectorAll("button,canvas,[data-dial],#clockDial"),function(e){e.classList.add("over0");e.tabIndex=-1;e.disabled=true});
  }
  else if(chap().closeupItems)chap().closeupItems(box,S.flags,S.view);
}
/* a hand holding the aged key, painted in the scenes' style;
   tipX/tipY = where the key tip sits inside the picture */
var HAND_ART={
  copperKey:{src:"assets/base/hand_copper_key.png",tipX:.003,tipY:.548,aspect:299/900},
  shrineKey:{src:"assets/base/hand_shrine_key.png",tipX:.002,tipY:.524,aspect:313/900}
};
/* play the hand-and-key animation with the key tip on the keyhole
   (kx,ky in close-up %), then run cb. The used key leaves the inventory. */
function playKeyAnimation(item,kx,ky,cb){
  var ph=$("phone"),anim=$("useAnim"),art=HAND_ART[item];
  var W=ph.clientWidth,H=ph.clientHeight,w=W*0.86,h=w*art.aspect;
  var el=document.createElement("div");
  el.className="hand-key";
  el.innerHTML='<img src="'+art.src+'" alt="">';
  el.style.width=w+"px";
  el.style.left=(kx/100*W-art.tipX*w)+"px";
  el.style.top=(ky/100*H-art.tipY*h)+"px";
  el.style.transformOrigin=(art.tipX*100)+"% "+(art.tipY*100)+"%";
  anim.innerHTML="";anim.appendChild(el);
  S.busy=true;
  setTimeout(function(){smp("metal",.35)||(noiseBurst(.07,.22,2600),tone(1180,.09,"triangle",.07))},1150);
  setTimeout(function(){if(smp("lock",.6)||smp("latch",.6))return;noiseBurst(.09,.3,1800);tone(760,.14,"triangle",.1);tone(196,.3,"triangle",.12,150)},1720);
  setTimeout(function(){anim.innerHTML="";S.busy=false;if(cb)cb()},2420);
}
/* 用道具：從手邊移到目標，碰到的那一刻才出聲、才改變（第一章）。x、y 是圖片座標，w 是寬度 %。
   道具要等 cb 才扣，演到一半重新整理就回到還沒放的樣子 */
function placeItem(item,x,y,w,snd,cb,keep){   /* keep：放好以後留在畫面上，等下次換近照才收 */
  if(S.busy)return;
  var p=picPos(x,y),s=S;$("useAnim").innerHTML='<div class="place1" style="left:'+p.x+"%;top:"+p.y+"%;width:"+w+'%">'+itemIcon(item)+"</div>";
  S.busy=true;
  setTimeout(function(){if(S===s&&snd)snd()},560);
  setTimeout(function(){if(!keep||S!==s)$("useAnim").innerHTML="";if(S!==s)return;S.busy=false;cb()},700);
}
function playUseAnimation(html,cls,dur,cb){
  var anim=$("useAnim");
  anim.innerHTML='<div class="'+cls+'">'+html+"</div>";
  S.busy=true;
  setTimeout(function(){anim.innerHTML="";S.busy=false;if(cb)cb()},dur);
}
/* taken items fly from where they lay down into the inventory, then land */
function flyToInventory(item,fromX,fromY,cb){
  var ph=$("phone"),W=ph.clientWidth,H=ph.clientHeight;
  var el=document.createElement("div");
  el.className="fly-item";
  var kind=recOn()?KIND1[item]||"soft":"",lag=kind?340:0;
  el.innerHTML=kind?'<div class="grab grab-'+kind+'">'+itemIcon(item)+"</div>":itemIcon(item);
  if(kind)grabSnd(kind);
  el.style.left=(fromX/100*W-32)+"px";
  el.style.top=(fromY/100*H-32)+"px";
  ph.appendChild(el);
  var s=S;S.busy=true;
  function go(){
    el.style.transform="translate("+(W*0.16-fromX/100*W)+"px,"+(H-52-fromY/100*H)+"px) scale(.55)";
    el.style.opacity=".85";
  }
  if(lag)setTimeout(go,lag);else requestAnimationFrame(function(){requestAnimationFrame(go)});
  setTimeout(function(){
    el.remove();if(S!==s)return;   /* 途中回標題或換章 */
    S.busy=false;if(cb)cb();
  },720+lag);
}
/* every pickup: the item flies into the inventory, the item window
   pops over the scene, and the pickup dialogue (cb) only runs after
   the player closes the window with the ✕ */
function takeIntoInventory(item,count,fromX,fromY,cb){
  flyToInventory(item,fromX,fromY,function(){
    give(item,count);
    openItemDetail(item,{pickup:true,count:count,onClose:cb});
    if(ITEMS[item].keep)autosave(true);   /* 道具卡開著就重新整理，也不會掉 */
  });
}
/* 矮螢幕：章節有 rise 時，大場景連同物件、熱區、動畫一起上移，讓底部的機關露在物品欄上面。
   空出來的底邊在物品欄的黑底後面。沒有 rise 的章節不受影響 */
function placeScene(){
  var up=S&&!S.view&&chap().rise?Math.max(0,Math.round(chap().rise(S.scene))):0;
  [sceneEl,$("sceneItems"),$("useAnim")].forEach(function(e){e.style.transform=up?"translateY(-"+up+"px)":""});
  hotEl.style.setProperty("--up",up+"px");   /* #hotspots 沒有自己的尺寸，不能加 transform，改由每個熱區上移 */
}
/* doors drawn in the scene are how the player moves between rooms */
function renderHotspots(){
  hotEl.innerHTML="";placeScene();
  renderSceneItems();
  renderCloseupItems();
  updateBack();
  if(S.view){if(chap().detail)chap().detail(S.view,S.flags)}
  else chap().hotspots(S.flags);
}

/* ---------------- modal ---------------- */
function openModal(html,plain){var c=$("modalCard");c.className="modal-card"+(plain?" plain":"");c.innerHTML=html;$("modal").hidden=false;c.scrollTop=0}
function closeModal(){$("modal").hidden=true;$("modalCard").innerHTML=""}
/* interaction screens open on a strip of the scene itself, then the
   aged-paper scroll — the picture and the panel share one style */
function modalHead(title,body,img){
  if(img)return '<div class="modal-head-img" style="background-image:url('+img+')"><h3 class="modal-title">'+title+'</h3></div>'+
    '<div class="modal-body">'+body+"</div>";
  return '<h3 class="modal-title">'+title+'</h3><div class="modal-body">'+body+"</div>";
}
function closeBtnHtml(){return '<button class="close-btn" id="mClose">先離開</button>'}
function wireClose(){var c=$("mClose");if(c)c.addEventListener("click",function(){clickSnd();closeModal()})}

/* ---------------- hints ----------------
   No notebook: clues are not recorded for the player. A hint — scene
   or item — opens only by watching an ad or spending one gold coin,
   and the scene-hint window shows no objective or hint text for free
   before that. */
var HINTS={
  sugar:["三包紅粉看起來像，味道與沾水反應不同。","硃砂沉水無味，胭脂粉帶花香浮水，紅糖有甜香且入水化開。","點顏料桌，把紅粉一包一包移到水碗上試。點一下入水就化的那一包，再按「拿走這包」。"],
  child:["它要甜的。顏料桌上辨出的紅糖還在嗎？","把紅糖放進它手裡的紅包袋。","選紅糖的圖片，再點紙人小孩；它鬆手後點它手邊的銅錢拿起來。"],
  well:["井底有反光。長竹竿的長度應該夠。","在水井邊使用長竹竿。","選長竹竿的圖片，再點水井。把竹竿往下拉到底，再往上提，最後拿起井邊的銅錢。"],
  trap:["對聯說要三文錢。紙人小孩一枚，井底兩枚。","點地面小活板門，進入近照放銅錢。","把三枚銅錢依序放進三個錢槽，取得神龕鑰匙。"],
  shrine:["神龕鎖孔是喜帖形狀，旁邊還有鑰匙孔。","神龕鑰匙在活板門暗格裡，喜帖在物品欄中。","點神龕靠近看鎖，把神龕鑰匙與紅色喜帖依序放進神龕鎖孔。"]
};
function currentPuzzle(){return chap().current(S.flags)}
$("hintBtn").addEventListener("click",function(){
  if(!S||S.busy||!$("blackScreen").hidden)return;audio();clickSnd();
  var key=currentPuzzle();
  function draw(revealed){
    var lvl=S.hintLevel[key]||0;
    var zone;
    if(revealed){
      zone='<div class="hint-text">'+HINTS[key][Math.min(lvl-1,2)]+"</div>"+
        (lvl<3?hintButtonsHtml("scene","更詳細提示")
              :'<span class="hint-cost">這是最詳細的提示了</span>');
    }else{
      zone=hintButtonsHtml("scene");
    }
    openModal(
      '<div class="item-card">'+
        (chap().goal?'<p class="goal-line">'+(chap().hintGoal||chap().goal)(S.flags)+'</p>':'')+
        '<div class="item-head"><div class="item-orb"><svg viewBox="0 0 32 24" fill="none" aria-hidden="true" style="width:52px;height:40px"><path d="M16 5C13 2.6 8.6 1.8 3 2.6v17.2c5.6-.8 10 0 13 2.4 3-2.4 7.4-3.2 13-2.4V2.6C23.4 1.8 19 2.6 16 5Z" fill="#dfeaf0"/><path d="M16 5v17.2" stroke="#5a7482" stroke-width="1.6"/></svg></div>'+
        '<div><h3 class="item-name">場景提示</h3><p class="item-desc">卡住了？看廣告或花一枚金幣，就能查看提示；越看越詳細，每一級都要再看一次廣告或再花一枚金幣。</p></div></div>'+
        '<div class="hint-zone" id="sceneHintZone">'+zone+"</div>"+
        (lvl<3?'<p class="hint-note">提示透過觀看廣告或消耗金幣獲得</p>':"")+
      "</div>"+
      '<button class="card-x" id="mClose" aria-label="關閉提示視窗">✕</button>',true);
    wireClose();
    if(lvl<3)wireHintButtons("scene",function(){
      S.hintLevel[key]=(S.hintLevel[key]||0)+1;S.hintsUsed++;saveHints();successSnd();
      draw(true);
    });
  }
  draw((S.hintLevel[key]||0)>=3);
});

/* ---------------- progress ---------------- */
function updateObjective(){renderProgress()}
function progressDone(){return S?chap().done(S.flags):[]}
function renderProgress(){
  var list=$("progressList");if(!list||!S)return;
  var done=progressDone(),x=chap().extra||done.length,nowIdx=done.slice(0,x).indexOf(false);
  list.innerHTML=chap().progress.map(function(t,i){
    return '<li class="'+(done[i]?"done":(i===nowIdx?"now":""))+'"><span class="mark">'+(done[i]?"✓":i<x?i+1:"·")+"</span><span>"+t+"</span></li>";
  }).join("");
}

/* ---------------- chapter flow ---------------- */
function openGameUi(){
  ["titleScreen","endScreen","shopScreen","blackScreen","modal"].forEach(function(id){$(id).hidden=true});
  dlgEl.hidden=true;$("portrait").hidden=true;$("phone").classList.remove("dialogue-open");
  $("topbar").hidden=false;$("inventory").hidden=false;$("hintBtn").hidden=false;
}
function startChapter(ch,skipIntro){
  clearTimeout(blackTimer);blackQueue=[];blackCb=null;
  S=freshState(ch);hideCloseup();updateBack();openGameUi();
  renderGold();renderInv();renderProgress();
  audio();startAmbient();
  chap().start(!!skipIntro);
}
function endChapter(){
  stopAmbient();hideCloseup();S.view=null;S.history=[];updateBack();
  var c=chap(),n=S.chapter,mins=Math.max(1,Math.round((S.elapsed+Date.now()-S.startTime)/60000));
  SAVE.cleared[n]=true;SAVE.point=null;writeSave();S.ended=true;
  $("endSub").textContent=c.endSub;
  $("endTitle").textContent=c.title;
  $("endStats").innerHTML=c.endText+
    "<br><br>用時約 <b>"+mins+" 分鐘</b> ・ 用了 <b>"+S.hintsUsed+" 次提示</b> ・ 金幣剩 <b>"+gold+" 枚</b>";
  $("endArt").innerHTML=c.endHtml||(c.endArt?artImg(c.endArt):"");
  var nx=CHAPTERS[n+1];
  $("endNext").hidden=!nx;if(nx)$("endNext").textContent="繼續"+nx.label;
  $("endScreen").hidden=false;
  renderProgress();
}
function jumpscareThen(cb,still){
  S.busy=true;
  if(!scareOn){gong();setTimeout(function(){S.busy=false;cb()},600);return}
  var sc=$("scare");sc.hidden=false;sc.className=still?"scare still":"scare shake";
  gong();
  setTimeout(function(){sc.hidden=true;sc.className="scare";S.busy=false;cb()},1500);
}
