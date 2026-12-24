"use strict";
/* ================= 圖片登記 =================
   每張新圖先試著載入 assets/chN/<檔名>.(webp|png|jpg)。
   還沒放進來的圖使用這裡登記的暫代圖，遊戲照常可玩。
   art("key") 回傳目前可用的網址；artReady("key") 表示正式圖已到。 */
function svgUri(s){return "data:image/svg+xml;charset=utf-8,"+encodeURIComponent(s)}
var B="assets/base/";
function woodSvg(a,b){
  var g="",i;
  for(i=0;i<26;i++)g+='<path d="M0 '+(i*64+18)+' Q225 '+(i*64+((i*37)%40)-6)+' 450 '+(i*64+20)+' T900 '+(i*64+12)+'" stroke="#0d0703" stroke-width="'+(1+(i%3)*1.6)+'" opacity=".5" fill="none"/>';
  return svgUri('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 1600" preserveAspectRatio="xMidYMid slice"><defs><radialGradient id="l" cx=".5" cy=".3" r=".85"><stop offset="0" stop-color="'+a+'"/><stop offset="1" stop-color="'+b+'"/></radialGradient></defs><rect width="900" height="1600" fill="url(#l)"/>'+g+'<path d="M300 0V1600M612 0V1600" stroke="#080402" stroke-width="5" opacity=".7"/></svg>');
}
function placeholderHome(){
  function box(x,y,w,h,t){x=x*9;y=y*16;w=w*9;h=h*16;return '<rect x="'+(x-w/2)+'" y="'+(y-h/2)+'" width="'+w+'" height="'+h+'" rx="8" fill="#2c2318" stroke="#8d7a58" stroke-width="3" opacity=".9"/><text x="'+x+'" y="'+y+'" fill="#cdbb92" font-size="32" text-anchor="middle" dominant-baseline="middle">'+t+'</text>'}
  return svgUri('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 1600"><defs><linearGradient id="g" x2="1" y2="1"><stop stop-color="#231a1c"/><stop offset="1" stop-color="#120c08"/></linearGradient></defs><rect width="900" height="1600" fill="url(#g)"/><path d="M0 1010H900M560 0V1010" stroke="#4d3d29" stroke-width="6"/>'+
    '<text x="450" y="230" fill="#6f6048" font-size="28" text-anchor="middle">暫代圖 CH2-S01</text>'+
    box(20,33,26,24,"晾衣繩")+box(45,40,17,27,"大門")+box(78,39,22,20,"銅鏡")+box(76,58,44,12,"")+box(76,68,24,7,"抽屜")+box(24,76,34,14,"木箱")+
    '</svg>');
}
function ledgerSvg(){
  var g="",i;
  for(i=0;i<8;i++){g+='<path d="M'+(75+i*47)+' 455V1085M'+(490+i*47)+' 455V1085" stroke="#8d5a45" stroke-width="2" opacity=".45"/>'}
  return svgUri('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 1600" preserveAspectRatio="xMidYMid slice"><rect width="900" height="1600" fill="#1d1109"/><path d="M0 120H900M0 1300H900" stroke="#0a0502" stroke-width="10"/><rect x="36" y="400" width="828" height="745" rx="8" fill="#120a05"/><path d="M45 412H447V1128H45Z" fill="#c4ab78"/><path d="M453 412H855V1128H453Z" fill="#cbb382"/><path d="M405 412H495V1128H405Z" fill="#5d4425" opacity=".45"/>'+g+'</svg>');
}
function mirrorSvg(){
  return svgUri('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 1600" preserveAspectRatio="xMidYMid slice"><defs><radialGradient id="m" cx=".45" cy=".4"><stop stop-color="#8e897a"/><stop offset=".7" stop-color="#565247"/><stop offset="1" stop-color="#25221c"/></radialGradient></defs><rect width="900" height="1600" fill="#100a07"/><path d="M0 1290H900V1600H0Z" fill="#24150b"/><path d="M390 1010H510L590 1300H310Z" fill="#3a2a17"/><ellipse cx="450" cy="640" rx="345" ry="415" fill="#3f301b"/><ellipse cx="450" cy="640" rx="325" ry="394" fill="none" stroke="#7b6438" stroke-width="10" stroke-dasharray="26 12"/><ellipse cx="450" cy="640" rx="297" ry="368" fill="url(#m)"/></svg>');
}
function childSvg(){
  return svgUri('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 1600" preserveAspectRatio="xMidYMid slice"><defs><radialGradient id="k" cy=".4"><stop stop-color="#2b2219"/><stop offset="1" stop-color="#090605"/></radialGradient><linearGradient id="p" x2="1"><stop stop-color="#c9bb98"/><stop offset=".5" stop-color="#e4d8b8"/><stop offset="1" stop-color="#a59570"/></linearGradient></defs><rect width="900" height="1600" fill="url(#k)"/>'+
    '<path d="M320 610L245 935L190 960L215 1010L330 965L385 760ZM580 610L655 935L710 960L685 1010L570 965L515 760Z" fill="url(#p)" stroke="#6f6246" stroke-width="4"/>'+
    '<path d="M330 590H570L650 1330H250Z" fill="url(#p)" stroke="#6f6246" stroke-width="4"/><path d="M450 600V1320M360 700L320 1320M540 700L590 1320" stroke="#8b7c59" stroke-width="3" opacity=".7"/><path d="M345 600L450 760L560 600" stroke="#7d2420" stroke-width="16" fill="none"/>'+
    '<ellipse cx="450" cy="420" rx="165" ry="190" fill="url(#p)" stroke="#6f6246" stroke-width="4"/><circle cx="350" cy="470" r="34" fill="#a8372e" opacity=".75"/><circle cx="555" cy="492" r="34" fill="#a8372e" opacity=".75"/>'+
    '<path d="M362 412q28-16 56 0q-28 16-56 0M482 412q28-16 56 0q-28 16-56 0" fill="#f3ead0" stroke="#4d412d" stroke-width="4"/><path d="M425 528q25 12 50 0" stroke="#7d2420" stroke-width="8" fill="none"/>'+
    '<path d="M160 860H330V1010H160Z" fill="#7a1a1a" stroke="#3b0b0b" stroke-width="5"/><path d="M160 860L245 912L330 860" fill="none" stroke="#c06a4c" stroke-width="5"/></svg>');
}
function sealSvg(kind){
  var face=kind==="square"?'<path d="M40 128H148V205L118 236H40Z" fill="#a3221f"/><path d="M58 146H130V198L112 216H58Z" fill="none" stroke="#e6c9a8" stroke-width="7"/>'
    :kind==="round"?'<circle cx="94" cy="182" r="57" fill="#a3221f"/><path d="M94 222V148M94 180l26-20M94 196l-28-22" stroke="#e6c9a8" stroke-width="7" fill="none"/>'
    :'<path d="M94 124c18-14 40 4 32 24c24 0 32 28 12 40c14 20-6 42-26 32c-10 20-36 14-36-6c-24 4-38-20-22-36c-18-14-6-42 16-38c-4-16 10-28 24-16Z" fill="#a3221f"/><path d="M108 152a34 34 0 1 0 0 60a26 26 0 1 1 0-60Z" fill="#e6c9a8"/>';
  return svgUri('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256"><path d="M120 128L190 22q26-10 38 14L166 176Z" fill="#4c3118" stroke="#1e1106" stroke-width="5"/><path d="M186 40L140 120" stroke="#8a6335" stroke-width="7" opacity=".7"/>'+face+'</svg>');
}
function knotSvg(full){
  var half='<path d="M128 40C92 40 92 84 128 84C70 78 34 104 44 134C54 164 98 150 128 128C92 160 84 196 128 190" fill="none" stroke="#8f1f1c" stroke-width="13" stroke-linecap="round"/><path d="M128 40C92 40 92 84 128 84C70 78 34 104 44 134C54 164 98 150 128 128" fill="none" stroke="#c4554a" stroke-width="3" opacity=".7"/>';
  return svgUri('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256">'+half+(full?'<g transform="translate(256 0) scale(-1 1)">'+half+'</g><path d="M128 40V12M118 190q-8 30-4 56M138 190q8 30 4 56" stroke="#8f1f1c" stroke-width="7" fill="none"/>':'<path d="M128 190q34 18 60 4t54 34" stroke="#8f1f1c" stroke-width="6" fill="none"/>')+'<circle cx="128" cy="112" r="15" fill="#a3221f"/></svg>');
}
function brushSvg(c,wide){
  return svgUri('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256"><path d="M224 22L236 34L106 170L88 152Z" fill="#8a6a36" stroke="#33210c" stroke-width="4"/><path d="M200 52l10 10M160 94l10 10" stroke="#33210c" stroke-width="4"/><path d="M88 152L106 170Q'+(wide?'78 214 34 222Q30 180':'70 204 30 228Q46 186')+' 88 152Z" fill="'+c+'" stroke="#2a0c0a" stroke-width="3"/></svg>');
}
/* key → {file, fb:暫代圖網址, fbTint:暫代時加的濾鏡類別} */
var ART={
  portrait_jingxing:{src:B+"portrait_jingxing.webp"},
  portrait_wanyue:{src:B+"portrait_wanyue.webp"},
  bg_home:{file:"assets/ch2/bg_home",fb:placeholderHome()},
  bg_courtyard_open:{file:"assets/ch2/bg_courtyard_open",fb:null},
  bg_inner_empty:{file:"assets/ch2/bg_inner_empty",fb:B+"bg_inner_room.webp"},
  cu_desk:{file:"assets/ch2/cu_desk",fb:woodSvg("#4a2f1a","#140b06")},
  cu_ledger:{file:"assets/ch2/cu_ledger",fb:ledgerSvg()},
  cu_workbench:{file:"assets/ch2/cu_workbench",fb:woodSvg("#503720","#170d07")},
  cu_mirror:{file:"assets/ch2/cu_mirror",fb:mirrorSvg()},
  cu_child:{file:"assets/ch2/cu_child",fb:childSvg()},
  cu_bride:{file:"assets/ch2/cu_bride",fb:B+"bg_inner_room.webp"},
  portrait_gu:{file:"assets/ch2/portrait_gu",fb:null},
  portrait_child:{file:"assets/ch2/portrait_child",fb:null},
  portrait_bride:{file:"assets/ch2/portrait_bride",fb:null},
  story_shop_dusk:{file:"assets/ch2/story_shop_dusk",fb:B+"bg_shop.webp",fbTint:"tint-dusk"},
  story_thread:{file:"assets/ch2/story_thread",fb:B+"bg_inner_room.webp"},
  story_shop_dawn:{file:"assets/ch2/story_shop_dawn",fb:B+"bg_shop.webp",fbTint:"tint-dawn"},
  seal_square:{file:"assets/ch2/seal_square",fb:sealSvg("square")},
  seal_round:{file:"assets/ch2/seal_round",fb:sealSvg("round")},
  seal_flower:{file:"assets/ch2/seal_flower",fb:sealSvg("flower")},
  item_half_knot:{file:"assets/ch2/item_half_knot",fb:knotSvg(false)},
  item_full_knot:{file:"assets/ch2/item_full_knot",fb:knotSvg(true)},
  item_brush_cinnabar:{file:"assets/ch2/item_brush_cinnabar",fb:brushSvg("#b3241c",false)},
  item_brush_rouge:{file:"assets/ch2/item_brush_rouge",fb:brushSvg("#c9637a",true)},
  scene_bride:{file:"assets/ch2/scene_bride",fb:null}
};
function art(k){var a=ART[k];return a?(a.src||a.fb||""):""}
function artReady(k){return !!(ART[k]&&ART[k].src)}
function artImg(k){return '<img src="'+art(k)+'" alt="">'}
/* 逐一探查新圖。全部有結果後呼叫 done，最多等 4 秒 */
function probeArt(done){
  var keys=Object.keys(ART).filter(function(k){return ART[k].file}),left=keys.length,fired=false;
  function fin(){if(!fired){fired=true;done()}}
  keys.forEach(function(k){
    var ext=[".webp",".png",".jpg"],i=0;
    (function next(){
      if(i>=ext.length){if(--left===0)fin();return}
      var url=ART[k].file+ext[i++],im=new Image();
      im.onload=function(){ART[k].src=url;if(--left===0)fin()};
      im.onerror=next;im.src=url;
    })();
  });
  setTimeout(fin,4000);
}
/* 既有圖預先載入，換場景時不閃 */
["story_town.webp","cu_inner_lock.webp","cu_clock.webp","cu_shrine_closed.webp","cu_shrine_open.webp","cu_incense.webp","cu_trapdoor.webp","bg_shop.webp","bg_courtyard.webp","bg_inner_room.webp","portrait_jingxing.webp","portrait_wanyue.webp","hand_copper_key.png","hand_shrine_key.png"].forEach(function(f){var i=new Image();i.src=B+f});
