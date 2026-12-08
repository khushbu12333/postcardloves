export const STORAGE_KEY = "postcardsloves.cards.v1";

export const SCENES = [
  { id: "sunset", label: "Sunset sea" },
  { id: "mountain", label: "Alpine peaks" },
  { id: "forest", label: "Forest lake" },
  { id: "desert", label: "Desert night" },
  { id: "city", label: "City lights" },
  { id: "snow", label: "Snow village" },
];

export const SAMPLES = [
  {
    id: "s1", place: "Santorini, Greece", scene: "sunset", from: "Maya", to: "Dev",
    date: "12 Jun 2026", phone: "",
    message: "The sun went down right over the water, and all I could think about was the sunset we promised to watch together. Counting the days until the next one.",
  },
  {
    id: "s2", place: "Swiss Alps", scene: "mountain", from: "Leo", to: "Aanya",
    date: "03 Feb 2026", phone: "",
    message: "Snow everywhere and air so thin it made me laugh. I'm bringing you the hot chocolate from this little cafe when I come back.",
  },
  {
    id: "s3", place: "Lake Bled, Slovenia", scene: "forest", from: "Riya", to: "Arjun",
    date: "21 Sep 2026", phone: "",
    message: "Quiet water, tall pines, and only birds to talk to. I kept leaving a seat empty by the shore. It's yours.",
  },
  {
    id: "s4", place: "Wadi Rum, Jordan", scene: "desert", from: "Sam", to: "Priya",
    date: "08 Nov 2026", phone: "",
    message: "Stars so bright they look fake. We slept under them and I thought of your voice on every call. Hold on, a few more weeks.",
  },
  {
    id: "s5", place: "Tokyo, Japan", scene: "city", from: "Kenji", to: "Lena",
    date: "30 Oct 2026", phone: "",
    message: "The city never sleeps and neither do I, thinking about our late-night walks. Send me a photo of your skyline tonight.",
  },
  {
    id: "s6", place: "Hallstatt, Austria", scene: "snow", from: "Noor", to: "Rahul",
    date: "15 Dec 2025", phone: "",
    message: "A village that looks frozen inside a postcard. Tea by the window, and your name on my lips the whole evening.",
  },
];

export function loadCards() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveCards(cards) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cards));
    return true;
  } catch {
    return false;
  }
}

export function buildWhatsAppUrl(phone, text) {
  const digits = phone.replace(/\D/g, "");
  return `https://web.whatsapp.com/send?phone=${digits}&text=${encodeURIComponent(text)}`;
}

export function buildMessageText(card) {
  return `Postcard from ${card.place}\nFrom: ${card.from}\nTo: ${card.to}\n\n${card.message}`;
}
