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
/* ---------------- 第三章暫代圖 ---------------- */
function v9(s){return svgUri('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 1600" preserveAspectRatio="xMidYMid slice">'+s+'</svg>')}
function planks(a,b){var s='<rect width="900" height="1600" fill="'+a+'"/>';for(var i=0;i<8;i++)s+='<path d="M'+(i*118+40)+' 0V1600" stroke="'+b+'" stroke-width="7"/><path d="M'+(i*118+80)+' 0q14 800 0 1600" stroke="'+b+'" stroke-width="2" opacity=".5" fill="none"/>';return s}
function thresholdSvg(){return v9(planks("#3a2616","#170d06")+'<rect width="900" height="262" fill="#160e08"/><path d="M0 262H900" stroke="#7f98a8" stroke-width="7" opacity=".7"/><rect y="272" width="900" height="100" fill="#4b321d" stroke="#120a05" stroke-width="8"/><path d="M560 276l12 40l-8 52" stroke="#0b0603" stroke-width="8" fill="none"/>')}
function cuHandSvg(){
  function fg(x,y,w,h,r,c){return '<rect x="'+(x-w/2)+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+w/2+'" transform="rotate('+r+' '+x+' '+(y+h)+')" fill="'+c+'" stroke="#4d2f1f" stroke-width="5"/>'}
  return v9(planks("#38240f","#1a0f06")+'<rect x="350" y="1010" width="230" height="600" fill="#1f2a3e" stroke="#7d1a1c" stroke-width="12"/><rect x="372" y="960" width="186" height="90" fill="#cda483"/><path d="M366 1000h198" stroke="#a3221f" stroke-width="14"/>'+
    fg(395,330,78,420,-9,"#cda483")+fg(485,290,80,450,0,"#cda483")+fg(572,340,76,410,9,"#cda483")+fg(660,640,80,270,44,"#cda483")+
    '<path d="M300 760Q290 1000 380 1010H560Q650 980 640 760Q600 660 470 670Q330 660 300 760Z" fill="#cda483" stroke="#4d2f1f" stroke-width="5"/>'+fg(312,470,68,320,-14,"#e6dcc0")+'<path d="M236 500l40 22M246 580l44 14M262 660l44 10" stroke="#8b7c59" stroke-width="4"/>')}
function studyMirrorSvg(){return v9(planks("#4a3420","#24160a")+'<rect width="900" height="860" fill="#1b1510"/><ellipse cx="450" cy="480" rx="296" ry="330" fill="#6a4a22" stroke="#2c1a08" stroke-width="10"/><ellipse cx="450" cy="480" rx="252" ry="288" fill="#4c4b45"/><path d="M330 800H570L620 900H280Z" fill="#5a3d1c" stroke="#2c1a08" stroke-width="8"/>')}
function hoopSvg(back){return v9(planks("#3b2715","#1a0f07")+'<circle cx="450" cy="576" r="360" fill="'+(back?"#5b1c1a":"#7a1f1c")+'" stroke="#8a6a36" stroke-width="34"/>'+(back?'<path d="M200 420l60 40l-30 60l70-10M690 400l-50 50l60 40M230 760l80-20M660 790l-70-50l20-40" stroke="#a88a4a" stroke-width="6" fill="none"/>':
  '<path d="M250 640Q330 500 470 560Q520 430 600 440Q680 450 660 540Q640 590 600 610Q620 740 440 740Q300 740 250 640Z" fill="#2f5a55" stroke="#c9a24a" stroke-width="9"/><path d="M330 640Q430 590 520 650" stroke="#c9a24a" stroke-width="9" fill="none"/><circle cx="604" cy="506" r="20" fill="#7a1f1c" stroke="#c9a24a" stroke-width="5"/>'))}
function gownPath(){return '<path d="M330 420Q450 500 570 420L690 500Q780 760 790 1080L660 1110L620 800L650 1600H250L280 800L240 1110L110 1080Q120 760 210 500Z" fill="#7d1a1a" stroke="#2c0808" stroke-width="10"/><path d="M450 480V1600M330 420Q340 600 450 640Q560 600 570 420" fill="none" stroke="#c9a24a" stroke-width="10"/><path d="M115 1040L245 1068M655 1068L785 1040" stroke="#3d8078" stroke-width="16"/>'}
function gownSvg(){return v9('<rect width="900" height="1600" fill="#120c0a"/><path d="M100 300H800M450 300V120" stroke="#4a3018" stroke-width="26"/>'+gownPath()+'<ellipse cx="450" cy="400" rx="150" ry="150" fill="#080404"/><g fill="#d8c9aa"><path d="M345 384q50-34 100 0q-50 26-100 0M455 384q50-34 100 0q-50 26-100 0"/></g><circle cx="396" cy="382" r="13" fill="#120705"/><circle cx="506" cy="382" r="13" fill="#120705"/>')}
function gownSmall(){return svgUri('<svg xmlns="http://www.w3.org/2000/svg" viewBox="60 260 780 1340"><path d="M100 320H800M450 320V1560" stroke="#4a3018" stroke-width="30"/>'+gownPath()+'</svg>')}
function laneSvg(){var s='<rect width="900" height="1600" fill="#5a564c"/><path d="M0 0H330L0 520ZM900 0H570L900 520Z" fill="#17120e"/><rect x="330" width="240" height="190" fill="#4a4a44"/>';for(var i=0;i<9;i++)s+='<path d="M0 '+(330+i*i*20)+'H900" stroke="#1a1815" stroke-width="6"/>';return v9(s+'<path d="M390 190L120 1600M510 190L780 1600M450 190V1600" stroke="#1a1815" stroke-width="5"/>')}
function wellSvg(){return v9('<rect width="900" height="1600" fill="#34302a"/><circle cx="450" cy="608" r="410" fill="#4b463d" stroke="#1b1814" stroke-width="16"/><circle cx="450" cy="608" r="342" fill="#0b1216"/><path d="M260 520q120-50 240 0M390 690q110-40 230 0" stroke="#5d7682" stroke-width="7" fill="none" opacity=".6"/><path d="M100 1200q340 60 700 0M60 1400q380 60 780 0" stroke="#1b1814" stroke-width="7" fill="none"/>')}
function emptyShrineSvg(){return v9('<rect width="900" height="1600" fill="#24160c"/><rect x="110" y="120" width="680" height="830" fill="#0c0605" stroke="#5a3d1c" stroke-width="26"/><path d="M110 950H790L860 1120H40Z" fill="#5d1715"/><rect y="1110" width="900" height="490" fill="#2c1b0e"/><path d="M340 930H560L530 1050H370Z" fill="#6b4e22" stroke="#2c1a08" stroke-width="8"/><path d="M450 930V738" stroke="#8c5a2a" stroke-width="10"/>')}
function sedanSvg(){return svgUri('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 640"><path d="M60 560L20 632M452 560L492 632" stroke="#8a6a36" stroke-width="16"/><path d="M256 20L470 130L440 150H72L42 130Z" fill="#6d1716" stroke="#26090a" stroke-width="7"/><rect x="82" y="148" width="348" height="420" fill="#7f1d1b" stroke="#26090a" stroke-width="7"/><rect x="138" y="176" width="236" height="386" fill="#a02a24" stroke="#3b0b0b" stroke-width="5"/><path d="M178 180V558M218 180V558M258 180V558M298 180V558M338 180V558" stroke="#6d1716" stroke-width="4"/><path d="M42 130v44M470 130v44M256 20v-14" stroke="#c9a24a" stroke-width="7"/><path d="M150 562v34M186 562v34M222 562v34M258 562v34M294 562v34" stroke="#c23b32" stroke-width="9"/></svg>')}
function bearerSvg(){return svgUri('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 768"><path d="M130 440H254L270 716H204L192 500L180 716H114Z" fill="#cfc3a0" stroke="#5a4a2c" stroke-width="5"/><path d="M96 230Q192 190 288 230L320 460L276 470L262 330V470H122V330L108 470L64 460Z" fill="#22304a" stroke="#0c1220" stroke-width="6"/><path d="M106 714h78v28h-88zM200 714h78l10 28h-88z" fill="#0f0c0a"/><ellipse cx="192" cy="130" rx="70" ry="82" fill="#dccfa9" stroke="#6f6246" stroke-width="5"/><path d="M120 100Q124 26 192 24Q260 26 264 100Z" fill="#100d0c"/><circle cx="152" cy="158" r="17" fill="#a8372e" opacity=".8"/><circle cx="232" cy="158" r="17" fill="#a8372e" opacity=".8"/><path d="M150 128q14-9 28 0q-14 9-28 0M206 128q14-9 28 0q-14 9-28 0" fill="#f6efd8" stroke="#4d412d" stroke-width="3"/></svg>')}
function it3(s){return svgUri('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256">'+s+'</svg>')}
/* 書房與繡坊的暫代場景：物件位置與圖片說明相同，正式圖到了不用重排 */
function studySvg(){return v9('<defs><linearGradient id="w" y2="1"><stop stop-color="#3f3529"/><stop offset="1" stop-color="#1a120b"/></linearGradient></defs><rect width="900" height="1600" fill="url(#w)"/><path d="M0 1120H900V1600H0Z" fill="#20140b"/>'+
  '<path d="M80 420H262V1090H80Z" fill="#4a3018" stroke="#170d06" stroke-width="12"/><path d="M171 420V1090M80 750H262" stroke="#24150a" stroke-width="8"/>'+
  '<path d="M262 190H424V720H262Z" fill="#2d1c0e" stroke="#120a05" stroke-width="10"/>'+[0,1,2,3].map(function(r){var o='';for(var i=0;i<9;i++)o+='<rect x="'+(272+i*16)+'" y="'+(214+r*128+(i%3)*7)+'" width="13" height="'+(94-(i%3)*7)+'" fill="'+["#8a7650","#5b4a30","#39424a"][i%3]+'"/>';return o+'<path d="M262 '+(312+r*128)+'H424" stroke="#120a05" stroke-width="10"/>'}).join('')+
  '<path d="M446 290H680V690H446Z" fill="#a9afa6" stroke="#2c1b0d" stroke-width="16"/><path d="M563 290V690M446 420H680M446 550H680" stroke="#2c1b0d" stroke-width="9"/><rect x="430" y="762" width="270" height="26" fill="#4a3018"/>'+
  '<path d="M436 690H470V764H436Z" fill="#9c241f"/><path d="M432 706q-8 50 4 60h22q8-40-2-62Z" fill="#c4463a"/>'+
  '<ellipse cx="720" cy="670" rx="86" ry="100" fill="#6a4a22" stroke="#22140a" stroke-width="10"/><ellipse cx="720" cy="670" rx="66" ry="80" fill="#55544c"/><path d="M690 770H750L776 900H664Z" fill="#4a3018"/>'+
  '<path d="M190 800H370M280 760V1230M220 1230H340" stroke="#4a3018" stroke-width="16" fill="none"/><path d="M230 812H330L386 1000L344 1016L332 930V1170H228V930L216 1016L174 1000Z" fill="#1f2838" stroke="#0a0e16" stroke-width="7"/><path d="M280 812V1170" stroke="#7d1a1c" stroke-width="6"/>'+
  '<path d="M350 910H900V1010H350Z" fill="#5a3a1c" stroke="#190e06" stroke-width="10"/><path d="M380 1010H440V1400H380ZM820 1010H880V1400H820Z" fill="#3a2412"/><ellipse cx="666" cy="962" rx="92" ry="40" fill="#7a1f1c" stroke="#8a6a36" stroke-width="12"/><path d="M620 966q50-40 90 0" stroke="#3d8078" stroke-width="9" fill="none"/>')}
function embroiderySvg(){return v9('<defs><linearGradient id="w" x2="1"><stop stop-color="#1d130d"/><stop offset="1" stop-color="#4a331b"/></linearGradient></defs><rect width="900" height="1600" fill="url(#w)"/><path d="M0 1120H900V1600H0Z" fill="#20140b"/>'+
  '<path d="M590 380H790V1090H590Z" fill="#7c6a48" stroke="#1c1008" stroke-width="16"/><path d="M590 940L790 940V1090H590Z" fill="#4c4232"/>'+
  '<path d="M116 270H318V770H116Z" fill="#2d1c0e" stroke="#120a05" stroke-width="12"/>'+["#8f8a74","#5a6a6a","#6b5a34","#7d1a1a"].map(function(c,i){return '<rect x="132" y="'+(296+i*118)+'" width="170" height="80" fill="'+c+'"/><path d="M132 '+(336+i*118)+'H302" stroke="#120a05" stroke-width="4" opacity=".6"/>'}).join('')+
  '<path d="M290 330L400 300V800L290 830ZM400 300L560 330V830L400 800Z" fill="#54442c" stroke="#1c1008" stroke-width="8"/>'+
  '<path d="M340 470H524M432 440V1110M370 1110H494" stroke="#4a3018" stroke-width="14"/><g transform="translate(250 330) scale(.405 .49)">'+gownPath()+'</g><ellipse cx="432" cy="525" rx="38" ry="30" fill="#080404"/>'+
  '<path d="M120 1040H380V1100H120Z" fill="#7a1f1c" stroke="#5a3a1c" stroke-width="16"/><path d="M130 1100L104 1320M370 1100L396 1320" stroke="#4a3018" stroke-width="18"/><path d="M200 1066q50-30 100 0" stroke="#c9a24a" stroke-width="7" fill="none"/>')}
function faceSvg(){return svgUri('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 490"><path d="M110 200Q110 60 200 56Q290 60 290 200L300 420H100Z" fill="#15100e"/><ellipse cx="200" cy="190" rx="66" ry="84" fill="#c4b7a0"/><path d="M134 170Q150 100 200 104Q250 100 266 170Q230 130 200 132Q170 130 134 170Z" fill="#15100e"/><path d="M160 190h26M214 190h26M186 238q14 8 28 0" stroke="#2a1a14" stroke-width="6" fill="none"/><path d="M90 490Q110 300 200 290Q290 300 310 490Z" fill="#5d7272"/></svg>')}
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
  scene_bride:{file:"assets/ch2/scene_bride",fb:null},
  bg_shop_dawn:{file:"assets/ch3/bg_shop_dawn",fb:B+"bg_shop.webp"},
  bg_study:{file:"assets/ch3/bg_study",fb:studySvg()},
  bg_embroidery:{file:"assets/ch3/bg_embroidery",fb:embroiderySvg()},
  bg_courtyard_night:{file:"assets/ch3/bg_courtyard_night",fb:null},
  cu_threshold:{file:"assets/ch3/cu_threshold",fb:thresholdSvg()},
  cu_hand:{file:"assets/ch3/cu_hand",fb:cuHandSvg()},
  cu_study_mirror:{file:"assets/ch3/cu_study_mirror",fb:studyMirrorSvg()},
  cu_hoop:{file:"assets/ch3/cu_hoop",fb:hoopSvg(false)},
  cu_hoop_back:{file:"assets/ch3/cu_hoop_back",fb:hoopSvg(true)},
  cu_gown:{file:"assets/ch3/cu_gown",fb:gownSvg()},
  cu_lane:{file:"assets/ch3/cu_lane",fb:laneSvg()},
  cu_well:{file:"assets/ch3/cu_well",fb:wellSvg()},
  cu_shrine_empty:{file:"assets/ch3/cu_shrine_empty",fb:emptyShrineSvg()},
  portrait_cheng:{file:"assets/ch3/portrait_cheng",fb:null},
  portrait_bai:{file:"assets/ch3/portrait_bai",fb:null},
  scene_sedan:{file:"assets/ch3/scene_sedan",fb:sedanSvg()},
  scene_bearer:{file:"assets/ch3/scene_bearer",fb:bearerSvg()},
  story_release:{file:"assets/ch3/story_release",fb:B+"bg_shop.webp",fbTint:"tint-dusk"},
  story_sedan_leave:{file:"assets/ch3/story_sedan_leave",fb:B+"story_town.webp"},
  story_bow:{file:"assets/ch3/story_bow",fb:B+"bg_shop.webp"},
  item_tassel:{file:"assets/ch3/item_tassel",fb:it3('<path d="M128 20V70" stroke="#a3221f" stroke-width="10"/><circle cx="128" cy="86" r="24" fill="#8f1f1c" stroke="#4a0c0c" stroke-width="5"/><path d="M104 104H152L166 236H90Z" fill="#a82a25" stroke="#4a0c0c" stroke-width="5"/><path d="M112 112L104 234M128 112V234M144 112L152 234" stroke="#5e1210" stroke-width="4"/>')},
  item_roster_page:{file:"assets/ch3/item_roster_page",fb:it3('<path d="M24 60Q76 40 128 60Q180 40 232 60V206Q180 188 128 206Q76 188 24 206Z" fill="#cdb98a" stroke="#5a4222" stroke-width="6"/><path d="M128 60V206M50 78V180M74 74V176M98 76V178M154 76V178M178 74V150M202 78V180" stroke="#6b4a26" stroke-width="5"/>')},
  item_guard:{file:"assets/ch3/item_guard",fb:it3('<g stroke="#5a4222" stroke-width="4" fill="#c2a25c"><rect x="84" y="36" width="20" height="184" rx="8"/><rect x="108" y="30" width="20" height="196" rx="8"/><rect x="132" y="30" width="20" height="196" rx="8"/><rect x="156" y="36" width="20" height="184" rx="8"/></g><path d="M78 96H182M78 116H182M78 164H182" stroke="#a3221f" stroke-width="11"/><path d="M176 116l34 24M176 116l28-20" stroke="#a3221f" stroke-width="8"/>')},
  item_veil:{file:"assets/ch3/item_veil",fb:it3('<path d="M34 84L128 44L222 84L212 176L128 214L44 176Z" fill="#8c1d1b" stroke="#3b0b0b" stroke-width="6"/><path d="M34 84L128 126L222 84M128 126V214" stroke="#5e1210" stroke-width="5" fill="none"/><path d="M50 162q20-14 38 4t38 14M130 186q20-2 38-16t38-10" stroke="#3d8078" stroke-width="6" fill="none"/>')},
  item_embroidery_scissors:{file:"assets/ch3/item_embroidery_scissors",fb:it3('<path d="M128 132L78 26L112 24L140 122M128 132L178 26L146 24L118 122" fill="#8b8f8c" stroke="#23211e" stroke-width="5"/><circle cx="84" cy="184" r="34" fill="none" stroke="#3d8078" stroke-width="15"/><circle cx="172" cy="184" r="34" fill="none" stroke="#3d8078" stroke-width="15"/><path d="M128 128L102 158M128 128L154 158" stroke="#3d8078" stroke-width="15"/>')},
  item_ring:{file:"assets/ch3/item_ring",fb:it3('<ellipse cx="128" cy="136" rx="84" ry="66" fill="none" stroke="#5e4318" stroke-width="54"/><ellipse cx="128" cy="130" rx="84" ry="64" fill="none" stroke="#b98a3a" stroke-width="36"/><path d="M58 104Q92 62 146 66" stroke="#f0d38a" stroke-width="8" fill="none"/>')}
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
