"use strict";
/* ---------------- 第五章：圖片登記 ----------------
   READY5：已經收到的正式圖（assets/ch5）。
   TEMP5：還沒收到，先用 assets/ch5/tmp 的暫代圖。正式圖到了，把檔名從 TEMP5 移到 READY5。
   位置都照 docs/第五章_圖片說明.md，換圖時不用重排。 */
var READY5=["portrait_wanyue_paper","portrait_qing_book","portrait_qing_free","portrait_gu_flower",
  "scene_shitou","scene_aman","scene_xiuying","scene_adi","scene_bookman","scene_false_mother",
  "bg_shop_seventh","bg_shop_guests","bg_shop_guests_door","bg_door_evening","bg_door_night","bg_door_morning","bg_book_street"];
var TEMP5=["bg_book_street_mid","bg_book_road","bg_book_road_turned","bg_book_pharmacy","bg_book_river","bg_book_river_road","bg_book_boat","bg_book_office","bg_book_office_empty","bg_paper_hall","bg_paper_hall_light",
  "cu_hand_paper","cu_brush_two","cu_wrists","cu_tofu_stall","cu_tofu_stall_up","cu_book_clock","cu_book_door","cu_book_door_open","cu_room_rice","cu_room_tea","cu_room_smith","cu_room_tailor","cu_room_tofu","cu_slip_table","cu_cradle","cu_cradle_bottom","cu_write_alone","cu_write_together","cu_false_pen","cu_writer_back","cu_paper_wall","cu_seal_hands","cu_shop_door",
  "scene_hand_smooth","scene_hand_chalk","scene_hand_burn","scene_hand_needle","scene_hand_steam","scene_hand_herb","scene_hand_bean","scene_hand_ink","scene_mailbag","scene_patch_shirt","item_wedding_candy","item_charcoal",
  "story_seventh_sleep","story_found_her","story_boat_sit","story_mother_hand","story_wall_open","story_vow","story_mother_hug","story_leave_together","story_run_back","story_step_out","story_card_shut","story_card_lift","story_card_blank"];
READY5.forEach(function(k){ART[k]={src:"assets/ch5/"+k+".webp"}});
TEMP5.forEach(function(k){ART[k]={src:"assets/ch5/tmp/"+k+".webp"}});
/* 這三張直接借第四章的圖，正式圖到了一樣加進 READY5 */
[["bg_shop_sunrise","bg_shop_morning"],["bg_shop_sunrise_bow","bg_shop_morning"],["cu_dolls_eyes","cu_wedding_dolls"]].forEach(function(a){if(!ART[a[0]])ART[a[0]]={src:ART[a[1]].src}});
