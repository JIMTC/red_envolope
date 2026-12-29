"use strict";
/* ---------------- 第五章：圖片登記 ----------------
   正式圖都在 assets/ch5。畫面上的位置照正式圖量過，換圖時要重新對一次。 */
var READY5=["portrait_wanyue_paper","portrait_qing_book","portrait_qing_free","portrait_gu_flower",
  "scene_shitou","scene_aman","scene_xiuying","scene_adi","scene_bookman","scene_false_mother",
  "bg_shop_seventh","bg_shop_guests","bg_shop_guests_door","bg_door_evening","bg_door_night","bg_door_morning","bg_book_street",
  "bg_book_street_mid","bg_book_road","bg_book_road_turned","bg_book_pharmacy","bg_book_river","bg_book_river_road","bg_book_boat","bg_book_office","bg_book_office_empty","bg_paper_hall","bg_paper_hall_light",
  "cu_hand_paper","cu_brush_two","cu_wrists","cu_tofu_stall","cu_tofu_stall_up","cu_book_clock","cu_book_door","cu_book_door_open","cu_room_rice","cu_room_tea","cu_room_smith","cu_room_tailor","cu_room_tofu","cu_slip_table","cu_cradle","cu_cradle_bottom","cu_write_alone","cu_write_together","cu_false_pen","cu_writer_back","cu_paper_wall","cu_seal_hands","cu_shop_door",
  "scene_hand_smooth","scene_hand_chalk","scene_hand_burn","scene_hand_needle","scene_hand_steam","scene_hand_herb","scene_hand_bean","scene_hand_ink","scene_mailbag","scene_patch_shirt","item_wedding_candy","item_charcoal",
  "story_seventh_sleep","story_found_her","story_boat_sit","story_mother_hand","story_wall_open","story_vow","story_mother_hug","story_leave_together","story_run_back","story_step_out","story_card_shut","story_card_lift","story_card_blank",
  "bg_shop_sunrise","bg_shop_sunrise_bow","cu_dolls_eyes"];
READY5.forEach(function(k){ART[k]={src:"assets/ch5/"+k+".webp"}});
