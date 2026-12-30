/**
 * ============================================================
 *  SEJAL & VIBHOR — MASTER WEDDING SITE CONFIGURATION
 *  Edit values here ONCE and every page on sejalvibhor.in updates!
 * ============================================================
 */
window.WEDDING_CONFIG = {
  couple: {
    bride: "Sejal",
    groom: "Vibhor",
    displayNames: "Sejal & Vibhor",
    monogram: "S & V",
    hashtag: "#SeVi",
    tagline: "Two hearts, one unforgettable celebration",
    domain: "https://sejalvibhor.in",
  },

  // EDIT THIS DATE & TIME (ISO format with +05:30 for IST)
  weddingDateISO: "2027-02-14T18:00:00+05:30",
  weddingDateLabel: "February 14–15, 2027",
  weddingCity: "Mumbai / Indore (Update Venue City)",
  primaryVenue: "The Grand Heritage Palace & Lawns",
  primaryVenueAddress: "Main Courtyard, Venue Address Here, India",
  primaryVenueMapUrl: "https://maps.google.com/?q=Taj+Mahal+Palace+Mumbai",

  // OPTIONAL BACKGROUND MUSIC
  // Drop an MP3 file named 'music.mp3' into the /assets/ folder to enable real music!
  musicUrl: "/assets/music.mp3",

  // LIVE PHOTO WALL (Paste your shared Google Photos album link here)
  googlePhotosAlbumUrl: "https://photos.google.com/",

  // OPTIONAL: Paste a Tally.so or Google Form embed URL here.
  // Leave as "" to use the built-in free Netlify RSVP form on /rsvp!
  externalRsvpEmbedUrl: "",

  // ALL EVENTS (Used on /events and invite previews)
  events: [
    {
      id: "haldi",
      day: "Day 1",
      name: "Haldi Carnival",
      date: "Saturday, Feb 13, 2027",
      time: "11:00 AM – 2:00 PM",
      venue: "Poolside Courtyard",
      dressCode: "Shades of Yellow, Marigold & Ivory",
      palette: ["#F4C430", "#FDE68A", "#FFF8E7", "#E67E22"],
      note: "Come ready for flowers, dhol, and a splash of turmeric!",
      mapUrl: "https://maps.google.com/?q=India",
      friendsIncluded: false
    },
    {
      id: "mehendi",
      day: "Day 1",
      name: "Mehendi & High Tea",
      date: "Saturday, Feb 13, 2027",
      time: "3:30 PM – 6:30 PM",
      venue: "The Garden Veranda",
      dressCode: "Pastels, Sage Green & Florals",
      palette: ["#8FBC8F", "#F4C2C2", "#E8D5B7", "#556B2F"],
      note: "Henna artists, acoustic music, chaat counters, and chilled mocktails.",
      mapUrl: "https://maps.google.com/?q=India",
      friendsIncluded: false
    },
    {
      id: "sangeet",
      day: "Day 1",
      name: "Sangeet & Cocktail Night",
      date: "Saturday, Feb 13, 2027",
      time: "7:30 PM Onwards",
      venue: "The Crystal Ballroom",
      dressCode: "Indo-Western Glam, Jewels & Shimmer",
      palette: ["#1B3B36", "#C89B3C", "#4A0E2E", "#1C1C28"],
      note: "Bring your dancing shoes — performances followed by DJ till late!",
      mapUrl: "https://maps.google.com/?q=India",
      friendsIncluded: true
    },
    {
      id: "wedding",
      day: "Day 2",
      name: "Baraat & Wedding Pheras",
      date: "Sunday, Feb 14, 2027",
      time: "5:00 PM (Baraat) • 7:00 PM (Pheras)",
      venue: "Royal Heritage Lawns",
      dressCode: "Traditional Indian Festive / Royal Ethnic",
      palette: ["#7A1C2E", "#D4AF6A", "#F5E6D3", "#B84A39"],
      note: "Join the Baraat procession at 5 PM sharp before we tie the knot under the stars.",
      mapUrl: "https://maps.google.com/?q=India",
      friendsIncluded: true
    },
    {
      id: "reception",
      day: "Day 2",
      name: "Dinner & Reception",
      date: "Sunday, Feb 14, 2027",
      time: "8:30 PM Onwards",
      venue: "Grand Lawn Pavilion",
      dressCode: "Formal Indian / Evening Elegance",
      palette: ["#2C2C34", "#D4AF6A", "#8B2635", "#EAE2D6"],
      note: "Celebrate the newlyweds with dinner, toasts, and endless photos.",
      mapUrl: "https://maps.google.com/?q=India",
      friendsIncluded: true
    }
  ],

  // TRAVEL & STAY
  travel: {
    airportInfo: "35 mins from the Domestic/International Airport (Uber & Ola readily available).",
    railInfo: "25 mins from the Main Railway Junction.",
    weatherNote: "Pleasant February evenings (16°C–27°C). Carry a light shawl or jacket for outdoor evening functions.",
    hotels: [
      {
        name: "The Wedding Venue Suites (Primary)",
        distance: "On-site • Preferred family & friends block",
        note: "Mention 'Sejal & Vibhor Wedding' while checking in.",
        mapUrl: "https://maps.google.com/?q=India"
      },
      {
        name: "Courtyard / Partner Boutique Hotel",
        distance: "8 mins from Venue",
        note: "Shuttle vans will run every 30 minutes before each event.",
        mapUrl: "https://maps.google.com/?q=India"
      }
    ],
    coordinators: [
      { name: "Coordinator 1 (Groom's Side)", role: "Travel & Check-in", phone: "+919800000001" },
      { name: "Coordinator 2 (Bride's Side)", role: "Events & Hospitality", phone: "+919800000002" }
    ]
  },

  // OUR STORY TIMELINE
  story: [
    { year: "Chapter 1", title: "Where It All Began", text: "One conversation that turned into hours, and quickly became our favorite part of every day." },
    { year: "Chapter 2", title: "Long Calls & Little Notes", text: "Late-night songs over the phone, terrible jokes, Hinglish shayari, and counting down to every visit." },
    { year: "Chapter 3", title: "The 'Yes' Moment", text: "Surrounded by love (and a few happy tears), we made it official in late 2026." },
    { year: "Chapter 4", title: "Forever Starts Here", text: "Now we can't wait to celebrate our biggest milestone with everyone who means the world to us." }
  ],

  // FUN Q&A FOR /story
  qa: [
    { q: "Who is always running 10 minutes late?", a: "We politely decline to answer without our lawyers present." },
    { q: "Who plans the dates vs. who picks the food?", a: "Vibhor maps the route, Sejal vetoes until the dessert menu passes inspection." },
    { q: "Official wedding vibe in 3 words?", a: "Warm, joyful, zero-stress dancing." }
  ]
};
