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
  hashtag: "#SachMuchInLove",
  instagram: "https://www.instagram.com/sachmuchinlove/",                   /* e.g. "https://www.instagram.com/handle/": shows a Follow button when set */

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
    when: "14th, 15th & 16th February 2027 · Sterling Puri, Puri",
    closing: "Your presence and blessings will make our celebrations complete.",
    regards: "Regards, Kedia & Dalmia Family"
  },

  /* ---------- Countdown ---------- */
  countdownTo: "2027-02-16T19:30:00+05:30",
  countdownLabel: "Until we begin forever",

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
      venue: "Sterling Puri", area: "Puri, Odisha", mapUrl: "https://www.google.com/maps/place/Sterling+Puri/@19.7827637,85.7819594,17z",
      image: "images/event-welcome.webp", color: "#1B2A4A", alt: "#9AA6BF", bg: "#EEF1F6"
    },
    {
      name: "Mayra", theme: "Gifts of Love",
      tagline: "The family arrives with blessings, gifts and glee",
      date: "2027-02-15", start: "10:00", end: "13:00",
      times: ["Mayra · 10:00 AM onwards"],
      venue: "Sterling Puri", area: "Puri, Odisha", mapUrl: "https://www.google.com/maps/place/Sterling+Puri/@19.7827637,85.7819594,17z",
      image: "images/event-mayra.webp", color: "#A8780F", alt: "#9C84C4", bg: "#F8F0DC"
    },
    {
      name: "Sangeet", theme: "The Night of Music",
      tagline: "Songs, dance and a whole lot of drama",
      date: "2027-02-15", start: "18:00", end: "23:30",
      times: ["Sangeet · 06:00 PM onwards"],
      venue: "Sterling Puri", area: "Puri, Odisha", mapUrl: "https://www.google.com/maps/place/Sterling+Puri/@19.7827637,85.7819594,17z",
      image: "images/event-sangeet.webp", color: "#A35F69", alt: "#2E7C86", bg: "#F6E9E5"
    },
    {
      name: "Carnival & Haldi", theme: "The Colour Carnival",
      tagline: "Golden hues, games and hearts full of joy",
      date: "2027-02-16", start: "09:30", end: "13:00",
      times: ["Carnival & Haldi · 09:30 AM onwards"],
      venue: "Sterling Puri", area: "Puri, Odisha", mapUrl: "https://www.google.com/maps/place/Sterling+Puri/@19.7827637,85.7819594,17z",
      image: "images/event-haldi.webp", color: "#2F5D3A", alt: "#E58FA4", bg: "#F7EEEF"
    },
    {
      name: "Korath", theme: "Two Families, One Bond",
      tagline: "A warm meeting of the two families",
      date: "2027-02-16", start: "16:00", end: "17:00",
      times: ["Korath · 04:00 PM onwards"],
      venue: "Sterling Puri", area: "Puri, Odisha", mapUrl: "https://www.google.com/maps/place/Sterling+Puri/@19.7827637,85.7819594,17z",
      image: "images/event-korath.webp", color: "#6B3A5B", alt: "#6B7A3A", bg: "#F4ECEE"
    },
    {
      name: "Baraat", theme: "The Grand Arrival",
      tagline: "Dhol, dance and the groom on his way",
      date: "2027-02-16", start: "17:00", end: "19:00",
      times: ["Baraat · 05:00 PM onwards"],
      venue: "Sterling Puri", area: "Puri, Odisha", mapUrl: "https://www.google.com/maps/place/Sterling+Puri/@19.7827637,85.7819594,17z",
      image: "images/event-baraat.webp", color: "#6E1F2A", alt: "#B98A3E", bg: "#F6ECE6"
    },
    {
      name: "Varmala & Reception", theme: "A Promise of Always",
      tagline: "Garlands exchanged, a forever begins",
      date: "2027-02-16", start: "19:30", end: "23:59",
      times: ["Varmala & Reception · 07:30 PM onwards"],
      venue: "Sterling Puri", area: "Puri, Odisha", mapUrl: "https://www.google.com/maps/place/Sterling+Puri/@19.7827637,85.7819594,17z",
      image: "images/event-reception.webp", color: "#6E1F2A", alt: "#6B7A3A", bg: "#F3EEE4"
    }
  ],

  /* ---------- Dress code: TO BE SHARED ----------
     Example: dressCode: [{ event: "Sangeet", label: "Glitz & glam", palette: ["#7A1F4B", "#C9A04A"] }]
     Leave it as null and the section stays hidden. */
  dressCode: [                    /* add image: "images/dress-....webp" when the illustrations are ready */
    { event: "Mayra", label: "Vibrant festive best", image: "images/dress-mayra.webp" },
    { event: "Sangeet", label: "Shimmer, sparkle & bling", image: "images/dress-sangeet.webp" },
    { event: "Carnival & Haldi", label: "Pastel hues & floral vibes", image: "images/dress-haldi.webp" },
    { event: "Wedding", label: "Timeless royal best", image: "images/dress-wedding.webp" }
  ],

  /* ---------- Venue / your stay ---------- */
  stay: {
    text: "All the celebrations will take place at the resort, right by the sea in Puri.",
    hotel: "Sterling Puri",
    area: "Puri, Odisha",          /* full address line under the venue name */
    mapUrl: "https://www.google.com/maps/place/Sterling+Puri/@19.7827637,85.7819594,17z"
  },

  /* ---------- Families (groom first, then bride) ---------- */
  families: {
    title: "With Love & Blessings From",
    groom: {
      heading: "The Groom's Family",
      members: [
        ["Satyanarayan Kedia & Nirmala Devi Kedia", "Dadaji & Dadiji"],
        ["Manoj Kedia & Kavita Kedia", "Tauji & Taiji"],
        ["Sajjan Kedia & Sushma Kedia", "Parents"],
        ["Sarat Kedia & Sharmilla Kedia", "Chacha & Chachi"],
        ["Ravi Chaudhary & Sunita Chaudhary", "Fufaji & Buaji"],
        ["Rajesh Agarwal & Seema Agarwal", "Fufaji & Buaji"],
        ["Harshit Agarwal & Sneha Agarwal", "Jiju & Didi"],
        ["Late Shyam Sundar Kejriwal & Sarbati Devi Kejriwal", "Nanaji & Naniji"]
      ],
      closing: "& the Entire Kedia Family"
    },
    bride: {
      heading: "The Bride's Family",
      members: [
        ["Bijay Kumar Dalmia & Sushila Devi Dalmia", "Dadaji & Dadiji"],
        ["Rabindra Kumar Dalmia & Kanta Devi Dalmia", "Tauji & Taiji"],
        ["Shiv Kumar Dalmia & Kavita Devi Dalmia", "Parents"],
        ["Jintendra Kumar Dalmia & Babita Devi Dalmia", "Chacha & Chachi"],
        ["Mukesh Agarwal & Saroj Agarwal", "Fufaji & Buaji"],
        ["Satish Agarwal & Padma Agarwal", "Fufaji & Buaji"],
        ["Dinesh Agarwal & Lalita Agarwal", "Fufaji & Buaji"],
        ["Jitendra Agrawal & Disha Dalmia", "Jiju & Didi"],
        ["Kishanlal Mittal & Dhano Devi Mittal", "Nanaji & Naniji"]
      ],
      closing: "& the Entire Dalmia Family"
    }
  },

  /* ---------- RSVP ---------- */
  rsvpBy: "For RSVP, kindly get in touch with",
  rsvpContacts: [
    { side: "Kedia Family", people: [
      { name: "Garvit Kedia",   phone: "+91 88118 10913" },
      { name: "Nishant Kedia",  phone: "+91 80115 14090" },
      { name: "Nihal Kedia",    phone: "+91 91192 99452" }
    ]},
    { side: "Dalmia Family", people: [
      { name: "Abhishek Dalmia", phone: "+91 98170 58818" },
      { name: "Krishna Dalmia",  phone: "+91 86380 64071" },
      { name: "Paras Dalmia",    phone: "+91 86385 81942" }
    ]}
  ],
  whatsapp: "",                   /* country code + number, no + or spaces; empty hides the RSVP form */

  /* ---------- Music and footer ---------- */
  musicIntro: "audio/intro.mp3",  /* plays on the opening record-box screen */
  music: "audio/main.mp3",        /* starts when the car page appears, loops forever; empty = no music */
  footer: "With love and regards, Kedia & Dalmia Family"
};
