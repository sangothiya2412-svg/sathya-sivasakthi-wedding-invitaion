// Sathya & Sivasakthi wedding invitation interactions

const pages = [...document.querySelectorAll(".page")];

function showPage(id) {
  pages.forEach(page => page.classList.toggle("active", page.id === id));
  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.getElementById("openInvitation").addEventListener("click", () => {
  const firstPage = document.getElementById("page1");
  firstPage.classList.add("opening");
  window.setTimeout(() => showPage("page2"), 1750);
});

document.querySelectorAll("[data-next]").forEach(button => {
  button.addEventListener("click", () => showPage(button.dataset.next));
});

// Countdown to 20 January 2027, 4:30 AM (India time).
const weddingTime = new Date("2027-01-20T04:30:00+05:30").getTime();
function updateCountdown() {
  const remaining = weddingTime - Date.now();
  const fields = {
    days: Math.max(0, Math.floor(remaining / 86400000)),
    hours: Math.max(0, Math.floor((remaining % 86400000) / 3600000)),
    minutes: Math.max(0, Math.floor((remaining % 3600000) / 60000)),
    seconds: Math.max(0, Math.floor((remaining % 60000) / 1000))
  };
  Object.entries(fields).forEach(([id, value]) => {
    document.getElementById(id).textContent = String(value).padStart(2, "0");
  });
}
updateCountdown();
window.setInterval(updateCountdown, 1000);

// Build January 2027 calendar; wedding day is highlighted.
const calendarDays = document.getElementById("calendarDays");
const firstWeekday = new Date(2027, 0, 1).getDay();
const totalDays = 31;
for (let i = 0; i < firstWeekday; i++) {
  const blank = document.createElement("span");
  blank.setAttribute("aria-hidden", "true");
  calendarDays.appendChild(blank);
}
for (let day = 1; day <= totalDays; day++) {
  const cell = document.createElement("span");
  cell.textContent = day;
  if (day === 20) {
    cell.classList.add("wedding-day");
    cell.title = "Sathya & Sivasakthi's wedding";
  }
  calendarDays.appendChild(cell);
}

// Drag or tap the flower tassel to reveal the calendar.
const ropeHandle = document.getElementById("ropeHandle");
const calendarPaper = document.getElementById("calendarPaper");
const dragHint = document.getElementById("dragHint");
let pointerStart = null;
let calendarOpened = false;

function revealCalendar() {
  if (calendarOpened) return;
  calendarOpened = true;
  calendarPaper.classList.add("revealed");
  calendarPaper.animate(
    [{ transform: "perspective(700px) rotateX(-12deg) scaleY(.88)" },
     { transform: "perspective(700px) rotateX(0) scaleY(1)" }],
    { duration: 850, easing: "cubic-bezier(.2,.8,.2,1)" }
  );
  ropeHandle.style.transform = "translateY(18px)";
  dragHint.textContent = "OUR WEDDING DAY · 20 JANUARY 2027";
}
ropeHandle.addEventListener("pointerdown", event => {
  pointerStart = event.clientY;
  ropeHandle.setPointerCapture(event.pointerId);
});
ropeHandle.addEventListener("pointerup", event => {
  if (pointerStart !== null && event.clientY - pointerStart > 8) revealCalendar();
  pointerStart = null;
});
ropeHandle.addEventListener("click", revealCalendar);

// Three pairs: each uploaded divine reference image + its matching couple photo.
const moments = [
  {
    images: ["images/god-shiva-parvati.jpeg", "images/couple-moment-1.jpg"],
    captions: ["A blessing for a beautiful beginning", "A little moment from our story"],
    alts: ["Shiva and Parvati", "Sathya and Sivasakthi sharing a playful moment"]
  },
  {
    images: ["images/god-blessing-1.jpg", "images/couple-moment-2.jpg"],
    captions: ["May every step be blessed", "Together, with joy and laughter"],
    alts: ["A divine wedding blessing", "Sathya and Sivasakthi sharing a happy moment"]
  },
  {
    images: ["images/god-blessing-2.jpg", "images/couple-moment-3.jpg"],
    captions: ["Two hands, one journey", "Hand in hand, always"],
    alts: ["A symbolic blessing of joined hands", "The couple holding hands"]
  }
];
const pair = document.getElementById("photoPair");
const image1 = document.getElementById("memoryImage1");
const image2 = document.getElementById("memoryImage2");
const caption1 = document.getElementById("memoryCaption1");
const caption2 = document.getElementById("memoryCaption2");

function showMoment(index) {
  const moment = moments[index];
  pair.classList.add("changing");
  window.setTimeout(() => {
    image1.src = moment.images[0];
    image2.src = moment.images[1];
    image1.alt = moment.alts[0];
    image2.alt = moment.alts[1];
    caption1.textContent = moment.captions[0];
    caption2.textContent = moment.captions[1];
    pair.classList.remove("changing");
  }, 220);
  document.querySelectorAll(".moment-button").forEach((button, i) => {
    button.classList.toggle("active", i === index);
  });
}
document.querySelectorAll(".moment-button").forEach(button => {
  button.addEventListener("click", () => showMoment(Number(button.dataset.moment)));
});

// Add map links later: paste the exact Google Maps URLs between the quotes.
const weddingMapUrl = "";
const receptionMapUrl = "";
function setMapLink(id, url, label) {
  const link = document.getElementById(id);
  if (url.trim()) {
    link.href = url;
    link.textContent = label;
  } else {
    link.removeAttribute("href");
    link.addEventListener("click", event => event.preventDefault());
  }
}
setMapLink("weddingMap", weddingMapUrl, "View wedding location on Google Maps");
setMapLink("receptionMap", receptionMapUrl, "View reception location on Google Maps");

// Close the invitation with the two door panels.
document.getElementById("closeDoors").addEventListener("click", () => {
  const lastPage = document.getElementById("page6");
  lastPage.classList.add("closing");
  window.setTimeout(() => {
    lastPage.classList.remove("closing");
    showPage("page1");
  }, 2200);
});
