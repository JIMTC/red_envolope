"use strict";
/* ---------------- 第四章新版：圖片登記（2026-12-28，圖已到齊） ---------------- */
(function(){
  var C="assets/ch4/";
  ["bg_shop_noon","bg_shop_morning","bg_pharmacy_yard","bg_boat","bg_cheng_night","bg_cheng_dawn","bg_alley_doors","bg_master_sick","bg_courtyard_lamps",
   "cu_notes_door","cu_stove","cu_child_bed","cu_breath","cu_kid_shirt","cu_kid_bare","cu_door_rice","cu_door_tailor","cu_door_smith","cu_fist","cu_palm","cu_page_hands","cu_card_back","cu_eighth_lamp","cu_wedding_dolls","cu_door_outside","cu_door_outside_near","cu_paper_finger",
   "portrait_lu","portrait_cheng_mother","portrait_gu_white","portrait_qing_hush",
   "scene_kid_shirt","scene_kid_candy","scene_hand_candy","scene_hand_left","scene_hand_wet","scene_hand_rice","scene_hand_gu","scene_baby_basket","scene_long_lamp","scene_small_lamp","scene_gifts",
   "scene_herb_chaihu","scene_herb_chaihu_broken","scene_herb_qianhu","scene_herb_qianhu_broken","scene_herb_gouteng","scene_herb_dangou","scene_herb_maidong","scene_herb_maidong_broken","scene_herb_tiandong","scene_herb_tiandong_broken",
   "item_medicine_box","item_red_cord","item_shirt","item_hair_packet","item_sketch","item_hat","item_adult_medicine","item_small_key",
   "story_drink","story_sign_alone","story_lamps_eight","story_hold_baby","story_first_visit"].forEach(function(k){ART[k]={src:C+k+".webp"}});
  /* 原本就有、新版沿用的圖，第一個畫面也直接用正式圖 */
  ["bg_pharmacy","bg_workroom","bg_shop_past","cu_cabinet","cu_silent_door","cu_ring_drawer","cu_lamp_table","portrait_gu_young","portrait_qing","story_twenty","story_leave","story_ringman","story_mother"].forEach(function(k){ART[k].src=C+k+".webp"});
  ["item_medicine","item_roster","item_lantern","item_torn_page","item_couple_card","item_hairpin","scene_kid_frame","scene_kid_paper"].forEach(function(k){ART[k].src=C+k+".png"});
})();
