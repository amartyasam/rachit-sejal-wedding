/* =====================================================================
   RACHIT & SEJAL: ALL EDITABLE DETAILS LIVE IN THIS FILE
   Change the text between the quotes, save, and refresh index.html.
   Anything marked TO BE SHARED is waiting for the client.
   ===================================================================== */
window.INVITE = {

  /* ---------- The couple ---------- */
  groom: { first: "Rachit", full: "Rachit Kedia", photo: "images/groom.webp" },
  bride: { first: "Sejal",  full: "Sejal Dalmia", photo: "images/bride.webp" },
  namesFirst: "groom",            /* "groom" or "bride": whose name comes first */
  couplePhoto: "images/couple.webp",
  initials: "R S",

  /* ---------- Opening screen and cover ---------- */
  tapText: "Tap to reveal",
  coverLine: "We're so happy to celebrate these days with you in",
  place: "Puri",
  coverDates: "14th, 15th & 16th February 2027",
  hashtag: "#RachitKiSejal",       /* PLACEHOLDER: replace with the couple's hashtag */

  /* ---------- Ganesh ji invitation slide ---------- */
  invitation: {
    shlokaTop: "॥ श्री गणेशाय नमः ॥",
    shloka: "वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ ।\nनिर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा ॥",
    opening: "With the blessings of Shri Ganesh ji and our elders, we joyfully invite you and your family to the wedding celebrations of",
    groomLines: [
      "Grandson of Shri Satyanarayan Kedia & Shrimati Nirmala Devi Kedia",
      "Son of Mr Sajjan Kedia & Mrs Sushma Kedia"
    ],
    brideLines: [
      "Granddaughter of Shri Bijay Kumar Dalmia & Shrimati Sushila Devi",
      "Daughter of Mr Shiv Kumar Dalmia & Mrs Kavita Devi"
    ],
    when: "14th, 15th & 16th February 2027 · Sterling Puri",
    closing: "Your presence and blessings will make our celebrations complete.",
    regards: "Regards, Kedia & Dalmia Family"
  },

  /* ---------- Countdown ---------- */
  countdownTo: "2027-02-16T19:30:00+05:30",
  countdownLabel: "Until 14th, 15th & 16th February 2027",

  /* ---------- Bride & groom section ---------- */
  blessing: "With the divine blessings of God, we request your graceful presence at the wedding celebration of",

  /* ---------- Our story: photo + caption, in this order ---------- */
  storyIntro: "",                 /* TO BE SHARED: how they met */
  story: [
    { pos: "18% 50%", photo: "images/story-1.webp", caption: "You are my favourite hello and my forever kind of love." },
    { photo: "images/story-2.webp", caption: "You're my once upon a time and my happily ever after." },
    { pos: "68% 50%", photo: "images/story-3.webp", caption: "Our parents said YES before we could say NO!" },
    { photo: "images/story-4.webp", caption: "He's her favourite notification, she's his favourite headache!" },
    { photo: "images/story-5.webp", caption: "The rumours are true. We're stuck with each other forever!" },
    { photo: "images/story-6.webp", caption: "After endless talks, fights and drama, we finally said YES to forever!" },
    { pos: "55% 50%", photo: "images/story-7.webp", caption: "A new chapter, a shared dream, a beautiful forever." },
    { pos: "63% 50%", photo: "images/story-8.webp", caption: "From \"Who's she?\" to \"She's mine!\" and now it's WEDDING TIME!" }
  ],

  /* ---------- Events ----------
     date: YYYY-MM-DD   start/end: 24-hour time (used for the calendar file)
     color: the card's frame colour   mapUrl: a Google Maps link, or "" for none
     theme and tagline are suggestions: change freely */
  events: [
    {
      name: "Welcome Dinner", theme: "Salt Air & Starlight",
      tagline: "A warm welcome, good food and the sea breeze",
      date: "2027-02-14", start: "21:30", end: "23:59",
      times: ["Dinner · 09:30 PM onwards"],
      venue: "Sterling Resort", area: "Puri, Odisha", mapUrl: "https://www.google.com/maps/place/Sterling+Puri/@19.7827637,85.7819594,17z",
      image: "images/event-welcome.webp", color: "#1B2A4A"
    },
    {
      name: "Mayra", theme: "Gifts of Love",
      tagline: "The family arrives with blessings, gifts and glee",
      date: "2027-02-15", start: "10:00", end: "13:00",
      times: ["Mayra · 10:00 AM onwards"],
      venue: "Sterling Resort", area: "Puri, Odisha", mapUrl: "https://www.google.com/maps/place/Sterling+Puri/@19.7827637,85.7819594,17z",
      image: "images/event-mayra.webp", color: "#B8891A"
    },
    {
      name: "Sangeet", theme: "The Night of Music",
      tagline: "Songs, dance and a whole lot of drama",
      date: "2027-02-15", start: "18:00", end: "23:30",
      times: ["Sangeet · 06:00 PM onwards"],
      venue: "Sterling Resort", area: "Puri, Odisha", mapUrl: "https://www.google.com/maps/place/Sterling+Puri/@19.7827637,85.7819594,17z",
      image: "images/event-sangeet.webp", color: "#A8656F"
    },
    {
      name: "Carnival & Haldi", theme: "The Colour Carnival",
      tagline: "Golden hues, games and hearts full of joy",
      date: "2027-02-16", start: "09:30", end: "13:00",
      times: ["Carnival & Haldi · 09:30 AM onwards"],
      venue: "Sterling Resort", area: "Puri, Odisha", mapUrl: "https://www.google.com/maps/place/Sterling+Puri/@19.7827637,85.7819594,17z",
      image: "images/event-haldi.webp", color: "#2F5D3A"
    },
    {
      name: "Korath", theme: "Two Families, One Bond",
      tagline: "A warm meeting of the two families",
      date: "2027-02-16", start: "16:00", end: "17:00",
      times: ["Korath · 04:00 PM onwards"],
      venue: "Sterling Resort", area: "Puri, Odisha", mapUrl: "https://www.google.com/maps/place/Sterling+Puri/@19.7827637,85.7819594,17z",
      image: "images/event-korath.webp", color: "#6B3A5B"
    },
    {
      name: "Baraat", theme: "The Grand Arrival",
      tagline: "Dhol, dance and the groom on his way",
      date: "2027-02-16", start: "17:00", end: "19:00",
      times: ["Baraat · 05:00 PM onwards"],
      venue: "Sterling Resort", area: "Puri, Odisha", mapUrl: "https://www.google.com/maps/place/Sterling+Puri/@19.7827637,85.7819594,17z",
      image: "images/event-baraat.webp", color: "#6E1F2A"
    },
    {
      name: "Varmala & Reception", theme: "A Promise of Always",
      tagline: "Garlands exchanged, a forever begins",
      date: "2027-02-16", start: "19:30", end: "23:59",
      times: ["Varmala & Reception · 07:30 PM onwards"],
      venue: "Sterling Resort", area: "Puri, Odisha", mapUrl: "https://www.google.com/maps/place/Sterling+Puri/@19.7827637,85.7819594,17z",
      image: "images/event-reception.webp", color: "#5F6B2F"
    }
  ],

  /* ---------- Dress code: TO BE SHARED ----------
     Example: dressCode: [{ event: "Sangeet", label: "Glitz & glam", palette: ["#7A1F4B", "#C9A04A"] }]
     Leave it as null and the section stays hidden. */
  dressCode: [
    { event: "Welcome Dinner", label: "Dark blue & white, with a touch of shimmer",
      palette: [["#1B2A4A","Midnight blue"],["#F7F6F1","Ivory white"],["#C7CCD8","Silver shimmer"]] },
    { event: "Mayra", label: "Dress in your vibrant festive best",
      palette: [["#F3E6CC","Cream"],["#D9A21E","Mustard"],["#B9A2D4","Lilac"]] },
    { event: "Sangeet", label: "Shimmer, sparkle & bling ✨",
      palette: [["#C98B8B","Dusty rose"],["#B08968","Light brown"],["#2E7C86","Teal blue"]] },
    { event: "Carnival & Haldi", label: "Pastel hues & floral vibes 🌸",
      palette: [["#2F5D3A","Forest green"],["#F2A7B8","Pink"]] },
    { event: "Wedding", label: "Dress in your timeless royal best",
      palette: [["#6E1F2A","Maroon"],["#6B7A3A","Olive green"],["#6B3A5B","Plum"]] }
  ],

  /* ---------- Venue / your stay ---------- */
  stay: {
    text: "All the celebrations will take place at the resort, right by the sea in Puri.",
    hotel: "Sterling Puri",
    area: "Puri, Odisha",          /* full address line under the venue name */
    mapUrl: "https://www.google.com/maps/place/Sterling+Puri/@19.7827637,85.7819594,17z"
  },

  /* ---------- RSVP: TO BE SHARED ---------- */
  rsvpBy: "Kindly reply at the earliest",
  whatsapp: "",                   /* country code + number, no + or spaces; empty hides the RSVP form */

  /* ---------- Music and footer ---------- */
  music: "",                      /* e.g. "audio/music.mp3": leave empty for no music */
  footer: "With love and regards, Kedia & Dalmia Family"
};
