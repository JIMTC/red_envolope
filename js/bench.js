"use strict";
/* ================= 近照操作台 =================
   可拖曳的物件（data-piece）與可放的位置（data-target）。
   兩種操作等價：拖過去放下；或點一下物件，再點位置。鍵盤 Enter 視同點一下。
   onUse(piece, target)：piece 為 null 代表沒拿東西直接點位置。 */
function piece(id,html,x,y,w,h,label,cls){
  return '<button class="bp'+(cls?" "+cls:"")+'" data-piece="'+id+'" aria-label="'+label+'" style="left:'+x+"%;top:"+y+"%;width:"+w+"%;height:"+h+'%">'+html+"</button>";
}
function target(id,x,y,w,h,label,html){
  return '<button class="bt" data-target="'+id+'" aria-label="'+label+'" style="left:'+x+"%;top:"+y+"%;width:"+w+"%;height:"+h+'%">'+(html||"")+"</button>";
}
function bx(html,x,y,w,h,cls){
  return '<div class="bx'+(cls?" "+cls:"")+'" style="left:'+x+"%;top:"+y+"%;width:"+w+"%;height:"+h+'%">'+html+"</div>";
}
function benchBtn(id,text,x,y){
  return '<button class="bench-btn" data-act="'+id+'" style="left:'+x+"%;top:"+y+'%">'+text+"</button>";
}
function onAct(box,id,fn){
  var b=box.querySelector('[data-act="'+id+'"]');
  if(b)b.addEventListener("click",function(){if(!S||S.busy)return;audio();clickSnd();fn()});
}
function wirePieces(box,onUse,opts){
  opts=opts||{};
  var sel=null;
  function pick(p){
    /* swap：物件之間互相對調，先點一個再點另一個 */
    if(opts.swap&&sel&&sel!==p){use(sel.getAttribute("data-piece"),p.getAttribute("data-piece"));return}
    if(sel)sel.classList.remove("picked");sel=(sel===p)?null:p;if(sel)sel.classList.add("picked")}
  function use(p,t){if(sel)sel.classList.remove("picked");sel=null;onUse(p,t)}
  function hit(x,y){
    var best=null,bd=1e9;
    Array.prototype.forEach.call(box.querySelectorAll("[data-target]"),function(t){
      var r=t.getBoundingClientRect(),m=8;
      if(x<r.left-m||x>r.right+m||y<r.top-m||y>r.bottom+m)return;
      var d=Math.hypot(x-(r.left+r.width/2),y-(r.top+r.height/2));
      if(d<bd){bd=d;best=t}
    });
    return best&&best.getAttribute("data-target");
  }
  Array.prototype.forEach.call(box.querySelectorAll("[data-piece]"),function(p){
    var id=p.getAttribute("data-piece"),st=null;
    p.addEventListener("pointerdown",function(e){
      if(!S||S.busy||(e.button&&e.button>0))return;audio();
      st={x:e.clientX,y:e.clientY,moved:false};
      try{p.setPointerCapture(e.pointerId)}catch(x){}
      e.preventDefault();
    });
    p.addEventListener("pointermove",function(e){
      if(!st)return;
      var dx=e.clientX-st.x,dy=e.clientY-st.y;
      if(!st.moved&&Math.hypot(dx,dy)<7)return;
      st.moved=true;p.classList.add("drag");
      p.style.setProperty("--dx",dx+"px");p.style.setProperty("--dy",dy+"px");
      if(opts.onMove)opts.onMove(id,e.clientX,e.clientY);
    });
    function end(e,cancel){
      if(!st)return;var m=st.moved;st=null;
      if(!S||S.busy||!p.isConnected)cancel=true;   /* 另一根手指已經觸發了別的事 */
      p.classList.remove("drag");
      if(!m){if(!cancel){clickSnd();pick(p)}return}
      var t=cancel?null:hit(e.clientX,e.clientY);
      if(!opts.stay){p.style.removeProperty("--dx");p.style.removeProperty("--dy")}
      if(t)use(id,t);else if(opts.onMiss&&!cancel)opts.onMiss(id);
    }
    p.addEventListener("pointerup",function(e){end(e,false)});
    p.addEventListener("pointercancel",function(e){end(e,true)});
    p.addEventListener("click",function(e){if(e.detail===0&&S&&!S.busy)pick(p)});
  });
  Array.prototype.forEach.call(box.querySelectorAll("[data-target]"),function(t){
    t.addEventListener("click",function(){
      if(!S||S.busy)return;audio();clickSnd();
      use(sel?sel.getAttribute("data-piece"):null,t.getAttribute("data-target"));
    });
  });
}
function shakeEl(q){var e=$("closeupItems").querySelector(q);if(e){e.classList.remove("shake");void e.offsetWidth;e.classList.add("shake")}}
