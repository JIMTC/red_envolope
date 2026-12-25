"use strict";
/* ================= 第三章〈新帖〉 =================
   台詞以劇本為準；劇本沒有、為了補線索或接操作而加的句子都標 [增]，
   並列在 docs/劇本修正清單.md。 */
var C="程硯秋",X="白小滿";

ITEMS.tassel={name:"轎簾穗子",red:true,desc:"紅色穗子，穗頭繡著喜字，邊緣沾著晨霧的水氣。紙轎的轎簾上才有這種穗子。"};
ITEMS.rosterPage={name:"救濟名冊頁",desc:"二十年前的名冊，記著大疫時被救下的孩子。程硯秋的名字旁，有一行新墨：明日成親。"};
ITEMS.guard={name:"護指套",desc:"細竹篾與紅繩做的護指套，護著蘇挽月的紙小指。沾水不軟，近火不捲，但靠近帳本時仍會輕顫。"};
ITEMS.newCard={name:"新帖",red:true,desc:"紅色喜帖，新郎程硯秋，吉時今夜戌時三刻。新娘欄在鏡中浮出「白小滿」，最後一筆未落。"};
ITEMS.veil={name:"紅蓋頭",red:true,desc:"白小滿親手繡的紅蓋頭，邊角繡著小小的青色水紋。疊得整齊，像在等主人回來戴。"};
ITEMS.embScissors={name:"繡剪",desc:"白小滿的繡剪，柄上纏著青色絲線。剪紅線時，刃口不沾一點紅。"};
ITEMS.ring={name:"銅扳指",desc:"顧長生的銅扳指，磨得發亮，內側刻著一個小小的「生」字。退帖時用它壓印，帖子才認。"};
ITEM_FILES.tassel="item_tassel";ITEM_FILES.rosterPage="item_roster_page";ITEM_FILES.guard="item_guard";ITEM_FILES.newCard=B+"item_invitation.png";
ITEM_FILES.veil="item_veil";ITEM_FILES.embScissors="item_embroidery_scissors";ITEM_FILES.ring="item_ring";
ITEM_HINTS.tassel="它是從一頂紙轎的轎簾上掉下來的。找到那頂少了穗子的轎子，讓它退開之後，再把穗子繫回去。";
ITEM_HINTS.rosterPage="頁邊寫著程家的住址。準備好就從店門出發。";
ITEM_HINTS.guard="護住紙小指用的，會一直戴著。墨往哪裡爬，看它就知道。";
ITEM_HINTS.newCard="這封帖子不能燒、不能撕。回紙舖天井，井水照得出它認的是誰。";
ITEM_HINTS.veil="先收好。退帖的時候，它要和帖子一起還回去。";
ITEM_HINTS.embScissors="選繡剪，再點嫁衣上的紅線。左袖、右袖、領口，她面對著你，左右是反的。";
ITEM_HINTS.ring="師傅留下來退帖用的。帖背寫好「不替」之後，選它，壓在帖子上。";

HINTS.c3foot=["腳印在門裡。先看腳尖朝哪邊。","水痕越往外越淡，走的人很急。","先看腳尖、水痕、門檻紅線。再判斷有人從櫃檯往門外走，拾起門檻縫裡的轎簾穗子。"];
HINTS.c3roster=["帳本只寫了一橫。櫃檯下有名冊。","二十年前被救下的孩子，明日成親的是誰？看看哪個名字的墨最淡。","把程硯秋的名字與帳本那一橫比對。"];
HINTS.c3guard=["紙指沾水會軟，近火會捲。先護住它。","竹篾作骨，漿糊薄塗，紅繩固定。","依細竹篾、薄漿糊、紅繩的順序做護指套。"];
HINTS.c3go1=["手護好了。住址寫在名冊頁上。","程家在鎮東書塾後。","點店門，出發去程家。"];
HINTS.c3go2=["繡繃背後寫了地方。別空著手去。","窗台上那方紅蓋頭，是她留下的。","點窗台上的紅蓋頭收好，再點房門去繡坊。"];
HINTS.c3card=["新娘欄空著。墨不在紙上，在名字裡。","銅鏡照名字，剛好。","把新帖舉到銅鏡前，看新娘欄浮出的名字。"];
HINTS.c3hoop=["繡繃上的線拖向窗外。繡娘收線有順序，壓在最上面的先收。","先紅，後金，最後青。","依紅、金、青理線，再翻面看繡面背後的字。"];
HINTS.c3gown=["嫁衣裡有人。線頭三處，順序不能錯。","先鬆左，後放右，領口最後。她面對著你，她的左袖在你的右手邊。","選繡剪，依左袖、右袖、領口的順序剪線。"];
HINTS.c3sedan=["紙轎接人向前，退帖向後。","轎簾上貼的是接人的站法，反過來：前高後低，左輕右重。","前左高而腳印淺，前右高而腳印深，後左矮而腳印淺，後右矮而腳印深。起轎後，把穗子繫回轎簾。"];
HINTS.c3wash=["帖子入水，墨跡反而更深。看墨往哪裡爬。","井水裡的臉，從白小滿變成了蘇挽月。","選新帖點水井，再依序點井水、新帖、護指套，確認洗不掉，只能退回。"];
HINTS.c3smoke=["香煙偏向三處。師傅的話有順序。","不許應、不許叫名、先看新郎。","在神龕前點香，依不許應、不許叫名、先看新郎的順序點選，取得神龕滾出的銅扳指。"];
HINTS.c3back=["名字不能寫。寫他們自己的話。","寫「不替」，壓印，放進空轎。","在供桌上讓兩人寫不替，銅扳指壓印，新帖與紅蓋頭入轎，敲轎簾三下後開店門。"];

SCENES.study={img:"",name:"程家書房"};
SCENES.embroidery={img:"",name:"白家繡坊後間"};

/* ---------------- 底圖與場景物件 ---------------- */
function bgCh3(scene,f){
  if(scene==="study")return art("bg_study");
  if(scene==="embroidery")return art("bg_embroidery");
  if(scene==="courtyard")return artReady("bg_courtyard_night")?art("bg_courtyard_night"):art("bg_courtyard_open")||null;
  if(scene==="shop"&&!f.night)return art("bg_shop_dawn");
  return null;
}
function tintCh3(scene,f){
  if(scene==="shop")return f.night?"t-night":artReady("bg_shop_dawn")?"":"t-dawnfb";
  if(scene==="study"&&$("phone").clientWidth/$("phone").clientHeight<.5625)return "wide-bg";
  if(scene==="courtyard")return artReady("bg_courtyard_night")?"t-moon":"t-deep";
  return "";
}
function card3Html(name,cls){
  return '<div class="red-card"><div class="vtext" style="font-size:15px;line-height:2;text-align:center">新郎　程硯秋<br>新娘　<span class="'+(cls||"")+'">'+(name||"　　　")+'</span><br>今夜戌時三刻</div></div>';
}
var CARD_SMALL='<svg viewBox="0 0 120 80"><path d="M10 22L92 8L112 56L28 74Z" fill="#8d2320" stroke="#2e0909" stroke-width="4"/><path d="M26 28L88 18L100 52L38 64Z" fill="none" stroke="#c9a24a" stroke-width="3"/></svg>';
/* 圖上座標 → 畫面座標的場景物件 */
/* 書房的門與銅鏡貼近兩側，窄螢幕改成以寬度為準、靠上對齊（同第二章閨房） */
function pos3(x,y){
  var W=$("phone").clientWidth,H=$("phone").clientHeight;
  if(S.scene!=="study"||!W||!H||W/H>=.5625)return picPos(x,y);
  return{x:x,y:y*(W/.5625)/H};
}
function atPic(html,x,y,w,h,cls){var p=pos3(x,y);return sceneItem(html,p.x,p.y,w,h,cls)}
function sedanHtml(){return '<div class="sedan-box">'+artImg("scene_sedan")+"</div>"}
function sceneItemsCh3(f){
  var h="",i;
  if(S.scene==="study"){
    if(!f.cardDone)h+=atPic(CARD_SMALL,62,65,14,4.4);
    if(f.hoopDone&&!f.veilTaken)h+=atPic(artImg("item_veil"),70,48.5,14,6);
  }
  if(S.scene==="embroidery")h+=f.sedanDone?atPic(sedanHtml(),71,55,15,9):atPic(sedanHtml(),75,60,38,24);
  if(S.scene==="courtyard"&&!f.toShop){
    [[27,58,10,15],[53,58,10,15]].forEach(function(b){h+=sceneItem(artImg("scene_bearer"),b[0],b[1],b[2],b[3])});
    h+=sceneItem(sedanHtml(),40,64,30,20)+sceneItem('<div class="paper-kid">'+artImg("portrait_child")+"</div>",13,66,46,24);
    [[27,68,12,18],[53,68,12,18]].forEach(function(b){h+=sceneItem(artImg("scene_bearer"),b[0],b[1],b[2],b[3])});
  }
  if(S.scene==="shop"&&f.toShop&&!f.retDone){
    h+=sceneItem(sedanHtml(),50,67,42,26);
    [[25,71,15,25],[76,71,15,25]].forEach(function(b){h+=sceneItem(artImg("scene_bearer"),b[0],b[1],b[2],b[3])});
  }
  return h;
}

/* ---------------- 熱區 ---------------- */
function hp3(x,y,label,fn,w,h){var p=pos3(x,y);hotspot(p.x,p.y,label,fn,w,h)}
function hs3(x,y,label,ls,w,h){hp3(x,y,label,function(){say(typeof ls==="function"?ls():ls)},w,h)}
function dropSel(){if(!S.selected)return false;S.selected=null;renderInv();return true}
function hotspotsCh3(f){
  if(S.scene==="shop"){
    if(f.night){
      hotspot(53,33,"店門",openDoor3,27,38);
      if(!f.retDone)hotspot(50,69,"轎簾",knockCurtain3,34,28);
      hs(88,34,"紙人架",[[J,"紙人都低著頭，不看轎子。"]],22,34);                                         /* [增] */
      hs(31,25,"古鐘",[[J,"快到戌時三刻了。"]],16,16);                                                /* [增] */
      return;
    }
    hotspot(53,38,"店門",frontDoor3,27,40);
    hs(86,34,"紙人架",[[J,"紙人全轉向櫃檯了。昨夜它們朝著神龕。"],[W,"它們在看誰？看帳本，還是看我？"],[N,"所有紙人的頭，極慢地偏向蘇挽月。"],[W,"好。看我。"]],27,36);
    hs(31,25,"古鐘",[[J,"鐘走得好好的。吉時還是戌時三刻。"],[W,"喜帖若來，拜堂就在今夜。師傅的規矩，一條都沒變。"]],20,16);
    hs(17,43.5,"茶杯",[[W,"茶是我自己泡的。景行，你嚐嚐，什麼叫茶。"],[J,"……淡。"],[W,"淡也比漿糊好。等事情完了，我天天泡給你喝。"],[J,"嗯。天天。"]],22,6.5);
    hotspot(13,51,"櫃檯上的帳本",ledger3,28,8.5);
    hotspot(27,75,"顏料桌",pigment3,46,22);
  }
  if(S.scene==="study"){
    hp3(7.5,46,"房門",studyDoor3,14,46);
    hs3(39,38,"書架",[[C,"書是我教孩子們用的。小滿說，成親後書房要留一半給她繡花。"],[W,"一半書，一半繡。日子都分好了。"],[C,"分好了。人卻不見了。"]],16,28);
    hs3(25,60,"喜服木架",[[J,"喜服還在。袖口收得整齊，是白姑娘的手藝。"],[C,"她繡了三年。說我的袖口，要比別人的多一圈線，怕我寫字磨破。"]],22,28);
    hs3(58,46,"窗邊紅燭",[[W,"燭沒點，燭淚卻流了一半。"],[C,"今晨我醒來，燭就是這樣。屋裡沒有人來過。"],[W,"有人來過。只是不走門。"]],10,10);
    hs3(90.5,49,"銅鏡",[[W,"鏡面霧濛濛的，照不清臉。這種舊銅鏡，認的是名字。"]],18,14);              /* [增]：事前線索 */
    if(f.hoopDone&&!f.veilTaken)hp3(70,48.5,"窗台上的紅蓋頭",function(){f.veilTaken=true;var p=pos3(70,48.5);renderHotspots();takeIntoInventory("veil",1,p.x,p.y,function(){})},17,9);
    if(!f.cardDone)hp3(61,65,"書桌上的喜帖",cardPuzzle3,20,9);
    hp3(85,67,"繡繃",hoopPuzzle3,26,11);
  }
  if(S.scene==="embroidery"){
    hs3(16,65,"繡架",[[W,"繡架上是鎮上姑娘的嫁衣，繡了一半，針還插著。"],[W,"她走之前，把別人的活都收好了。自己的，卻沒收。"]],40,18);
    hs3(21,34,"布匹櫃",[[J,"布匹按顏色排。紅的在最裡面，沒人動過。"],[C,"她說，紅布要用在正日子，不能提前裁。"]],26,34);
    hp3(50.5,48,"木架上的嫁衣",gown3,32,38);
    hp3(76,56,f.sedanDone?"巷口的空轎":"紙轎",sedan3,30,32);
  }
  if(S.scene==="courtyard"){
    hp3(79,45,"神龕",shrine3,34,30);
    var burner=[[W,"香灰是冷的。昨夜敬完天地人，香就停了。"],[C,"今夜還要敬嗎？"],[W,"不敬。今夜我們不求它，我們退它的帖。"]];
    hp3(67,70,"香爐與供桌",function(){if(f.washDone)shrine3();else say(burner)},24,19);
    hs(13,66,"紙人小孩",[[X,"它手裡是空紅包。給它糖，它會鬆手嗎？"],[K,"甜的。掌櫃給，甜的。"],[W,"我不是掌櫃。……先記著，事情完了再說。"]],20,22);
    hotspot(20,87,"水井",well3,42,19);
    hotspot(40,64,"空轎",yardSedan3,31,22);
  }
}

/* ================= 前鋪・清晨 ================= */
function frontDoor3(){
  var f=S.flags;dropSel();
  if(!f.footDone){
    if(f.footSeen){enterCloseup("c3foot");return}
    f.footSeen=true;enterCloseup("c3foot");
    say([[J,"濕腳印。從門口一路到櫃檯。"],[W,"先別下結論。腳尖朝哪邊？"]]);return;
  }
  if(!f.guardDone){
    say([[J,"門閂沒動過。它不是從門走的。"],[W,"腳印到門檻就斷了。它只是讓我們看見。"]].concat(
      f.rosterDone?[[J,"先護好妳的手，再出門。材料在顏料桌上。"]]:[[W,"帳本上那一橫，是在等誰？櫃檯下還有師傅的名冊。"]]));return;   /* 末句 [增] */
  }
  f.studySeen=true;doorOpenSnd();
  blackSay([[N,"程家，鎮東書塾後。陸景行敲門三下。","town",{snd:softKnock}],[N,"門內立刻有人應聲。","town"],[C+"（聲音）","誰？","town"],[W,"生記紙舖。程先生，你今晨是不是收到一封喜帖？","town"],
    [N,"門猛地打開。程硯秋看見蘇挽月左手的護指套，又看見陸景行，臉色變了。","town",{snd:doorOpenSnd}]],function(){
    S.history=[];goScene("study");
    say([[C,"顧師傅的徒弟。還有……蘇姑娘？你不是失蹤了嗎？"],[W,"回來了。先說喜帖。新娘欄，是不是空著？"],[C,"你怎麼知道？小滿今晨不見了。繡坊說她昨夜沒回去。"],
      [J,"帖子給我看。先看新郎是誰。"],[C,"新郎是我。明日才是我和小滿成親的日子，這帖子上寫的，卻是今夜。"]]);
  });
}
/* 題一：腳尖朝門檻，越往外步距越大、水痕越淡 */
function printSvg(o){return '<svg class="wetprint" viewBox="0 0 60 150" preserveAspectRatio="xMidYMid meet" style="opacity:'+o+'"><path d="M30 4C50 6 54 34 48 62C46 74 44 80 45 88H16C16 78 12 70 11 56C8 28 14 4 30 4ZM17 96H45C48 122 44 144 31 145C17 144 13 122 17 96Z" fill="#8fb0bf" opacity=".62"/><path d="M30 10C44 12 47 34 42 58" stroke="#e3f2f7" stroke-width="4" fill="none" opacity=".8"/></svg>'}
function footHtml(f){
  var h="",ps=[[42,76.5,1],[55,70.5,.92],[43,62,.74],[56,52.5,.56],[44,42,.38],[57,31,.24]];
  ps.forEach(function(p){h+=bx(printSvg(p[2]),p[0],p[1],10,9.5)});
  var t=picPos(63,23);
  h+=target("toe",48,72.5,36,14,"靠櫃檯的腳印，看腳尖")+target("water",50,45,36,30,"往門檻的水痕")+
    target("line",t.x,t.y,22,10,"門檻縫裡的紅線",'<svg viewBox="0 0 100 100"><path d="M48 18C40 36 60 46 50 62S44 82 56 92" stroke="#b3271f" stroke-width="7" fill="none" stroke-linecap="round"/></svg>');
  if(f.toe&&f.water&&f.line)h+=benchBtn("in","有人進來",27,82)+benchBtn("out","有人出去",73,82);
  return h;
}
function footMount(box,f){
  wirePieces(box,function(p,t){
    var was=f.toe&&f.water&&f.line;f[t]=true;
    say(t==="toe"?w2("腳尖都朝著門檻。沒有一個是朝裡的。")                                              /* 以下三句 [增]：三處觀察 */
      :t==="water"?w2("櫃檯這邊的水最深，越往門口越淡。步子也越跨越大。")
      :w2("門檻縫裡卡著一點紅。先別拔，弄清楚來去再說。"),function(){if(!was)renderHotspots()});
  });
  onAct(box,"in",function(){failSnd();say(w2("腳尖朝外，水痕越往外越淡。","不是進來。是出去。而且走得很急。"))});
  onAct(box,"out",function(){
    f.footDone=true;successSnd();renderProgress();
    say([[J,"腳印從櫃檯邊起，往門外去。"],[W,"昨夜店裡，除了我們，還有一個人。"],[N,"門檻縫裡卡著一截紅穗子，穗頭繡著小小的喜字。"]],function(){
      goBack();takeIntoInventory("tassel",1,53,56,function(){
        say([[J,"轎簾穗子。紙轎上才用這種。"],[W,"有人坐轎子來，又走路出去。或者……轎子把人送來，空著回去。"]]);
      });
    });
  });
}
/* 題二 */
function ledger3(){
  var f=S.flags;dropSel();
  var first=[[W,"新名字只寫了一橫。墨還沒乾。"],[J,"妳的小指也有墨。"],[W,"別看我。我要是寫的，會先寫你的名字，嚇你一跳。"],[J,"……不好笑。"],[W,"我知道。所以我才笑。"]];
  if(f.rosterDone){say(w2("一橫。寫名字的人，寫到一半停了。","或是被什麼打斷了。"));return}
  if(!f.footDone){
    say(f.ledgerSeen?w2("一橫。寫名字的人，寫到一半停了。","或是被什麼打斷了。"):first);f.ledgerSeen=true;return;
  }
  if(f.rosterSeen){enterCloseup("c3roster");return}
  var ls=f.ledgerSeen?[]:first;f.ledgerSeen=f.rosterSeen=true;
  say(ls.concat([[N,"櫃檯下壓著一本舊名冊。"],[J,"師傅的名冊。二十年前大疫，救下的孩子都在這裡。"],[W,"你的名字在最後。嬰兒，陸景行。"],[J,"師傅救了滿鎮的人。一個名字都沒漏記。"],
    [W,"墨色深淺不一樣。拿名字跟帳本那一橫比比看。"]]),function(){enterCloseup("c3roster")});               /* 首句改自舞台指示、末句 [增] */
}
var ROSTER3=[["taohua","阿桃",.92],["shitou","石頭",.88],["aman","阿滿",.95],["xiuying","秀英",.86],["cheng","程硯秋",.3],["adi","阿弟",.9],["guihua","桂花",.94],["lu","陸景行",.85]];
var FINGER3='<svg viewBox="0 0 90 220"><path d="M22 214L26 66Q28 14 48 10Q70 14 70 62L74 214Z" fill="#e6dcc0" stroke="#7b6a48" stroke-width="4"/><path d="M30 92L68 84M30 144L70 138M36 48L60 40" stroke="#8b7c59" stroke-width="3"/><path d="M36 26Q48 4 62 24Q56 40 40 36Z" fill="#17100b"/></svg>';
function rosterHtml3(f){
  var h=bx('<div class="paper" style="width:100%;height:100%"></div>',50,33,90,33);
  ROSTER3.forEach(function(r,i){h+=piece(r[0],'<span class="roster-name" style="color:rgba(24,14,6,'+r[2]+')">'+r[1]+"</span>",88-i*10.9,32,10.4,23,"名冊上的名字："+r[1])});
  h+=bx('<div class="paper" style="width:100%;height:100%"></div>',61,66,56,27)+bx('<div class="vtext" style="width:100%;height:100%;font-size:24px;font-weight:900;color:#1d120a;line-height:1.2">陸景行</div>',77,66,12,19)+
    target("stroke",56,63,24,18,"帳本上那一橫",'<svg viewBox="0 0 100 100"><path d="M18 50Q48 40 84 46" stroke="#17100b" stroke-width="12" stroke-linecap="round" fill="none"/></svg>')+
    piece("su",'<span class="paper name-strip" style="font-size:16px">蘇挽月<small>旁學</small></span>',16,60,14,16,"夾在名冊裡的紙條：旁學，蘇挽月")+
    bx('<span id="finger3" style="display:block;width:100%;height:100%">'+FINGER3+"</span>",42,77,10,13);
  return h;
}
function finger3(){var e=$("finger3");if(e){e.classList.remove("tremble");void e.offsetWidth;e.classList.add("tremble")}}
function rosterUse3(p,t){
  var f=S.flags;if(!p||t!=="stroke")return;
  if(p==="lu"){failSnd();say([[W,"不是你。你的債，師傅還清了。"],[N,"紙小指一動不動。"],[W,"你看，它也不認。"]]);return}
  if(p==="su"){finger3();failSnd();say([[N,"紙小指輕輕顫了一下，又停住。"],[W,"……差一點。"],[J,"差一點是什麼意思？"],[W,"意思是，還沒輪到我。先救別人。"]]);return}
  if(p!=="cheng"){failSnd();say(w2("墨還很濃。紙小指也沒動。不是這個。"));return}                 /* [增] */
  f.rosterDone=true;finger3();successSnd();renderProgress();
  say([[N,"紙小指自己抬起，在名冊「程硯秋」旁寫下「明日成親」，又猛地停住。蘇挽月用右手按住左手。",paperSnd],[N,"帳本那一橫，仍停在原處。"],[W,"程硯秋。兩歲被救，明日成親。"],[J,"妳怎麼知道他明日成親？"],
    [W,"名冊邊上，師傅寫的。……不是師傅的字。是我的。"],[N,"名冊頁邊浮出一行小字：程家，鎮東書塾後。"]],function(){
    goBack();takeIntoInventory("rosterPage",1,14,51,function(){
      say([[N,"茶杯的熱氣撲上左手，紙小指的指尖開始捲邊。"],[W,"嘶——熱氣熏的。紙指頭軟了。"],[J,"別動。我來。"],[W,"你扎紙人手穩，扎我的手，穩不穩？"],[J,"穩。妳別逗我，就穩。"],[J,"材料在顏料桌上。"]]);   /* 首句改自玩法、末句 [增] */
    });
  });
}
/* 題三：由陸景行動手 */
function pigment3(){
  var f=S.flags;dropSel();
  if(f.guardDone){say(j2("竹篾還剩兩根。下次軟了，再做。"));return}                                       /* [增] */
  if(!f.rosterDone){say(j2("竹篾、漿糊、紅繩，都在老地方。"));return}                                     /* [增] */
  setPov("jingxing");enterCloseup("c3guard");
  if(!f.guardSeen){f.guardSeen=true;say([[W,"照扎紙人的次序來就好。你又不是第一天扎。"]])}                  /* [增]：事前線索 */
}
var MAT3={
  bamboo:["細竹篾",'<svg viewBox="0 0 100 100">'+[0,1,2,3].map(function(i){return '<path d="M'+(20+i*14)+" 92L"+(34+i*14)+' 8" stroke="#54401d" stroke-width="10"/><path d="M'+(20+i*14)+" 92L"+(34+i*14)+' 8" stroke="#c2a25c" stroke-width="6"/>'}).join("")+"</svg>"],
  paste:["薄漿糊",'<svg viewBox="0 0 100 100"><ellipse cx="50" cy="62" rx="44" ry="26" fill="#3a2412" stroke="#160b04" stroke-width="4"/><ellipse cx="50" cy="56" rx="35" ry="17" fill="#e9dfc2"/><path d="M52 54L78 8" stroke="#6b4a22" stroke-width="7" stroke-linecap="round"/></svg>'],
  cord:["紅繩",'<svg viewBox="0 0 100 100"><g fill="none" stroke="#a3221f" stroke-width="8"><ellipse cx="50" cy="50" rx="34" ry="26"/><ellipse cx="50" cy="56" rx="26" ry="19"/><path d="M78 64Q92 78 84 94"/></g></svg>'],
  water:["一杯水",'<svg viewBox="0 0 100 100"><path d="M20 28H80L72 90H28Z" fill="#6f7b78" stroke="#1d2423" stroke-width="5"/><ellipse cx="50" cy="28" rx="30" ry="9" fill="#a9c4cc" stroke="#1d2423" stroke-width="4"/></svg>'],
  fire:["燭火",'<svg viewBox="0 0 100 100"><path d="M38 46H62V94H38Z" fill="#a52a22"/><path d="M50 4C66 24 62 42 50 46C38 42 34 24 50 4Z" fill="#ffc45a"/><path d="M50 20C57 30 56 40 50 43C44 40 43 30 50 20Z" fill="#fff0c0"/></svg>'],
  cinnabar:["硃砂",'<svg viewBox="0 0 100 100"><ellipse cx="50" cy="58" rx="44" ry="26" fill="#3a2412" stroke="#160b04" stroke-width="4"/><path d="M18 54Q50 14 82 54Q50 78 18 54Z" fill="#b3271f"/></svg>']
};
function guardHtml3(f){
  var s=f.guardStep||0,p=picPos(33.5,41),h="";
  h+=target("pinky",p.x,p.y,16,19,"蘇挽月的紙小指",'<svg viewBox="0 0 80 200" preserveAspectRatio="xMidYMid meet" style="transform:rotate(-15deg)">'+
    (s>0?'<g stroke="#54401d" stroke-width="2" fill="#c2a25c"><rect x="18" y="34" width="9" height="132" rx="4"/><rect x="36" y="28" width="9" height="142" rx="4"/><rect x="54" y="34" width="9" height="132" rx="4"/></g>':"")+
    (s>1?'<rect x="14" y="40" width="54" height="122" rx="16" fill="#f1ead2" opacity=".42"/>':"")+"</svg>");
  [["cinnabar",20,70],["bamboo",50,70],["water",80,70],["cord",20,81],["fire",50,81],["paste",80,81]].forEach(function(m){
    if(m[0]==="bamboo"&&s>0||m[0]==="paste"&&s>1)return;
    h+=piece(m[0],MAT3[m[0]][1],m[1],m[2],17,9.5,MAT3[m[0]][0]);
  });
  return h;
}
function guardUse3(p,t){
  var f=S.flags,s=f.guardStep||0;if(!p||t!=="pinky")return;
  if(p==="water"){failSnd();dropSnd();say([[W,"水不行，沾水更軟。你想讓我整根手指化在茶裡？"],[J,"……換一樣。"]]);return}
  if(p==="cinnabar"){failSnd();say(w2("硃砂是點眼睛的。點在我手上，我這根指頭就要聽名字了。","想都別想。"));return}
  if(p==="fire"){failSnd();say([[W,"拿遠一點。火一近，紙就捲。"],[J,"……我知道。我只是想看清楚。"]]);return}          /* [增] */
  if(s===0&&p!=="bamboo"){failSnd();say(w2(p==="paste"?"沒有骨，漿糊要糊在哪裡？師傅聽見會敲你的頭。":"光綁繩子，一彎就塌。先立骨。"));return}   /* [增] */
  if(s===1&&p!=="paste"){failSnd();say(w2("竹篾還沒黏住，一綁就滑。"));return}                                /* [增] */
  f.guardStep=s+1;(p==="cord"?threadSnd:paperSnd)();renderHotspots();
  if(f.guardStep<3)return;
  f.guardDone=true;successSnd();renderProgress();
  say([[N,"陸景行把細竹篾貼在紙指旁，薄薄上漿，最後用紅繩繞兩圈，打了個小結。動作比扎紙人還輕。"]],function(){
    goBack();takeIntoInventory("guard",1,27,72,function(){
      say([[W,"護指套。扎紙人的手藝，用在我身上了。"],[J,"疼嗎？"],[W,"不疼。景行，你手在抖。"],[J,"……剛才不抖。"],[N,"她歪頭笑了。"],[W,"我知道。謝謝你，等我回來。"],[J,"走吧。程家在鎮東書塾後。"]]);   /* 末句 [增] */
    });
  });
}

/* ================= 程家書房 ================= */
function studyDoor3(){
  var f=S.flags;dropSel();
  if(!f.cardDone){say(w2("帖子還沒弄清楚。先看新娘是誰。"));return}                                        /* [增] */
  if(!f.hoopDone){say(w2("人往哪裡去了，還不知道。她留下的繡繃，線拖到窗外。"));return}                      /* [增] */
  if(!f.veilTaken){say([[C,"等一下。窗台上的蓋頭，是小滿的。帶上它。"]]);return}                             /* [增] */
  S.history=[];doorOpenSnd();goScene("embroidery");
  say([[N,"白家繡坊，天色轉黃昏。三人進門。"],[N,"嫁衣的袖子，極慢地抬起，又放下。程硯秋張口，蘇挽月一把按住他的手臂。"],[W,"別叫名。"],[C,"……她在裡面？"],[J,"嫁衣裡有呼吸。很輕。先看清楚，再動手。"]]);
}
function cardPuzzle3(){
  var f=S.flags;dropSel();
  if(f.cardSeen){enterCloseup("c3card");return}
  f.cardSeen=true;enterCloseup("c3card");
  say([[C,"帖子是從門縫塞進來的，紙邊濕著。"],[W,"和我那封一樣。先別撕，喜帖進門，不燒，不撕。"]]);
}
function studyCardHtml(f){
  var m=picPos(50,30),h="";
  if(f.cardLit)h+=bx('<div style="width:100%;height:100%;opacity:.34">'+(artReady("scene_bride")?artImg("scene_bride"):artImg("portrait_bride"))+"</div>",m.x+15,m.y,20,28)+
    bx('<div class="fade1" style="width:100%;height:100%">'+card3Html('<span class="fade2" style="display:inline-block">白</span><span class="fade3" style="display:inline-block">小</span><span class="fade4" style="display:inline-block;-webkit-mask-image:linear-gradient(to left,transparent 18%,#000 30%);mask-image:linear-gradient(to left,transparent 18%,#000 30%)">滿</span>')+"</div>",m.x-7,m.y,27,25);
  h+=target("mirror",m.x,m.y,54,38,"書房的銅鏡");
  if(!f.cardLit)h+=target("card",38,68,36,24,"喜帖")+piece("card",card3Html(""),38,68,33,23,"新郎程硯秋的喜帖，新娘欄空著")+
    piece("wet",'<svg viewBox="0 0 100 80"><path d="M10 30Q40 6 88 22Q96 52 74 68Q34 80 12 58Z" fill="#b9b39d" stroke="#4d4636" stroke-width="4"/><path d="M26 34Q50 24 74 34M24 50Q50 40 78 50" stroke="#6b7f86" stroke-width="4" fill="none"/></svg>',78,63,20,9,"沾水的布")+
    benchBtn("tear","撕了它",78,76);
  return h;
}
function studyCardUse(p,t){
  var f=S.flags;if(!p||f.cardLit)return;
  if(p==="wet"&&t==="card"||p==="card"&&t==="wet"){failSnd();dropSnd();say(w2("擦不掉。墨不在紙上，在名字裡。","拿鏡子照。銅鏡照人不照鬼，照名字，剛好。"));return}
  if(p==="wet"){say(w2("鏡子不髒。霧在鏡子裡面。"));return}                                                  /* [增] */
  if(p!=="card"||t!=="mirror")return;
  f.cardLit=true;S.busy=true;tone(520,1.6,"sine",.07,420);renderHotspots();
  setTimeout(function(){S.busy=false;
    say([[N,"銅鏡裡，新娘欄浮出「白小滿」，最後一筆還沒寫完。"],[N,"鏡中的程硯秋身後，站著一個穿嫁衣的影子，現實中沒有。"],[C,"小滿……她在鏡子裡？"],[W,"她不在鏡子裡。她在帖子等她簽名的地方。"],[J,"最後一筆沒落。今夜吉時前，還救得回。"],
      [C,"要我做什麼？簽我的名字，換她回來，我簽。"],[W,"程先生，你聽好。誰都不簽。我們去把她接回來。"]],function(){
      f.cardDone=true;successSnd();renderProgress();goBack();
      takeIntoInventory("newCard",1,54,60,function(){say(w2("她去了哪裡？桌上那個繡繃，是她的吧。"))});       /* [增] */
    });
  },3400);
}
function studyCardMount(box){
  wirePieces(box,studyCardUse,{swap:true});
  onAct(box,"tear",function(){failSnd();say([[J,"停。撕了，名字就落到撕帖的人身上。"],[C,"那我撕。我替小滿——"],[W,"你替什麼？她失蹤，就是替你去了。你再替回來，帖子收兩個。"]])});
}
/* 題五：三條線，壓在最上面的先抽 */
var THREADS3=[["red","紅","#b3271f"],["gold","金","#cfa445"],["cyan","青","#4f9a90"]];
function hoopPuzzle3(){
  var f=S.flags;dropSel();
  if(!f.cardDone){say([[C,"那是小滿的繡繃。先看帖子，好嗎？"]]);return}                                    /* [增] */
  if(f.hoopDone){say([[C,"繡坊後間，莫叫名。……我記住了。"]]);return}                                       /* [增] */
  if(f.hoopSeen){enterCloseup("c3hoop");return}
  f.hoopSeen=true;enterCloseup("c3hoop");
  say([[C,"小滿的繡繃。昨夜她說，鴛鴦只差眼睛，繡完就回家。"],[W,"眼睛沒繡。她不繡眼睛，和我們不點眼睛，是一個道理。"],[J,"線拖到窗外。她走的時候，線沒斷。"],[W,"三條線纏在一起。先收壓在最上面的，一條一條來。"]]);   /* 末句 [增]：事前線索 */
}
function hoopHtml3(f){
  var s=f.hoopStep||0,h="",c=picPos(50,25);
  if(f.hoopFlip)return bx('<div class="fade1" style="width:100%;height:100%;display:grid;place-items:center"><div class="vtext" style="font-size:23px;line-height:1.9;color:#e8cf95;text-shadow:0 1px 0 #2a0808;font-weight:700">繡坊後間<br>莫叫名</div></div>',c.x,c.y,50,24)+benchBtn("read","記住了",50,76);
  /* 由下往上畫：青在最底、金在中間、紅在最上面；交叉處用深色邊表示壓住 */
  var P={cyan:"M60 10C70 60 210 60 200 104S120 120 100 176S250 150 330 224",gold:"M200 6C190 50 60 70 110 112S260 110 230 150S190 190 200 224",red:"M330 10C300 70 130 60 160 104S290 130 220 160S90 170 70 224"},g="";
  ["cyan","gold","red"].forEach(function(k){var i=k==="red"?0:k==="gold"?1:2;if(i<s)return;
    g+='<path d="'+P[k]+'" stroke="#120806" stroke-width="16" fill="none"/><path d="'+P[k]+'" stroke="'+THREADS3[i][2]+'" stroke-width="8" fill="none" stroke-linecap="round"/>'});
  h+=bx('<svg viewBox="0 0 400 230" preserveAspectRatio="none">'+g+"</svg>",50,65,84,16);
  [["red",18+2],["gold",50],["cyan",80]].forEach(function(a){
    var i=a[0]==="red"?0:a[0]==="gold"?1:2,t=THREADS3[i];
    h+=target(a[0],a[1],78,22,11,t[1]+"線團",'<svg viewBox="0 0 100 100"><circle cx="50" cy="52" r="'+(i<s?40:33)+'" fill="'+t[2]+'" stroke="#160907" stroke-width="5"/><path d="M22 40Q50 22 78 42M20 56Q52 38 80 60M28 74Q54 56 74 78" stroke="#160907" stroke-width="3" opacity=".55" fill="none"/></svg>');
  });
  if(s>=3)h+=benchBtn("flip","翻過來看背面",50,64);
  return h;
}
function hoopMount3(box,f){
  wirePieces(box,function(p,t){
    if(f.hoopFlip)return;
    var i=t==="red"?0:t==="gold"?1:2,s=f.hoopStep||0;
    if(i<s){say(w2("這條收好了。"));return}                                                                /* [增] */
    if(i!==s){f.hoopStep=0;failSnd();threadSnd();renderHotspots();
      say([[N,"線纏成一團，繡面起皺。"],[W,"亂了。繡娘收線有順序，先紅，後金，最後青。"],[C,"她說過。紅是嫁衣，金是喜字，青是……活人的日子。"]]);return}
    f.hoopStep=s+1;threadSnd();if(s===2)successSnd();renderHotspots();
  });
  onAct(box,"flip",function(){f.hoopFlip=true;paperSnd();showCloseup("c3hoop");renderHotspots();
    say([[N,"繡繃翻面，背後針腳組成一行小字：繡坊後間，莫叫名。"]])});
  onAct(box,"read",function(){
    f.hoopDone=true;successSnd();renderProgress();goBack();
    say([[N,"窗台上放著一方紅蓋頭，疊得整整齊齊。"],[C,"她回繡坊了。為什麼不許叫名？"],[W,"她怕你叫，她就應。應了，帖子就認她。"],[J,"到了繡坊，誰都不許叫她名字。記住。"],[C,"我記住。……我叫了她三年，今夜要忍住。"]]);
  });
}

/* ================= 繡坊後間 ================= */
function gown3(){
  var f=S.flags;
  if(f.gownDone){dropSel();say([[X,"空了。它站在那裡，還是像有人穿著。"]]);return}                              /* [增] */
  if(!f.gownSeen){
    f.gownSeen=true;enterCloseup("c3gown");
    say([[N,"嫁衣領口裡，露出一雙眼睛，眨了眨。嘴被紅線封著。"],[C,"小——"],[W,"別叫！叫了她應，線就收緊。"],[J,"線頭三處。左袖、領口、右袖。順序不能錯。"],[W,"先鬆左，後放右，老規矩。領口貼著喉嚨，最後才動。"],[W,"她面對著我們，左右是反的。別看錯。"]]);return;   /* 後兩句 [增]：事前線索 */
  }
  enterCloseup("c3gown");
  if(!f.gownRep){f.gownRep=true;say(w2("嫁衣的領口在動。她在呼吸。","先解線。線解了，人才出得來。"))}
}
function bowSvg(cut){return cut?'<svg viewBox="0 0 120 80"><path d="M10 30Q28 44 20 72M110 28Q96 46 104 74" stroke="#b3271f" stroke-width="8" fill="none" stroke-linecap="round"/></svg>'
  :'<svg viewBox="0 0 120 80"><g fill="none" stroke-linecap="round"><path d="M4 32Q60 52 116 32M4 44Q60 64 116 44" stroke="#2a0706" stroke-width="13"/><path d="M4 32Q60 52 116 32M4 44Q60 64 116 44" stroke="#b3271f" stroke-width="8"/><path d="M60 46C30 10 22 40 60 46C98 10 98 40 60 46M60 48L46 78M60 48L76 78" stroke="#d2443a" stroke-width="7"/></g></svg>'}
function gownHtml3(f){
  var s=f.gownStep||0,L=picPos(82,79),R=picPos(18,79),N1=picPos(51,24),h="";
  h+=target("left",L.x,L.y-1.5,24,11,"嫁衣的左袖口，紅線",bowSvg(s>0))+target("right",R.x,R.y-1.5,24,11,"嫁衣的右袖口，紅線",bowSvg(s>1))+target("neck",N1.x,N1.y,34,10,"嫁衣的領口，紅線",bowSvg(false));
  if(!f.scissorsTaken)h+=target("sc",86,34,20,13,"掛在木架旁的繡剪",'<span class="glint">'+artImg("item_embroidery_scissors")+"</span>");
  return h;
}
function gownUse3(p,t){
  var f=S.flags,s=f.gownStep||0;
  if(t==="sc"){f.scissorsTaken=true;renderHotspots();takeIntoInventory("embScissors",1,86,34,function(){});return}
  if(S.selected!=="embScissors"){dropSel();say([[J,f.scissorsTaken?"線繃得很緊，扯不得。用繡剪。":"線繃得很緊，扯不得。要用剪的。木架旁掛著一把。"]]);return}  /* [增] */
  var want=["left","right","neck"][s],i={left:0,right:1,neck:2}[t];
  if(i<s){say(w2("這邊鬆開了。"));return}                                                                  /* [增] */
  if(t!==want){
    f.gownStep=Math.max(0,s-1);failSnd();threadSnd();renderHotspots();$("closeupBg").classList.add("shake");setTimeout(function(){$("closeupBg").classList.remove("shake")},500);
    if(t==="neck")say([[N,"嫁衣猛地收緊，領口的眼睛睜大，呼吸聲急促。"],[W,"停！領口最後。先鬆左，後放右，鏡子裡寫過的規矩。"]].concat(f.gownErr?[]:[[C,"我來剪。我的手穩。"],[W,"你的手在抖。程先生，站到她看得見的地方，讓她看著你。"]]));
    else say([[N,"嫁衣猛地收緊，袖口往裡縮。"],[W,"這是她的右手。她面對著我們，她的左邊，在我們右邊。"]]);           /* [增] */
    if(t==="neck")f.gownErr=true;
    return;
  }
  f.gownStep=s+1;noiseBurst(.05,.25,3200);
  if(s<2){renderHotspots();return}
  f.gownDone=true;take("embScissors");successSnd();renderProgress();
  goBack();
  blackSay([[N,"左袖線斷，右袖線斷，領口線最後落下。白小滿跌出嫁衣，程硯秋接住她。","release",{lock:900}],[N,"嫁衣空站在木架上，袖子垂著。","release"],[X,"硯秋……你沒叫我名字。","release"],[C,"我忍住了。我這輩子，沒忍過這麼難的事。","release"],
    [X,"我以為我先進轎子，你就不用拜堂了。","release"],[W,"你們兩個，一個比一個會替。聽好，今夜誰都不進轎子。","release"],[J,"轎子空著來，就讓它空著回去。","release"]],function(){renderHotspots()});
}
function sedan3(){
  var f=S.flags;
  if(!f.gownDone){dropSel();
    say([[J,"紙轎。轎簾穗子少一截，和門檻上那截對得上。"],[W,"轎子昨夜去過紙舖。今夜，它要來接新娘。"],[N,"轎簾無風自動，裡面傳出極輕的敲擊聲。叩。叩。叩。",softKnock],[C,"裡面有人？"],[W,"裡面沒人。它在學敲門。"]]);return}
  if(f.sedanDone){
    if(S.selected==="tassel"){tieTassel3();return}
    dropSel();
    if(S.view!=="c3sedan")enterCloseup("c3sedan");
    return;
  }
  dropSel();
  enterCloseup("c3sedan");
  if(!f.sedanSeen){f.sedanSeen=true;say([[J,"轎夫眼睛沒點，不許叫名字。只能挪位置。"],[W,"紙轎接人向前，退帖向後。讓它倒著走，規矩就反了。"],[J,"轎簾上貼著接人的站法。轎桿掛著木牌，寫了前後左右。"],[J,"高矮看身形，輕重看腳下的印子。"]])}   /* 後兩句 [增]：事前線索 */
  else if(!f.sedanRep){f.sedanRep=true;say([[X,"轎子裡有我的名字嗎？"],[W,"還沒有。最後一筆沒落，就不算。"]])}
}
/* 題七：四名轎夫，高矮 × 輕重。位置 0 前左、1 前右、2 後左、3 後右。
   轎子正對著玩家，所以它的左邊在畫面右邊，轎桿上掛木牌標明 */
var BEARERS=[["tall light","高的轎夫，腳印淺"],["tall heavy","高的轎夫，腳印深"],["short light","矮的轎夫，腳印淺"],["short heavy","矮的轎夫，腳印深"]];
var SLOT3=[[80,60,"前左"],[20,60,"前右"],[80,31,"後左"],[20,31,"後右"]];
function sedanHtml3(f){
  if(!f.bear)f.bear=[3,2,1,0];
  var h="";
  if(f.sedanDone){
    h+=bx('<div class="sedan-box">'+artImg("scene_sedan")+"</div>",50,42,46,42);
    return h+target("curtain",50,46,46,40,"空轎的轎簾");
  }
  h+=bx('<div class="sedan-box" id="sedanBox" style="transform:scale('+(1+(f.push||0)*.07)+')">'+artImg("scene_sedan")+'</div>',50,47,42,36)+
    bx('<div class="paper slip" style="font-size:12.5px">接人<br>前低後高<br>左重右輕</div>',51.5,50,17,13);
  SLOT3.forEach(function(s,i){
    var b=BEARERS[f.bear[i]];
    h+=target("s"+i,s[0],s[1],25,25,s[2]+"的位置")+piece("b"+f.bear[i],'<div class="bearer '+b[0]+'"><i></i>'+artImg("scene_bearer")+"</div>",s[0],s[1],25,24,s[2]+"："+b[1])+
      bx('<span class="pole-tag">'+s[2]+"</span>",s[0],s[1]+15,14,3);
  });
  return h+benchBtn("lift","起轎",50,74);
}
function sedanMount3(box,f){
  if(f.sedanDone){
    wirePieces(box,function(){if(S.selected==="tassel"){tieTassel3();return}dropSel();say(w2("把轎簾穗子繫回去。退帖要完整，少一截都不行。"))});return;
  }
  wirePieces(box,function(p,t){
    if(!p)return;
    var a=f.bear.indexOf(+p.slice(1)),b=t.charAt(0)==="b"?f.bear.indexOf(+t.slice(1)):+t.slice(1);
    if(a===b)return;
    var o=f.bear.slice();f.bear[a]=o[b];f.bear[b]=o[a];paperSnd();renderHotspots();
  },{swap:true});
  onAct(box,"lift",function(){
    if(f.bear.join("")!=="0123"){
      f.push=Math.min(3,(f.push||0)+1);renderHotspots();knock(3);setTimeout(softKnock,500);failSnd();
      say([[N,"紙轎向前滑了半步，轎簾裡敲擊聲變密。叩叩叩。"],[X,"它在催。吉時快到了。"],[W,"別慌。前高後低，左輕右重。轎子不穩，它才肯退。"]]);return;
    }
    f.push=0;S.busy=true;successSnd();sweepSnd();$("sedanBox").style.transform="scale(.6) translateY(-30%)";
    setTimeout(function(){S.busy=false;f.sedanDone=true;renderProgress();renderHotspots();
      say([[N,"四名紙轎夫同時轉身，抬著空轎一步一步倒退，退出後門，停在巷口，轎簾穗子垂著。"],[C,"它退了。真的退了。"],[J,"空轎跟我們回紙舖。今夜退帖，要用它。"],[W,"把轎簾穗子繫回去。退帖要完整，少一截都不行。"]])},1300);
  });
}
function tieTassel3(){
  var f=S.flags;
  take("tassel");f.tasselTied=true;threadSnd();successSnd();
  S.view=null;S.history=[];hideCloseup();f.night=true;
  goScene("courtyard");
  say([[N,"穗子繫回轎簾，一截不少。四個人領著空轎，在天黑前回到生記紙舖。"],[N,"空轎停在天井中央，四名紙轎夫面朝神龕。紙人小孩看見蘇挽月，慢慢抬起頭。"],[K,"掌櫃。掌櫃回來了。"],[W,"……你叫我什麼？"],[K,"掌櫃。給糖，不給命。"],
    [J,"它以前只說甜的。誰教它叫掌櫃？"],[W,"沒人教。帳本教的。"],[C,"這井水，能不能把帖子上的名字洗掉？"]]);                       /* 首句、末句 [增]：接場景與操作 */
}

/* ================= 天井・夜 ================= */
function well3(){
  var f=S.flags;
  if(f.washDone){dropSel();say([[J,"井水裡沒有妳的臉了。"],[W,"它看夠了。景行，今夜你別替我擋。"],[J,"我站妳旁邊。"],[W,"好。旁邊。"]]);return}
  if(f.washSeen){dropSel();enterCloseup("c3wash");return}
  if(!useSel("newCard")){dropSel();say(w2("井水很靜。要洗，就把帖子放下去看看。"));return}                       /* [增] */
  f.washSeen=true;
  say([[C,"洗掉名字，小滿就自由了，對不對？"],[W,"試試看。井水照人，洗帖，我也沒試過。"]],function(){
    dropSnd();enterCloseup("c3wash");
    say([[N,"帖子入水，紅紙不濕，墨跡反而更深。"],[N,"井水裡先浮出一張臉。"]]);
  });
}
function washHtml3(f){
  var c=picPos(50,34),who=f.wWater;
  var face=who?artImg("portrait_wanyue"):artReady("portrait_bai")?artImg("portrait_bai"):'<img src="'+faceSvg()+'" alt="" style="width:130%;left:-15%;top:-4%">';
  var h=bx('<div class="well-face" id="wellFace">'+face+"</div>",c.x,c.y,58,31);
  h+=target("water",c.x,c.y-3,66,30,"井水裡的臉")+target("card",c.x,57.5,32,12,"浸在水裡的帖子",'<div style="opacity:.92;width:100%;height:100%">'+CARD_SMALL+"</div>")+
    bx('<svg viewBox="0 0 100 200" preserveAspectRatio="none"><path d="M50 4C20 50 84 90 46 130S60 180 52 196" stroke="#0c0806" stroke-width="'+(f.wCard?11:5)+'" fill="none" stroke-linecap="round"/></svg>',61,67,12,13)+
    target("guard",68,77,26,14,"護指套",artImg("item_guard")+(f.washDone||f.wGuard?'<span class="fade1" style="position:absolute;inset:0;display:grid;place-items:center;font-size:22px;font-weight:900;color:#120a05;text-shadow:0 0 5px #e8d9a8">掌</span>':""));
  return h;
}
function washUse3(p,t){
  var f=S.flags;if(f.wGuard)return;
  if(t==="water"){
    f.wWater=true;renderHotspots();dropSnd();
    say([[N,"水裡的臉，慢慢變成蘇挽月的臉。"],[X,"水裡是我……又變成蘇姑娘了。"],[J,"挽月，鬆手。墨在往妳手上爬。"]]);return;
  }
  if(!f.wWater){say(w2("先看水裡。那張臉在變。"));return}                                                     /* [增] */
  if(t==="card"){f.wCard=true;renderHotspots();say([[J,"墨沒有散。順著水紋，往妳那根手指去了。"]]);return}          /* [增] */
  if(!f.wCard){say([[J,"等一下。先看清楚帖子上的墨。"]]);return}                                               /* [增] */
  f.wGuard=true;paperSnd();renderHotspots();
  say([[N,"墨跡順著紅繩爬上護指套，在竹篾上寫出一個小小的「掌」字，又停住。"],[W,"洗不掉。帖子認的不是小滿，是寫帖的人。"],[W,"寫帖的人，是我這根指頭。帳本借我的手，送帖給你們。"],[C,"那我們怎麼辦？"],[W,"退回去。誰送的帖，退給誰。不簽名，不拜堂，空轎送回。"],[W,"怎麼退，得問師傅。去神龕點一炷香。"]],function(){   /* 末句 [增] */
    f.washDone=true;successSnd();renderProgress();goBack();
  });
}
/* 題九 */
function shrine3(){
  var f=S.flags;
  if(!f.washDone){dropSel();say([[J,"神龕空了。師傅的紙人，昨夜拜完就散了。"],[W,"魂散在店裡。師傅還在，只是不能說話。"],[N,"神龕深處傳來金屬輕響，像有什麼東西滾了一下，又停住。",function(){tone(1320,.2,"triangle",.05);setTimeout(function(){tone(1180,.16,"triangle",.04)},260)}]]);return}
  if(!f.ringDone){dropSel();setPov("jingxing");enterCloseup("c3smoke");return}
  if(!f.sealed){dropSel();writeStart3();return}
  dropSel();say(w2("印壓好了。帖子和蓋頭，放進空轎。"));                                                          /* [增] */
}
var RULES3=[["door","不許應","門敲三下"],["name","不許叫名","紙人沒點眼睛"],["groom","先看新郎","喜帖進門"]];
function smokeHtml3(f){
  var s=f.smoke||0,g='<svg class="smoke" viewBox="0 0 900 1600" preserveAspectRatio="xMidYMid slice"><g class="wall-shadow" fill="#050302" stroke="#c98a4a" stroke-width="3">'+
    '<path d="M178 470H298V720H178ZM238 470V720" /><circle cx="222" cy="600" r="7"/><circle cx="254" cy="600" r="7"/>'+
    '<circle cx="668" cy="520" r="42"/><path d="M632 566H704L726 716H610Z"/><path d="M590 640H626V684H590Z"/>'+
    '<path d="M450 226L552 282H348ZM368 284H532V430H368ZM340 440V380M560 440V380M340 420H560"/></g>';
  if(f.incenseLit){
    g+='<circle cx="450" cy="752" r="9" fill="#ff9a3c"/>';
    if(f.ringDone)g+='<path style="opacity:.7" d="M447 745C440 600 462 480 450 200"/>';
    else g+='<path class="s1" d="M447 745C450 660 380 690 330 640S270 610 244 606"/><path class="s2" d="M447 745C452 670 520 700 570 640S630 590 662 560"/><path class="s3" d="M447 745C430 650 474 560 446 500S456 440 450 400"/>';
  }
  g+="</svg>";
  var i=picPos(50,46),h=bx(g,50,50,100,100);
  h+=target("incense",i.x,i.y+11,28,30,"香爐裡的一炷香");
  [[2,20],[0,50],[1,80]].forEach(function(a){var r=RULES3[a[0]];
    h+=target(r[0],a[1],79,25,15,r[2]+"，"+r[1],'<div class="paper slip'+(a[0]<s?" on":"")+'"><span>'+r[2]+"<br>"+r[1]+"</span></div>")});
  return h;
}
function smokeUse3(p,t){
  var f=S.flags,s=f.smoke||0;if(f.ringDone)return;
  if(t==="incense"){
    if(f.incenseLit){say(j2("煙往三個地方飄，一遍又一遍。照這個次序。"));return}                                /* [增] */
    f.incenseLit=true;noiseBurst(.25,.12,2600);renderHotspots();
    say([[J,"師傅。帖子又來了。這次不是找我，是找別人。"],[W,"師傅，你若還在，給我們一句話。就一句。"],[N,"香煙沒有往上。它先後偏向牆上三道影子，停一停，又從頭開始。"],[J,"門、小孩、轎子。師傅留的三條規矩，正好一處一條。"]]);return;   /* 後兩句 [增]：事前線索 */
  }
  if(!f.incenseLit){say(j2("香還沒點。師傅聽不見。"));return}                                                 /* [增] */
  var i={door:0,name:1,groom:2}[t];
  if(i<s)return;
  if(i!==s){f.smoke=0;failSnd();renderHotspots();
    say([[N,"香煙散成一團，紙人架上的紙人同時垂下頭。"],[J,"順序不對。師傅的話，要照他說的順序。"],[W,"門敲三下不許應，紙人沒點眼睛不許叫名，喜帖進門先看新郎。"]]);return}
  f.smoke=s+1;tone(520+s*110,.4,"sine",.08);renderHotspots();
  if(f.smoke<3)return;
  f.ringDone=true;successSnd();renderProgress();renderHotspots();
  say([[N,"香煙先偏向店門，再偏向紙人小孩，最後偏向空轎。"],[N,"神龕裡銅扳指滾出，落在蘇挽月腳邊。",function(){tone(1320,.2,"triangle",.08);setTimeout(function(){tone(1180,.16,"triangle",.06)},260)}]],function(){
    goBack();takeIntoInventory("ring",1,74,66,function(){
      say([[G+"（聲音）","莫簽名。退帖。"],[G+"（聲音）","帳，別接。"],[N,"香煙直直往上，散了。紙人小孩看著蘇挽月，又叫了一聲。"],[K,"掌櫃。"],[W,"師傅說別接帳。可是它已經叫我掌櫃了。"],[J,"叫了不算。妳沒答應，就不算。"],
        [N,"更鼓聲由遠而近。古鐘指針逼近戌時三刻。轎簾裡敲擊聲再起，叩、叩、叩。",softKnock],[X,"它在催我上轎。"],[C,"我寫我的名字，換——"],[W,"程硯秋！你再說替，我就把你綁在書架上。"],[C,"……那寫什麼？"],[W,"寫『不替』。不寫名字。名字是它的，『不替』是你們的。"],
        [J,"神龕前的供桌空著。在那裡寫。"]]);                                                                /* 末句 [增] */
    });
  });
}
/* 題十 */
function writeStart3(){enterCloseup("c3write")}
function writeHtml3(f){
  var n=f.wrote||0,h="";
  h+=bx('<div class="red-card"></div>',50,36,56,42);
  h+=target("back",50,36,56,42,"喜帖背面",'<div style="width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;color:#140806;font-weight:900;font-size:54px;line-height:1">'+
    '<span'+(n===1?' class="fade1"':"")+' style="opacity:'+(n>0?1:.45)+'">'+(n>0?"不":"○")+'</span><span'+(n===2?' class="fade1"':"")+' style="opacity:'+(n>1?1:.45)+'">'+(n>1?"替":"○")+"</span></div>"+
    (f.sealed?'<span class="fade1" style="position:absolute;right:9%;bottom:7%;width:58px;height:58px;border:4px solid #d9b45e;border-radius:50%;display:grid;place-items:center;font-size:30px;font-weight:900;color:#d9b45e">退</span>':""));
  if(n<2)[["cName","程硯秋",15],["bu","不",37],["ti","替",61],["xName","白小滿",85]].forEach(function(a){
    if(a[0]==="bu"&&n>0)return;
    h+=piece(a[0],'<span class="paper name-strip" style="font-size:'+(a[1].length>1?17:27)+'px">'+a[1]+"</span>",a[2],71,15,17,a[1].length>1?"寫名字："+a[1]:"寫「"+a[1]+"」");
  });
  return h;
}
function writeUse3(p,t){
  var f=S.flags,n=f.wrote||0;if(t!=="back"||f.sealed)return;
  if(!p){
    if(S.selected==="ring"){
      if(n<2){failSnd();say([[J,"還沒寫就蓋印，等於什麼都答應。先寫。"]]);return}                                /* [增] */
      useSel("ring");f.sealed=true;crackSnd();successSnd();renderHotspots();
      say([[N,"蘇挽月用銅扳指壓下印記，帖背浮出一個「退」字。"],[W,"好了。帖子放進空轎。"]],function(){goBack()});return;   /* 末句 [增] */
    }
    if(dropSel()){say(w2("不是這個。"));return}                                                               /* [增] */
    say(n<2?w2("寫『不替』。兩個人一起寫，一人一筆。"):[[W,"寫好了，還要壓印。用師傅的扳指。"]]);return;       /* 後句 [增] */
  }
  if(p==="cName"||p==="xName"){gong();failSnd();
    say([[N,"筆尖剛落，帖上新娘欄最後一筆開始變深，鑼聲一響。"],[J,"停！名字不能寫。"],[W,"寫『不替』。兩個人一起寫，一人一筆。"]]);return}
  if(p==="ti"&&n===0){failSnd();say(w2("停。只寫『替』，它就當你們答應了。先寫『不』。"));return}                      /* [增] */
  f.wrote=n+1;paperSnd();renderHotspots();
  if(f.wrote===2)say([[N,"程硯秋寫「不」，白小滿寫「替」，兩人的手疊在一起。"],[W,"再用師傅的扳指壓印。"]]);                    /* 末句 [增] */
}
function yardSedan3(){
  var f=S.flags,k=S.selected;
  if(!f.ringDone){dropSel();say([[N,"轎簾垂著，裡面安安靜靜。"],[X,"轎子裡有我的名字嗎？"],[W,"還沒有。最後一筆沒落，就不算。"]]);return}   /* 首句 [增] */
  if(!f.sealed){dropSel();if(k==="newCard"||k==="veil"){failSnd();gong();say([[N,"鑼聲近了一點。轎簾自己掀開一條縫。"],[W,"還不行。帖背沒寫字、沒壓印，放進去就是答應。"],[J,"先去神龕前的供桌寫。"]]);return}
    say([[J,"先寫帖背。神龕前的供桌空著。"]]);return}                                                          /* [增] */
  if(k==="newCard"){
    take("newCard");f.cardIn=true;paperSnd();
    say([[X,"紅蓋頭也放進去。我繡的，我退。"],[C,"明日成親，蓋頭我再陪你繡一塊。"],[X,"繡三年那種？"],[C,"繡一輩子那種。"]]);return;
  }
  if(k==="veil"){
    if(!f.cardIn){dropSel();say(w2("先放帖子。帖子是它送的，先還它的。"));return}                                 /* [增] */
    take("veil");f.toShop=true;paperSnd();successSnd();renderHotspots();
    say([[N,"帖子與紅蓋頭都在轎裡。四名紙轎夫抬起空轎，穿過後宅，停在前鋪，轎簾朝著店裡。"],[W,"敲三下，再開門。它怎麼來，就怎麼回去。"]],function(){    /* [增]：接場景與事前線索 */
      S.history=[];S.selected=null;goScene("shop")});return;
  }
  if(dropSel()){say(w2("這個不用還它。"));return}                                                              /* [增] */
  say(f.cardIn?[[X,"還有紅蓋頭。我繡的，我退。"]]:w2("帖子放進去。它送來的，還它。"));                                /* [增] */
}
/* ================= 前鋪・夜 ================= */
function knockCurtain3(){
  var f=S.flags;dropSel();
  if(f.knocked){say([[J,"敲過了。我來開門。"]]);return}                                                        /* [增] */
  S.busy=true;knock(3);
  setTimeout(function(){S.busy=false;f.knocked=true;
    say([[N,"蘇挽月用紙小指，在轎簾上敲三下。叩。叩。叩。"],[N,"風停了一瞬，鑼聲遠去。"],[J,"我開門。"]])},2600);            /* 末句 [增] */
}
function openDoor3(){
  var f=S.flags;dropSel();
  if(!f.knocked){gong();failSnd();say([[N,"手剛碰到門閂，門外鑼聲猛地一響。"],[W,"等等。還沒敲轎簾。沒打招呼就開門，進來的不知道是誰。"]]);return}    /* [增] */
  f.retDone=true;doorOpenSnd();successSnd();renderProgress();renderHotspots();
  blackSay([[N,"陸景行拉開門閂。四名紙轎夫抬起空轎，一步一步倒退，退出店門，消失在霧裡。","sedan",{lock:1200}],[N,"轎簾穗子垂著，帖子與紅蓋頭都在轎裡。","sedan"],
    [N,"帖子退回去了。","sedan"],[N,"新娘沒有上轎。新郎沒有簽名。","sedan"],[N,"兩個人，都活著。","sedan"]],farewell3);
}
function farewell3(){
  say([[C,"蘇姑娘，陸兄弟。明日成親，請你們來喝喜酒。"],[X,"蓋頭沒了，我用紅布先頂著。日子不改。"],[W,"日子不改，就對了。帖子改不了你們的日子。"],[J,"喜酒我們去。茶，我不泡。"],[N,"蘇挽月歪頭笑了。"],[W,"他泡茶像熬漿糊，你們別讓他碰茶壺。"]],ending3);
}
function ending3(){
  blackSay([[N,"天亮前。程硯秋與白小滿離開了。","dawn"],[N,"櫃檯上，帳本自己翻到最後一頁。陸景行的名字後面，那一橫慢慢寫下去。","dawn",{snd:paperSnd}],
    [N,"新帖退了。","dawn"],[N,"帳本，卻寫完了。","dawn"],[N,"帳本上浮出三個字：蘇挽月。下面一行小字：生記紙舖，掌櫃。","dawn",{lock:900}],[N,"護指套上，「掌」字旁邊，慢慢多出一個「櫃」字。","dawn"],
    [W,"景行。它寫完了。","dawn"],[J,"寫了不算。妳沒答應。","dawn"],[W,"紙人小孩叫我掌櫃，師傅叫我別接帳。","dawn"],[W,"我母親……是不是也接過這本帳？","dawn"],
    [N,"紙人架上所有紙人，同時轉向蘇挽月，慢慢低下頭。","bow",{lock:1600,snd:function(){windGust(2)}}],[N,"紙人小孩站在櫃檯邊，捏著空紅包袋。","bow"],[K,"掌櫃。給糖，不給命。","bow"],
    [J,"挽月，妳若不想接，我們就關店。師傅說過，店可以關。","bow"],[W,"店可以關。帳，關不掉。","bow"],[W,"二十年前，師傅救了滿鎮的孩子。見證的人，是誰？","bow"],
    [N,"帳本往前翻，翻到第一頁。頁邊有一行褪色的字，筆跡與蘇挽月一模一樣：見證人，沈青蘅。",null,{snd:paperSnd,lock:900}],
    [N,"沈青蘅。",null],[N,"蘇挽月的母親。",null],[N,"二十年前，她先簽了名。",null,{snd:gong,lock:1600}]],endChapter);
}

/* ---------------- 進場 ---------------- */
function enterCh3(){if(!S.view&&S.pov!=="wanyue")setPov("wanyue")}

/* ================= 登記 ================= */
CHAPTERS[3]={
  label:"第三章〈新帖〉",title:"〈新帖〉",endSub:"第 三 章 完",endHtml:'<div class="end-names">見證人　沈青蘅</div>',
  endText:"帖子退回去了。<br>兩個人，都活著。<br>帳本，卻寫完了。",
  progress:["濕腳印，辨來去","帳本一畫，辨名字","替紙指做護套","喜帖照鏡，顯新娘","理繡線，找人","解開嫁衣","讓紙轎倒退","井水洗帖","神龕前，問師傅","寫不替，空轎退帖"],
  done:function(f){return [!!f.footDone,!!f.rosterDone,!!f.guardDone,!!f.cardDone,!!f.hoopDone,!!f.gownDone,!!f.tasselTied,!!f.washDone,!!f.ringDone,!!f.retDone]},
  current:function(f){return !f.footDone?"c3foot":!f.rosterDone?"c3roster":!f.guardDone?"c3guard":!f.studySeen?"c3go1":!f.cardDone?"c3card":!f.hoopDone?"c3hoop":S.scene==="study"?"c3go2":!f.gownDone?"c3gown":!f.tasselTied?"c3sedan":!f.washDone?"c3wash":!f.ringDone?"c3smoke":"c3back"},
  itemHints:function(k,f){
    if(k==="newCard"&&f.sealed)return "寫好了，也壓了印。選它，放進空轎。";
    if(k==="newCard"&&f.washDone)return "洗不掉，只能退。先在神龕前問師傅，再到供桌寫帖背。";
    if(k==="veil"&&f.cardIn)return "帖子已經在轎裡了。選紅蓋頭，也放進空轎。";
    if(k==="ring"&&f.sealed)return "印已經壓好了。先收著，往後還用得到。";
    if(k==="rosterPage"&&!f.guardDone)return "頁邊寫著程家的住址。出門前，先到顏料桌護好她的紙小指。";
    if(k==="rosterPage"&&f.studySeen)return "程硯秋已經找到了。名冊先帶著，往後還用得到。";
    return ITEM_HINTS[k];
  },
  bg:bgCh3,tint:tintCh3,sceneItems:sceneItemsCh3,hotspots:hotspotsCh3,entered:enterCh3,
  viewAlias:function(v,f){return v==="c3hoop"&&f.hoopFlip?"c3hoopB":v},
  /* 開門後到章末都是過場，不會存檔；中斷會回到「已敲轎簾、還沒開門」。這裡只是保險 */
  resume:function(f){if(f.retDone)farewell3()},
  views:{
    c3foot:{art:"cu_threshold",html:footHtml,mount:footMount},
    c3roster:{art:"cu_desk",html:rosterHtml3,mount:function(b){wirePieces(b,rosterUse3)}},
    c3guard:{art:"cu_hand",html:guardHtml3,mount:function(b){wirePieces(b,guardUse3)}},
    c3card:{art:"cu_study_mirror",html:studyCardHtml,mount:studyCardMount},
    c3hoop:{art:"cu_hoop",html:hoopHtml3,mount:hoopMount3},
    c3hoopB:{art:"cu_hoop_back",html:hoopHtml3,mount:hoopMount3},
    c3gown:{art:"cu_gown",html:gownHtml3,mount:function(b){wirePieces(b,gownUse3)}},
    c3sedan:{art:"cu_lane",html:sedanHtml3,mount:sedanMount3},
    c3wash:{art:"cu_well",html:washHtml3,mount:function(b){wirePieces(b,washUse3)}},
    c3smoke:{art:"cu_shrine_empty",html:smokeHtml3,mount:function(b){wirePieces(b,smokeUse3)}},
    c3write:{art:"cu_desk",html:writeHtml3,mount:function(b){wirePieces(b,writeUse3)}}
  },
  start:function(skip){
    S.pov="wanyue";goScene("shop");
    if(skip)return;
    blackSay([[N,"頭七夜過了。","dawn"],[N,"債還清了。人回來了。","dawn"],[N,"帳本最後一頁，浮出一個新名字。","dawn"],[N,"帳本自己翻開。陸景行的名字後面，慢慢出現一橫。","dawn",{snd:paperSnd}],
      [W,"景行。我的手，什麼時候沾的墨？","dawn"],[J,"妳剛才沒碰帳本。","dawn"],[W,"我知道。我一直捧著杯子。","dawn"],["","叩。叩。叩。","dawn",{snd:function(){knock(3)},lock:2400}],
      [W,"先問是誰。","dawn"],[J,"誰？","dawn"],[N,"門外無人應答。兩人對看。陸景行拉開門，街上只有晨霧。","dawn",{snd:doorOpenSnd}],[N,"門外沒有人。",null],[N,"腳印，卻在門裡。",null]],function(){renderHotspots()});
  }
};
/* ---------------- 測試捷徑 ---------------- */
var CH3_STEPS=[["footSeen","toe","water","line","footDone"],["ledgerSeen","rosterSeen","rosterDone"],["guardSeen","guardDone","studySeen"],["cardSeen","cardDone"],["hoopSeen","hoopFlip","hoopDone","veilTaken"],["gownSeen","scissorsTaken","gownDone"],["sedanSeen","sedanDone","tasselTied","night"],["washSeen","wWater","wCard","wGuard","washDone"],["incenseLit","ringDone"]];
function jumpCh3(n,scene,inv){
  startChapter(3,true);
  CH3_STEPS.slice(0,n).forEach(function(a){a.forEach(function(k){S.flags[k]=true})});
  S.inv=inv;renderInv();goScene(scene);
}
var CH3_JUMPS=[
  ["第三章・開頭",function(){startChapter(3)}],
  ["第三章・題1 腳印",function(){jumpCh3(0,"shop",{})}],
  ["題2 名冊",function(){jumpCh3(1,"shop",{tassel:1})}],
  ["題3 護指套",function(){jumpCh3(2,"shop",{tassel:1,rosterPage:1})}],
  ["題4 照鏡",function(){jumpCh3(3,"study",{tassel:1,rosterPage:1,guard:1})}],
  ["題5 繡線",function(){jumpCh3(4,"study",{tassel:1,rosterPage:1,guard:1,newCard:1})}],
  ["題6 嫁衣",function(){jumpCh3(5,"embroidery",{tassel:1,rosterPage:1,guard:1,newCard:1,veil:1})}],
  ["題7 紙轎",function(){jumpCh3(6,"embroidery",{tassel:1,rosterPage:1,guard:1,newCard:1,veil:1})}],
  ["題8 洗帖",function(){jumpCh3(7,"courtyard",{rosterPage:1,guard:1,newCard:1,veil:1})}],
  ["題9 問師傅",function(){jumpCh3(8,"courtyard",{rosterPage:1,guard:1,newCard:1,veil:1})}],
  ["題10 退帖",function(){jumpCh3(9,"courtyard",{rosterPage:1,guard:1,newCard:1,veil:1,ring:1})}],
  ["第三章・結尾",function(){jumpCh3(9,"shop",{rosterPage:1,guard:1,ring:1});S.flags.toShop=S.flags.knocked=true;renderHotspots()}]
];
