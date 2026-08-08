/* ============================================
   PREMIUM BIRTHDAY CELEBRATION — SCRIPT
   ============================================ */

const birthdayConfig = {
  herName: "Astha",
  yourName: "Pratyush",
  birthday: "2026-08-09",
  music: "assets/music/birthday-music.mp3",
  instagram: "https://www.instagram.com/asthasai_mohanty/",
  mainWebsite: "https://github.com/pratyushswain01/Happy_birthday/"
};

const galleryPhotos = [
  "assets/images/photo1.jpg",
  "assets/images/photo2.jpg",
  "assets/images/photo3.jpg",
  "assets/images/photo4.jpg",
  "assets/images/photo5.jpg",
  "assets/images/photo6.jpg",
  "assets/images/photo7.jpg",
  "assets/images/photo8.jpg",
  "assets/images/photo9.jpg",
  "assets/images/photo10.jpg",
  "assets/images/photo11.jpg",
  "assets/images/photo12.jpg"
];

const polaroidCaptions = [
  "That smile.",
  "One of my favorite moments.",
  "Just beautiful.",
  "A moment worth remembering.",
  "Some memories stay.",
  "Pure joy.",
  "This one always makes me smile.",
  "Unforgettable."
];

const memories = [
  {
    date: "A special day",
    title: "The Beginning",
    description: "Where it all started — a moment that still feels warm every time I think about it.",
    photo: "assets/images/photo1.jpg"
  },
  {
    date: "A quiet evening",
    title: "Shared Laughs",
    description: "One of those evenings where time didn't matter and everything felt easy.",
    photo: "assets/images/photo2.jpg"
  },
  {
    date: "Under the lights",
    title: "Little Adventures",
    description: "Exploring, talking, and collecting memories without even trying.",
    photo: "assets/images/photo3.jpg"
  },
  {
    date: "A random Tuesday",
    title: "Everyday Magic",
    description: "Sometimes the ordinary days become the ones you hold closest.",
    photo: "assets/images/photo4.jpg"
  },
  {
    date: "Recently",
    title: "Still Growing",
    description: "Grateful for every chapter so far — and excited for the ones still coming.",
    photo: "assets/images/photo5.jpg"
  }
];

const reasons = [
  {
    icon: "😊",
    title: "Your Smile",
    text: "It lights up everything around you — and somehow makes the whole day better."
  },
  {
    icon: "💛",
    title: "Your Kindness",
    text: "The way you care about people is rare and genuinely beautiful."
  },
  {
    icon: "⚡",
    title: "Your Energy",
    text: "You bring a spark into every room without even realizing it."
  },
  {
    icon: "❤️",
    title: "Your Heart",
    text: "Soft, strong, and full of so much good — it's one of my favorite things about you."
  },
  {
    icon: "✨",
    title: "Your Little Things",
    text: "The tiny habits, the expressions, the way you say certain words — all of it."
  },
  {
    icon: "🌸",
    title: "Simply You",
    text: "No long explanation needed. Just you, exactly as you are."
  }
];

const birthdayMessage = `Hey Astha,

Happy birthday.

I wanted to make something that felt a little more special than just a message — something you could open and feel celebrated in.

You make ordinary days feel warmer. Your smile, your kindness, the way you show up for people — it all stays with me.

I hope this year brings you everything soft and good. More laughter, more calm mornings, more reasons to feel proud of yourself.

You deserve a day (and a year) as lovely as you are.

With love,
Pratyush`;

/* ---------- State ---------- */
let currentLightboxIndex = 0;
let lightboxPhotos = [];
let musicPlaying = false;
let audio = null;
let reducedMotion = false;

/* ---------- Init ---------- */
document.addEventListener("DOMContentLoaded", () => {
  reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  applyConfig();
  buildFloatingDecor();
  buildBalloons();
  buildCakeFrames();
  buildGallery();
  buildPolaroids();
  buildTimeline();
  buildPhotoArt();
  buildIgGrid();
  buildOrbs();
  buildReasons();
  setupMusic();
  setupInteractions();
  setupScrollReveal();
  setupLightbox();
  hideLoader();
});

function applyConfig() {
  const name = birthdayConfig.herName;
  document.getElementById("heroName").textContent = name;
  document.getElementById("cakeName").textContent = name;
  document.getElementById("galleryName").textContent = name;
  document.getElementById("wishName").textContent = name;
  document.getElementById("finalName").textContent = name;
  document.getElementById("finalFrom").textContent = birthdayConfig.yourName;
  document.getElementById("birthdayMessage").textContent = birthdayMessage;

  document.title = `A Little Celebration for ${name} ❤️`;
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.content = `A special birthday celebration made just for ${name}.`;

  const igBtn = document.getElementById("btnInstagram");
  if (igBtn) {
    igBtn.href = birthdayConfig.instagram || "#";
  }

  const backBtn = document.getElementById("btnBack");
  if (backBtn) {
    backBtn.href = birthdayConfig.mainWebsite || "#";
  }
}

function hideLoader() {
  setTimeout(() => {
    const loader = document.getElementById("loader");
    if (loader) loader.classList.add("hide");
  }, 1800);
}

/* ---------- Floating Decor ---------- */
function buildFloatingDecor() {
  if (reducedMotion) return;
  const container = document.getElementById("floatingDecor");
  if (!container) return;

  const items = ["♥", "✦", "❀", "✧", "🌸", "★", "✿"];
  const colors = ["#ff8fab", "#c9b1ff", "#7ec8ff", "#ffb4a2", "#ffe066", "#98e4c8"];

  for (let i = 0; i < 18; i++) {
    const el = document.createElement("span");
    el.className = "float-item";
    el.textContent = items[i % items.length];
    el.style.left = Math.random() * 100 + "%";
    el.style.top = Math.random() * 100 + "%";
    el.style.color = colors[i % colors.length];
    el.style.fontSize = 10 + Math.random() * 12 + "px";
    el.style.animationDuration = 6 + Math.random() * 6 + "s";
    el.style.animationDelay = Math.random() * 4 + "s";
    container.appendChild(el);
  }
}

/* ---------- Balloons ---------- */
function buildBalloons() {
  if (reducedMotion) return;
  const container = document.getElementById("balloons");
  if (!container) return;

  const colors = ["#ff8fab", "#c9b1ff", "#7ec8ff", "#ffe066", "#ffb4a2", "#98e4c8", "#ff8a7a"];

  for (let i = 0; i < 8; i++) {
    const b = document.createElement("div");
    b.className = "balloon";
    const color = colors[i % colors.length];
    b.style.background = `radial-gradient(circle at 30% 25%, #fff, ${color})`;
    b.style.borderTopColor = color;
    b.style.left = 5 + Math.random() * 90 + "%";
    b.style.animationDuration = 12 + Math.random() * 10 + "s";
    b.style.animationDelay = Math.random() * 8 + "s";
    b.style.width = 28 + Math.random() * 16 + "px";
    b.style.height = 38 + Math.random() * 16 + "px";
    container.appendChild(b);
  }
}

/* ---------- Cake Photo Frames ---------- */
function buildCakeFrames() {
  const container = document.getElementById("cakePhotoFrames");
  if (!container) return;

  const positions = [
    { top: "8%", left: "5%", rot: -12 },
    { top: "12%", right: "6%", rot: 10 },
    { top: "55%", left: "2%", rot: -8 },
    { top: "50%", right: "3%", rot: 14 },
    { top: "78%", left: "12%", rot: 6 },
    { top: "75%", right: "10%", rot: -10 }
  ];

  positions.forEach((pos, i) => {
    const frame = document.createElement("div");
    frame.className = "cake-photo-frame";
    frame.style.setProperty("--rot", pos.rot + "deg");
    if (pos.top) frame.style.top = pos.top;
    if (pos.left) frame.style.left = pos.left;
    if (pos.right) frame.style.right = pos.right;
    frame.style.animationDelay = i * 0.4 + "s";

    const src = galleryPhotos[i % galleryPhotos.length];
    frame.appendChild(createImage(src, `Memory ${i + 1}`));
    container.appendChild(frame);
  });
}

/* ---------- Gallery ---------- */
function buildGallery() {
  const container = document.getElementById("masonryGallery");
  if (!container) return;

  lightboxPhotos = [...galleryPhotos];

  galleryPhotos.forEach((src, i) => {
    const item = document.createElement("div");
    item.className = "gallery-item reveal";
    item.setAttribute("role", "button");
    item.setAttribute("tabindex", "0");
    item.setAttribute("aria-label", `View photo ${i + 1}`);

    item.appendChild(createImage(src, `Photo ${i + 1}`));

    const caption = document.createElement("span");
    caption.className = "caption";
    caption.textContent = polaroidCaptions[i % polaroidCaptions.length];
    item.appendChild(caption);

    item.addEventListener("click", () => openLightbox(i));
    item.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openLightbox(i);
      }
    });

    container.appendChild(item);
  });
}

/* ---------- Polaroids ---------- */
function buildPolaroids() {
  const container = document.getElementById("polaroidWall");
  if (!container) return;

  const count = Math.min(8, galleryPhotos.length);
  for (let i = 0; i < count; i++) {
    const card = document.createElement("div");
    card.className = "polaroid reveal";
    const rot = (Math.random() * 14 - 7).toFixed(1);
    card.style.transform = `rotate(${rot}deg)`;

    card.appendChild(createImage(galleryPhotos[i], `Polaroid ${i + 1}`));

    const cap = document.createElement("div");
    cap.className = "pol-caption";
    cap.textContent = polaroidCaptions[i % polaroidCaptions.length];
    card.appendChild(cap);

    card.addEventListener("click", () => openLightbox(i));
    container.appendChild(card);
  }
}

/* ---------- Timeline ---------- */
function buildTimeline() {
  const container = document.getElementById("memoryTimeline");
  if (!container) return;

  memories.forEach((m, i) => {
    const card = document.createElement("div");
    card.className = "memory-card";

    const date = document.createElement("div");
    date.className = "memory-date";
    date.textContent = m.date;
    card.appendChild(date);

    const title = document.createElement("h3");
    title.className = "memory-title";
    title.textContent = m.title;
    card.appendChild(title);

    const desc = document.createElement("p");
    desc.className = "memory-desc";
    desc.textContent = m.description;
    card.appendChild(desc);

    if (m.photo) {
      const img = createImage(m.photo, m.title);
      img.className = "memory-photo";
      card.appendChild(img);
    }

    container.appendChild(card);
  });
}

/* ---------- Photo Art ---------- */
function buildPhotoArt() {
  const heart = document.getElementById("heartShape");
  const circle = document.getElementById("circleShape");
  if (!heart || !circle) return;

  // Heart-ish positions (approximate)
  const heartPos = [
    { x: 50, y: 18 },
    { x: 30, y: 10 },
    { x: 70, y: 10 },
    { x: 18, y: 28 },
    { x: 82, y: 28 },
    { x: 22, y: 50 },
    { x: 78, y: 50 },
    { x: 35, y: 68 },
    { x: 65, y: 68 },
    { x: 50, y: 85 }
  ];

  heartPos.forEach((p, i) => {
    const el = document.createElement("div");
    el.className = "art-photo";
    el.style.left = p.x + "%";
    el.style.top = p.y + "%";
    el.style.transform = "translate(-50%, -50%)";
    el.appendChild(createImage(galleryPhotos[i % galleryPhotos.length], "Art photo"));
    heart.appendChild(el);
  });

  // Circle
  const count = 8;
  for (let i = 0; i < count; i++) {
    const angle = (i / count) * Math.PI * 2 - Math.PI / 2;
    const r = 38;
    const x = 50 + r * Math.cos(angle);
    const y = 50 + r * Math.sin(angle);
    const el = document.createElement("div");
    el.className = "art-photo";
    el.style.left = x + "%";
    el.style.top = y + "%";
    el.style.transform = "translate(-50%, -50%)";
    el.appendChild(createImage(galleryPhotos[(i + 3) % galleryPhotos.length], "Art photo"));
    circle.appendChild(el);
  }
}

/* ---------- IG Grid ---------- */
function buildIgGrid() {
  const container = document.getElementById("igGrid");
  if (!container) return;

  for (let i = 0; i < 9; i++) {
    const item = document.createElement("div");
    item.className = "ig-item";
    item.appendChild(createImage(galleryPhotos[i % galleryPhotos.length], `Grid photo ${i + 1}`));
    item.addEventListener("click", () => openLightbox(i % galleryPhotos.length));
    container.appendChild(item);
  }
}

/* ---------- Orbs ---------- */
function buildOrbs() {
  const container = document.getElementById("orbsContainer");
  if (!container) return;

  for (let i = 0; i < 5; i++) {
    const orb = document.createElement("div");
    orb.className = "photo-orb";
    orb.appendChild(createImage(galleryPhotos[i % galleryPhotos.length], `Orb ${i + 1}`));
    container.appendChild(orb);
  }
}

/* ---------- Reasons ---------- */
function buildReasons() {
  const container = document.getElementById("reasonsGrid");
  if (!container) return;

  reasons.forEach((r) => {
    const card = document.createElement("div");
    card.className = "reason-card reveal";

    const icon = document.createElement("div");
    icon.className = "reason-icon";
    icon.textContent = r.icon;
    card.appendChild(icon);

    const title = document.createElement("h3");
    title.className = "reason-title";
    title.textContent = r.title;
    card.appendChild(title);

    const text = document.createElement("p");
    text.className = "reason-text";
    text.textContent = r.text;
    card.appendChild(text);

    container.appendChild(card);
  });
}

/* ---------- Image Helper with graceful fallback ---------- */
function createImage(src, alt) {
  const img = document.createElement("img");
  img.alt = alt || "Birthday memory";
  img.loading = "lazy";
  img.decoding = "async";

  img.onerror = function () {
    this.onerror = null;
    this.style.display = "none";
    const placeholder = document.createElement("div");
    placeholder.className = "img-placeholder";
    placeholder.textContent = "♥";
    placeholder.setAttribute("aria-hidden", "true");
    if (this.parentNode) {
      this.parentNode.appendChild(placeholder);
    }
  };

  img.src = src;
  return img;
}

/* ---------- Music ---------- */
function setupMusic() {
  audio = new Audio(birthdayConfig.music);
  audio.loop = true;
  audio.volume = 0.6;

  const toggle = document.getElementById("musicToggle");
  const volume = document.getElementById("volumeSlider");
  const playIcon = toggle.querySelector(".icon-play");
  const pauseIcon = toggle.querySelector(".icon-pause");

  toggle.addEventListener("click", () => {
    if (musicPlaying) {
      audio.pause();
      musicPlaying = false;
      playIcon.style.display = "";
      pauseIcon.style.display = "none";
      toggle.setAttribute("aria-label", "Play music");
    } else {
      audio.play().catch(() => {});
      musicPlaying = true;
      playIcon.style.display = "none";
      pauseIcon.style.display = "";
      toggle.setAttribute("aria-label", "Pause music");
    }
  });

  volume.addEventListener("input", () => {
    audio.volume = parseFloat(volume.value);
  });
}

/* ---------- Interactions ---------- */
function setupInteractions() {
  // Celebrate button
  const btnCelebrate = document.getElementById("btnCelebrate");
  if (btnCelebrate) {
    btnCelebrate.addEventListener("click", () => {
      celebrate(80);
      showCelebrationOverlay();
      // try start music on first interaction
      if (audio && !musicPlaying) {
        audio.play().then(() => {
          musicPlaying = true;
          const toggle = document.getElementById("musicToggle");
          if (toggle) {
            toggle.querySelector(".icon-play").style.display = "none";
            toggle.querySelector(".icon-pause").style.display = "";
          }
        }).catch(() => {});
      }
    });
  }

  // Wish / Candles
  const btnWish = document.getElementById("btnWish");
  if (btnWish) {
    btnWish.addEventListener("click", () => {
      blowCandles();
    });
  }

  // Final surprise
  const btnOpen = document.getElementById("btnOpen");
  if (btnOpen) {
    btnOpen.addEventListener("click", () => {
      celebrate(100);
      const reveal = document.getElementById("finalReveal");
      if (reveal) {
        reveal.hidden = false;
        requestAnimationFrame(() => reveal.classList.add("show"));
      }
      btnOpen.style.display = "none";
    });
  }

  // Replay
  const btnReplay = document.getElementById("btnReplay");
  if (btnReplay) {
    btnReplay.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
}

function showCelebrationOverlay() {
  const overlay = document.getElementById("celebrationOverlay");
  if (!overlay) return;
  overlay.classList.add("active");
  overlay.setAttribute("aria-hidden", "false");

  setTimeout(() => {
    overlay.classList.remove("active");
    overlay.setAttribute("aria-hidden", "true");
    // scroll to cake
    const cake = document.getElementById("cakeSection");
    if (cake) cake.scrollIntoView({ behavior: "smooth" });
  }, 3200);
}

function blowCandles() {
  const candles = document.querySelectorAll(".candle .flame");
  const smokes = document.querySelectorAll(".candle .smoke");
  const btn = document.getElementById("btnWish");
  const prompt = document.querySelector(".wish-prompt");

  candles.forEach((f, i) => {
    setTimeout(() => {
      f.classList.add("out");
      if (smokes[i]) {
        smokes[i].classList.add("active");
      }
    }, i * 180);
  });

  if (btn) btn.style.display = "none";
  if (prompt) prompt.style.opacity = "0.4";

  setTimeout(() => {
    celebrate(120);
    // soft star background effect via confetti stars already included

    const result = document.getElementById("wishResult");
    if (result) {
      result.hidden = false;
      requestAnimationFrame(() => result.classList.add("show"));
    }
  }, candles.length * 180 + 600);
}

/* ---------- Confetti Engine ---------- */
function celebrate(count = 60) {
  if (reducedMotion) return;

  const canvas = document.getElementById("confettiCanvas");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const particles = [];
  const colors = ["#ff8fab", "#c9b1ff", "#7ec8ff", "#ffe066", "#ffb4a2", "#98e4c8", "#ff8a7a", "#f0c75e", "#ff6b9d"];
  const shapes = ["rect", "circle", "heart", "star"];

  const n = Math.min(count, 140);

  for (let i = 0; i < n; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: -20 - Math.random() * 80,
      w: 6 + Math.random() * 8,
      h: 4 + Math.random() * 6,
      color: colors[Math.floor(Math.random() * colors.length)],
      shape: shapes[Math.floor(Math.random() * shapes.length)],
      vx: (Math.random() - 0.5) * 6,
      vy: 2 + Math.random() * 4,
      rot: Math.random() * 360,
      vr: (Math.random() - 0.5) * 10,
      life: 1,
      decay: 0.004 + Math.random() * 0.006
    });
  }

  let animId;

  function drawHeart(ctx, x, y, size) {
    ctx.beginPath();
    ctx.moveTo(x, y + size * 0.3);
    ctx.bezierCurveTo(x, y, x - size / 2, y, x - size / 2, y + size * 0.3);
    ctx.bezierCurveTo(x - size / 2, y + size * 0.7, x, y + size * 0.9, x, y + size);
    ctx.bezierCurveTo(x, y + size * 0.9, x + size / 2, y + size * 0.7, x + size / 2, y + size * 0.3);
    ctx.bezierCurveTo(x + size / 2, y, x, y, x, y + size * 0.3);
    ctx.fill();
  }

  function drawStar(ctx, x, y, r) {
    ctx.beginPath();
    for (let i = 0; i < 5; i++) {
      const a = (i * 4 * Math.PI) / 5 - Math.PI / 2;
      const px = x + r * Math.cos(a);
      const py = y + r * Math.sin(a);
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
  }

  function frame() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    let alive = false;

    particles.forEach((p) => {
      if (p.life <= 0) return;
      alive = true;
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.06;
      p.rot += p.vr;
      p.life -= p.decay;

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rot * Math.PI) / 180);
      ctx.globalAlpha = Math.max(0, p.life);
      ctx.fillStyle = p.color;

      if (p.shape === "circle") {
        ctx.beginPath();
        ctx.arc(0, 0, p.w / 2, 0, Math.PI * 2);
        ctx.fill();
      } else if (p.shape === "heart") {
        drawHeart(ctx, 0, -p.w / 2, p.w);
      } else if (p.shape === "star") {
        drawStar(ctx, 0, 0, p.w / 2);
      } else {
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      }

      ctx.restore();
    });

    if (alive) {
      animId = requestAnimationFrame(frame);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }

  if (animId) cancelAnimationFrame(animId);
  frame();
}

/* ---------- Lightbox ---------- */
function setupLightbox() {
  const lb = document.getElementById("lightbox");
  const close = document.getElementById("lbClose");
  const prev = document.getElementById("lbPrev");
  const next = document.getElementById("lbNext");

  if (close) close.addEventListener("click", closeLightbox);
  if (prev) prev.addEventListener("click", () => navigateLightbox(-1));
  if (next) next.addEventListener("click", () => navigateLightbox(1));

  if (lb) {
    lb.addEventListener("click", (e) => {
      if (e.target === lb) closeLightbox();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (!lb || !lb.classList.contains("active")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") navigateLightbox(-1);
    if (e.key === "ArrowRight") navigateLightbox(1);
  });

  // basic swipe
  let touchStartX = 0;
  if (lb) {
    lb.addEventListener("touchstart", (e) => {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });
    lb.addEventListener("touchend", (e) => {
      const dx = e.changedTouches[0].screenX - touchStartX;
      if (Math.abs(dx) > 50) {
        navigateLightbox(dx > 0 ? -1 : 1);
      }
    }, { passive: true });
  }
}

function openLightbox(index) {
  currentLightboxIndex = index;
  const lb = document.getElementById("lightbox");
  const img = document.getElementById("lbImage");
  const caption = document.getElementById("lbCaption");

  if (!lb || !img) return;

  const src = lightboxPhotos[index];
  img.src = src;
  img.alt = `Photo ${index + 1}`;
  if (caption) caption.textContent = polaroidCaptions[index % polaroidCaptions.length];

  lb.hidden = false;
  requestAnimationFrame(() => lb.classList.add("active"));
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  const lb = document.getElementById("lightbox");
  if (!lb) return;
  lb.classList.remove("active");
  setTimeout(() => {
    lb.hidden = true;
    document.body.style.overflow = "";
  }, 350);
}

function navigateLightbox(dir) {
  if (!lightboxPhotos.length) return;
  currentLightboxIndex = (currentLightboxIndex + dir + lightboxPhotos.length) % lightboxPhotos.length;
  const img = document.getElementById("lbImage");
  const caption = document.getElementById("lbCaption");
  if (img) {
    img.src = lightboxPhotos[currentLightboxIndex];
    img.alt = `Photo ${currentLightboxIndex + 1}`;
  }
  if (caption) {
    caption.textContent = polaroidCaptions[currentLightboxIndex % polaroidCaptions.length];
  }
}

/* ---------- Scroll Reveal ---------- */
function setupScrollReveal() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );

  document.querySelectorAll(".reveal, .memory-card").forEach((el) => {
    observer.observe(el);
  });
}

/* ---------- Resize confetti canvas ---------- */
window.addEventListener("resize", () => {
  const canvas = document.getElementById("confettiCanvas");
  if (canvas) {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
});
