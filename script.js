// =========================================================
// 1. TRANSLATIONS (ENGLISH & KANNADA)
// =========================================================
const translations = {
  en: {
    nav_events: "Events",
    nav_story: "Our Story",
    nav_gallery: "Pre-Wedding",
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
    lbl_attire: "Attire",
    btn_dress: "Show Me the Dress Code",
    btn_loc: "Show Me the Location",
    btn_loc_tbd: "Location Link — To Be Shared",
    ev1_date: "Tuesday, 09 February 2027 • Morning",
    ev1_title: "Bale Shastra",
    ev1_desc: "An auspicious morning of green glass bangles, blessings, and cherished family traditions.",
    ev1_time: "10:00 AM",
    ev1_venue: "Sangamesh's Home",
    ev1_attire: "Ilkal Sarees (Ladies) • Optional (Gents)",
    ev1_note: "Celebrate the charm of North Karnataka weaves and warm morning rituals.",
    ev2_date: "Tuesday, 09 February 2027 • Evening",
    ev2_title: "Mehendi",
    ev2_desc: "Henna patterns, laughter, music, and an evening filled with colour and stories.",
    ev2_time: "5:30 PM onwards",
    ev2_venue: "Sangamesh's Home",
    ev2_attire: "Anything other than Green",
    ev2_note: "Come ready for intricate henna, folk tunes, and festive cheer.",
    ev3_date: "Wednesday, 10 February 2027",
    ev3_title: "Haldi",
    ev3_desc: "A golden splash of turmeric, marigold petals, and joyful blessings under the evening sky.",
    ev3_time: "5:30 PM onwards",
    ev3_venue: "To be announced",
    ev3_attire: "Shades of Yellow (for Guests)",
    ev3_note: "Come dressed in yellow and ready to be drenched in turmeric and laughter.",
    ev4_date: "Friday, 12 February 2027 • Main Ceremony",
    ev4_title: "Muhurtham",
    ev4_desc: "The sacred morning hour when two souls and two families unite in traditional splendour.",
    ev4_time: "9:23 AM",
    ev4_venue: "Babalad Math",
    ev4_attire: "Traditional Indian Attire",
    ev4_note: "Your blessings at the auspicious Muhurtham hour mean the world to us.",
    ev5_date: "Friday, 12 February 2027",
    ev5_title: "The Wedding Celebration",
    ev5_desc: "A hearty wedding feast, warm conversations, and celebrations with everyone we love.",
    ev5_time: "12:30 PM onwards",
    ev5_venue: "Babalad Math",
    ev5_attire: "Optional",
    ev5_note: "Join us for lunch, photos, and heartfelt toasts right after the ceremony.",
    ev6_date: "Sunday, 14 February 2027 • Bengaluru",
    ev6_title: "Evening Soirée",
    ev6_desc: "An enchanting Valentine's evening reception in Bengaluru with music, dinner, and celebration.",
    ev6_time: "6:30 PM onwards",
    ev6_venue: "Sapthapadi Palace",
    ev6_attire: "Optional",
    ev6_note: "Bring your best smile and your favourite dance-floor energy.",
    travel_eyebrow: "For Our Outstation Guests",
    travel_heading: "Travel & Train Booking Note",
    travel_copy:
      "Since Indian Railways opens ticket reservations 60 days in advance, we recommend booking early for a smooth journey to Kalaburagi.",
    travel_early_lbl: "Attending Haldi & Mehendi",
    travel_early_date: "Book by 10 December 2026",
    travel_main_lbl: "Attending Muhurtham & Wedding Only",
    travel_main_date: "Book by 13 December 2026",
    travel_sub:
      "Please share your travel plans in the RSVP below so we can arrange your stay and local transfers comfortably.",
    travel_cta: "Confirm Attendance & Travel in RSVP ↓",
    story_eyebrow: "How We Met & Grown Together",
    story_heading: "Our Love Story & Memories",
    story_lead_quote: "\"It started with a simple hello, and somehow grew into our whole world.\"",
    ch1_tab: "A Simple Hello",
    ch2_tab: "Endless Hours, Trips & Birthdays",
    ch3_tab: "Two Families, One Heart",
    gallery_eyebrow: "Captured Moments",
    gallery_heading: "Pre-Wedding Chronicles",
    gallery_sub: "Two moods, one love — swipe or tap through our pre-wedding shoots",
    album_traditional: "Traditional",
    album_pottery: "Pottery Studio",
    rsvp_intro: "Kindly let us know which celebrations you will be gracing with your presence.",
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
    modal_eyebrow: "Attire Inspiration",
    footer_note:
      "More than anything, we are grateful for the love and warmth you bring into our lives. Having you with us will make our day truly complete."
  },
  kn: {
    nav_events: "ಕಾರ್ಯಕ್ರಮಗಳು",
    nav_story: "ನಮ್ಮ ಕಥೆ",
    nav_gallery: "ಪ್ರೀ-ವೆಡ್ಡಿಂಗ್",
    nav_rsvp: "ಆಮಂತ್ರಣ ಉತ್ತರ",
    nav_share: "ಆಮಂತ್ರಣ ಹಂಚಿಕೊಳ್ಳಿ",
    groom_name: "ಸಂಗಮೇಶ್",
    bride_name: "ಸಂಜನಾ",
    hero_together: "ಕುಟುಂಬದವರ ಶುಭ ಹಾರೈಕೆಗಳೊಂದಿಗೆ",
    hero_scroll: "ನಮ್ಮ ಶುಭ ಪಯಣಕ್ಕೆ ಹೆಜ್ಜೆ ಇಡಿ",
    blessing_copy:
      "ನಮ್ಮ ಪರಮಪೂಜ್ಯ ಗುರುಗಳ, ತಂದೆ-ತಾಯಿಯರ ಹಾಗೂ ಹಿರಿಯರ ಆಶೀರ್ವಾದಗಳೊಂದಿಗೆ, ಈ ಶುಭ ವಿವಾಹ ಮಹೋತ್ಸವಕ್ಕೆ ನಿಮ್ಮನ್ನು ಪ್ರೀತಿಯಿಂದ ಆಹ್ವಾನಿಸುತ್ತಿದ್ದೇವೆ",
    son_of: "ಸುಪುತ್ರ",
    daughter_of: "ಸುಪುತ್ರಿ",
    groom_parents: "ಶ್ರೀಮತಿ ವಿದ್ಯಾವತಿ ಮತ್ತು ಶ್ರೀ ನಾಗರಾಜ್ ಐನಾಪುರ್",
    bride_parents: "ಶ್ರೀಮತಿ ಸುಜಾತ ಎಲ್ ಮತ್ತು ಶ್ರೀ ಶಿವಕುಮಾರ್ ಕೆ.ಜಿ",
    save_date_eyebrow: "ದಿನಾಂಕ ನೆನಪಿಡಿ",
    scratch_heading: "ವಿವಾಹದ ದಿನಾಂಕ ತಿಳಿಯಲು ಇಲ್ಲಿ ಉಜ್ಜಿ",
    scratch_hint: "ಕೆಳಗಿನ ಗುಲಾಬಿ-ಚಿನ್ನದ ಪದರವನ್ನು ಬೆರಳಿನಿಂದ ಉಜ್ಜಿ",
    reveal_day: "ಶುಕ್ರವಾರ",
    reveal_date: "12 ಫೆಬ್ರವರಿ 2027",
    reveal_time: "ಮುಹೂರ್ತ: ಬೆಳಿಗ್ಗೆ 9:23 ಕ್ಕೆ",
    reveal_venue: "ಬಬಲಾದ್ ಮಠ, ಕಲಬುರಗಿ",
    reveal_tap: "ಅಥವಾ ಇಲ್ಲಿ ಒತ್ತಿ ನೋಡಿ",
    cd_days: "ದಿನಗಳು",
    cd_hours: "ಗಂಟೆಗಳು",
    cd_mins: "ನಿಮಿಷಗಳು",
    cd_secs: "ಸೆಕೆಂಡುಗಳು",
    save_calendar: "+ ಗೂಗಲ್ ಕ್ಯಾಲೆಂಡರ್‌ನಲ್ಲಿ ಉಳಿಸಿ",
    events_eyebrow: "ಶುಭ ಸಮಾರಂಭಗಳು",
    events_heading: "ವಿವಾಹ ಕಾರ್ಯಕ್ರಮಗಳು",
    events_sub: "ಕಲಬುರಗಿಯಿಂದ ಬೆಂಗಳೂರಿನವರೆಗೆ ಆರು ಸಡಗರದ ಸಂಭ್ರಮಗಳು",
    lbl_time: "ಸಮಯ",
    lbl_venue: "ಸ್ಥಳ",
    lbl_attire: "ಉಡುಗೆ",
    btn_dress: "ಉಡುಗೆ ಸೂಚನೆ ನೋಡಿ",
    btn_loc: "ಸ್ಥಳದ ನಕ್ಷೆ ನೋಡಿ",
    btn_loc_tbd: "ಸ್ಥಳದ ಲಿಂಕ್ ಶೀಘ್ರದಲ್ಲೇ ಹಂಚಲಾಗುವುದು",
    ev1_date: "ಮಂಗಳವಾರ, 09 ಫೆಬ್ರವರಿ 2027 • ಬೆಳಿಗ್ಗೆ",
    ev1_title: "ಬಳೆ ಶಾಸ್ತ್ರ",
    ev1_desc: "ಹಸಿರು ಗಾಜಿನ ಬಳೆಗಳು, ಹಿರಿಯರ ಆಶೀರ್ವಾದ ಮತ್ತು ಮಂಗಳಕರ ಕುಟುಂಬ ಸಂಪ್ರದಾಯದ ಶುಭ ಮುಂಜಾವು.",
    ev1_time: "ಬೆಳಿಗ್ಗೆ 10:00 ಕ್ಕೆ",
    ev1_venue: "ಸಂಗಮೇಶ್ ಅವರ ನಿವಾಸ",
    ev1_attire: "ಇಳಕಲ್ ಸೀರೆ (ಮಹಿಳೆಯರಿಗೆ) • ಐಚ್ಛಿಕ (ಪುರುಷರಿಗೆ)",
    ev1_note: "ಉತ್ತರ ಕರ್ನಾಟಕದ ಸಾಂಪ್ರದಾಯಿಕ ಸೊಬಗು ಮತ್ತು ಶುಭ ಶಾಸ್ತ್ರಗಳಲ್ಲಿ ಪಾಲ್ಗೊಳ್ಳಿ.",
    ev2_date: "ಮಂಗಳವಾರ, 09 ಫೆಬ್ರವರಿ 2027 • ಸಂಜೆ",
    ev2_title: "ಮೆಹಂದಿ",
    ev2_desc: "ಮದರಂಗಿ ರಂಗು, ಹಾಡು, ನಗು ಮತ್ತು ಸಂತಸದ ಸಂಜೆಯ ಸಂಭ್ರಮ.",
    ev2_time: "ಸಂಜೆ 5:30 ರಿಂದ",
    ev2_venue: "ಸಂಗಮೇಶ್ ಅವರ ನಿವಾಸ",
    ev2_attire: "ಹಸಿರು ಹೊರತುಪಡಿಸಿ ಯಾವುದೇ ಬಣ್ಣದ ಉಡುಗೆ",
    ev2_note: "ಸಂಗೀತ, ಮೆಹಂದಿ ಮತ್ತು ಸಂಭ್ರಮದ ಸಂಜೆಗೆ ಸಿದ್ಧರಾಗಿ ಬನ್ನಿ.",
    ev3_date: "ಬುಧವಾರ, 10 ಫೆಬ್ರವರಿ 2027",
    ev3_title: "ಹಳದಿ",
    ev3_desc: "ಅರಿಶಿನದ ಶುಭ ಲೇಪನ, ಚೆಂಡು ಹೂವುಗಳ ಸೊಬಗು ಮತ್ತು ಆಶೀರ್ವಾದಗಳ ಸಂಭ್ರಮ.",
    ev3_time: "ಸಂಜೆ 5:30 ರಿಂದ",
    ev3_venue: "ಸ್ಥಳ ಶೀಘ್ರದಲ್ಲೇ ತಿಳಿಸಲಾಗುವುದು",
    ev3_attire: "ಹಳದಿ ಬಣ್ಣದ ಉಡುಗೆ",
    ev3_note: "ಹಳದಿ ಉಡುಗೆಯಲ್ಲಿ ಬಂದು ಅರಿಶಿನದ ಸಂಭ್ರಮದಲ್ಲಿ ಭಾಗಿಯಾಗಿ.",
    ev4_date: "ಶುಕ್ರವಾರ, 12 ಫೆಬ್ರವರಿ 2027 • ಶುಭ ಮುಹೂರ್ತ",
    ev4_title: "ಮುಹೂರ್ತ",
    ev4_desc: "ಎರಡು ಹೃದಯಗಳು ಮತ್ತು ಎರಡು ಕುಟುಂಬಗಳು ಒಂದಾಗುವ ಪವಿತ್ರ ಶುಭ ಘಳಿಗೆ.",
    ev4_time: "ಬೆಳಿಗ್ಗೆ 9:23 ಕ್ಕೆ",
    ev4_venue: "ಬಬಲಾದ್ ಮಠ",
    ev4_attire: "ಸಾಂಪ್ರದಾಯಿಕ ಭಾರತೀಯ ಉಡುಗೆ",
    ev4_note: "ಶುಭ ಮುಹೂರ್ತದ ಸಮಯದಲ್ಲಿ ನಿಮ್ಮ ಆಶೀರ್ವಾದ ನಮಗೆ ಅತ್ಯಮೂಲ್ಯ.",
    ev5_date: "ಶುಕ್ರವಾರ, 12 ಫೆಬ್ರವರಿ 2027",
    ev5_title: "ವಿವಾಹ ಮಹೋತ್ಸವ",
    ev5_desc: "ಪ್ರೀತಿಪಾತ್ರರೊಂದಿಗೆ ಭೋಜನ, ಮಾತುಕತೆ ಮತ್ತು ವಿವಾಹ ಸಂಭ್ರಮ.",
    ev5_time: "ಮಧ್ಯಾಹ್ನ 12:30 ರಿಂದ",
    ev5_venue: "ಬಬಲಾದ್ ಮಠ",
    ev5_attire: "ಐಚ್ಛಿಕ",
    ev5_note: "ಮುಹೂರ್ತದ ನಂತರ ಭೋಜನ ಮತ್ತು ಸಂಭ್ರಮದಲ್ಲಿ ನಮ್ಮೊಂದಿಗೆ ಪಾಲ್ಗೊಳ್ಳಿ.",
    ev6_date: "ಭಾನುವಾರ, 14 ಫೆಬ್ರವರಿ 2027 • ಬೆಂಗಳೂರು",
    ev6_title: "ಸಂಜೆಯ ಸಂಭ್ರಮ (ಆರತಕ್ಷತೆ)",
    ev6_desc: "ಬೆಂಗಳೂರಿನಲ್ಲಿ ಸಂಗೀತ, ಭೋಜನ ಮತ್ತು ಸಡಗರದ ಸಂಜೆಯ ಆರತಕ್ಷತೆ.",
    ev6_time: "ಸಂಜೆ 6:30 ರಿಂದ",
    ev6_venue: "ಸಪ್ತಪದಿ ಪ್ಯಾಲೇಸ್",
    ev6_attire: "ಐಚ್ಛಿಕ",
    ev6_note: "ನಿಮ್ಮ ಪ್ರೀತಿಯ ಹಾರೈಕೆ ಮತ್ತು ನಗುವಿನೊಂದಿಗೆ ಸಂಭ್ರಮಕ್ಕೆ ಬನ್ನಿ.",
    travel_eyebrow: "ಹೊರಊರಿನ ಅತಿಥಿಗಳಿಗಾಗಿ",
    travel_heading: "ಪ್ರಯಾಣ ಮತ್ತು ರೈಲು ಬುಕಿಂಗ್ ಸೂಚನೆ",
    travel_copy:
      "ಭಾರತೀಯ ರೈಲ್ವೆ 60 ದಿನಗಳ ಮುಂಚಿತವಾಗಿ ಟಿಕೆಟ್ ಕಾಯ್ದಿರಿಸುವಿಕೆಯನ್ನು ತೆರೆಯುವುದರಿಂದ, ಕಲಬುರಗಿ ಪ್ರಯಾಣಕ್ಕಾಗಿ ಮುಂಚಿತವಾಗಿ ಬುಕ್ ಮಾಡಲು ವಿನಂತಿ.",
    travel_early_lbl: "ಹಳದಿ ಮತ್ತು ಮೆಹಂದಿಗೆ ಆಗಮಿಸುವವರು",
    travel_early_date: "10 ಡಿಸೆಂಬರ್ 2026 ರೊಳಗೆ ಬುಕ್ ಮಾಡಿ",
    travel_main_lbl: "ಮುಹೂರ್ತ ಮತ್ತು ವಿವಾಹಕ್ಕೆ ಮಾತ್ರ ಆಗಮಿಸುವವರು",
    travel_main_date: "13 ಡಿಸೆಂಬರ್ 2026 ರೊಳಗೆ ಬುಕ್ ಮಾಡಿ",
    travel_sub:
      "ನಿಮ್ಮ ವಸತಿ ಮತ್ತು ಸ್ಥಳೀಯ ಪ್ರಯಾಣದ ವ್ಯವಸ್ಥೆಗಾಗಿ ಕೆಳಗಿನ RSVP ಯಲ್ಲಿ ನಿಮ್ಮ ಪ್ರಯಾಣದ ವಿವರಗಳನ್ನು ತಿಳಿಸಿ.",
    travel_cta: "RSVP ಯಲ್ಲಿ ಹಾಜರಾತಿ ಮತ್ತು ಪ್ರಯಾಣ ಖಚಿತಪಡಿಸಿ ↓",
    story_eyebrow: "ನಮ್ಮ ಭೇಟಿ ಮತ್ತು ಬೆಳೆದ ಬಂಧ",
    story_heading: "ನಮ್ಮ ಪ್ರೀತಿಯ ಕಥೆ ಮತ್ತು ನೆನಪುಗಳು",
    story_lead_quote: "\"ಒಂದು ಸರಳ 'ಹಲೋ' ದಿಂದ ಶುರುವಾದ ಪಯಣ, ಹೇಗೋ ನಮ್ಮ ಇಡೀ ಜಗತ್ತಾಗಿ ಬೆಳೆಯಿತು.\"",
    ch1_tab: "ಮೊದಲ ಮಾತು",
    ch2_tab: "ಪ್ರವಾಸಗಳು, ಹುಟ್ಟುಹಬ್ಬ ಮತ್ತು ಜೊತೆಯ ಪಯಣ",
    ch3_tab: "ಎರಡು ಕುಟುಂಬ, ಒಂದು ಮನಸ್ಸು",
    gallery_eyebrow: "ಮಧುರ ಕ್ಷಣಗಳು",
    gallery_heading: "ಪ್ರೀ-ವೆಡ್ಡಿಂಗ್ ನೆನಪುಗಳು",
    gallery_sub: "ಎರಡು ಸುಂದರ ಶೈಲಿಗಳು, ಒಂದೇ ಪ್ರೀತಿ — ಫೋಟೋಗಳನ್ನು ಸರಿಸಿ ನೋಡಿ",
    album_traditional: "ಸಾಂಪ್ರದಾಯಿಕ",
    album_pottery: "ಪಾಟರಿ ಸ್ಟುಡಿಯೋ",
    rsvp_intro: "ನೀವು ಯಾವ ಕಾರ್ಯಕ್ರಮಗಳಿಗೆ ಆಗಮಿಸುವಿರಿ ಎಂದು ತಿಳಿಸಿ.",
    rsvp_who: "ನಿಮ್ಮ ಹೆಸರು *",
    rsvp_contact: "ಇಮೇಲ್ ಅಥವಾ ಫೋನ್",
    rsvp_guests: "ಅತಿಥಿಗಳ ಸಂಖ್ಯೆ",
    rsvp_which: "ಯಾವ ಕಾರ್ಯಕ್ರಮಗಳಿಗೆ ಆಗಮಿಸುವಿರಿ?",
    tile_ev1_date: "ಮಂಗಳವಾರ, 9 ಫೆಬ್ರವರಿ (ಬೆಳಿಗ್ಗೆ)",
    tile_ev2_date: "ಮಂಗಳವಾರ, 9 ಫೆಬ್ರವರಿ (ಸಂಜೆ)",
    tile_ev3_date: "ಬುಧವಾರ, 10 ಫೆಬ್ರವರಿ",
    tile_ev4_title: "ಮುಹೂರ್ತ ಮತ್ತು ವಿವಾಹ",
    tile_ev4_date: "ಶುಕ್ರವಾರ, 12 ಫೆಬ್ರವರಿ",
    tile_ev6_date: "ಭಾನುವಾರ, 14 ಫೆಬ್ರವರಿ • ಬೆಂಗಳೂರು",
    rsvp_travel: "ಹೊರಊರಿನ ಪ್ರಯಾಣ / ರೈಲು ಬುಕಿಂಗ್",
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
    footer_note:
      "ಎಲ್ಲದಕ್ಕಿಂತ ಹೆಚ್ಚಾಗಿ, ನೀವು ನಮ್ಮ ಜೀವನದಲ್ಲಿ ತುಂಬಿರುವ ಪ್ರೀತಿ ಮತ್ತು ಆತ್ಮೀಯತೆಗೆ ನಾವು ಮನದುಂಬಿ ಕೃತಜ್ಞರಾಗಿದ್ದೇವೆ. ನಿಮ್ಮ ಉಪಸ್ಥಿತಿಯೇ ನಮ್ಮ ಈ ಶುಭ ದಿನವನ್ನು ನಿಜವಾಗಿಯೂ ಪರಿಪೂರ್ಣಗೊಳಿಸುತ್ತದೆ."
  }
};

// =========================================================
// 2. OUR LOVE STORY CHAPTERS DATA (ENGLISH & KANNADA)
// =========================================================
const storyChapters = [
  {
    eyebrow: { en: "2020 • HOW IT BEGAN", kn: "೨೦೨೦ • ಮಧುರ ಆರಂಭ" },
    title: { en: "A Simple Hello", kn: "ಮೊದಲ ಮಾತು" },
    body: {
      en: "In the quiet, uncertain days of a world on pause, two classmates found an unexpected connection. A simple hello turned into endless conversations, laughter-filled video calls, and hours that never seemed enough.",
      kn: "ಜಗತ್ತೇ ನಿಂತಿದ್ದ ಆ ಮೌನದ ದಿನಗಳಲ್ಲಿ, ಇಬ್ಬರು ಸಹಪಾಠಿಗಳ ನಡುವೆ ಅನಿರೀಕ್ಷಿತ ಬಂಧವೊಂದು ಚಿಗುರಿತು. ಒಂದು ಸರಳ 'ಹಲೋ' ಕೊನೆಯಿಲ್ಲದ ಹರಟೆ, ನಗುವಿನ ವಿಡಿಯೋ ಕರೆಗಳು ಮತ್ತು ಸಾಲದೆನಿಸುವಷ್ಟು ಸುಂದರ ಕ್ಷಣಗಳಾಗಿ ಬದಲಾಯಿತು."
    },
    quote: {
      en: "\"It started with a simple hello, and somehow grew into our whole world.\"",
      kn: "\"ಒಂದು ಸರಳ 'ಹಲೋ' ದಿಂದ ಶುರುವಾದ ಪಯಣ, ಹೇಗೋ ನಮ್ಮ ಇಡೀ ಜಗತ್ತಾಗಿ ಬೆಳೆಯಿತು.\""
    },
    photos: [
      { src: "images/our_story_pics/chapter_1/early_moments_1.jpg", caption: "Where a simple hello began" },
      { src: "images/our_story_pics/chapter_1/early_moments_2.jpg", caption: "Hours that never seemed enough" },
      { src: "images/our_story_pics/chapter_1/early_moments_3.jpg", caption: "Laughter-filled days & calls" },
      { src: "images/our_story_pics/chapter_1/early_moments_4.jpg", caption: "Two classmates, one spark" },
      { src: "images/our_story_pics/chapter_1/early_moments_5.jpg", caption: "The quiet days that brought us close" },
      { src: "images/our_story_pics/chapter_1/early_moments_6.jpg", caption: "Early smiles & endless talks" },
      { src: "images/our_story_pics/chapter_1/early_moments_7.jpg", caption: "Friendship turning into forever" }
    ]
  },
  {
    eyebrow: { en: "GROWING TOGETHER", kn: "ಜೊತೆಯ ಪಯಣ" },
    title: { en: "Endless Hours, Trips & Birthdays", kn: "ಪ್ರವಾಸಗಳು, ಹುಟ್ಟುಹಬ್ಬ ಮತ್ತು ಜೊತೆಯ ಪಯಣ" },
    body: {
      en: "What started as a beautiful friendship slowly blossomed into something deeper, until two hearts found a home in each other. Through spontaneous trips, quiet getaways, shared birthdays, and endless times spent together, every season brought us closer—and we discovered that love is about choosing each other, every single day.",
      kn: "ಸುಂದರ ಸ್ನೇಹವಾಗಿ ಶುರುವಾದ ನಮ್ಮ ಪಯಣ, ನಿಧಾನವಾಗಿ ಆಳವಾದ ಪ್ರೀತಿಯಾಗಿ ಅರಳಿ, ಎರಡು ಹೃದಯಗಳು ಒಂದನ್ನೊಂದು ತಮ್ಮ ಮನೆಯಾಗಿಸಿಕೊಂಡವು. ಜೊತೆಯಾಗಿ ಮಾಡಿದ ಪ್ರವಾಸಗಳು, ಸಡಗರದ ಹುಟ್ಟುಹಬ್ಬಗಳು ಮತ್ತು ಒಟ್ಟಿಗೆ ಕಳೆದ ಕೊನೆಯಿಲ್ಲದ ಕ್ಷಣಗಳಲ್ಲಿ ನಮ್ಮ ಬಂಧ ಮತ್ತಷ್ಟು ಗಟ್ಟಿಯಾಯಿತು—ಪ್ರೀತಿ ಎಂದರೆ ಪ್ರತಿದಿನವೂ ಒಬ್ಬರನ್ನೊಬ್ಬರು ಪ್ರೀತಿಯಿಂದ ಆಯ್ಕೆ ಮಾಡಿಕೊಳ್ಳುವುದು ಎಂಬುದನ್ನು ನಾವು ಕಂಡುಕೊಂಡೆವು."
    },
    quote: {
      en: "\"Love is about choosing each other, every single day.\"",
      kn: "\"ಪ್ರೀತಿ ಎಂದರೆ ಪ್ರತಿದಿನವೂ ಒಬ್ಬರನ್ನೊಬ್ಬರು ಪ್ರೀತಿಯಿಂದ ಆಯ್ಕೆ ಮಾಡಿಕೊಳ್ಳುವುದು.\""
    },
    photos: [
      { src: "images/our_story_pics/chapter_2/birthday_1.jpg", caption: "Shared birthdays & sweet surprises" },
      { src: "images/our_story_pics/chapter_2/trip_1.jpg", caption: "Spontaneous trips & open roads" },
      { src: "images/our_story_pics/chapter_2/birthday_2.jpg", caption: "Celebrating another year together" },
      { src: "images/our_story_pics/chapter_2/trip_2.jpg", caption: "Quiet getaways, loud laughs" },
      { src: "images/our_story_pics/chapter_2/trip_3.jpg", caption: "Every season brought us closer" },
      { src: "images/our_story_pics/chapter_2/birthday_4.jpg", caption: "Making every milestone ours" },
      { src: "images/our_story_pics/chapter_2/trip_4.jpg", caption: "Finding home in each other" },
      { src: "images/our_story_pics/chapter_2/trip_5.jpg", caption: "Collecting moments across miles" },
      { src: "images/our_story_pics/chapter_2/trip_6.jpg", caption: "Choosing each other every single day" }
    ]
  },
  {
    eyebrow: { en: "BLESSINGS & UNION", kn: "ಕುಟುಂಬದ ಆಶೀರ್ವಾದ" },
    title: { en: "Two Families, One Heart", kn: "ಎರಡು ಕುಟುಂಬ, ಒಂದು ಮನಸ್ಸು" },
    body: {
      en: "As the years passed and our lives took shape, it was time to bring our worlds together. Two families, two cultures, and countless blessings came together with warmth and open arms to celebrate what we had always known in our hearts.",
      kn: "ವರ್ಷಗಳು ಕಳೆದಂತೆ ನಮ್ಮ ಕನಸುಗಳು ದೊಡ್ಡದಾದವು, ಬದುಕು ಹೊಸ ರೂಪ ಪಡೆಯಿತು ಮತ್ತು ನಮ್ಮಿಬ್ಬರ ಜಗತ್ತನ್ನು ಒಂದುಗೂಡಿಸುವ ಸಮಯ ಬಂದಿತು. ಎರಡು ಕುಟುಂಬಗಳು, ಎರಡು ಸಂಸ್ಕೃತಿಗಳು ಮತ್ತು ಹಿರಿಯರ ಆಶೀರ್ವಾದಗಳು ಒಂದಾಗಿ ನಮ್ಮ ಮನದ ಮಾತನ್ನು ಹೃತ್ಪೂರ್ವಕವಾಗಿ ಒಪ್ಪಿ ಸಂಭ್ರಮಿಸಿದವು."
    },
    quote: {
      en: "\"Two families, two cultures, and countless blessings.\"",
      kn: "\"ಎರಡು ಕುಟುಂಬಗಳು, ಎರಡು ಸಂಸ್ಕೃತಿಗಳು ಮತ್ತು ಹಿರಿಯರ ಆಶೀರ್ವಾದಗಳು.\""
    },
    photos: [
      { src: "images/our_story_pics/chapter_3/family_first_meet_1.jpg", caption: "When our worlds first came together" },
      { src: "images/our_story_pics/chapter_3/engagement_1.jpeg", caption: "The ring & the promise" },
      { src: "images/our_story_pics/chapter_3/family_first_meet_2.jpg", caption: "Warmth, smiles & open arms" },
      { src: "images/our_story_pics/chapter_3/engagement_2.jpeg", caption: "Blessed by both families" },
      { src: "images/our_story_pics/chapter_3/family_first_meet_3.jpg", caption: "Two families, one heart" },
      { src: "images/our_story_pics/chapter_3/engagement_3.jpeg", caption: "Celebrating what our hearts always knew" },
      { src: "images/our_story_pics/chapter_3/engagement_4.jpeg", caption: "A joyful new beginning" }
    ]
  }
];

// =========================================================
// 3. ATTIRE INSPIRATION PHOTOS PER EVENT
// Upload your outfit pics to images/attire/ with these names
// =========================================================
const attireInspiration = {
  ev1: {
    title: { en: "Bale Shastra — Attire", kn: "ಬಳೆ ಶಾಸ್ತ್ರ — ಉಡುಗೆ" },
    images: [
      { src: "images/attire/bale-ladies.jpg", label: "Ilkal Sarees (Ladies)" },
      { src: "images/attire/bale-gents.jpg", label: "Traditional / Optional (Gents)" }
    ]
  },
  ev2: {
    title: { en: "Mehendi — Attire", kn: "ಮೆಹಂದಿ — ಉಡುಗೆ" },
    images: [
      { src: "images/attire/mehendi-ladies.jpg", label: "Vibrant Hues (Non-Green)" },
      { src: "images/attire/mehendi-gents.jpg", label: "Festive Kurtas (Non-Green)" }
    ]
  },
  ev3: {
    title: { en: "Haldi — Attire", kn: "ಹಳದಿ — ಉಡುಗೆ" },
    images: [
      { src: "images/attire/haldi-ladies.jpg", label: "Shades of Yellow (Ladies)" },
      { src: "images/attire/haldi-gents.jpg", label: "Shades of Yellow (Gents)" }
    ]
  },
  ev4: {
    title: { en: "Muhurtham — Attire", kn: "ಮುಹೂರ್ತ — ಉಡುಗೆ" },
    images: [
      { src: "images/attire/muhurtham-ladies.jpg", label: "Traditional Silk Sarees" },
      { src: "images/attire/muhurtham-gents.jpg", label: "Traditional Indian Wear" }
    ]
  },
  ev5: {
    title: { en: "Wedding Celebration — Attire", kn: "ವಿವಾಹ ಮಹೋತ್ಸವ — ಉಡುಗೆ" },
    images: [
      { src: "images/attire/celebration-1.jpg", label: "Festive & Comfortable" },
      { src: "images/attire/celebration-2.jpg", label: "Traditional / Optional" }
    ]
  },
  ev6: {
    title: { en: "Evening Soirée — Attire", kn: "ಸಂಜೆಯ ಸಂಭ್ರಮ — ಉಡುಗೆ" },
    images: [
      { src: "images/attire/reception-ladies.jpg", label: "Evening Festive / Cocktail" },
      { src: "images/attire/reception-gents.jpg", label: "Formal / Indo-Western" }
    ]
  }
};

let currentLang = new URLSearchParams(window.location.search).get("lang") === "kn" ? "kn" : "en";
let activeStoryChapter = 0;
let activeStoryPhotoIdx = 0;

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

  renderStorybook();
}

document.querySelectorAll(".lang-btn").forEach((btn) => {
  btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
});

// =========================================================
// 4. ENVELOPE OPEN INVITATION (SLOWER) + MUSIC AUTO-START
// =========================================================
const bgMusic = document.getElementById("bgMusic");
const musicToggle = document.getElementById("musicToggle");
const inviteCover = document.getElementById("inviteCover");
const openInviteBtn = document.getElementById("openInviteBtn");
let isPlaying = false;

function setMusicState(playing) {
  isPlaying = playing;
  if (musicToggle) {
    musicToggle.classList.toggle("playing", playing);
  }
}

if (inviteCover && openInviteBtn) {
  document.body.classList.add("cover-open");

  openInviteBtn.addEventListener("click", () => {
    if (bgMusic) {
      bgMusic.volume = 0.5;
      bgMusic.play().then(() => setMusicState(true)).catch(() => {});
    }

    inviteCover.classList.add("opening");
    document.body.classList.remove("cover-open");

    setTimeout(() => {
      inviteCover.style.display = "none";
    }, 1750);
  });
}

if (musicToggle && bgMusic) {
  musicToggle.addEventListener("click", () => {
    if (!isPlaying) {
      bgMusic.volume = 0.5;
      bgMusic.play().then(() => setMusicState(true)).catch(() => {
        alert("Upload your flute track to audio/flute.mp3 to enable background music.");
      });
    } else {
      bgMusic.pause();
      setMusicState(false);
    }
  });
}

// =========================================================
// 5. FALLING HERO GLITTER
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
// 6. SCRATCH CARD + FLOWER CONFETTI BURST
// =========================================================
const scratchCanvas = document.getElementById("scratchCanvas");
const revealFallbackBtn = document.getElementById("revealFallbackBtn");
let hasRevealed = false;

function launchFlowerConfetti() {
  const container = document.getElementById("petalContainer");
  const flowerColors = [
    { petal: "#732C3F", center: "#F6D58E" },
    { petal: "#BD846D", center: "#FFF8EF" },
    { petal: "#E6B8B8", center: "#BD846D" },
    { petal: "#E8C05A", center: "#732C3F" },
    { petal: "#FFFFFF", center: "#E8C05A" },
    { petal: "#8CA087", center: "#FFF8EF" }
  ];

  for (let i = 0; i < 42; i++) {
    const color = flowerColors[Math.floor(Math.random() * flowerColors.length)];
    const size = Math.floor(Math.random() * 14) + 16;
    const wrapper = document.createElement("div");
    wrapper.className = "flower-confetti";
    wrapper.style.left = `${Math.random() * 98}vw`;
    wrapper.style.width = `${size}px`;
    wrapper.style.height = `${size}px`;
    wrapper.style.setProperty("--sway", `${(Math.random() - 0.5) * 90}px`);
    wrapper.style.animationDuration = `${Math.random() * 2.4 + 3.2}s`;
    wrapper.style.animationDelay = `${Math.random() * 0.9}s`;

    wrapper.innerHTML = `
      <svg viewBox="0 0 32 32" width="${size}" height="${size}" fill="none">
        <ellipse cx="16" cy="7.5" rx="4.2" ry="6.2" fill="${color.petal}" opacity="0.92"/>
        <ellipse cx="16" cy="24.5" rx="4.2" ry="6.2" fill="${color.petal}" opacity="0.92"/>
        <ellipse cx="7.5" cy="16" rx="6.2" ry="4.2" fill="${color.petal}" opacity="0.92"/>
        <ellipse cx="24.5" cy="16" rx="6.2" ry="4.2" fill="${color.petal}" opacity="0.92"/>
        <ellipse cx="10" cy="10" rx="4" ry="5.5" transform="rotate(-45 10 10)" fill="${color.petal}" opacity="0.82"/>
        <ellipse cx="22" cy="22" rx="4" ry="5.5" transform="rotate(-45 22 22)" fill="${color.petal}" opacity="0.82"/>
        <circle cx="16" cy="16" r="3.6" fill="${color.center}"/>
      </svg>
    `;

    container.appendChild(wrapper);
    setTimeout(() => wrapper.remove(), 6800);
  }
}

function completeScratchReveal() {
  if (hasRevealed) return;
  hasRevealed = true;
  scratchCanvas.classList.add("revealed");
  if (revealFallbackBtn) revealFallbackBtn.style.display = "none";
  launchFlowerConfetti();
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

  sCtx.fillStyle = "rgba(255, 248, 239, 0.9)";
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
// 7. LIVE COUNTDOWN TIMER (12 FEB 2027, 9:23 AM IST)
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
// 8. REUSABLE POLAROID STACK HELPER
// =========================================================
const lightboxModal = document.getElementById("lightboxModal");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxCaption = document.getElementById("lightboxCaption");

function openLightbox(item) {
  if (!item) return;
  lightboxImg.src = item.src;
  lightboxCaption.textContent = item.caption || "";
  lightboxModal.hidden = false;
}

document.getElementById("closeLightbox").addEventListener("click", () => (lightboxModal.hidden = true));
lightboxModal.addEventListener("click", (e) => {
  if (e.target === lightboxModal) lightboxModal.hidden = true;
});

function buildPolaroidStack(containerEl, counterEl, list, currentIndex, onCycle) {
  if (!containerEl || !counterEl) return;
  containerEl.innerHTML = "";
  const total = list.length;
  counterEl.textContent = `${currentIndex + 1} / ${total}`;

  for (let offset = total - 1; offset >= 0; offset--) {
    const idx = (currentIndex + offset) % total;
    const item = list[idx];
    const card = document.createElement("div");
    card.className = "polaroid-card";

    const angle = offset === 0 ? 0 : offset % 2 === 1 ? -3.5 * Math.min(offset, 2) : 3.2 * Math.min(offset, 2);
    const scale = 1 - Math.min(offset, 3) * 0.04;
    const shiftY = Math.min(offset, 3) * 6;
    card.style.transform = `translateY(${shiftY}px) scale(${scale}) rotate(${angle}deg)`;
    card.style.zIndex = total - offset;
    card.style.opacity = offset > 3 ? 0 : 1;

    card.innerHTML = `
      <div class="polaroid-frame">
        <img src="${item.src}" alt="${item.caption}" onerror="this.style.display='none'; this.nextElementSibling.style.display='block';" />
        <span class="polaroid-placeholder" style="display:none;">Upload ${item.src}</span>
      </div>
      <p class="polaroid-caption">${item.caption}</p>
    `;

    if (offset === 0) {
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
          onCycle(1);
        } else {
          onCycle(diff < 0 ? 1 : -1);
        }
      });
    }

    containerEl.appendChild(card);
  }
}

// =========================================================
// 9. STORYBOOK LOVE STORY & CHAPTER MEMORIES
// =========================================================
const storyEyebrowEl = document.getElementById("storyEyebrow");
const storyTitleEl = document.getElementById("storyTitle");
const storyBodyEl = document.getElementById("storyBody");
const storyQuoteEl = document.getElementById("storyQuote");
const storyPhotoStack = document.getElementById("storyPhotoStack");
const storyCounter = document.getElementById("storyCounter");

function renderStorybook() {
  const chapter = storyChapters[activeStoryChapter];
  if (!chapter) return;

  storyEyebrowEl.textContent = chapter.eyebrow[currentLang] || chapter.eyebrow.en;
  storyTitleEl.textContent = chapter.title[currentLang] || chapter.title.en;
  storyBodyEl.textContent = chapter.body[currentLang] || chapter.body.en;
  storyQuoteEl.textContent = chapter.quote[currentLang] || chapter.quote.en;

  buildPolaroidStack(storyPhotoStack, storyCounter, chapter.photos, activeStoryPhotoIdx, cycleStoryPhoto);
}

function cycleStoryPhoto(direction = 1) {
  const topCard = storyPhotoStack.lastElementChild;
  if (topCard) {
    topCard.classList.add(direction > 0 ? "swiping-left" : "swiping-right");
  }
  setTimeout(() => {
    const len = storyChapters[activeStoryChapter].photos.length;
    activeStoryPhotoIdx = (activeStoryPhotoIdx + direction + len) % len;
    buildPolaroidStack(
      storyPhotoStack,
      storyCounter,
      storyChapters[activeStoryChapter].photos,
      activeStoryPhotoIdx,
      cycleStoryPhoto
    );
  }, 240);
}

document.querySelectorAll(".chapter-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".chapter-tab").forEach((t) => {
      t.classList.remove("active");
      t.setAttribute("aria-selected", "false");
    });
    tab.classList.add("active");
    tab.setAttribute("aria-selected", "true");
    activeStoryChapter = Number(tab.dataset.chapter);
    activeStoryPhotoIdx = 0;
    renderStorybook();
  });
});

document.getElementById("storyPrevBtn").addEventListener("click", () => cycleStoryPhoto(-1));
document.getElementById("storyNextBtn").addEventListener("click", () => cycleStoryPhoto(1));
document.getElementById("storyExpandBtn").addEventListener("click", () => {
  openLightbox(storyChapters[activeStoryChapter].photos[activeStoryPhotoIdx]);
});

// =========================================================
// 10. SEPARATE PRE-WEDDING GALLERY (TRADITIONAL & POTTERY)
// =========================================================
const preWeddingAlbums = {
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
    { src: "images/Pre-Wedding_Pottery/Pre-Wedding_pottery-1.jpg", caption: "Shaping forever, one spin at a time" },
    { src: "images/Pre-Wedding_Pottery/Pre-Wedding_pottery-2.jpg", caption: "Clay on our hands, smiles on our faces" },
    { src: "images/Pre-Wedding_Pottery/Pre-Wedding_pottery-3.jpg", caption: "Moulded together in love" },
    { src: "images/Pre-Wedding_Pottery/Pre-Wedding_pottery-4.jpg", caption: "Messy hands, happy hearts" },
    { src: "images/Pre-Wedding_Pottery/Pre-Wedding_pottery-5.jpg", caption: "Our little masterpiece" }
  ]
};

let activeAlbum = "traditional";
let activeAlbumIndex = 0;
const photoStack = document.getElementById("photoStack");
const stackCounter = document.getElementById("stackCounter");

function renderPreWeddingStack() {
  buildPolaroidStack(photoStack, stackCounter, preWeddingAlbums[activeAlbum], activeAlbumIndex, cyclePreWeddingCard);
}

function cyclePreWeddingCard(direction = 1) {
  const topCard = photoStack.lastElementChild;
  if (topCard) {
    topCard.classList.add(direction > 0 ? "swiping-left" : "swiping-right");
  }
  setTimeout(() => {
    const len = preWeddingAlbums[activeAlbum].length;
    activeAlbumIndex = (activeAlbumIndex + direction + len) % len;
    renderPreWeddingStack();
  }, 240);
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
    activeAlbumIndex = 0;
    renderPreWeddingStack();
  });
});

document.getElementById("prevCardBtn").addEventListener("click", () => cyclePreWeddingCard(-1));
document.getElementById("nextCardBtn").addEventListener("click", () => cyclePreWeddingCard(1));
document.getElementById("expandCardBtn").addEventListener("click", () => {
  openLightbox(preWeddingAlbums[activeAlbum][activeAlbumIndex]);
});

// Initialize language, storybook, and pre-wedding stacks
applyLanguage(currentLang);
renderPreWeddingStack();

// =========================================================
// 11. ATTIRE INSPIRATION PHOTO MODAL
// =========================================================
const dressModal = document.getElementById("dressModal");
const dressModalTitle = document.getElementById("dressModalTitle");
const dressModalImages = document.getElementById("dressModalImages");

document.querySelectorAll(".dress-trigger").forEach((btn) => {
  btn.addEventListener("click", () => {
    const key = btn.dataset.eventKey;
    const info = attireInspiration[key];
    if (!info) return;

    dressModalTitle.textContent = info.title[currentLang] || info.title.en;
    dressModalImages.innerHTML = info.images
      .map(
        (img) => `
          <div class="dress-photo-card">
            <div class="dress-photo-frame">
              <img src="${img.src}" alt="${img.label}" onerror="this.style.display='none'; this.nextElementSibling.style.display='block';" />
              <span class="dress-photo-placeholder" style="display:none;">Upload<br/>${img.src}</span>
            </div>
            <p class="dress-photo-label">${img.label}</p>
          </div>
        `
      )
      .join("");

    dressModal.hidden = false;
  });
});

document.getElementById("closeModal").addEventListener("click", () => (dressModal.hidden = true));
dressModal.addEventListener("click", (e) => {
  if (e.target === dressModal) dressModal.hidden = true;
});

// =========================================================
// 12. SHARE BUTTON
// =========================================================
document.getElementById("shareBtn").addEventListener("click", async () => {
  const shareUrl =
    currentLang === "kn"
      ? `${window.location.origin}${window.location.pathname}?lang=kn`
      : window.location.href;
  const shareData = {
    title: "Sanjana & Sangamesh — ಶುಭ ವಿವಾಹ",
    text: "You're warmly invited to the wedding of Sanjana & Sangamesh!",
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
// 13. INTERACTIVE RSVP (WAX SEALS + WHATSAPP)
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
  const attendance = attendanceInput.value;
  const target = document.getElementById("whatsappTarget").value;

  const events = Array.from(document.querySelectorAll('input[name="eventsAttending"]:checked')).map((el) => el.value);

  let msg = `Namaskara! Wedding RSVP for Sanjana & Sangamesh:\n\n`;
  msg += `*Name:* ${name}\n`;
  if (contact) msg += `*Contact:* ${contact}\n`;
  msg += `*Response:* ${attendance}\n`;
  msg += `*Guests:* ${guests}\n`;
  if (events.length) msg += `*Events:* ${events.join(", ")}\n`;
  msg += `*Travel:* ${travel}\n`;

  window.open(`https://wa.me/${target}?text=${encodeURIComponent(msg)}`, "_blank");
});

// =========================================================
// 14. SCROLL FADE-IN OBSERVER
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

document.querySelectorAll(".fade-in").forEach((el) => observer.observe(el));
