/* ============================================================
   Folio — Interactive Image Gallery with Filters & Lightbox
   ============================================================ */

const PHOTOS = [
  // Nature (4)
  {
    id: "nature-01",
    title: "Lake Agnes Mirror",
    src: "img/thumbs/nature-01.webp",
    large: "img/large/nature-01.webp",
    alt: "Still alpine waters of Lake Agnes in Banff National Park mirroring jagged granite peaks and dark evergreen forest under a clear blue sky.",
    category: "Nature",
    credit: "Photo by Florian Fuchs",
    license: "CC BY 3.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Lake_Agnes_im_Banff_National_Park.jpg",
  },
  {
    id: "nature-02",
    title: "Dancing Poplars at Dawn",
    src: "img/thumbs/nature-02.webp",
    large: "img/large/nature-02.webp",
    alt: "Warm golden morning sunlight bursting through curved poplar trunks and glowing amber foliage in a peaceful autumn woodland.",
    category: "Nature",
    credit: "Photo by Vitalii Bashkatov",
    license: "CC BY-SA 4.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:%D0%A2%D0%B0%D0%BD%D1%86%D1%8E%D1%8E%D1%87%D1%96_%D1%82%D0%BE%D0%BF%D0%BE%D0%BB%D1%96.jpg",
  },
  {
    id: "nature-03",
    title: "Gullfoss Canyon Mist",
    src: "img/thumbs/nature-03.webp",
    large: "img/large/nature-03.webp",
    alt: "Wide tiered Gullfoss waterfall in Iceland plunging into a rugged rocky canyon while clouds of white spray rise over cliffside trails.",
    category: "Nature",
    credit: "Photo by Diego Delso",
    license: "CC BY-SA 4.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Gullfoss,_Su%C3%B0urland,_Islandia,_2014-08-16,_DD_119.JPG",
  },
  {
    id: "nature-04",
    title: "Dune 45 Ridge, Namib",
    src: "img/thumbs/nature-04.webp",
    large: "img/large/nature-04.webp",
    alt: "Footprints tracing the sunlit apricot ridge of Dune 45 in the Namib Desert, sharply contrasting shadow and deep cobalt sky.",
    category: "Nature",
    credit: "Photo by Daniel Kraft",
    license: "CC BY-SA 3.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Dune_45_View.jpg",
  },

  // City (4)
  {
    id: "city-01",
    title: "Prague Tram at Dusk",
    src: "img/thumbs/city-01.webp",
    large: "img/large/city-01.webp",
    alt: "An illuminated red and silver Škoda 15T tram curving along grassy tracks in Prague beneath a deep violet twilight sky.",
    category: "City",
    credit: "Photo by Honza Groh (Jagro)",
    license: "CC BY-SA 3.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:%C5%A0koda_15T,_smy%C4%8Dka_Radlick%C3%A1.jpg",
  },
  {
    id: "city-02",
    title: "Lower Manhattan Blue Hour",
    src: "img/thumbs/city-02.webp",
    large: "img/large/city-02.webp",
    alt: "The Lower Manhattan skyline glowing at twilight across calm harbor water framed symmetrically by weathered wooden pier pilings.",
    category: "City",
    credit: "Photo by Superbass",
    license: "CC BY-SA 4.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:2024-11-17-Lower_Manhattan-0593.jpg",
  },
  {
    id: "city-03",
    title: "The Oculus Skylight",
    src: "img/thumbs/city-03.webp",
    large: "img/large/city-03.webp",
    alt: "Looking straight up inside the sculptural white steel ribs of the Oculus in New York toward a narrow strip of blue skylight.",
    category: "City",
    credit: "Photo by Rhododendrites",
    license: "CC BY-SA 4.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:One_World_Trade_Center_through_the_Oculus_(91538).jpg",
  },
  {
    id: "city-04",
    title: "Evening in Gion, Kyoto",
    src: "img/thumbs/city-04.webp",
    large: "img/large/city-04.webp",
    alt: "A quiet stone-paved lane in Kyoto's historic Gion district at night lined with warm wooden townhouses, glowing lanterns, and a red postbox.",
    category: "City",
    credit: "Photo by lumoplank",
    license: "CC0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Streets_of_Gion,_Kyoto_-_Gion7708.jpg",
  },

  // Food (4)
  {
    id: "food-01",
    title: "Artisan Sourdough Loaves",
    src: "img/thumbs/food-01.webp",
    large: "img/large/food-01.webp",
    alt: "Freshly baked golden-brown homemade sourdough loaves dusted with flour and nestled snugly in a striped linen towel.",
    category: "Food",
    credit: "Photo by Tomascastelazo",
    license: "CC BY-SA 4.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Home_made_sour_dough_bread.jpg",
  },
  {
    id: "food-02",
    title: "Swedish Cardamom Buns",
    src: "img/thumbs/food-02.webp",
    large: "img/large/food-02.webp",
    alt: "A pile of glossy twisted Swedish cardamom buns glazed with pearl sugar and spices on a checkered terracotta kitchen cloth.",
    category: "Food",
    credit: "Photo by W.carter",
    license: "CC0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Cardamom_buns.jpg",
  },
  {
    id: "food-03",
    title: "Warm Apple Cake",
    src: "img/thumbs/food-03.webp",
    large: "img/large/food-03.webp",
    alt: "A slice of spiced baked apple cake topped with a generous scoop of vanilla ice cream on a white rectangular plate over blue gingham.",
    category: "Food",
    credit: "Photo by W.carter",
    license: "CC0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Apple_cake_with_vanilla_ice_cream_2.jpg",
  },
  {
    id: "food-04",
    title: "Blackberry & Raspberry Tart",
    src: "img/thumbs/food-04.webp",
    large: "img/large/food-04.webp",
    alt: "Close-up of a delicate pastry tart overflowing with plump glossy blackberries and vibrant red raspberries in soft natural light.",
    category: "Food",
    credit: "Photo by lil'bear",
    license: "CC BY 2.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Blackberry_and_raspberry_tart,_September_2006.jpg",
  },
];

const CATEGORIES = ["All", "Nature", "City", "Food"];

// State
let activeCategory = "All";
let shown = PHOTOS.slice();
let currentIndex = 0;
let lastTrigger = null;
let loadToken = 0;

// DOM references
const grid = document.getElementById("grid");
const filterButtons = Array.from(document.querySelectorAll(".filter-btn"));
const resultsStatus = document.getElementById("results-status");

const dialog = document.getElementById("viewer");
const bigImg = document.getElementById("big");
const imageWrap = document.getElementById("lb-image-wrap");
const titleEl = document.getElementById("lightbox-title");
const descEl = document.getElementById("lightbox-desc");
const creditEl = document.getElementById("lightbox-credit");
const categoryEl = document.getElementById("lightbox-category");
const counterEl = document.getElementById("lightbox-counter");
const sourceLink = document.getElementById("lightbox-source");
const liveRegion = document.getElementById("lightbox-live");

const closeBtn = document.getElementById("close-btn");
const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");
const themeToggle = document.getElementById("theme-toggle");
const themeLabel = themeToggle.querySelector(".theme-label");

/* ---------- Category Counts & URL Sync ---------- */

function updateCategoryCounts() {
  CATEGORIES.forEach((cat) => {
    const badge = document.querySelector(`[data-count="${cat}"]`);
    if (!badge) return;
    const count =
      cat === "All"
        ? PHOTOS.length
        : PHOTOS.filter((p) => p.category === cat).length;
    badge.textContent = String(count);
  });
}

function readInitialCategory() {
  const param = new URLSearchParams(window.location.search).get("category");
  if (!param) return "All";
  const match = CATEGORIES.find((c) => c.toLowerCase() === param.toLowerCase());
  return match || "All";
}

function syncCategoryToUrl(category) {
  try {
    const url = new URL(window.location.href);
    if (category === "All") {
      url.searchParams.delete("category");
    } else {
      url.searchParams.set("category", category);
    }
    window.history.replaceState({}, "", url);
  } catch {
    // Ignore on restricted file:// origins
  }
}

/* ---------- Render Gallery Grid ---------- */

function createExpandIcon() {
  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("width", "14");
  svg.setAttribute("height", "14");
  svg.setAttribute("fill", "none");
  svg.setAttribute("stroke", "currentColor");
  svg.setAttribute("stroke-width", "2");
  svg.setAttribute("stroke-linecap", "round");
  svg.setAttribute("stroke-linejoin", "round");
  svg.setAttribute("aria-hidden", "true");

  const path = document.createElementNS(ns, "path");
  path.setAttribute("d", "M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7");
  svg.appendChild(path);
  return svg;
}

function renderGrid() {
  grid.innerHTML = "";
  const fragment = document.createDocumentFragment();

  shown.forEach((photo, index) => {
    const item = document.createElement("li");
    item.className = "gallery-item";
    item.style.setProperty("--enter-delay", `${Math.min(index, 8) * 35}ms`);

    const button = document.createElement("button");
    button.type = "button";
    button.className = "photo-card";
    button.dataset.index = String(index);
    button.dataset.photoId = photo.id;
    button.setAttribute(
      "aria-label",
      `Open ${photo.title} (${photo.category}) in lightbox. ${photo.credit}.`
    );

    const media = document.createElement("span");
    media.className = "card-media";

    const img = document.createElement("img");
    img.src = photo.src;
    img.alt = photo.alt;
    img.loading = "lazy";
    img.decoding = "async";
    img.width = 400;
    img.height = 300;

    const badge = document.createElement("span");
    badge.className = "card-expand-badge";
    badge.setAttribute("aria-hidden", "true");
    badge.appendChild(createExpandIcon());

    media.append(img, badge);

    const meta = document.createElement("span");
    meta.className = "card-meta";

    const textWrap = document.createElement("span");
    textWrap.className = "card-text";

    const titleSpan = document.createElement("span");
    titleSpan.className = "card-title";
    titleSpan.textContent = photo.title;

    const creditSpan = document.createElement("span");
    creditSpan.className = "card-credit";
    creditSpan.textContent = photo.credit;

    textWrap.append(titleSpan, creditSpan);

    const tag = document.createElement("span");
    tag.className = "card-tag";
    tag.textContent = photo.category;

    meta.append(textWrap, tag);

    button.append(media, meta);
    button.addEventListener("click", () => openLightbox(index, button));

    item.appendChild(button);
    fragment.appendChild(item);
  });

  grid.appendChild(fragment);

  const count = shown.length;
  const noun = count === 1 ? "photograph" : "photographs";
  resultsStatus.textContent =
    activeCategory === "All"
      ? `Showing ${count} ${noun}`
      : `Showing ${count} ${noun} in ${activeCategory}`;
}

/* ---------- Filtering ---------- */

function setFilter(category, { updateUrl = true } = {}) {
  activeCategory = category;
  shown =
    category === "All"
      ? PHOTOS.slice()
      : PHOTOS.filter((p) => p.category === category);

  filterButtons.forEach((btn) => {
    const isActive = btn.dataset.category === category;
    btn.setAttribute("aria-pressed", String(isActive));
  });

  if (updateUrl) {
    syncCategoryToUrl(category);
  }

  renderGrid();
}

/* ---------- Lightbox (<dialog>) ---------- */

function formatCounter(idx, total) {
  const pad = (n) => String(n).padStart(2, "0");
  return `${pad(idx + 1)} / ${pad(total)}`;
}

function preloadNeighbors(idx) {
  if (shown.length < 2) return;
  const nextIdx = (idx + 1) % shown.length;
  const prevIdx = (idx - 1 + shown.length) % shown.length;
  [nextIdx, prevIdx].forEach((n) => {
    const pre = new Image();
    pre.src = shown[n].large;
  });
}

function updateLightboxSlide(idx) {
  if (!shown.length) return;
  currentIndex = ((idx % shown.length) + shown.length) % shown.length;
  const photo = shown[currentIndex];
  const token = ++loadToken;

  counterEl.textContent = formatCounter(currentIndex, shown.length);
  categoryEl.textContent = photo.category;
  titleEl.textContent = photo.title;
  descEl.textContent = photo.alt;
  creditEl.textContent = `${photo.credit} · ${photo.license}`;
  sourceLink.href = photo.sourceUrl;

  const isSameSrc = bigImg.getAttribute("src") === photo.large && bigImg.complete;
  if (!isSameSrc) {
    imageWrap.classList.add("is-loading");
    const loader = new Image();
    loader.onload = () => {
      if (token !== loadToken) return;
      bigImg.src = photo.large;
      bigImg.alt = photo.alt;
      imageWrap.classList.remove("is-loading");
    };
    loader.onerror = () => {
      if (token !== loadToken) return;
      bigImg.src = photo.src;
      bigImg.alt = photo.alt;
      imageWrap.classList.remove("is-loading");
    };
    loader.src = photo.large;
  } else {
    bigImg.alt = photo.alt;
    imageWrap.classList.remove("is-loading");
  }

  liveRegion.textContent =
    `Photo ${currentIndex + 1} of ${shown.length}: ${photo.title}. ` +
    `${photo.alt} ${photo.credit}, ${photo.license}.`;

  const hasMultiple = shown.length > 1;
  prevBtn.hidden = !hasMultiple;
  nextBtn.hidden = !hasMultiple;

  preloadNeighbors(currentIndex);
}

function openLightbox(index, triggerEl = null) {
  lastTrigger = triggerEl || document.activeElement;
  updateLightboxSlide(index);
  document.body.classList.add("lightbox-open");

  if (!dialog.open) {
    dialog.showModal();
  }
}

function closeLightbox() {
  if (dialog.open) {
    dialog.close();
  }
}

function restoreFocus() {
  document.body.classList.remove("lightbox-open");

  // Prefer returning focus to the thumbnail of the photo currently shown,
  // falling back to the button that initially opened the lightbox.
  const activePhoto = shown[currentIndex];
  const matchingBtn = activePhoto
    ? grid.querySelector(`.photo-card[data-photo-id="${activePhoto.id}"]`)
    : null;

  const target = matchingBtn || lastTrigger;
  if (target && typeof target.focus === "function" && document.contains(target)) {
    target.focus({ preventScroll: false });
  }
  lastTrigger = null;
}

/* ---------- Theme Toggle ---------- */

function applyTheme(theme) {
  const isDark = theme === "dark";
  document.documentElement.setAttribute("data-theme", isDark ? "dark" : "light");
  themeToggle.setAttribute("aria-pressed", String(isDark));
  themeToggle.setAttribute(
    "aria-label",
    isDark ? "Switch to light theme" : "Switch to dark theme"
  );
  themeLabel.textContent = isDark ? "Light" : "Dark";
}

function initTheme() {
  const current =
    document.documentElement.getAttribute("data-theme") === "dark"
      ? "dark"
      : "light";
  applyTheme(current);

  themeToggle.addEventListener("click", () => {
    const next =
      document.documentElement.getAttribute("data-theme") === "dark"
        ? "light"
        : "dark";
    applyTheme(next);
    try {
      localStorage.setItem("folio-theme", next);
    } catch {
      // Ignore storage errors
    }
  });
}

/* ---------- Event Wiring ---------- */

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    setFilter(btn.dataset.category);
  });
});

closeBtn.addEventListener("click", closeLightbox);
prevBtn.addEventListener("click", () => updateLightboxSlide(currentIndex - 1));
nextBtn.addEventListener("click", () => updateLightboxSlide(currentIndex + 1));

// Restore focus and scroll lock whenever the dialog closes (button, Escape, or backdrop)
dialog.addEventListener("close", restoreFocus);

// Close when clicking the backdrop area outside the image / controls
dialog.addEventListener("click", (event) => {
  if (event.target === dialog || event.target.classList.contains("lb-shell") || event.target.classList.contains("lb-stage")) {
    closeLightbox();
  }
});

// Keyboard navigation while lightbox is open
document.addEventListener("keydown", (event) => {
  if (!dialog.open) return;

  switch (event.key) {
    case "ArrowRight":
      event.preventDefault();
      updateLightboxSlide(currentIndex + 1);
      break;
    case "ArrowLeft":
      event.preventDefault();
      updateLightboxSlide(currentIndex - 1);
      break;
    case "Home":
      event.preventDefault();
      updateLightboxSlide(0);
      break;
    case "End":
      event.preventDefault();
      updateLightboxSlide(shown.length - 1);
      break;
    default:
      break;
  }
});

// Touch swipe support on mobile devices inside the lightbox stage
let touchStartX = 0;
let touchStartY = 0;

imageWrap.addEventListener(
  "touchstart",
  (event) => {
    if (event.touches.length !== 1) return;
    touchStartX = event.touches[0].clientX;
    touchStartY = event.touches[0].clientY;
  },
  { passive: true }
);

imageWrap.addEventListener(
  "touchend",
  (event) => {
    if (event.changedTouches.length !== 1) return;
    const dx = event.changedTouches[0].clientX - touchStartX;
    const dy = event.changedTouches[0].clientY - touchStartY;
    if (Math.abs(dx) >= 48 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      updateLightboxSlide(dx < 0 ? currentIndex + 1 : currentIndex - 1);
    }
  },
  { passive: true }
);

/* ---------- Boot ---------- */

initTheme();
updateCategoryCounts();
setFilter(readInitialCategory(), { updateUrl: false });
