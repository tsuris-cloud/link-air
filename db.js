const DB_NAME = "LinkAirDB";
const DB_VERSION = 1;
const DATASET_VERSION = 3;

const seedData = {
  airports: [
    { code: "JFK", name: "JFK - New York", city: "New York", country: "United States" },
    { code: "LHR", name: "LHR - London", city: "London", country: "United Kingdom" },
    { code: "FRA", name: "FRA - Frankfurt", city: "Frankfurt", country: "Germany" },
    { code: "CDG", name: "CDG - Paris", city: "Paris", country: "France" },
    { code: "AMS", name: "AMS - Amsterdam", city: "Amsterdam", country: "Netherlands" },
    { code: "DXB", name: "DXB - Dubai", city: "Dubai", country: "United Arab Emirates" },
    { code: "SIN", name: "SIN - Singapore", city: "Singapore", country: "Singapore" },
    { code: "TLV", name: "TLV - Tel Aviv", city: "Tel Aviv", country: "Israel" },
  ],
  travelers: [
    {
      id: "maya",
      name: "Maya Cohen",
      initials: "M",
      role: "VP Partnerships",
      company: "RetailOS",
      airportCode: "JFK",
      gate: "Lounge B",
      distance: "4 min walk",
      boardingMinutes: 74,
      boarding: "Boards in 74 min",
      score: 94,
      interests: ["Business Development", "Retail", "US market"],
      hobbies: ["Modern art", "Trail running", "Food markets"],
      note: "Looking for distribution partners before a New York trade event.",
      mapX: "68%",
      mapY: "35%",
    },
    {
      id: "jon",
      name: "Jon Reeves",
      initials: "J",
      role: "Product Manager",
      company: "AeroCloud",
      airportCode: "JFK",
      gate: "Coffee bar",
      distance: "6 min walk",
      boardingMinutes: 102,
      boarding: "Boards in 102 min",
      score: 87,
      interests: ["Product Management", "SaaS", "Integrations"],
      hobbies: ["Cycling", "Indie games", "Espresso"],
      note: "Exploring workflow integrations for airport retail operators.",
      mapX: "32%",
      mapY: "42%",
    },
    {
      id: "sofia",
      name: "Sofia Laurent",
      initials: "S",
      role: "Legal Counsel",
      company: "Northbridge",
      airportCode: "JFK",
      gate: "Gate C8",
      distance: "8 min walk",
      boardingMinutes: 55,
      boarding: "Boards in 55 min",
      score: 82,
      interests: ["Legal", "Enterprise", "Cross-border"],
      hobbies: ["Museum tours", "Classical music", "Pilates"],
      note: "Advises growth companies on commercial agreements in Europe.",
      mapX: "72%",
      mapY: "71%",
    },
    {
      id: "lior",
      name: "Lior Ben-David",
      initials: "L",
      role: "Angel Investor",
      company: "Independent",
      airportCode: "JFK",
      gate: "Security exit",
      distance: "9 min walk",
      boardingMinutes: 128,
      boarding: "Boards in 128 min",
      score: 79,
      interests: ["Investment", "B2B", "Airport services"],
      hobbies: ["Sailing", "Angel investing podcasts", "Street photography"],
      note: "Interested in early-stage tools that make business travel more productive.",
      mapX: "25%",
      mapY: "73%",
    },
    {
      id: "nina",
      name: "Nina Patel",
      initials: "N",
      role: "HR Director",
      company: "PeopleBridge",
      airportCode: "LHR",
      gate: "Gate A4",
      distance: "5 min walk",
      boardingMinutes: 91,
      boarding: "Boards in 91 min",
      score: 85,
      interests: ["HR", "Enterprise", "Talent mobility"],
      hobbies: ["Yoga", "Travel writing", "Board games"],
      note: "Meeting partners who support frequent business travelers and distributed teams.",
      mapX: "61%",
      mapY: "48%",
    },
    {
      id: "erik",
      name: "Erik Bauer",
      initials: "E",
      role: "Product Lead",
      company: "GateFlow",
      airportCode: "FRA",
      gate: "Business lounge",
      distance: "3 min walk",
      boardingMinutes: 119,
      boarding: "Boards in 119 min",
      score: 89,
      interests: ["Product Management", "Airport services", "B2B"],
      hobbies: ["Aviation history", "Skiing", "Home automation"],
      note: "Researching new passenger services for airport operators.",
      mapX: "58%",
      mapY: "33%",
    },
    {
      id: "claire",
      name: "Claire Martin",
      initials: "C",
      role: "Corporate Counsel",
      company: "EuroTrade",
      airportCode: "CDG",
      gate: "Cafe 2F",
      distance: "7 min walk",
      boardingMinutes: 64,
      boarding: "Boards in 64 min",
      score: 83,
      interests: ["Legal", "Cross-border", "Retail"],
      hobbies: ["French cinema", "Running", "Wine tasting"],
      note: "Open to conversations about commercial partnerships and compliance.",
      mapX: "38%",
      mapY: "67%",
    },
    {
      id: "marcus",
      name: "Marcus Hill",
      initials: "M",
      role: "Sales Director",
      company: "CloudRoute",
      airportCode: "JFK",
      gate: "Gate B22",
      distance: "5 min walk",
      boardingMinutes: 83,
      boarding: "Boards in 83 min",
      score: 91,
      interests: ["Business Development", "SaaS", "Enterprise"],
      hobbies: ["Basketball", "Live jazz", "Cooking"],
      note: "Expanding channel sales with logistics and retail technology partners.",
      mapX: "57%",
      mapY: "27%",
    },
    {
      id: "olivia",
      name: "Olivia Grant",
      initials: "O",
      role: "Procurement Lead",
      company: "Nordic Retail Group",
      airportCode: "LHR",
      gate: "Terminal 5 lounge",
      distance: "4 min walk",
      boardingMinutes: 68,
      boarding: "Boards in 68 min",
      score: 88,
      interests: ["Business Development", "Retail", "Procurement"],
      hobbies: ["Interior design", "Tennis", "Book clubs"],
      note: "Evaluating vendors for store operations and passenger retail experiences.",
      mapX: "44%",
      mapY: "31%",
    },
    {
      id: "samir",
      name: "Samir Khan",
      initials: "S",
      role: "Founder",
      company: "OpsPilot",
      airportCode: "LHR",
      gate: "Gate A18",
      distance: "8 min walk",
      boardingMinutes: 142,
      boarding: "Boards in 142 min",
      score: 81,
      interests: ["Investment", "B2B", "Operations"],
      hobbies: ["Cricket", "Founder meetups", "Science fiction"],
      note: "Looking for investor introductions and enterprise design partners.",
      mapX: "71%",
      mapY: "61%",
    },
    {
      id: "hannah",
      name: "Hannah Weber",
      initials: "H",
      role: "HR Transformation Partner",
      company: "GlobalWorks",
      airportCode: "FRA",
      gate: "Cafe Z",
      distance: "6 min walk",
      boardingMinutes: 77,
      boarding: "Boards in 77 min",
      score: 84,
      interests: ["HR", "Talent mobility", "Enterprise"],
      hobbies: ["Hiking", "Language learning", "Piano"],
      note: "Interested in tools for relocating managers and international sales teams.",
      mapX: "35%",
      mapY: "56%",
    },
    {
      id: "giulia",
      name: "Giulia Romano",
      initials: "G",
      role: "Legal Operations Manager",
      company: "MedBridge",
      airportCode: "FRA",
      gate: "Gate Z16",
      distance: "11 min walk",
      boardingMinutes: 96,
      boarding: "Boards in 96 min",
      score: 80,
      interests: ["Legal", "Compliance", "Cross-border"],
      hobbies: ["Opera", "Urban sketching", "Mediterranean cooking"],
      note: "Building a cross-border contract workflow for European expansion.",
      mapX: "73%",
      mapY: "68%",
    },
    {
      id: "antoine",
      name: "Antoine Dubois",
      initials: "A",
      role: "Airport Services Director",
      company: "SkyRetail",
      airportCode: "CDG",
      gate: "Hall K",
      distance: "5 min walk",
      boardingMinutes: 111,
      boarding: "Boards in 111 min",
      score: 90,
      interests: ["Airport services", "Retail", "Business Development"],
      hobbies: ["Marathon training", "Architecture", "Cheese markets"],
      note: "Seeking pilots for services that improve passenger dwell-time value.",
      mapX: "64%",
      mapY: "41%",
    },
    {
      id: "fatima",
      name: "Fatima Al-Mansoori",
      initials: "F",
      role: "Innovation Manager",
      company: "AeroHub",
      airportCode: "DXB",
      gate: "Concourse B",
      distance: "3 min walk",
      boardingMinutes: 125,
      boarding: "Boards in 125 min",
      score: 93,
      interests: ["Airport services", "Product Management", "B2B"],
      hobbies: ["Desert camping", "Design thinking", "Specialty coffee"],
      note: "Scouting airport technology pilots and passenger engagement concepts.",
      mapX: "63%",
      mapY: "35%",
    },
    {
      id: "rahul",
      name: "Rahul Mehta",
      initials: "R",
      role: "Venture Partner",
      company: "Desert Capital",
      airportCode: "DXB",
      gate: "Business lounge",
      distance: "6 min walk",
      boardingMinutes: 88,
      boarding: "Boards in 88 min",
      score: 86,
      interests: ["Investment", "B2B", "SaaS"],
      hobbies: ["Padel", "Fintech newsletters", "Contemporary art"],
      note: "Interested in early B2B companies with travel, logistics, or retail angles.",
      mapX: "41%",
      mapY: "64%",
    },
    {
      id: "mei",
      name: "Mei Tan",
      initials: "M",
      role: "Regional Product Director",
      company: "TransitPay",
      airportCode: "SIN",
      gate: "Gate E7",
      distance: "4 min walk",
      boardingMinutes: 72,
      boarding: "Boards in 72 min",
      score: 92,
      interests: ["Product Management", "Payments", "Airport services"],
      hobbies: ["Botanical gardens", "Karaoke", "UX research"],
      note: "Comparing digital wallet adoption across airport retail networks.",
      mapX: "66%",
      mapY: "44%",
    },
    {
      id: "david",
      name: "David Lee",
      initials: "D",
      role: "APAC Channel Lead",
      company: "SecureLayer",
      airportCode: "SIN",
      gate: "SilverKris lounge",
      distance: "7 min walk",
      boardingMinutes: 108,
      boarding: "Boards in 108 min",
      score: 87,
      interests: ["Business Development", "Cybersecurity", "Enterprise"],
      hobbies: ["Scuba diving", "Cybersecurity CTFs", "Noodles"],
      note: "Looking for channel partners across Singapore, Australia, and Japan.",
      mapX: "29%",
      mapY: "58%",
    },
    {
      id: "yael",
      name: "Yael Shamir",
      initials: "Y",
      role: "Corporate Development",
      company: "AgriSense",
      airportCode: "TLV",
      gate: "Gate C3",
      distance: "5 min walk",
      boardingMinutes: 66,
      boarding: "Boards in 66 min",
      score: 89,
      interests: ["Business Development", "Investment", "US market"],
      hobbies: ["Surfing", "Startup events", "Documentary films"],
      note: "Exploring strategic partners and US market entry conversations.",
      mapX: "59%",
      mapY: "39%",
    },
    {
      id: "oren",
      name: "Oren Katz",
      initials: "O",
      role: "People Operations Lead",
      company: "ScaleUp Labs",
      airportCode: "TLV",
      gate: "Cafe Aroma",
      distance: "9 min walk",
      boardingMinutes: 137,
      boarding: "Boards in 137 min",
      score: 78,
      interests: ["HR", "Startups", "Talent mobility"],
      hobbies: ["Chess", "Trail biking", "Meditation"],
      note: "Building relocation and onboarding playbooks for fast-growing teams.",
      mapX: "37%",
      mapY: "70%",
    },
    {
      id: "lotte",
      name: "Lotte de Vries",
      initials: "L",
      role: "Partnerships Manager",
      company: "Canal Commerce",
      airportCode: "AMS",
      gate: "Lounge 25",
      distance: "4 min walk",
      boardingMinutes: 93,
      boarding: "Boards in 93 min",
      score: 90,
      interests: ["Business Development", "Retail", "Europe"],
      hobbies: ["Canal cycling", "Ceramics", "Nordic noir"],
      note: "Seeking new retail and marketplace partnerships across Europe.",
      mapX: "62%",
      mapY: "36%",
    },
    {
      id: "pieter",
      name: "Pieter Jansen",
      initials: "P",
      role: "Data Product Manager",
      company: "FlowMetrics",
      airportCode: "AMS",
      gate: "Gate D41",
      distance: "10 min walk",
      boardingMinutes: 104,
      boarding: "Boards in 104 min",
      score: 82,
      interests: ["Product Management", "Analytics", "B2B"],
      hobbies: ["Data visualization", "Climbing", "Electronic music"],
      note: "Looking for operators who need better airport and retail analytics.",
      mapX: "34%",
      mapY: "62%",
    },
  ],
  requests: [],
  settings: [
    { id: "session", selectedAirport: "JFK", selectedInterest: "Business Development", scanCount: 24 },
    { id: "dataset", version: DATASET_VERSION },
  ],
};

function openLinkAirDatabase() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains("airports")) {
        db.createObjectStore("airports", { keyPath: "code" });
      }
      if (!db.objectStoreNames.contains("travelers")) {
        const travelers = db.createObjectStore("travelers", { keyPath: "id" });
        travelers.createIndex("airportCode", "airportCode", { unique: false });
      }
      if (!db.objectStoreNames.contains("requests")) {
        const requests = db.createObjectStore("requests", { keyPath: "id", autoIncrement: true });
        requests.createIndex("travelerId", "travelerId", { unique: false });
      }
      if (!db.objectStoreNames.contains("settings")) {
        db.createObjectStore("settings", { keyPath: "id" });
      }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

function runStore(mode, storeName, callback) {
  return openLinkAirDatabase().then(
    (db) =>
      new Promise((resolve, reject) => {
        const tx = db.transaction(storeName, mode);
        const store = tx.objectStore(storeName);
        const result = callback(store);
        tx.oncomplete = () => resolve(result);
        tx.onerror = () => reject(tx.error);
      }),
  );
}

function requestToPromise(request) {
  return new Promise((resolve, reject) => {
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

function getAll(storeName) {
  return openLinkAirDatabase().then((db) => {
    const tx = db.transaction(storeName, "readonly");
    return requestToPromise(tx.objectStore(storeName).getAll());
  });
}

function getOne(storeName, key) {
  return openLinkAirDatabase().then((db) => {
    const tx = db.transaction(storeName, "readonly");
    return requestToPromise(tx.objectStore(storeName).get(key));
  });
}

function putOne(storeName, value) {
  return runStore("readwrite", storeName, (store) => store.put(value));
}

function addOne(storeName, value) {
  return runStore("readwrite", storeName, (store) => store.add(value));
}

async function seedLinkAirDatabase() {
  const db = await openLinkAirDatabase();

  return new Promise((resolve, reject) => {
    const tx = db.transaction(["airports", "travelers", "settings"], "readwrite");
    const airportStore = tx.objectStore("airports");
    const travelerStore = tx.objectStore("travelers");
    const settingsStore = tx.objectStore("settings");
    const datasetRequest = settingsStore.get("dataset");
    const sessionRequest = settingsStore.get("session");

    datasetRequest.onsuccess = () => {
      if (datasetRequest.result?.version >= DATASET_VERSION) return;

      seedData.airports.forEach((airport) => airportStore.put(airport));
      seedData.travelers.forEach((traveler) => travelerStore.put(traveler));
      settingsStore.put({ id: "dataset", version: DATASET_VERSION });
    };

    sessionRequest.onsuccess = () => {
      if (sessionRequest.result) return;
      settingsStore.put(seedData.settings.find((setting) => setting.id === "session"));
    };

    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

window.LinkAirDB = {
  init: seedLinkAirDatabase,
  getAirports: () => getAll("airports"),
  getTravelers: () => getAll("travelers"),
  getRequests: () => getAll("requests"),
  getSession: () => getOne("settings", "session"),
  saveSession: (session) => putOne("settings", { ...session, id: "session" }),
  addRequest: (request) =>
    addOne("requests", {
      ...request,
      createdAt: new Date().toISOString(),
    }),
};
