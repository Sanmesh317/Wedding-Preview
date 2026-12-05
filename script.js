// =========================================================
// 1. TRANSLATIONS (ENGLISH & KANNADA)
// =========================================================
const translations = {
  en: {
    nav_events: "Events",
    nav_gallery: "Gallery",
    nav_camera: "Camera",
    nav_rsvp: "RSVP",
    nav_share: "Share the Love",
    groom_name: "Sangamesh",
    bride_name: "Sanjana",
    hero_together: "Together with their families",
    hero_scroll: "Step into our forever",
    blessing_copy:
      "With the blessings of our beloved Guru, our parents, and elders, we joyfully invite you to celebrate the union of",
    son_of: "Son of",
    daughter_of: "Daughter of",
    groom_parents: "Smt. Vidyavati & Sri Nagaraj Ainapur",
    bride_parents: "Smt. Sujatha L & Sri Shivakumar KG",
    save_date_eyebrow: "Save The Date",
    scratch_heading: "Scratch to Reveal Our Wedding Date",
    scratch_hint: "Rub the rose-gold foil below with your finger or cursor",
    reveal_day: "FRIDAY",
    reveal_date: "12 February 2027",
    reveal_time: "Muhurtham: 9:23 AM",
    reveal_venue: "Babalad Math, Kalaburagi (Gulbarga)",
    reveal_tap: "Or tap here to reveal",
    cd_days: "Days",
    cd_hours: "Hours",
    cd_mins: "Mins",
    cd_secs: "Secs",
    save_calendar: "+ Save Muhurtham to Google Calendar",
    events_eyebrow: "The Celebrations",
    events_heading: "Series of Events",
    events_sub: "Six joyful gatherings from Kalaburagi to Bengaluru",
    lbl_time: "Time",
    lbl_venue: "Venue",
    lbl_address: "Address",
    lbl_attire: "Attire",
    btn_dress: "Show Me the Dress Code",
    btn_loc: "Show Me the Location",
    btn_loc_tbd: "Location Link — To Be Shared",
    ev1_date: "Tuesday, 09 February 2027 • Morning",
    ev1_title: "Bale Shastra",
    ev1_desc: "An auspicious morning of green glass bangles, blessings, and cherished family traditions.",
    ev1_time: "10:00 AM",
    ev1_venue: "Sangamesh's Home",
    ev1_addr: "Kalaburagi (Gulbarga), Karnataka",
    ev1_attire: "Ilkal Sarees (Ladies) • Ivory or Pastel Kurtas (Gents)",
    ev1_note: "Celebrate the charm of North Karnataka weaves and warm morning rituals.",
    ev2_date: "Tuesday, 09 February 2027 • Evening",
    ev2_title: "The Henna Affair",
    ev2_desc: "Henna patterns, laughter, music, and an evening filled with colour and stories.",
    ev2_time: "5:30 PM onwards",
    ev2_venue: "Sangamesh's Home",
    ev2_addr: "Kalaburagi (Gulbarga), Karnataka",
    ev2_attire: "Every Hue Except Green — Let the Bride's Emerald Shine",
    ev2_note: "Come ready for intricate henna, folk tunes, and festive cheer.",
    ev3_date: "Wednesday, 10 February 2027",
    ev3_title: "The Golden Glow",
    ev3_desc: "A golden splash of turmeric, marigold petals, and joyful blessings under the evening sky.",
    ev3_time: "5:30 PM onwards",
    ev3_venue: "To be announced",
    ev3_addr: "Kalaburagi (Gulbarga), Karnataka",
    ev3_attire: "Shades of Marigold, Mustard & Sunshine Yellow",
    ev3_note: "Come dressed in yellow and ready to be drenched in turmeric and laughter.",
    ev4_date: "Friday, 12 February 2027 • Main Ceremony",
    ev4_title: "Muhurtham",
    ev4_desc: "The sacred morning hour when two souls and two families unite in traditional splendour.",
    ev4_time: "9:23 AM",
    ev4_venue: "Babalad Math",
    ev4_addr: "GV25+V3F, Bablad, Kalaburagi 585316",
    ev4_attire: "Traditional Indian Silks & Festive Ethnic Wear",
    ev4_note: "Your blessings at the auspicious Muhurtham hour mean the world to us.",
    ev5_date: "Friday, 12 February 2027",
    ev5_title: "The Wedding Celebration",
    ev5_desc: "A hearty wedding feast, warm conversations, and celebrations with everyone we love.",
    ev5_time: "12:30 PM onwards",
    ev5_venue: "Babalad Math",
    ev5_addr: "GV25+V3F, Bablad, Kalaburagi 585316",
    ev5_attire: "Festive Indian Wear — Silks, Kurtas & Classic Ethnic",
    ev5_note: "Join us for lunch, photos, and heartfelt toasts right after the ceremony.",
    ev6_date: "Sunday, 14 February 2027 • Bengaluru",
    ev6_title: "Evening Soirée",
    ev6_desc: "An enchanting Valentine's evening reception in Bengaluru with music, dinner, and celebration.",
    ev6_time: "6:30 PM onwards",
    ev6_venue: "Sapthapadi Palace",
    ev6_addr: "Chord Rd, Rajaji Nagar, Bengaluru 560010",
    ev6_attire: "Evening Glam — Cocktail, Indo-Western or Rich Festive Wear",
    ev6_note: "Bring your best smile and your favourite dance-floor energy.",
    gallery_eyebrow: "Captured Moments",
    gallery_heading: "Our Memories",
    gallery_sub: "Swipe or tap the top card to flip through our favourite moments",
    album_traditional: "Traditional",
    album_pottery: "Pottery Studio",
    album_engagement: "Engagement",
    cam_eyebrow: "Guest Disposable Camera",
    cam_heading: "Capture the Celebration",
    cam_copy:
      "Snap candid moments on your phone and drop them straight into our wedding Drive album — we'd love to see the celebrations through your eyes!",
    cam_snap_btn: "📷 Take a Photo",
    cam_pick_btn: "🖼️ Choose from Gallery",
    cam_upload_btn: "Upload to Wedding Drive",
    cam_or_drive: "Or upload directly via",
    cam_drive_link: "Our Shared Google Drive Folder →",
    story_eyebrow: "How It Began",
    story_heading: "Our Story",
    story1_tag: "First Meeting",
    story1_title: "When Paths Crossed",
    story1_body: "Add a short memory about how Sanjana and Sangamesh first met or were introduced.",
    story2_tag: "The Yes",
    story2_title: "Two Families, One Heart",
    story2_body: "Add a line about the moment you both knew this journey was meant to be.",
    story3_tag: "February 2027",
    story3_title: "Forever Begins",
    story3_body: "Surrounded by our loved ones in Kalaburagi and Bengaluru, we step into our new chapter.",
    travel_eyebrow: "For Our Outstation Guests",
    travel_heading: "A Gentle Travel Note",
    travel_copy:
      "Since train tickets to Kalaburagi (Gulbarga) fill up quickly once reservations open, we kindly request our outstation guests to book their tickets early:",
    travel_early_lbl: "Attending The Golden Glow & The Henna Affair",
    travel_early_date: "Book by 09 December 2026",
    travel_main_lbl: "Attending Muhurtham & Wedding Only",
    travel_main_date: "Book by 12 December 2026",
    travel_sub:
      "Please share your travel plans in the RSVP below so we can arrange your stay and local transfers comfortably.",
    travel_cta: "Confirm Attendance & Travel in RSVP ↓",
    rsvp_intro: "We would love to know if you will be present for the events.",
    rsvp_who: "WHO *",
    rsvp_contact: "EMAIL OR PHONE",
    rsvp_guests: "NUMBER OF GUESTS",
    rsvp_which: "WHICH CELEBRATIONS?",
    tile_ev1_date: "Tue, 9 Feb 2027 (Morning)",
    tile_ev2_date: "Tue, 9 Feb 2027 (Evening)",
    tile_ev3_date: "Wed, 10 Feb 2027",
    tile_ev4_title: "Muhurtham & Wedding",
    tile_ev4_date: "Fri, 12 Feb 2027",
    tile_ev6_date: "Sun, 14 Feb 2027 • Bengaluru",
    rsvp_travel: "OUTSTATION TRAVEL / TRAIN BOOKING",
    rsvp_song: "SONG THAT WILL GET YOU ON THE DANCE FLOOR",
    rsvp_note: "MESSAGE TO THE COUPLE",
    rsvp_joining: "WILL YOU BE JOINING US?",
    seal_yes: "Count us in",
    seal_yes_sub: "We'll be there",
    seal_no: "From afar",
    seal_no_sub: "Celebrating with you in spirit",
    rsvp_wa: "SEND WHATSAPP REPLY TO",
    rsvp_send: "Send Reply",
    rsvp_or_form: "Prefer a form?",
    rsvp_google_form: "Submit via Google Form instead",
    contacts_lbl: "Need directions or assistance?",
    modal_eyebrow: "Attire Note",
    footer_note: "With love and gratitude, we can't wait to celebrate with you."
  },
  kn: {
    nav_events: "ಕಾರ್ಯಕ್ರಮಗಳು",
    nav_gallery: "ನೆನಪುಗಳು",
    nav_camera: "ಕ್ಯಾಮೆರಾ",
    nav_rsvp: "RSVP",
    nav_share: "ಆಮಂತ್ರಣ ಹಂಚಿ",
    groom_name: "ಸಂಗಮೇಶ್",
    bride_name: "ಸಂಜನಾ",
    hero_together: "ಕುಟುಂಬದವರೊಂದಿಗೆ",
    hero_scroll: "ನಮ್ಮ ಕಥೆಗೆ ಹೆಜ್ಜೆ ಇಡಿ",
    blessing_copy:
      "ನಮ್ಮ ಪ್ರೀತಿಯ ಗುರುಗಳು, ತಂದೆ-ತಾಯಿಗಳು ಹಾಗೂ ಹಿರಿಯರ ಆಶೀರ್ವಾದದೊಂದಿಗೆ, ಈ ಶುಭ ವಿವಾಹ ಮಹೋತ್ಸವಕ್ಕೆ ತಮ್ಮನ್ನು ಹೃತ್ಪೂರ್ವಕವಾಗಿ ಆಹ್ವಾನಿಸುತ್ತಿದ್ದೇವೆ",
    son_of: "ಪುತ್ರ",
    daughter_of: "ಪುತ್ರಿ",
    groom_parents: "ಶ್ರೀಮತಿ ವಿದ್ಯಾವತಿ ಮತ್ತು ಶ್ರೀ ನಾಗರಾಜ್ ಐನಾಪುರ",
    bride_parents: "ಶ್ರೀಮತಿ ಸುಜಾತ ಎಲ್ ಮತ್ತು ಶ್ರೀ ಶಿವಕುಮಾರ್ ಕೆ.ಜಿ",
    save_date_eyebrow: "ದಿನಾಂಕವನ್ನು ಗುರುತಿಸಿ",
    scratch_heading: "ವಿವಾಹ ದಿನಾಂಕ ತಿಳಿಯಲು ಸ್ಕ್ರ್ಯಾಚ್ ಮಾಡಿ",
    scratch_hint: "ಕೆಳಗಿನ ರೋಸ್-ಗೋಲ್ಡ್ ಫಾಯಿಲ್ ಮೇಲೆ ಬೆರಳು ಅಥವಾ ಕರ್ಸರ್ ಉಜ್ಜಿ",
    reveal_day: "ಶುಕ್ರವಾರ",
    reveal_date: "12 ಫೆಬ್ರವರಿ 2027",
    reveal_time: "ಮುಹೂರ್ತ: ಬೆಳಿಗ್ಗೆ 9:23",
    reveal_venue: "ಬಬಲಾದ್ ಮಠ, ಕಲಬುರಗಿ",
    reveal_tap: "ಅಥವಾ ಇಲ್ಲಿ ಒತ್ತಿ ನೋಡಿ",
    cd_days: "ದಿನಗಳು",
    cd_hours: "ಗಂಟೆಗಳು",
    cd_mins: "ನಿಮಿಷಗಳು",
    cd_secs: "ಸೆಕೆಂಡುಗಳು",
    save_calendar: "+ ಗೂಗಲ್ ಕ್ಯಾಲೆಂಡರ್‌ನಲ್ಲಿ ಸೇರಿಸಿ",
    events_eyebrow: "ಶುಭ ಸಮಾರಂಭಗಳು",
    events_heading: "ಕಾರ್ಯಕ್ರಮಗಳ ವಿವರ",
    events_sub: "ಕಲಬುರಗಿಯಿಂದ ಬೆಂಗಳೂರಿನವರೆಗೆ ಆರು ಸಂತಸದ ಸಮಾರಂಭಗಳು",
    lbl_time: "ಸಮಯ",
    lbl_venue: "ಸ್ಥಳ",
    lbl_address: "ವಿಳಾಸ",
    lbl_attire: "ಉಡುಗೆ",
    btn_dress: "ಉಡುಗೆ ವಿವರ ನೋಡಿ",
    btn_loc: "ಸ್ಥಳದ ಮ್ಯಾಪ್ ನೋಡಿ",
    btn_loc_tbd: "ಸ್ಥಳದ ಲಿಂಕ್ — ಶೀಘ್ರದಲ್ಲೇ",
    ev1_date: "ಮಂಗಳವಾರ, 09 ಫೆಬ್ರವರಿ 2027 • ಬೆಳಿಗ್ಗೆ",
    ev1_title: "ಬಳೆ ಶಾಸ್ತ್ರ",
    ev1_desc: "ಹಸಿರು ಬಳೆಗಳು, ಹಿರಿಯರ ಆಶೀರ್ವಾದ ಹಾಗೂ ಸಾಂಪ್ರದಾಯಿಕ ಸಂಭ್ರಮದ ಶುಭ ಬೆಳಿಗ್ಗೆ.",
    ev1_time: "ಬೆಳಿಗ್ಗೆ 10:00",
    ev1_venue: "ಸಂಗಮೇಶ್ ಅವರ ನಿವಾಸ",
    ev1_addr: "ಕಲಬುರಗಿ, ಕರ್ನಾಟಕ",
    ev1_attire: "ಮಹಿಳೆಯರಿಗೆ ಇಳಕಲ್ ಸೀರೆ • ಪುರುಷರಿಗೆ ಐವರಿ ಅಥವಾ ಪೇಸ್ಟಲ್ ಕುರ್ತಾ",
    ev1_note: "ಉತ್ತರ ಕರ್ನಾಟಕದ ಸಾಂಪ್ರದಾಯಿಕ ಸೊಬಗನ್ನು ಒಟ್ಟಾಗಿ ಆಚರಿಸೋಣ.",
    ev2_date: "ಮಂಗಳವಾರ, 09 ಫೆಬ್ರವರಿ 2027 • ಸಂಜೆ",
    ev2_title: "ಮೆಹಂದಿ — ದಿ ಹೆನ್ನಾ ಅಫೇರ್",
    ev2_desc: "ಮದರಂಗಿ ರಂಗು, ಸಂಗೀತ, ನಗು ಮತ್ತು ಸಂಭ್ರಮದಿಂದ ತುಂಬಿದ ಸುಂದರ ಸಂಜೆ.",
    ev2_time: "ಸಂಜೆ 5:30 ರಿಂದ",
    ev2_venue: "ಸಂಗಮೇಶ್ ಅವರ ನಿವಾಸ",
    ev2_addr: "ಕಲಬುರಗಿ, ಕರ್ನಾಟಕ",
    ev2_attire: "ಹಸಿರು ಬಿಟ್ಟು ಉಳಿದೆಲ್ಲಾ ಬಣ್ಣಗಳು — ವಧುವಿನ ಮೆಹಂದಿ ಹಸಿರು ಮಿಂಚಲಿ!",
    ev2_note: "ಮೆಹಂದಿ, ಜಾನಪದ ಹಾಡುಗಳು ಹಾಗೂ ಸಂತಸದ ಕ್ಷಣಗಳಿಗೆ ಸಿದ್ಧರಾಗಿ ಬನ್ನಿ.",
    ev3_date: "ಬುಧವಾರ, 10 ಫೆಬ್ರವರಿ 2027",
    ev3_title: "ಹಳದಿ — ದಿ ಗೋಲ್ಡನ್ ಗ್ಲೋ",
    ev3_desc: "ಅರಿಶಿನದ ಸಿಂಚನ, ಚೆಂಡು ಹೂವುಗಳು ಮತ್ತು ಆಶೀರ್ವಾದಗಳ ಬಂಗಾರದ ಸಂಜೆ.",
    ev3_time: "ಸಂಜೆ 5:30 ರಿಂದ",
    ev3_venue: "ಶೀಘ್ರದಲ್ಲೇ ತಿಳಿಸಲಾಗುವುದು",
    ev3_addr: "ಕಲಬುರಗಿ, ಕರ್ನಾಟಕ",
    ev3_attire: "ಚೆಂಡು ಹೂವು ಹಾಗೂ ಬಂಗಾರದ ಹಳದಿ ಬಣ್ಣದ ಉಡುಗೆ",
    ev3_note: "ಹಳದಿ ಬಣ್ಣದ ಉಡುಗೆಯಲ್ಲಿ ಬಂದು ಅರಿಶಿನದ ಸಂಭ್ರಮದಲ್ಲಿ ಭಾಗಿಯಾಗಿ.",
    ev4_date: "ಶುಕ್ರವಾರ, 12 ಫೆಬ್ರವರಿ 2027 • ಮುಖ್ಯ ಸಮಾರಂಭ",
    ev4_title: "ಮುಹೂರ್ತ",
    ev4_desc: "ಎರಡು ಮನಸ್ಸುಗಳು ಮತ್ತು ಎರಡು ಕುಟುಂಬಗಳು ಒಂದಾಗುವ ಪವಿತ್ರ ಶುಭ ಘಳಿಗೆ.",
    ev4_time: "ಬೆಳಿಗ್ಗೆ 9:23",
    ev4_venue: "ಬಬಲಾದ್ ಮಠ",
    ev4_addr: "GV25+V3F, ಬಬಲಾದ್, ಕಲಬುರಗಿ 585316",
    ev4_attire: "ಸಾಂಪ್ರದಾಯಿಕ ಭಾರತೀಯ ರೇಷ್ಮೆ ಹಾಗೂ ಹಬ್ಬದ ಉಡುಗೆ",
    ev4_note: "ಶುಭ ಮುಹೂರ್ತದ ವೇಳೆ ನಿಮ್ಮ ಆಶೀರ್ವಾದವೇ ನಮಗೆ ದೊಡ್ಡ ಉಡುಗೊರೆ.",
    ev5_date: "ಶುಕ್ರವಾರ, 12 ಫೆಬ್ರವರಿ 2027",
    ev5_title: "ಆರತಕ್ಷತೆ",
    ev5_desc: "ಪ್ರೀತಿಪಾತ್ರರೊಂದಿಗೆ ಭೋಜನ, ಮಾತುಕತೆ ಮತ್ತು ಸಂತಸದ ಸಂಭ್ರಮ.",
    ev5_time: "ಮಧ್ಯಾಹ್ನ 12:30 ರಿಂದ",
    ev5_venue: "ಬಬಲಾದ್ ಮಠ",
    ev5_addr: "GV25+V3F, ಬಬಲಾದ್, ಕಲಬುರಗಿ 585316",
    ev5_attire: "ಸಾಂಪ್ರದಾಯಿಕ ರೇಷ್ಮೆ ಸೀರೆ, ಕುರ್ತಾ ಹಾಗೂ ಹಬ್ಬದ ಉಡುಗೆ",
    ev5_note: "ಮುಹೂರ್ತದ ನಂತರದ ಭೋಜನ ಹಾಗೂ ಸಂಭ್ರಮದಲ್ಲಿ ಭಾಗಿಯಾಗಿ.",
    ev6_date: "ಭಾನುವಾರ, 14 ಫೆಬ್ರವರಿ 2027 • ಬೆಂಗಳೂರು",
    ev6_title: "ಸಂಜೆಯ ಸಂಭ್ರಮ (Evening Soirée)",
    ev6_desc: "ಬೆಂಗಳೂರಿನಲ್ಲಿ ಸಂಗೀತ, ಭೋಜನ ಮತ್ತು ಸಂಭ್ರಮದ ಸುಂದರ ಸಂಜೆ.",
    ev6_time: "ಸಂಜೆ 6:30 ರಿಂದ",
    ev6_venue: "ಸಪ್ತಪದಿ ಪ್ಯಾಲೇಸ್",
    ev6_addr: "ಕಾರ್ಡ್ ರೋಡ್, ರಾಜಾಜಿನಗರ, ಬೆಂಗಳೂರು 560010",
    ev6_attire: "ಸಂಜೆಯ ಗ್ಲಾಮ್ — ಇಂಡೋ-ವೆಸ್ಟರ್ನ್, ಕಾಕ್‌ಟೇಲ್ ಅಥವಾ ಗ್ರ್ಯಾಂಡ್ ಎಥ್ನಿಕ್",
    ev6_note: "ನಿಮ್ಮ ಪ್ರೀತಿಯ ಹಾರೈಕೆ ಹಾಗೂ ನಗುವಿನೊಂದಿಗೆ ಬನ್ನಿ.",
    gallery_eyebrow: "ಮಧುರ ಕ್ಷಣಗಳು",
    gallery_heading: "ನಮ್ಮ ನೆನಪುಗಳು",
    gallery_sub: "ಮುಂದಿನ ಫೋಟೋ ನೋಡಲು ಕಾರ್ಡ್ ಅನ್ನು ಸ್ವೈಪ್ ಮಾಡಿ ಅಥವಾ ಟ್ಯಾಪ್ ಮಾಡಿ",
    album_traditional: "ಸಾಂಪ್ರದಾಯಿಕ",
    album_pottery: "ಪಾಟರಿ ಸ್ಟುಡಿಯೋ",
    album_engagement: "ನಿಶ್ಚಿತಾರ್ಥ",
    cam_eyebrow: "ಅತಿಥಿಗಳ ಡಿಸ್ಪೋಸಬಲ್ ಕ್ಯಾಮೆರಾ",
    cam_heading: "ಸಂಭ್ರಮದ ಕ್ಷಣಗಳನ್ನು ಸೆರೆಹಿಡಿಯಿರಿ",
    cam_copy:
      "ನಿಮ್ಮ ಮೊಬೈಲ್‌ನಲ್ಲಿ ತೆಗೆದ ಸುಂದರ ಫೋಟೋಗಳನ್ನು ನೇರವಾಗಿ ನಮ್ಮ ಮದುವೆಯ ಡ್ರೈವ್ ಆಲ್ಬಮ್‌ಗೆ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ!",
    cam_snap_btn: "📷 ಫೋಟೋ ತೆಗೆಯಿರಿ",
    cam_pick_btn: "🖼️ ಗ್ಯಾಲರಿಯಿಂದ ಆಯ್ಕೆ ಮಾಡಿ",
    cam_upload_btn: "ಡ್ರೈವ್‌ಗೆ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ",
    cam_or_drive: "ಅಥವಾ ನೇರವಾಗಿ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ:",
    cam_drive_link: "ನಮ್ಮ ಗೂಗಲ್ ಡ್ರೈವ್ ಫೋಲ್ಡರ್ →",
    story_eyebrow: "ನಮ್ಮ ಪಯಣ",
    story_heading: "ನಮ್ಮ ಕಥೆ",
    story1_tag: "ಮೊದಲ ಭೇಟಿ",
    story1_title: "ದಾರಿಗಳು ಒಂದಾದ ಕ್ಷಣ",
    story1_body: "ಸಂಜನಾ ಮತ್ತು ಸಂಗಮೇಶ್ ಮೊದಲ ಬಾರಿ ಭೇಟಿಯಾದ ಸುಂದರ ನೆನಪು.",
    story2_tag: "ಒಪ್ಪಿಗೆ",
    story2_title: "ಎರಡು ಕುಟುಂಬ, ಒಂದು ಮನಸ್ಸು",
    story2_body: "ಈ ಪಯಣ ಜೀವನಪೂರ್ತಿ ಜೊತೆಯಾಗಿರಲೆಂದು ನಿರ್ಧರಿಸಿದ ಕ್ಷಣ.",
    story3_tag: "ಫೆಬ್ರವರಿ 2027",
    story3_title: "ಹೊಸ ಅಧ್ಯಾಯದ ಆರಂಭ",
    story3_body: "ಕಲಬುರಗಿ ಮತ್ತು ಬೆಂಗಳೂರಿನಲ್ಲಿ ಪ್ರೀತಿಪಾತ್ರರ ನಡುವೆ ನಮ್ಮ ಹೊಸ ಬದುಕಿನ ಆರಂಭ.",
    travel_eyebrow: "ಹೊರಊರಿನ ಅತಿಥಿಗಳಿಗೆ",
    travel_heading: "ಪ್ರಯಾಣದ ಸೂಚನೆ",
    travel_copy:
      "ಕಲಬುರಗಿಗೆ ರೈಲು ಟಿಕೆಟ್‌ಗಳು ಬೇಗನೆ ಭರ್ತಿಯಾಗುವುದರಿಂದ, ಹೊರಊರಿನ ಅತಿಥಿಗಳು ಮುಂಚಿತವಾಗಿಯೇ ಟಿಕೆಟ್ ಕಾಯ್ದಿರಿಸಲು ವಿನಂತಿಸುತ್ತೇವೆ:",
    travel_early_lbl: "ಹಳದಿ ಮತ್ತು ಮೆಹಂದಿಗೆ ಆಗಮಿಸುವವರು",
    travel_early_date: "09 ಡಿಸೆಂಬರ್ 2026 ರೊಳಗೆ ಬುಕ್ ಮಾಡಿ",
    travel_main_lbl: "ಮುಹೂರ್ತ ಮತ್ತು ಆರತಕ್ಷತೆಗೆ ಮಾತ್ರ ಆಗಮಿಸುವವರು",
    travel_main_date: "12 ಡಿಸೆಂಬರ್ 2026 ರೊಳಗೆ ಬುಕ್ ಮಾಡಿ",
    travel_sub:
      "ನಿಮ್ಮ ವಸತಿ ಮತ್ತು ಸ್ಥಳೀಯ ಪ್ರಯಾಣದ ವ್ಯವಸ್ಥೆಗಾಗಿ ಕೆಳಗಿನ RSVP ನಲ್ಲಿ ವಿವರ ಹಂಚಿಕೊಳ್ಳಿ.",
    travel_cta: "RSVP ನಲ್ಲಿ ಹಾಜರಾತಿ ಖಚಿತಪಡಿಸಿ ↓",
    rsvp_intro: "ನೀವು ಯಾವ ಕಾರ್ಯಕ್ರಮಗಳಿಗೆ ಆಗಮಿಸುವಿರಿ ಎಂದು ತಿಳಿಸಿ.",
    rsvp_who: "ನಿಮ್ಮ ಹೆಸರು *",
    rsvp_contact: "ಇಮೇಲ್ ಅಥವಾ ಫೋನ್",
    rsvp_guests: "ಅತಿಥಿಗಳ ಸಂಖ್ಯೆ",
    rsvp_which: "ಯಾವ ಕಾರ್ಯಕ್ರಮಗಳಿಗೆ ಆಗಮಿಸುವಿರಿ?",
    tile_ev1_date: "ಮಂಗಳವಾರ, 9 ಫೆಬ್ರವರಿ (ಬೆಳಿಗ್ಗೆ)",
    tile_ev2_date: "ಮಂಗಳವಾರ, 9 ಫೆಬ್ರವರಿ (ಸಂಜೆ)",
    tile_ev3_date: "ಬುಧವಾರ, 10 ಫೆಬ್ರವರಿ",
    tile_ev4_title: "ಮುಹೂರ್ತ ಮತ್ತು ಆರತಕ್ಷತೆ",
    tile_ev4_date: "ಶುಕ್ರವಾರ, 12 ಫೆಬ್ರವರಿ",
    tile_ev6_date: "ಭಾನುವಾರ, 14 ಫೆಬ್ರವರಿ • ಬೆಂಗಳೂರು",
    rsvp_travel: "ಹೊರಊರಿನ ಪ್ರಯಾಣ / ರೈಲು ಬುಕಿಂಗ್",
    rsvp_song: "ನೃತ್ಯಕ್ಕೆ ನಿಮ್ಮ ಇಷ್ಟದ ಹಾಡು",
    rsvp_note: "ವಧು-ವರರಿಗೆ ಶುಭ ಹಾರೈಕೆ",
    rsvp_joining: "ನೀವು ಆಗಮಿಸುತ್ತಿದ್ದೀರಾ?",
    seal_yes: "ಖಂಡಿತ ಬರುತ್ತೇವೆ",
    seal_yes_sub: "ಸಂಭ್ರಮದಲ್ಲಿ ಭಾಗಿಯಾಗುತ್ತೇವೆ",
    seal_no: "ದೂರದಿಂದ ಹಾರೈಕೆ",
    seal_no_sub: "ಮನಸ್ಪೂರ್ವಕ ಆಶೀರ್ವಾದಗಳು",
    rsvp_wa: "ವಾಟ್ಸಾಪ್ ಸಂದೇಶ ಕಳುಹಿಸಿ",
    rsvp_send: "ಉತ್ತರ ಕಳುಹಿಸಿ",
    rsvp_or_form: "ಗೂಗಲ್ ಫಾರ್ಮ್ ಬೇಕೇ?",
    rsvp_google_form: "ಇಲ್ಲಿ ಗೂಗಲ್ ಫಾರ್ಮ್ ಭರ್ತಿ ಮಾಡಿ",
    contacts_lbl: "ದಾರಿ ಅಥವಾ ಸಹಾಯಕ್ಕಾಗಿ ಸಂಪರ್ಕಿಸಿ:",
    modal_eyebrow: "ಉಡುಗೆ ಸೂಚನೆ",
    footer_note: "ಪ್ರೀತಿ ಮತ್ತು ಕೃತಜ್ಞತೆಯೊಂದಿಗೆ, ನಿಮ್ಮ ಆಗಮನಕ್ಕಾಗಿ ಕಾಯುತ್ತಿದ್ದೇವೆ."
  }
};

const dressDetails = {
  en: {
    ev1: {
      title: "Bale Shastra — Dress Code",
      body: "Traditional Ilkal Sarees for the ladies; crisp ivory, cream, or pastel kurtas and traditional wear for the gents."
    },
    ev2: {
      title: "The Henna Affair — Dress Code",
      body: "Every hue except green — let the bride's emerald shine! Pick vibrant pinks, peaches, florals, pastels, or jewel tones."
    },
    ev3: {
      title: "The Golden Glow — Dress Code",
      body: "Shades of marigold, mustard, lemon, or sunshine yellow in comfortable fabrics ready for turmeric and laughter."
    },
    ev4: {
      title: "Muhurtham — Dress Code",
      body: "Traditional Indian silk sarees, kurtas, panche/veshti, and festive ethnic wear."
    },
    ev5: {
      title: "The Wedding Celebration — Dress Code",
      body: "Festive Indian wear — silk sarees, elegant kurtas, lehengas, and classic traditional silhouettes."
    },
    ev6: {
      title: "Evening Soirée — Dress Code",
      body: "Evening glam — cocktail outfits, Indo-Western ensembles, sharp suits, or rich festive wear."
    }
  },
  kn: {
    ev1: {
      title: "ಬಳೆ ಶಾಸ್ತ್ರ — ಉಡುಗೆ",
      body: "ಮಹಿಳೆಯರಿಗೆ ಸಾಂಪ್ರದಾಯಿಕ ಇಳಕಲ್ ಸೀರೆ; ಪುರುಷರಿಗೆ ಐವರಿ, ಕ್ರೀಮ್ ಅಥವಾ ಪೇಸ್ಟಲ್ ಬಣ್ಣದ ಕುರ್ತಾ ಹಾಗೂ ಸಾಂಪ್ರದಾಯಿಕ ಉಡುಗೆ."
    },
    ev2: {
      title: "ಮೆಹಂದಿ — ಉಡುಗೆ",
      body: "ಹಸಿರು ಬಣ್ಣವನ್ನು ಹೊರತುಪಡಿಸಿ ಗುಲಾಬಿ, ಪೀಚ್, ಪೇಸ್ಟಲ್ ಅಥವಾ ಹೂವಿನ ವಿನ್ಯಾಸದ ಯಾವುದೇ ಸುಂದರ ಉಡುಗೆ ಧರಿಸಿ — ವಧುವಿನ ಮೆಹಂದಿ ಹಸಿರು ಮಿಂಚಲಿ!"
    },
    ev3: {
      title: "ಹಳದಿ — ಉಡುಗೆ",
      body: "ಎಲ್ಲಾ ಅತಿಥಿಗಳಿಗೆ ಚೆಂಡು ಹೂವು ಹಾಗೂ ಬಂಗಾರದ ಹಳದಿ ಬಣ್ಣದ ಆರಾಮದಾಯಕ ಉಡುಗೆ."
    },
    ev4: {
      title: "ಮುಹೂರ್ತ — ಉಡುಗೆ",
      body: "ಸಾಂಪ್ರದಾಯಿಕ ಭಾರತೀಯ ರೇಷ್ಮೆ ಸೀರೆ, ಕುರ್ತಾ, ಪಂಚೆ ಮತ್ತು ಹಬ್ಬದ ಉಡುಗೆ."
    },
    ev5: {
      title: "ಆರತಕ್ಷತೆ — ಉಡುಗೆ",
      body: "ಸಾಂಪ್ರದಾಯಿಕ ರೇಷ್ಮೆ ಸೀರೆ, ಕುರ್ತಾ ಹಾಗೂ ಹಬ್ಬದ ಭಾರತೀಯ ಉಡುಗೆ."
    },
    ev6: {
      title: "ಸಂಜೆಯ ಸಂಭ್ರಮ — ಉಡುಗೆ",
      body: "ಸಂಜೆಯ ಗ್ಲಾಮ್ — ಇಂಡೋ-ವೆಸ್ಟರ್ನ್, ಕಾಕ್‌ಟೇಲ್, ಸೂಟ್ ಅಥವಾ ಗ್ರ್ಯಾಂಡ್ ಎಥ್ನಿಕ್ ಉಡುಗೆ."
    }
  }
};

let currentLang = new URLSearchParams(window.location.search).get("lang") === "kn" ? "kn" : "en";

function applyLanguage(lang) {
  currentLang = lang;
  document.body.classList.toggle("lang-kn", lang === "kn");
  document.documentElement.lang = lang === "kn" ? "kn" : "en";

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lang === lang);
  });

  const dict = translations[lang];
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (dict[key]) el.textContent = dict[key];
  });
}

document.querySelectorAll(".lang-btn").forEach((btn) => {
  btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
});

applyLanguage(currentLang);

// =========================================================
// 2. FALLING HERO GLITTER
// =========================================================
const glitterCanvas = document.getElementById("glitterCanvas");
if (glitterCanvas) {
  const ctx = glitterCanvas.getContext("2d");
  let particles = [];

  function resizeGlitter() {
    glitterCanvas.width = glitterCanvas.offsetWidth;
    glitterCanvas.height = glitterCanvas.offsetHeight;
  }

  function createParticles() {
    particles = Array.from({ length: 42 }, () => ({
      x: Math.random() * glitterCanvas.width,
      y: Math.random() * glitterCanvas.height,
      r: Math.random() * 2 + 0.8,
      speedY: Math.random() * 0.45 + 0.18,
      driftX: (Math.random() - 0.5) * 0.25,
      alpha: Math.random() * 0.65 + 0.25,
      pulse: Math.random() * Math.PI * 2
    }));
  }

  function animateGlitter() {
    ctx.clearRect(0, 0, glitterCanvas.width, glitterCanvas.height);
    particles.forEach((p) => {
      p.y += p.speedY;
      p.x += p.driftX;
      p.pulse += 0.03;
      if (p.y > glitterCanvas.height + 6) {
        p.y = -6;
        p.x = Math.random() * glitterCanvas.width;
      }
      const shimmer = p.alpha * (0.65 + 0.35 * Math.sin(p.pulse));
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 244, 224, ${shimmer})`;
      ctx.fill();
    });
    requestAnimationFrame(animateGlitter);
  }

  resizeGlitter();
  createParticles();
  animateGlitter();
  window.addEventListener("resize", () => {
    resizeGlitter();
    createParticles();
  });
}

// =========================================================
// 3. SCRATCH CARD + AESTHETIC LIGHT-PINK MINI HEART BLOOM
// =========================================================
const scratchCanvas = document.getElementById("scratchCanvas");
const scratchCard = document.getElementById("scratchCard");
const revealFallbackBtn = document.getElementById("revealFallbackBtn");
let hasRevealed = false;

function launchHeartBloom() {
  const container = document.getElementById("petalContainer");
  const rect = scratchCard
    ? scratchCard.getBoundingClientRect()
    : { left: window.innerWidth / 2, top: window.innerHeight / 2, width: 0, height: 0 };

  const originX = rect.left + rect.width / 2;
  const originY = rect.top + rect.height / 2;

  const pinkShades = [
    "#FADADD", // Soft Blush Pink
    "#F8C8DC", // Pastel Rose Pink
    "#F4B6C2", // Petal Pink
    "#FCE1E4", // Whisper Pink
    "#F2A6B8"  // Warm Light Pink
  ];

  for (let i = 0; i < 44; i++) {
    const shade = pinkShades[Math.floor(Math.random() * pinkShades.length)];
    const size = Math.floor(Math.random() * 9) + 10; // Delicate mini hearts (10px - 18px)
    const wrapper = document.createElement("div");
    wrapper.className = "heart-confetti";

    // Radial upward bloom from the scratch card
    const angle = (-Math.PI * 0.92) + Math.random() * (Math.PI * 0.84); // Mostly upward arc
    const spread = 90 + Math.random() * 210;
    const midX = Math.cos(angle) * (spread * 0.65);
    const midY = Math.sin(angle) * (spread * 0.65) - 25;
    const endX = midX + (Math.random() - 0.5) * 90;
    const endY = midY - (80 + Math.random() * 140);
    const rot = `${(Math.random() - 0.5) * 48}deg`;

    wrapper.style.left = `${originX + (Math.random() - 0.5) * (rect.width * 0.65)}px`;
    wrapper.style.top = `${originY + (Math.random() - 0.5) * (rect.height * 0.45)}px`;
    wrapper.style.width = `${size}px`;
    wrapper.style.height = `${size}px`;
    wrapper.style.setProperty("--mid-x", `${midX}px`);
    wrapper.style.setProperty("--mid-y", `${midY}px`);
    wrapper.style.setProperty("--end-x", `${endX}px`);
    wrapper.style.setProperty("--end-y", `${endY}px`);
    wrapper.style.setProperty("--rot", rot);
    wrapper.style.animationDuration = `${2.2 + Math.random() * 1.6}s`;
    wrapper.style.animationDelay = `${Math.random() * 0.35}s`;

    wrapper.innerHTML = `
      <svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="${shade}">
        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
      </svg>
    `;

    container.appendChild(wrapper);
    setTimeout(() => wrapper.remove(), 4300);
  }
}

function completeScratchReveal() {
  if (hasRevealed) return;
  hasRevealed = true;
  scratchCanvas.classList.add("revealed");
  if (revealFallbackBtn) revealFallbackBtn.style.display = "none";
  launchHeartBloom();
}

if (scratchCanvas) {
  const sCtx = scratchCanvas.getContext("2d");
  const w = scratchCanvas.width;
  const h = scratchCanvas.height;

  const grad = sCtx.createLinearGradient(0, 0, w, h);
  grad.addColorStop(0, "#D7A691");
  grad.addColorStop(0.5, "#BD846D");
  grad.addColorStop(1, "#CFA08C");
  sCtx.fillStyle = grad;
  sCtx.fillRect(0, 0, w, h);

  sCtx.fillStyle = "rgba(255, 248, 239, 0.92)";
  sCtx.font = "italic 16px 'Libre Baskerville', serif";
  sCtx.textAlign = "center";
  sCtx.fillText("Scratch Here ✦", w / 2, h / 2 + 5);

  let isDrawing = false;
  let scratchMoves = 0;

  function scratchAt(clientX, clientY) {
    const rect = scratchCanvas.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * w;
    const y = ((clientY - rect.top) / rect.height) * h;

    sCtx.globalCompositeOperation = "destination-out";
    sCtx.beginPath();
    sCtx.arc(x, y, 22, 0, Math.PI * 2);
    sCtx.fill();

    scratchMoves++;
    if (scratchMoves > 26) {
      completeScratchReveal();
    }
  }

  scratchCanvas.addEventListener("pointerdown", (e) => {
    isDrawing = true;
    scratchAt(e.clientX, e.clientY);
  });
  window.addEventListener("pointerup", () => (isDrawing = false));
  scratchCanvas.addEventListener("pointermove", (e) => {
    if (isDrawing) scratchAt(e.clientX, e.clientY);
  });
}

if (revealFallbackBtn) {
  revealFallbackBtn.addEventListener("click", completeScratchReveal);
}

// =========================================================
// 4. LIVE COUNTDOWN TIMER (12 FEB 2027, 9:23 AM IST)
// =========================================================
const muhurthamTime = new Date("2027-02-12T09:23:00+05:30").getTime();

function updateCountdown() {
  const gap = muhurthamTime - Date.now();
  if (gap <= 0) return;
  const days = Math.floor(gap / (1000 * 60 * 60 * 24));
  const hours = Math.floor((gap % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const mins = Math.floor((gap % (1000 * 60 * 60)) / (1000 * 60));
  const secs = Math.floor((gap % (1000 * 60)) / 1000);

  document.getElementById("days").textContent = String(days).padStart(2, "0");
  document.getElementById("hours").textContent = String(hours).padStart(2, "0");
  document.getElementById("minutes").textContent = String(mins).padStart(2, "0");
  document.getElementById("seconds").textContent = String(secs).padStart(2, "0");
}

updateCountdown();
setInterval(updateCountdown, 1000);

// =========================================================
// 5. ZERO-LAG STACKED POLAROID PHOTO GALLERY (3 ALBUMS)
// =========================================================
const albums = {
  traditional: [
    { src: "images/Pre-Wedding_Traditional/DSC06957.jpg", caption: "Lost in a story, found in your smile" },
    { src: "images/Pre-Wedding_Traditional/DSC07081.jpg", caption: "Hand in hand down the veranda" },
    { src: "images/Pre-Wedding_Traditional/DSC07136.jpg", caption: "Little gestures, endless love" },
    { src: "images/Pre-Wedding_Traditional/DSC07148.jpg", caption: "That shy, golden-hour laugh" },
    { src: "images/Pre-Wedding_Traditional/DSC07153.jpg", caption: "Swept off her feet under marigolds" },
    { src: "images/Pre-Wedding_Traditional/DSC07294.jpg", caption: "Warmth, grace & quiet forever" },
    { src: "images/Pre-Wedding_Traditional/DSC07316.jpg", caption: "Slow afternoons on the jhoola" }
  ],
  pottery: [
    { src: "images/Pre-Wedding_pottery-1.jpg", caption: "Shaping forever, one spin at a time" },
    { src: "images/Pre-Wedding_pottery-2.jpg", caption: "Clay on our hands, smiles on our faces" },
    { src: "images/Pre-Wedding_pottery-3.jpg", caption: "Moulded together in love" },
    { src: "images/Pre-Wedding_pottery-4.jpg", caption: "Messy hands, happy hearts" },
    { src: "images/Pre-Wedding_pottery-5.jpg", caption: "Our little masterpiece" }
  ],
  engagement: [
    { src: "images/engagement-1.jpeg", caption: "The ring & the promise" },
    { src: "images/engagement-2.jpeg", caption: "Blessed by both families" },
    { src: "images/engagement-3.jpeg", caption: "A joyful beginning" },
    { src: "images/engagement-4.jpeg", caption: "Celebrations & smiles" },
    { src: "images/engagement-5.jpeg", caption: "Officially #Sanmesh" },
    { src: "images/engagement-6.jpeg", caption: "Forever starts here" }
  ]
};

// Preload all album images silently so transitions never stutter
Object.values(albums).flat().forEach((item) => {
  const img = new Image();
  img.decoding = "async";
  img.src = item.src;
});

let activeAlbum = "traditional";
let activeIndex = 0;
let cardNodes = [];
let isAnimatingCard = false;

const photoStack = document.getElementById("photoStack");
const stackCounter = document.getElementById("stackCounter");

function buildAlbumCards() {
  const list = albums[activeAlbum];
  photoStack.innerHTML = "";
  cardNodes = [];

  list.forEach((item, index) => {
    const card = document.createElement("div");
    card.className = "polaroid-card";
    card.dataset.index = index;
    card.innerHTML = `
      <div class="polaroid-frame">
        <img src="${item.src}" alt="${item.caption}" decoding="async" onerror="this.style.display='none'; this.nextElementSibling.style.display='block';" />
        <span class="polaroid-placeholder" style="display:none;">Upload ${item.src}</span>
      </div>
      <p class="polaroid-caption">${item.caption}</p>
    `;
    attachCardSwipe(card);
    photoStack.appendChild(card);
    cardNodes.push(card);
  });

  updateStackLayout();
}

function updateStackLayout() {
  const total = cardNodes.length;
  stackCounter.textContent = `${activeIndex + 1} / ${total}`;

  cardNodes.forEach((card, idx) => {
    const offset = (idx - activeIndex + total) % total;
    const angle = offset === 0 ? 0 : offset % 2 === 1 ? -3.5 * Math.min(offset, 2) : 3.2 * Math.min(offset, 2);
    const scale = 1 - Math.min(offset, 3) * 0.04;
    const shiftY = Math.min(offset, 3) * 6;

    card.classList.remove("swiping-left", "swiping-right");
    card.style.zIndex = total - offset;
    card.style.opacity = offset > 3 ? 0 : 1;
    card.style.pointerEvents = offset === 0 ? "auto" : "none";
    card.style.transform = `translate3d(0, ${shiftY}px, 0) scale(${scale}) rotate(${angle}deg)`;
  });
}

function cycleCard(direction = 1) {
  if (isAnimatingCard || cardNodes.length <= 1) return;
  isAnimatingCard = true;

  const outgoingCard = cardNodes[activeIndex];
  const total = cardNodes.length;
  const nextIndex = (activeIndex + direction + total) % total;

  // Immediately promote the next card visually while the outgoing card swipes away
  outgoingCard.classList.add(direction > 0 ? "swiping-left" : "swiping-right");
  outgoingCard.style.pointerEvents = "none";

  activeIndex = nextIndex;
  stackCounter.textContent = `${activeIndex + 1} / ${total}`;

  // Move underlying cards forward immediately so there is zero pause
  cardNodes.forEach((card, idx) => {
    if (card === outgoingCard) return;
    const offset = (idx - activeIndex + total) % total;
    const angle = offset === 0 ? 0 : offset % 2 === 1 ? -3.5 * Math.min(offset, 2) : 3.2 * Math.min(offset, 2);
    const scale = 1 - Math.min(offset, 3) * 0.04;
    const shiftY = Math.min(offset, 3) * 6;
    card.style.zIndex = total - offset;
    card.style.opacity = offset > 3 ? 0 : 1;
    card.style.pointerEvents = offset === 0 ? "auto" : "none";
    card.style.transform = `translate3d(0, ${shiftY}px, 0) scale(${scale}) rotate(${angle}deg)`;
  });

  setTimeout(() => {
    // Snap outgoing card quietly to the back of the stack without recreating DOM
    outgoingCard.style.transition = "none";
    outgoingCard.classList.remove("swiping-left", "swiping-right");
    const backOffset = (Number(outgoingCard.dataset.index) - activeIndex + total) % total;
    const angle = backOffset % 2 === 1 ? -3.5 * Math.min(backOffset, 2) : 3.2 * Math.min(backOffset, 2);
    const scale = 1 - Math.min(backOffset, 3) * 0.04;
    const shiftY = Math.min(backOffset, 3) * 6;
    outgoingCard.style.zIndex = total - backOffset;
    outgoingCard.style.opacity = backOffset > 3 ? 0 : 1;
    outgoingCard.style.transform = `translate3d(0, ${shiftY}px, 0) scale(${scale}) rotate(${angle}deg)`;

    // Re-enable smooth transitions on next frame
    requestAnimationFrame(() => {
      outgoingCard.style.transition = "";
      isAnimatingCard = false;
    });
  }, 240);
}

function attachCardSwipe(card) {
  let startX = 0;
  let moved = false;

  card.addEventListener("pointerdown", (e) => {
    startX = e.clientX;
    moved = false;
  });

  card.addEventListener("pointermove", (e) => {
    if (Math.abs(e.clientX - startX) > 18) moved = true;
  });

  card.addEventListener("pointerup", (e) => {
    const diff = e.clientX - startX;
    if (!moved || Math.abs(diff) < 30) {
      cycleCard(1);
    } else {
      cycleCard(diff < 0 ? 1 : -1);
    }
  });
}

document.querySelectorAll(".album-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".album-tab").forEach((t) => {
      t.classList.remove("active");
      t.setAttribute("aria-selected", "false");
    });
    tab.classList.add("active");
    tab.setAttribute("aria-selected", "true");
    activeAlbum = tab.dataset.album;
    activeIndex = 0;
    isAnimatingCard = false;
    buildAlbumCards();
  });
});

document.getElementById("prevCardBtn").addEventListener("click", () => cycleCard(-1));
document.getElementById("nextCardBtn").addEventListener("click", () => cycleCard(1));

const lightboxModal = document.getElementById("lightboxModal");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxCaption = document.getElementById("lightboxCaption");

document.getElementById("expandCardBtn").addEventListener("click", () => {
  const current = albums[activeAlbum][activeIndex];
  lightboxImg.src = current.src;
  lightboxCaption.textContent = current.caption;
  lightboxModal.hidden = false;
});

document.getElementById("closeLightbox").addEventListener("click", () => (lightboxModal.hidden = true));
lightboxModal.addEventListener("click", (e) => {
  if (e.target === lightboxModal) lightboxModal.hidden = true;
});

buildAlbumCards();

// =========================================================
// 6. DISPOSABLE CAMERA — DIRECT UPLOAD TO GOOGLE DRIVE
// =========================================================
// EDIT: Paste your deployed Google Apps Script Web App URL below:
const DRIVE_UPLOAD_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbzNiBk-sg4VEPSICHTfwkYt8k0APwU-DC9TEci0Ow4vpTHhoAQiP1zz7CHA6E_jBwQRFw/exec";

const cameraCaptureInput = document.getElementById("cameraCaptureInput");
const galleryPickerInput = document.getElementById("galleryPickerInput");
const cameraPreviewBox = document.getElementById("cameraPreviewBox");
const cameraThumbs = document.getElementById("cameraThumbs");
const uploadPhotosBtn = document.getElementById("uploadPhotosBtn");
const cameraGuestName = document.getElementById("cameraGuestName");
const cameraStatus = document.getElementById("cameraStatus");

let selectedCameraFiles = [];

function handleCameraFiles(fileList) {
  const files = Array.from(fileList || []).filter((f) => f.type.startsWith("image/"));
  if (!files.length) return;

  selectedCameraFiles = files;
  cameraThumbs.innerHTML = "";

  files.forEach((file) => {
    const img = document.createElement("img");
    img.src = URL.createObjectURL(file);
    img.alt = "Selected wedding snapshot";
    cameraThumbs.appendChild(img);
  });

  cameraStatus.textContent = `${files.length} photo${files.length > 1 ? "s" : ""} ready to develop!`;
  cameraPreviewBox.hidden = false;
}

if (cameraCaptureInput) {
  cameraCaptureInput.addEventListener("change", (e) => handleCameraFiles(e.target.files));
}
if (galleryPickerInput) {
  galleryPickerInput.addEventListener("change", (e) => handleCameraFiles(e.target.files));
}

function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result.split(",")[1]);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

if (uploadPhotosBtn) {
  uploadPhotosBtn.addEventListener("click", async () => {
    if (!selectedCameraFiles.length) return;

    if (!DRIVE_UPLOAD_SCRIPT_URL) {
      cameraStatus.textContent =
        "Direct upload endpoint not configured yet — opening our shared Google Drive folder instead!";
      const fallbackUrl = document.getElementById("directDriveLink").href;
      window.open(fallbackUrl, "_blank", "noopener,noreferrer");
      return;
    }

    uploadPhotosBtn.disabled = true;
    const guestTag = (cameraGuestName.value.trim() || "Guest").replace(/[^a-zA-Z0-9_-]/g, "_");
    cameraStatus.textContent = "Developing & uploading your photos to our Drive...";

    try {
      for (let i = 0; i < selectedCameraFiles.length; i++) {
        const file = selectedCameraFiles[i];
        const base64 = await fileToBase64(file);
        const filename = `${guestTag}_${Date.now()}_${i + 1}.jpg`;

        await fetch(DRIVE_UPLOAD_SCRIPT_URL, {
          method: "POST",
          mode: "no-cors",
          headers: { "Content-Type": "text/plain" },
          body: JSON.stringify({
            filename,
            mimeType: file.type || "image/jpeg",
            data: base64
          })
        });
      }

      cameraStatus.textContent = "Uploaded! Thank you for capturing a memory for #Sanmesh ♥";
      selectedCameraFiles = [];
      cameraThumbs.innerHTML = "";
    } catch (err) {
      cameraStatus.textContent = "Upload paused — please try again or use the direct Drive link below.";
    } finally {
      uploadPhotosBtn.disabled = false;
    }
  });
}

// =========================================================
// 7. DRESS CODE MODAL
// =========================================================
const dressModal = document.getElementById("dressModal");
const dressModalTitle = document.getElementById("dressModalTitle");
const dressModalBody = document.getElementById("dressModalBody");

document.querySelectorAll(".dress-trigger").forEach((btn) => {
  btn.addEventListener("click", () => {
    const key = btn.dataset.eventKey;
    const info = dressDetails[currentLang][key] || dressDetails.en[key];
    dressModalTitle.textContent = info.title;
    dressModalBody.textContent = info.body;
    dressModal.hidden = false;
  });
});

document.getElementById("closeModal").addEventListener("click", () => (dressModal.hidden = true));
dressModal.addEventListener("click", (e) => {
  if (e.target === dressModal) dressModal.hidden = true;
});

// =========================================================
// 8. MUSIC TOGGLE & SHARE BUTTON
// =========================================================
const bgMusic = document.getElementById("bgMusic");

if (bgMusic) {
  bgMusic.volume = 0.5; // Gentle background volume (0.0 to 1.0)

  const startMusic = () => {
    bgMusic.play().then(() => {
      window.removeEventListener("pointerdown", startMusic);
      window.removeEventListener("touchstart", startMusic);
      window.removeEventListener("keydown", startMusic);
    }).catch(() => {
      // Browser blocked autoplay; will retry on first tap/interaction
    });
  };

  startMusic();

  window.addEventListener("pointerdown", startMusic, { passive: true });
  window.addEventListener("touchstart", startMusic, { passive: true });
  window.addEventListener("keydown", startMusic, { passive: true });
}

document.getElementById("shareBtn").addEventListener("click", async () => {
  const shareUrl =
    currentLang === "kn"
      ? `${window.location.origin}${window.location.pathname}?lang=kn`
      : window.location.href;

  const shareData = {
    title: "Sanjana & Sangamesh — ಶುಭ ವಿವಾಹ",
    text: "You're warmly invited to the wedding of Sanjana & Sangamesh! #Sanmesh",
    url: shareUrl
  };

  if (navigator.share) {
    try {
      await navigator.share(shareData);
    } catch (_) {}
  } else {
    navigator.clipboard.writeText(shareUrl);
    alert("Invitation link copied!");
  }
});

// =========================================================
// 9. INTERACTIVE RSVP (WAX SEALS + WHATSAPP)
// =========================================================
const attendanceInput = document.getElementById("attendanceValue");
document.querySelectorAll(".seal-card").forEach((card) => {
  card.addEventListener("click", () => {
    document.querySelectorAll(".seal-card").forEach((c) => c.classList.remove("active"));
    card.classList.add("active");
    attendanceInput.value = card.dataset.value;
  });
});

document.getElementById("rsvpForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("guestName").value.trim();
  const contact = document.getElementById("guestContact").value.trim();
  const guests = document.getElementById("guestsCount").value;
  const travel = document.getElementById("travelStatus").value;
  const song = document.getElementById("danceSong").value.trim();
  const note = document.getElementById("guestNote").value.trim();
  const attendance = attendanceInput.value;
  const target = document.getElementById("whatsappTarget").value;

  const events = Array.from(document.querySelectorAll('input[name="eventsAttending"]:checked')).map(
    (el) => el.value
  );

  let msg = `Namaskara! Wedding RSVP for Sanjana & Sangamesh (#Sanmesh):\n\n`;
  msg += `*Name:* ${name}\n`;
  if (contact) msg += `*Contact:* ${contact}\n`;
  msg += `*Response:* ${attendance}\n`;
  msg += `*Guests:* ${guests}\n`;
  if (events.length) msg += `*Events:* ${events.join(", ")}\n`;
  msg += `*Travel:* ${travel}\n`;
  if (song) msg += `*Dance Floor Song:* ${song}\n`;
  if (note) msg += `*Message:* ${note}\n`;

  window.open(`https://wa.me/${target}?text=${encodeURIComponent(msg)}`, "_blank");
});

// =========================================================
// 10. SCROLL FADE-IN OBSERVER
// =========================================================
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.1 }
);

// =========================================================
// 11. CLICK-TO-COPY FOOTER HASHTAG (#Sanmesh)
// =========================================================
const copyHashtagBtn = document.getElementById("copyHashtagBtn");
const hashtagLabel = document.getElementById("hashtagLabel");

if (copyHashtagBtn && hashtagLabel) {
  copyHashtagBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText("#Sanmesh");
      copyHashtagBtn.classList.add("copied");
      hashtagLabel.textContent = "Copied #Sanmesh ✓";
      setTimeout(() => {
        copyHashtagBtn.classList.remove("copied");
        hashtagLabel.textContent = "#Sanmesh";
      }, 2000);
    } catch (_) {
      alert("Wedding Hashtag: #Sanmesh");
    }
  });
}

document.querySelectorAll(".fade-in").forEach((el) => observer.observe(el));
