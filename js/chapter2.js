"use strict";
/* ================= 第二章〈還命〉 =================
   台詞以劇本為準；劇本沒有、為了補線索或接操作而加的句子都標 [增]，
   並列在 docs/劇本修正清單.md。 */
var W="蘇挽月",J="陸景行",N="旁白",K="紙人小孩",G="顧長生";
function lines(who,arr){return arr.map(function(t){return Array.isArray(t)?t:[who,t]})}
function w2(){return lines(W,Array.prototype.slice.call(arguments))}
function j2(){return lines(J,Array.prototype.slice.call(arguments))}

ITEMS.letter2={name:"無名信",desc:"火漆缺角的信，封口寫「挽月親啟」。信裡只有一行字：景行拜堂，還是你拜堂，你選。"};
ITEMS.halfKnot={name:"半個同心結",red:true,desc:"蘇挽月自己結的半個同心結，線頭留得很長，像在等另一半接上來。"};
ITEMS.smallScissors={name:"小剪刀",desc:"剪紅繩用的小剪刀，刃口很利，柄上纏著褪色的紅布。"};
ITEMS.contract={name:"還命契",desc:"發黃的契紙，寫著借壽二十年、頭七拜堂還命。還命人的名字被墨塗掉，只剩一個「行」字邊。"};
ITEMS.sugarBag={name:"一小包紅糖",desc:"從顏料桌紅糖包裡分出來的一小包，有淡淡甜香。"};
ITEMS.halfKnotJ={name:"景行的半個同心結",red:true,desc:"三個月前她給他的那一半。他一直收在懷裡，線頭磨得有點毛了。"};
ITEMS.brushCinnabar={name:"硃砂筆",desc:"筆尖沾著硃砂。顏色最正，沒有味道。"};
ITEMS.brushRouge={name:"胭脂筆",desc:"筆毛沾著胭脂，帶一點花香。"};
ITEM_FILES.letter2=B+"item_letter.png";ITEM_FILES.halfKnot="item_half_knot";ITEM_FILES.smallScissors=B+"item_scissors.png";
ITEM_FILES.contract=B+"scene_contract.png";ITEM_FILES.sugarBag=B+"item_sugar.png";ITEM_FILES.halfKnotJ="item_half_knot";
ITEM_FILES.brushCinnabar="item_brush_cinnabar";ITEM_FILES.brushRouge="item_brush_rouge";
ITEM_HINTS.letter2="寫信的人是顧長生。他要說的事，藏在紙舖櫃檯那本帳本裡。";
ITEM_HINTS.halfKnot="它要留在頭七夜的路上。等天井開始佈置時，選它，再點神龕。";
ITEM_HINTS.smallScissors="帳本夾層不能撕。先用油燈透光看清楚，再選小剪刀沿壓痕挑開。";
ITEM_HINTS.contract="契上塗掉的名字，要和櫃檯下的師徒名冊比對。";
ITEM_HINTS.sugarBag="天井的紙人小孩只認甜的。選紅糖，再點它手裡的紅包袋。";
ITEM_HINTS.halfKnotJ="兩個半結要接在一起。神龕邊還留著她那一半的結心。";
ITEM_HINTS.brushCinnabar="硃砂點眼睛。選硃砂筆，再點紙人新娘的眼睛。";
ITEM_HINTS.brushRouge="胭脂是點腮的，不能點眼睛。";
/* 第一章已有的道具，第二章提示不同 */
var ITEM_HINTS_CH2={
  shrineKey:"要藏進三文錢才打得開的地方：天井地上的活板門。",
  copperKey:"敬完天、地、人才拿得到的地方：香爐底座。",
  coin:"三枚分兩處放：一枚給紙人小孩，兩枚沉進井底。"
};

HINTS.c2seal=["火漆上的印缺了一角。梳妝台上有三枚印章。","缺角的位置，和其中一枚印章一模一樣。","拿顧長生的方印比對火漆印，信就會拆開。"];
HINTS.c2knot=["同心結的結法，她小時候學過。左線和右線，誰先動？","左線先壓，右線後穿。最後拉緊時，要停在留一半的地方。","依左壓、右穿、拉緊的順序，拉到圖上打記號的地方放手，結好半個同心結。"];
HINTS.c2ledger=["帳本頁碼跳了一頁，紙邊有銅扳指的壓痕。","把油燈移到那張厚頁上透光，看看夾層裡藏了什麼。","透光看見還命契後，選小剪刀，沿壓痕由上往下挑開夾層。"];
HINTS.c2roster=["契上塗掉的名字，和師徒名冊上的誰對得上？","正式拜師的只有一個人。看塗墨外面露出的筆畫。","把陸景行的名字放到契上塗墨比對，確認還命人。"];
HINTS.c2child=["它捏著鑰匙不放。紙人認交換，不認搶。","給它甜的，它才鬆手。顏料桌上有紅糖。胸前木牌寫著教的順序。","選紅糖放進紅包袋，再點它捏鑰匙的手，最後點它的嘴教它說謝謝。"];
HINTS.c2frame=["先扎骨。身骨和手骨，竹篾長短不同。","身骨用長篾，手骨用短篾。左手照著她的疤做。它面對你，它的左手在你的右手邊。","長篾扎身骨、短篾扎手骨，它的左手拿掉小指，左袖收得比右袖緊，再綁線收尾。"];
HINTS.c2paste=["漿糊太稀紙會皺，太稠紙會裂。比例在中間。","先糊白衣，再貼紅紙，接著胭脂點腮。最後，圖鑑還剩一格。","調好漿糊，依白衣、紅紙、點腮的順序做。最後拿起墨筆靠近眼睛，她自己會停手。"];
HINTS.c2mirror=["字要反著寫，他照鏡子才讀得懂。先說結，再說線。","句子是：結從心起，線從手來。先鬆左，後放右。","排出「結從心起，線從手來。先鬆左，後放右，紅線引路，門自開。」"];
HINTS.c2road=["鑰匙和銅錢不能直接給他，要分散藏，讓他走完整間店。清單掛在晾紙架上。","神龕鑰匙入活板門，銅錢分給紙人小孩與井底，銅鑰匙入香爐底座。","依清單完成五處佈置，最後把半個同心結繫在神龕上。"];
HINTS.c2thread=["路鋪好了。還剩內房裡的她。","床頭字條寫著：「紅線不斷，替身不認。」","進內房，點紙人新娘，把紅線繫上。"];
HINTS.c2frameKnock=["她不能說話。但店裡有一種聲音，他一定會回頭。","他看著這邊時不能動。等他轉開。","等他轉過身，點天井中間的門框，敲三下。"];
HINTS.c2eyes=["紙人沒點眼睛，不許叫名字。先點眼睛。","硃砂點眼睛，胭脂點腮。硃砂筆在前鋪顏料桌，按左上返回就能回前鋪。","取硃砂筆點上眼睛，再叫蘇挽月的名字。"];
HINTS.c2join=["同心結一人一半。她那半的結心，還留在神龕邊。","你懷裡還有半個。","選景行的半個同心結，再點神龕。"];

SCENES.home={img:"",name:"蘇家小院與閨房"};

/* ---------------- 底圖與色調 ---------------- */
function bgCh2(scene,f){
  if(scene==="home")return art("bg_home");
  if(scene==="courtyard"&&artReady("bg_courtyard_open"))return art("bg_courtyard_open");
  if(scene==="bride")return f.pasteDone?B+"bg_inner_room.webp":art("bg_inner_empty");
  return null;
}
function tintCh2(scene,f){
  if(f.epi)return "";
  if(scene==="shop"||scene==="courtyard")return "t-night";
  if(scene==="home"&&artReady("bg_home")&&$("phone").clientWidth/$("phone").clientHeight<.5625)return "wide-bg";
  if(scene==="bride")return !f.pasteDone&&artReady("bg_inner_empty")?"":"t-dim";
  return "";
}

/* ---------------- 場景裡的東西 ---------------- */
var TABLE_SVG='<svg viewBox="0 0 400 300"><path d="M14 96L300 70L390 128L92 172Z" fill="#4a3018" stroke="#1a0d05" stroke-width="5"/><path d="M92 172L390 128V150L92 198L14 118V96Z" fill="#2c1b0c"/><path d="M34 134V268M94 196V294M372 152V262" stroke="#24150a" stroke-width="16"/><path d="M60 98L190 74M64 106L196 82M58 90L186 68" stroke="#b1945a" stroke-width="6"/><ellipse cx="226" cy="98" rx="34" ry="15" fill="#d9cba6" stroke="#5a4222" stroke-width="5"/><path d="M130 122L206 112L228 134L150 146Z" fill="#cfc09a"/><path d="M262 106L330 96L352 118L284 130Z" fill="#8c1f1c"/><circle cx="118" cy="146" r="13" fill="#b2434d" stroke="#5a4222" stroke-width="4"/></svg>';
function brideFigureHtml(){return artReady("scene_bride")?artImg("scene_bride"):'<div class="bride-crop"></div>'}
function sceneItemsCh2(f){
  var h="";
  if(S.scene==="home"&&!f.sealDone){var lp=homeArt(86,57,66,58);h+=sceneItem('<img src="'+B+'item_letter.png" alt="">',lp.x,lp.y,15,7)}
  if(S.scene==="home"&&!artReady("bg_home")){
    h+=sceneItem(artImg("seal_square"),59,54.5,8,5)+sceneItem(artImg("seal_round"),67,54.5,8,5)+sceneItem(artImg("seal_flower"),75,54.5,8,5);
  }
  if(S.scene==="courtyard"){
    h+=f.epi?sceneItem(SCENE_ITEM_ART.trapdoorOpen,56,84.6,18,8.1,"trapdoor-item")
            :sceneItem(SCENE_ITEM_ART.trapdoor,56,85,18,6.8,"trapdoor-item");
    if(f.epi){
      if(f.debtPaid)h+=sceneItem('<div class="woman-figure">'+artImg("portrait_wanyue")+"</div>",61.5,50,40,26,"figure");
      else if(f.knockDone)h+=sceneItem(brideFigureHtml(),61.5,49,22,31,"figure");
      if(!f.knockDone)h+='<div class="look-figure" id="lookFigure">'+artImg("portrait_jingxing")+"</div>";
      if(f.debtPaid&&!f.knotJoined)h+=sceneItem(artImg("item_half_knot"),75.5,59,9,6);
    }else{
      if(f.rChild)h+=sceneItem(SCENE_ITEM_ART.coin,14,55.5,6,3.4);
      if(f.rKnot)h+=sceneItem(artImg("item_half_knot"),75.5,57,9,6)+
        sceneItem('<svg class="red-line" viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M96 4C92 40 70 52 60 60S30 40 4 6" stroke="#8f1f1c" stroke-width="2" fill="none"/></svg>',61,63,28,14);
      if(f.mirrorDone&&f.roadStart)h+=sceneItem('<div class="paper" style="width:100%;height:100%"></div>',36,47,6,5.5);
    }
  }
  if(S.scene==="bride"&&!f.pasteDone&&!artReady("bg_inner_empty")){
    /* 暫代：用暗色遮住原圖裡的紙人新娘，再擺上材料桌 */
    h+='<div style="position:absolute;left:-6%;top:12%;width:54%;height:54%;background:radial-gradient(ellipse at 46% 50%,#060404 58%,rgba(6,4,4,.92) 72%,transparent 100%)"></div>'+
      sceneItem(TABLE_SVG,23,72,44,18);
  }
  return h;
}

/* ---------------- 熱區 ---------------- */
function hs(x,y,label,ls,w,h){hotspot(x,y,label,function(){say(typeof ls==="function"?ls():ls)},w,h)}
/* 閨房圖的物件分布在左右兩側，窄螢幕改成以寬度為準、靠上對齊，不裁掉兩邊 */
function homePos(x,y){
  var ph=$("phone"),W=ph.clientWidth,H=ph.clientHeight;
  if(!artReady("bg_home")||!W||!H||W/H>=.5625)return picPos(x,y);
  return{x:x,y:y*(W/.5625)/H};
}
function homeArt(x,y,px,py){return artReady("bg_home")?homePos(px,py):picPos(x,y)}
function hotspotsCh2(f){
  if(f.epi){hotspotsEpi(f);return}
  if(S.scene==="home"){
    var hp=[homeArt(20,33,9,37),homeArt(45,40,28,45),homeArt(78,39,90,41),homeArt(66,56,84,57),homeArt(86,57,66,58),homeArt(76,68,83,69),homeArt(24,76,35,79)];
    hs(hp[0].x,hp[0].y,"晾衣繩",w2("晾衣繩上掛著景行的長衫。他上次來，忘了拿走。","忘了也好。我幫他收著，他就得再來拿。"),18,22);
    hotspot(hp[1].x,hp[1].y,"往街上的大門",homeDoor,16,44);
    hotspot(hp[2].x,hp[2].y,"銅鏡",function(){
      if(!f.homeMirror){f.homeMirror=true;say(w2("鏡子裡的我，臉色比紙人還白。","笑一個。蘇挽月，笑一個再拆信。"))}
      else{f.homeMirror=false;say(w2("左手這道疤，小時候學扎紙被竹篾割的。","師傅說，扎紙的人手上都要留一道疤，才記得紙是活的。"))}
    },22,20);
    hs(hp[3].x,hp[3].y,"梳妝台上的印章",w2("梳妝台上有三枚印章。師傅的方印、景行的圓印，還有一枚沒名字的花印。","師傅的印怎麼會在我這裡？……上次幫他修印盒，他順手放的。"),18,9);
    if(!f.sealDone)hotspot(hp[4].x,hp[4].y,"信封",sealPuzzle2,17,9);
    hotspot(hp[5].x,hp[5].y,"梳妝台抽屜",knotPuzzle2,28,11);
    hs(hp[6].x,hp[6].y,"木箱",w2("箱子裡是嫁衣。還沒繡完，袖口差一圈。","……先放著。日子還沒定，不急。"),36,18);
  }
  if(S.scene==="shop"){
    hotspot(53,38,"後宅門",shopDoor2,27,40);
    hs(86,34,"紙人架",w2("架上的紙人都沒點眼睛。師傅的規矩：沒點眼睛，不許叫名字。","你們別看我。我也沒點你們的眼睛，扯平。"),27,36);
    hs(31,25,"古鐘",w2("古鐘走得好好的。戌時三刻還沒到。","師傅說吉時到，門自開。什麼吉時，要等三個月？"),20,16);
    hs(17,43.5,"茶杯",w2("我的杯子。他又幫我洗乾淨擺好了。","茶沒泡。他泡茶像熬漿糊，我說過他多少次了。"),22,6.5);
    hotspot(13,51,"櫃檯上的帳本",counter2,28,8.5);
    hotspot(27,75,"顏料桌",pigment2,46,22);
  }
  if(S.scene==="courtyard"){
    hotspot(29,37,"晾紙架",rack2,34,28);
    hotspot(46,40,"內房門",innerDoor2,12,38);
    hotspot(80,44,"神龕",shrine2,34,36);
    hotspot(24,87,"水井",well2,42,20);
    hotspot(56,85,"地面小活板門",trap2,24,10);
    hotspot(70,67,"香爐",incense2,26,17);
    hotspot(93,71,"竹籃",function(){
      if(S.selected){S.selected=null;renderInv()}
      say(f.roadStart?w2("竹籃裡是我鋸成兩截的竹竿，旁邊放了麻繩。","他得自己接。")   /* [增] 取自題九台詞 */
        :w2("竹籃裡一根長竹竿，一捆麻繩。撈井裡東西用的。"));                /* [增] */
    },16,34);
    hotspot(11,51,"紙人小孩",child2,19,22);
  }
  if(S.scene==="bride"){
    hs(78,58,"喜床",function(){return f.roadDone?w2("床頭師傅的字條寫著：『紅線不斷，替身不認。』")
      :w2("喜床鋪好了。紅被子，紅枕頭。","師傅天天來鋪。他嘴上不說，心裡比誰都怕頭七那天。","怕，還不肯說。師徒兩個，一個比一個悶。")},44,34);
    hotspot(60,33,"銅鏡",mirror2,24,20);
    hs(57,48,"梳妝台",w2("我的梳妝台。木梳還在，齒上纏著一根頭髮。","留著吧。他要是來，看見梳子，就知道我來過。"),20,8);
    if(f.pasteDone)hotspot(20,41,"紙人新娘",bride2,32,46);
    else if(artReady("bg_inner_empty")){var tb=picPos(21,61);hotspot(tb.x,tb.y,"扎紙材料桌",bench2,46,17)}
    else hotspot(23,72,"扎紙材料桌",bench2,44,20);
  }
}

/* ================= 蘇家 ================= */
function sealPuzzle2(){
  var f=S.flags;
  if(f.sealSeen){enterCloseup("c2seal");return}
  f.sealSeen=true;
  say(w2("封口寫『挽月親啟』。火漆上的印，缺了一角。","這個缺角……我好像在哪裡看過。"),function(){enterCloseup("c2seal")});
}
/* 火漆印：方形，右下角缺一塊；蠟邊流得不整齊，要看印痕本身 */
var WAX_SVG='<svg viewBox="0 0 200 200"><path d="M96 14C132 4 182 40 184 92C194 142 150 190 102 186C54 196 10 154 16 104C6 58 48 12 96 14Z" fill="#7a1715"/><path d="M96 14C132 4 182 40 184 92" stroke="#c4473b" stroke-width="5" fill="none" opacity=".7"/><path d="M52 50H150V120L124 148H52Z" fill="#5a0e0e" stroke="#3a0707" stroke-width="5"/><path d="M68 66H134V113L117 132H68Z" fill="none" stroke="#a5342c" stroke-width="6"/><path d="M124 148L150 120" stroke="#c4473b" stroke-width="4"/></svg>';
function sealUse(p){
  var f=S.flags;if(!p)return;
  if(p==="round"){failSnd();say(w2("圓的，對不上。景行的印，缺角不在這裡。","再看看。寫信的人，不會是他。他寫字比扎紙人還慢。"));return}
  if(p==="flower"){failSnd();say(w2("月亮紋。這是我自己的花印。","我總不會寫信嚇自己。……不會吧？"));return}
  f.sealDone=true;crackSnd();renderProgress();shakeEl(".wax");
  say(w2("缺角一模一樣。這是師傅的方印。","寫信的人是師傅。他還活著，卻寫這種信給我？",
    [N,"信紙展開，只有一行字：「頭七夜，紙人替身已備好。景行拜堂，還是你拜堂，你選。」"],
    "頭七夜……師傅還沒死，他怎麼知道自己的頭七？","景行拜堂，還是我拜堂。","我選我自己。","但我要先弄清楚，這到底是什麼局。"),function(){
    goBack();
    takeIntoInventory("letter2",1,86,57,function(){renderHotspots()});
  });
}
function knotPuzzle2(){
  var f=S.flags;
  if(f.knotDone){say(w2("抽屜裡只剩一段紅繩。……留著，下次再教他。"));return}      /* [增] */
  if(!f.sealDone){say(w2("抽屜裡是紅繩和小剪刀。信還沒拆，先看信。"));return}     /* [增] */
  if(f.knotSeen){enterCloseup("c2knot");return}
  f.knotSeen=true;
  say(w2("紅繩、小剪刀。都在老地方。","同心結一人一半。他的那半給他了，我的這半，我自己結。",
    "底下壓著我小時候畫的結法。畫得真醜。"),function(){enterCloseup("c2knot")});   /* 末句 [增]：事前線索 */
}
/* 小時候畫的三格圖：一、深色左線壓過右線；二、右線從圈裡穿出來；三、拉到有記號的地方 */
var KNOT_NOTE='<svg viewBox="0 0 330 120"><g fill="none" stroke-linecap="round" stroke-width="7"><path d="M78 16C70 60 50 74 28 100" stroke="#c9795f"/><path d="M28 16C36 60 58 74 82 100" stroke="#e2d2a6" stroke-width="15"/><path d="M28 16C36 60 58 74 82 100" stroke="#7a1715"/><path d="M76 88l8 13-15-1" stroke="#7a1715" stroke-width="4"/>'+
  '<circle cx="164" cy="56" r="25" stroke="#7a1715"/><path d="M206 18C194 34 176 40 164 56S150 92 138 104" stroke="#e2d2a6" stroke-width="15"/><path d="M206 18C194 34 176 40 164 56S150 92 138 104" stroke="#c9795f"/><path d="M152 100l-15 5 2-15" stroke="#c9795f" stroke-width="4"/>'+
  '<circle cx="276" cy="30" r="14" stroke="#7a1715"/><path d="M276 44V100" stroke="#7a1715"/><path d="M254 74H298" stroke="#3b2a17" stroke-width="4"/><path d="M304 64a9 9 0 1 0 0 18a12 12 0 0 1 0-18" stroke="#3b2a17" stroke-width="3"/><path d="M262 100h28" stroke="#3b2a17" stroke-width="2" stroke-dasharray="3 6"/></g><path d="M110 12V108M220 12V108" stroke="#6b5232" stroke-width="2"/><g fill="#3b2a17" font-size="15" font-family="serif"><text x="12" y="20">左</text><text x="90" y="20">右</text></g></svg>';
function cord(d,c){return '<path d="'+d+'" fill="none" stroke="#1a0605" stroke-width="17" stroke-linecap="round" opacity=".5" transform="translate(4 7)"/><path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="13" stroke-linecap="round"/><path d="'+d+'" fill="none" stroke="#e08e74" stroke-width="2" stroke-dasharray="5 9" opacity=".7"/>'}
function knotHtml(f){
  var s=f.knotStep||0,L="#7f1a18",R="#b45745",g;
  if(s===0)g=cord("M205 30C240 130 280 190 270 300",R)+cord("M155 30C120 130 80 190 90 300",L);
  else if(s===1)g=cord("M205 30C240 130 280 190 270 300",R)+cord("M155 30C90 110 90 215 175 215S260 130 180 118S110 200 232 236",L);
  else g=cord("M180 22V76M180 76C110 76 98 160 180 160S250 76 180 76",L)+cord("M180 160C130 190 150 214 180 200S214 176 180 160V276",R);
  var h=bx('<div class="paper" style="width:100%;height:100%;padding:5px 8px">'+KNOT_NOTE+"</div>",45,24,68,13.5)+
    bx('<svg viewBox="0 0 360 330" preserveAspectRatio="xMidYMid meet">'+g+"</svg>",50,55,84,42);
  var end='<svg viewBox="0 0 60 60"><circle cx="30" cy="30" r="17" fill="@" stroke="#2a0a08" stroke-width="4"/><circle cx="25" cy="24" r="5" fill="#f0b49c" opacity=".6"/></svg>';
  if(s===0)h+=target("cross",50,53,20,11,"兩條線交會的地方")+piece("L",end.replace("@",L),27,70,17,9,"左邊線頭")+piece("R",end.replace("@",R),73,70,17,9,"右邊線頭");
  if(s===1)h+=target("loop",48,49,20,11,"繩圈")+piece("L",end.replace("@",L),62,63,15,8,"左邊線頭")+piece("R",end.replace("@",R),71,72,17,9,"右邊線頭");
  if(s===2)h+='<div class="bx" style="left:62%;top:74%;width:16%;height:.4%;background:#d9c08c"></div><div class="bx" style="left:74%;top:74%;color:#d9c08c;font-size:20px">☾</div>'+
    target("less",50,68.8,34,4.6,"稍微拉緊")+target("half",50,74,38,5,"拉到記號處")+target("over",50,80.6,38,7,"一路拉到底")+
    piece("tail",end.replace("@",R),50,64,17,8,"垂下的線尾");
  return h;
}
function knotUse(p,t){
  var f=S.flags,s=f.knotStep||0;if(!p)return;
  function scatter(ls){f.knotStep=0;failSnd();paperSnd();renderHotspots();say(ls)}
  if(s===0){
    if(p==="R"){scatter(w2("散了。左線先壓，右線後穿。急不得。","結和人一樣，急了就散。景行那個笨蛋，永遠學不會。"));return}
    f.knotStep=1;threadSnd();renderHotspots();return;
  }
  if(s===1){
    if(p==="L"){scatter(w2("左線壓過去了，就別再動它。重來。"));return}            /* [增] */
    f.knotStep=2;threadSnd();renderHotspots();return;
  }
  if(t==="less"){tone(380,.15,"triangle",.06);say(w2("還鬆著。再拉一點。"));return}   /* [增] */
  if(t==="over"){f.knotStep=2;failSnd();say(w2("拉過頭，就成死結了。要留一半給他接。"));return}  /* [增] */
  f.knotDone=true;successSnd();renderProgress();goBack();
  takeIntoInventory("halfKnot",1,60,60,function(){
    takeIntoInventory("smallScissors",1,76,68,function(){
      say(w2("好了。半個結，配半句話。","剩下的半句，等拜堂那天再說。……跟誰拜，都一樣。"));
    });
  });
}
function homeDoor(){
  var f=S.flags;
  if(!f.sealDone){say(w2("信還沒拆。先弄清楚是誰寄的，再出門。"));return}          /* [增] */
  if(!f.knotDone){say(w2("還差半個結。紅繩在梳妝台抽屜裡，結好了再走。"));return}   /* [增] */
  say(w2("去紙舖。師傅今晚去鎮外送紙人，景行也跟著去了。","店裡沒人。正好，我一個人查。","查清楚了，再決定要不要告訴他。……多半是不要。"),function(){
    S.history=[];doorOpenSnd();goScene("shop");
  });
}

/* ================= 前鋪 ================= */
function pigment2(){
  var f=S.flags;
  if(f.sugarBagTaken){say(w2("字條壓好了。他要是還拿錯，我真的笑他。"));return}     /* [增] */
  f.sugarBagTaken=true;
  say(w2("硃砂、胭脂、紅糖，三包紅粉排在一起。","我下午才提醒景行別拿錯。……字條也給他留一張吧，省得他真拿硃砂當糖。",
    [N,"「紅糖別跟硃砂放一起。景行，你要是拿錯，我做鬼也要笑你。——挽月」"],
    [N,"落款畫了一枚小月亮。"],
    "分一小包走。天井那個守夜的孩子，只認甜的。"),function(){             /* 末句 [增]：改自舞台指示 */
    takeIntoInventory("sugarBag",1,27,75,function(){});
  });
}
function counter2(){
  var f=S.flags;
  if(f.rosterDone){say(w2("帳本夾層空了。頁碼從此對不上了。"));return}             /* [增] 改自舞台指示 */
  if(f.ledgerDone){
    if(f.rosterSeen){enterCloseup("c2roster");return}
    f.rosterSeen=true;
    say(w2("師徒名冊。正式拜師的，只有景行一個。","我的名字寫在邊上，旁邊註著『旁學』。師傅連這個都記得清清楚楚。",
      "墨塗得很急，沒塗滿。筆畫的尾巴還露在外面。"),function(){enterCloseup("c2roster")});  /* 末句 [增]：事前線索 */
    return;
  }
  if(f.ledgerSeen){enterCloseup("c2ledger");return}
  f.ledgerSeen=true;f.page=3;
  say(w2("帳本是師傅的字。最後一頁，只寫了景行的名字，後面空著。","師傅從不留空帳。空著，是在等什麼填進去？"),function(){enterCloseup("c2ledger")});
}
/* 帳本：右頁在前、左頁在後。廿二之後直接是廿四，廿四那張特別厚 */
var LEDGER=[
  {r:"十九",l:"二十",rt:"紙馬一對　銀二角<br>紙轎一頂　銀五角<br>童男童女　銀四角",lt:"金銀紙　二十刀<br>白燈籠　一雙<br>東街李家　未付"},
  {r:"廿一",l:"廿二",rt:"紙屋一座　銀八角<br>竹篾　三綑<br>漿粉　二斤",lt:"紙傘一把<br>紅紙　半刀<br>送鎮外　頭七用"},
  {r:"廿四",l:"廿五",rt:"白紙　一刀<br>硃砂　半兩",lt:"胭脂　一盒<br>紅被一床<br>喜燭一對"},
  {r:"廿六",l:"",rt:"<b style='font-size:22px'>陸景行</b>",lt:""}
];
function ledgerHtml(f){
  var i=f.page==null?3:f.page,p=LEDGER[i],h="";
  /* 用暫代圖或正式圖都蓋上自己的頁碼與內容 */
  function pg(x,no,txt){return bx('<div class="vtext ledger-page" style="width:100%;height:100%">'+txt+"</div>",x,46,30,24)+bx('<div class="ledger-no" style="text-align:center">'+no+"</div>",x,66.4,20,3)}
  h+=pg(73,p.r,i===2&&f.ledgerLit?"":p.rt)+pg(27,p.l,p.lt);
  if(i<3)h+=target("next",13,66.5,24,9,"往後翻頁",'<svg viewBox="0 0 100 60"><path d="M4 56L4 20Q30 44 62 56Z" fill="#a58a56" stroke="#5a4222" stroke-width="3"/></svg>');
  if(i>0)h+=target("prev",87,66.5,24,9,"往前翻頁",'<svg viewBox="0 0 100 60"><path d="M96 56L96 20Q70 44 38 56Z" fill="#a58a56" stroke="#5a4222" stroke-width="3"/></svg>');
  if(i!==2)h+=target("page",73,45,36,32,"右頁");
  if(i===2){
    h+=bx('<svg viewBox="0 0 80 80"><circle cx="40" cy="40" r="32" fill="none" stroke="#6d4f27" stroke-width="7" opacity=".6"/></svg>',84,48,12,7);
    h+=target("page",73,45,36,32,"右邊的厚頁",'<span class="under-text vtext'+(f.ledgerLit?" on":"")+'" id="underText" style="--lx:50%;--ly:50%">還命契<br>借壽二十年<br>頭七拜堂</span>');
    if(f.ledgerLit)[0,1,2,3].forEach(function(n){
      h+='<button class="bt notch-t" data-notch="'+n+'" aria-label="夾層壓痕 '+(n+1)+'" style="z-index:7;left:89%;top:'+(35+n*7)+'%;width:14%;height:7%"><span class="notch'+((f.cut||0)>n?" cut":"")+'" style="margin-left:50%;width:1px"></span></button>';
    });
  }
  h+=piece("lamp",'<svg viewBox="0 0 120 150"><defs><radialGradient id="lg"><stop stop-color="#fff2c0"/><stop offset=".4" stop-color="#ffb648" stop-opacity=".75"/><stop offset="1" stop-color="#ff8a1c" stop-opacity="0"/></radialGradient></defs><circle cx="60" cy="42" r="60" fill="url(#lg)" opacity=".75"/><path d="M60 14C74 36 74 52 60 60C46 52 46 36 60 14Z" fill="#ffdf8a"/><path d="M32 74Q60 58 88 74L80 104H40Z" fill="#7a5a28" stroke="#2c1a08" stroke-width="4"/><path d="M52 104H68V130H52Z" fill="#5d431c"/><ellipse cx="60" cy="134" rx="36" ry="9" fill="#6b4e22" stroke="#2c1a08" stroke-width="4"/></svg>',22,79.5,20,13,"油燈");
  return h;
}
function ledgerMount(box,f){
  function i0(){return f.page==null?3:f.page}
  var under=box.querySelector("#underText");
  function lightAt(x,y){
    if(!under)return;var r=under.getBoundingClientRect();
    under.style.setProperty("--lx",(x-r.left)+"px");under.style.setProperty("--ly",(y-r.top)+"px");
    under.classList.toggle("on",f.ledgerLit||(x>r.left-30&&x<r.right+30&&y>r.top-50&&y<r.bottom+30));
  }
  wirePieces(box,function(p,t){
    if(t==="next"||t==="prev"){
      if(p)return;
      f.page+=t==="next"?1:-1;f["pg"+f.page]=true;paperSnd();renderHotspots();
      if(f.pg1&&f.pg2&&!f.gapSeen){f.gapSeen=true;
        say(w2("頁碼跳了一頁。紙邊有個圓壓痕——師傅銅扳指壓的。","夾層。師傅藏東西，永遠藏在最順手的地方。"))}
      return;
    }
    if(t!=="page")return;
    if(p==="lamp"&&i0()!==2){say(w2("這頁照不出什麼。薄薄一張，就是普通的紙。"));return}      /* [增] */
    if(p==="lamp"){
      if(f.ledgerLit)return;
      f.ledgerLit=true;f.cut=0;successSnd();renderHotspots();
      say(w2([N,"油燈光透進紙頁，夾層裡浮出「還命契」三個字。"],"還命契……","借壽二十年。死後頭七，徒弟拜堂還命。","還命人的名字，被墨塗掉了。只剩一個『行』字邊。",
        "夾層封得很密，只有壓痕那一道能下手。"));                             /* 末句 [增] */
      return;
    }
    if(S.selected==="smallScissors"&&f.ledgerLit){say(w2("別從中間下手。沿著書邊那道壓痕，從上面開始。"));return}      /* [增] */
    if(useSel("smallScissors")){say(w2("還不知道裡面有什麼，不能亂剪。先看清楚。"));return}  /* [增] */
    if(S.selected){S.selected=null;renderInv()}
    failSnd();
    say(f.ledgerLit?w2("不能撕。撕了，師傅回來第一個罵我，第二個罵景行沒看好店。","要用利一點的東西，沿著壓痕挑。")     /* 後句 [增] */
      :w2("不能撕。撕了，師傅回來第一個罵我，第二個罵景行沒看好店。","舉到燈前看看。紙薄，藏不住字。"));
  },{onMove:function(id,x,y){if(id==="lamp")lightAt(x,y-20)}});
  /* 沿壓痕挑開：由上往下滑過，或依序點四段 */
  var notches=box.querySelectorAll("[data-notch]"),down=false;
  function hitNotch(n){
    if(S.busy||n!==(f.cut||0))return;
    if(S.selected!=="smallScissors"){
      if(!down)say(w2("徒手挑不開。剪刀在我身上。"));                           /* [增] */
      return;
    }
    f.cut=n+1;noiseBurst(.05,.18,3000);
    notches[n].firstChild.classList.add("cut");
    if(f.cut===4){down=false;ledgerOpen()}
  }
  Array.prototype.forEach.call(notches,function(el){
    var n=+el.getAttribute("data-notch");
    el.addEventListener("pointerdown",function(e){
      audio();down=true;
      if(S.selected!=="smallScissors"){down=false;hitNotch(f.cut||0);return}
      if(n>(f.cut||0)){tone(300,.12,"triangle",.05);say(w2("從上面開始，一段一段來。"));down=false;return}   /* [增] */
      hitNotch(n);e.preventDefault();
    });
    el.addEventListener("click",function(e){if(e.detail===0)hitNotch(n)});
  });
  box.onpointermove=function(e){
    if(!down||S.busy)return;
    var el=document.elementFromPoint(e.clientX,e.clientY);el=el&&el.closest&&el.closest("[data-notch]");
    if(el)hitNotch(+el.getAttribute("data-notch"));
  };
  box.onpointerup=box.onpointercancel=function(){down=false};
}
function ledgerOpen(){
  var f=S.flags;
  f.ledgerDone=true;S.selected=null;take("smallScissors");successSnd();paperSnd();renderProgress();
  goBack();
  takeIntoInventory("contract",1,30,51,function(){
    say([[N,"櫃檯的零錢匣被帳本頂開一條縫，裡面躺著三枚舊銅錢。"]],function(){      /* [增] 改自舞台指示 */
    takeIntoInventory("coin",3,30,51,function(){
      say(w2("三枚銅錢。先帶著，說不定用得上。","師傅，你到底借了什麼，要拿徒弟還？"),function(){renderHotspots()});
    });
    });
  });
}
/* 名冊對契：塗墨蓋不滿，露出「陸」的耳邊、「景」的下腳、「行」的左撇 */
function blotSvg(reveal){
  return '<svg viewBox="0 0 90 240"><g font-family="serif" font-weight="900" font-size="62" fill="#2a1a0c" text-anchor="middle"><text x="45" y="64">陸</text><text x="45" y="140">景</text><text x="45" y="216">行</text></g>'+
    '<g fill="#0d0806" style="transition:opacity 1.6s;opacity:'+(reveal?.12:1)+'"><path d="M27 6Q58 0 80 16Q88 44 78 62Q50 74 29 58Q20 30 27 6Z"/><path d="M10 84Q46 74 82 88Q86 112 78 124Q48 132 14 122Q4 102 10 84Z"/><path d="M36 160Q64 150 84 166Q88 200 76 222Q52 226 38 212Q30 186 36 160Z"/></g></svg>';
}
function rosterHtml(f){
  var h=bx('<div class="paper" style="width:100%;height:100%"></div>',50,36,70,41)+
    bx('<div class="vtext" style="width:100%;height:100%;font-size:19px;color:#2f2010">還命契<br>借壽二十年<br>死後頭七</div>',69,33,24,31)+
    bx('<div class="vtext" style="font-size:19px;color:#2f2010">由徒</div>',45,20,8,8)+
    target("blot",44,36.5,17,25,"契上塗墨的名字",'<span id="blot" style="display:block;width:100%;height:100%">'+blotSvg(f.rosterDone)+"</span>")+
    bx('<div class="vtext" style="font-size:19px;color:#2f2010">拜堂還命</div>',28,33,8,31);
  function strip(n,sm){return '<span class="name-strip paper"><span>'+n+" <small>"+sm+"</small></span></span>"}
  h+=bx('<div style="width:100%;height:100%;background:#1c0f07;border:2px solid #5a4222;border-radius:4px"></div>',50,72.5,76,24)+
    piece("gu",strip("顧長生","掌櫃"),72,72.5,17,21,"顧長生，掌櫃")+piece("lu",strip("陸景行","拜師"),50,72.5,17,21,"陸景行，拜師")+piece("su",strip("蘇挽月","旁學"),28,72.5,17,21,"蘇挽月，旁學");
  return h;
}
function rosterUse(p){
  var f=S.flags;if(!p)return;
  if(p==="gu"){failSnd();say(w2("師傅自己的名字，對不上塗墨的輪廓。","欠債的人，名字反而不寫在契上。這是什麼規矩？"));return}
  if(p==="su"){failSnd();say(w2("蘇挽月……筆畫對不上。","我沒拜師，契上沒有我。信上卻寫著我可以選。","選，是我自己選的。不是契逼的。記住了。"));return}
  f.rosterDone=true;successSnd();renderProgress();$("blot").innerHTML=blotSvg(false);
  S.busy=true;setTimeout(function(){var g=$("blot").querySelector("g:last-child");if(g)g.style.opacity=.12},60);
  setTimeout(function(){S.busy=false;
    say(w2([N,"塗墨下的字跡，在燈光裡一點一點透出來。"],"陸景行。","師傅年輕時借了二十年壽，救了滿鎮的孩子，也救了他。","現在，要他把命還回去。拜堂，做紙人，永遠留在店裡。","不行。","他是我未婚夫。要替，我替他。","師傅信上說，紙人替身已備好。走，去後宅看看，他備了什麼。"),function(){
      take("letter2");goBack();
    });
  },1700);
}
function shopDoor2(){
  var f=S.flags;
  if(!f.rosterDone){say(f.ledgerDone?w2("契上塗掉的是誰，還沒看清楚。名冊在櫃檯下。"):w2("不急著進後宅。師傅的事，先看師傅的帳。"));return}  /* [增] */
  if(!f.sugarBagTaken){say(w2("空手去不行。天井那個守夜的孩子，只認甜的。","顏料桌上有紅糖。"));return}     /* [增] */
  goScene("courtyard",true);
}

/* ================= 天井 ================= */
function wrongPlace(ls){S.selected=null;renderInv();say(ls)}
function rack2(){
  var f=S.flags;if(S.selected){S.selected=null;renderInv()}
  if(!f.roadStart){
    say(w2("拿傘的寫『天』，拿鋤頭的寫『地』，拿紅線的寫『人』，由高到低掛著。","師傅排東西從不亂排。頭七夜景行要是來，看見這個，就懂香怎麼點。"));
    return;
  }
  function li(done,t){return '<div style="margin:7px 0;'+(done?"text-decoration:line-through;opacity:.5":"")+'">'+t+"</div>"}
  openModal(modalHead("清單","",B+"bg_courtyard.webp")+'<div class="modal-body" style="font-size:16px">'+
    li(f.rTrap,"神龕鑰匙，三文錢才打得開的地方。")+li(f.rChild,"一文，給守夜的孩子。")+li(f.rWell,"兩文，沉到他要彎腰才看得見的地方。")+
    li(f.rIncense,"內房鑰匙，敬完天地人才拿得到。")+li(f.rKnot,"半個結，繫在他最後要開的那扇門上。")+
    '</div><div style="text-align:right;color:#7a1715;font-size:20px">☾</div>'+closeBtnHtml());
  wireClose();
}
function shrine2(){
  var f=S.flags;
  if(f.roadStart&&!f.rKnot&&S.selected==="halfKnot"){
    useSel("halfKnot");take("halfKnot");f.rKnot=true;threadSnd();renderHotspots();
    say(w2([N,"她把左腕的半個同心結解下，繫在神龕鎖孔旁。紅線沿著石板縫，一路延伸回內房。"],"結繫在這裡。先鬆左，後放右——鏡子裡都寫了。"),roadCheck);
    return;
  }
  if(S.selected){wrongPlace(w2(f.roadStart?"神龕是他最後要開的門。這裡只繫結，不放別的。":"先別動神龕裡的東西。"));return}  /* [增] */
  if(f.rKnot){say(w2("結繫好了。照片還在裡面，看著外面。"));return}               /* [增] */
  if(f.shrineSeen2){enterCloseup("c2shrine");return}
  f.shrineSeen2=true;enterCloseup("c2shrine");
  say(w2("神龕開著。裡面是一張紙人的照片，穿著景行的長衫，臉是景行的臉。","照片背後寫著：『頭七，紙人替身已備好。』","師傅扎了個假景行，想騙過陰司。可紙人沒有心，騙不過的。","缺一個活人的願。……我有。"));
}
function incense2(){
  var f=S.flags;
  if(f.roadStart&&!f.rIncense&&useSel("copperKey")){
    take("copperKey");f.rIncense=true;noiseBurst(.14,.3,900);renderHotspots();
    say(w2("內房鑰匙，放香爐底座。敬完天、地、人，才拿得到。","師傅的規矩，一條都不能少。少一條，契就多一分力氣。"),roadCheck);return;
  }
  if(S.selected){wrongPlace(w2("香爐底座的暗格，只放得下內房那把銅鑰匙。"));return}        /* [增] */
  if(f.rIncense){say(w2("鑰匙在底座裡了。香，等他自己點。"));return}               /* [增] */
  say(w2("香爐底座是空的。鑰匙還沒放進去。","內房的銅鑰匙掛在我腰上。等下我來放進底座。敬完天地人，才拿得到——師傅的規矩，我照辦。"));
}
function well2(){
  var f=S.flags;
  if(f.roadStart&&!f.rWell&&S.selected==="coin"){
    if((S.inv.coin||0)<2){wrongPlace(w2("井底要兩枚。"));return}
    S.selected=null;take("coin",2);f.rWell=true;dropSnd();setTimeout(dropSnd,520);renderHotspots();
    say(w2([N,"銅錢落水，兩聲輕響。水裡的她，慢了半拍。"],"兩枚，沉井底。他要用竹竿撈，竹竿我鋸成兩截了，他得自己接。","接竹竿的時候，他手是穩的。手穩，心就穩。"),roadCheck);return;
  }
  if(S.selected==="coin"&&!f.roadStart){wrongPlace(w2("錢先留著。還不到用的時候。"));return}      /* [增] */
  if(S.selected){wrongPlace(w2("這個丟進井裡，他就真的拿不回來了。"));return}              /* [增] */
  if(f.rWell){say(w2("兩枚都沉下去了。看得見，撈不著。"));return}                  /* [增] */
  say(w2("井很深。往下看，只有自己的臉。",[N,"水面裡的她，慢了半拍才跟上她的動作。"],"……剛才水裡那張臉，是不是慢了？","別自己嚇自己。蘇挽月，你還有事要做。"));
}
function trap2(){
  var f=S.flags;
  if(f.roadStart&&!f.rTrap&&useSel("shrineKey")){
    take("shrineKey");f.rTrap=true;noiseBurst(.2,.3,700);tone(150,.3,"triangle",.14,96);renderHotspots();
    say(w2("神龕鑰匙，藏進活板門。三文錢才打得開。","一文買路，三文開門。對聯我都給他寫好了。"),roadCheck);return;
  }
  if(S.selected&&!f.roadStart){wrongPlace(w2("還不到藏東西的時候。替身都還沒扎好。"));return}      /* [增] */
  if(S.selected){wrongPlace(w2("暗格很小，只放得下一把小鑰匙。"));return}                 /* [增] */
  if(f.rTrap){say(w2("蓋好了。三個錢槽都空著，等他來。"));return}                  /* [增] */
  say(w2("地上這塊小鐵板底下有暗格，三個錢槽。師傅以前拿它藏私房錢。"));               /* [增] */
}
function child2(){
  var f=S.flags;
  if(f.roadStart&&!f.rChild&&S.selected==="coin"){
    S.selected=null;take("coin",1);f.rChild=true;renderHotspots();
    say(w2([K,"甜的。甜的才鬆手。"],"對，記住了。他給你紅糖，你就把銅錢給他。","不給命。誰的命都不給。"),roadCheck);return;
  }
  if(f.childDone){
    if(S.selected){wrongPlace(w2([K,"不要。不要。"],"它只收甜的，只管一枚錢。別的不給它。"));return}  /* [增] */
    say(w2([K,"給糖。不給命。"],"對，記住了。"));return;                             /* [增] 改自劇本 */
  }
  if(f.childSeen){enterCloseup("c2child");return}
  f.childSeen=true;
  say(w2("守夜的紙人小孩，師傅新扎的。手裡捏著神龕鑰匙，不肯放。","眼睛沒點，不許叫名字。那我就不叫你，我教你規矩。"),function(){enterCloseup("c2child")});
}
function childHtml(f){
  var s=f.childStep||0,A=artReady("cu_child"),b=A?picPos(36,65):picPos(27,58),k=A?picPos(58,65):picPos(73,58),m=A?picPos(49,39):picPos(50,33),t=A?picPos(50,53):picPos(50,49),h=A?picPos(50,24.5):picPos(50,18),kw=A?24:28;
  var out=target("bag",b.x,b.y,kw,15,"空紅包袋")+target("hand",k.x,k.y,kw,15,"捏著鑰匙的手")+target("mouth",m.x,m.y+1,26,9,"它的嘴")+
    bx('<div style="width:100%;height:100%;display:grid;place-items:center;color:#e8d9b0;font-weight:900;font-size:17px;letter-spacing:.3em;text-indent:.3em;border:1px solid #8a6d42;background:repeating-linear-gradient(91deg,rgba(0,0,0,.24) 0 2px,transparent 2px 7px),linear-gradient(180deg,#43301d,#241708);box-shadow:0 5px 9px rgba(0,0,0,.6)">收放謝</div>',t.x,t.y,27,5.2);
  if(s>=1)out+=bx('<img src="'+B+'scene_sugar.png" alt="">',b.x,b.y-4,10,6);
  if(s<2)out+=bx('<img src="'+B+'scene_shrine_key.png" alt="">',k.x-(A?6:0),k.y+3,14,9);
  if(s===2)out+=bx('<img src="'+B+'scene_shrine_key.png" alt="">',k.x,k.y+9,14,9);
  if(s>=3)out+=bx('<div class="paper vtext" style="width:100%;height:100%;display:grid;place-items:center;font-size:14px;letter-spacing:.05em">給糖不給命</div>',h.x,h.y+1,9,13);
  return out;
}
function childUse(p,t){
  var f=S.flags,s=f.childStep||0;
  if(s===0){
    if(t==="bag"){
      if(useSel("sugarBag")){
        take("sugarBag");f.childStep=1;successSnd();renderHotspots();
        say(w2("紅糖。甜的。給你，不給命。",[K,"……甜的。"],"對。記住這句話：給糖，不給命。頭七夜有人來，你就這樣跟他換。"));
      }else if(S.selected)wrongPlace(w2([K,"……"],"它看都不看。要甜的。"));           /* [增] */
      else say(w2("紅包袋是空的。總要先放點什麼，它才肯跟我換。"));              /* [增] */
      return;
    }
    if(S.selected){wrongPlace(w2("先放進紅包袋。東西要從那裡收。"));return}          /* [增] */
    failSnd();
    if(t==="hand"){shakeEl('[data-target="hand"]');say(w2([N,"紙人小孩把鑰匙捏得更緊，紙手指發出細響。"],"搶不得。紙人認交換，不認搶。","給它甜的，它才鬆手。扎紙的人都懂。"))}
    else say(w2([N,"紙人小孩搖了搖頭。"],"什麼都還沒收，它不知道要謝什麼。"));       /* [增] */
    return;
  }
  if(S.selected){S.selected=null;renderInv()}
  if(s===1){
    if(t==="hand"){
      f.childStep=2;tone(620,.2,"triangle",.09);paperSnd();renderHotspots();
      say(w2([N,"紙人小孩慢慢鬆手，神龕鑰匙落進蘇挽月的掌心。"],"收了，就要放。這是第二條。"));   /* 後句 [增] */
    }else if(t==="mouth"){failSnd();say(w2([N,"紙人小孩搖了搖頭，手還捏著。"],"收了糖，先鬆手。"))}  /* [增] */
    else say(w2("糖它收好了。"));                                              /* [增] */
    return;
  }
  if(s===2){
    if(t!=="mouth"){say(w2("手鬆開了。還差一句話。"));return}                     /* [增] */
    f.childStep=3;f.childDone=true;f.shrineKeyTaken=true;successSnd();renderHotspots();renderProgress();
    say(w2([K,"……謝謝。"],"會說謝謝了。師傅扎的紙人，怎麼一個比一個有禮貌。",[N,"她在它頭頂貼上字條：「給糖不給命」。"]),function(){
      goBack();
      takeIntoInventory("shrineKey",1,14,55,function(){
        say(w2("鑰匙我先拿走。等下，我還要把它藏起來，藏到他找得到、又不會太容易的地方。"));
      });
    });
  }
}
function innerDoor2(){
  var f=S.flags;
  if(!f.childDone){say(w2("內房虛掩著。先把守夜的安頓好，它手裡那把鑰匙，我用得到。"));return}   /* [增] */
  if(S.selected){S.selected=null;renderInv()}
  goScene("bride",true);
}
/* 題九：鏡字寫完回到天井就開始 */
function enterCh2(){
  var f=S.flags;
  if(S.scene==="courtyard"&&!f.epi&&f.mirrorDone&&!f.roadStart&&!S.view){
    f.roadStart=true;renderHotspots();
    say(w2("頭七夜他會來。喜帖會自己找上他，門會敲三下。","我要讓他走完整間店，一步一步走到神龕前。走得越慢，越安全。","鑰匙不能直接給。直接給，他會衝進來替我。",
      "要放的東西我寫下來了，掛在晾紙架上。放完一樣，劃掉一樣。"),function(){       /* 末句 [增]：清單位置 */
      takeIntoInventory("copperKey",1,50,70,function(){renderHotspots()});
    });
  }
}
function roadCheck(){
  var f=S.flags;
  if(!(f.rTrap&&f.rChild&&f.rWell&&f.rIncense&&f.rKnot)||f.roadDone)return;
  f.roadDone=true;successSnd();renderProgress();
  say(w2("景行，路鋪好了。","你走的時候，慢一點。別怕，我在終點等你。",[N,"她把還命契壓進神龕照片後面。契要收人，就得先過她這一關。"],"只剩最後一步。內房裡，還有一個我。"),function(){  /* 末句 [增] */
    take("contract");renderHotspots();
  });
}

/* ================= 內房 ================= */
function bench2(){
  var f=S.flags;
  if(f.benchSeen){enterCloseup("c2bench");return}
  f.benchSeen=true;
  say(w2("竹篾、漿糊、紅紙、白紙，都備齊了。","師傅備的是替身的材料。我來扎一個新娘。","扎得像我，契才會認我，不認他。"),function(){
    enterCloseup("c2bench");
    say(w2("先扎骨。骨不正，紙再好也站不穩。師傅的話，我都記著。","身骨用長篾，手骨用短篾。來吧。"));
  });
}
/* 骨架與紙衣：同一張圖，依進度疊上去 */
function dollSvg(f){
  var b="#b89a5c",d="#54401d",L=f.layer||0,g='<svg viewBox="0 0 300 420"><g fill="none" stroke-linecap="round">';
  function st(p,w){return '<path d="'+p+'" stroke="'+d+'" stroke-width="'+(w+4)+'"/><path d="'+p+'" stroke="'+b+'" stroke-width="'+w+'"/>'}
  if(f.spine)g+=st("M150 108V392",8)+st("M150 150Q104 270 92 392M150 150Q196 270 208 392",5)+st("M92 392Q150 412 208 392M112 270Q150 286 188 270",5);
  else g+='<path d="M150 108V392M150 150Q104 270 92 392M150 150Q196 270 208 392" stroke="#cbb98f" stroke-width="2" stroke-dasharray="6 9" opacity=".55"/>';
  if(f.arms)g+=st("M150 152L74 214L60 262M150 152L226 214L240 262",6);
  else g+='<path d="M150 152L74 214L60 262M150 152L226 214L240 262" stroke="#cbb98f" stroke-width="2" stroke-dasharray="6 9" opacity=".55"/>';
  g+="</g>";
  if(L>=1)g+='<path d="M120 142L62 206L44 252L82 268L112 224L104 300L80 398Q150 424 220 398L196 300L188 224L222 262L252 250L238 206L180 142Z" fill="#ddd0ad" stroke="#7b6a48" stroke-width="3"/><path d="M150 150V402M118 250L104 396M182 250L196 396" stroke="#9c8b65" stroke-width="2" opacity=".7"/>';
  if(L>=2)g+='<path d="M120 142L58 206L38 256L84 272L112 228L106 330L92 372Q150 390 208 372L194 330L188 228L222 266L250 254L240 206L180 142L150 196Z" fill="#8c1d1b" stroke="#3c0a0a" stroke-width="3"/><path d="M120 142L150 196L180 142" fill="none" stroke="#d8b36a" stroke-width="5"/><path d="M118 340Q150 352 182 340M110 300Q150 314 190 300" stroke="#c98d4a" stroke-width="2" fill="none"/>';
  if(f.handsDone)g+='<path d="M222 258L250 250" stroke="#e2c07a" stroke-width="5"/>';
  g+='<g transform="rotate('+(f.tilt?-11:0)+' 150 110)" style="transition:transform 2s"><ellipse cx="150" cy="70" rx="40" ry="48" fill="#dccfac" stroke="#7b6a48" stroke-width="3"/>';
  if(L>=2)g+='<path d="M108 60Q112 16 150 14Q188 16 192 60Q176 36 150 36Q124 36 108 60Z" fill="#1c1310"/><circle cx="124" cy="28" r="8" fill="#b3473c"/><circle cx="150" cy="18" r="9" fill="#d9c9a0"/><circle cx="176" cy="28" r="8" fill="#b3473c"/>';
  if(L>=3)g+='<circle cx="129" cy="84" r="9" fill="#b33a35" opacity=".8"/><circle cx="172" cy="90" r="9" fill="#b33a35" opacity=".8"/><circle cx="136" cy="68" r="2.6" fill="#181008"/><circle cx="165" cy="68" r="2.6" fill="#181008"/><path d="M144 100q6 4 12 0" stroke="#8c1d1b" stroke-width="4" fill="none"/>';
  return g+"</g></svg>";
}
/* 放大的紙人雙手。它面對玩家：它的右手在畫面左邊，左手在畫面右邊；拇指朝內 */
function handSvg(side,f){
  var out='<svg viewBox="0 0 160 240"><g transform="'+(side==="R"?"":"translate(160 0) scale(-1 1)")+'"><path d="M52 6H106V58H52Z" fill="#c9bb95" stroke="#6b5a38" stroke-width="3"/><path d="M46 104Q50 74 78 70Q108 74 114 104L108 138H52Z" fill="none" stroke="#54401d" stroke-width="10"/><path d="M46 104Q50 74 78 70Q108 74 114 104L108 138H52Z" fill="none" stroke="#b89a5c" stroke-width="6"/></g></svg>';
  return out;
}
/* 每根手指：[相對手掌中心 x%, y%, 長度]，以畫面左手（它的右手）為準；4 是小指，在外側 */
var FINGERS=[[8.6,-1,7],[5,7.5,10],[.6,8.6,11.5],[-3.8,7.8,10.4],[-8,5,7.6]];
function handsHtml(f){
  var out="",names=["拇指","食指","中指","無名指","小指"];
  [["R",27,1],["L",73,-1]].forEach(function(a){
    var side=a[0],cx=a[1],m=a[2],cuff=f["cuff"+side]||0;
    out+=bx(handSvg(side,f),cx,45,34,22);
    FINGERS.forEach(function(p,i){
      if(f.cutSide===side&&f.cutFinger===i)return;
      var x=cx+p[0]*m,deg=[-52,-12,0,9,24][i]*m;
      out+=target("f"+side+i,x,45+p[1]+1,i===0?8.6:7.2,p[2],"它的"+(side==="L"?"左手":"右手")+names[i],'<svg viewBox="0 0 24 100" preserveAspectRatio="none" style="transform:rotate('+deg+'deg)"><path d="M12 6V94" stroke="#54401d" stroke-width="13" stroke-linecap="round"/><path d="M12 6V94M12 50h.1" stroke="#b89a5c" stroke-width="8" stroke-linecap="round"/></svg>');
    });
    out+=target("cuff"+side,cx,37,30,7,"它的"+(side==="L"?"左":"右")+"袖口",'<svg viewBox="0 0 200 70" preserveAspectRatio="none"><path d="M'+(20+cuff*24)+' 34Q100 '+(52+cuff*4)+" "+(180-cuff*24)+' 34" stroke="#8c1d1b" stroke-width="'+(8+cuff*2)+'" fill="none"/><path d="M'+(10+cuff*8)+" 4L"+(24+cuff*24)+" 62M"+(190-cuff*8)+" 4L"+(176-cuff*24)+' 62" stroke="#ddd0ad" stroke-width="10"/></svg>');
  });
  return out;
}
/* 扎紙圖鑑：師傅畫的次序，題六、題七共用 */
var GUIDE_SVG='<svg viewBox="0 0 330 74"><g fill="none" stroke="#4a3519" stroke-width="3"><path d="M30 14V62M30 26L14 44M30 26L46 44"/><path d="M96 20L78 62H114Z" fill="#efe6cc"/><path d="M162 20L144 62H180Z" fill="#a3302a"/><circle cx="228" cy="38" r="20"/><circle cx="294" cy="38" r="20"/></g><circle cx="220" cy="44" r="5" fill="#b33a35"/><circle cx="236" cy="44" r="5" fill="#b33a35"/><path d="M280 24L308 54M308 24L280 54" stroke="#a3302a" stroke-width="4"/><circle cx="287" cy="35" r="2.4" fill="#222"/><circle cx="301" cy="35" r="2.4" fill="#222"/><path d="M56 38h8M126 38h8M190 38h8M256 38h8" stroke="#4a3519" stroke-width="3"/></svg>';
function benchHtml(f){
  var h=bx('<div class="paper" style="width:100%;height:100%;padding:4px 10px">'+GUIDE_SVG+"</div>",46,19.5,70,8);
  function sticks(n,len){var s="",i;for(i=0;i<n;i++)s+='<path d="M'+(10+i*9)+" "+(100-len)+"L"+(14+i*8)+' 98" stroke="#54401d" stroke-width="8"/><path d="M'+(10+i*9)+" "+(100-len)+"L"+(14+i*8)+' 98" stroke="#b89a5c" stroke-width="5"/>';return '<svg viewBox="0 0 60 104">'+s+"</svg>"}
  if(!f.spine||!f.arms){
    h+=bx(dollSvg(f),50,49,62,48)+target("body",50,53,17,34,"身骨的位置")+target("armL",31,47,19,13,"手骨的位置，左")+target("armR",69,47,19,13,"手骨的位置，右")+
      piece("long",sticks(5,94),13,75,15,20,"長竹篾")+piece("short",sticks(5,46),87,75,15,20,"短竹篾");
    return h;
  }
  if(!f.frameDone)return h+handsHtml(f)+benchBtn("scar","看自己的左手",28,72)+benchBtn("tie","綁線收尾",73,72);
  if(!f.pasteOk){
    var c=(f.flour||0)-(f.water||0),r=f.testC;
    var tone2=c<0?"rgba(226,220,200,.62)":c===0?"#e9dfc2":"#cdbb8b",drops=c<=-2?5:c===-1?3:c===0?1:0,s="",i;
    for(i=0;i<drops;i++)s+='<path d="M'+(112+i*9)+' 70V'+(150-i*7)+'" stroke="'+tone2+'" stroke-width="'+(c<-1?3:c<0?5:9)+'" stroke-linecap="round"/>';
    if(c>0)s+='<path d="M96 66q34 '+(18+c*7)+' 70 0" fill="'+tone2+'" stroke="#9b8551" stroke-width="3"/>';
    h+=bx('<svg viewBox="0 0 260 260"><ellipse cx="130" cy="176" rx="112" ry="58" fill="#3a2412" stroke="#160b04" stroke-width="7"/><ellipse cx="130" cy="164" rx="94" ry="42" fill="'+tone2+'"/>'+s+'<path d="M128 70L186 -4" stroke="#6b4a22" stroke-width="13" stroke-linecap="round"/><ellipse cx="130" cy="68" rx="38" ry="11" fill="#8a6a36"/></svg>',36,51,56,34)+
      bx('<svg viewBox="0 0 160 200"><path d="M8 6H152V194H8Z" fill="#ddd2b2" stroke="#6b5a38" stroke-width="3"/>'+
        (r==null?"":r<0?'<path d="M14 40q30 22 60-4t72 10M12 84q38 20 66-8t70 14M12 130q30 18 70-6t66 8M16 168q40 14 128-6" stroke="#9b8c66" stroke-width="'+(r<-1?6:4)+'" fill="none"/><path d="M8 6H152V194H8Z" fill="#8b7d58" opacity=".18"/>'
        :r>0?'<path d="M20 10L62 70L44 118L84 150L70 194M62 70L130 92L152 60M84 150L140 170" stroke="#4d3d22" stroke-width="'+(2+r*1.4)+'" fill="none"/>'
        :'<path d="M30 40H130M30 70H130" stroke="#c7ba93" stroke-width="2"/>')+"</svg>",78,48,28,19)+
      benchBtn("water","加一瓢水",24,75)+benchBtn("flour","加一匙粉",58,75)+benchBtn("test","試糊一張",80,63);
    return h;
  }
  var L=f.layer||0;
  h+=bx(dollSvg(f),50,48,62,48)+target("doll",50,53,54,34,"紙人的身子")+target("face",50,32.5,30,12,"紙人的臉");
  function sheet(c,c2){return '<svg viewBox="0 0 100 110"><path d="M12 20L86 8L94 88L20 102Z" fill="'+c+'" stroke="'+c2+'" stroke-width="3"/><path d="M18 14L90 4L96 80" fill="none" stroke="'+c2+'" stroke-width="2"/></svg>'}
  if(L<2)h+=piece("red",sheet("#8c1d1b","#3c0a0a"),13,76,17,11,"紅紙嫁衣");
  if(L<1)h+=piece("white",sheet("#ddd0ad","#7b6a48"),87,76,17,11,"白紙衣");
  if(L<3)h+=piece("rouge",artImg("item_brush_rouge"),37,77,16,10,"胭脂筆");
  h+=piece("ink",'<img src="'+brushSvg("#14100e",false)+'" alt="">',63,77,16,10,"墨筆");
  return h;
}
function benchUse(p,t){
  var f=S.flags,m;
  if(!f.spine||!f.arms){
    if(!p)return;
    if(t==="body"){
      if(f.spine)return;
      if(p==="short"){failSnd();noiseBurst(.1,.25,1600);shakeEl('[data-target="body"]');say(w2("太短，撐不住。身骨要長篾。","景行扎紙人就是這樣，急起來長短不分，還怪竹子。"));return}
      f.spine=true;noiseBurst(.07,.2,1800);renderHotspots();
    }else{
      if(f.arms)return;
      if(p==="long"){failSnd();noiseBurst(.1,.25,1600);say(w2("太長，袖子裝不下。手骨要短篾。"));return}    /* [增] */
      if(!f.spine){failSnd();say(w2("身骨都還沒立，手要接在哪裡？"));return}                          /* [增] */
      f.arms=true;noiseBurst(.07,.2,1800);
      f.cuffL=0;f.cuffR=0;renderHotspots();
      say(w2("骨架站穩了。接下來是左手。",[N,"她看著自己左手的疤，又看著骨架的左手。"],"照著我的手做。疤在哪裡，手指就少在哪裡。","這樣它才像我。替身，要像本人才行。",
        "它面對著我。它的左手，在我的右手邊。"));                                                /* 末句 [增]：事前線索 */
    }
    return;
  }
  if(!f.frameDone){
    if((m=/^f([LR])(\d)$/.exec(t))){f.cutSide=m[1];f.cutFinger=+m[2];noiseBurst(.05,.2,2200);renderHotspots();return}
    if((m=/^cuff([LR])$/.exec(t))){var k="cuff"+m[1];f[k]=((f[k]||0)+1)%3;threadSnd();renderHotspots()}
    return;
  }
  if(!f.pasteOk)return;
  if(!p){if((f.layer||0)>=3)say([[N,"桌上還剩一枝墨筆。圖鑑最後一格，畫著眼睛。"]]);return}
  var L=f.layer||0;
  if(p==="ink"){
    if(t!=="face"){say(w2("墨筆只有一個用處。……不是現在。"));return}                                /* [增] */
    failSnd();
    if(L<3){say(w2("停。眼睛不能點。","師傅說，紙人沒點眼睛，不許叫名字。點了眼睛，它就聽得見名字了。"));return}
    finishBride();return;
  }
  if(p==="red"&&L<1||p==="rouge"&&L<2){failSnd();say(w2("先糊白衣，再貼紅紙。嫁衣要紅，裡子要白。"));return}
  if(p==="rouge"){
    if(t!=="face"){say(w2("胭脂點在臉上，不是衣上。"));return}                                      /* [增] */
    f.layer=3;tone(560,.2,"triangle",.08);renderHotspots();
    say(w2("胭脂點腮，一邊高一邊低也沒關係。活人化妝，哪有完全對稱的。"),function(){
      f.tilt=true;$("phone").classList.add("dialogue-open");S.busy=true;renderHotspots();
      setTimeout(function(){S.busy=false;
        say(w2([N,"紙人新娘的頭，慢慢歪向蘇挽月。和她笑之前的習慣，一模一樣。"],"……你學我做什麼？","別學我。你不是我。",
          [N,"桌上還剩一枝墨筆。圖鑑最後一格，畫著眼睛。"]));                                       /* 末句 [增]：指向最後一步 */
      },900);
    });
    return;
  }
  if(t==="face"){say(w2("這是衣裳，糊在身子上。"));return}                                           /* [增] */
  f.layer=p==="white"?1:2;paperSnd();renderHotspots();
  if(f.layer===2)say(w2("我自己的嫁衣還沒繡完，先給它穿。這筆帳，先記著。"));
}
function finishBride(){
  var f=S.flags;
  say(w2("停。眼睛不能點。","師傅說，紙人沒點眼睛，不許叫名字。點了眼睛，它就聽得見名字了。","我還沒準備好，讓它聽見我的名字。",
    [N,"她放下筆。紙人新娘站在喜床邊，白衣紅腮，左手藏在袖中。"],[N,"紙人新娘扎好了。"],[N,"她還不知道，扎好的人，是她自己。"]),function(){
    f.pasteDone=true;successSnd();renderProgress();goBack();setSceneBg();renderHotspots();
  });
}
function benchMount(box,f){
  wirePieces(box,benchUse);
  onAct(box,"scar",function(){say(w2("左手這道疤，小時候學扎紙被竹篾割的。","割在小指根。冷天還會疼。","從那以後，我左邊袖口都收得比右邊緊，好遮著它。"))});             /* 後句 [增]：事前線索 */
  onAct(box,"tie",function(){
    if(f.cutFinger==null){failSnd();say(w2("五指俱全，那是別人的手，不是我的。","拆掉重扎。疤在哪裡，手指就少在哪裡。"));return}  /* [增] */
    if(f.cutSide!=="L"){failSnd();f.cutFinger=null;f.cutSide=null;renderHotspots();say(w2("這是它的右手。它面對著我，左右是反的。"));return}  /* [增] */
    if(f.cutFinger!==4){failSnd();f.cutFinger=null;f.cutSide=null;renderHotspots();say(w2("疤不在這根手指。再看看我的手。"));return}  /* [增] */
    if((f.cuffL||0)<=(f.cuffR||0)){failSnd();say(w2("袖口不對。我扎紙人，左邊總是收得比右邊緊。"));return}   /* [增] */
    f.frameDone=true;f.handsDone=true;f.water=4;f.flour=1;f.testC=null;successSnd();renderProgress();renderHotspots();
    say(w2("左邊袖口收得比右邊緊。我的手法，他一眼就認得出來。","認得出來也好。頭七夜他看見它，就知道是我留的路，不是鬼留的。",
      "接著調漿糊。師傅這碗泡得太水了，先試一張看看。"));                                        /* 末句 [增] */
  });
  function c(){return (f.flour||0)-(f.water||0)}
  onAct(box,"water",function(){if(c()<=-4){say(w2("再加就成米湯了。"));return}f.water++;f.testC=null;dropSnd();renderHotspots()});    /* [增] */
  onAct(box,"flour",function(){if(c()>=4){say(w2("再加，筷子都要立起來了。"));return}f.flour++;f.testC=null;noiseBurst(.12,.12,2400);renderHotspots()});  /* [增] */
  onAct(box,"test",function(){
    f.testC=c();paperSnd();renderHotspots();
    if(f.testC<0){failSnd();say(f.thinSeen?w2("太稀了，紙一糊就皺。加一點粉。"):w2("太稀了，紙一糊就皺。加一點粉。","漿糊跟茶一樣，景行調什麼都像熬漿糊——不對，他調漿糊也像熬茶。"));f.thinSeen=true;return}
    if(f.testC>0){failSnd();say(w2("太稠，紙會裂。加一點水，慢慢來。"));return}
    successSnd();
    say(w2("不皺，也不裂。就是這個濃淡。","先糊白衣，再貼紅紙。嫁衣要紅，裡子要白。"),function(){f.pasteOk=true;renderHotspots()});     /* 首句 [增] */
  });
}
/* 題八：鏡字。字塊本身就是反字 */
var MIRROR_WORDS=["結從心起","線從手來","先鬆左","後放右","紅線引路","門自開"],MIRROR_MIX=[4,2,0,5,3,1];
function mirror2(){
  var f=S.flags;
  if(!f.pasteDone){say(w2("銅鏡蒙著一層灰。灰在鏡面底下，擦不掉。","先不管它。紙人還沒扎好。"));return}               /* 後句 [增] */
  if(f.mirrorDone){say(w2("我不回頭。你也別催我。"));return}
  if(f.mirrorSeen){enterCloseup("c2mirror");return}
  f.mirrorSeen=true;
  say(w2("銅鏡蒙著一層灰。灰在鏡面底下，擦不掉。","正好。字寫在灰裡，他照鏡子的時候才看得見。","要反著寫。他看鏡子，字才是正的。",
    "他那個人，要一樣一樣講。先說結，再說線。手怎麼動，路怎麼走，最後才是門。"),function(){enterCloseup("c2mirror")});     /* 末句 [增]：事前線索 */
}
function mirrorHtml(f){
  var seq=f.mir||[],A=artReady("cu_mirror"),c=A?picPos(56.5,36.5):picPos(50,40),mw=A?44:56,h="";
  var txt=[seq.slice(0,2),seq.slice(2,4),seq.slice(4,6)].map(function(a){return a.map(function(i){return MIRROR_WORDS[i]}).join("　")}).filter(Boolean).join("<br>");
  h+='<div class="mirror-face" id="mirrorFace" style="left:'+(c.x-mw/2)+"%;top:"+(c.y-19)+'%;width:'+mw+'%;height:38%">'+artImg("portrait_wanyue")+"</div>";
  h+=target("mirror",c.x,c.y,mw,38,"鏡面",'<span class="mirror-line" style="display:grid;place-items:center;width:100%;height:100%">'+txt+"</span>");
  if(!f.mirrorDone)MIRROR_MIX.forEach(function(w,i){
    h+='<button class="bp tile-btn" data-word="'+w+'" aria-label="'+MIRROR_WORDS[w]+'"'+(seq.indexOf(w)>=0?" disabled":"")+' style="left:'+(21+(i%3)*29)+"%;top:"+(71+Math.floor(i/3)*8.4)+'%;width:27%;height:7%"><span class="tile paper"><span>'+MIRROR_WORDS[w]+"</span></span></button>";
  });
  return h;
}
function mirrorMount(box,f){
  Array.prototype.forEach.call(box.querySelectorAll("[data-word]"),function(b){
    b.addEventListener("click",function(){
      if(S.busy)return;audio();clickSnd();
      f.mir=(f.mir||[]).concat(+b.getAttribute("data-word"));noiseBurst(.12,.08,2000);renderHotspots();
      if(f.mir.length<6)return;
      if(f.mir.join("")!=="012345"){
        S.busy=true;setTimeout(function(){S.busy=false;f.mir=[];failSnd();renderHotspots();
          say(w2([N,"鏡面字跡像被水泡開，散成一片。"],"順序不對。先說結，再說線，最後說門。","他那個人，線索不排好順序，他能站在原地想一整夜。"))},700);
        return;
      }
      f.mirrorDone=true;successSnd();renderProgress();renderHotspots();S.busy=true;
      var face=$("mirrorFace");face.classList.add("on");
      setTimeout(function(){face.classList.add("paperface")},900);
      setTimeout(function(){S.busy=false;
        say(w2([N,"鏡中的蘇挽月，臉色一點一點變成紙的白，左手少了一根手指。鏡外的她，左手還完整。"],"寫好了。先鬆左，後放右，紅線引路，門自開。","……鏡子裡的我，怎麼先變成那樣了？","銅鏡照人不照鬼。照見的要是多了，就別回頭。",
          [N,"她沒有回頭。鏡子裡，紙人新娘站在梳妝台後。現實中那個位置，什麼都沒有。"],"我不回頭。你也別催我。","路還沒鋪完。鋪完了，我自己走。"),function(){goBack()});
      },3000);
    });
  });
  var t=box.querySelector('[data-target="mirror"]');
  if(t)t.addEventListener("click",function(){
    if(S.busy||f.mirrorDone||!(f.mir&&f.mir.length))return;clickSnd();f.mir=f.mir.slice(0,-1);renderHotspots();
  });
}
/* 轉折：紅線 */
function bride2(){
  var f=S.flags;
  if(S.selected){S.selected=null;renderInv()}
  if(!f.roadDone){
    say(f.mirrorDone?w2("路還沒鋪完。鋪完了，我再來找你。"):w2("站好。我去鏡子那邊留幾個字。"));return;      /* [增] */
  }
  if(!f.threadSeen){
    f.threadSeen=true;
    say(w2([N,"紙人新娘站在喜床邊，蘇挽月站在它對面。兩個人一樣高，一樣歪著頭。"],"最後一步。紅線一頭繫你，一頭繫我。","床頭師傅的字條寫著：『紅線不斷，替身不認。』","繫上，替身認主。剪斷，你替我拜堂。"),function(){enterCloseup("c2thread")});
    return;
  }
  enterCloseup("c2thread");
}
function threadHtml(){
  return bx('<div style="width:100%;height:100%;background:radial-gradient(ellipse at 50% 40%,rgba(0,0,0,.1),rgba(0,0,0,.72))"></div>',50,50,100,100)+
    target("wrist",72,66,40,22,"蘇挽月的左腕",'<svg viewBox="0 0 220 180"><path d="M220 122C160 112 120 104 84 92C60 86 30 80 22 90S44 106 66 112C40 116 26 124 34 132S70 132 92 134C74 142 78 152 92 150C140 150 180 164 220 172Z" fill="#cda483" stroke="#4d2f1f" stroke-width="4"/><path d="M160 106Q150 138 158 162" stroke="#8f1f1c" stroke-width="8" fill="none"/><path d="M66 112l22 6" stroke="#8d5a45" stroke-width="4"/></svg>')+
    piece("thread",'<svg viewBox="0 0 160 120"><path d="M8 20C50 10 40 80 84 62S116 20 150 70" fill="none" stroke="#a3221f" stroke-width="7" stroke-linecap="round"/><circle cx="150" cy="72" r="9" fill="#a3221f"/></svg>',30,48,36,13,"紙人新娘左手上的紅線");
}
function threadUse(p){
  if(p!=="thread"){say(w2("紅線在它手上。"));return}                                                     /* [增] */
  threadSnd();S.view=null;S.history=[];hideCloseup();
  blackSay([[N,"油燈矮了一截。房間裡所有紙人的影子，同時轉向她。","thread",{lock:900}],
    [W,"……好冷。","thread"],[W,"手好輕。輕得像紙。","thread"],
    [N,"她低頭。左手小指的皮膚變成紙的白，邊緣起了一點毛邊。","thread"],
    [W,"原來替身認的不是它。","thread"],[W,"是我。","thread",{lock:900}],
    [N,"她以為她在扎替身。","thread"],[N,"契以為，她在報名。","thread"],
    [J+"（門外）","師傅，紙人送到了。挽月今天來過，杯子她沒收。","thread"],[G+"（門外）","嗯。店門閂好。夜裡，誰敲門都不許應。","thread"],
    [W,"景行——","thread"],[N,"她張口，卻發不出聲音。紙人新娘的嘴微微張開，又合上。","thread"],
    [N,"她退進喜床邊的暗角，歪著頭，左手藏進袖中。","thread"],
    [W+"（心聲）","別找我。","thread"],[W+"（心聲）","先活下去。","thread",{lock:900}],
    [N,"那一夜，蘇挽月失蹤了。",null,{snd:gong,lock:1200}],[N,"最後有人看見她，是走進這間店。",null]],paperMonths);
}
/* 紙裡的三個月：黑屏，自動往下；點一下可以加速，最後三句不能點掉 */
function paperMonths(){
  stopAmbient();
  blackSay([
    ["","更鼓。掃地聲。竹篾一根一根折斷。",null,{snd:sweepSnd,auto:4600}],
    [J+"（聲音）","挽月？……杯子我洗好了。茶沒泡，你自己回來泡。",null,{auto:5600}],
    ["","雨。有人敲門，問了幾句話，又走遠。",null,{snd:function(){rainSnd();setTimeout(softKnock,1500)},auto:5200}],
    [J+"（聲音）","三個月了。師傅說你不會回來了。我不信。",null,{auto:5600}],
    ["","咳嗽聲，一天比一天重。",null,{snd:coughSnd,auto:4200}],
    [G+"（聲音）","景行，店可以關。人，要活。",null,{auto:5200}],
    ["","喪事的鑼鼓。壓著的哭聲。然後，很安靜。",null,{snd:funeralSnd,auto:5400}],
    [J+"（聲音）","師傅，店我守著。帳也對完了。",null,{auto:4800}],
    [J+"（聲音）","挽月那杯……我還是擺著。",null,{auto:4800}],
    ["","叩。叩。叩。",null,{snd:function(){knock(3)},auto:3600,lock:2600}],
    [N,"她等了三個月。",null,{auto:3400,lock:3000}],[N,"他叫了她三個月。",null,{auto:3400,lock:3000}],[N,"頭七夜，到了。",null,{auto:3400,lock:3000}]
  ],startEpilogue);
}

/* ================= 尾聲：頭七夜 ================= */
function startEpilogue(){
  var f=S.flags;
  f.epi=true;S.inv={};S.selected=null;S.history=[];S.view=null;
  setPov("bride");goScene("courtyard");renderInv();startAmbient();
  say([[N,"原來要拜堂的，不是蘇挽月。"],[N,"是有人，要拿陸景行，替師傅還命。"],[J,"挽月早就知道了？她替我擋了？"],[J,"那她現在在哪裡——"],
    [W+"（心聲）","我在這裡。"],[W+"（心聲）","張口沒有聲音。他看著，我就不能動。"],[W+"（心聲）","門框就在手邊。敲三下，他會記得。"]],startLook);   /* 心聲 [增]：說明操作 */
}
/* 他會來回張望：看著這邊時她不能動，轉開時才能敲門框 */
var lookTimer=null,looking=true;
function clearLook(){clearTimeout(lookTimer);lookTimer=null}
function startLook(){
  clearLook();
  if(!S||!S.flags.epi||S.flags.knockDone)return;
  looking=true;paintLook();lookTimer=setTimeout(flipLook,2200);
}
function flipLook(){
  if(!S||!S.flags.epi||S.flags.knockDone){clearLook();return}
  if(!S.busy){looking=!looking;paintLook()}
  lookTimer=setTimeout(flipLook,looking?2000:3400);
}
function paintLook(){var e=$("lookFigure");if(e)e.classList.toggle("away",!looking)}
function knockFrame(){
  var f=S.flags;
  if(looking){tone(120,.3,"sine",.06);say([[W+"（心聲）","……他在看。動不了。"]]);return}                       /* [增] */
  f.knockDone=true;clearLook();softKnock();S.busy=true;
  setTimeout(function(){S.busy=false;
    say([[J,"……誰？"],[J,"敲三下。不許應。師傅說的。"],[N,"他盯著紙人新娘。她一動不動。他慢慢放下照片，走近一步。"],
      [J,"左邊袖口收得比右邊緊。左手少一根手指，位置和她的疤一模一樣。"],[J,"挽月的手法。我認得。"],[J,"……是你嗎？"],[N,"紙人新娘的頭，極慢地點了一下。"]],function(){
      setPov("jingxing");S.inv={halfKnotJ:1};
      S.history=[{scene:"shop",view:null}];   /* 返回鍵可回前鋪取筆 */
      renderInv();renderHotspots();renderProgress();
    });
  },1900);
}
function hotspotsEpi(f){
  if(S.scene==="courtyard"){
    if(!f.knockDone){hotspot(47,42,"天井門框",knockFrame,16,42);return}
    hotspot(61.5,47,"紙人新娘",function(){
      if(f.debtPaid){say([[W,"看什麼。你那半個結呢？"]]);return}                                            /* [增] */
      if(S.selected)enterCloseup("c2bride");
      else if(!f.brideNear){f.brideNear=true;enterCloseup("c2bride");say(j2("她站在這裡，等了一整夜。……不只一夜。"))}   /* [增] */
      else enterCloseup("c2bride");
    },20,34);
    hotspot(84,44,"神龕",shrineEpi,24,36);
    hs(29,37,"晾紙架",j2("天、地、人。師傅掛的順序。她知道我會看懂。"),34,28);                                 /* [增] */
    hs(24,87,"水井",j2("井裡只剩我的臉。臉色比紙人還白。"),42,20);
    hs(11,51,"紙人小孩",[[K,"守夜。守夜。"]],19,22);
    hs(70,67,"香爐",j2("三炷香還燃著。煙往內房那邊飄。"),26,17);
  }
  if(S.scene==="shop"){
    hotspot(53,38,"後宅門",function(){goScene("courtyard");S.history=[{scene:"shop",view:null}];updateBack()},27,40);
    hs(86,34,"紙人架",j2("架上的紙人都是師傅生前扎的。眼睛還沒點。"),27,36);
    hs(31,25,"古鐘",j2("鐘又停了。停在吉時，像在等誰。"),20,16);
    hs(13,48,"櫃檯",j2("杯子洗過了。茶沒泡。","等她回來，她自己泡。"),27,16);
    hotspot(27,75,"顏料桌",function(){
      if(f.eyesOpen){say(j2("字條還在。落款一枚小月亮。"));return}
      if(f.brushSeen){enterCloseup("c2brush");return}
      f.brushSeen=true;
      say(j2([N,"顏料桌上只剩硃砂與胭脂，紅糖已經用掉了。字條還在，落款一枚小月亮。"],"硃砂點眼睛，胭脂點腮，紅糖給小孩。她什麼都算好了。","連我會站在這裡，都算好了。"),function(){enterCloseup("c2brush")});
    },46,22);
  }
}
function brushHtml(f){
  function dish(c){return '<svg viewBox="0 0 200 120"><ellipse cx="100" cy="66" rx="92" ry="44" fill="#3a2412" stroke="#160b04" stroke-width="6"/><ellipse cx="100" cy="58" rx="74" ry="31" fill="'+c+'"/></svg>'}
  var h=bx(dish("#a8261d"),29,62,38,14)+bx(dish("#c4677b"),71,62,38,14)+
    bx('<div class="paper" style="width:100%;height:100%;padding:10px 14px;font-size:14.5px;line-height:1.8">紅糖別跟硃砂放一起。景行，你要是拿錯，我做鬼也要笑你。<br><span style="float:right">——挽月 ☾</span></div>',46,30,70,15);
  if(!f.gotCin&&!has("brushCinnabar"))h+=target("cin",29,54,30,19,"沾著正紅的筆",artImg("item_brush_cinnabar"));
  if(!f.gotRouge&&!has("brushRouge"))h+=target("rouge",71,54,30,19,"沾著粉紅的筆",artImg("item_brush_rouge"));
  return h;
}
function brushUse(p,t){
  var f=S.flags,c=t==="cin";
  if(c)f.gotCin=true;else f.gotRouge=true;
  renderHotspots();
  takeIntoInventory(c?"brushCinnabar":"brushRouge",1,c?29:71,54,function(){});
}
function brideHtml(f){
  var a=picPos(35.2,32.4),b=picPos(47,30.2),h="";
  if(!artReady("cu_bride")){a={x:42.5,y:33.6};b={x:56,y:33.6}}   /* 暫代圖的眼睛位置 */
  h+=target("eyes",(a.x+b.x)/2,(a.y+b.y)/2,46,11,"紙人新娘的眼睛",
    '<span style="position:absolute;inset:0"></span>');
  [a,b].forEach(function(e){h+=bx('<div class="eye-dot'+(f.eyesOpen?" on":"")+'" style="width:100%;height:100%"></div>',e.x,e.y,5.4,2.6)});
  if(f.eyesOpen)h+=bx('<div class="tear"></div>',a.x+1,a.y+9,1,13);
  return h+benchBtn("call","叫她的名字",50,78);
}
function brideUse(){
  var f=S.flags;
  if(f.eyesOpen)return;
  if(useSel("brushRouge")){failSnd();say(j2("胭脂是點腮的。眼睛要用硃砂。","拿錯了，她做鬼也要笑我。……她不會的。她等我這麼久。"));return}
  if(useSel("brushCinnabar")){
    f.eyesOpen=true;["brushCinnabar","brushRouge"].forEach(function(k){if(has(k))take(k)});
    tone(660,1.2,"sine",.08,520);renderHotspots();S.busy=true;
    setTimeout(function(){S.busy=false;
      say(j2([N,"筆尖落下，兩個黑點變成眼睛。紙人新娘的眼珠，慢慢轉向他。"],[N,"紙的臉上，滲出一點水痕，像眼淚把紙泡軟了。"],"眼睛點好了。","現在，我可以叫你的名字了。"));
    },1500);
    return;
  }
  if(S.selected){S.selected=null;renderInv();say(j2("這個不行。點眼睛，要用筆。"));return}                         /* [增] */
  say(j2("兩個黑點，沒有神。眼睛還沒點。","硃砂在顏料桌上，她留字條的地方。"));                                    /* 首句 [增] */
}
function callName(){
  var f=S.flags;
  if(!f.eyesOpen){
    gong();failSnd();$("phone").classList.remove("knock-shake");void $("phone").offsetWidth;$("phone").classList.add("knock-shake");
    say(j2("挽——",[N,"鑼聲猛地一響。香爐裡三炷香，同時矮了一截。"],[N,"紙人沒點眼睛，不許叫名字。"],"……我記著。師傅，我記著。","先點眼睛。硃砂在顏料桌上，她留字條的地方。"));
    return;
  }
  say(j2("蘇挽月。",[N,"紙人新娘張口，聲音像紙被風吹動，慢慢變成她的聲音。"],[W,"……景行。"],[W,"你叫得太慢了。我等了三個月。"],"對不起。這次換我叫妳。妳聽見了，就回來。"),function(){
    S.view=null;S.history=[];hideCloseup();renderHotspots();
    say([[N,"神龕裡的還命契自己浮起來。契上的名字，在「陸景行」與「蘇挽月」之間來回變。",gong],[N,"契認的是自願拜堂的人。"],[N,"現在，有兩個。"],
      [W,"景行，退後。拜堂的是我，路是我鋪的，局是我進的。"],[J,"不退。契上寫的是我，命是我欠師傅的。"],[W,"你聽話一次行不行？先活下去——",gong],[J,"妳先活下去。這句話，我還給妳。"],
      [N,"兩個人同時跪向神龕，誰也不肯先起身。契上的兩個名字，忽然都不動了。"],[N,"風停了。架上所有紙人，同時轉向神龕。"],
      [G,"都起來。"],[G,"債是我的。拜堂，我來。"],
      [N,"神龕裡的紙人照片站了起來，變成顧長生的樣子。灰布長衫，左手拇指戴著銅扳指。"],[N,"他對著還命契，慢慢拜下去。"],
      [G,"借壽二十年，救人無數。今日還命，一拜了清。"],[G,"店可以關。人，要活。"],
      [N,"還命契與喜帖同時燃起，沒有火光，只有紙灰往上飄。",gong],[N,"蘇挽月身上的紙一點一點褪去。左手小指停在紙的白，沒有再變回來。"],
      [W,"同心結一人一半。我的給你了，你的那半——"]],function(){f.debtPaid=true;renderHotspots()});
  });
}
function shrineEpi(){
  var f=S.flags;
  if(!f.debtPaid){
    if(S.selected){S.selected=null;renderInv();say(j2("先看她。神龕的事，等一下。"));return}                      /* [增] */
    say(j2("神龕開著。裡面是我的紙人照片。","鎖孔邊還留著一點紅。是她那半個結的結心。"));return;                      /* 後句 [增]：事前線索 */
  }
  if(!useSel("halfKnotJ")){if(S.selected){S.selected=null;renderInv()}say(j2("她那半的結心，還留在這裡。我的這半，在懷裡。"));return}   /* [增] */
  take("halfKnotJ");f.knotJoined=true;threadSnd();successSnd();renderProgress();renderHotspots();
  say([[J,"拜堂那天再繫。今天，就是那天。"],[N,"兩個人面對面，拜了一拜。拜的不是神龕，是彼此。"],[N,"天井的香煙直直往上，不再往內房飄。"],
    [W,"我回來了。左手小指是紙的，沾水會軟，近火會捲。"],[W,"你要是嫌棄，現在說還來得及。"],[J,"不嫌棄。杯子我還擺著，茶你自己泡。"],[W,"笨蛋。泡茶像熬漿糊的人，還敢提茶。"]],function(){
    blackSay([[N,"頭七夜過了。生記紙舖，還開著。","dawn"],[N,"顧長生的魂散在店裡，守著紙人，入不了輪迴。","dawn"],[N,"蘇挽月回來了。代價留在她左手上，提醒所有人，這條命是換回來的。","dawn"],
      [N,"櫃檯上，帳本自己翻到最後一頁。陸景行的名字後面，慢慢浮出新名字的第一筆。","dawn",{snd:paperSnd}],
      ["","叩。叩。叩。","dawn",{snd:function(){knock(3)},lock:2400}],
      [W,"景行。先問是誰。","dawn"],[J,"誰？","dawn"],[N,"門外無人應答。兩個人對看一眼，同時笑了，又同時收住笑。","dawn"],
      [N,"〈還命〉完。",null],[N,"下一封喜帖，寫的是誰的名字？",null]],endChapter);
  });
}

/* ================= 登記 ================= */
CHAPTERS[2]={
  label:"第二章〈還命〉",title:"〈還命〉",endSub:"第 二 章 完",endArt:"item_full_knot",
  endText:"她等了三個月。<br>他叫了她三個月。<br>這一次，她聽見了。",
  progress:["火漆辨印，拆信","結半個同心結","帳本夾層，找還命契","名冊對契，辨還命人","紙人小孩，教它規矩","扎紙骨架，照著自己的手","糊紙點腮，不點眼睛","銅鏡反字，留線索給他","佈下頭七生路","點睛叫名，完整同心結"],
  done:function(f){return [!!f.sealDone,!!f.knotDone,!!f.ledgerDone,!!f.rosterDone,!!f.childDone,!!f.frameDone,!!f.pasteDone,!!f.mirrorDone,!!f.roadDone,!!f.knotJoined]},
  current:function(f){
    if(f.epi)return !f.knockDone?"c2frameKnock":!f.debtPaid?"c2eyes":"c2join";
    return !f.sealDone?"c2seal":!f.knotDone?"c2knot":!f.ledgerDone?"c2ledger":!f.rosterDone?"c2roster":!f.childDone?"c2child":!f.frameDone?"c2frame":!f.pasteDone?"c2paste":!f.mirrorDone?"c2mirror":!f.roadDone?"c2road":"c2thread";
  },
  itemHints:function(k,f){
    if((k==="shrineKey"||k==="coin")&&!f.roadStart)return "現在還用不到。等紙人扎好、鏡子上的字寫完，回天井再用。";
    if(k==="contract"&&f.rosterDone)return "名字已經認出來了。先帶著，天井的五處都佈置好，她會自己收起來。";
    return ITEM_HINTS_CH2[k];
  },
  bg:bgCh2,tint:tintCh2,sceneItems:sceneItemsCh2,hotspots:hotspotsCh2,entered:enterCh2,
  resume:function(f){enterCh2();if(f.epi&&!f.knockDone)startLook();else clearLook()},
  views:{
    c2seal:{art:"cu_desk",html:function(f){
      return bx('<img src="'+B+'item_letter.png" alt="" style="filter:brightness(.8)">',50,38,86,42)+
        target("wax",50,38,31,18,"缺角的火漆印",'<span class="wax" style="display:block;width:100%;height:100%">'+WAX_SVG+"</span>")+
        piece("round",artImg("seal_round"),23,73,25,15,"景行的圓印")+piece("square",artImg("seal_square"),50,73,25,15,"師傅的方印")+piece("flower",artImg("seal_flower"),77,73,25,15,"我的花印");
    },mount:function(b){wirePieces(b,sealUse)}},
    c2knot:{art:"cu_desk",html:knotHtml,mount:function(b){wirePieces(b,knotUse)}},
    c2ledger:{art:"cu_ledger",html:ledgerHtml,mount:ledgerMount},
    c2roster:{art:"cu_desk",html:rosterHtml,mount:function(b){wirePieces(b,rosterUse)}},
    c2shrine:{img:B+"cu_shrine_open.webp",html:function(){return target("photo",50,46,60,40,"神龕裡的照片")},mount:function(b){
      wirePieces(b,function(){if(S.selected){S.history.pop();S.view=null;hideCloseup();renderHotspots();shrine2();return}say(w2("師傅扎了個假景行，想騙過陰司。可紙人沒有心，騙不過的。","缺一個活人的願。……我有。"))})}},
    c2child:{art:"cu_child",html:childHtml,mount:function(b){wirePieces(b,childUse)}},
    c2bench:{art:"cu_workbench",html:benchHtml,mount:benchMount},
    c2mirror:{art:"cu_mirror",html:mirrorHtml,mount:mirrorMount},
    c2thread:{img:B+"bg_inner_room.webp",html:threadHtml,mount:function(b){wirePieces(b,threadUse)}},
    c2brush:{art:"cu_desk",html:brushHtml,mount:function(b){wirePieces(b,brushUse)}},
    c2bride:{art:"cu_bride",crop:{k:4.4,x:.189,y:.256,ty:.34},html:brideHtml,mount:function(b){wirePieces(b,brideUse);onAct(b,"call",callName)}}
  },
  start:function(skip){
    S.pov="wanyue";
    goScene("home");
    if(skip)return;
    blackSay([[N,"三個月前。","dusk"],[N,"蘇挽月還沒有失蹤。","dusk"],[N,"陸景行還不知道，他的日子是借來的。","dusk"],
      [W,"同心結一人一半。我的先給你，你的那半，拜堂那天再繫。","dusk"],[J,"還沒定日子。","dusk"],
      [W,"日子可以等。景行，你先答應我——不管聽見什麼，先活下去。","dusk"],[J,"妳今天說話，怎麼一句比一句怪？","dusk"],
      [W,"怪嗎？那我說句不怪的。紅糖在顏料桌上，別跟硃砂放一起，聽見沒？","dusk"],
      [N,"陸景行低頭繼續扎紙人，沒看見她笑完之後，臉色一點一點沉下去。","dusk"],
      [W,"你扎紙人比跟我說話還認真。","dusk"],[W,"哪天我不見了，你是不是也要先看我的袖口？","dusk"],[J,"什麼？","dusk"],[W,"沒什麼。走了，別送。","dusk"],
      [N,"門外黃昏，街上沒人。她袖子裡，藏著一封剛收到的信，封口寫著「挽月親啟」，火漆還沒拆。",null],
      [N,"信是今早到的。沒有署名。",null],[N,"她笑了一整天。現在，她笑不出來了。",null]],function(){renderHotspots()});
  }
};
/* ---------------- 測試捷徑 ---------------- */
var CH2_STEPS=[["sealDone","sealSeen"],["knotDone"],["ledgerDone","ledgerSeen"],["rosterDone"],["childDone","childSeen","sugarBagTaken"],["benchSeen","spine","arms","frameDone","handsDone"],["pasteOk","pasteDone"],["mirrorDone"],["roadStart","rTrap","rChild","rWell","rIncense","rKnot","roadDone"]];
function jumpCh2(n,scene,inv){
  startChapter(2,true);
  CH2_STEPS.slice(0,n).forEach(function(a){a.forEach(function(k){S.flags[k]=true})});
  if(n===6){S.flags.water=4;S.flags.flour=1}
  S.inv=inv;renderInv();
  if(scene==="courtyard")S.history=[{scene:"shop",view:null}];
  if(scene==="bride")S.history=[{scene:"shop",view:null},{scene:"courtyard",view:null}];
  goScene(scene);
}
var CH2_JUMPS=[
  ["第二章・開頭",function(){startChapter(2)}],
  ["第二章・題1 火漆",function(){jumpCh2(0,"home",{})}],
  ["題2 同心結",function(){jumpCh2(1,"home",{letter2:1})}],
  ["題3 帳本",function(){jumpCh2(2,"shop",{letter2:1,halfKnot:1,smallScissors:1})}],
  ["題4 名冊",function(){jumpCh2(3,"shop",{letter2:1,halfKnot:1,contract:1,coin:3})}],
  ["題5 紙人小孩",function(){jumpCh2(4,"courtyard",{halfKnot:1,contract:1,coin:3,sugarBag:1});S.flags.sugarBagTaken=true}],
  ["題6 骨架",function(){jumpCh2(5,"bride",{halfKnot:1,contract:1,coin:3,shrineKey:1})}],
  ["題7 糊紙",function(){jumpCh2(6,"bride",{halfKnot:1,contract:1,coin:3,shrineKey:1})}],
  ["題8 銅鏡",function(){jumpCh2(7,"bride",{halfKnot:1,contract:1,coin:3,shrineKey:1})}],
  ["題9 佈生路",function(){jumpCh2(8,"courtyard",{halfKnot:1,contract:1,coin:3,shrineKey:1})}],
  ["紅線轉折",function(){jumpCh2(9,"bride",{})}],
  ["尾聲 題10",function(){jumpCh2(9,"courtyard",{});startEpilogue()}]
];
