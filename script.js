/* ============================================================
   for you ♡ • interaksi
   Atur semua isi di CONFIG ini lalu simpan.
   ============================================================ */
const CONFIG = {
  age: 24,
  // password = tanggal lahir, 6 digit (mis. 27 Januari 2007 -> "270107")
  password: "141113",

  // playlist
  playlistName: "for u",
  playlistBy: "Lovee",
  // tambahkan "file" untuk tiap lagu = nama file musik yang mau diputar saat diklik
  songs: [
    { song: "Rahasia hati", artist: "nidji", time: "3:45", file: "song2.mp3" },
    { song: "my heart", artist: "irwansyah ft acha septriasa", time: "4:02", file: "song1.mp3" },
  ],

  // surat (akan diketik perlahan)
  letter:
`On your special day, saya nak bagitahu awak yang how lucky iam to meet you ! 

Harini genap umur awak 24 tahun!! Eeeee awak dah tuaaaaa. hehehe . Terima kasih sayang sebab buat saya happy, layan karenah saya, layan emosi tak menentu saya, layan kehendak saya dan terima kasih jugak sebab selalu cuba untuk ada dengan saya dalam setiap keadaan. 

Sayang, semoga semakin bertambah umur awak bertambah jugak lah rezki awak, ilmu awak, dan saya doa awak selalu dipermudahkan segala urusan, sentiasa dalam keadaan yang sihat dan dikelilingi orang yang soleh dan baik-baik. 

Saya sangat sangat bersyukur Allah temukan saya dengan awak. Saya hargai semuaa yang awak buat untuk saya. Saya bersyukur awak bagi saya pinjam kasih sayang anak buah awak, mak awak . Terima kasih sayangg❤️❤️!!!! 

Saya harap awak sukaaaa !! ILOVEYOU SAYANGGGGGGGG SAYAAA !!!!`,
};

/* ---------- apply config ---------- */
document.getElementById("ageText").textContent = CONFIG.age;
document.getElementById("plName").textContent = CONFIG.playlistName;
document.getElementById("plBy").textContent = CONFIG.playlistBy;

/* ============================================================
   CUTE CAT BUILDER — wajah berganti ekspresi dengan cepat
   ============================================================ */
const CAT_BODY = `
  <path class="tail" d="M165 138 C196 138 198 96 180 88 C171 84 166 94 173 100 C184 108 180 128 158 130 Z"
        fill="#8ed7ef" stroke="#3a4a7a" stroke-width="3" stroke-linejoin="round"/>
  <ellipse class="paw pawL" cx="80" cy="165" rx="14" ry="9" fill="#8ed7ef" stroke="#3a4a7a" stroke-width="3"/>
  <ellipse class="paw pawR" cx="120" cy="165" rx="14" ry="9" fill="#8ed7ef" stroke="#3a4a7a" stroke-width="3"/>
  <g class="cat-body" fill="#8ed7ef" stroke="#3a4a7a" stroke-width="3" stroke-linejoin="round">
    <path d="M52 58 L42 14 L90 42 Z"/>
    <path d="M148 58 L158 14 L110 42 Z"/>
    <path d="M100 38 C154 38 174 80 174 112 C174 150 144 166 100 166 C56 166 26 150 26 112 C26 80 46 38 100 38 Z"/>
  </g>
  <path d="M55 52 L49 26 L78 44 Z" fill="#bdeafc"/>
  <path d="M145 52 L151 26 L122 44 Z" fill="#bdeafc"/>
  <g class="whiskers" stroke="#3a4a7a" stroke-width="2" stroke-linecap="round" opacity="0.75">
    <path d="M36 100 h28"/><path d="M34 110 h30"/>
    <path d="M164 100 h-28"/><path d="M166 110 h-30"/>
  </g>`;

const BLUSH = `
  <ellipse cx="62" cy="114" rx="11" ry="6" fill="#f7b7c8" opacity="0.85"/>
  <ellipse cx="138" cy="114" rx="11" ry="6" fill="#f7b7c8" opacity="0.85"/>`;
const BLUSH_BIG = `
  <ellipse cx="60" cy="118" rx="13" ry="7" fill="#f7b7c8" opacity="0.95"/>
  <ellipse cx="140" cy="118" rx="13" ry="7" fill="#f7b7c8" opacity="0.95"/>`;

const STROKE = `fill="none" stroke="#2b3559" stroke-width="3" stroke-linecap="round"`;

/* tiap mood = daftar ekspresi (wajah) yang akan diputar bergantian cepat */
const EXPRESSIONS = {
  happy: [
    `<ellipse cx="78" cy="96" rx="6" ry="7" fill="#2b3559"/><ellipse cx="122" cy="96" rx="6" ry="7" fill="#2b3559"/>
     <path d="M86 106 Q100 128 114 106 Q100 114 86 106 Z" fill="#ef6f8e" stroke="#3a4a7a" stroke-width="2"/>`,
    `<path d="M70 99 q8 -11 16 0" ${STROKE}/><path d="M114 99 q8 -11 16 0" ${STROKE}/>
     <path d="M88 108 Q100 122 112 108" ${STROKE}/>`,
    `<path d="M72 97 h14" ${STROKE}/><path d="M114 97 h14" ${STROKE}/>
     <ellipse cx="100" cy="114" rx="7" ry="8" fill="#ef6f8e" stroke="#3a4a7a" stroke-width="2"/>`,
    `<circle cx="78" cy="96" r="7" fill="#2b3559"/><circle cx="80" cy="93" r="2.4" fill="#fff"/>
     <circle cx="122" cy="96" r="7" fill="#2b3559"/><circle cx="124" cy="93" r="2.4" fill="#fff"/>
     <path d="M84 108 Q100 130 116 108 Q100 116 84 108 Z" fill="#ef6f8e" stroke="#3a4a7a" stroke-width="2"/>`,
  ],
  normal: [
    `<ellipse cx="78" cy="96" rx="6" ry="7" fill="#2b3559"/><ellipse cx="122" cy="96" rx="6" ry="7" fill="#2b3559"/>
     <path d="M86 106 Q100 128 114 106 Q100 114 86 106 Z" fill="#ef6f8e" stroke="#3a4a7a" stroke-width="2"/>`,
    `<ellipse cx="78" cy="96" rx="6" ry="7" fill="#2b3559"/><ellipse cx="122" cy="96" rx="6" ry="7" fill="#2b3559"/>
     <path d="M88 110 Q100 120 112 110" ${STROKE}/>`,
    `<path d="M72 97 h14" ${STROKE}/><path d="M114 97 h14" ${STROKE}/>
     <path d="M88 110 Q100 120 112 110" ${STROKE}/>`,
    `<path d="M70 99 q8 -11 16 0" ${STROKE}/><path d="M114 99 q8 -11 16 0" ${STROKE}/>
     <path d="M88 108 Q100 124 112 108" ${STROKE}/>`,
  ],
  curious: [
    `<ellipse cx="78" cy="96" rx="6" ry="7" fill="#2b3559"/><ellipse cx="122" cy="96" rx="6" ry="7" fill="#2b3559"/>
     <ellipse cx="100" cy="114" rx="6" ry="7" fill="#ef6f8e" stroke="#3a4a7a" stroke-width="2"/>`,
    `<ellipse cx="82" cy="96" rx="6" ry="7" fill="#2b3559"/><ellipse cx="126" cy="96" rx="6" ry="7" fill="#2b3559"/>
     <ellipse cx="104" cy="114" rx="5" ry="6" fill="#ef6f8e" stroke="#3a4a7a" stroke-width="2"/>`,
    `<path d="M72 97 h14" ${STROKE}/><path d="M114 97 h14" ${STROKE}/>
     <ellipse cx="100" cy="114" rx="6" ry="6" fill="#ef6f8e" stroke="#3a4a7a" stroke-width="2"/>`,
    `<ellipse cx="74" cy="96" rx="6" ry="7" fill="#2b3559"/><ellipse cx="118" cy="96" rx="6" ry="7" fill="#2b3559"/>
     <ellipse cx="96" cy="114" rx="6" ry="7" fill="#ef6f8e" stroke="#3a4a7a" stroke-width="2"/>`,
  ],
  angry: [
    `<path d="M68 88 l18 8 m-18 0 l18 -8" ${STROKE}/><path d="M132 88 l-18 8 m18 0 l-18 -8" ${STROKE}/>
     <path d="M86 122 Q100 110 114 122" ${STROKE}/>`,
    `<path d="M68 90 l18 6 m-18 2 l18 -8" ${STROKE}/><path d="M132 90 l-18 6 m18 2 l-18 -8" ${STROKE}/>
     <ellipse cx="100" cy="120" rx="7" ry="6" fill="#ef6f8e" stroke="#3a4a7a" stroke-width="2"/>`,
    `<path d="M68 86 l18 10 m-18 2 l18 -10" ${STROKE}/><path d="M132 86 l-18 10 m18 2 l-18 -10" ${STROKE}/>
     <path d="M84 124 Q100 108 116 124" ${STROKE}/>`,
    `<path d="M70 92 h16" ${STROKE}/><path d="M114 92 h16" ${STROKE}/>
     <path d="M86 122 Q100 112 114 122" ${STROKE}/>`,
  ],
};

function buildCat(mood) {
  const list = EXPRESSIONS[mood] || EXPRESSIONS.normal;
  const arms = mood === "arms"
    ? `<g stroke="#3a4a7a" stroke-width="3" stroke-linecap="round" fill="none">
         <path class="arm armL" d="M52 70 C30 52 26 30 30 22"/>
         <path class="arm armR" d="M148 70 C170 52 174 30 170 22"/>
       </g>` : "";
  const faceMood = mood === "arms" ? "happy" : mood;
  const faces = (EXPRESSIONS[faceMood] || list)
    .map((f) => `<g class="face">${f}</g>`)
    .join("");
  const blush = (faceMood === "angry") ? BLUSH_BIG : BLUSH;
  return `<svg class="cat" viewBox="0 0 200 180" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    ${arms}${CAT_BODY}${blush}
    <g class="faces">${faces}</g>
  </svg>`;
}

document.querySelectorAll(".cat-wrap[data-cat]").forEach((wrap) => {
  wrap.insertAdjacentHTML("afterbegin", buildCat(wrap.dataset.cat));
});

/* tap kucing -> mantul lalu lanjut melompat lagi */
document.addEventListener("click", (e) => {
  const cat = e.target.closest(".cat");
  if (!cat) return;
  cat.classList.remove("boing");
  void cat.offsetWidth;
  cat.classList.add("boing");
  spawnHearts(6);
  setTimeout(() => cat.classList.remove("boing"), 560);
});

/* ---------- background music (bgm element + toggle button) ---------- */
const bgm = document.getElementById("bgm");
const musicToggle = document.getElementById("musicToggle");

function tryPlayMusic() {
  bgm.volume = 0.5;
  bgm.play()
    .then(() => musicToggle.classList.add("playing"))
    .catch(() => {});
}

function spawnBubble(li, e) {
  const rect = li.getBoundingClientRect();
  const bubble = document.createElement("span");
  bubble.className = "bubble-ripple";

  const size = Math.max(rect.width, rect.height);
  bubble.style.width = bubble.style.height = size + "px";

  const x = (e.clientX || rect.left + rect.width / 2) - rect.left - size / 2;
  const y = (e.clientY || rect.top + rect.height / 2) - rect.top - size / 2;
  bubble.style.left = x + "px";
  bubble.style.top = y + "px";

  li.appendChild(bubble);
  setTimeout(() => bubble.remove(), 650);
}

function playSong(file, li) {
  // kalau lagu yang diklik sama dengan yang sedang main, pause/play toggle
  const currentSrc = bgm.getAttribute("src") || "";
  const isSame = currentSrc.endsWith(file);

  if (isSame && !bgm.paused) {
    bgm.pause();
    musicToggle.classList.remove("playing");
  } else {
    bgm.src = file;
    bgm.currentTime = 0;
    bgm.volume = 0.5;
    bgm.play()
      .then(() => musicToggle.classList.add("playing"))
      .catch(() => {});
  }

  // highlight lagu yang aktif di list
  document.querySelectorAll("#songList li").forEach((el) => el.classList.remove("active"));
  if (li) li.classList.add("active");
}

/* Musik mulai saat pertama kali pengguna menyentuh layar (pakai lagu default di <audio>) */
document.addEventListener("click", () => {
  if (bgm.paused) {
    tryPlayMusic();
  }
}, { once: true });

musicToggle.addEventListener("click", () => {
  if (bgm.paused) {
    bgm.play()
      .then(() => musicToggle.classList.add("playing"))
      .catch(() => {});
  } else {
    bgm.pause();
    musicToggle.classList.remove("playing");
  }
});

/* ---------- render playlist & klik untuk ganti lagu ---------- */
const songList = document.getElementById("songList");
CONFIG.songs.forEach((s, i) => {
  const li = document.createElement("li");
  li.classList.add("sp-song-item");
  li.innerHTML =
    `<span class="sp-num">${i + 1}</span>` +
    `<span><span class="sp-song">${s.song}</span><br/><span class="sp-artist">${s.artist}</span></span>` +
    `<span class="sp-time">${s.time || ""}</span>`;
  li.addEventListener("click", (e) => {
    spawnBubble(li, e);
    playSong(s.file, li);
  });
  songList.appendChild(li);
});

/* ---------- screen navigation ---------- */
const screens = document.querySelectorAll(".screen");
let letterTyped = false;

function showScreen(id) {
  screens.forEach((s) => {
    s.classList.toggle("active", s.dataset.screen === id);
  });
  spawnHearts(8);

  if (id === "letter") typeLetter();
  if (id === "gate") resetPin();
}

document.querySelectorAll("[data-go]").forEach((btn) => {
  btn.addEventListener("click", () => showScreen(btn.dataset.go));
});

/* ---------- password keypad ---------- */
const pinDots = document.getElementById("pinDots");
const keypad = document.getElementById("keypad");
let pin = "";

function renderPin() {
  pinDots.querySelectorAll("span").forEach((d, i) => {
    d.classList.toggle("filled", i < pin.length);
  });
}
function resetPin() {
  pin = "";
  renderPin();
}

keypad.addEventListener("click", (e) => {
  const btn = e.target.closest("button");
  if (!btn) return;
  const key = btn.dataset.key;

  if (key === "del") {
    pin = pin.slice(0, -1);
  } else if (pin.length < 6) {
    pin += key;
  }
  renderPin();

  if (pin.length === 6) {
    setTimeout(checkPin, 180);
  }
});

function checkPin() {
  if (pin === CONFIG.password) {
    spawnHearts(20);
    showScreen("intro");
  } else {
    pinDots.classList.add("shake");
    setTimeout(() => {
      pinDots.classList.remove("shake");
      resetPin();
    }, 500);
  }
}

/* ---------- "noo" button runs away ---------- */
const nooBtn = document.getElementById("nooBtn");
let dodges = 0;
function dodge() {
  dodges++;
  const dx = (Math.random() - 0.5) * 180;
  const dy = (Math.random() - 0.5) * 120;
  nooBtn.style.transform = `translate(${dx}px, ${dy}px) rotate(${dx / 12}deg)`;
}
nooBtn.addEventListener("mouseenter", dodge);
nooBtn.addEventListener("touchstart", (e) => {
  // di mobile: 2x sentuh pertama kabur, lalu baru ke layar marah
  if (dodges < 2) { e.preventDefault(); dodge(); }
});

/* ---------- typing letter ---------- */
const letterEl = document.getElementById("letterText");
function typeLetter() {
  if (letterTyped) return;
  letterTyped = true;
  const text = CONFIG.letter;
  letterEl.textContent = "";
  const cursor = document.createElement("span");
  cursor.className = "cursor";
  letterEl.after(cursor);

  let i = 0;
  (function step() {
    if (i <= text.length) {
      letterEl.textContent = text.slice(0, i);
      i++;
      setTimeout(step, 28);
    } else {
      cursor.remove();
      spawnHearts(24);
    }
  })();
}

/* ---------- floating hearts ---------- */
const heartsBg = document.getElementById("heartsBg");
const HEART_EMOJI = ["💙", "🩵", "🤍", "💛", "⭐"];

function spawnHearts(count) {
  for (let n = 0; n < count; n++) {
    const h = document.createElement("span");
    h.className = "fh";
    h.textContent = HEART_EMOJI[(Math.random() * HEART_EMOJI.length) | 0];
    h.style.left = Math.random() * 100 + "%";
    h.style.bottom = "-30px";
    h.style.fontSize = 16 + Math.random() * 18 + "px";
    h.style.animationDuration = 4 + Math.random() * 4 + "s";
    heartsBg.appendChild(h);
    setTimeout(() => h.remove(), 8500);
  }
}

/* ambient hearts */
setInterval(() => spawnHearts(2), 2200);
spawnHearts(6);
