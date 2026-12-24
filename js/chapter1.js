"use strict";
function sceneItemsCh1(f){
  var html="";
  if(S.scene==="shop"){
    /* the red paper lies on the floor until the player picks it up */
    if(f.invitationDropped&&!f.invitationTaken)
      html+=sceneItem(SCENE_ITEM_ART.invitation,52.5,59.7,17,9.5);
    /* the three red powders sit in the bowls already painted on the
       pigment table; which packet is brown sugar is puzzle 2, so no
       labelled sugar packet is overlaid before the player identifies it */
  }
  if(S.scene==="courtyard"){
    /* the coin-slot trapdoor is visible in the floor before it is tapped:
       the same rusty plate with its three slots and ring that the close-up
       shows — never an invisible hotspot that only appears once opened.
       It is sized to what it actually holds, one key: a small plate about
       as wide as the invitation, set into the open stone floor in front
       of and below the altar table, clear of the table legs, the well and
       the basket (2026-12-23: it was as wide as the altar table itself
       and ran into it). Chapter 2 is three months earlier, so there it is
       still shut; in chapter 1, once the three coins have sprung it, the
       floor keeps the flipped-back lid and the dark opening, in the same
       small footprint. */
    if(f.trapOpen)
      html+=sceneItem(SCENE_ITEM_ART.trapdoorOpen,56,84.6,18,8.1,"trapdoor-item");
    else
      html+=sceneItem(SCENE_ITEM_ART.trapdoor,56,85,18,6.8,"trapdoor-item");
    if(!f.bambooTaken)
      html+=sceneItem(SCENE_ITEM_ART.bamboo,92,71,14,16.4);
  }
  if(S.scene==="courtyard"){
    if(f.childCoinReady&&!f.childCoinTaken)
      html+=sceneItem(SCENE_ITEM_ART.coin,16.5,55,10,5.6);
    if(f.wellCoinsReady&&!f.wellCoinsTaken)
      html+=sceneItem(SCENE_ITEM_ART.coinPair,25,81,14,7);
  }
  return html;
}
function closeupItemsCh1(box,f,v){
  var html="";
  var darkHole='<svg viewBox="0 0 200 120" aria-hidden="true"><defs><radialGradient id="dhG" cx=".5" cy=".42" r=".75"><stop offset="0" stop-color="#1c1108"/><stop offset=".55" stop-color="#0d0704"/><stop offset="1" stop-color="#050302" stop-opacity=".92"/></radialGradient></defs><ellipse cx="100" cy="60" rx="96" ry="54" fill="url(#dhG)"/></svg>';
  if(v==="clock")html+=clockDialHtml();
  if(v==="incense"){
    var lit=f.incenseDone?["天","地","人"]:(f.incenseSeq||[]);
    INCENSE_STICKS.forEach(function(s){
      var tip=incenseVisual(s.x,s.y),tag=incenseVisual(s.tagX,52.5);
      html+='<div class="incense-tag" style="left:'+tag.x+'%;top:'+tag.y+'%;transform:translate(-50%,0) rotate('+s.rot+'deg)">'+s.c+"</div>";
      if(lit.indexOf(s.c)>=0)
        html+='<div class="incense-smoke" style="left:'+tip.x+'%;top:'+tip.y+'%"></div>'+
              '<div class="incense-flame" style="left:'+tip.x+'%;top:'+tip.y+'%"></div>';
    });
    if(f.incenseOpen&&!f.copperKeyTaken)
      html+='<div class="closeup-item compartment-open" style="left:40%;top:69%;width:34%;height:15%">'+darkHole+"</div>"+
            closeupItem(SCENE_ITEM_ART.copperKey,40,68,22,15);
  }
  if(v==="trap"&&f.trapOpen&&!f.shrineKeyTaken)
    /* the opened compartment is only just big enough for the one key
       inside it — not a pit the width of the whole plate */
    html+=closeupItem(darkHole,50,60,40,15)+closeupItem(SCENE_ITEM_ART.shrineKey,50,59,24,13.9);
  if(v==="innerLock"&&f.innerUnlocked)
    html+=closeupItem('<svg viewBox="0 0 60 400" aria-hidden="true"><rect x="24" y="0" width="12" height="400" fill="#e8dcc0" opacity=".34"/><rect x="28" y="0" width="4" height="400" fill="#fff3d6" opacity=".65"/></svg>',61.5,50,7,100);
  if(v==="shrine"&&!f.shrineOpen)
    html+='<div class="shrine-padlock">'+padlockSvg()+"</div>";
  box.innerHTML=html;
  if(v==="clock")bindClockHands();
}
function shopDoor(){
  var f=S.flags;
  if(!f.clockDone){
    say([["陸景行","門鎖著。門上壓著紙條——『吉時到，門自開。』"],
         ["陸景行",f.invitationTaken?"喜帖上寫的拜堂時辰，戌時三刻。吉時，就是那個時候？":"吉時……是什麼時辰？先看清楚地上的紅紙。"]]);
    return;
  }
  if(!f.courtyardSeen){
    f.courtyardSeen=true;
    say([["陸景行","後宅的風，比前鋪冷。"],
         ["陸景行","挽月最後進的，就是這扇門。"]],
      function(){goScene("courtyard",true)});
    return;
  }
  goScene("courtyard",true);
}
function innerDoorCh1(){
  var f=S.flags;
  if(f.innerUnlocked){goScene("bride",true);return}
  if(!f.innerSeen){
    f.innerSeen=true;
    say([["陸景行","內房門鎖著。銅鎖，鑰匙孔有新刮痕。"],
         ["陸景行","三個月前，挽月就是在這裡不見的。門鎖卻是最近才換的？"]],
      function(){enterCloseup("innerLock")});
    return;
  }
  enterCloseup("innerLock");
}
function innerLockPuzzle(){
  var f=S.flags;
  /* already unlocked: walk in without pushing the lock close-up onto
     the back history — returning goes straight to the courtyard */
  if(f.innerUnlocked){goScene("bride");return}
  if(S.selected!=="copperKey"){
    if(S.selected==="shrineKey"){
      S.selected=null;renderInv();
      say([["陸景行","齒口對不上。這不是內房的鑰匙。"],
           ["陸景行","神龕鑰匙太小。開內房的，應該是香爐底座那把。"]]);
    }else if(S.selected){
      S.selected=null;renderInv();
      say([["陸景行","這東西開不了銅鎖。鑰匙孔有新刮痕，常有人開。"]]);
    }else if(has("copperKey"))
      say([["陸景行","銅鎖。鑰匙在我身上，齒口對得上。"]]);
    else
      say([["陸景行","內房門鎖著。銅鎖，鑰匙孔有新刮痕。鑰匙不在我身上。"]]);
    return;
  }
  S.selected=null;renderInv();
  playKeyAnimation("copperKey",50,51.5,function(){
    /* the key stays in the lock — used items leave the inventory */
    take("copperKey");
    f.innerUnlocked=true;successSnd();noiseBurst(.3,.18,600);
    renderHotspots();
    say([["陸景行","開了。"],
         ["陸景行","挽月，我進來了。你要是還在這裡，先罵我也行。"]],
      /* no history push: the lock is open, so the back key from the
         inner room returns straight to the courtyard, not to the lock */
      function(){goScene("bride")});
  });
}

/* ================= 第一章 ================= */
/* wide scenes: approach objects swap in a close-up picture, doors move rooms */
function hotspotsCh1(f){
  if(S.scene==="shop"){
    hotspot(53,38,"後宅門",shopDoor,27,40);
    /* plain observation: dialogue right here, no close-up */
    hotspot(86,34,"紙人架",function(){
      say([["陸景行","架上的紙人都是師傅生前扎的。眼睛還沒點。"],
           ["陸景行","沒點眼睛，不許叫名字。我記著。"]]);
    },27,36);
    hotspot(13,50,"櫃檯與帳本",function(){
      if(!f.counterSeen){f.counterSeen=true;
        say([["陸景行","帳本是師傅的字。最後一頁，只寫了我的名字，後面空著。"],
             ["陸景行","空著是什麼意思？師傅從不留空帳。"]]);
      }else
        say([["陸景行","杯子洗過了。茶沒泡。"],
             ["陸景行","她說我泡茶像熬漿糊。……等她回來，她自己泡。"]]);
    },27,20);
    /* puzzle 2: the three red powders on the pigment table */
    hotspot(20.5,82.5,"顏料桌",powderPuzzle,30,17);
    hotspot(31,25,"古鐘",clockPuzzle,20,16);
    if(f.invitationDropped&&!f.invitationTaken)
      hotspot(52.5,59.7,"地上的喜帖",pickInvitation,26,13);
  }
  if(S.scene==="courtyard"){
    hotspot(29,37,"晾紙架",rackTalkCh1,34,28);
    hotspot(46,40,"內房門",innerDoorCh1,12,38);
    /* the shrine carries the lovers' knot until puzzle 9 undoes it;
       only then does tapping it approach the lock close-up */
    hotspot(80,44,"神龕",shrineTalkCh1,34,36);
    hotspot(24,87,"水井",wellPuzzle,42,20);
    /* tap area a little larger than the small plate itself, so the
       realistic size stays easy to tap without stealing the well's or
       the incense burner's taps */
    closeupHotspot(56,85,"活板門","trap",24,10);
    closeupHotspot(70,67,"香爐","incense",26,17);
    hotspot(93,71,"竹籃",basketPuzzle,16,34);
    hotspot(11,51,"紙人小孩",childPuzzle,19,22);
    if(f.childCoinReady&&!f.childCoinTaken)
      hotspot(16.5,55,"紙人小孩手邊的銅錢",takeChildCoin,16,12);
    if(f.wellCoinsReady&&!f.wellCoinsTaken)
      hotspot(25,81,"井邊的銅錢",takeWellCoins,18,13);
  }
  if(S.scene==="bride"){
    hotspot(78,56,"喜床",function(){
      say([["陸景行","喜床鋪著紅被子。被子上沒有灰。"],
           ["陸景行","有人天天來鋪。師傅過世七天，這床還像等著拜堂。"]]);
    },44,36);
    hotspot(60,41,"梳妝台與銅鏡",mirrorPuzzle,26,24);
    hotspot(20,40,"紙人新娘",brideFigureTalk,31,54);
    hotspot(4,30,"窗戶",function(){
      say([["陸景行","窗紙破了一個小洞。洞口朝內，像有人從外面捅進來。"],
           ["陸景行","三個月了，師傅為什麼不補？"]]);
    },10,26);
  }
}
function rackTalkCh1(){
  say([["陸景行","三張紙人掛在架上。拿傘的、拿鋤頭的、拿紅線的。"],
       ["陸景行","拿傘的腳下寫『天』，拿鋤頭的寫『地』，拿紅線的寫『人』。"],
       ["陸景行","由高到低掛著。天、地、人。師傅排東西，從不亂排。"]]);
}
function brideFigureTalk(){
  var f=S.flags;
  if(f.mirrorDone){
    say([["陸景行","你左手藏著，是怕我看見？"],
         ["陸景行","還是怕我認出來？"]]);
    return;
  }
  if(!f.brideSeen){f.brideSeen=true;
    say([["陸景行","紙人新娘站在喜床邊。白衣，紅腮，眼睛是兩個黑點。"],
         ["陸景行","左邊袖口收得比右邊緊。這個手法——是挽月扎的。"],
         ["陸景行","她左手藏在袖裡。為什麼藏著？"]],
      function(){updateObjective()});
  }else say([["陸景行","她站姿歪著頭。挽月笑之前，就是這樣歪頭。"],
             ["陸景行","別學她。你不是她。"]]);
}
/* puzzle 2 — three red powders on the pigment table: examine each
   packet (smell, clumping, water) and take the brown sugar */
var POWDERS=[
  {sw:"powder-cinnabar",lines:["顏色最正，粉最細。沒有味道。","沾水就沉。是硃砂，點紙人腮紅用的。不能吃。"]},
  {sw:"powder-rouge",lines:["有花香。粉浮在水面上，不化。","胭脂粉。挽月說這是給紙人新娘用的，活人用了要挨罵。"]},
  {sw:"powder-sugar",lines:["結塊了。有甜香。","入水就化。是紅糖。她藏東西，永遠藏在最順手的地方。"]}
];
function powderPuzzle(){
  var f=S.flags;
  if(f.sugarDone){
    say([["陸景行","只剩硃砂和胭脂。紅糖我拿走了。"],
         ["陸景行","桌邊還有她畫的小月亮。……擦不掉，也不擦了。"]]);
    return;
  }
  if(!f.powderIntro){
    f.powderIntro=true;
    say([["陸景行","顏料桌上有三包紅粉。挽月以前總把紅糖混在這裡。"],
         ["陸景行","她說扎紙人也要吃甜的。師傅聽了，罵她胡鬧，罵完自己也吃了一塊。"],
         ["旁白","顏料桌邊壓著蘇挽月的字條：「紅糖別跟硃砂放一起。景行，你要是拿錯，我做鬼也要笑你。——挽月」"],
         ["陸景行","字條還在。她那天走之前，還在笑我。"]],
      openPowders);
    return;
  }
  openPowders();
}
function openPowders(){
  openModal(modalHead("顏料桌","三包紅粉長得一模一樣。逐包聞一聞、沾水看反應，辨出哪一包是紅糖。","assets/base/bg_shop.webp")+
    POWDERS.map(function(p,i){
      return '<button class="choice-btn" data-powder="'+i+'"><span class="swatch '+p.sw+'"></span>第'+["一","二","三"][i]+'包紅粉</button>';
    }).join("")+closeBtnHtml());
  wireClose();
  Array.prototype.forEach.call(document.querySelectorAll("[data-powder]"),function(btn){
    btn.addEventListener("click",function(){examinePowder(+btn.getAttribute("data-powder"))});
  });
}
function examinePowder(i){
  var p=POWDERS[i];
  openModal(modalHead("第"+["一","二","三"][i]+"包紅粉",
      "陸景行：「"+p.lines[0]+"」<br>陸景行：「"+p.lines[1]+"」","assets/base/bg_shop.webp")+
    '<button class="choice-btn" id="powderTake">拿走這包</button>'+
    '<button class="choice-btn paper-strip" id="powderBack">放回去，再看別的</button>');
  $("powderBack").addEventListener("click",function(){clickSnd();openPowders()});
  $("powderTake").addEventListener("click",function(){
    closeModal();
    var f=S.flags;
    if(i!==2){
      failSnd();
      say([["陸景行","不對。這包不能吃。"],
           ["陸景行","挽月要是知道我拿硃砂當糖，笑都要笑醒。"]]);
      return;
    }
    f.sugarDone=true;f.sugarTaken=true;renderHotspots();renderProgress();
    takeIntoInventory("sugar",1,20.5,82.5,function(){
      say([["陸景行","紅糖。她買的，還沒吃完。"],
           ["陸景行","先帶著。後宅那個守夜的孩子，好像就認甜的。"]],
        function(){updateObjective()});
    });
  });
}
/* puzzle 5 — the basket holds two bamboo sections and a rope; align
   the broken ends first, then bind, or it falls apart */
function basketPuzzle(){
  var f=S.flags;
  if(f.bambooJoined){
    say([["陸景行","竹籃空了。長竹竿接好了，夠探到井底。"]]);
    return;
  }
  if(!f.bambooTaken){
    f.bambooTaken=true;renderHotspots();
    takeIntoInventory("bambooShort",1,93,71,function(){
      takeIntoInventory("rope",1,93,71,function(){
        say([["陸景行","兩截竹竿，一捆麻繩。斷口還新。"],
             ["陸景行","有人把長竿鋸斷，又把繩子留在旁邊。像在考我。"]],
          function(){updateObjective()});
      });
    });
    return;
  }
  if(has("bambooShort")&&has("rope")){S.selected=null;renderInv();openJoin();return}
  say([["陸景行","竹籃裡只剩些碎竹篾。兩截竹竿和麻繩，我都拿走了。"]]);
}
function openJoin(){
  var aligned=false;
  function draw(status){
    openModal(modalHead("接長竹竿",status||"兩截竹竿，一捆麻繩。要接成長竿，順序不能錯。","assets/base/bg_courtyard.webp")+
      '<button class="choice-btn'+(aligned?" picked":"")+'" id="joinAlign">先把兩截斷口對齊</button>'+
      '<button class="choice-btn" id="joinBind">用麻繩纏繞固定</button>'+closeBtnHtml());
    wireClose();
    $("joinAlign").addEventListener("click",function(){
      clickSnd();aligned=true;tone(420,.2,"triangle",.1);
      draw("斷口對齊了，竹節接得嚴絲合縫。現在綁繩。");
    });
    $("joinBind").addEventListener("click",function(){
      if(!aligned){
        closeModal();failSnd();
        say([["陸景行","散了。斷口沒對齊，綁了也白綁。"],
             ["陸景行","師傅說，扎紙先扎骨。骨不正，紙再好也站不穩。"]]);
        return;
      }
      closeModal();
      var f=S.flags;
      take("bambooShort");take("rope");renderInv();
      f.bambooJoined=true;renderProgress();
      takeIntoInventory("bamboo",1,93,71,function(){
        say([["陸景行","接上了。長度夠，繩結也緊。"],
             ["陸景行","挽月以前笑我，說我綁什麼都像綁紙人。……這次綁得不錯。"]],
          function(){updateObjective()});
      });
    });
  }
  draw();
}
/* puzzle 8 — the copper mirror: fogged from inside; only the
   invitation's corner wipes it clear */
function mirrorPuzzle(){
  var f=S.flags;
  if(S.selected==="invitation"){S.selected=null;renderInv()}
  if(f.mirrorDone){
    say([["陸景行","鏡子裡只有我了。"],
         ["陸景行","剛才那個身影，站的位置是梳妝台後面。那裡現在什麼都沒有。"]]);
    return;
  }
  if(!f.mirrorIntro){
    f.mirrorIntro=true;
    say([["陸景行","梳妝台是挽月的。木梳還在，齒上纏著一根頭髮。"],
         ["陸景行","她走那天，連梳子都沒帶走。她不是自己要走的。"],
         ["陸景行","銅鏡蒙著灰。鏡子裡的我，臉色比紙人還白。"],
         ["陸景行","灰不像落上去的，像從鏡子裡面透出來的。"]],
      function(){openMirror()});
    return;
  }
  openMirror();
}
function openMirror(status,cleared){
  openModal(modalHead("銅鏡",status||"鏡面蒙著一層灰霧，怎麼看都看不清。","assets/base/bg_inner_room.webp")+
    '<div class="mirror-visual'+(cleared?" cleared":"")+'" aria-hidden="true">'+
      (cleared?'<span class="mirror-text">結從心起，線從手來。先鬆左，後放右，紅線引路，門自開。</span>':"")+
    "</div>"+
    (cleared
      ?'<button class="choice-btn" id="mirrorGo">看著鏡子裡</button>'
      :'<button class="choice-btn" id="mirrorHand">用手直接擦鏡面</button>'+
       (has("invitation")?'<button class="choice-btn" id="mirrorInv">用喜帖邊角擦拭鏡面</button>':"")+
       closeBtnHtml()));
  wireClose();
  var hand=$("mirrorHand");
  if(hand)hand.addEventListener("click",function(){
    failSnd();
    openMirror("陸景行：「擦不掉。灰在鏡面底下。」<br>陸景行：「挽月以前說，銅鏡照人不照鬼。照見的要是多了，就別回頭。」");
  });
  var inv=$("mirrorInv");
  if(inv)inv.addEventListener("click",function(){
    clickSnd();noiseBurst(.3,.1,1800);
    openMirror("鏡面灰霧退開一角。鏡中先照出陸景行，身後多出一道白衣身影，慢慢抬起左手——左手少一根手指。鏡面同時浮現反寫小字。",true);
  });
  var go=$("mirrorGo");
  if(go)go.addEventListener("click",function(){
    closeModal();
    var f=S.flags;f.mirrorDone=true;renderProgress();successSnd();
    say([["陸景行","鏡子裡……我身後有人。"],
         ["陸景行","她不在我身後。她明明站在喜床邊。"],
         ["陸景行","左手少一根手指。位置和挽月那道疤，一模一樣。"],
         ["陸景行","挽月扎紙人，會照著自己的手做。她為什麼要做一個少手指的新娘？"],
         ["旁白","鏡面小字：「結從心起，線從手來。先鬆左，後放右，紅線引路，門自開。」"],
         ["陸景行","先鬆左，後放右。說的是神龕上那個同心結。"],
         ["陸景行","挽月把解法留在鏡子裡。她知道我會來。"]],
      function(){updateObjective()});
  });
}
/* puzzles 9–10 gate: the shrine in the wide scene carries the knot;
   the lock close-up only opens up once the knot is undone */
function shrineTalkCh1(){
  var f=S.flags;
  if(f.knotDone||f.shrineDone){enterCloseup("shrine");return}
  if(!f.shrineSeen){
    f.shrineSeen=true;
    say([["陸景行","神龕鎖著。鎖孔是喜帖的形狀，旁邊還有一道同心結繫著。"],
         ["陸景行","要鑰匙，要喜帖，還要先解開那個結。……誰把神龕弄得像拜堂一樣？"]],
      function(){if(S.flags.mirrorDone)openKnot()});
    return;
  }
  if(!f.mirrorDone){
    say([["陸景行","同心結繫得很緊。硬拉只會越拉越死。"],
         ["陸景行","挽月繫的結，都有順序。她說結和人一樣，急不得。"]]);
    return;
  }
  openKnot();
}
function openKnot(){
  var seq=[];
  function draw(status){
    openModal(modalHead("同心結",status||"結上繫著一根紅線，一頭連向神龕，一頭垂向地面，沿石板縫延伸回內房方向。","assets/base/bg_courtyard.webp")+
      '<div class="knot-visual" aria-hidden="true"></div>'+
      '<button class="choice-btn'+(seq.indexOf("left")>=0?" picked":"")+'" id="knotLeft">鬆開左邊線頭</button>'+
      '<button class="choice-btn'+(seq.indexOf("right")>=0?" picked":"")+'" id="knotRight">放開右邊線頭</button>'+
      '<button class="choice-btn" id="knotPull">順著紅線輕拉</button>'+
      '<button class="choice-btn paper-strip" id="knotHard">用力硬拉紅線</button>'+closeBtnHtml());
    wireClose();
    function fail(status){
      seq=[];failSnd();noiseBurst(.18,.14,900);draw(status);
    }
    $("knotLeft").addEventListener("click",function(){
      clickSnd();
      if(seq.indexOf("left")>=0)return;
      seq.push("left");tone(520,.25,"triangle",.1);
      draw("陸景行：「左邊鬆了。結心露出來了。」<br>陸景行：「她繫結時，左手總是先動。因為右手要留著逗我。」");
    });
    $("knotRight").addEventListener("click",function(){
      clickSnd();
      if(seq.indexOf("right")>=0)return;
      if(seq[0]!=="left"){
        fail("結身收緊，紅線輕輕顫動。<br>陸景行：「收緊了。不對。」<br>陸景行：「鏡子上寫先鬆左，後放右。我急了。」");
        return;
      }
      seq.push("right");tone(640,.25,"triangle",.1);
      draw("陸景行：「右邊也放了。紅線還連著神龕。」<br>紅線沿著石板縫，往內房方向延伸，像一條剛走過的路。");
    });
    $("knotPull").addEventListener("click",function(){
      clickSnd();
      if(seq.join(",")!=="left,right"){
        fail("結身收緊，紅線輕輕顫動。<br>陸景行：「還沒到拉的時候。先鬆左，後放右。」");
        return;
      }
      closeModal();
      var f=S.flags;f.knotDone=true;renderProgress();successSnd();
      noiseBurst(.4,.08,2400);
      say([["陸景行","結開了。鎖孔露出來了。"],
           ["陸景行","紅線引路。她一步一步，把我引到這裡。"],
           ["陸景行","挽月，妳到底想讓我看見什麼？"]],
        function(){updateObjective()});
    });
    $("knotHard").addEventListener("click",function(){
      clickSnd();
      fail("陸景行：「拉不斷，也不能拉斷。」<br>陸景行：「這是她親手繫的結。拉斷了，就什麼都沒了。」");
    });
  }
  draw();
}

/* inside a close-up picture: tap the lock, the slot, the item inside */
function detailCh1(v,f){
  /* the clock's hands are dragged directly — no hotspot over the dial */
  if(v==="innerLock")detailHotspot(50,51,"內房門的銅鎖",innerLockPuzzle,52,40);
  if(v==="shrine")detailHotspot(50,62,"神龕的鎖",shrinePuzzle,54,34);
  if(v==="trap"){
    detailHotspot(50,47,"活板門的錢槽",trapPuzzle,84,36);
    if(f.trapOpen&&!f.shrineKeyTaken)
      detailHotspot(50,59,"活板門裡的神龕鑰匙",takeShrineKey,40,24);
  }
  if(v==="incense"){
    detailHotspot(50,62,"香爐",incensePuzzle,80,52);
    /* one area over all three sticks; the nearest stick to the tap lights */
    detailHotspot(50.8,34,"三炷香",function(e){
      var r=$("phone").getBoundingClientRect();
      var x=(e.clientX-r.left)/r.width*100,best=INCENSE_STICKS[0];
      INCENSE_STICKS.forEach(function(s){
        if(Math.abs(incenseVisual(s.x,s.y).x-x)<Math.abs(incenseVisual(best.x,best.y).x-x))best=s;
      });
      tapIncenseStick(best.c);
    },34,44);
    if(f.incenseOpen&&!f.copperKeyTaken)
      detailHotspot(40,68,"香爐底座裡的銅鑰匙",takeCopperKey,38,24);
  }
}
/* taking what an opened container held: tap it, it flies to the inventory */
function takeCopperKey(){
  var f=S.flags;if(f.copperKeyTaken)return;
  f.copperKeyTaken=true;renderCloseupItems();
  takeIntoInventory("copperKey",1,40,68,function(){
    say([["陸景行","銅鑰匙，齒口磨得很亮。常有人用。"],
         ["陸景行","內房門的鎖，應該就是它。"]]);
    renderHotspots();updateObjective();
  });
}
function takeShrineKey(){
  var f=S.flags;if(f.shrineKeyTaken)return;
  f.shrineKeyTaken=true;renderCloseupItems();
  takeIntoInventory("shrineKey",1,50,59,function(){
    say([["陸景行","神龕鑰匙。鑰匙柄是喜帖的形狀。"],
         ["陸景行","還差那個同心結。結不解，神龕門打不開。"]]);
    renderHotspots();updateObjective();
  });
}
function takeChildCoin(){
  var f=S.flags;if(f.childCoinTaken)return;
  f.childCoinTaken=true;renderCloseupItems();
  takeIntoInventory("coin",1,16.5,55,function(){
    S.coins++;
    say([["陸景行","銅錢到手了。"],
         ["紙人小孩","……謝謝。"],
         ["陸景行","它說話了。師傅，您扎的紙人，怎麼一個比一個有禮貌。"]]);
    renderHotspots();updateObjective();
  });
}
function takeWellCoins(){
  var f=S.flags;if(f.wellCoinsTaken)return;
  f.wellCoinsTaken=true;renderCloseupItems();
  takeIntoInventory("coin",2,25,81,function(){
    S.coins+=2;
    say(S.flags.childCoinTaken
      ?[["陸景行","井底兩枚，加上紙人小孩那一枚，正好三枚。"],
        ["陸景行","三文錢開得活板門。對聯不是寫好看的。"]]
      :[["陸景行","井底兩枚。還差紙人小孩手裡那一枚，正好三枚。"],
        ["陸景行","三文錢開得活板門。對聯不是寫好看的。"]]);
    renderHotspots();updateObjective();
  });
}

function pickInvitation(){
  var f=S.flags;
  if(f.invitationTaken)return;
  f.invitationTaken=true;
  renderHotspots(); /* the invitation leaves the floor the moment it is picked up */
  takeIntoInventory("invitation",1,52.5,59.7,function(){
  say([["陸景行","新郎……陸景行。"],
       ["陸景行","新娘，蘇挽月。"],
       ["陸景行","挽月三個月前就不見了。這喜帖，是誰寄的？"],
       ["旁白","喜帖背面慢慢浮出一行小字，字跡像被水泡開：「頭七夜，來後宅拜堂。誤了時辰，就換你做紙人。」"],
       ["陸景行","拜堂？跟誰拜？"],
       ["陸景行","……後宅。我得去後宅看看。"],
       ["陸景行","師傅說先看新郎是誰。新郎是我。那新娘——"]],
    function(){updateObjective()});
  });
}

function clockPuzzle(){
  var f=S.flags;
  if(f.clockDone){
    enterCloseup("clock");
    say([["陸景行","鐘又停了。停在吉時，像在等誰。"]]);
    return;
  }
  if(!f.invitationTaken){
    say([["陸景行","古鐘停了。停在戌時。師傅說這鐘不看數字，看針走到哪裡。"],
         ["旁白","古鐘旁貼著時辰對照：戌時為晚上七點至九點，三刻為七點四十五分。"],
         ["陸景行","……地上那張喜帖，先看清楚再說。"]]);
    return;
  }
  if(f.clockSeen){enterCloseup("clock");return}
  f.clockSeen=true;
  say([["陸景行","古鐘停了。停在戌時。師傅說這鐘不看數字，看針走到哪裡。"],
       ["旁白","古鐘旁貼著時辰對照：戌時為晚上七點至九點，三刻為七點四十五分。"],
       ["陸景行","師傅的鐘。針要慢慢撥，撥急了會斷。"],
       ["陸景行","喜帖寫戌時三刻。牆上對照寫著，七點四十五分。"]],
    function(){enterCloseup("clock")});
}
/* drag the iron hands around the painted dial. The minute hand clicks
   from numeral to numeral, the hour hand from hour to hour; the moment
   both reach 戌時三刻 the mechanism catches by itself — 喀嚓 — and the
   back door can be heard opening. No confirm button, no digits. */
function bindClockHands(){
  var dial=$("clockDial");if(!dial||dial._bound)return;dial._bound=true;
  var dragging=null;
  function pointerAngle(e){
    var r=dial.getBoundingClientRect();
    var dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2);
    var deg=Math.atan2(dx,-dy)*180/Math.PI;
    return {deg:(deg+360)%360,radius:Math.sqrt(dx*dx+dy*dy)/(r.width/2)};
  }
  function angDiff(a,b){var d=Math.abs(a-b)%360;return d>180?360-d:d}
  function setHand(which,deg){
    var f=S.flags,idx=Math.round(deg/30)%12;
    if(which==="hour"){
      if(f.clockH===idx)return;
      f.clockH=idx;tickSnd(true);
    }else{
      if(f.clockM===idx)return;
      f.clockM=idx;tickSnd(false);
    }
    var a=clockAngles();
    var hh=dial.querySelector(".hour-hand"),mm=dial.querySelector(".minute-hand");
    if(hh)hh.setAttribute("transform","rotate("+a.hourDeg+" 200 200)");
    if(mm)mm.setAttribute("transform","rotate("+a.minDeg+" 200 200)");
    if(!f.clockDone&&f.clockH===7&&f.clockM===9)clockMechanism();
  }
  var downH=null,downM=null;
  dial.addEventListener("pointerdown",function(e){
    if(!S||S.busy||S.flags.clockDone)return;
    audio();
    downH=S.flags.clockH;downM=S.flags.clockM;
    var p=pointerAngle(e),a=clockAngles();
    var dh=angDiff(p.deg,a.hourDeg),dm=angDiff(p.deg,a.minDeg);
    dragging=(dh<dm||(p.radius<.55&&dh<50))?"hour":"minute";
    try{dial.setPointerCapture(e.pointerId)}catch(err){}
    setHand(dragging,p.deg);
    e.preventDefault();
  });
  dial.addEventListener("pointermove",function(e){
    if(!dragging||!S||S.busy)return;
    setHand(dragging,pointerAngle(e).deg);
    e.preventDefault();
  });
  function endDrag(){
    if(!dragging)return;
    dragging=null;
    /* a near miss — one hand right, the other not — is the scripted
       failure: the hands slip back and Jinghang corrects himself */
    var f=S.flags;
    if(f.clockDone||S.busy)return;
    if(f.clockH===downH&&f.clockM===downM)return;
    if((f.clockH===7)===(f.clockM===9))return;
    f.clockFails=(f.clockFails||0)+1;
    failSnd();
    if(f.clockFails>1)
      say([["陸景行","戌時是晚上七點到九點。三刻——不是三點。"],
           ["陸景行","師傅以前罵我，說我看時辰像看帳本，越看越亂。"]]);
    else
      say([["陸景行","不對。針自己退回來了。"],
           ["陸景行","時辰不對，門不會開。再看一次喜帖。"]]);
  }
  dial.addEventListener("pointerup",endDrag);
  dial.addEventListener("pointercancel",endDrag);
  dial.addEventListener("keydown",function(e){
    if(!S||S.busy||S.flags.clockDone)return;
    var f=S.flags,step=(e.key==="ArrowRight"||e.key==="ArrowUp")?1:(e.key==="ArrowLeft"||e.key==="ArrowDown")?-1:0;
    if(!step)return;
    audio();
    if(e.shiftKey)setHand("hour",(((f.clockH==null?6:f.clockH)+step+12)%12)*30);
    else setHand("minute",(((f.clockM==null?6:f.clockM)+step+12)%12)*30);
    e.preventDefault();
  });
}
function clockMechanism(){
  var f=S.flags;
  f.clockDone=true;S.busy=true;
  var dial=$("clockDial");
  if(dial)dial.classList.add("mechanism");
  mechanismSnd();
  setTimeout(function(){doorOpenSnd()},1150);
  setTimeout(function(){
    S.busy=false;
    say([["陸景行","七點四十五分。戌時三刻。"],
         ["陸景行","門開了。原來師傅說的吉時，是這個意思。"]],
      function(){goBack();renderHotspots();updateObjective()});
  },2900);
}

function incensePuzzle(){
  var f=S.flags;
  if(f.incenseOpen&&!f.copperKeyTaken){say([["陸景行","底座開了。裡面有把銅鑰匙。"]]);return}
  if(f.incenseDone){
    say([["陸景行","三炷香還燃著。煙往內房那邊飄。"],
         ["陸景行","像有人在裡面等。……先別自己嚇自己。"]]);
    return;
  }
  if(f.incenseIntro){
    say([["陸景行","三炷香分得這麼開，是怕我點錯？"],
         ["陸景行","晾紙架上由高到低，天、地、人。師傅的順序，從來不亂。"]]);
    return;
  }
  f.incenseIntro=true;
  say([["陸景行","香爐插著三炷沒點的香，彼此分開。爐身刻著天地人。"],
       ["旁白","爐邊紙條：敬天一炷，敬地一炷，敬人一炷。順序錯了，香就點不著。"]]);
}
/* the sticks are lit right in the close-up picture: tap a stick, its tip
   glows as a small ember with a thin thread of smoke; the wooden tag on the rim says which it is */
function tapIncenseStick(c){
  var f=S.flags;
  if(f.incenseDone)return;
  if(!f.incenseIntro){incensePuzzle();return}
  f.incenseSeq=f.incenseSeq||[];
  if(f.incenseSeq.indexOf(c)>=0)return;
  f.incenseSeq.push(c);
  tone(520+f.incenseSeq.length*90,.3,"triangle",.1);
  noiseBurst(.06,.1,2600);
  renderCloseupItems();
  if(f.incenseSeq.length<3)return;
  S.busy=true;
  var correct=f.incenseSeq.join("")==="天地人";
  setTimeout(function(){
    S.busy=false;
    if(correct){
      f.incenseDone=true;f.incenseOpen=true;f.incenseSeq=[];
      successSnd();noiseBurst(.18,.34,900);tone(150,.35,"triangle",.16,96);
      renderHotspots();renderProgress();
      say([["陸景行","第一炷，敬天。"],["陸景行","第二炷，敬地。"],["陸景行","第三炷……敬人。"],
           ["陸景行","底座開了。裡面有把銅鑰匙。"],
           ["陸景行","敬完了，香爐就給我這個？師傅，您藏東西的手法，還是這麼老派。"]],
        function(){renderHotspots();updateObjective()});
    }else{
      f.incenseSeq=[];f.incenseFails=(f.incenseFails||0)+1;
      failSnd();noiseBurst(.24,.16,600);
      renderCloseupItems();
      if(f.incenseFails>1)
        say([["陸景行","天、地、人。不是爐身上刻的左右順序，是紙人掛的高低。"]]);
      else
        say([["陸景行","滅了。順序錯了。"],
             ["陸景行","再想想晾紙架。拿傘的最高，拿紅線的最低。"]]);
    }
  },720);
}

function childPuzzle(){
  var f=S.flags;
  if(f.childCoinReady&&!f.childCoinTaken){say([["陸景行","它鬆手了。銅錢就在它手邊。"]]);return}
  if(f.childDone){
    say([["紙人小孩","甜的。吃完了。"],
         ["陸景行","吃完了就守夜。別亂跑。"],
         ["紙人小孩","守夜。守夜。"]]);
    return;
  }
  if(S.selected==="sugar"){
    S.selected=null;f.childDone=true;take("sugar");renderInv();renderProgress();
    var anim=$("useAnim");
    anim.innerHTML='<div class="anim-hand-item" style="left:16.5%;top:55%;width:15%">'+SCENE_ITEM_ART.sugar+"</div>";
    S.busy=true;
    setTimeout(function(){
      anim.innerHTML="";S.busy=false;successSnd();
      f.childCoinReady=true;renderHotspots();
      say([["紙人小孩","甜的。給你。"]],
        function(){renderHotspots();updateObjective()});
    },1300);
    return;
  }
  if(S.selected){
    var wrong=S.selected;S.selected=null;renderInv();
    if(wrong==="invitation")
      say([["紙人小孩","紅的。不甜。"],
           ["陸景行","紅的不等於甜的。……你倒是分得很清楚。"]]);
    else
      say([["紙人小孩","不要。不要。"],
           ["陸景行","看都不看。它只認甜的。"]]);
    return;
  }
  if(!f.childSeen){
    f.childSeen=true;
    say([["紙人小孩","……"],
         ["陸景行","守夜的紙人小孩。師傅生前扎的，說它看門。"],
         ["陸景行","手裡捏著一枚銅錢，不肯放。頭頂貼著『給糖不給命』。"],
         ["紙人小孩","甜的。甜的才鬆手。"]]);
    return;
  }
  say([["紙人小孩","不給。不給命。"],
       ["陸景行","它不要錢，它要甜的。規矩倒是守得很死。"]]);
}

function wellPuzzle(){
  var f=S.flags;
  if(f.wellCoinsReady&&!f.wellCoinsTaken){say([["陸景行","銅錢撈上來了，就在井邊。"]]);return}
  if(f.wellDone){
    say([["陸景行","井裡只剩我的臉。臉色比紙人還白。"],
         ["陸景行","……剛才水裡那張臉，好像慢了半拍才跟上我。"]]);
    return;
  }
  if(S.selected==="bambooShort"){
    S.selected=null;renderInv();
    say([["陸景行","太短。夠不到水面。"],
         ["陸景行","井底的銅錢看得見，撈不著。這才是最氣人的。"]]);
    return;
  }
  if(S.selected==="bamboo"){
    S.selected=null;renderInv();
    var anim=$("useAnim");
    anim.innerHTML='<div class="anim-bamboo" style="left:17%;top:30%;width:22%;height:56%">'+itemIcon("bamboo")+"</div>";
    S.busy=true;noiseBurst(.4,.12,500);
    setTimeout(function(){noiseBurst(.3,.16,700);tone(520,.2,"triangle",.08)},1050);
    setTimeout(function(){
      anim.innerHTML="";S.busy=false;successSnd();
      /* the long pole leans back by the well — used items leave the inventory */
      take("bamboo");
      f.wellDone=true;f.wellCoinsReady=true;renderHotspots();renderProgress();
      say([["陸景行","夠到了。慢慢提，別驚動水面。"],
           ["陸景行","一枚。還有一枚。"]],
        function(){renderHotspots();updateObjective()});
    },1750);
    return;
  }
  if(S.selected){S.selected=null;renderInv()}
  if(has("bambooShort")&&!f.bambooJoined){
    say([["陸景行","水面下有兩枚銅錢。手伸不到，竿子又太短。"],
         ["陸景行","竹籃裡那兩截竹竿，應該就是為這個留的。"]]);
    return;
  }
  if(has("bamboo")){
    say([["陸景行","井很深。往下看，只有自己的臉。"],
         ["陸景行","水面下有東西反光。圓的。像銅錢。長竹竿夠長。"]]);
    return;
  }
  say([["陸景行","井很深。往下看，只有自己的臉。"],
       ["陸景行","水面下有東西反光。圓的。像銅錢。"]]);
}

function trapPuzzle(){
  var f=S.flags;
  if(f.trapOpen&&!f.shrineKeyTaken){say([["陸景行","暗格開著，裡面只有一隻鑰匙。"]]);return}
  if(f.trapDone){say([["陸景行","暗格空了。鐵板就這麼掀著吧，蓋回去也沒用。"]]);return}
  var coins=S.inv.coin||0;
  if(coins>=3){
    take("coin",3);S.coins=0;renderInv();
    var slots=[[31,49.5],[51,46.5],[70,44]],anim=$("useAnim");
    anim.innerHTML=slots.map(function(pt,i){
      return '<div class="anim-coin" style="left:'+pt[0]+"%;top:"+pt[1]+"%;animation-delay:"+(i*0.28)+'s">'+itemIcon("coin")+"</div>";
    }).join("");
    S.busy=true;
    slots.forEach(function(_,i){
      setTimeout(function(){noiseBurst(.08,.28,2400);tone(1320-i*160,.12,"triangle",.09)},620+i*280);
    });
    setTimeout(function(){
      anim.innerHTML="";S.busy=false;successSnd();noiseBurst(.3,.25,700);
      f.trapDone=true;f.trapOpen=true;renderHotspots();renderProgress();
      say([["陸景行","一文買路。"],
           ["陸景行","二文。鐵板鬆了。"],
           ["陸景行","三文。門開了。"],
           ["陸景行","暗格這麼小，只放一隻鑰匙。師傅藏東西，大小都算得剛好。"]],
        function(){renderHotspots();updateObjective()});
    },1750);
  }else{
    say([["陸景行","地上這塊小鐵板，是活板門。三個銅錢槽，槽邊刻著『一文買路』。"],
         ["陸景行","神龕旁對聯寫著：『一文錢難倒英雄漢，三文錢開得活板門。』"],
         ["陸景行","要三枚銅錢。我手上現在有 "+coins+" 枚。一枚在紙人小孩手裡，兩枚在井底。師傅把路都算好了。"]]);
  }
}

/* puzzle 10 — the shrine lock takes the key and the invitation, in
   either order; each alone gets its scripted refusal */
function shrinePuzzle(){
  var f=S.flags;
  if(f.shrineDone)return;
  var sel=S.selected;
  if(sel==="shrineKey"&&!f.shrineKeyIn){
    S.selected=null;renderInv();
    playKeyAnimation("shrineKey",50,64,function(){
      take("shrineKey");f.shrineKeyIn=true;
      if(f.invitationIn){openShrine();return}
      say([["陸景行","鑰匙轉不動。鎖孔還空著一半。"],
           ["陸景行","形狀是喜帖的。喜帖也要放進去。"]]);
    });
    return;
  }
  if(sel==="invitation"&&!f.invitationIn){
    S.selected=null;renderInv();
    var anim=$("useAnim");
    anim.innerHTML='<div class="anim-hand-item" style="left:50%;top:62%;width:26%">'+SCENE_ITEM_ART.invitation+"</div>";
    S.busy=true;noiseBurst(.25,.1,1200);
    setTimeout(function(){
      anim.innerHTML="";S.busy=false;
      take("invitation");f.invitationIn=true;
      if(f.shrineKeyIn){openShrine();return}
      say([["陸景行","喜帖貼上去了，門還是不開。"],
           ["陸景行","要鑰匙。活板門裡那把小鑰匙。"]]);
    },1300);
    return;
  }
  if(sel){
    S.selected=null;renderInv();
    say([["陸景行","這東西放不進鎖孔。鎖孔是喜帖形狀，旁邊還有鑰匙孔。"]]);
    return;
  }
  if(f.shrineKeyIn&&!f.invitationIn)
    say([["陸景行","鑰匙在鎖孔裡了。還差喜帖。"]]);
  else if(f.invitationIn&&!f.shrineKeyIn)
    say([["陸景行","喜帖貼在鎖孔上了。還差鑰匙。"]]);
  else
    say([["陸景行","同心結解開了。現在只差鑰匙和喜帖。"],
         ["陸景行","師傅說，喜帖進門，先看新郎是誰。我看了。新郎是我。"]]);
}
function openShrine(){
  var f=S.flags;
  f.shrineDone=true;renderProgress();
  playShrineOpening(function(){
    f.shrineOpen=true;
    showCloseup("shrine");
    renderHotspots();
    say([["陸景行","開了。"],
         ["陸景行","裡面沒有挽月的東西。只有一張照片。"],
         ["陸景行","這是……我的照片？紙人的照片？"],
         ["陸景行","照片背後寫著——『顧長生頭七，紙人替身已備好。』"],
         ["陸景行","替身……是我？"],
         ["旁白","原來要拜堂的，不是蘇挽月。"],
         ["旁白","是有人，要拿陸景行，替師傅還命。"],
         ["旁白","蘇挽月失蹤那天，就是來店裡，替他擋了這一劫。"],
         ["陸景行","挽月早就知道了？她替我擋了？"],
         ["陸景行","那她現在在哪裡——"]],function(){
      /* she is simply standing behind the shrine now, head tilted,
         left hand outside the sleeve; one gong stroke, cut to black */
      jumpscareThen(function(){
        blackSay([["旁白","第一章完。","town"],["旁白","第二章〈還命〉，蘇挽月的故事。","town"]],endChapter);
      },true);
    });
  });
}
/* the shrine doors swing open on the framed portrait inside: padlock
   shackle pops, the lock falls, both carved doors creak wide and the
   candlelight spills out before the story moves on */
function playShrineOpening(cb){
  var anim=$("useAnim");
  anim.innerHTML='<div class="shrine-anim">'+
    '<div class="shrine-interior"></div>'+
    '<div class="shrine-half left"></div>'+
    '<div class="shrine-half right"></div>'+
    '<div class="shrine-flare"></div>'+
    '<div class="shrine-lock-drop">'+padlockSvg()+"</div>"+
  "</div>";
  S.busy=true;
  shrineOpenSnd();
  setTimeout(function(){
    anim.innerHTML="";S.busy=false;
    if(cb)cb();
  },3050);
}

/* ---------------- 登記第一章 ---------------- */
var PROGRESS1=["謎題 1・古鐘定時，吉時開門","謎題 2・三包紅粉，辨出紅糖","謎題 3・天地人三炷香","謎題 4・紙人小孩的紅包","謎題 5・接長竹竿","謎題 6・竹竿撈井錢","謎題 7・三文錢開活板門","謎題 8・銅鏡照影","謎題 9・同心結與紅線引路","謎題 10・神龕拜堂"];
CHAPTERS[1]={
  label:"第一章〈喜帖〉",title:"〈喜帖〉",endSub:"第 一 章 完",
  endText:"原來要拜堂的，不是蘇挽月——<br>是有人，要拿陸景行，替師傅還命。",
  progress:PROGRESS1,
  done:function(f){return [!!f.clockDone,!!f.sugarDone,!!f.incenseDone,!!f.childDone,!!f.bambooJoined,!!f.wellDone,!!f.trapDone,!!f.mirrorDone,!!f.knotDone,!!f.shrineDone]},
  current:function(f){
    if(!f.invitationTaken)return "invitation";
    if(!f.clockDone)return "clock";
    if(!f.sugarDone)return "sugar";
    if(!f.incenseDone||!f.copperKeyTaken)return "incense";
    if(!f.childDone||!f.childCoinTaken)return "child";
    if(!f.bambooJoined)return "bambooJoin";
    if(!f.wellDone||!f.wellCoinsTaken)return "well";
    if(!f.trapDone||!f.shrineKeyTaken)return "trap";
    if(!f.innerUnlocked)return "inner";
    if(!f.mirrorDone)return "mirror";
    if(!f.knotDone)return "knot";
    return "shrine";
  },
  viewAlias:function(v,f){return v==="shrine"&&f.shrineOpen?"shrineOpen":v},
  sceneItems:sceneItemsCh1,closeupItems:closeupItemsCh1,hotspots:hotspotsCh1,detail:detailCh1,
  start:startCh1
};
function startCh1(skipIntro){
  if(skipIntro){S.flags.invitationDropped=true;S.flags.invitationTaken=true;S.inv.invitation=1;renderInv();goScene("shop");return}
  goScene("shop");
  /* chapter 1 opening, per the full script: dedicated narration scene,
     Wanyue in memory with the half knot, the master's three last
     instructions, then the three knocks in the shop itself */
  blackSay([["旁白","民國二十三年，鎮上最後一間紙紮店，生記紙舖。","town"],
            ["旁白","師傅顧長生過世七天。今夜，是頭七。","town"],
            ["旁白","學徒陸景行守店。","town"],
            ["陸景行","師傅，店我守著。帳也對完了。","town"],
            ["陸景行","挽月那杯……我還是擺著。她回來要是看見我收了，又要笑我。","town"],
            ["蘇挽月","同心結一人一半。我的先給你，你的那半，拜堂那天再繫。","town"],
            ["陸景行","還沒定日子。","town"],
            ["蘇挽月","日子可以等。景行，你先答應我——不管聽見什麼，先活下去。","town"],
            ["陸景行","妳今天說話，怎麼一句比一句怪？","town"],
            ["蘇挽月","怪嗎？那我說句不怪的。紅糖在顏料桌上，別跟硃砂放一起，聽見沒？","town"],
            ["旁白","蘇挽月失蹤三個月。最後有人看見她，是走進這間店。","town"],
            ["旁白","顧長生臨終前，只留下三句話。","town"],
            ["顧長生","頭七守店。門敲三下，不許應。","town"],
            ["顧長生","紙人沒點眼睛，不許叫名字。","town"],
            ["顧長生","喜帖若進門，不燒，不撕。先看新郎是誰。","town"],
            ["陸景行","師傅，我都記著。您放心——","town"]],function(){
    knockSequence(function(){
      say([["陸景行","……誰？"],
           ["旁白","門外無人應答。一封紅色喜帖從門縫慢慢塞進來，落在地上，紙邊濕透。"],
           ["陸景行","門外沒人。腳印也沒有。"],
           ["陸景行","喜帖。紙邊還濕著，像剛從水裡撈起來。"]],function(){
        /* the invitation stays on the floor until the player picks it up */
        S.flags.invitationDropped=true;
        renderHotspots();updateObjective();
      });
    });
  });
}
