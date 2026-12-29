/* ==========================================================================
   WEDDING INVITATION — JAVASCRIPT (js/script.js)
   --------------------------------------------------------------------------
   Har module clearly labeled hai aur safe null-checks ke sath likha gaya
   hai — agar aap index.html se koi bhi section remove karein to page bina
   kisi JavaScript error ke properly kaam karega.
   ========================================================================== */

"use strict";

/* ==========================================================================
   1. DEFAULT DATA / CONFIG
   Yahan se naam, dates, events, venue aur contact details edit kar sakte hain
   ========================================================================== */
var DEFAULTS = {
  bride: "Alisha",
  groom: "Anas",
  brideParents: "Mr. Asif Ilyas & Mrs. Asif Ilyas",
  groomParents: "Mr. Muhammad Shahid & Mrs. Muhammad Shahid",
  eventTitle: "Nikkah",
  mainDate: "2027-03-14T19:00",
  rsvpDeadline: "2027-05-01",
  intro: "By the grace of Allah, two families become one. With hearts full of gratitude and joy, we request the honour of your presence as we celebrate this blessed union — your duas will make our day complete.",
  events: [
    { name: "Mehendi", urdu: "مہندی", date: "2027-05-13T19:00", venue: "Bride's Residence, Gulshan-e-Iqbal, Karachi", map: "Gulshan-e-Iqbal Karachi" },
    { name: "Baat Pakki", urdu: "بات پکی", date: "2027-05-15T19:00", venue: "The Rosewood Banquet, Shahrah-e-Faisal, Karachi", map: "Shahrah-e-Faisal Karachi banquet" },
    { name: "Walima", urdu: "ولیمہ", date: "2027-05-16T20:00", venue: "The Rosewood Banquet, Shahrah-e-Faisal, Karachi", map: "Shahrah-e-Faisal Karachi banquet" }
  ],
  venueName: "The Rosewood Banquet",
  venueAddress: "Main Shahrah-e-Faisal, Near Nursery, Karachi, Pakistan",
  venueMap: "Shahrah-e-Faisal Karachi",
  brideHost: "Asif Ilyas Family",
  brideHostNote: "Bride's Family",
  bridePhone: "+92 300 1234567",
  groomHost: "Muhammad Shahid Family",
  groomHostNote: "Groom's Family",
  groomPhone: "+92 321 7654321",
  hashtag: "#AnasnWedsAlisha",
  credit: "Made with love",
  showVerse: true,
  music: true,
  theme: "gulnaar",
  siteUrl: ""
};


/* ==========================================================================
   2. HELPERS & STATE INITIALIZATION
   ========================================================================== */
function clone(o) {
  return JSON.parse(JSON.stringify(o));
}

function $(id) {
  return document.getElementById(id);
}

function setText(id, val) {
  var el = $(id);
  if (el) el.textContent = val;
}

function setHtml(id, val) {
  var el = $(id);
  if (el) el.innerHTML = val;
}

function setHref(id, val) {
  var el = $(id);
  if (el) el.href = val;
}

function setDisplay(id, val) {
  var el = $(id);
  if (el) el.style.display = val;
}

function on(id, eventName, handler) {
  var el = $(id);
  if (el) el.addEventListener(eventName, handler);
}

function esc(s) {
  return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
  });
}

var toastTimer;
function toast(msg) {
  var t = $("toast");
  if (!t) return;
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () { t.classList.remove("show"); }, 2800);
}

function copyText(text, msg) {
  function done() { toast(msg); }
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(done, fallback);
  } else {
    fallback();
  }
  function fallback() {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); done(); } catch (e) { toast(text); }
    ta.remove();
  }
}

function fmtDate(d) { return d.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" }); }
function fmtDay(d) { return d.toLocaleDateString("en-US", { weekday: "long" }); }
function fmtTime(d) { return d.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" }); }
function mainD() { return new Date(cfg.mainDate); }
function mapUrl(q) { return "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(q); }

var cfg = clone(DEFAULTS);
var guestMode = false;

(function load() {
  var q = new URLSearchParams(location.search);
  if (location.hash.indexOf("#c=") === 0) {
    try {
      var raw = decodeURIComponent(escape(atob(location.hash.slice(3).replace(/-/g, "+").replace(/_/g, "/"))));
      cfg = Object.assign(clone(DEFAULTS), JSON.parse(raw));
      guestMode = true;
    } catch (e) {}
  }
  if (q.has("guest")) guestMode = true;
  if (q.get("edit") === "1") guestMode = false;
  if (!guestMode) {
    try {
      var saved = localStorage.getItem("wedding-invite-config");
      if (saved && location.hash.indexOf("#c=") !== 0) {
        cfg = Object.assign(clone(DEFAULTS), JSON.parse(saved));
      }
    } catch (e) {}
  }
  if (guestMode) document.body.classList.add("guest");
})();


/* ==========================================================================
   3. LANGUAGE / i18n (English & Urdu)
   ========================================================================== */
var lang = "en";
var I18N = {
  en: {
    daughterOf: "Daughter of", sonOf: "Son of", scroll: "Scroll", verseHead: "A Blessed Beginning",
    together: "Together With Their Families", twoHearts: "Two Hearts, One Dua", theBride: "The Bride", theGroom: "The Groom",
    saveDate: "Save The Date", scratchTitle: "Scratch to Reveal", promiseBegins: "Our Promise Begins",
    scratchHint: "Use your finger or cursor to scratch and reveal our special day.",
    addCal: "Add to Calendar", counting: "Counting The Moments", until: "Counting Every Heartbeat",
    days: "Days", hours: "Hours", mins: "Minutes", secs: "Seconds", celebrations: "The Celebrations",
    eventsTitle: "Wedding Events", where: "Where To Find Us", venueTitle: "The Venue",
    celebratingAt: "We'll be celebrating at", openMap: "Open in Google Maps", copyAddr: "Copy Address",
    rsvpHead: "Répondez S'il Vous Plaît", rsvpTitle: "Will You Join Us?", yourName: "Your Name *",
    attendingQ: "Will you attend? *", accepts: "Joyfully Accepts", declines: "Regretfully Declines",
    phone: "Phone / WhatsApp", guests: "Number of Guests", message: "Message for the Couple",
    sendRsvp: "Send My RSVP", thanks: "Jazakumullah Khairan!", sendWa: "Send via WhatsApp", another: "Add Another RSVP",
    gifts: "A Note On Gifts", presence: "Your Presence Is Our Present", yourDuas: "Your Duas",
    duasText: "The most precious gift you can give us is your heartfelt dua for a marriage filled with sakinah, mawaddah and rahmah.",
    yourPresence: "Your Presence",
    presenceText: "Your company on our special day is the celebration itself. Please come, share our joy, and make the day complete.",
    hostsHead: "With Warm Regards", hostsTitle: "Hosted By", withLove: "With Love & Duas",
    closing: "We cannot wait to celebrate with you, InshaAllah.", viewMap: "View on Map"
  },
  ur: {
    daughterOf: "دخترِ", sonOf: "فرزندِ", scroll: "نیچے دیکھیں", verseHead: "مبارک آغاز",
    together: "اہلِ خانہ کے ساتھ", twoHearts: "دو دل، ایک دعا", theBride: "دلہن", theGroom: "دلہا",
    saveDate: "تاریخ نوٹ کر لیں", scratchTitle: "کھرچ کر تاریخ دیکھیں", promiseBegins: "ہمارا وعدہ شروع ہوتا ہے",
    scratchHint: "انگلی یا کرسر سے کھرچیں اور ہمارا خاص دن دیکھیں۔",
    addCal: "کیلنڈر میں شامل کریں", counting: "لمحے گن رہے ہیں", until: "ہر دھڑکن گن رہے ہیں",
    days: "دن", hours: "گھنٹے", mins: "منٹ", secs: "سیکنڈ", celebrations: "تقریبات",
    eventsTitle: "شادی کی تقریبات", where: "مقام", venueTitle: "تقریب کا مقام",
    celebratingAt: "تقریب کا مقام ہے", openMap: "گوگل میپس میں کھولیں", copyAddr: "پتہ کاپی کریں",
    rsvpHead: "جواب درکار ہے", rsvpTitle: "کیا آپ تشریف لائیں گے؟", yourName: "آپ کا نام *",
    attendingQ: "کیا آپ آئیں گے؟ *", accepts: "خوشی سے قبول ہے", declines: "معذرت کے ساتھ",
    phone: "فون / واٹس ایپ", guests: "مہمانوں کی تعداد", message: "جوڑے کے لیے پیغام",
    sendRsvp: "جواب بھیجیں", thanks: "جزاکم اللہ خیراً!", sendWa: "واٹس ایپ پر بھیجیں", another: "ایک اور جواب",
    gifts: "تحائف کے بارے میں", presence: "آپ کی موجودگی ہی تحفہ ہے", yourDuas: "آپ کی دعائیں",
    duasText: "سب سے قیمتی تحفہ آپ کی دل سے نکلی دعا ہے — سکینہ، مودّت اور رحمت سے بھری ازدواجی زندگی کے لیے۔",
    yourPresence: "آپ کی شرکت",
    presenceText: "ہمارے خاص دن آپ کی موجودگی ہی اصل جشن ہے۔ تشریف لائیں اور ہماری خوشی مکمل کریں۔",
    hostsHead: "نیک تمناؤں کے ساتھ", hostsTitle: "میزبان", withLove: "محبت اور دعاؤں کے ساتھ",
    closing: "ان شاء اللہ آپ کے ساتھ جشن منانے کے منتظر ہیں۔", viewMap: "نقشے پر دیکھیں"
  }
};

var scratchRevealed = false;
var lastMainDate = "";

function applyLang() {
  document.querySelectorAll("[data-i18n]").forEach(function (el) {
    var k = el.getAttribute("data-i18n");
    if (I18N[lang][k]) el.textContent = I18N[lang][k];
  });
  setText("langLabel", lang === "en" ? "English" : "اردو");
  var mainEl = $("main");
  if (mainEl) mainEl.dir = lang === "ur" ? "rtl" : "ltr";
  render();
}

on("langBtn", "click", function () {
  lang = lang === "en" ? "ur" : "en";
  applyLang();
  toast(lang === "ur" ? "زبان: اردو" : "Language: English");
});


/* ==========================================================================
   4. RENDER ALL SECTIONS (Hero, Verse, Intro, Calendar, Countdown, Events,
      Venue, RSVP, Hosts, Footer)
   ========================================================================== */
function render() {
  document.documentElement.dataset.theme = cfg.theme || "gulnaar";
  document.title = cfg.bride + " & " + cfg.groom + " — " + cfg.eventTitle + " Invitation";
  var d = mainD();

  // Hero Section
  setText("heroEyebrow", lang === "ur"
    ? "خوشی بھرے دلوں کے ساتھ — " + cfg.eventTitle
    : "With joyful hearts, we invite you to the " + cfg.eventTitle + " of");
  setText("brideName", cfg.bride);
  setText("groomName", cfg.groom);
  setText("brideParents", cfg.brideParents);
  setText("groomParents", cfg.groomParents);

  // Quranic Verse Section
  setDisplay("verseSec", cfg.showVerse ? "" : "none");

  // Intro / Families Section
  setText("introText", cfg.intro);
  setText("introBride", cfg.bride);
  setText("introGroom", cfg.groom);
  setText("introBrideParents", cfg.brideParents);
  setText("introGroomParents", cfg.groomParents);
  setText("lockupBride", cfg.bride);
  setText("lockupGroom", cfg.groom);

  // Scratch & Calendar Section
  setText("scratchHeading", scratchRevealed ? I18N[lang].promiseBegins : I18N[lang].scratchTitle);
  setText("revealDate", fmtDate(d));
  setText("revealEvent", cfg.eventTitle + " · " + fmtDay(d) + " · " + fmtTime(d));
  buildCalendar(d);
  setText("calPill", fmtDay(d) + " ✦ " + fmtTime(d));

  var end = new Date(d.getTime() + 3 * 3600 * 1000);
  function gdt(x) { return x.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z"; }
  setHref("gcalBtn",
    "https://calendar.google.com/calendar/render?action=TEMPLATE&text=" +
    encodeURIComponent(cfg.bride + " & " + cfg.groom + " — " + cfg.eventTitle) +
    "&dates=" + gdt(d) + "/" + gdt(end) +
    "&details=" + encodeURIComponent("You are invited! " + cfg.hashtag) +
    "&location=" + encodeURIComponent(cfg.venueName + ", " + cfg.venueAddress)
  );

  // Countdown Section
  setText("countNote", cfg.eventTitle + " · " + fmtDay(d) + ", " + fmtDate(d) + " · " + fmtTime(d) + " · " + cfg.venueName);

  // Wedding Events Section
  renderEvents();

  // Venue Section
  setText("venueName", cfg.venueName);
  setText("venueAddress", cfg.venueAddress);
  setHref("venueMapBtn", mapUrl(cfg.venueMap || cfg.venueAddress));

  // RSVP Section
  var dl = new Date(cfg.rsvpDeadline + "T23:59");
  setText("rsvpDeadlineNote", isNaN(dl) ? "" : (lang === "ur" ? "براہ کرم " : "Kindly respond by ") + fmtDate(dl) + (lang === "ur" ? " تک جواب دیں۔" : "."));

  // Hosts Section
  setHtml("hostGrid",
    hostCard(cfg.brideHostNote, cfg.brideHost, cfg.bridePhone) +
    hostCard(cfg.groomHostNote, cfg.groomHost, cfg.groomPhone)
  );

  // Footer Section
  setText("footBride", cfg.bride);
  setText("footGroom", cfg.groom);
  setText("footHash", cfg.hashtag);
  setText("footLine", fmtDay(d) + " · " + fmtDate(d) + " · " + fmtTime(d) + " · " + cfg.venueName);
  setText("footCredit", cfg.credit);

  // Theme swatches
  document.querySelectorAll(".theme-swatch").forEach(function (b) {
    b.classList.toggle("sel", b.dataset.theme === cfg.theme);
  });

  if (cfg.mainDate !== lastMainDate) {
    lastMainDate = cfg.mainDate;
    if (!scratchRevealed) drawScratch();
  }
  tick();
}

function hostCard(side, name, phone) {
  return '<div class="host-card"><div class="side">' + esc(side) + '</div><h3>' + esc(name) + '</h3>' +
    '<a class="phone-pill" href="tel:' + esc(phone.replace(/[^+\d]/g, "")) + '">📞 ' + esc(phone) + '</a></div>';
}

var EVENT_ICONS = ["❀", "♡", "☾"];
function renderEvents() {
  var grid = $("eventCards");
  if (!grid) return;
  grid.innerHTML = cfg.events.map(function (ev, idx) {
    var d = new Date(ev.date);
    return '<article class="event-card"><div class="bar"></div><div class="body">' +
      '<div class="diamond"><span>' + EVENT_ICONS[idx % 3] + '</span></div>' +
      '<div class="urdu-name urdu">' + esc(ev.urdu) + '</div><h3>' + esc(ev.name) + '</h3>' +
      '<div class="vline"></div>' +
      '<div class="date-line">' + fmtDay(d) + ', ' + fmtDate(d) + '</div>' +
      '<div class="time">' + fmtTime(d) + '</div>' +
      '<p class="venue-line">📍 ' + esc(ev.venue) + '</p>' +
      '<a class="btn outline" target="_blank" rel="noopener" href="' + mapUrl(ev.map || ev.venue) + '">' + esc(I18N[lang].viewMap) + '</a>' +
      '</div></article>';
  }).join("");
}

function buildCalendar(d) {
  var grid = $("calGrid");
  if (!grid) return;
  var y = d.getFullYear(), m = d.getMonth();
  setText("calTitle", d.toLocaleDateString("en-US", { month: "long", year: "numeric" }));
  var first = new Date(y, m, 1).getDay();
  var days = new Date(y, m + 1, 0).getDate();
  var html = "";
  ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].forEach(function (x, i) {
    html += '<div class="dow' + (i === 0 ? " sun" : "") + '">' + x + "</div>";
  });
  for (var i = 0; i < first; i++) html += "<div></div>";
  for (var day = 1; day <= days; day++) {
    var sun = (first + day - 1) % 7 === 0;
    html += '<div class="day' + (day === d.getDate() ? " hit" : sun ? " sun" : "") + '">' + day + "</div>";
  }
  grid.innerHTML = html;
}

function tick() {
  if (!$("cdD") && !$("cdH") && !$("cdM") && !$("cdS")) return;
  var diff = mainD() - new Date();
  if (diff < 0) diff = 0;
  var s = Math.floor(diff / 1000);
  setText("cdD", Math.floor(s / 86400));
  setText("cdH", String(Math.floor((s % 86400) / 3600)).padStart(2, "0"));
  setText("cdM", String(Math.floor((s % 3600) / 60)).padStart(2, "0"));
  setText("cdS", String(s % 60).padStart(2, "0"));
}
if ($("cdD") || $("cdH") || $("cdM") || $("cdS")) {
  setInterval(tick, 1000);
}


/* ==========================================================================
   5. SCRATCH TO REVEAL SECTION
   ========================================================================== */
var canvas = $("scratchCanvas");
var ctx = canvas ? canvas.getContext("2d") : null;
var scratching = false;

function drawScratch() {
  if (!canvas || !ctx) return;
  var box = $("scratchBox");
  if (!box) return;
  var r = box.getBoundingClientRect();
  if (r.width < 10) return;
  var dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = r.width * dpr;
  canvas.height = r.height * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  var pink = getComputedStyle(document.documentElement).getPropertyValue("--scratch").trim() || "#e79fbc";
  ctx.globalCompositeOperation = "source-over";
  ctx.fillStyle = pink;
  ctx.fillRect(0, 0, r.width, r.height);
  var g = ctx.createRadialGradient(r.width / 2, r.height / 2, 10, r.width / 2, r.height / 2, r.width * .75);
  g.addColorStop(0, "rgba(255,255,255,.20)");
  g.addColorStop(1, "rgba(120,30,70,.16)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, r.width, r.height);
  for (var i = 0; i < 1100; i++) {
    ctx.fillStyle = Math.random() < .6
      ? "rgba(255,226,160," + (Math.random() * .85) + ")"
      : "rgba(255,255,255," + (Math.random() * .7) + ")";
    ctx.beginPath();
    ctx.arc(Math.random() * r.width, Math.random() * r.height, Math.random() * 1.7 + .4, 0, 7);
    ctx.fill();
  }
}

function scratchAt(e) {
  if (!canvas || !ctx) return;
  var r = canvas.getBoundingClientRect();
  ctx.globalCompositeOperation = "destination-out";
  ctx.beginPath();
  ctx.arc(e.clientX - r.left, e.clientY - r.top, 36, 0, 7);
  ctx.fill();
}

function checkScratch() {
  if (scratchRevealed || !canvas || !ctx) return;
  try {
    var data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    var clear = 0, total = 0;
    for (var i = 3; i < data.length; i += 64) {
      total++;
      if (data[i] < 40) clear++;
    }
    if (total && clear / total > 0.42) revealScratch();
  } catch (e) {}
}

function revealScratch() {
  if (scratchRevealed) return;
  scratchRevealed = true;
  if (canvas) canvas.classList.add("gone");
  var calWrap = $("calWrap");
  if (calWrap) calWrap.classList.add("show");
  setText("scratchHeading", I18N[lang].promiseBegins);
  setDisplay("scratchCaption", "none");
  toast("🎉 " + fmtDate(mainD()) + " — Save the date!");
}

if (canvas) {
  canvas.addEventListener("pointerdown", function (e) {
    scratching = true;
    try { canvas.setPointerCapture(e.pointerId); } catch (err) {}
    scratchAt(e);
  });
  canvas.addEventListener("pointermove", function (e) {
    if (scratching) { scratchAt(e); checkScratch(); }
  });
  ["pointerup", "pointercancel"].forEach(function (ev) {
    canvas.addEventListener(ev, function () { scratching = false; checkScratch(); });
  });
  canvas.addEventListener("keydown", function (e) {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); revealScratch(); }
  });
  window.addEventListener("resize", function () {
    if (!scratchRevealed) drawScratch();
  });
}


/* ==========================================================================
   6. CALENDAR (.ics Download), COPY ADDRESS & GUEST LINK
   ========================================================================== */
on("icsBtn", "click", function () {
  var d = mainD(), end = new Date(d.getTime() + 3 * 3600 * 1000);
  function f(x) { return x.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z"; }
  var ics = [
    "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Wedding Invitation//EN", "BEGIN:VEVENT",
    "UID:" + Date.now() + "@invitation", "DTSTAMP:" + f(new Date()), "DTSTART:" + f(d), "DTEND:" + f(end),
    "SUMMARY:" + cfg.bride + " & " + cfg.groom + " — " + cfg.eventTitle,
    "LOCATION:" + cfg.venueName + "\\, " + cfg.venueAddress,
    "DESCRIPTION:You are invited! " + cfg.hashtag, "END:VEVENT", "END:VCALENDAR"
  ].join("\r\n");
  var a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar" }));
  a.download = cfg.bride + "-" + cfg.groom + "-invitation.ics";
  a.click();
  setTimeout(function () { URL.revokeObjectURL(a.href); }, 2000);
  toast("📅 Calendar file download ho gayi");
});

on("copyAddrBtn", "click", function () {
  copyText(cfg.venueName + ", " + cfg.venueAddress, "✓ Address Copied");
  var b = $("copyAddrBtn");
  if (!b) return;
  var old = b.textContent;
  b.textContent = "✓ Address Copied";
  setTimeout(function () { b.textContent = old; }, 2200);
});

function guestLink() {
  var enc = btoa(unescape(encodeURIComponent(JSON.stringify(cfg))))
    .replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  var base = (cfg.siteUrl || "").trim().split("#")[0];
  return base ? base + "#c=" + enc : "#c=" + enc;
}


/* ==========================================================================
   7. RSVP FORM SECTION
   ========================================================================== */
function getRsvps() {
  try { return JSON.parse(localStorage.getItem("wedding-invite-rsvps") || "[]"); }
  catch (e) { return []; }
}

on("rsvpForm", "submit", function (e) {
  e.preventDefault();
  var name = $("rName") ? $("rName").value.trim() : "";
  var phone = $("rPhone") ? $("rPhone").value.trim() : "";
  var email = $("rEmail") ? $("rEmail").value.trim() : "";
  var ok = true;

  function err(id, msg) {
    var el = $(id);
    if (!el) return;
    el.textContent = msg;
    el.style.display = msg ? "block" : "none";
    if (msg) ok = false;
  }

  err("eName", name ? "" : "Please enter your name.");
  err("eEmail", (!email || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) ? "" : "Please enter a valid email.");
  err("ePhone", (!phone || phone.replace(/\D/g, "").length >= 7) ? "" : "Please enter a valid phone number.");
  if (!ok) {
    toast("Please fix the highlighted fields");
    return;
  }

  var checkedAttend = document.querySelector('input[name="attend"]:checked');
  var attend = checkedAttend ? checkedAttend.value : "Joyfully Accepts";
  var guests = $("rGuests") ? $("rGuests").value : "1";
  var message = $("rMsg") ? $("rMsg").value.trim() : "";

  var rec = {
    name: name,
    attend: attend,
    phone: phone,
    email: email,
    guests: guests,
    message: message,
    at: new Date().toISOString()
  };

  var all = getRsvps();
  all.push(rec);
  try { localStorage.setItem("wedding-invite-rsvps", JSON.stringify(all)); } catch (err2) {}

  var text = "Assalam-o-Alaikum! RSVP for " + cfg.bride + " & " + cfg.groom + " (" + cfg.eventTitle + ")\n" +
    "Name: " + name + "\nResponse: " + attend + "\nGuests: " + rec.guests +
    (phone ? "\nPhone: " + phone : "") +
    (email ? "\nEmail: " + email : "") +
    (rec.message ? "\nMessage: " + rec.message : "");
  var host = (cfg.bridePhone || "").replace(/\D/g, "");
  setHref("waBtn", "https://wa.me/" + host + "?text=" + encodeURIComponent(text));
  setText("successText",
    "Thank you, " + name + "! Your response (" + attend.toLowerCase() + ", " +
    rec.guests + " guest" + (rec.guests === "1" ? "" : "s") +
    ") has been noted. Tap below to also send it to the hosts on WhatsApp."
  );
  setDisplay("rsvpForm", "none");
  setDisplay("rsvpSuccess", "block");
  renderRsvpList();
});

on("againBtn", "click", function () {
  var form = $("rsvpForm");
  if (form) { form.reset(); form.style.display = ""; }
  setDisplay("rsvpSuccess", "none");
});


/* ==========================================================================
   8. BACKGROUND MUSIC (WebAudio Ambient Chords)
   ========================================================================== */
var audioCtx = null, master = null, musicTimer = null, musicOn = false, step = 0;
var CHORDS = [
  [261.63, 329.63, 392, 493.88],
  [220, 261.63, 329.63, 392],
  [174.61, 220, 261.63, 349.23],
  [196, 246.94, 293.66, 392]
];

function note(freq, when, dur, vol) {
  var o = audioCtx.createOscillator(), g = audioCtx.createGain();
  o.type = "triangle";
  o.frequency.value = freq;
  g.gain.setValueAtTime(0, when);
  g.gain.linearRampToValueAtTime(vol, when + .08);
  g.gain.exponentialRampToValueAtTime(.0001, when + dur);
  o.connect(g);
  g.connect(master);
  o.start(when);
  o.stop(when + dur + .1);
}

function playBar() {
  if (!audioCtx) return;
  var chord = CHORDS[Math.floor(step / 4) % CHORDS.length], t = audioCtx.currentTime + .05;
  note(chord[step % 4] * 2, t, 2.4, .055);
  if (step % 4 === 0) {
    note(chord[0] / 2, t, 4.5, .05);
    note(chord[1], t, 4.5, .028);
    note(chord[2], t, 4.5, .028);
  }
  step++;
}

function startMusic() {
  if (!cfg.music) return;
  if (!audioCtx) {
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    audioCtx = new AC();
    master = audioCtx.createGain();
    master.gain.value = .9;
    var delay = audioCtx.createDelay(); delay.delayTime.value = .34;
    var fb = audioCtx.createGain(); fb.gain.value = .28;
    var wet = audioCtx.createGain(); wet.gain.value = .22;
    master.connect(audioCtx.destination);
    master.connect(delay);
    delay.connect(fb);
    fb.connect(delay);
    delay.connect(wet);
    wet.connect(audioCtx.destination);
  }
  audioCtx.resume();
  musicOn = true;
  var btn = $("musicBtn");
  if (btn) {
    btn.textContent = "❚❚";
    btn.setAttribute("aria-label", "Pause music");
  }
  if (!musicTimer) {
    playBar();
    musicTimer = setInterval(playBar, 1150);
  }
}

function stopMusic() {
  musicOn = false;
  clearInterval(musicTimer);
  musicTimer = null;
  if (audioCtx) audioCtx.suspend();
  var btn = $("musicBtn");
  if (btn) {
    btn.textContent = "♪";
    btn.setAttribute("aria-label", "Play music");
  }
}

on("musicBtn", "click", function () {
  if (musicOn) {
    stopMusic();
  } else {
    if (!cfg.music) {
      toast("Music editor se ON karein (Edit → Music)");
      return;
    }
    startMusic();
  }
});


/* ==========================================================================
   9. COVER SCREEN & SCROLL REVEAL ANIMATION
   ========================================================================== */
var opened = false;
function openCover() {
  if (opened) return;
  opened = true;
  var cover = $("cover");
  if (cover) cover.classList.add("open");
  document.body.classList.remove("locked");
  document.body.classList.add("opened");
  startMusic();
  setTimeout(function () {
    if (cover) cover.style.display = "none";
    drawScratch();
    revealCheck();
  }, 1150);
}

if ($("cover")) {
  on("cover", "click", openCover);
  on("cover", "keydown", function (e) {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openCover(); }
  });
} else {
  // Agar cover section HTML se remove kar diya gaya ho to page direct unlock karein
  opened = true;
  document.body.classList.remove("locked");
  document.body.classList.add("opened");
}

var io = new IntersectionObserver(function (entries) {
  entries.forEach(function (en) {
    if (en.isIntersecting) {
      en.target.classList.add("in");
      io.unobserve(en.target);
    }
  });
}, { threshold: .1 });
document.querySelectorAll(".reveal").forEach(function (el) { io.observe(el); });

function revealCheck() {
  document.querySelectorAll(".reveal:not(.in)").forEach(function (el) {
    if (el.getBoundingClientRect().top < window.innerHeight + 120) el.classList.add("in");
  });
}
window.addEventListener("scroll", revealCheck, { passive: true });
setInterval(revealCheck, 800);


/* ==========================================================================
   10. LIVE EDITOR DRAWER
   ========================================================================== */
var SCHEMA = [
  ["Couple", [
    ["bride", "Bride Name"],
    ["groom", "Groom Name"],
    ["brideParents", "Bride's Parents"],
    ["groomParents", "Groom's Parents"],
    ["eventTitle", "Event Title (Baat Pakki / Nikah / Shaadi)"]
  ]],
  ["Main Date", [
    ["mainDate", "Main Event Date & Time", "datetime-local"],
    ["rsvpDeadline", "RSVP Deadline", "date"],
    ["intro", "Welcome / Blessings Text", "textarea"]
  ]],
  ["Venue", [
    ["venueName", "Venue Name"],
    ["venueAddress", "Venue Address", "textarea"],
    ["venueMap", "Venue Map Search (Google Maps query)"]
  ]],
  ["Hosts & Contact", [
    ["brideHost", "Bride Side Host"],
    ["brideHostNote", "Bride Side Label"],
    ["bridePhone", "Bride Side Phone / WhatsApp"],
    ["groomHost", "Groom Side Host"],
    ["groomHostNote", "Groom Side Label"],
    ["groomPhone", "Groom Side Phone / WhatsApp"]
  ]],
  ["Footer", [
    ["hashtag", "Hashtag"],
    ["credit", "Credit Line"]
  ]]
];

function getPath(path) {
  return path.split(".").reduce(function (o, k) { return o[k]; }, cfg);
}

function setPath(path, val) {
  var ks = path.split("."), o = cfg;
  for (var i = 0; i < ks.length - 1; i++) o = o[ks[i]];
  o[ks[ks.length - 1]] = val;
}

function buildEditor() {
  var container = $("editorFields");
  if (!container) return;
  var html = "";
  SCHEMA.forEach(function (sec) {
    html += "<h3>" + sec[0] + "</h3>";
    sec[1].forEach(function (f) {
      html += '<div class="ed-field"><label>' + f[1] + "</label>";
      if (f[2] === "textarea") {
        html += '<textarea aria-label="' + esc(f[1]) + '" data-path="' + f[0] + '" rows="3">' + esc(getPath(f[0])) + "</textarea>";
      } else {
        html += '<input aria-label="' + esc(f[1]) + '" data-path="' + f[0] + '" type="' + (f[2] || "text") + '" value="' + esc(getPath(f[0])) + '">';
      }
      html += "</div>";
    });
    if (sec[0] === "Main Date") {
      cfg.events.forEach(function (ev, idx) {
        html += "<h3>Event " + (idx + 1) + " — " + esc(ev.name) + "</h3>";
        [
          ["name", "Event Name"],
          ["urdu", "Urdu Name"],
          ["date", "Date & Time", "datetime-local"],
          ["venue", "Venue"],
          ["map", "Map Search Query"]
        ].forEach(function (f) {
          html += '<div class="ed-field"><label>' + f[1] + '</label>' +
            '<input aria-label="Event ' + (idx + 1) + " " + esc(f[1]) + '" data-path="events.' + idx + "." + f[0] + '" type="' + (f[2] || "text") + '" value="' + esc(ev[f[0]]) + '"></div>';
        });
      });
    }
  });
  html += '<h3>Options</h3>' +
    '<label class="ed-check"><input type="checkbox" id="optVerse"' + (cfg.showVerse ? " checked" : "") + '> Qur\'anic verse section show karein</label>' +
    '<label class="ed-check"><input type="checkbox" id="optMusic"' + (cfg.music ? " checked" : "") + '> Background music ON</label>';
  container.innerHTML = html;

  container.querySelectorAll("[data-path]").forEach(function (inp) {
    inp.addEventListener("input", function () {
      setPath(inp.dataset.path, inp.value);
      render();
    });
  });

  on("optVerse", "change", function () {
    cfg.showVerse = this.checked;
    render();
  });

  on("optMusic", "change", function () {
    cfg.music = this.checked;
    if (!cfg.music && musicOn) stopMusic();
    if (cfg.music && opened && !musicOn) startMusic();
  });

  var su = $("siteUrlInput");
  if (su) {
    su.value = cfg.siteUrl || "";
    su.addEventListener("input", function () { cfg.siteUrl = su.value; });
  }
}

document.querySelectorAll(".theme-swatch").forEach(function (b) {
  b.addEventListener("click", function () {
    cfg.theme = b.dataset.theme;
    render();
    if (!scratchRevealed) drawScratch();
    toast("Theme: " + b.textContent.trim());
  });
});

on("editBtn", "click", function () {
  var ed = $("editor");
  if (ed) ed.classList.add("open");
  renderRsvpList();
});

on("closeEditor", "click", function () {
  var ed = $("editor");
  if (ed) ed.classList.remove("open");
});

on("saveBtn", "click", function () {
  try {
    localStorage.setItem("wedding-invite-config", JSON.stringify(cfg));
    toast("💾 Save ho gaya — settings is device par mehfooz hain");
  } catch (e) {
    toast("Save nahi ho saka: " + e.message);
  }
});

on("guestLinkBtn", "click", function () {
  copyText(
    guestLink(),
    (cfg.siteUrl || "").trim()
      ? "🔗 Guest link copied — WhatsApp par paste karke bhejein"
      : "🔗 Guest code copied — apne page URL ke akhir mein lagayein"
  );
});

on("exportBtn", "click", function () {
  var a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([JSON.stringify(cfg, null, 2)], { type: "application/json" }));
  a.download = "wedding-invitation-config.json";
  a.click();
  setTimeout(function () { URL.revokeObjectURL(a.href); }, 2000);
  toast("⬇ Config JSON download ho gaya");
});

on("importBtn", "click", function () {
  var f = $("importFile");
  if (f) f.click();
});

on("importFile", "change", function () {
  var file = this.files[0];
  if (!file) return;
  file.text().then(function (t) {
    try {
      cfg = Object.assign(clone(DEFAULTS), JSON.parse(t));
      scratchRevealed = false;
      if (canvas) canvas.classList.remove("gone");
      var calWrap = $("calWrap");
      if (calWrap) calWrap.classList.remove("show");
      setDisplay("scratchCaption", "");
      buildEditor();
      render();
      drawScratch();
      toast("⬆ Config import ho gaya");
    } catch (e) {
      toast("Import fail: sahi JSON file choose karein");
    }
  });
  this.value = "";
});

on("resetBtn", "click", function () {
  cfg = clone(DEFAULTS);
  scratchRevealed = false;
  if (canvas) canvas.classList.remove("gone");
  var calWrap = $("calWrap");
  if (calWrap) calWrap.classList.remove("show");
  setDisplay("scratchCaption", "");
  try { localStorage.removeItem("wedding-invite-config"); } catch (e) {}
  buildEditor();
  render();
  drawScratch();
  toast("↺ Sample par reset ho gaya");
});

function renderRsvpList() {
  var all = getRsvps(), el = $("rsvpList");
  if (!el) return;
  if (!all.length) {
    el.textContent = "Abhi koi RSVP nahi aaya.";
    return;
  }
  el.textContent = all.map(function (r, i) {
    return (i + 1) + ". " + r.name + " — " + r.attend + " · " + r.guests + " guest(s)" +
      (r.phone ? " · " + r.phone : "") +
      (r.message ? "\n   “" + r.message + "”" : "");
  }).join("\n");
}

on("csvBtn", "click", function () {
  var all = getRsvps();
  if (!all.length) { toast("Abhi koi RSVP nahi hai"); return; }
  function q(v) { return '"' + String(v || "").replace(/"/g, '""') + '"'; }
  var csv = "Name,Response,Guests,Phone,Email,Message,Received\n" + all.map(function (r) {
    return [r.name, r.attend, r.guests, r.phone, r.email, r.message, r.at].map(q).join(",");
  }).join("\n");
  var a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
  a.download = "rsvps.csv";
  a.click();
  setTimeout(function () { URL.revokeObjectURL(a.href); }, 2000);
  toast("⬇ RSVP CSV download ho gaya");
});

on("clearRsvpBtn", "click", function () {
  try { localStorage.removeItem("wedding-invite-rsvps"); } catch (e) {}
  renderRsvpList();
  toast("RSVPs clear ho gaye");
});


/* ==========================================================================
   11. INITIALIZE APP
   ========================================================================== */
buildEditor();
applyLang();
renderRsvpList();
drawScratch();
if (document.fonts && document.fonts.ready) {
  document.fonts.ready.then(function () {
    if (!scratchRevealed) drawScratch();
  });
}
