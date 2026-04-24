const airport = document.querySelector("#airport");
const interest = document.querySelector("#interest");
const windowInput = document.querySelector("#window");
const windowValue = document.querySelector("#windowValue");
const scannerForm = document.querySelector("#scannerForm");
const airportName = document.querySelector("#airportName");
const nearbyCount = document.querySelector("#nearbyCount");
const matchTitle = document.querySelector("#matchTitle");
const matchList = document.querySelector("#matchList");
const selectedName = document.querySelector("#selectedName");
const selectedProfile = document.querySelector("#selectedProfile");
const requestCopy = document.querySelector("#requestCopy");
const requestButton = document.querySelector("#requestButton");
const rejectButton = document.querySelector("#rejectButton");
const activityFeed = document.querySelector("#activityFeed");
const terminalMap = document.querySelector(".terminal-map");

let airports = [];
let people = [];
let selectedId = "";
let scanCount = 24;

function airportLabel(code) {
  return airports.find((item) => item.code === code)?.name || code;
}

function filteredPeople() {
  const airportCode = airport.value;
  const airportMatches = people.filter((person) => person.airportCode === airportCode);
  return airportMatches.length > 0 ? airportMatches : people;
}

function rankedPeople() {
  const selectedInterest = interest.value;
  return [...filteredPeople()].sort((a, b) => {
    const aBoost = a.interests.includes(selectedInterest) ? 18 : 0;
    const bBoost = b.interests.includes(selectedInterest) ? 18 : 0;
    return b.score + bBoost - (a.score + aBoost);
  });
}

function selectedPerson() {
  return people.find((item) => item.id === selectedId) || rankedPeople()[0] || people[0];
}

async function saveSession() {
  await window.LinkAirDB.saveSession({
    selectedAirport: airport.value,
    selectedInterest: interest.value,
    scanCount,
  });
}

function renderAirportOptions() {
  airport.innerHTML = airports.map((item) => `<option value="${item.code}">${item.name}</option>`).join("");
}

function renderMapPins() {
  const pins = rankedPeople()
    .slice(0, 6)
    .map(
      (person) => `
        <button
          class="map-pin ${person.id === selectedId ? "active" : ""}"
          type="button"
          style="--x: ${person.mapX}; --y: ${person.mapY}"
          data-person="${person.id}"
          aria-label="${person.name} near ${person.gate}"
        >${person.initials}</button>
      `,
    )
    .join("");

  terminalMap.innerHTML = `
    <div class="runway"></div>
    <button class="map-pin self" type="button" style="--x: 49%; --y: 58%" aria-label="You are near gate B12">You</button>
    ${pins}
    <div class="scan-ring ring-one"></div>
    <div class="scan-ring ring-two"></div>
    <div class="scan-ring ring-three"></div>
  `;
}

function renderMatches() {
  const selectedInterest = interest.value;
  matchTitle.textContent = `Best matches for ${selectedInterest}`;
  matchList.innerHTML = rankedPeople()
    .map((person) => {
      const shared = person.interests.includes(selectedInterest) ? "Shared interest" : person.interests[0];
      return `
        <button class="match-card ${person.id === selectedId ? "active" : ""}" type="button" data-match="${person.id}">
          <span class="person-avatar">${person.initials}</span>
          <span>
            <h4>${person.name}</h4>
            <p>${person.role} at ${person.company}<br>${shared} - ${person.distance} - ${person.boarding}</p>
          </span>
          <span class="score">${person.score}%</span>
        </button>
      `;
    })
    .join("");
}

function renderSelected() {
  const person = selectedPerson();
  if (!person) return;
  const hobbies = person.hobbies || [];
  const hobbyText = hobbies.length > 0 ? ` A good icebreaker: ${hobbies[0].toLowerCase()}.` : "";

  selectedName.textContent = person.name;
  selectedProfile.innerHTML = `
    <div class="detail-row"><span>Headline</span><strong>${person.role} at ${person.company}</strong></div>
    <div class="detail-row"><span>Airport location</span><strong>${person.gate} - ${person.distance}</strong></div>
    <div class="detail-row"><span>Availability</span><strong>${person.boarding}</strong></div>
    <div class="tag-group">
      <span>Business interests</span>
      <div class="tag-list">${person.interests.map((tag) => `<span>${tag}</span>`).join("")}</div>
    </div>
    <div class="tag-group">
      <span>Personal interests</span>
      <div class="tag-list hobby-tags">${hobbies.map((tag) => `<span>${tag}</span>`).join("")}</div>
    </div>
  `;
  requestCopy.textContent = `Suggested note: Hi ${person.name.split(" ")[0]}, we are both at ${airport.value} before flights and seem to share ${interest.value.toLowerCase()} interests. Open to a quick 12-minute introduction near ${person.gate}?${hobbyText}`;
  activityFeed.textContent = person.note;
}

function renderAll() {
  const ranked = rankedPeople();
  if (!ranked.some((person) => person.id === selectedId)) {
    selectedId = ranked[0]?.id || "";
  }

  airportName.textContent = airportLabel(airport.value);
  windowValue.textContent = windowInput.value;
  nearbyCount.textContent = `${scanCount} travelers`;
  renderMapPins();
  renderMatches();
  renderSelected();
}

async function refreshFromDatabase() {
  airports = await window.LinkAirDB.getAirports();
  people = await window.LinkAirDB.getTravelers();
  const session = await window.LinkAirDB.getSession();

  renderAirportOptions();

  if (session) {
    airport.value = session.selectedAirport || airport.value;
    interest.value = session.selectedInterest || interest.value;
    scanCount = session.scanCount || scanCount;
  }

  selectedId = rankedPeople()[0]?.id || people[0]?.id || "";
  renderAll();
}

scannerForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  scanCount += 3;
  const first = rankedPeople()[0];
  selectedId = first?.id || selectedId;
  await saveSession();
  renderAll();
  if (first) {
    activityFeed.textContent = `Scan refreshed at ${airportLabel(airport.value)}. ${first.name} is the strongest match for a ${windowInput.value}-minute pre-flight networking window.`;
  }
});

windowInput.addEventListener("input", () => {
  windowValue.textContent = windowInput.value;
});

interest.addEventListener("change", async () => {
  selectedId = rankedPeople()[0]?.id || selectedId;
  await saveSession();
  renderAll();
});

airport.addEventListener("change", async () => {
  selectedId = rankedPeople()[0]?.id || selectedId;
  await saveSession();
  renderAll();
});

matchList.addEventListener("click", (event) => {
  const card = event.target.closest("[data-match]");
  if (!card) return;
  selectedId = card.dataset.match;
  renderAll();
});

terminalMap.addEventListener("click", (event) => {
  const pin = event.target.closest("[data-person]");
  if (!pin) return;
  selectedId = pin.dataset.person;
  renderAll();
});

requestButton.addEventListener("click", async () => {
  const person = selectedPerson();
  if (!person) return;

  await window.LinkAirDB.addRequest({
    travelerId: person.id,
    travelerName: person.name,
    airportCode: airport.value,
    interest: interest.value,
    status: "sent",
    message: requestCopy.textContent,
  });

  activityFeed.textContent = `Request saved and sent to ${person.name}. They can review your headline, shared interests, airport position, and decide whether to meet before boarding.`;
});

rejectButton.addEventListener("click", () => {
  const ranked = rankedPeople();
  const currentIndex = ranked.findIndex((person) => person.id === selectedId);
  const next = ranked[(currentIndex + 1) % ranked.length];
  if (!next) return;

  selectedId = next.id;
  renderAll();
  activityFeed.textContent = `Passed for now. Showing ${next.name}, the next relevant traveler nearby.`;
});

window.LinkAirDB.init()
  .then(refreshFromDatabase)
  .catch((error) => {
    activityFeed.textContent = `Database could not start: ${error.message}`;
  });

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  });
}
