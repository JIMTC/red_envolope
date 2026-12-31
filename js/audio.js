"use strict";
var $=function(id){return document.getElementById(id)};
var sceneEl=$("scene"),hotEl=$("hotspots"),dlgEl=$("dialogue"),spkEl=$("speaker"),dtxtEl=$("dtext");

/* ---------------- audio (synth) ---------------- */
var AC=null,soundOn=true,scareOn=true,ambientNodes=null;
function audio(){if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)()}catch(e){}}if(AC&&AC.state!=="running")AC.resume();loadSounds();return AC}
/* ---------------- 真人錄音（js/sounds.js） ----------------
   目前只在第一章用；其他章和還沒有的錄音，照舊用合成音。
   smp() 播得出來回傳 true，播不出來回傳 false，呼叫的地方就改放合成音 */
var REC_CH={1:true},SND={},sndAsked=false;
function recOn(){return typeof S!=="undefined"&&!!S&&!!REC_CH[S.chapter]}
function loadSounds(){
  if(sndAsked||!AC||typeof SOUND_DATA==="undefined")return;sndAsked=true;
  Object.keys(SOUND_DATA).forEach(function(k){
    try{
      var s=atob(SOUND_DATA[k]),u=new Uint8Array(s.length);for(var i=0;i<s.length;i++)u[i]=s.charCodeAt(i);
      var p=AC.decodeAudioData(u.buffer,function(b){SND[k]=k==="night"||k==="wind"?loopBuf(b):headCut(b);if(k==="night"||k==="tick"||k==="wind")ambScene()},function(){});
      if(p&&p.catch)p.catch(function(){});
    }catch(e){}
  });
}
/* 剪檔時前面多留了一點，播放前去掉，聲音才會剛好在碰到的那一刻響；最後淡出，不會有喀聲 */
function headCut(b){
  var d=b.getChannelData(0),n=d.length,pk=0,i,a=0,r=b.sampleRate;
  for(i=0;i<n;i++){var v=Math.abs(d[i]);if(v>pk)pk=v}
  while(a<n&&Math.abs(d[a])<pk*.1)a++;a=Math.max(0,a-Math.round(r*.004));
  var m=Math.max(1,n-a),o=AC.createBuffer(1,m,r),x=o.getChannelData(0),fi=r*.003,fo=Math.min(m/2,r*.06),g=pk?.8/pk:1;
  for(i=0;i<m;i++)x[i]=d[a+i]*g*Math.min(1,i/fi)*Math.min(1,(m-i)/fo);
  return o;
}
/* 頭尾交疊，循環時聽不出接頭 */
function loopBuf(b){
  var d=b.getChannelData(0),r=b.sampleRate,sk=Math.round(r*.06),c=Math.round(r*1.5),n=d.length-sk*2-c,o=AC.createBuffer(1,n,r),x=o.getChannelData(0);
  for(var i=0;i<n;i++)x[i]=d[sk+i];
  for(i=0;i<c;i++){var t=i/c;x[i]=d[sk+i]*Math.sqrt(t)+d[sk+n+i]*Math.sqrt(1-t)}
  return o;
}
function smp(k,gain,rate){
  if(!soundOn||!recOn()||!SND[k])return false;var ac=audio();if(!ac)return false;
  var s=ac.createBufferSource(),g=ac.createGain();s.buffer=SND[k];
  s.playbackRate.value=(rate||1)*(.97+Math.random()*.06);g.gain.value=gain||.4;
  s.connect(g).connect(ac.destination);s.start();return true;
}
/* 環境聲：同一種地方換近照不中斷，換地方才慢慢變。夜聲在屋裡悶，到街上和天井才清楚；鐘撥準以後才有滴答聲 */
var AMB1={street:[1,6000],courtyard:[.85,4500],shop:[.4,650],front:[.4,650],attic:[.55,1100],hall:[.32,520],master:[.28,480],bride:[.14,360]},amb1=null;
function ambScene(){
  if(!ambientNodes||!AC)return;
  var on=recOn()&&!!S.scene&&!S.ended,t=AC.currentTime;
  ambientNodes.g.gain.setTargetAtTime(on?.014:.028,t,.6);
  if(!on){if(amb1)stopAmb1(1.2);return}
  if(!amb1)amb1={};
  var a=AMB1[S.scene]||[.3,600];
  if(SND.night&&!amb1.night){
    var s=AC.createBufferSource(),h=AC.createBiquadFilter(),f=AC.createBiquadFilter(),g=AC.createGain();
    s.buffer=SND.night;s.loop=true;h.type="highpass";h.frequency.value=150;f.type="lowpass";f.frequency.value=a[1];g.gain.value=.0001;
    s.connect(h).connect(f).connect(g).connect(AC.destination);s.start();amb1.night={s:s,f:f,g:g};
  }
  if(amb1.night){amb1.night.g.gain.setTargetAtTime(a[0]*2.2,t,.5);amb1.night.f.frequency.setTargetAtTime(a[1],t,.4)}
  if(SND.tick&&!amb1.tick){
    var r=SND.tick.sampleRate,b=AC.createBuffer(1,r*2,r),x=b.getChannelData(0),d=SND.tick.getChannelData(0);
    for(var i=0;i<d.length&&i<r*.9;i++){x[i]=d[i];x[r+i]=d[i]*.72}
    var q=AC.createBufferSource(),w=AC.createGain();q.buffer=b;q.loop=true;w.gain.value=.0001;q.connect(w).connect(AC.destination);q.start();amb1.tick={s:q,g:w};
  }
  if(amb1.tick)amb1.tick.g.gain.setTargetAtTime(!S.flags.clockDone?.0001:S.scene==="shop"?.075:S.scene==="front"?.045:.0001,t,.4);
}
function stopAmb1(sec){
  var a=amb1;amb1=null;if(!a)return;
  Object.keys(a).forEach(function(k){try{a[k].g.gain.cancelScheduledValues(AC.currentTime);a[k].g.gain.setTargetAtTime(.0001,AC.currentTime,(sec||.1)/3);a[k].s.stop(AC.currentTime+(sec||.1)+.1)}catch(e){}});
}
/* 突發的聲音來時，先把夜聲壓低 */
function duck(sec){
  if(!amb1||!amb1.night)return;var g=amb1.night.g.gain,t=AC.currentTime,a=AMB1[S.scene]||[.3];
  g.setTargetAtTime(a[0]*.35,t,.12);g.setTargetAtTime(a[0]*2.2,t+sec,.8);
}
/* 切到別的程式或鎖螢幕就靜音，回來再接著 */
document.addEventListener("visibilitychange",function(){if(!AC)return;if(document.hidden)AC.suspend();else if(typeof S!=="undefined"&&S)AC.resume()});
/* 拿起東西：碰到的那一刻，照材質出聲 */
var KIND1={invitation:"paper",sugar:"paper",paperFace:"cloth",rope:"rope",matches:"box",candle:"soft",candleLit:"soft",copperKey:"metal",shrineKey:"metal",coin:"coins",bambooShort:"wood",bamboo:"wood"};
function grabSnd(k){
  if(k==="paper")smp("page",.4);else if(k==="cloth")smp("cloth",.4);else if(k==="rope")smp("rope",.5);
  else if(k==="box")smp("wood2",.16,1.5);else if(k==="soft")smp("thud",.14,1.3);else if(k==="metal")smp("metal",.4);
  else if(k==="coins")smp("coins",.4);else if(k==="wood")smp("wood",.4,.8);
}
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
function knockHit(){if(smp("knock",.72,.94)){tone(62,.38,"sine",.34,40);return}tone(62,.38,"sine",.7,40);tone(176,.14,"triangle",.2,118);tone(392,.06,"triangle",.07,300);noiseBurst(.08,.4,380)}
function knock(n){duck(3.2);windGust(2.6);for(var i=0;i<(n||3);i++)(function(k){setTimeout(function(){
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
function pickupSnd(){if(recOn()&&SND.page){tone(660,.1,"triangle",.03);return}tone(660,.14,"triangle",.12);setTimeout(function(){tone(990,.2,"triangle",.12)},110)}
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
  if(smp("hinge",.5,.55)){setTimeout(function(){smp("thud",.4,.7)||noiseBurst(.22,.16,420);tone(74,.5,"sine",.16,52)},2150);return}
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
  ambientNodes={o:o,g:g,lfo:lfo};ambScene()}
function stopAmbient(){stopAmb1();if(!ambientNodes)return;try{ambientNodes.o.stop();ambientNodes.lfo.stop()}catch(e){}ambientNodes=null}

/* chapter 2 additions */
function softKnock(){for(var i=0;i<3;i++)(function(k){setTimeout(function(){noiseBurst(.05,.16,1500);tone(240,.09,"triangle",.05,170)},k*560)})(i)}
function crackSnd(){noiseBurst(.06,.3,2600);setTimeout(function(){noiseBurst(.1,.18,1700)},70)}
function paperSnd(){if(smp(Math.random()<.5?"page":"page2",.4))return;noiseBurst(.16,.12,3200)}
function threadSnd(){tone(1500,.5,"sine",.05,900)}
function sweepSnd(){if(recOn()&&smp("broom",.4))return;for(var i=0;i<4;i++)(function(k){setTimeout(function(){noiseBurst(.4,.09,1500)},k*620)})(i)}
function rainSnd(){noiseBurst(3.6,.12,5200);noiseBurst(3.6,.07,900)}
function coughSnd(){[0,260,900,1130].forEach(function(t){setTimeout(function(){noiseBurst(.13,.3,620);tone(150,.12,"sawtooth",.05,95)},t)})}
function funeralSnd(){[0,700,1050,1750].forEach(function(t){setTimeout(function(){tone(392,.7,"triangle",.12,370);noiseBurst(.25,.1,3000)},t)})}
/* 第一章修訂：抽屜、擦火柴、收傘、杯底、木架輕響 */
function drawerSnd(){if(smp("drawer",.5))return;noiseBurst(.42,.2,620);tone(88,.36,"triangle",.1,66);setTimeout(function(){noiseBurst(.05,.26,1100)},360)}
function strikeSnd(){if(smp("match",.5))return;noiseBurst(.16,.2,6000);setTimeout(function(){noiseBurst(.42,.12,3400)},120)}
function umbrellaSnd(){if(smp("umbrella",.5))return;noiseBurst(.09,.14,1800);setTimeout(function(){noiseBurst(.34,.22,1300)},130);setTimeout(function(){noiseBurst(.04,.34,2800);tone(620,.07,"triangle",.09,380)},470)}
function cupSnd(){if(smp("bowl",.4,1.25))return;tone(1760,.16,"triangle",.1,1500);tone(2640,.09,"sine",.05);noiseBurst(.03,.22,2600)}
function creakSnd(){if(smp("creak",.4,.85))return;tone(118,.55,"sawtooth",.035,84);setTimeout(function(){tone(96,.4,"sawtooth",.028,124)},420)}
function dropSnd(){tone(1250,.12,"sine",.08,500);setTimeout(function(){tone(700,.3,"sine",.06,320)},120)}
