/* =========================================================
   CONFIGURATION — UPDATE THESE TWO VALUES
========================================================= */
const WHATSAPP_NUMBER = "919999999999"; // Replace with your WhatsApp number (with country code, no +)
const APPS_SCRIPT_UPLOAD_URL = "PASTE_YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE";

/* =========================================================
   BILINGUAL DICTIONARY (ENGLISH & KANNADA)
========================================================= */
const TRANSLATIONS = {
  en: {
    nav_events: "Events",
    nav_story_memories: "Our Story",
    nav_camera: "Camera",
    nav_rsvp: "RSVP",
    nav_share: "Share",
    hero_kicker: "Together with their families",
    bride_name: "Sanjana",
    groom_name: "Sangamesh",
    hero_scroll: "Scroll to Celebrate ↓",
    blessing_eyebrow: "With the Blessings of the Almighty & Elders",
    blessing_heading: "Two Hearts, One Journey",
    blessing_sub: "We joyfully invite you to share in our happiness as we begin our forever together.",
    bride_role: "Bride",
    groom_role: "Groom",
    daughter_of: "Daughter of",
    son_of: "Son of",
    bride_parents: "Smt. Sujata L & Sri Shivakumar K.G",
    groom_parents: "Smt. Vidyavati & Sri Nagaraj Ainapur",
    scratch_eyebrow: "Save the Date",
    scratch_heading: "Scratch to Reveal",
    scratch_sub: "Rub the rose-gold foil below to uncover our wedding date.",
    revealed_day: "Friday",
    revealed_date: "12 February 2027",
    revealed_time: "Muhurtha • 9:23 AM",
    revealed_venue: "Bablada Matha, Kalaburagi",
    scratch_skip: "Tap here to reveal directly",
    cd_days: "Days", cd_hours: "Hours", cd_mins: "Minutes", cd_secs: "Seconds",
    add_calendar: "Add to Google Calendar",
    events_eyebrow: "The Celebrations",
    events_heading: "Wedding Events",
    events_sub: "Every ritual, colour, and blessing leading up to our big day.",
    meta_time: "Time", meta_venue: "Venue", meta_attire: "Attire",
    btn_dress: "Dress Code Note", btn_maps: "View on Google Maps", btn_loc_soon: "Location Link — To Be Shared",
    ev1_date: "10 February 2027", ev1_title: "Bale Shastra",
    ev1_desc: "An auspicious morning of glass bangles, jasmine garlands, and warm blessings from elders.",
    ev1_time: "10:00 AM Onwards", ev1_venue: "Bride's Residence, Kalaburagi",
    ev1_attire: "Ladies: Silk Sarees • Gents: Ivory or Pastel Kurta-Pyjama",
    ev2_date: "10 February 2027", ev2_title: "The Henna Affair",
    ev2_desc: "Intricate paisley swirls, folk tunes, laughter, and vibrant afternoon cheer.",
    ev2_time: "4:00 PM Onwards", ev2_venue: "Kalaburagi (Venue TBA)",
    ev2_attire: "Jewel Tones, Sunset Florals & Pastels (saving greens for the bride!)",
    ev3_date: "11 February 2027", ev3_title: "The Golden Glow",
    ev3_desc: "A sunlit celebration of turmeric, marigold petals, playful splashes, and joyful blessings.",
    ev3_time: "10:30 AM Onwards", ev3_venue: "Bablada Matha Courtyard, Kalaburagi",
    ev3_attire: "Sunlit Yellows, Marigold & Breezy Ethnic Wear",
    ev4_date: "12 February 2027", ev4_title: "Muhurtha",
    ev4_desc: "The sacred moment of tying the Mangalasutra amidst Vedic chants and akshate showers.",
    ev4_time: "9:23 AM (Auspicious Lagna)", ev4_venue: "Bablada Matha, Kalaburagi",
    ev4_attire: "Classic Silk Sarees & Veshti / Traditional Kurta",
    ev5_date: "12 February 2027", ev5_title: "The Wedding Celebration",
    ev5_desc: "Join us to shower your blessings on the newlyweds followed by a grand traditional feast.",
    ev5_time: "12:00 PM Onwards", ev5_venue: "Bablada Matha, Kalaburagi",
    ev5_attire: "Festive Indian Couture & Traditional Elegance",
    ev6_date: "12 February 2027", ev6_title: "Evening Soirée",
    ev6_desc: "An enchanting evening of music, warm conversations, and celebratory dinner under the lights.",
    ev6_time: "7:00 PM Onwards", ev6_venue: "Kalaburagi (Venue TBA)",
    ev6_attire: "Indo-Western Glamour & Evening Elegance",
    story_eyebrow: "How It All Began",
    story_memories_heading: "Our Story & Memories",
    story_memories_sub: "A few chapters that led us to forever, and our favourite frames along the way.",
    story1_title: "First Hello",
    story1_desc: "What started as a simple introduction quickly turned into endless conversations, shared laughter, and an effortless connection.",
    story2_title: "The Promise",
    story2_desc: "With our families' blessings and hearts full of gratitude, we celebrated our engagement and chose each other for every tomorrow.",
    story3_title: "Forever Begins",
    story3_desc: "On 12 February 2027, we step into our newest chapter—and having you beside us makes it truly complete.",
    gallery_sub: "Tap or swipe the top card to shuffle through our favourite frames.",
    album_prewedding: "Pre-Wedding", album_engagement: "Engagement",
    stack_prev: "← Prev", stack_next: "Next →",
    cam_badge: "35mm Guest Film", cam_eyebrow: "Be Our Photographer",
    cam_heading: "Disposable Camera",
    cam_sub: "Snap candid moments or pick photos from your phone—they go straight into our wedding album!",
    cam_name_label: "Your Name (Optional)", cam_snap_btn: "📷 Take a Photo",
    cam_gallery_btn: "🖼 Upload from Gallery", cam_upload_btn: "Send to Our Wedding Album",
    travel_eyebrow: "Outstation Travel Advisory", travel_heading: "Plan Your Journey",
    travel_desc: "Indian Railways opens reservations 60 days in advance. If you are travelling to Kalaburagi by train, please mark these booking dates:",
    travel_onward_label: "For Arrival on 09–10 Feb 2027", travel_onward_date: "Book on 09 Dec 2026",
    travel_return_label: "For Return on 12–13 Feb 2027", travel_return_date: "Book on 12 Dec 2026",
    travel_foot: "Nearest Railway Station: Kalaburagi (KLBG) • Nearest Airport: Kalaburagi Airport (GBI)",
    travel_cta: "Share Travel Details in RSVP",
    rsvp_eyebrow: "Kindly Respond", rsvp_heading: "Be Our Guest",
    rsvp_sub: "Let us know which celebrations you'll be joining so we can host you warmly.",
    rsvp_name: "Your Full Name *", rsvp_guests: "Number of Guests *",
    rsvp_attendance: "Will you be attending?",
    rsvp_yes: "Joyfully Accepts", rsvp_yes_sub: "Can't wait to celebrate!",
    rsvp_no: "Sending Blessings", rsvp_no_sub: "Celebrating from afar",
    rsvp_events_label: "Select Celebrations You'll Attend",
    rsvp_travel: "Arrival & Stay Notes",
    tr_local: "Local Guest (Kalaburagi)", tr_train: "Arriving by Train",
    tr_road: "Arriving by Car / Bus", tr_flight: "Arriving by Flight",
    rsvp_msg: "Wishes for the Couple", rsvp_submit: "Send RSVP via WhatsApp",
    footer_names: "Sanjana & Sangamesh", footer_note: "12 February 2027 • Kalaburagi • #SanMeshForever"
  },
  kn: {
    nav_events: "ಕಾರ್ಯಕ್ರಮಗಳು",
    nav_story_memories: "ನಮ್ಮ ಕಥೆ",
    nav_camera: "ಕ್ಯಾಮೆರಾ",
    nav_rsvp: "RSVP",
    nav_share: "ಹಂಚಿಕೊಳ್ಳಿ",
    hero_kicker: "ನಮ್ಮ ಕುಟುಂಬಗಳ ಆಶೀರ್ವಾದದೊಂದಿಗೆ",
    bride_name: "ಸಂಜನಾ",
    groom_name: "ಸಂಗಮೇಶ್",
    hero_scroll: "ಸಂಭ್ರಮಿಸಲು ಕೆಳಗೆ ಸ್ಕ್ರಾಲ್ ಮಾಡಿ ↓",
    blessing_eyebrow: "ದೇವರ ಹಾಗೂ ಹಿರಿಯರ ಆಶೀರ್ವಾದದೊಂದಿಗೆ",
    blessing_heading: "ಎರಡು ಮನಸ್ಸು, ಒಂದೇ ಪಯಣ",
    blessing_sub: "ನಮ್ಮ ಹೊಸ ಜೀವನದ ಶುಭಾರಂಭದಲ್ಲಿ ಪಾಲ್ಗೊಂಡು ಆಶೀರ್ವದಿಸಲು ಪ್ರೀತಿಯಿಂದ ಆಹ್ವಾನಿಸುತ್ತಿದ್ದೇವೆ.",
    bride_role: "ವಧು",
    groom_role: "ವರ",
    daughter_of: "ಸುಪುತ್ರಿ",
    son_of: "ಸುಪುತ್ರ",
    bride_parents: "ಶ್ರೀಮತಿ ಸುಜಾತ ಎಲ್ ಮತ್ತು ಶ್ರೀ ಶಿವಕುಮಾರ್ ಕೆ.ಜಿ",
    groom_parents: "ಶ್ರೀಮತಿ ವಿದ್ಯಾವತಿ ಮತ್ತು ಶ್ರೀ ನಾಗರಾಜ್ ಐನಾಪುರ",
    scratch_eyebrow: "ದಿನಾಂಕವನ್ನು ಗುರುತಿಸಿ",
    scratch_heading: "ದಿನಾಂಕ ತಿಳಿಯಲು ಉಜ್ಜಿ",
    scratch_sub: "ನಮ್ಮ ವಿವಾಹದ ಶುಭ ದಿನಾಂಕವನ್ನು ನೋಡಲು ಕೆಳಗಿನ ಕಾರ್ಡ್ ಅನ್ನು ಉಜ್ಜಿ.",
    revealed_day: "ಶುಕ್ರವಾರ",
    revealed_date: "12 ಫೆಬ್ರವರಿ 2027",
    revealed_time: "ಮುಹೂರ್ತ • ಬೆಳಿಗ್ಗೆ 9:23",
    revealed_venue: "ಬಬಲಾದ್ ಮಠ, ಕಲಬುರಗಿ",
    scratch_skip: "ನೇರವಾಗಿ ನೋಡಲು ಇಲ್ಲಿ ಒತ್ತಿ",
    cd_days: "ದಿನಗಳು", cd_hours: "ಗಂಟೆಗಳು", cd_mins: "ನಿಮಿಷಗಳು", cd_secs: "ಸೆಕೆಂಡುಗಳು",
    add_calendar: "ಗೂಗಲ್ ಕ್ಯಾಲೆಂಡರ್‌ಗೆ ಸೇರಿಸಿ",
    events_eyebrow: "ವಿವಾಹ ಸಂಭ್ರಮ",
    events_heading: "ಶುಭ ಕಾರ್ಯಕ್ರಮಗಳು",
    events_sub: "ನಮ್ಮ ವಿವಾಹದ ಪ್ರತಿಯೊಂದು ಸಂಪ್ರದಾಯ ಮತ್ತು ಸಂಭ್ರಮದ ವಿವರಗಳು.",
    meta_time: "ಸಮಯ", meta_venue: "ಸ್ಥಳ", meta_attire: "ಉಡುಪು",
    btn_dress: "ಉಡುಪಿನ ವಿವರ", btn_maps: "ಗೂಗಲ್ ಮ್ಯಾಪ್ಸ್ ನೋಡಿ", btn_loc_soon: "ಸ್ಥಳದ ಲಿಂಕ್ — ಶೀಘ್ರದಲ್ಲಿ",
    ev1_date: "10 ಫೆಬ್ರವರಿ 2027", ev1_title: "ಬಳೆ ಶಾಸ್ತ್ರ",
    ev1_desc: "ಗಾಜಿನ ಬಳೆಗಳು, ಮಲ್ಲಿಗೆ ಹೂವು ಮತ್ತು ಹಿರಿಯರ ಆಶೀರ್ವಾದದ ಶುಭ ಮುಂಜಾನೆ.",
    ev1_time: "ಬೆಳಿಗ್ಗೆ 10:00 ರಿಂದ", ev1_venue: "ವಧುವಿನ ನಿವಾಸ, ಕಲಬುರಗಿ",
    ev1_attire: "ಮಹಿಳೆಯರು: ರೇಷ್ಮೆ ಸೀರೆ • ಪುರುಷರು: ಐವರಿ ಅಥವಾ ಪೇಸ್ಟಲ್ ಕುರ್ತಾ-ಪೈಜಾಮ",
    ev2_date: "10 ಫೆಬ್ರವರಿ 2027", ev2_title: "ಮೆಹಂದಿ ಸಂಭ್ರಮ",
    ev2_desc: "ಮದರಂಗಿಯ ಚಿತ್ತಾರ, ಸಂಗೀತ, ನಗು ಮತ್ತು ಸಂಭ್ರಮದ ಸಂಜೆ.",
    ev2_time: "ಸಂಜೆ 4:00 ರಿಂದ", ev2_venue: "ಕಲಬುರಗಿ (ಸ್ಥಳ ಶೀಘ್ರದಲ್ಲಿ)",
    ev2_attire: "ಜ್ಯುವೆಲ್ ಟೋನ್ಸ್, ಫ್ಲೋರಲ್ ಮತ್ತು ಪೇಸ್ಟಲ್ ಬಣ್ಣಗಳು (ಹಸಿರು ವಧುವಿಗೆ ಮೀಸಲು!)",
    ev3_date: "11 ಫೆಬ್ರವರಿ 2027", ev3_title: "ಹಳದಿ ಶಾಸ್ತ್ರ",
    ev3_desc: "ಅರಿಶಿನ, ಚೆಂಡು ಹೂವು ಮತ್ತು ಸಂತಸದ ಹಾರೈಕೆಗಳ ಬಣ್ಣದ ಮುಂಜಾನೆ.",
    ev3_time: "ಬೆಳಿಗ್ಗೆ 10:30 ರಿಂದ", ev3_venue: "ಬಬಲಾದ್ ಮಠದ ಅಂಗಳ, ಕಲಬುರಗಿ",
    ev3_attire: "ಹಳದಿ, ಕೇಸರಿ ಮತ್ತು ಹಗುರವಾದ ಸಾಂಪ್ರದಾಯಿಕ ಉಡುಪು",
    ev4_date: "12 ಫೆಬ್ರವರಿ 2027", ev4_title: "ಮುಹೂರ್ತ",
    ev4_desc: "ವೇದಘೋಷ ಮತ್ತು ಅಕ್ಷತೆಯ ಮಳೆಯ ನಡುವೆ ಮಾಂಗಲ್ಯ ಧಾರಣೆಯ ಶುಭ ಗಳಿಗೆ.",
    ev4_time: "ಬೆಳಿಗ್ಗೆ 9:23 (ಶುಭ ಲಗ್ನ)", ev4_venue: "ಬಬಲಾದ್ ಮಠ, ಕಲಬುರಗಿ",
    ev4_attire: "ಸಾಂಪ್ರದಾಯಿಕ ರೇಷ್ಮೆ ಸೀರೆ ಮತ್ತು ಪಂಚೆ / ಕುರ್ತಾ",
    ev5_date: "12 ಫೆಬ್ರವರಿ 2027", ev5_title: "ಆರತಕ್ಷತೆ",
    ev5_desc: "ನವದಂಪತಿಗಳಿಗೆ ಆಶೀರ್ವಾದ ಹಾಗೂ ಭರ್ಜರಿ ವಿವಾಹ ಭೋಜನ.",
    ev5_time: "ಮಧ್ಯಾಹ್ನ 12:00 ರಿಂದ", ev5_venue: "ಬಬಲಾದ್ ಮಠ, ಕಲಬುರಗಿ",
    ev5_attire: "ಹಬ್ಬದ ಭಾರತೀಯ ಉಡುಪು ಮತ್ತು ಸಾಂಪ್ರದಾಯಿಕ ಸೊಬಗು",
    ev6_date: "12 ಫೆಬ್ರವರಿ 2027", ev6_title: "ಸಂಜೆ ಸತ್ಕಾರ",
    ev6_desc: "ಸಂಗೀತ, ಆತ್ಮೀಯ ಮಾತುಕತೆ ಮತ್ತು ರಾತ್ರಿಯ ಭೋಜನದ ಸುಂದರ ಸಂಜೆ.",
    ev6_time: "ಸಂಜೆ 7:00 ರಿಂದ", ev6_venue: "ಕಲಬುರಗಿ (ಸ್ಥಳ ಶೀಘ್ರದಲ್ಲಿ)",
    ev6_attire: "ಇಂಡೋ-ವೆಸ್ಟರ್ನ್ ಮತ್ತು ಸಂಜೆಯ ಸೊಗಸಾದ ಉಡುಪು",
    story_eyebrow: "ನಮ್ಮ ಪಯಣ",
    story_memories_heading: "ನಮ್ಮ ಕಥೆ ಮತ್ತು ನೆನಪುಗಳು",
    story_memories_sub: "ನಮ್ಮನ್ನು ಒಂದಾಗಿಸಿದ ಸಿಹಿ ಅಧ್ಯಾಯಗಳು ಮತ್ತು ಸುಂದರ ಕ್ಷಣಗಳು.",
    story1_title: "ಮೊದಲ ಭೇಟಿ",
    story1_desc: "ಸರಳ ಪರಿಚಯದಿಂದ ಶುರುವಾದ ಮಾತುಕತೆ, ಬೇಗನೆ ಆತ್ಮೀಯ ಸ್ನೇಹ ಮತ್ತು ಸುಂದರ ಬಾಂಧವ್ಯವಾಗಿ ಬೆಳೆಯಿತು.",
    story2_title: "ನಿಶ್ಚಿತಾರ್ಥ",
    story2_desc: "ಎರಡೂ ಕುಟುಂಬಗಳ ಆಶೀರ್ವಾದದೊಂದಿಗೆ ನಾವು ಜೀವನದ ಪಯಣವನ್ನು ಜೊತೆಯಾಗಿ ಸಾಗಿಸಲು ನಿರ್ಧರಿಸಿದೆವು.",
    story3_title: "ಹೊಸ ಅಧ್ಯಾಯ",
    story3_desc: "12 ಫೆಬ್ರವರಿ 2027 ರಂದು ನಮ್ಮ ಹೊಸ ಜೀವನಕ್ಕೆ ಕಾಲಿಡುತ್ತಿದ್ದೇವೆ — ನಿಮ್ಮ ಉಪಸ್ಥಿತಿ ನಮ್ಮ ಸಂತಸವನ್ನು ಇಮ್ಮಡಿಗೊಳಿಸುತ್ತದೆ.",
    gallery_sub: "ಮುಂದಿನ ಫೋಟೋ ನೋಡಲು ಕಾರ್ಡ್ ಮೇಲೆ ಒತ್ತಿ ಅಥವಾ ಸ್ವೈಪ್ ಮಾಡಿ.",
    album_prewedding: "ಪ್ರೀ-ವೆಡ್ಡಿಂಗ್", album_engagement: "ನಿಶ್ಚಿತಾರ್ಥ",
    stack_prev: "← ಹಿಂದಿನದು", stack_next: "ಮುಂದಿನದು →",
    cam_badge: "35mm ಅತಿಥಿ ಕ್ಯಾಮೆರಾ", cam_eyebrow: "ನಮ್ಮ ಫೋಟೋಗ್ರಾಫರ್ ಆಗಿ",
    cam_heading: "ಡಿಸ್ಪೋಸಬಲ್ ಕ್ಯಾಮೆರಾ",
    cam_sub: "ನಿಮ್ಮ ಫೋನ್‌ನಲ್ಲಿ ತೆಗೆದ ಸುಂದರ ಕ್ಷಣಗಳನ್ನು ನೇರವಾಗಿ ನಮ್ಮ ವಿವಾಹ ಆಲ್ಬಮ್‌ಗೆ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ!",
    cam_name_label: "ನಿಮ್ಮ ಹೆಸರು", cam_snap_btn: "📷 ಫೋಟೋ ತೆಗೆಯಿರಿ",
    cam_gallery_btn: "🖼 ಗ್ಯಾಲರಿಯಿಂದ ಅಪ್‌ಲೋಡ್", cam_upload_btn: "ನಮ್ಮ ಆಲ್ಬಮ್‌ಗೆ ಕಳುಹಿಸಿ",
    travel_eyebrow: "ಪ್ರಯಾಣದ ಮಾಹಿತಿ", travel_heading: "ನಿಮ್ಮ ಪ್ರಯಾಣವನ್ನು ಯೋಜಿಸಿ",
    travel_desc: "ಭಾರತೀಯ ರೈಲ್ವೆ 60 ದಿನಗಳ ಮುಂಚಿತವಾಗಿ ಟಿಕೆಟ್ ಬುಕಿಂಗ್ ತೆರೆಯುತ್ತದೆ. ರೈಲಿನಲ್ಲಿ ಬರುವವರು ಈ ದಿನಾಂಕಗಳನ್ನು ಗಮನಿಸಿ:",
    travel_onward_label: "09–10 ಫೆಬ್ರವರಿ 2027 ರ ಆಗಮನಕ್ಕೆ", travel_onward_date: "09 ಡಿಸೆಂಬರ್ 2026 ರಂದು ಬುಕ್ ಮಾಡಿ",
    travel_return_label: "12–13 ಫೆಬ್ರವರಿ 2027 ರ ಪ್ರಯಾಣಕ್ಕೆ", travel_return_date: "12 ಡಿಸೆಂಬರ್ 2026 ರಂದು ಬುಕ್ ಮಾಡಿ",
    travel_foot: "ಸಮೀಪದ ರೈಲು ನಿಲ್ದಾಣ: ಕಲಬುರಗಿ (KLBG) • ವಿಮಾನ ನಿಲ್ದಾಣ: ಕಲಬುರಗಿ (GBI)",
    travel_cta: "RSVP ನಲ್ಲಿ ಪ್ರಯಾಣದ ವಿವರ ನೀಡಿ",
    rsvp_eyebrow: "ದಯವಿಟ್ಟು ತಿಳಿಸಿ", rsvp_heading: "ನಮ್ಮ ಅತಿಥಿಯಾಗಿ ಬನ್ನಿ",
    rsvp_sub: "ನೀವು ಯಾವ ಕಾರ್ಯಕ್ರಮಗಳಿಗೆ ಬರುತ್ತಿದ್ದೀರಿ ಎಂದು ತಿಳಿಸಿದರೆ ನಿಮ್ಮನ್ನು ಆತ್ಮೀಯವಾಗಿ ಸ್ವಾಗತಿಸಲು ಸಹಾಯವಾಗುತ್ತದೆ.",
    rsvp_name: "ನಿಮ್ಮ ಪೂರ್ಣ ಹೆಸರು *", rsvp_guests: "ಅತಿಥಿಗಳ ಸಂಖ್ಯೆ *",
    rsvp_attendance: "ನೀವು ಆಗಮಿಸುತ್ತಿದ್ದೀರಾ?",
    rsvp_yes: "ಸಂತೋಷದಿಂದ ಬರುತ್ತೇನೆ", rsvp_yes_sub: "ಸಂಭ್ರಮಿಸಲು ಕಾತುರರಾಗಿದ್ದೇವೆ!",
    rsvp_no: "ದೂರದಿಂದಲೇ ಆಶೀರ್ವಾದ", rsvp_no_sub: "ಹೃದಯಪೂರ್ವಕ ಶುಭಾಶಯಗಳು",
    rsvp_events_label: "ನೀವು ಪಾಲ್ಗೊಳ್ಳುವ ಕಾರ್ಯಕ್ರಮಗಳನ್ನು ಆರಿಸಿ",
    rsvp_travel: "ಪ್ರಯಾಣ ಮತ್ತು ವಾಸ್ತವ್ಯದ ವಿವರ",
    tr_local: "ಸ್ಥಳೀಯ ಅತಿಥಿ (ಕಲಬುರಗಿ)", tr_train: "ರೈಲಿನ ಮೂಲಕ ಆಗಮನ",
    tr_road: "ಕಾರು / ಬಸ್ ಮೂಲಕ ಆಗಮನ", tr_flight: "ವಿಮಾನದ ಮೂಲಕ ಆಗಮನ",
    rsvp_msg: "ನವದಂಪತಿಗೆ ಶುಭಾಶಯಗಳು", rsvp_submit: "ವಾಟ್ಸಾಪ್ ಮೂಲಕ RSVP ಕಳುಹಿಸಿ",
    footer_names: "ಸಂಜನಾ ಮತ್ತು ಸಂಗಮೇಶ್", footer_note: "12 ಫೆಬ್ರವರಿ 2027 • ಕಲಬುರಗಿ • #SanMeshForever"
  }
};

const DRESS_NOTES = {
  ev1: { en: "Think luminous silk sarees, fresh jasmine, and crisp ivory or pastel kurtas to welcome the morning rituals.", kn: "ಮುಂಜಾನೆಯ ಶಾಸ್ತ್ರಕ್ಕೆ ರೇಷ್ಮೆ ಸೀರೆಗಳು, ಮಲ್ಲಿಗೆ ಹೂವು ಹಾಗೂ ಐವರಿ ಅಥವಾ ಪೇಸ್ಟಲ್ ಕುರ್ತಾಗಳು ಅತ್ಯಂತ ಸುಂದರವಾಗಿ ಕಾಣುತ್ತವೆ." },
  ev2: { en: "Go playful with jewel tones, coral, lavender, or sunset florals—we're saving all shades of green exclusively for the bride!", kn: "ಜ್ಯುವೆಲ್ ಟೋನ್ಸ್, ಫ್ಲೋರಲ್ ಮತ್ತು ಪೇಸ್ಟಲ್ ಬಣ್ಣಗಳನ್ನು ಧರಿಸಿ — ಹಸಿರು ಬಣ್ಣವನ್ನು ವಧುವಿಗೆ ಮಾತ್ರ ಮೀಸಲಿಟ್ಟಿದ್ದೇವೆ!" },
  ev3: { en: "Bright yellows, mustard, and marigold hues in light, comfortable fabrics ready for a joyful splash of turmeric.", kn: "ಹಳದಿ ಮತ್ತು ಚೆಂಡು ಹೂವಿನ ಬಣ್ಣದ ಹಗುರವಾದ ಸಾಂಪ್ರದಾಯಿಕ ಉಡುಪುಗಳನ್ನು ಧರಿಸಿ ಬನ್ನಿ." },
  ev4: { en: "Classic South Indian wedding finery—Kanjeevaram or Ilkal silks, veshtis, and traditional kurtas.", kn: "ಸಾಂಪ್ರದಾಯಿಕ ಕಾಂಜೀವರಂ ಅಥವಾ ಇಳಕಲ್ ರೇಷ್ಮೆ ಸೀರೆ, ಪಂಚೆ ಮತ್ತು ಕುರ್ತಾಗಳಲ್ಲಿ ಶೋಭಿಸಿ." },
  ev5: { en: "Festive Indian couture—embroidered sarees, lehengas, bandhgalas, or silk kurtas for the grand feast.", kn: "ಭರ್ಜರಿ ಆರತಕ್ಷತೆಗೆ ರೇಷ್ಮೆ ಸೀರೆ, ಲೆಹೆಂಗಾ, ಬಂಧ್‌ಗಲಾ ಅಥವಾ ಸಾಂಪ್ರದಾಯಿಕ ಉಡುಪುಗಳು." },
  ev6: { en: "Dress up in Indo-Western silhouettes, cocktail sarees, or tailored evening wear for music and dinner.", kn: "ಸಂಜೆಯ ಸಂಗೀತ ಮತ್ತು ಭೋಜನಕ್ಕೆ ಇಂಡೋ-ವೆಸ್ಟರ್ನ್, ಕಾಕ್‌ಟೈಲ್ ಸೀರೆ ಅಥವಾ ಸೊಗಸಾದ ಸಂಜೆಯ ಉಡುಪು." }
};

let currentLang = new URLSearchParams(window.location.search).get("lang") === "kn" ? "kn" : "en";

function applyLanguage(lang) {
  currentLang = lang;
  document.body.classList.toggle("lang-kn", lang === "kn");
  document.querySelectorAll(".lang-btn").forEach((b) => b.classList.toggle("active", b.dataset.lang === lang));
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (TRANSLATIONS[lang][key]) el.textContent = TRANSLATIONS[lang][key];
  });
}

document.querySelectorAll(".lang-btn").forEach((btn) => {
  btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
});
applyLanguage(currentLang);

/* =========================================================
   SCRATCH CARD + SOFT RISING BLOOM MINI PINK HEARTS
========================================================= */
const scratchCanvas = document.getElementById("scratchCanvas");
const scratchCtx = scratchCanvas.getContext("2d");
const heartBloomLayer = document.getElementById("heartBloomLayer");
let isScratching = false;
let isRevealed = false;
let scratchTicks = 0;

function initScratchFoil() {
  const w = scratchCanvas.width;
  const h = scratchCanvas.height;
  const grad = scratchCtx.createLinearGradient(0, 0, w, h);
  grad.addColorStop(0, "#DFB5A4");
  grad.addColorStop(0.5, "#BD846D");
  grad.addColorStop(1, "#D8A794");
  scratchCtx.globalCompositeOperation = "source-over";
  scratchCtx.fillStyle = grad;
  scratchCtx.fillRect(0, 0, w, h);

  scratchCtx.fillStyle = "rgba(255, 248, 239, 0.92)";
  scratchCtx.font = "italic 16px 'Libre Baskerville', Georgia, serif";
  scratchCtx.textAlign = "center";
  scratchCtx.fillText("✦  Scratch Here  ✦", w / 2, h / 2 + 5);
}

function triggerSoftRisingHearts() {
  const pinkPalette = ["#F8C2CF", "#F4A4B8", "#FAD7E0", "#F294AC", "#FCE2E9"];
  const heartCount = 26;

  for (let i = 0; i < heartCount; i++) {
    const heart = document.createElement("span");
    heart.className = "mini-heart";
    const color = pinkPalette[i % pinkPalette.length];
    const size = 10 + Math.random() * 11;
    const leftPct = 4 + Math.random() * 92;
    const topPct = 15 + Math.random() * 75;
    const drift = (Math.random() - 0.5) * 48;
    const rise = -(75 + Math.random() * 95);
    const dur = 2.2 + Math.random() * 1.4;
    const delay = Math.random() * 0.65;

    heart.style.left = `${leftPct}%`;
    heart.style.top = `${topPct}%`;
    heart.style.setProperty("--size", `${size}px`);
    heart.style.setProperty("--drift", `${drift}px`);
    heart.style.setProperty("--rise", `${rise}px`);
    heart.style.setProperty("--dur", `${dur}s`);
    heart.style.setProperty("--delay", `${delay}s`);
    heart.style.setProperty("--rot-start", `${-14 + Math.random() * 28}deg`);
    heart.style.setProperty("--rot-mid", `${-12 + Math.random() * 24}deg`);
    heart.style.setProperty("--rot-end", `${-10 + Math.random() * 20}deg`);

    heart.innerHTML = `<svg viewBox="0 0 24 24" width="100%" height="100%" fill="${color}"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>`;
    heartBloomLayer.appendChild(heart);
    setTimeout(() => heart.remove(), (dur + delay) * 1000 + 200);
  }
}

function completeReveal() {
  if (isRevealed) return;
  isRevealed = true;
  scratchCanvas.style.transition = "opacity 0.45s ease";
  scratchCanvas.style.opacity = "0";
  scratchCanvas.style.pointerEvents = "none";
  triggerSoftRisingHearts();
}

function scratchAt(clientX, clientY) {
  if (isRevealed) return;
  const rect = scratchCanvas.getBoundingClientRect();
  const x = ((clientX - rect.left) / rect.width) * scratchCanvas.width;
  const y = ((clientY - rect.top) / rect.height) * scratchCanvas.height;

  scratchCtx.globalCompositeOperation = "destination-out";
  scratchCtx.beginPath();
  scratchCtx.arc(x, y, 22, 0, Math.PI * 2);
  scratchCtx.fill();

  scratchTicks++;
  if (scratchTicks % 8 === 0) {
    const data = scratchCtx.getImageData(0, 0, scratchCanvas.width, scratchCanvas.height).data;
    let cleared = 0;
    for (let i = 3; i < data.length; i += 16) {
      if (data[i] === 0) cleared++;
    }
    if (cleared / (data.length / 16) > 0.42) completeReveal();
  }
}

scratchCanvas.addEventListener("pointerdown", (e) => {
  isScratching = true;
  scratchAt(e.clientX, e.clientY);
});
window.addEventListener("pointermove", (e) => {
  if (isScratching) scratchAt(e.clientX, e.clientY);
});
window.addEventListener("pointerup", () => (isScratching = false));
document.getElementById("revealInstantBtn").addEventListener("click", completeReveal);
initScratchFoil();

/* =========================================================
   COUNTDOWN TIMER (12 FEB 2027, 9:23 AM IST)
========================================================= */
const targetDate = new Date("2027-02-12T09:23:00+05:30").getTime();
function updateCountdown() {
  const diff = Math.max(0, targetDate - Date.now());
  const d = Math.floor(diff / 86400000);
  const h = Math.floor((diff % 86400000) / 3600000);
  const m = Math.floor((diff % 3600000) / 60000);
  const s = Math.floor((diff % 60000) / 1000);
  document.getElementById("cdDays").textContent = String(d).padStart(2, "0");
  document.getElementById("cdHours").textContent = String(h).padStart(2, "0");
  document.getElementById("cdMins").textContent = String(m).padStart(2, "0");
  document.getElementById("cdSecs").textContent = String(s).padStart(2, "0");
}
updateCountdown();
setInterval(updateCountdown, 1000);

/* =========================================================
   LAG-FREE STACKED PHOTO GALLERY (PRELOADED + GPU SMOOTH)
========================================================= */
const ALBUMS = {
  prewedding: [
    { src: "images/prewedding-1.jpg", caption: "Golden Hour Whispers" },
    { src: "images/prewedding-2.jpg", caption: "Walks into Forever" },
    { src: "images/prewedding-3.jpg", caption: "Laughter & Light" },
    { src: "images/prewedding-4.jpg", caption: "Hand in Hand" },
    { src: "images/prewedding-5.jpg", caption: "Counting Down to Forever" }
  ],
  engagement: [
    { src: "images/engagement-1.jpg", caption: "The Ring & The Promise" },
    { src: "images/engagement-2.jpg", caption: "Blessed by Family" },
    { src: "images/engagement-3.jpg", caption: "Smiles All Around" },
    { src: "images/engagement-4.jpg", caption: "Our First Toast" },
    { src: "images/engagement-5.jpg", caption: "Officially Engaged!" }
  ]
};

Object.values(ALBUMS).flat().forEach((item) => {
  const img = new Image();
  img.src = item.src;
});

const stackEl = document.getElementById("photoCardStack");
const counterEl = document.getElementById("cardCounter");
let activeAlbum = "prewedding";
let activeIndex = 0;
let isAnimatingCard = false;

const STACK_TRANSFORMS = [
  "translate3d(0, 0, 0) rotate(0deg) scale(1)",
  "translate3d(6px, 6px, 0) rotate(3deg) scale(0.97)",
  "translate3d(-6px, 11px, 0) rotate(-3deg) scale(0.94)",
  "translate3d(3px, 15px, 0) rotate(1.5deg) scale(0.91)"
];

function buildAlbumDOM() {
  stackEl.innerHTML = "";
  const photos = ALBUMS[activeAlbum];

  photos.forEach((photo, idx) => {
    const card = document.createElement("div");
    card.className = "polaroid-card";
    card.dataset.index = idx;
    card.innerHTML = `
      <div class="polaroid-frame">
        <div class="polaroid-placeholder"><span>✦</span>${photo.caption}</div>
        <img src="${photo.src}" alt="${photo.caption}" loading="eager" decoding="async" onerror="this.style.display='none'" />
      </div>
      <div class="polaroid-caption">
        <span>${photo.caption}</span>
        <button type="button" class="expand-badge" data-src="${photo.src}" data-cap="${photo.caption}">Zoom</button>
      </div>
    `;
    stackEl.appendChild(card);
  });

  positionCards();
}

function positionCards() {
  const cards = Array.from(stackEl.children);
  const total = cards.length;
  cards.forEach((card, idx) => {
    const offset = (idx - activeIndex + total) % total;
    card.classList.remove("swiping-out");
    card.style.zIndex = total - offset;
    if (offset < 4) {
      card.style.opacity = "1";
      card.style.transform = STACK_TRANSFORMS[offset];
      card.style.pointerEvents = offset === 0 ? "auto" : "none";
    } else {
      card.style.opacity = "0";
      card.style.transform = STACK_TRANSFORMS[3];
      card.style.pointerEvents = "none";
    }
  });
  counterEl.textContent = `${activeIndex + 1} / ${total}`;
}

function stepCard(dir) {
  if (isAnimatingCard) return;
  const total = ALBUMS[activeAlbum].length;
  const topCard = stackEl.children[activeIndex];

  if (dir > 0 && topCard) {
    isAnimatingCard = true;
    topCard.classList.add("swiping-out");
    setTimeout(() => {
      activeIndex = (activeIndex + 1) % total;
      positionCards();
      isAnimatingCard = false;
    }, 200);
  } else {
    activeIndex = (activeIndex - 1 + total) % total;
    positionCards();
  }
}

stackEl.addEventListener("click", (e) => {
  const zoomBtn = e.target.closest(".expand-badge");
  if (zoomBtn) {
    e.stopPropagation();
    document.getElementById("lightboxImg").src = zoomBtn.dataset.src;
    document.getElementById("lightboxCaption").textContent = zoomBtn.dataset.cap;
    document.getElementById("lightboxModal").hidden = false;
    return;
  }
  stepCard(1);
});

let touchStartX = 0;
stackEl.addEventListener("touchstart", (e) => { touchStartX = e.touches[0].clientX; }, { passive: true });
stackEl.addEventListener("touchend", (e) => {
  const dx = e.changedTouches[0].clientX - touchStartX;
  if (Math.abs(dx) > 40) stepCard(dx < 0 ? 1 : -1);
}, { passive: true });

document.getElementById("nextCardBtn").addEventListener("click", () => stepCard(1));
document.getElementById("prevCardBtn").addEventListener("click", () => stepCard(-1));
document.querySelectorAll(".album-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".album-tab").forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");
    activeAlbum = tab.dataset.album;
    activeIndex = 0;
    buildAlbumDOM();
  });
});
buildAlbumDOM();

/* =========================================================
   DISPOSABLE CAMERA — DIRECT UPLOAD TO GOOGLE DRIVE
========================================================= */
const cameraInput = document.getElementById("cameraCaptureInput");
const galleryInput = document.getElementById("galleryPickInput");
const previewWrap = document.getElementById("camPreviewWrap");
const previewGrid = document.getElementById("camPreviewGrid");
const uploadBtn = document.getElementById("uploadPhotosBtn");
const camStatus = document.getElementById("camStatus");
let queuedFiles = [];

document.getElementById("openCameraBtn").addEventListener("click", () => cameraInput.click());
document.getElementById("openGalleryBtn").addEventListener("click", () => galleryInput.click());

function handleSelectedFiles(fileList) {
  const incoming = Array.from(fileList).filter((f) => f.type.startsWith("image/"));
  if (!incoming.length) return;
  queuedFiles = queuedFiles.concat(incoming).slice(0, 8);
  previewGrid.innerHTML = "";
  queuedFiles.forEach((file) => {
    const img = document.createElement("img");
    img.src = URL.createObjectURL(file);
    img.alt = "Selected photo";
    previewGrid.appendChild(img);
  });
  previewWrap.hidden = false;
  camStatus.textContent = `${queuedFiles.length} photo(s) ready to upload.`;
}

cameraInput.addEventListener("change", (e) => handleSelectedFiles(e.target.files));
galleryInput.addEventListener("change", (e) => handleSelectedFiles(e.target.files));

function compressImageToBase64(file, maxDim = 1600, quality = 0.82) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (ev) => {
      const img = new Image();
      img.onload = () => {
        let { width, height } = img;
        if (width > maxDim || height > maxDim) {
          const ratio = Math.min(maxDim / width, maxDim / height);
          width = Math.round(width * ratio);
          height = Math.round(height * ratio);
        }
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        canvas.getContext("2d").drawImage(img, 0, 0, width, height);
        const dataUrl = canvas.toDataURL("image/jpeg", quality);
        resolve(dataUrl.split(",")[1]);
      };
      img.onerror = reject;
      img.src = ev.target.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

uploadBtn.addEventListener("click", async () => {
  if (!queuedFiles.length) return;
  if (!APPS_SCRIPT_UPLOAD_URL.startsWith("https://")) {
    camStatus.textContent = "Setup needed: paste your Google Apps Script URL in script.js.";
    return;
  }

  uploadBtn.disabled = true;
  const guestName = (document.getElementById("camGuestName").value || "Guest").trim();
  let uploadedCount = 0;

  try {
    for (let i = 0; i < queuedFiles.length; i++) {
      camStatus.textContent = `Uploading photo ${i + 1} of ${queuedFiles.length}...`;
      const base64 = await compressImageToBase64(queuedFiles[i]);
      const payload = {
        filename: `${guestName.replace(/[^a-z0-9]/gi, "_")}_${Date.now()}_${i + 1}.jpg`,
        mimeType: "image/jpeg",
        guestName,
        imageBase64: base64
      };

      await fetch(APPS_SCRIPT_UPLOAD_URL, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(payload)
      });
      uploadedCount++;
    }

    camStatus.textContent = `Thank you! ${uploadedCount} photo(s) saved to our wedding album ♥`;
    queuedFiles = [];
    previewGrid.innerHTML = "";
    previewWrap.hidden = true;
    cameraInput.value = "";
    galleryInput.value = "";
  } catch (err) {
    camStatus.textContent = "Upload paused—please check your connection and try again.";
  } finally {
    uploadBtn.disabled = false;
  }
});

/* =========================================================
   MODALS, RSVP, MUSIC, SHARE & SCROLL REVEAL
========================================================= */
document.querySelectorAll("[data-dress-key]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const key = btn.dataset.dressKey;
    document.getElementById("dressModalTitle").textContent = TRANSLATIONS[currentLang][`${key}_title`];
    document.getElementById("dressModalBody").textContent = DRESS_NOTES[key][currentLang];
    document.getElementById("dressModal").hidden = false;
  });
});

document.querySelectorAll("[data-close-modal]").forEach((btn) => {
  btn.addEventListener("click", () => btn.closest(".modal-backdrop").hidden = true);
});
document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
  backdrop.addEventListener("click", (e) => { if (e.target === backdrop) backdrop.hidden = true; });
});

let attendanceChoice = "Joyfully Accepts";
document.querySelectorAll(".seal-card").forEach((card) => {
  card.addEventListener("click", () => {
    document.querySelectorAll(".seal-card").forEach((c) => c.classList.remove("active"));
    card.classList.add("active");
    attendanceChoice = card.dataset.attend;
    document.getElementById("eventsSelectBlock").style.display = attendanceChoice === "Joyfully Accepts" ? "block" : "none";
  });
});

document.getElementById("rsvpForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("guestName").value.trim();
  const count = document.getElementById("guestCount").value;
  const travel = document.getElementById("travelMode").value;
  const note = document.getElementById("guestMessage").value.trim();
  const events = Array.from(document.querySelectorAll('input[name="events"]:checked')).map((el) => el.value);

  const lines = [
    `*Wedding RSVP — Sanjana & Sangamesh*`,
    `Name: ${name}`,
    `Response: ${attendanceChoice}`,
    `Guests: ${count}`,
    attendanceChoice === "Joyfully Accepts" ? `Events: ${events.join(", ") || "All"}` : "",
    `Travel: ${travel}`,
    note ? `Wishes: ${note}` : ""
  ].filter(Boolean).join("\n");

  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines)}`, "_blank", "noopener");
});

const musicBtn = document.getElementById("musicToggle");
const bgMusic = document.getElementById("bgMusic");
musicBtn.addEventListener("click", () => {
  if (bgMusic.paused) {
    bgMusic.play().then(() => musicBtn.classList.add("playing")).catch(() => {});
  } else {
    bgMusic.pause();
    musicBtn.classList.remove("playing");
  }
});

document.getElementById("shareBtn").addEventListener("click", async () => {
  const shareData = {
    title: "Sanjana & Sangamesh — Wedding Invitation",
    text: "You're warmly invited to the wedding of Sanjana & Sangamesh on 12 February 2027!",
    url: window.location.href
  };
  if (navigator.share) {
    navigator.share(shareData).catch(() => {});
  } else {
    navigator.clipboard.writeText(window.location.href);
    alert("Invitation link copied!");
  }
});

const io = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) entry.target.classList.add("visible");
  });
}, { threshold: 0.12 });
document.querySelectorAll(".fade-in").forEach((el) => io.observe(el));
