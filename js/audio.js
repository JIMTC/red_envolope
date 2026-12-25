"use strict";
var $=function(id){return document.getElementById(id)};
var sceneEl=$("scene"),hotEl=$("hotspots"),dlgEl=$("dialogue"),spkEl=$("speaker"),dtxtEl=$("dtext");

/* ---------------- audio (synth) ---------------- */
var AC=null,soundOn=true,scareOn=true,ambientNodes=null;
function audio(){if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)()}catch(e){}}if(AC&&AC.state==="suspended")AC.resume();return AC}
function tone(freq,dur,type,gain,slideTo){if(!soundOn)return;var ac=audio();if(!ac)return;
  var o=ac.createOscillator(),g=ac.createGain();o.type=type||"sine";o.frequency.value=freq;
  if(slideTo)o.frequency.exponentialRampToValueAtTime(slideTo,ac.currentTime+dur);
  g.gain.setValueAtTime(gain||.15,ac.currentTime);g.gain.exponentialRampToValueAtTime(.0001,ac.currentTime+dur);
  o.connect(g).connect(ac.destination);o.start();o.stop(ac.currentTime+dur)}
function noiseBurst(dur,gain,filterFreq){if(!soundOn)return;var ac=audio();if(!ac)return;
  var len=ac.sampleRate*dur,buf=ac.createBuffer(1,len,ac.sampleRate),d=buf.getChannelData(0);
  for(var i=0;i<len;i++)d[i]=(Math.random()*2-1)*(1-i/len);
  var src=ac.createBufferSource();src.buffer=buf;
  var f=ac.createBiquadFilter();f.type="lowpass";f.frequency.value=filterFreq||800;
  var g=ac.createGain();g.gain.value=gain||.3;
  src.connect(f).connect(g).connect(ac.destination);src.start()}
function windGust(dur){if(!soundOn)return;var ac=audio();if(!ac)return;
  var len=ac.sampleRate*dur,buf=ac.createBuffer(1,len,ac.sampleRate),d=buf.getChannelData(0),last=0;
  for(var i=0;i<len;i++){var w=Math.random()*2-1;last=(last+.02*w)/1.02;d[i]=last*3.2}
  var src=ac.createBufferSource();src.buffer=buf;
  var f=ac.createBiquadFilter();f.type="bandpass";f.frequency.value=420;f.Q.value=.6;
  var g=ac.createGain(),t=ac.currentTime;
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.16,t+dur*.35);
  g.gain.exponentialRampToValueAtTime(.0001,t+dur);
  src.connect(f).connect(g).connect(ac.destination);src.start()}
function knockHit(){tone(62,.38,"sine",.7,40);tone(176,.14,"triangle",.2,118);tone(392,.06,"triangle",.07,300);noiseBurst(.08,.4,380)}
function knock(n){windGust(2.6);for(var i=0;i<(n||3);i++)(function(k){setTimeout(function(){
  knockHit();
  var ph=$("phone");ph.classList.remove("knock-shake");void ph.offsetWidth;ph.classList.add("knock-shake");
},k*640)})(i)}
/* door knocked three times: sound first, dialogue after */
function knockSequence(cb){
  if(S)S.busy=true;
  dlgEl.hidden=true;$("portrait").hidden=true;
  $("phone").classList.add("dialogue-open");
  setTimeout(function(){knock(3)},420);
  setTimeout(function(){
    $("phone").classList.remove("dialogue-open");
    if(S)S.busy=false;
    if(cb)cb();
  },420+640*2+900);
}
function gong(){tone(196,2.6,"triangle",.34,190);tone(294,2.2,"sine",.2,288);tone(98,3,"sine",.3,94);noiseBurst(.5,.12,2400)}
function clickSnd(){tone(880,.06,"triangle",.06)}
function pickupSnd(){tone(660,.14,"triangle",.12);setTimeout(function(){tone(990,.2,"triangle",.12)},110)}
function successSnd(){tone(523,.25,"triangle",.14);setTimeout(function(){tone(784,.4,"triangle",.14)},160)}
function failSnd(){tone(160,.4,"sawtooth",.05,110)}
/* dragging the antique clock's hands: a dry ratchet tick per notch */
function tickSnd(deep){noiseBurst(.035,deep?.22:.13,deep?1500:2400);tone(deep?420:760,.05,"triangle",deep?.09:.05)}
/* the hands reach the auspicious hour: a hard 喀嚓, gears engage */
function mechanismSnd(){
  noiseBurst(.09,.5,1900);tone(180,.28,"triangle",.24,110);tone(1240,.12,"triangle",.12);
  for(var i=0;i<7;i++)(function(k){setTimeout(function(){noiseBurst(.045,.2,1400);tone(300+k*46,.07,"triangle",.07)},260+k*150)})(i);
}
/* a heavy wooden door easing open on its hinges */
function doorOpenSnd(){
  if(!soundOn)return;var ac=audio();if(!ac)return;
  var t=ac.currentTime,o=ac.createOscillator(),g=ac.createGain();
  o.type="sawtooth";o.frequency.setValueAtTime(96,t);
  o.frequency.linearRampToValueAtTime(64,t+1.1);
  o.frequency.linearRampToValueAtTime(82,t+1.7);
  var f=ac.createBiquadFilter();f.type="bandpass";f.frequency.value=340;f.Q.value=7;
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.07,t+.35);
  g.gain.exponentialRampToValueAtTime(.0001,t+1.9);
  o.connect(f).connect(g).connect(ac.destination);o.start(t);o.stop(t+2);
  setTimeout(function(){noiseBurst(.22,.16,420);tone(74,.5,"sine",.22,52)},1450);
}
/* shrine padlock shackle popping, then the carved doors creaking wide */
function shrineOpenSnd(){
  setTimeout(function(){noiseBurst(.07,.42,2300);tone(980,.16,"triangle",.13,620)},520);
  setTimeout(function(){noiseBurst(.14,.3,900);tone(150,.3,"triangle",.16,96)},1000);
  setTimeout(function(){doorOpenSnd()},1050);
  setTimeout(function(){noiseBurst(.5,.1,2600)},1500);
}
function startAmbient(){if(ambientNodes||!soundOn)return;var ac=audio();if(!ac)return;
  var o=ac.createOscillator(),g=ac.createGain(),lfo=ac.createOscillator(),lg=ac.createGain();
  o.type="sine";o.frequency.value=55;g.gain.value=.028;
  lfo.frequency.value=.07;lg.gain.value=.014;lfo.connect(lg).connect(g.gain);
  o.connect(g).connect(ac.destination);o.start();lfo.start();
  ambientNodes={o:o,g:g,lfo:lfo}}
function stopAmbient(){if(!ambientNodes)return;try{ambientNodes.o.stop();ambientNodes.lfo.stop()}catch(e){}ambientNodes=null}

/* chapter 2 additions */
function softKnock(){for(var i=0;i<3;i++)(function(k){setTimeout(function(){noiseBurst(.05,.16,1500);tone(240,.09,"triangle",.05,170)},k*560)})(i)}
function crackSnd(){noiseBurst(.06,.3,2600);setTimeout(function(){noiseBurst(.1,.18,1700)},70)}
function paperSnd(){noiseBurst(.16,.12,3200)}
function threadSnd(){tone(1500,.5,"sine",.05,900)}
function sweepSnd(){for(var i=0;i<4;i++)(function(k){setTimeout(function(){noiseBurst(.4,.09,1500)},k*620)})(i)}
function rainSnd(){noiseBurst(3.6,.12,5200);noiseBurst(3.6,.07,900)}
function coughSnd(){[0,260,900,1130].forEach(function(t){setTimeout(function(){noiseBurst(.13,.3,620);tone(150,.12,"sawtooth",.05,95)},t)})}
function funeralSnd(){[0,700,1050,1750].forEach(function(t){setTimeout(function(){tone(392,.7,"triangle",.12,370);noiseBurst(.25,.1,3000)},t)})}
/* 第一章修訂：抽屜、擦火柴、收傘、杯底、木架輕響 */
function drawerSnd(){noiseBurst(.42,.2,620);tone(88,.36,"triangle",.1,66);setTimeout(function(){noiseBurst(.05,.26,1100)},360)}
function strikeSnd(){noiseBurst(.16,.2,6000);setTimeout(function(){noiseBurst(.42,.12,3400)},120)}
function umbrellaSnd(){noiseBurst(.09,.14,1800);setTimeout(function(){noiseBurst(.34,.22,1300)},130);setTimeout(function(){noiseBurst(.04,.34,2800);tone(620,.07,"triangle",.09,380)},470)}
function cupSnd(){tone(1760,.16,"triangle",.1,1500);tone(2640,.09,"sine",.05);noiseBurst(.03,.22,2600)}
function creakSnd(){tone(118,.55,"sawtooth",.035,84);setTimeout(function(){tone(96,.4,"sawtooth",.028,124)},420)}
function dropSnd(){tone(1250,.12,"sine",.08,500);setTimeout(function(){tone(700,.3,"sine",.06,320)},120)}
