"use strict";
/* ---------------- 第二章新版：圖片登記 ----------------
   圖都已到齊，探查結束前就用正式圖；真的缺檔時退回第三欄的舊圖。
   紙人小孩（cu_child、scene_kid2）已把整張圖左右翻轉存檔：紅包袋在它的左手，鑰匙在右手。 */
(function(){
  var C="assets/ch2/",fb={
    bg_yard:B+"bg_courtyard.webp",bg_ferry:B+"story_town.webp",bg_workshop:"assets/ch1/bg_hall.webp",bg_workshop_empty:"assets/ch1/bg_hall.webp",
    bg_master_tea:"assets/ch1/bg_master.webp",bg_master_left:"assets/ch1/bg_master.webp",bg_inside_view:B+"bg_inner_room.webp",bg_inside_dust:B+"bg_inner_room.webp",bg_inside_door:B+"bg_inner_room.webp",
    bg_home_b:"assets/ch2/bg_home.webp",cu_tea_table:"assets/ch2/cu_desk.webp",cu_date_lock:B+"cu_inner_lock.webp",cu_child_open:"assets/ch2/cu_child.webp",
    cu_frame_bare:"assets/ch2/cu_workbench.webp",cu_frame_paper:"assets/ch2/cu_workbench.webp",cu_frame_dress:"assets/ch2/cu_bride.webp",cu_frame_blank:"assets/ch2/cu_bride.webp",
    cu_paste:"assets/ch2/cu_workbench.webp",cu_brazier:"assets/ch2/cu_workbench.webp",
    story_ferry:B+"story_town.webp",story_tea:"assets/ch1/bg_master.webp",story_hole_view:"assets/ch1/cu_window_hole.webp",story_paper_hand:B+"story_town.webp",story_double_walk:"assets/ch2/bg_courtyard_open.webp",story_face_off:"assets/ch1/cu_double_face.webp"
  },png={
    item_bad_face:"assets/ch1/item_paper_face.png",item_blouse:"",item_brush_dry:"assets/ch2/item_brush_cinnabar.png",item_moon_box:"",item_new_lock:B+"item_copper_key.png",item_roster:"",item_strips:B+"item_bamboo_short.png",
    scene_footprints:"",scene_tea_empty:"",scene_tea_full:"",scene_water_bowl:""
  };
  Object.keys(fb).forEach(function(k){ART[k]={file:C+k,fb:fb[k],src:C+k+".webp"}});
  Object.keys(png).forEach(function(k){ART[k]={file:C+k,fb:png[k],src:C+k+".png"}});
  ART.scene_kid2={file:C+"scene_child",fb:"assets/ch4/scene_kid.png",src:C+"scene_child.png"};
  /* 八年前的回憶：同一張桌子，換成舊照片的顏色 */
  ART.story_rabbit={src:C+"bg_master_tea.webp",tint:"tint-dusk"};
  /* 原本就有的第二章圖，第一個畫面也直接用正式圖 */
  ["bg_home","bg_courtyard_open","bg_inner_empty","cu_desk","cu_ledger","cu_workbench","cu_mirror","cu_child","cu_bride","portrait_gu","portrait_child","story_shop_dusk","story_thread","story_shop_dawn"].forEach(function(k){ART[k].src=ART[k].file+".webp"});
  ["seal_square","seal_round","seal_flower","item_half_knot","item_full_knot","item_brush_cinnabar","item_brush_rouge","scene_bride"].forEach(function(k){ART[k].src=ART[k].file+".png"});
})();
