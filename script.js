// Run Open Invitation Cover immediately
document.addEventListener("DOMContentLoaded", () => {
  const bgMusic = document.getElementById("bgMusic");
  const musicToggle = document.getElementById("musicToggle");
  const inviteCover = document.getElementById("inviteCover");
  const openInviteBtn = document.getElementById("openInviteBtn");

  if (inviteCover && openInviteBtn) {
    document.body.classList.add("cover-open");

    openInviteBtn.addEventListener("click", () => {
      if (bgMusic) {
        bgMusic.volume = 0.5;
        bgMusic.play().then(() => {
          if (musicToggle) musicToggle.classList.add("playing");
        }).catch(() => {});
      }

      inviteCover.classList.add("opening");
      setTimeout(() => {
        inviteCover.classList.add("hidden");
        document.body.classList.remove("cover-open");
      }, 520);
      setTimeout(() => {
        inviteCover.style.display = "none";
      }, 1500);
    });
  }
});

// =========================================================
// 1. TRANSLATIONS (ENGLISH & KANNADA)
// =========================================================
const translations = {
  en: {
    nav_events: "Events",
    nav_story: "Our Story",
    nav_gallery: "Gallery",
    nav_rsvp: "RSVP",
    nav_share: "Share the Love",
    bride_name: "Sanjana",
    groom_name: "Sangamesh",
    hero_together: "Together with their families",
    hero_scroll: "Step into our forever",
    blessing_copy: "With the blessings of our beloved Guru, our parents, and elders, we joyfully invite you to celebrate the union of",
    daughter_of: "Daughter of",
    bride_parents: "Smt. Sujatha L & Sri Shivakumar KG",
    son_of: "Son of",
    groom_parents: "Smt. Vidyavati & Sri Nagaraj Ainapur",
    save_date_eyebrow: "Save The Date",
    scratch_heading: "Scratch to Reveal Our Wedding Date",
    scratch_hint: "Rub the rose-gold foil below with your finger or cursor",
    reveal_day: "FRIDAY",
    reveal_date: "12 February 2027",
    reveal_time: "Muhurtham: 9:23 AM",
    reveal_venue: "Babalad Matha, Kalaburagi (Gulbarga)",
    reveal_tap: "Or tap here to reveal",
    cd_days: "Days",
    cd_hours: "Hours",
    cd_mins: "Mins",
    cd_secs: "Secs",
    save_calendar: "+ Save Muhurtham to Google Calendar",
    events_eyebrow: "The Celebrations",
    events_heading: "Series of Events",
    events_sub: "Join us across Kalaburagi & Bengaluru as we celebrate each cherished ritual",
    lbl_time: "Time",
    lbl_venue: "Venue",
    lbl_address: "Address",
    lbl_attire: "Attire",
    btn_dress: "Show Me the Dress Code",
    btn_loc: "Show Me the Location",
    ev1_date: "Tuesday, 09 February 2027 • Morning",
    ev1_title: "Bale Shastra",
    ev1_desc: "An auspicious morning of green glass bangles, blessings, and cherished family traditions.",
    ev1_time: "10:00 AM",
    ev1_venue: "Sangamesh's Home",
    ev1_addr: "Kalaburagi (Gulbarga), Karnataka",
    ev1_attire: "Traditional Ilkal Sarees (Ladies) • Ivory, Cream or Pastel Kurtas & Traditional Wear (Gents)",
    ev1_note: "Celebrate the charm of North Karnataka weaves and warm morning rituals.",
    ev2_date: "Tuesday, 09 February 2027 • Evening",
    ev2_title: "Mehendi",
    ev2_desc: "Henna patterns, laughter, music, and an evening filled with colour and stories.",
    ev2_time: "5:30 PM onwards",
    ev2_venue: "Sangamesh's Home",
    ev2_addr: "Kalaburagi (Gulbarga), Karnataka",
    ev2_attire: "Every hue except green",
    ev2_note: "Come ready for intricate henna, folk tunes, and festive cheer.",
    ev3_date: "Wednesday, 10 February 2027",
    ev3_title: "Haldi",
    ev3_desc: "A golden splash of turmeric, marigold petals, and joyful blessings under the evening sky.",
    ev3_time: "5:30 PM onwards",
    ev3_venue: "Sangamesh's Home",
    ev3_addr: "Kalaburagi (Gulbarga), Karnataka",
    ev3_attire: "Shades of Yellow (for Guests)",
    ev3_note: "Come dressed in yellow and ready to be drenched in turmeric and laughter.",
    ev4_date: "Friday, 12 February 2027 • Main Ceremony",
    ev4_title: "Muhurtham",
    ev4_desc: "The sacred morning hour when two souls and two families unite in traditional splendour.",
    ev4_time: "9:23 AM",
    ev4_venue: "Babalad Matha, Kalaburagi",
    ev4_attire: "Traditional Indian Attire",
    ev4_note: "Your blessings at the auspicious Muhurtham hour mean the world to us.",
    ev5_date: "Friday, 12 February 2027",
    ev5_title: "The Wedding Celebration",
    ev5_desc: "A hearty wedding feast, warm conversations, and celebrations with everyone we love.",
    ev5_time: "12:30 PM onwards",
    ev5_venue: "Babalad Matha, Kalaburagi",
    ev5_attire: "Festive & Comfortable Traditional",
    ev5_note: "Join us for lunch, photos, and heartfelt toasts right after the ceremony.",
    ev6_date: "Sunday, 14 February 2027 • Bengaluru",
    ev6_title: "Evening Soirée",
    ev6_desc: "An enchanting Valentine's evening reception in Bengaluru with music, dinner, and celebration.",
    ev6_time: "6:30 PM onwards",
    ev6_venue: "Sapthagiri Palace",
    ev6_attire: "Evening Festive, Cocktail, or Traditional",
    ev6_note: "Bring your best smile and your favourite dance-floor energy.",
    story_eyebrow: "Our Journey",
    story_heading: "Our Story & Memories",
    story_quote: "\"It started with a simple hello, and somehow grew into our whole world.\"",
    ch1_tab: "A Simple Hello",
    ch2_tab: "Choosing Each Other",
    ch3_tab: "Two Families, One Heart",
    gallery_eyebrow: "Pre-Wedding Portraits",
    gallery_heading: "Captured Moments",
    gallery_sub: "Swipe or tap the top card to flip through our pre-wedding shoots",
    album_traditional: "Traditional",
    album_pottery: "Pottery Studio",
    travel_eyebrow: "For Our Dear Outstation Guests",
    travel_heading: "A Small Note on Travel",
    travel_copy: "As train reservations to Kalaburagi (Gulbarga) open 60 days in advance and tend to fill up quickly, we gently request you to keep these booking dates in mind so your journey is smooth and comfortable:",
    travel_early_lbl: "Attending Haldi & Mehendi",
    travel_early_date: "Book by 10 December 2026",
    travel_main_lbl: "Attending Muhurtham & Wedding Only",
    travel_main_date: "Book by 13 December 2026",
    travel_sub: "Please share your travel plans in the RSVP below.",
    travel_cta: "Share Travel & RSVP Details ↓",
    rsvp_intro: "Kindly confirm your presence so we can welcome you with warmth.",
    rsvp_name: "Your Full Name *",
    rsvp_contact: "Phone Number (Optional)",
    rsvp_response: "Will You Be Joining Us?",
    rsvp_yes: "Joyfully Accepts",
    rsvp_yes_sub: "Can't wait to celebrate!",
    rsvp_no: "Regretfully Declines",
    rsvp_no_sub: "Sending warm blessings from afar",
    rsvp_guests: "Number of Guests",
    rsvp_events: "Events You Will Attend",
    rsvp_travel: "Travel & Stay Plan",
    rsvp_send_to: "Send RSVP via WhatsApp To",
    rsvp_submit: "Send RSVP on WhatsApp",
    attire_eyebrow: "Attire Inspiration",
    footer_note: "More than anything, we are grateful for the love and warmth you bring into our lives. Having you with us will make our day truly complete."
  },
  kn: {
    nav_events: "ಕಾರ್ಯಕ್ರಮಗಳು",
    nav_story: "ನಮ್ಮ ಕಥೆ",
    nav_gallery: "ಗ್ಯಾಲರಿ",
    nav_rsvp: "ಆರ್‌ಎಸ್‌ವಿಪಿ",
    nav_share: "ಆಮಂತ್ರಣ ಹಂಚಿಕೊಳ್ಳಿ",
    bride_name: "ಸಂಜನ",
    groom_name: "ಸಂಗಮೇಶ್",
    hero_together: "ಕುಟುಂಬದವರೊಂದಿಗೆ",
    hero_scroll: "ನಮ್ಮ ಶುಭ ಪಯಣದತ್ತ",
    blessing_copy: "ನಮ್ಮ ಪರಮಪೂಜ್ಯ ಗುರುಗಳು, ಪೋಷಕರು ಮತ್ತು ಹಿರಿಯರ ಆಶೀರ್ವಾದದೊಂದಿಗೆ, ನಮ್ಮ ವಿವಾಹ ಮಹೋತ್ಸವಕ್ಕೆ ನಿಮ್ಮನ್ನು ಪ್ರೀತಿಯಿಂದ ಆಹ್ವಾನಿಸುತ್ತಿದ್ದೇವೆ",
    daughter_of: "ಪುತ್ರಿ",
    bride_parents: "ಶ್ರೀಮತಿ ಸುಜಾತಾ ಎಲ್ ಮತ್ತು ಶ್ರೀ ಶಿವಕುಮಾರ್ ಕೆ.ಜಿ",
    son_of: "ಪುತ್ರ",
    groom_parents: "ಶ್ರೀಮತಿ ವಿದ್ಯಾವತಿ ಮತ್ತು ಶ್ರೀ ನಾಗರಾಜ್ ಐನಾಪುರ್",
    save_date_eyebrow: "ದಿನಾಂಕವನ್ನು ಗುರುತಿಸಿ",
    scratch_heading: "ವಿವಾಹದ ದಿನಾಂಕ ನೋಡಲು ಸ್ಕ್ರ್ಯಾಚ್ ಮಾಡಿ",
    scratch_hint: "ಕೆಳಗಿನ ರೋಸ್-ಗೋಲ್ಡ್ ಕಾರ್ಡ್ ಅನ್ನು ನಿಮ್ಮ ಬೆರಳಿನಿಂದ ಉಜ್ಜಿ",
    reveal_day: "ಶುಕ್ರವಾರ",
    reveal_date: "12 ಫೆಬ್ರವರಿ 2027",
    reveal_time: "ಮುಹೂರ್ತ: ಬೆಳಿಗ್ಗೆ 9:23",
    reveal_venue: "ಬಬಲಾದ ಮಠ, ಕಲಬುರಗಿ",
    reveal_tap: "ಅಥವಾ ಇಲ್ಲಿ ಟ್ಯಾಪ್ ಮಾಡಿ ನೋಡಿ",
    cd_days: "ದಿನಗಳು",
    cd_hours: "ಗಂಟೆಗಳು",
    cd_mins: "ನಿಮಿಷ",
    cd_secs: "ಸೆಕೆಂಡ್",
    save_calendar: "+ ಗೂಗಲ್ ಕ್ಯಾಲೆಂಡರ್‌ನಲ್ಲಿ ಉಳಿಸಿ",
    events_eyebrow: "ವಿವಾಹದ ಸಂಭ್ರಮ",
    events_heading: "ಕಾರ್ಯಕ್ರಮಗಳ ವಿವರ",
    events_sub: "ಕಲಬುರಗಿ ಮತ್ತು ಬೆಂಗಳೂರಿನಲ್ಲಿ ನಡೆಯುವ ಪ್ರತಿಯೊಂದು ಶುಭ ಕಾರ್ಯಕ್ರಮದಲ್ಲೂ ನಮ್ಮೊಂದಿಗೆ ಭಾಗಿಯಾಗಿ",
    lbl_time: "ಸಮಯ",
    lbl_venue: "ಸ್ಥಳ",
    lbl_address: "ವಿಳಾಸ",
    lbl_attire: "ಉಡುಗೆ",
    btn_dress: "ಉಡುಗೆಯ ವಿವರ ನೋಡಿ",
    btn_loc: "ಸ್ಥಳದ ಮ್ಯಾಪ್ ನೋಡಿ",
    ev1_date: "ಮಂಗಳವಾರ, 09 ಫೆಬ್ರವರಿ 2027 • ಬೆಳಿಗ್ಗೆ",
    ev1_title: "ಬಳೆ ಶಾಸ್ತ್ರ",
    ev1_desc: "ಹಸಿರು ಗಾಜಿನ ಬಳೆಗಳು, ಆಶೀರ್ವಾದ ಮತ್ತು ಕುಟುಂಬದ ಸಾಂಪ್ರದಾಯಿಕ ಸಂಭ್ರಮದ ಶುಭ ಮುಂಜಾನೆ.",
    ev1_time: "ಬೆಳಿಗ್ಗೆ 10:00",
    ev1_venue: "ಸಂಗಮೇಶ್ ಅವರ ನಿವಾಸ",
    ev1_addr: "ಕಲಬುರಗಿ, ಕರ್ನಾಟಕ",
    ev1_attire: "ಸಾಂಪ್ರದಾಯಿಕ ಇಳಕಲ್ ಸೀರೆ (ಮಹಿಳೆಯರು) • ಐವರಿ, ಕ್ರೀಮ್ ಅಥವಾ ಪೇಸ್ಟಲ್ ಕುರ್ತಾ ಮತ್ತು ಸಾಂಪ್ರದಾಯಿಕ ಉಡುಗೆ (ಪುರುಷರು)",
    ev1_note: "ಉತ್ತರ ಕರ್ನಾಟಕದ ಇಳಕಲ್ ಸೀರೆಯ ಸೊಬಗು ಮತ್ತು ಶುಭ ಶಾಸ್ತ್ರದಲ್ಲಿ ಭಾಗಿಯಾಗಿ.",
    ev2_date: "ಮಂಗಳವಾರ, 09 ಫೆಬ್ರವರಿ 2027 • ಸಂಜೆ",
    ev2_title: "ಮೆಹಂದಿ",
    ev2_desc: "ಮೆಹಂದಿಯ ರಂಗು, ಸಂಗೀತ, ನಗು ಮತ್ತು ಬಣ್ಣಗಳಿಂದ ತುಂಬಿದ ಸುಂದರ ಸಂಜೆ.",
    ev2_time: "ಸಂಜೆ 5:30 ರಿಂದ",
    ev2_venue: "ಸಂಗಮೇಶ್ ಅವರ ನಿವಾಸ",
    ev2_addr: "ಕಲಬುರಗಿ, ಕರ್ನಾಟಕ",
    ev2_attire: "ಹಸಿರು ಹೊರತುಪಡಿಸಿ ಉಳಿದೆಲ್ಲಾ ಬಣ್ಣಗಳು",
    ev2_note: "ಸುಂದರ ಮೆಹಂದಿ, ಜಾನಪದ ಹಾಡುಗಳು ಮತ್ತು ಸಂತಸದ ಕ್ಷಣಗಳಿಗೆ ಸಜ್ಜಾಗಿ ಬನ್ನಿ.",
    ev3_date: "ಬುಧವಾರ, 10 ಫೆಬ್ರವರಿ 2027",
    ev3_title: "ಹಳದಿ",
    ev3_desc: "ಅರಿಶಿನದ ಸಿಂಚನ, ಚೆಂಡು ಹೂವಿನ ಅಲಂಕಾರ ಮತ್ತು ಸಂತಸದ ಆಶೀರ್ವಾದಗಳ ಸಂಜೆ.",
    ev3_time: "ಸಂಜೆ 5:30 ರಿಂದ",
    ev3_venue: "ಸಂಗಮೇಶ್ ಅವರ ನಿವಾಸ",
    ev3_addr: "ಕಲಬುರಗಿ, ಕರ್ನಾಟಕ",
    ev3_attire: "ಹಳದಿ ಬಣ್ಣದ ಉಡುಗೆ (ಅತಿಥಿಗಳಿಗೆ)",
    ev3_note: "ಹಳದಿ ಉಡುಗೆ ತೊಟ್ಟು ಅರಿಶಿನ ಮತ್ತು ನಗುವಿನ ಸಂಭ್ರಮದಲ್ಲಿ ಭಾಗಿಯಾಗಿ.",
    ev4_date: "ಶುಕ್ರವಾರ, 12 ಫೆಬ್ರವರಿ 2027 • ಮುಖ್ಯ ವಿವಾಹ",
    ev4_title: "ಮುಹೂರ್ತ",
    ev4_desc: "ಎರಡು ಮನಸ್ಸುಗಳು ಮತ್ತು ಎರಡು ಕುಟುಂಬಗಳು ಸಾಂಪ್ರದಾಯಿಕ ವೈಭವದಲ್ಲಿ ಒಂದಾಗುವ ಶುಭ ಗಳಿಗೆ.",
    ev4_time: "ಬೆಳಿಗ್ಗೆ 9:23",
    ev4_venue: "ಬಬಲಾದ ಮಠ, ಕಲಬುರಗಿ",
    ev4_attire: "ಸಾಂಪ್ರದಾಯಿಕ ಭಾರತೀಯ ಉಡುಗೆ",
    ev4_note: "ಶುಭ ಮುಹೂರ್ತದ ವೇಳೆ ನಿಮ್ಮ ಆಶೀರ್ವಾದವೇ ನಮಗೆ ಅತ್ಯಮೂಲ್ಯ.",
    ev5_date: "ಶುಕ್ರವಾರ, 12 ಫೆಬ್ರವರಿ 2027",
    ev5_title: "ಆರತಕ್ಷತೆ",
    ev5_desc: "ವಿವಾಹದ ಭೋಜನ, ಆತ್ಮೀಯ ಮಾತುಕತೆ ಮತ್ತು ಪ್ರೀತಿಪಾತ್ರರೊಂದಿಗೆ ಸಂಭ್ರಮ.",
    ev5_time: "ಮಧ್ಯಾಹ್ನ 12:30 ರಿಂದ",
    ev5_venue: "ಬಬಲಾದ ಮಠ, ಕಲಬುರಗಿ",
    ev5_attire: "ಹಬ್ಬದ ಮತ್ತು ಆರಾಮದಾಯಕ ಸಾಂಪ್ರದಾಯಿಕ ಉಡುಗೆ",
    ev5_note: "ಮುಹೂರ್ತದ ನಂತರದ ಭೋಜನ ಮತ್ತು ಫೋಟೋ ಸಂಭ್ರಮದಲ್ಲಿ ಜೊತೆಯಾಗಿ.",
    ev6_date: "ಭಾನುವಾರ, 14 ಫೆಬ್ರವರಿ 2027 • ಬೆಂಗಳೂರು",
    ev6_title: "ಸಂಜೆಯ ಸಂಭ್ರಮ",
    ev6_desc: "ಬೆಂಗಳೂರಿನಲ್ಲಿ ಸಂಗೀತ, ಭೋಜನ ಮತ್ತು ಸಂಭ್ರಮದಿಂದ ಕೂಡಿದ ಆರತಕ್ಷತೆ.",
    ev6_time: "ಸಂಜೆ 6:30 ರಿಂದ",
    ev6_venue: "ಸಪ್ತಗಿರಿ ಪ್ಯಾಲೇಸ್",
    ev6_attire: "ಸಂಜೆಯ ಹಬ್ಬದ, ಕಾಕ್‌ಟೇಲ್ ಅಥವಾ ಸಾಂಪ್ರದಾಯಿಕ ಉಡುಗೆ",
    ev6_note: "ನಿಮ್ಮ ಪ್ರೀತಿಯ ಹಾರೈಕೆ ಮತ್ತು ಸಂತಸದೊಂದಿಗೆ ಸಂಭ್ರಮಿಸೋಣ.",
    story_eyebrow: "ನಮ್ಮ ಪಯಣ",
    story_heading: "ನಮ್ಮ ಕಥೆ ಮತ್ತು ನೆನಪುಗಳು",
    story_quote: "\"ಒಂದು ಸರಳ 'ಹಲೋ' ದಿಂದ ಶುರುವಾದ ಪಯಣ, ಹೇಗೋ ನಮ್ಮ ಇಡೀ ಜಗತ್ತಾಗಿ ಬೆಳೆಯಿತು.\"",
    ch1_tab: "ಮೊದಲ ಮಾತು",
    ch2_tab: "ಜೊತೆಯ ಪಯಣ ಮತ್ತು ಕ್ಷಣಗಳು",
    ch3_tab: "ಎರಡು ಕುಟುಂಬ, ಒಂದು ಮನಸ್ಸು",
    gallery_eyebrow: "ಪ್ರೀ-ವೆಡ್ಡಿಂಗ್ ನೆನಪುಗಳು",
    gallery_heading: "ಮಧುರ ಕ್ಷಣಗಳು",
    gallery_sub: "ಮುಂದಿನ ಫೋಟೋ ನೋಡಲು ಕಾರ್ಡ್ ಅನ್ನು ಸ್ವೈಪ್ ಮಾಡಿ ಅಥವಾ ಟ್ಯಾಪ್ ಮಾಡಿ",
    album_traditional: "ಸಾಂಪ್ರದಾಯಿಕ",
    album_pottery: "ಪಾಟರಿ ಸ್ಟುಡಿಯೋ",
    travel_eyebrow: "ಹೊರಊರಿನ ನಮ್ಮ ಆತ್ಮೀಯ ಅತಿಥಿಗಳಿಗೆ",
    travel_heading: "ಪ್ರಯಾಣದ ಕುರಿತು ಒಂದು ಸಣ್ಣ ವಿನಂತಿ",
    travel_copy: "ಕಲಬುರಗಿಗೆ ರೈಲು ಟಿಕೆಟ್ ಬುಕಿಂಗ್ 60 ದಿನಗಳ ಮುಂಚಿತವಾಗಿ ಆರಂಭವಾಗುವುದರಿಂದ ಹಾಗೂ ಬೇಗನೆ ಭರ್ತಿಯಾಗುವುದರಿಂದ, ನಿಮ್ಮ ಪ್ರಯಾಣ ಸುಗಮವಾಗಿರಲು ಈ ದಿನಾಂಕಗಳನ್ನು ಗಮನದಲ್ಲಿಟ್ಟುಕೊಳ್ಳಬೇಕೆಂದು ವಿನಮ್ರವಾಗಿ ವಿನಂತಿಸುತ್ತೇವೆ:",
    travel_early_lbl: "ಹಳದಿ ಮತ್ತು ಮೆಹಂದಿಗೆ ಹಾಜರಾಗುವವರು",
    travel_early_date: "10 ಡಿಸೆಂಬರ್ 2026 ರೊಳಗೆ ಬುಕ್ ಮಾಡಿ",
    travel_main_lbl: "ಮುಹೂರ್ತ ಮತ್ತು ವಿವಾಹಕ್ಕೆ ಮಾತ್ರ",
    travel_main_date: "13 ಡಿಸೆಂಬರ್ 2026 ರೊಳಗೆ ಬುಕ್ ಮಾಡಿ",
    travel_sub: "ದಯವಿಟ್ಟು ಕೆಳಗಿನ RSVP ಯಲ್ಲಿ ನಿಮ್ಮ ಪ್ರಯಾಣದ ವಿವರಗಳನ್ನು ತಿಳಿಸಿ..",
    travel_cta: "ಪ್ರಯಾಣ ಮತ್ತು RSVP ವಿವರಗಳನ್ನು ತಿಳಿಸಿ ↓",
    rsvp_intro: "ನಿಮ್ಮನ್ನು ಆತ್ಮೀಯವಾಗಿ ಸ್ವಾಗತಿಸಲು ದಯವಿಟ್ಟು ನಿಮ್ಮ ಹಾಜರಾತಿಯನ್ನು ತಿಳಿಸಿ.",
    rsvp_name: "ನಿಮ್ಮ ಪೂರ್ಣ ಹೆಸರು *",
    rsvp_contact: "ದೂರವಾಣಿ ಸಂಖ್ಯೆ (ಐಚ್ಛಿಕ)",
    rsvp_response: "ನೀವು ಭಾಗವಹಿಸುತ್ತೀರಾ?",
    rsvp_yes: "ಸಂತೋಷದಿಂದ ಬರುತ್ತೇನೆ",
    rsvp_yes_sub: "ಸಂಭ್ರಮಿಸಲು ಕಾತುರದಿಂದ ಕಾಯುತ್ತಿದ್ದೇವೆ!",
    rsvp_no: "ಬರಲು ಸಾಧ್ಯವಾಗುತ್ತಿಲ್ಲ",
    rsvp_no_sub: "ದೂರದಿಂದಲೇ ಶುಭ ಹಾರೈಕೆಗಳು",
    rsvp_guests: "ಅತಿಥಿಗಳ ಸಂಖ್ಯೆ",
    rsvp_events: "ನೀವು ಭಾಗವಹಿಸುವ ಕಾರ್ಯಕ್ರಮಗಳು",
    rsvp_travel: "ಪ್ರಯಾಣದ ವಿವರ",
    rsvp_send_to: "ವಾಟ್ಸಾಪ್ RSVP ಯಾರಿಗೆ ಕಳುಹಿಸಬೇಕು",
    rsvp_submit: "ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ RSVP ಕಳುಹಿಸಿ",
    attire_eyebrow: "ಉಡುಗೆಯ ಸ್ಫೂರ್ತಿ",
    footer_note: "ಎಲ್ಲದಕ್ಕಿಂತ ಹೆಚ್ಚಾಗಿ, ನೀವು ನಮ್ಮ ಬದುಕಿಗೆ ತಂದಿರುವ ಪ್ರೀತಿ ಮತ್ತು ಆತ್ಮೀಯತೆಗೆ ನಾವು ಸದಾ ಕೃತಜ್ಞರಾಗಿದ್ದೇವೆ. ನಿಮ್ಮ ಉಪಸ್ಥಿತಿಯೇ ನಮ್ಮ ಈ ಶುಭ ದಿನವನ್ನು ನಿಜವಾಗಿಯೂ ಪರಿಪೂರ್ಣಗೊಳಿಸುತ್ತದೆ."
  }
};

const dressDetails = {
  en: {
    ev1: {
      title: "Bale Shastra — Dress Code",
      body: "Traditional Ilkal Sarees for the ladies; Ivory, Cream or Pastel Kurtas & Traditional Wear for the gents.",
      images: ["images/attire/bale-ladies.jpeg", "images/attire/bale-gents.jpeg"]
    },
    ev2: {
      title: "Mehendi — Dress Code",
      body: "Every hue except green! Pick vibrant pinks, peaches, pastels, or jewel tones so the bride's mehendi greens shine.",
      images: ["images/attire/mehendi-ladies.jpeg", "images/attire/mehendi-gents.jpeg"]
    },
    ev3: {
      title: "Haldi — Dress Code",
      body: "Shades of Yellow for all guests — mustard, marigold, lemon, or pastel yellow in comfortable fabrics ready for turmeric.",
      images: ["images/attire/haldi-ladies.jpeg", "images/attire/haldi-gents.jpeg"]
    },
    ev4: {
      title: "Muhurtham — Dress Code",
      body: "Traditional Indian silk sarees, kurtas, panche, and festive wear.",
      images: ["images/attire/muhurtham-ladies.jpeg", "images/attire/muhurtham-gents.jpeg"]
    },
    ev5: {
      title: "The Wedding Celebration — Dress Code",
      body: "Festive & Comfortable Traditional — wear whatever makes you feel celebratory and at ease.",
      images: ["images/attire/wedding_celebration.jpeg"]
    },
    ev6: {
      title: "Evening Soirée — Dress Code",
      body: "Evening Festive, Cocktail, or Traditional attire.",
      images: ["images/attire/evening_soiree.jpg"]
    }
  },
  kn: {
    ev1: {
      title: "ಬಳೆ ಶಾಸ್ತ್ರ — ಉಡುಗೆ",
      body: "ಮಹಿಳೆಯರಿಗೆ ಸಾಂಪ್ರದಾಯಿಕ ಇಳಕಲ್ ಸೀರೆ; ಪುರುಷರಿಗೆ ಐವರಿ, ಕ್ರೀಮ್ ಅಥವಾ ಪೇಸ್ಟಲ್ ಕುರ್ತಾ ಮತ್ತು ಸಾಂಪ್ರದಾಯಿಕ ಉಡುಗೆ.",
      images: ["images/attire/bale-ladies.jpeg", "images/attire/bale-gents.jpeg"]
    },
    ev2: {
      title: "ಮೆಹಂದಿ — ಉಡುಗೆ",
      body: "ಹಸಿರು ಹೊರತುಪಡಿಸಿ ಉಳಿದೆಲ್ಲಾ ಬಣ್ಣಗಳು — ಗುಲಾಬಿ, ಪೀಚ್, ಹಳದಿ ಅಥವಾ ಪೇಸ್ಟಲ್ ಬಣ್ಣದ ಸುಂದರ ಉಡುಗೆ ಧರಿಸಿ.",
      images: ["images/attire/mehendi-ladies.jpeg", "images/attire/mehendi-gents.jpeg"]
    },
    ev3: {
      title: "ಹಳದಿ — ಉಡುಗೆ",
      body: "ಎಲ್ಲಾ ಅತಿಥಿಗಳಿಗೆ ಹಳದಿ ಬಣ್ಣದ ಉಡುಗೆ — ಅರಿಶಿನದ ಸಂಭ್ರಮಕ್ಕೆ ಸೂಕ್ತವಾದ ಆರಾಮದಾಯಕ ಉಡುಗೆ.",
      images: ["images/attire/haldi-ladies.jpeg", "images/attire/haldi-gents.jpeg"]
    },
    ev4: {
      title: "ಮುಹೂರ್ತ — ಉಡುಗೆ",
      body: "ಸಾಂಪ್ರದಾಯಿಕ ಭಾರತೀಯ ರೇಷ್ಮೆ ಸೀರೆ, ಕುರ್ತಾ, ಪಂಚೆ ಮತ್ತು ಹಬ್ಬದ ಉಡುಗೆ.",
      images: ["images/attire/muhurtham-ladies.jpeg", "images/attire/muhurtham-gents.jpeg"]
    },
    ev5: {
      title: "ಆರತಕ್ಷತೆ — ಉಡುಗೆ",
      body: "ಹಬ್ಬದ ಮತ್ತು ಆರಾಮದಾಯಕ ಸಾಂಪ್ರದಾಯಿಕ ಉಡುಗೆ.",
      images: ["images/attire/wedding_celebration.jpeg"]
    },
    ev6: {
      title: "ಸಂಜೆಯ ಸಂಭ್ರಮ — ಉಡುಗೆ",
      body: "ಸಂಜೆಯ ಹಬ್ಬದ, ಕಾಕ್‌ಟೇಲ್ ಅಥವಾ ಸಾಂಪ್ರದಾಯಿಕ ಉಡುಗೆ.",
      images: ["images/attire/evening_soiree.jpg"]
    }
  }
}; 

// Preload all attire inspiration images in the background after page load
window.addEventListener("load", () => {
  setTimeout(() => {
    const urls = new Set();
    Object.values(dressDetails.en).forEach((ev) => {
      if (Array.isArray(ev.images)) {
        ev.images.forEach((src) => urls.add(src));
      }
    });
    urls.forEach((src) => {
      const img = new Image();
      img.decoding = "async";
      img.src = src;
    });
  }, 1500);
});

// Preload pre-wedding album images in the background after page load
window.addEventListener("load", () => {
  setTimeout(() => {
    if (typeof albums === "undefined") return;
    const urls = new Set();
    Object.values(albums).forEach((list) => {
      if (Array.isArray(list)) {
        list.forEach((item) => {
          if (item && item.src) urls.add(item.src);
        });
      }
    });
    urls.forEach((src) => {
      const img = new Image();
      img.decoding = "async";
      img.src = src;
    });
  }, 2000);
});

// =========================================================
// 2. OUR STORY CHAPTERS (UNTOUCHED CHAPTERS & CAPTIONS)
// =========================================================
const storyChapters = {
  ch1: {
    en: {
      eyebrow: "How It Began",
      title: "A Simple Hello",
      body: "In the quiet hush of a world on pause, two classmates found a gentle spark nobody saw coming. A simple hello turned into endless conversations, laughter-filled video calls, and hours that always felt a little too short.",
      quote: "\"It started with a simple hello, and somehow grew into our whole world.\""
    },
    kn: {
      eyebrow: "ಮಧುರ ಆರಂಭ",
      title: "ಮೊದಲ ಮಾತು",
      body: "ನಿಶ್ಶಬ್ದದ, ಅನಿಶ್ಚಿತ ದಿನಗಳ ಮಧ್ಯೆ ಇಬ್ಬರು ಸಹಪಾಠಿಗಳ ನಡುವೆ ಒಂದು ಅನಿರೀಕ್ಷಿತ ಬೆಸುಗೆ ಮೂಡಿತು. ಒಂದು ಸರಳ ಹಲೋ ಕೊನೆಯಿಲ್ಲದ ಮಾತುಗಳಾಗಿ, ನಗು ತುಂಬಿದ ವಿಡಿಯೋ ಕರೆಗಳಾಗಿ, ಎಂದೂ ಸಾಲದೆನಿಸುವಷ್ಟು ಸುಂದರ ಘಳಿಗೆಗಳಾಗಿ ಬದಲಾಯಿತು.",
      quote: "\"ಒಂದು ಸರಳ 'ಹಲೋ' ದಿಂದ ಶುರುವಾದ ಪಯಣ, ಹೇಗೋ ನಮ್ಮ ಇಡೀ ಜಗತ್ತಾಗಿ ಬೆಳೆಯಿತು.\""
    },
    photos: [
      { src: "images/our_story_pics/chapter_1/early_moments_1.jpg", caption: "Where it all began" },
      { src: "images/our_story_pics/chapter_1/early_moments_2.jpg", caption: "Endless talks & smiles" },
      { src: "images/our_story_pics/chapter_1/early_moments_3.jpg", caption: "From classmates to best friends" },
      { src: "images/our_story_pics/chapter_1/early_moments_4.jpg", caption: "Kalaburagi to Bengaluru days" },
      { src: "images/our_story_pics/chapter_1/early_moments_5.jpg", caption: "Little moments that meant everything" },
      { src: "images/our_story_pics/chapter_1/early_moments_6.jpg", caption: "Hours that never felt enough" },
      { src: "images/our_story_pics/chapter_1/early_moments_7.jpg", caption: "Friendship turning into love" }
    ]
  },
  ch2: {
    en: {
      eyebrow: "Growing Together",
      title: "Choosing Each Other",
      body: "What started as a warm friendship softly blossomed into something deeper, until two hearts found a home in each other. Through spontaneous trips, birthday surprises, and endless laughter and fun along the way—across changing seasons and growing dreams—we discovered that love isn't just about finding someone, it's about choosing each other, every single day.",
      quote: "\"Two hearts that found a home in each other.\""
    },
    kn: {
      eyebrow: "ಪ್ರೀತಿಯ ಪಯಣ",
      title: "ಪ್ರೀತಿಯ ಪಯಣ",
      body: "ಸುಂದರ ಸ್ನೇಹವಾಗಿ ಶುರುವಾದ ನಮ್ಮ ಪಯಣ, ನಿಧಾನವಾಗಿ ಆಳವಾದ ಪ್ರೀತಿಯಾಗಿ ಅರಳಿ, ಎರಡು ಹೃದಯಗಳು ಒಂದನ್ನೊಂದು ತಮ್ಮ ಮನೆಯಾಗಿಸಿಕೊಂಡವು. ಜೊತೆಯಾಗಿ ಮಾಡಿದ ಪ್ರವಾಸಗಳು, ಸಡಗರದ ಹುಟ್ಟುಹಬ್ಬಗಳು ಮತ್ತು ನಗು-ಹಾಸ್ಯದ ಮಧುರ ಕ್ಷಣಗಳ ನಡುವೆ—ಬದಲಾಗುವ ಕಾಲ ಮತ್ತು ಬೆಳೆಯುವ ಕನಸುಗಳ ಜೊತೆಗೆ—ಪ್ರೀತಿ ಎಂದರೆ ಪ್ರತಿದಿನವೂ ಒಬ್ಬರನ್ನೊಬ್ಬರು ಪ್ರೀತಿಯಿಂದ ಆಯ್ಕೆ ಮಾಡಿಕೊಳ್ಳುವುದು ಎಂಬುದನ್ನು ನಾವು ಕಂಡುಕೊಂಡೆವು.",
      quote: "\"ಎರಡು ಹೃದಯಗಳು ಒಂದನ್ನೊಂದು ತಮ್ಮ ಮನೆಯಾಗಿಸಿಕೊಂಡ ಕ್ಷಣ.\""
    },
    photos: [
      { src: "images/our_story_pics/chapter_2/birthday_1.jpg", caption: "Birthday smiles & celebrations", landscape: true },
      { src: "images/our_story_pics/chapter_2/birthday_2.jpg", caption: "Another year celebrating together" },
      { src: "images/our_story_pics/chapter_2/birthday_4.jpg", caption: "Making every birthday special" },
      { src: "images/our_story_pics/chapter_2/trip_1.jpg", caption: "Spontaneous getaways", },
      { src: "images/our_story_pics/chapter_2/trip_2.jpg", caption: "Collecting miles & memories", landscape: true },
      { src: "images/our_story_pics/chapter_2/trip_3.jpg", caption: "Favourite travel partner" },
      { src: "images/our_story_pics/chapter_2/trip_4.jpg", caption: "Through every season together", },
      { src: "images/our_story_pics/chapter_2/trip_5.jpg", caption: "Quiet escapes & endless talks" },
      { src: "images/our_story_pics/chapter_2/trip_6.jpg", caption: "Choosing each other every day" }
    ]
  },
  ch3: {
    en: {
      eyebrow: "Blessings & Union",
      title: "Two Families, One Heart",
      body: "As our bond grew deeper, love found its way home to our families too. Surrounded by the joy and warmth of our engagement, two families, two cultures, and countless blessings came together to celebrate what our hearts had always known.",
      quote: "\"Two families, two cultures, and countless blessings.\""
    },
    kn: {
      eyebrow: "ಕುಟುಂಬದ ಆಶೀರ್ವಾದ",
      title: "ಎರಡು ಕುಟುಂಬ, ಒಂದು ಮನಸ್ಸು",
      body: "ನಮ್ಮ ಬಂಧ ಇನ್ನಷ್ಟು ಗಟ್ಟಿಯಾದಂತೆ, ನಮ್ಮ ಪ್ರೀತಿ ನಮ್ಮ ಕುಟುಂಬಗಳಿಗೂ ಹತ್ತಿರವಾಯಿತು. ನಮ್ಮ ನಿಶ್ಚಿತಾರ್ಥದ ಸಂತಸ ಮತ್ತು ಆತ್ಮೀಯತೆಯ ನಡುವೆ, ಎರಡು ಕುಟುಂಬಗಳು, ಎರಡು ಸಂಸ್ಕೃತಿಗಳು ಮತ್ತು ಅಸಂಖ್ಯಾತ ಆಶೀರ್ವಾದಗಳು ಒಂದಾಗಿ, ನಮ್ಮ ಹೃದಯಗಳು ಮೊದಲೇ ಅರಿತಿದ್ದ ಸಂತಸವನ್ನು ಸಂಭ್ರಮಿಸಿದವು.",
      quote: "\"ಎರಡು ಕುಟುಂಬಗಳು, ಎರಡು ಸಂಸ್ಕೃತಿಗಳು ಮತ್ತು ಹಿರಿಯರ ಆಶೀರ್ವಾದ.\""
    },
    photos: [
      { src: "images/our_story_pics/chapter_3/family_first_meet_1.jpg", caption: "When our families first met", landscape: true },
      { src: "images/our_story_pics/chapter_3/family_first_meet_2.jpg", caption: "Warmth, smiles & open arms", landscape: true },
      { src: "images/our_story_pics/chapter_3/family_first_meet_3.jpg", caption: "Two worlds coming together", },
      { src: "images/our_story_pics/chapter_3/engagement_1.jpeg", caption: "The ring & the promise" },
      { src: "images/our_story_pics/chapter_3/engagement_2.jpeg", caption: "Blessed by both families", landscape: true },
      { src: "images/our_story_pics/chapter_3/engagement_3.jpeg", caption: "A joyful beginning", landscape: true },
      { src: "images/our_story_pics/chapter_3/engagement_4.jpeg", caption: "Officially #Sanmesh", landscape: true }
    ]
  }
};

// =========================================================
// 3. LANGUAGE SWITCHER
// =========================================================
let currentLang = new URLSearchParams(window.location.search).get("lang") === "kn" ? "kn" : "en";
let activeChapter = "ch1";
let activeStoryIndex = 0;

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

  renderStoryChapter();
}

document.querySelectorAll(".lang-btn").forEach((btn) => {
  btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
});

// =========================================================
// 4. FALLING HERO GLITTER (PAUSES OFF-SCREEN)
// =========================================================
const glitterCanvas = document.getElementById("glitterCanvas");
if (glitterCanvas) {
  const ctx = glitterCanvas.getContext("2d");
  const isMobile = window.innerWidth < 768;
  let particles = [];
  let glitterVisible = true;
  let rafId = null;

  function resizeGlitter() {
    glitterCanvas.width = glitterCanvas.offsetWidth;
    glitterCanvas.height = glitterCanvas.offsetHeight;
  }

  function createParticles() {
    const count = isMobile ? 14 : 42;
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * glitterCanvas.width,
      y: Math.random() * glitterCanvas.height,
      r: Math.random() * 2 + 0.8,
      speedY: Math.random() * 0.45 + 0.18,
      driftX: (Math.random() - 0.5) * 0.25,
      alpha: Math.random() * 0.65 + 0.25,
      pulse: Math.random() * Math.PI * 2
    }));
  }

  function drawGlitter() {
    if (!glitterVisible) return;
    ctx.clearRect(0, 0, glitterCanvas.width, glitterCanvas.height);
    for (const p of particles) {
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
    }
    rafId = requestAnimationFrame(drawGlitter);
  }

  resizeGlitter();
  createParticles();
  drawGlitter();
  window.addEventListener("resize", () => {
    resizeGlitter();
    createParticles();
  }, { passive: true });

  if ("IntersectionObserver" in window) {
    new IntersectionObserver((entries) => {
      glitterVisible = entries[0].isIntersecting;
      if (glitterVisible) {
        cancelAnimationFrame(rafId);
        drawGlitter();
      }
    }).observe(glitterCanvas);
  }
}

// =========================================================
// 5. SCRATCH CARD + PINK HEART BLAST CONFETTI
// =========================================================
const scratchCanvas = document.getElementById("scratchCanvas");
const revealFallbackBtn = document.getElementById("revealFallbackBtn");
let hasRevealed = false;

function launchHeartConfetti() {
  const container = document.getElementById("petalContainer");
  const scratchBox = document.querySelector(".scratch-card");
  if (!container || !scratchBox) return;

  const rect = scratchBox.getBoundingClientRect();
  const originX = rect.left + rect.width / 2;
  const originY = rect.top + rect.height / 2;

  const pinkShades = [
    "#E9789B",
    "#D94B7A",
    "#F4A6BE",
    "#C23B68",
    "#F7C1D1",
    "#B8335E"
  ];

  const heartCount = 46;
  for (let i = 0; i < heartCount; i++) {
    const color = pinkShades[Math.floor(Math.random() * pinkShades.length)];
    const size = Math.floor(Math.random() * 14) + 14;
    const angle = Math.random() * Math.PI * 2;
    const distance = 110 + Math.random() * 230;
    const tx = Math.cos(angle) * distance;
    const ty = Math.sin(angle) * distance - 35;
    const rot = (Math.random() - 0.5) * 320;
    const dur = (1.25 + Math.random() * 0.95).toFixed(2);
    const scale = (0.8 + Math.random() * 0.6).toFixed(2);

    const heart = document.createElement("div");
    heart.className = "heart-confetti";
    heart.style.setProperty("--start-x", `${originX}px`);
    heart.style.setProperty("--start-y", `${originY}px`);
    heart.style.setProperty("--tx", `${tx.toFixed(1)}px`);
    heart.style.setProperty("--ty", `${ty.toFixed(1)}px`);
    heart.style.setProperty("--rot", `${rot.toFixed(0)}deg`);
    heart.style.setProperty("--dur", `${dur}s`);
    heart.style.setProperty("--scale", scale);
    heart.style.animationDelay = `${(Math.random() * 0.12).toFixed(2)}s`;

    heart.innerHTML = `
      <svg viewBox="0 0 32 32" width="${size}" height="${size}" fill="${color}">
        <path d="M16 28.5 C16 28.5 3.5 20.6 3.5 11.4 C3.5 7.2 6.8 4 10.8 4 C13.2 4 15.1 5.2 16 7.1 C16.9 5.2 18.8 4 21.2 4 C25.2 4 28.5 7.2 28.5 11.4 C28.5 20.6 16 28.5 16 28.5 Z"/>
      </svg>
    `;

    container.appendChild(heart);
    setTimeout(() => heart.remove(), 2500);
  }
}

function completeScratchReveal() {
  if (hasRevealed) return;
  hasRevealed = true;
  scratchCanvas.classList.add("revealed");
  if (revealFallbackBtn) revealFallbackBtn.style.display = "none";
  launchHeartConfetti();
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
// 6. LIVE COUNTDOWN TIMER (12 FEB 2027, 9:23 AM IST)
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
// 7. STORYBOOK STACK & PRE-WEDDING POLAROID GALLERY
// =========================================================
const albums = {
  traditional: [
    { src: "images/Pre-Wedding_Traditional/DSC06957.jpg", caption: "A little romance, a little mischief, and a lifetime of us" },
    { src: "images/Pre-Wedding_Traditional/DSC07081.jpg", caption: "In a thousand little ways, I keep falling for you" },
    { src: "images/Pre-Wedding_Traditional/DSC07136.jpg", caption: "Between floating petals and quiet glances, time seems to pause just for us" },
    { src: "images/Pre-Wedding_Traditional/DSC07148.jpg", caption: "Not because of fate, But because my heart knows no other way" },
    { src: "images/Pre-Wedding_Traditional/DSC07153.jpg", caption: "Every bit of this feels right" },
    { src: "images/Pre-Wedding_Traditional/DSC07294.jpg", caption: "He looks, I blush. And the story goes on" },
    { src: "images/Pre-Wedding_Traditional/DSC07316.jpg", caption: "In your eyes, I've found my favourite story" }
  ],
  pottery: [
  { src: "images/Pre-Wedding_Pottery/pottery_1.jpg", caption: "You + Me + Golden Hour = Everything" },
  { src: "images/Pre-Wedding_Pottery/pottery_2.jpg", caption: "Closer to you is my favourite place to be" },
  { src: "images/Pre-Wedding_Pottery/pottery_3.jpg", caption: "Before the clay and the chaos-just the two of us" },
  { src: "images/Pre-Wedding_Pottery/pottery_4.jpg", caption: "Clay on our hands, butterflies in our hearts" },
  { src: "images/Pre-Wedding_Pottery/pottery_5.jpg", caption: "Spinning into forever with my favourite partner" },
  { src: "images/Pre-Wedding_Pottery/pottery_6.jpg", caption: "Forget the pottery-you're my favourite" },
  { src: "images/Pre-Wedding_Pottery/pottery_7.jpg", caption: "Right where I belong-covered in clay and wrapped in your arms" }
]
};

let activeAlbum = "traditional";
let activeIndex = 0;

const storyPhotoStack = document.getElementById("storyPhotoStack");
const storyStackCounter = document.getElementById("storyStackCounter");
const photoStack = document.getElementById("photoStack");
const stackCounter = document.getElementById("stackCounter");

function buildPolaroidStack(containerEl, counterEl, list, currentIdx, onCycle) {
  if (!containerEl || !counterEl) return;
  containerEl.innerHTML = "";
  const total = list.length;
  counterEl.textContent = `${currentIdx + 1} / ${total}`;

  for (let offset = total - 1; offset >= 0; offset--) {
    const idx = (currentIdx + offset) % total;
    const item = list[idx];
    const card = document.createElement("div");
card.className = item.landscape ? "polaroid-card polaroid-card--landscape" : "polaroid-card";
    const angle = offset === 0 ? 0 : offset % 2 === 1 ? -3.5 * Math.min(offset, 2) : 3.2 * Math.min(offset, 2);
    const scale = 1 - Math.min(offset, 3) * 0.04;
    const shiftY = Math.min(offset, 3) * 6;
    card.style.transform = `translateY(${shiftY}px) scale(${scale}) rotate(${angle}deg)`;
    card.style.zIndex = total - offset;
    card.style.opacity = offset > 3 ? 0 : 1;

    card.innerHTML = `
      <div class="polaroid-frame">
        <img src="${item.src}" alt="${item.caption}" decoding="async" onerror="this.style.display='none'; this.nextElementSibling.style.display='block';" />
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

function renderStoryChapter() {
  const ch = storyChapters[activeChapter];
  const copy = ch[currentLang] || ch.en;
  const eyebrowEl = document.getElementById("storyCardEyebrow");
  const titleEl = document.getElementById("storyCardTitle");
  const bodyEl = document.getElementById("storyCardBody");
  const quoteEl = document.getElementById("storyCardQuote");

  if (eyebrowEl) eyebrowEl.textContent = copy.eyebrow;
  if (titleEl) titleEl.textContent = copy.title;
  if (bodyEl) bodyEl.textContent = copy.body;
  if (quoteEl) quoteEl.textContent = copy.quote;

  buildPolaroidStack(storyPhotoStack, storyStackCounter, ch.photos, activeStoryIndex, cycleStoryCard);
}

function cycleStoryCard(direction = 1) {
  const topCard = storyPhotoStack ? storyPhotoStack.lastElementChild : null;
  if (topCard) {
    topCard.classList.add(direction > 0 ? "swiping-left" : "swiping-right");
  }
  setTimeout(() => {
    const len = storyChapters[activeChapter].photos.length;
    activeStoryIndex = (activeStoryIndex + direction + len) % len;
    renderStoryChapter();
  }, 240);
}

function renderStack() {
  buildPolaroidStack(photoStack, stackCounter, albums[activeAlbum], activeIndex, cycleCard);
}

function cycleCard(direction = 1) {
  const topCard = photoStack ? photoStack.lastElementChild : null;
  if (topCard) {
    topCard.classList.add(direction > 0 ? "swiping-left" : "swiping-right");
  }
  setTimeout(() => {
    const len = albums[activeAlbum].length;
    activeIndex = (activeIndex + direction + len) % len;
    renderStack();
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
    activeChapter = tab.dataset.chapter;
    activeStoryIndex = 0;
    renderStoryChapter();
  });
});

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
    renderStack();
  });
});

document.getElementById("storyPrevBtn").addEventListener("click", () => cycleStoryCard(-1));
document.getElementById("storyNextBtn").addEventListener("click", () => cycleStoryCard(1));
document.getElementById("prevCardBtn").addEventListener("click", () => cycleCard(-1));
document.getElementById("nextCardBtn").addEventListener("click", () => cycleCard(1));

// Lightbox for Story & Pre-Wedding Galleries
const lightboxModal = document.getElementById("lightboxModal");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxCaption = document.getElementById("lightboxCaption");

function openLightbox(item) {
  lightboxImg.src = item.src;
  lightboxCaption.textContent = item.caption;
  lightboxModal.hidden = false;
}

document.getElementById("storyExpandBtn").addEventListener("click", () => {
  openLightbox(storyChapters[activeChapter].photos[activeStoryIndex]);
});

document.getElementById("expandCardBtn").addEventListener("click", () => {
  openLightbox(albums[activeAlbum][activeIndex]);
});

document.getElementById("closeLightbox").addEventListener("click", () => (lightboxModal.hidden = true));
lightboxModal.addEventListener("click", (e) => {
  if (e.target === lightboxModal) lightboxModal.hidden = true;
});

applyLanguage(currentLang);
renderStack();

// =========================================================
// 8. DRESS CODE INSPIRATION MODAL
// =========================================================
const dressModal = document.getElementById("dressModal");
const dressModalTitle = document.getElementById("dressModalTitle");
const dressModalBody = document.getElementById("dressModalBody");
const dressModalImages = document.getElementById("dressModalImages");

document.querySelectorAll(".dress-trigger").forEach((btn) => {
  btn.addEventListener("click", () => {
    const key = btn.dataset.eventKey;
    const info = dressDetails[currentLang][key] || dressDetails.en[key];
    dressModalTitle.textContent = info.title;
    dressModalBody.textContent = info.body;
    dressModalImages.innerHTML = "";

    if (info.images && info.images.length) {
      info.images.forEach((src) => {
        const img = document.createElement("img");
        img.src = src;
        img.alt = info.title;
        img.loading = "lazy";
        img.onerror = () => img.remove();
        dressModalImages.appendChild(img);
      });
    }

    dressModal.hidden = false;
  });
});

document.getElementById("closeModal").addEventListener("click", () => (dressModal.hidden = true));
dressModal.addEventListener("click", (e) => {
  if (e.target === dressModal) dressModal.hidden = true;
});

// =========================================================
// 9. ENVELOPE OPEN COVER, MUSIC TOGGLE & SHARE BUTTON
// =========================================================
const bgMusic = document.getElementById("bgMusic");
const musicToggle = document.getElementById("musicToggle");
const inviteCover = document.getElementById("inviteCover");
const openInviteBtn = document.getElementById("openInviteBtn");
let isPlaying = false;

function playMusic() {
  if (!bgMusic) return;
  bgMusic.volume = 0.5;
  bgMusic.play().then(() => {
    isPlaying = true;
    if (musicToggle) musicToggle.classList.add("playing");
  }).catch(() => {});
}

if (musicToggle && bgMusic) {
  musicToggle.addEventListener("click", () => {
    if (!isPlaying) {
      bgMusic.volume = 0.5;
      bgMusic.play().then(() => {
        isPlaying = true;
        musicToggle.classList.add("playing");
      }).catch(() => {
        alert("Upload your flute track to audio/flute.mp3 to enable background music.");
      });
    } else {
      bgMusic.pause();
      isPlaying = false;
      musicToggle.classList.remove("playing");
    }
  });
}

document.getElementById("shareBtn").addEventListener("click", async () => {
  const shareUrl = currentLang === "kn"
    ? `${window.location.origin}${window.location.pathname}?lang=kn`
    : "https://sanmesh317.github.io/sanjana-sangamesh-dream-wedding/";

  const shareText = [
    "॥ श्री गणेशाय नमः ॥",
    "ಶ್ರೀ ಗುರುಚನ್ನವೀರೇಶ್ವರ ಕೃಪಾ",
    "",
    "With the blessings of our Guru, parents, and elders, you're warmly invited to celebrate the wedding of *Sanjana & Sangamesh* ✨",
    "",
    "🗓️ *12 February 2027* — Muhurtham & Wedding Celebration, Kalaburagi",
    "🗓️ *14 February 2027* — Evening Soirée, Bengaluru",
    "",
    "Kindly fill out the RSVP form on the invitation page",
    "Open the link to join the joy of our wedding festivities:"
  ].join("\n");

  const fullMessage = `${shareText}\n${shareUrl}`;

  if (navigator.share) {
    try {
      await navigator.share({
        title: "Sanjana & Sangamesh — Wedding Invitation",
        text: shareText,
        url: shareUrl
      });
      return;
    } catch (err) {
      if (err && err.name === "AbortError") return;
    }
  }

  try {
    await navigator.clipboard.writeText(fullMessage);
    alert("Invitation message and link copied! You can paste it directly into WhatsApp.");
  } catch (_) {
    prompt("Copy this invitation message:", fullMessage);
  }
});

// =========================================================
// 10. INTERACTIVE RSVP (WAX SEALS + WHATSAPP)
// =========================================================
const attendanceInput = document.getElementById("attendanceValue");
document.querySelectorAll(".seal-card").forEach((card) => {
  card.addEventListener("click", () => {
    document.querySelectorAll(".seal-card").forEach((c) => c.classList.remove("active"));
    card.classList.add("active");
    attendanceInput.value = card.dataset.value;
  });
});

const GOOGLE_SHEET_WEB_APP_URL = "https://script.google.com/macros/s/AKfycbxPFBflW2xCXSOhQ4lKqTlhZt8Pm97kfHr1FnFCJc86mcKoa8D_8QtBC7H0Fs3zNhC-5g/exec";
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
if (GOOGLE_SHEET_WEB_APP_URL && !GOOGLE_SHEET_WEB_APP_URL.startsWith("YOUR_")) {
  fetch(GOOGLE_SHEET_WEB_APP_URL, {
    method: "POST",
    mode: "no-cors",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify({
      name,
      contact,
      attendance,
      guests,
      events,
      travel
    })
  }).catch(() => {});
}
  window.open(`https://wa.me/${target}?text=${encodeURIComponent(msg)}`, "_blank");
});

// =========================================================
// 11. SCROLL FADE-IN OBSERVER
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
