const categories = [
  { name: "DJs", slug: "dj", glyph: "♫", tone: "#4b332a", image: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=900&q=85" },
  { name: "Bands", slug: "band", glyph: "♪", tone: "#526044", image: "https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=900&q=85" },
  { name: "Singers", slug: "singer", glyph: "◉", tone: "#34424b", image: "https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=900&q=85" },
  { name: "Comedians", slug: "comedian", glyph: "✳", tone: "#674338", image: "https://images.unsplash.com/photo-1527224857830-43a7acc85260?auto=format&fit=crop&w=900&q=85" },
  { name: "Magicians", slug: "magician", glyph: "✦", tone: "#2d344d", image: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=900&q=85" },
  { name: "Speakers", slug: "speaker", glyph: "↗", tone: "#526259", image: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=900&q=85" },
  { name: "Children's Entertainers", slug: "children-entertainer", glyph: "✳", tone: "#817047", image: "https://images.unsplash.com/photo-1531058020387-3be344556be6?auto=format&fit=crop&w=900&q=85" },
  { name: "Circus Performers", slug: "circus-performer", glyph: "✹", tone: "#5a2f33", image: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=900&q=85" }
];

const talent = [
  ["Calvin Harris", "DJs", "Scotland, United Kingdom", "#dad6cf", "TOP DJ", "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=85"],
  ["David Guetta", "DJs", "Paris, France", "#c8c4bc", "POPULAR", "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=900&q=85"],
  ["Tiësto", "DJs", "Breda, Netherlands", "#d5c7b7", "", "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=85"],
  ["Marshmello", "DJs", "Pennsylvania, United States", "#bfc9c7", "", "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=900&q=85"],
  ["Deadmau5", "DJs", "Ontario, Canada", "#bdb9b2", "", "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=85"],
  ["Coldplay", "Bands", "London, United Kingdom", "#b6b8b1", "IN DEMAND", "https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=900&q=85"],
  ["Maroon 5", "Bands", "California, United States", "#c9b3a5", "", "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=900&q=85"],
  ["Spiegelworld", "Circus Performers", "Nevada, United States", "#b9b8a8", "", "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=900&q=85"]
];

const testimonials = [
  {
    text: "Sample 6 made it incredibly easy to find and book a DJ for our wedding. The whole process was smooth, and our DJ was absolutely amazing. Highly recommend!",
    name: "Emily R.",
    event: "Wedding Reception",
    initial: "E",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1000&q=85"
  },
  {
    text: "From the first quote to the last song, everything felt effortless. We found the perfect band and our guests are still talking about the night.",
    name: "Marcus T.",
    event: "Company Celebration",
    initial: "M",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=1000&q=85"
  },
  {
    text: "A brilliant experience from start to finish. The comedian was a huge hit and the booking team made everything so easy.",
    name: "Sophie L.",
    event: "Milestone Birthday",
    initial: "S",
    image: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=1000&q=85"
  }
];

const CATEGORY_PAGES = 7;
let categoryPage = 0;
let testimonialIndex = 0;
let toastTimer;
let previousFocus = null;

const categoryGrid = document.querySelector("#category-grid");
const categoryDots = document.querySelector("#category-dots");
const talentGrid = document.querySelector("#talent-grid");
const quoteModal = document.querySelector("#quote-modal");

function drawCategories() {
  const visibleCategories = Array.from(
    { length: 4 },
    (_, index) => categories[(categoryPage + index) % categories.length]
  );

  categoryGrid.innerHTML = visibleCategories.map(category => `
    <a class="category-card" href="#featured" data-search="${category.name}">
      <div
        class="category-image"
        style="--tone:${category.tone};--photo:url('${category.image}')"
        data-glyph="${category.glyph}"
      ></div>
      <div class="category-meta">
        <div><h3>${category.name}</h3><p>Browse &amp; book</p></div>
        <span aria-hidden="true">↗</span>
      </div>
    </a>
  `).join("");

  categoryDots.innerHTML = Array.from({ length: CATEGORY_PAGES }, (_, index) => `
    <button
      type="button"
      aria-label="Category slide ${index + 1}"
      aria-current="${index === categoryPage}"
      data-category-page="${index}"
    ></button>
  `).join("");

  document.querySelector("#category-count").textContent =
    `${String(categoryPage + 1).padStart(2, "0")} / ${CATEGORY_PAGES}`;
}

function drawTalent() {
  talentGrid.innerHTML = talent.map(([name, category, location, color, badge, image]) => `
    <a class="talent-card" href="#quote-modal" data-talent="${name}">
      <div
        class="talent-art"
        style="--talent-bg:${color};--talent-photo:url('${image}')"
      >
        ${badge ? `<span class="badge">${badge}</span>` : ""}
      </div>
      <div class="talent-info">
        <h3>${name}</h3>
        <p>${category} · ${location}</p>
        <small>Price on request</small>
      </div>
    </a>
  `).join("");
}

function drawTestimonial() {
  const item = testimonials[testimonialIndex];
  const image = document.querySelector("#quote-image");

  image.classList.add("is-changing");
  image.onload = () => image.classList.remove("is-changing");
  image.onerror = () => image.classList.remove("is-changing");

  window.setTimeout(() => {
    image.src = item.image;
    image.alt = `Generic photo accompanying ${item.name}'s ${item.event} testimonial`;
  }, 150);

  document.querySelector("#quote-text").textContent = `“${item.text}”`;
  document.querySelector("#author-name").textContent = item.name;
  document.querySelector("#author-event").textContent = item.event;
  document.querySelector("#author-avatar").textContent = item.initial;

  document.querySelector("#testimonial-dots").innerHTML =
    testimonials.map((_, index) => `
      <button
        type="button"
        aria-label="Testimonial ${index + 1}"
        aria-current="${index === testimonialIndex}"
        data-testimonial="${index}"
      ></button>
    `).join("");
}

function changeTestimonial(step) {
  testimonialIndex =
    (testimonialIndex + step + testimonials.length) % testimonials.length;
  drawTestimonial();
}

function openQuote() {
  previousFocus = document.activeElement;
  quoteModal.classList.add("is-open");
  quoteModal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  quoteModal.querySelector("select").focus();
}

function closeQuote() {
  quoteModal.classList.remove("is-open");
  quoteModal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  if (previousFocus instanceof HTMLElement) previousFocus.focus();
}

drawCategories();
drawTalent();
drawTestimonial();

document.addEventListener("click", event => {
  const categoryPageButton = event.target.closest("[data-category-page]");
  if (categoryPageButton) {
    categoryPage = Number(categoryPageButton.dataset.categoryPage);
    drawCategories();
  }

  const slideButton = event.target.closest("[data-slide-step]");
  if (slideButton) {
    categoryPage =
      (categoryPage + Number(slideButton.dataset.slideStep) + CATEGORY_PAGES)
      % CATEGORY_PAGES;
    drawCategories();
  }

  const testimonialButton = event.target.closest("[data-testimonial]");
  if (testimonialButton) {
    testimonialIndex = Number(testimonialButton.dataset.testimonial);
    drawTestimonial();
  }

  const testimonialArrow = event.target.closest("[data-review-step]");
  if (testimonialArrow) {
    changeTestimonial(Number(testimonialArrow.dataset.reviewStep));
  }

  const searchLink = event.target.closest("[data-search]");
  if (searchLink) {
    document.querySelector("#search-input").value = searchLink.dataset.search;
  }

  const menuToggle = event.target.closest(".menu-toggle");
  if (menuToggle) {
    const menu = document.querySelector(".mobile-menu");
    const isOpen = menu.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  }

  if (event.target.closest(".mobile-menu a")) {
    document.querySelector(".mobile-menu").classList.remove("is-open");
    document.querySelector(".menu-toggle").setAttribute("aria-expanded", "false");
  }

  const languageButton = event.target.closest(".language-button");
  if (languageButton) {
    const owner = languageButton.closest(".language-widget")
      || document.querySelector(".site-header");
    const menu = owner.querySelector(".language-menu");
    menu.hidden = !menu.hidden;
    languageButton.setAttribute("aria-expanded", String(!menu.hidden));
  }

  const languageChoice = event.target.closest("[data-language]");
  if (languageChoice) {
    document.querySelectorAll(".language-button span").forEach(label => {
      label.textContent = languageChoice.dataset.language;
    });
    document.querySelectorAll(".language-menu").forEach(menu => {
      menu.hidden = true;
    });
    document.querySelectorAll(".language-button").forEach(button => {
      button.setAttribute("aria-expanded", "false");
    });
  }

  if (event.target.closest("[data-open-quote]")) openQuote();
  if (event.target.closest("[data-close-quote]")) closeQuote();

  const talentCard = event.target.closest("[data-talent]");
  if (talentCard) {
    event.preventDefault();
    openQuote();
    const category = talentCard.querySelector(".talent-info p").textContent.split(" · ")[0];
    quoteModal.querySelector("select").value = category;
  }
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape" && quoteModal.classList.contains("is-open")) {
    closeQuote();
  }
});

document.querySelector("#talent-search").addEventListener("submit", event => {
  event.preventDefault();

  const term = document.querySelector("#search-input").value.trim();
  if (!term) {
    document.querySelector("#search-input").focus();
    return;
  }

  const matchingCategory = categories.findIndex(category =>
    category.name.toLowerCase().includes(term.toLowerCase())
  );

  if (matchingCategory >= 0) {
    categoryPage = Math.min(matchingCategory, CATEGORY_PAGES - 1);
    drawCategories();
    document.querySelector("#categories").scrollIntoView({ behavior: "smooth" });
    return;
  }

  const toast = document.querySelector("#search-toast");
  toast.textContent = `We'll help you find ${term}. Tell us about your event to get started.`;
  toast.classList.add("visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("visible"), 3500);
});

document.querySelector("#quote-form").addEventListener("submit", event => {
  event.preventDefault();
  document.querySelector("#form-success").hidden = false;
  event.currentTarget.hidden = true;
});

if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  window.setInterval(() => changeTestimonial(1), 6000);
}