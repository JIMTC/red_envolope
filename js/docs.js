"use strict";
/* ================= 可讀文件 =================
   文件留在場景裡，走回去可以再讀。{…} 是重點句：
   第一次讀到最後一行時，像墨水滲開一樣變紅；之後重看一直是紅的。
   每章用 DOCS.<代號>={style, title, body:[行…]} 登記；已讀記在 flags["doc_"+代號]。 */
var DOCS={};
function docRead(id){return !!(S&&S.flags["doc_"+id])}
function docHtml(id){
  var d=DOCS[id];
  return (d.title?'<h3 class="doc-title">'+d.title+"</h3>":"")+d.body.map(function(t){
    var c="";if(t.charAt(0)==="#"){c=' class="doc-h"';t=t.slice(1)}else if(t.charAt(0)===">"){c=' class="doc-r"';t=t.slice(1)}else if(t.charAt(0)==="~"){c=' class="doc-note"';t=t.slice(1)}
    return t?"<p"+c+">"+t.replace(/\{([^}]+)\}/g,'<span class="ink">$1</span>')+"</p>":'<p class="doc-gap"></p>';
  }).join("");
}
/* onClose(first)：first 為 true 代表這次剛讀完 */
function openDoc(id,onClose){
  var was=docRead(id),first=false,timer=null,t0=Date.now(),need=Math.min(5000,DOCS[id].body.join("").length*45);
  paperSnd();
  openModal('<div class="doc doc-'+DOCS[id].style+(was?" inked":"")+'" id="docPaper">'+docHtml(id)+'<i id="docEnd"></i></div>'+
    (DOCS[id].flip?'<button class="choice-btn paper-strip doc-flip" id="docFlip">翻面</button>':"")+'<button class="card-x" id="mClose" aria-label="放回去">✕</button>',true);
  var card=$("modalCard"),paper=$("docPaper"),flags=S.flags;
  card.classList.add("doc-card");   /* 紙自己捲，關閉鈕留在紙的下面，不壓字 */
  function mark(){if(!was&&!first){first=true;flags["doc_"+id]=true}}
  function check(){
    if(was||first||timer||!paper.isConnected)return;
    if($("docEnd").getBoundingClientRect().top>paper.getBoundingClientRect().bottom+4)return;
    timer=setTimeout(function(){
      if(!paper.isConnected||!S||S.flags!==flags)return;
      mark();paper.classList.add("inked");tone(300,.7,"sine",.05,190);
    },Math.max(900,need-(Date.now()-t0)));
  }
  paper.onscroll=check;requestAnimationFrame(check);
  function leave(){clickSnd();check();if(timer)mark();clearTimeout(timer);closeModal();renderProgress()}   /* 已經捲到最後才關，也算讀完 */
  $("mClose").addEventListener("click",function(){leave();if(onClose)onClose(first)});
  /* 有背面的紙：翻面不算放下，看完哪一面放下都接同一段 */
  if($("docFlip"))$("docFlip").addEventListener("click",function(){leave();openDoc(DOCS[id].flip,onClose)});
}
