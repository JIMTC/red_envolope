"use strict";
/* ---------------- 第三章新版：圖片登記（2026-12-27，圖已到齊） ---------------- */
(function(){
  var C="assets/ch3/";
  ["bg_crossroad_dawn","bg_crossroad_night","bg_school","bg_embroidery_front","bg_backroom","bg_backroom_dusk","bg_backlane","bg_shop_turned",
   "cu_cheng_door","cu_hoop_pair","cu_threads","cu_gown_shut","cu_gown_found","cu_hand_guard","cu_writing","cu_writing_done","cu_wall","cu_robe","cu_robe_open","cu_sedan_shut","cu_sedan_open",
   "scene_sedan_front","scene_bearer_heavy","scene_gown","scene_gown_back","scene_gown_scraps","scene_atao","scene_guihua","scene_couple","scene_couple_back","scene_jingxing","scene_jingxing_back","scene_child_cover","scene_mirror_cloth","scene_shoes","scene_bue_flat","scene_bue_round",
   "item_cake","item_shoe","item_back_key","story_shoes","story_seal","story_sedan_fold","story_cake"].forEach(function(k){ART[k]={src:C+k+".webp"}});
  /* 原本就有、新版沿用的圖，第一個畫面也直接用正式圖 */
  ["bg_shop_dawn","bg_study","bg_courtyard_night","cu_threshold","cu_hand","cu_study_mirror","cu_hoop_back","cu_well","portrait_cheng","portrait_bai","story_release","story_bow"].forEach(function(k){ART[k].src=C+k+".webp"});
  ["scene_bearer","item_tassel","item_veil","item_embroidery_scissors"].forEach(function(k){ART[k].src=C+k+".png"});
})();
