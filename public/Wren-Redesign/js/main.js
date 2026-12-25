const offers = [
  {
    title: "Fitted kitchens",
    text: "Save up to 60% on selected units with our multi-buy offer. Explore styles, colours and finishes.",
    cta: "Explore kitchens",
    href: "#explorer",
    image: "assets/hero-fitted-kitchens.jpg",
    alt: "Fitted kitchen with navy cabinets and a farmhouse sink",
  },
  {
    title: "Fitted bedrooms",
    text: "Find fitted wardrobes, sliding doors and storage tailored to your bedroom.",
    cta: "Explore bedrooms",
    href: "#explorer",
    image: "assets/offer-bedrooms.jpg",
    alt: "Fitted bedroom with sliding wardrobes",
  },
  {
    title: "Free home measure",
    text: "Book a free home visit. A Wren expert will measure your space and help you plan your design.",
    cta: "Book a free home measure",
    href: "#measure",
    image: "assets/offer-measure.jpg",
    alt: "Wren expert measuring a kitchen",
  },
  {
    title: "Instant hot water taps",
    text: "Compare tap styles, finishes and prices for instant hot water at your sink.",
    cta: "Compare hot water taps",
    href: "#hero",
    image: "assets/offer-taps.png",
    alt: "Instant hot water tap on a kitchen sink",
  },
  {
    title: "Appliance price match",
    text: "See which appliances qualify for a price match and how to make a claim.",
    cta: "View price match details",
    href: "#hero",
    image: "assets/offer-appliances.png",
    alt: "Kitchen appliances",
  },
  {
    title: "Home offices",
    text: "Explore fitted desks, shelving and storage for your workspace.",
    cta: "Explore home offices",
    href: "#explorer",
    image: "assets/offer-offices.jpg",
    alt: "Fitted home office with desk and shelving",
  },
];

const finishes = [
  { name: "White", color: "#f1f1f1" },
  { name: "Grey", color: "#b0b2b1" },
  { name: "Blue", color: "#919ebb" },
  { name: "Green", color: "#8d9f8a" },
  { name: "Cream", color: "#decfb5" },
  { name: "Black", color: "#131313" },
];

const rooms = {
  kitchen: {
    browse: "Browse all kitchens",
    kicker: "KITCHEN COLLECTION",
    categories: [
      {
        name: "Shaker kitchens",
        image: "assets/style-shaker.jpg",
        finish: "White",
        text: "Framed doors and simple details for a timeless look.",
        cta: "Explore shaker kitchens",
      },
      {
        name: "Kitchen islands",
        image: "assets/style-islands.jpg",
        finish: "Grey",
        text: "Extra space to prep, gather and eat together.",
        cta: "Explore kitchen islands",
      },
      {
        name: "In-frame kitchens",
        image: "assets/style-inframe.jpg",
        finish: "Blue",
        text: "Doors set inside a frame for a tailored finish.",
        cta: "Explore in-frame kitchens",
      },
      {
        name: "Modern Shaker",
        image: "assets/style-modern-shaker.jpg",
        finish: "Green",
        text: "Slim frames and clean lines with a softer feel.",
        cta: "Explore modern shaker",
      },
      {
        name: "Traditional kitchens",
        image: "assets/style-traditional.jpg",
        finish: "Cream",
        text: "Classic details with room to gather around the island.",
        cta: "Explore traditional kitchens",
      },
      {
        name: "Modern kitchens",
        image: "assets/style-modern.jpg",
        finish: "Black",
        text: "Flat fronts and simple lines for a streamlined kitchen.",
        cta: "Explore modern kitchens",
      },
    ],
  },
  bedroom: {
    browse: "Browse all bedrooms",
    kicker: "BEDROOM COLLECTION",
    categories: [
      {
        name: "Sliding wardrobes",
        image: "assets/style-sliding-wardrobes.jpg",
        finish: "White",
        text: "Sliding doors make the most of a narrow space.",
        cta: "Explore sliding wardrobes",
      },
      {
        name: "Fitted wardrobes",
        image: "assets/style-fitted-wardrobes.jpg",
        finish: "Grey",
        text: "Floor-to-ceiling storage fitted around your room.",
        cta: "Explore fitted wardrobes",
      },
      {
        name: "Framed wardrobes",
        image: "assets/style-framed-wardrobes.jpg",
        finish: "Blue",
        text: "Framed doors bring detail to a wall of storage.",
        cta: "Explore framed wardrobes",
      },
      {
        name: "Bedroom storage",
        image: "assets/style-bedroom-storage.jpg",
        finish: "Green",
        text: "Keep clothes and everyday essentials within reach.",
        cta: "Explore bedroom storage",
      },
      {
        name: "Overbed storage",
        image: "assets/style-overbed.jpg",
        finish: "Cream",
        text: "Use the space above your bed for extra storage.",
        cta: "Explore overbed storage",
      },
      {
        name: "Walk-in wardrobes",
        image: "assets/style-walkin.jpg",
        finish: "Black",
        text: "Create a dedicated place to dress and organise.",
        cta: "Explore walk-in wardrobes",
      },
    ],
  },
  living: {
    browse: "Explore living spaces",
    kicker: "LIVING COLLECTION",
    categories: [
      {
        name: "Home offices",
        image: "assets/style-home-offices.jpg",
        finish: "Grey",
        text: "A fitted work area with space for two.",
        cta: "Explore home offices",
      },
      {
        name: "Media walls",
        image: "assets/style-media-walls.jpg",
        finish: "Green",
        text: "Bring the TV, shelving and storage together.",
        cta: "Explore media walls",
      },
      {
        name: "Understairs storage",
        image: "assets/style-understairs.jpg",
        finish: "White",
        text: "Turn the space under your stairs into storage.",
        cta: "Explore understairs storage",
      },
      {
        name: "Fitted alcoves",
        image: "assets/style-alcoves.jpg",
        finish: "Cream",
        text: "Make use of the recesses beside a fireplace.",
        cta: "Explore fitted alcoves",
      },
      {
        name: "Boot rooms",
        image: "assets/style-boot-rooms.jpg",
        finish: "Grey",
        text: "A place for coats, shoes and bags by the door.",
        cta: "Explore boot rooms",
      },
      {
        name: "Home bars",
        image: "assets/style-home-bars.jpg",
        finish: "Black",
        text: "Built-in shelving and storage for entertaining.",
        cta: "Explore home bars",
      },
    ],
  },
};

const reviews = [
  {
    date: "18 Dec 2026",
    title: "Design to completion",
    quote:
      "“The whole process from design to completion was seamless. The customer care team solved the few issues without problems. I would thoroughly recommend them.”",
    initials: "EW",
    name: "E. Woodhouse",
  },
  {
    date: "23 Dec 2026",
    title: "Delivery and fitting",
    quote:
      "“Good quality with very little error from order to delivery. Excellent fitter who went out of his way to give us the ideal kitchen”",
    initials: "R",
    name: "Roger",
  },
  {
    date: "18 Dec 2026",
    title: "Replacement parts",
    quote:
      "“Adam at Wren was very helpful, replacement parts were dispatched quickly. Great service”",
    initials: "MC",
    name: "Marshall Carrington",
  },
];

const state = {
  offer: 0,
  room: "kitchen",
  category: 0,
  finish: "White",
  reviewPage: 0,
};

const heroTitle = document.getElementById("hero-title");
const heroText = document.getElementById("hero-text");
const heroCta = document.getElementById("hero-cta");
const heroImage = document.getElementById("hero-image");
const heroCount = document.getElementById("hero-count");
const categoryList = document.getElementById("category-list");
const previewImage = document.getElementById("preview-image");
const finishName = document.getElementById("finish-name");
const finishDot = document.getElementById("finish-dot");
const finishMenu = document.getElementById("finish-menu");
const finishToggle = document.getElementById("finish-toggle");
const collectionKicker = document.getElementById("collection-kicker");
const categoryTitle = document.getElementById("category-title");
const categoryText = document.getElementById("category-text");
const categoryCta = document.getElementById("category-cta");
const reviewGrid = document.getElementById("review-grid");
const reviewDots = document.getElementById("review-dots");
const kitchensMenu = document.getElementById("kitchens-menu");
const kitchensToggle = document.querySelector('[data-menu="kitchens-menu"]');
const primaryNav = document.getElementById("primary-nav");
const menuToggle = document.querySelector(".menu-toggle");
const newsletterForm = document.getElementById("newsletter-form");
const newsletterStatus = document.getElementById("newsletter-status");

function renderOffer() {
  const offer = offers[state.offer];
  heroTitle.textContent = offer.title;
  heroText.textContent = offer.text;
  heroCta.innerHTML = `${offer.cta} <span class="material-symbols-rounded">arrow_forward</span>`;
  heroCta.href = offer.href;
  heroImage.src = offer.image;
  heroImage.alt = offer.alt;
  heroCount.textContent = `${state.offer + 1} of ${offers.length}`;
  document.querySelectorAll(".offer-chip").forEach((chip, index) => {
    chip.setAttribute("aria-selected", String(index === state.offer));
  });
}

function currentCategory() {
  return rooms[state.room].categories[state.category];
}

function renderCategories() {
  const room = rooms[state.room];
  categoryList.innerHTML = `<h3>Choose a category</h3>${room.categories
    .map(
      (category, index) => `
        <button class="category-btn" type="button" role="tab" aria-selected="${index === state.category}" data-category="${index}">
          <img src="${category.image}" alt="" />
          <span class="category-name">${category.name}</span>
          <span class="material-symbols-rounded">${index === state.category ? "check" : "chevron_right"}</span>
        </button>`
    )
    .join("")}`;
  collectionKicker.textContent = room.kicker;
}

function renderExplorer() {
  const category = currentCategory();
  const finish = finishes.find((item) => item.name === state.finish) || finishes[0];
  previewImage.src = category.image;
  previewImage.alt = category.name;
  categoryTitle.textContent = category.name;
  categoryText.textContent = category.text;
  categoryCta.textContent = category.cta;
  finishName.textContent = finish.name;
  finishDot.style.background = finish.color;
  finishMenu.innerHTML = finishes
    .map(
      (item) =>
        `<button class="finish-choice" type="button" data-finish="${item.name}" style="background:${item.color}" aria-label="${item.name}"></button>`
    )
    .join("");
  renderCategories();
}

function renderReviews() {
  reviewGrid.innerHTML = reviews
    .map(
      (review) => `
        <article class="review-card">
          <div class="review-top">
            <span class="stars" aria-hidden="true"><i>★</i><i>★</i><i>★</i><i>★</i><i>★</i></span>
            <span class="fine-print">${review.date}</span>
          </div>
          <h3>${review.title}</h3>
          <p>${review.quote}</p>
          <div class="review-foot">
            <div style="display:flex;align-items:center;gap:8px">
              <span class="avatar">${review.initials}</span>
              <strong>${review.name}</strong>
            </div>
            <a class="text-link" href="#reviews">Read on Trustpilot</a>
          </div>
        </article>`
    )
    .join("");
  reviewDots.innerHTML = `
    <button class="dot" type="button" aria-current="true" aria-label="Review page 1"></button>
    <button class="dot" type="button" aria-label="Review page 2"></button>
    <button class="dot" type="button" aria-label="Review page 3"></button>`;
}

document.getElementById("hero-prev").addEventListener("click", () => {
  state.offer = (state.offer + offers.length - 1) % offers.length;
  renderOffer();
});

document.getElementById("hero-next").addEventListener("click", () => {
  state.offer = (state.offer + 1) % offers.length;
  renderOffer();
});

document.querySelectorAll(".offer-chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    state.offer = Number(chip.dataset.offer);
    renderOffer();
  });
});

document.querySelectorAll(".room-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    state.room = tab.dataset.room;
    state.category = 0;
    state.finish = rooms[state.room].categories[0].finish;
    document.querySelectorAll(".room-tab").forEach((item) => {
      const selected = item === tab;
      item.setAttribute("aria-selected", String(selected));
      item.innerHTML = `${selected ? '<span class="material-symbols-rounded">check</span> ' : ""}${item.dataset.room[0].toUpperCase()}${item.dataset.room.slice(1)}`;
    });
    renderExplorer();
  });
});

categoryList.addEventListener("click", (event) => {
  const button = event.target.closest("[data-category]");
  if (!button) return;
  state.category = Number(button.dataset.category);
  state.finish = currentCategory().finish;
  renderExplorer();
});

finishToggle.addEventListener("click", () => {
  const open = finishMenu.classList.toggle("open");
  finishToggle.setAttribute("aria-expanded", String(open));
});

finishMenu.addEventListener("click", (event) => {
  const button = event.target.closest("[data-finish]");
  if (!button) return;
  state.finish = button.dataset.finish;
  finishMenu.classList.remove("open");
  finishToggle.setAttribute("aria-expanded", "false");
  renderExplorer();
});

kitchensToggle.addEventListener("click", () => {
  const open = kitchensMenu.hidden;
  kitchensMenu.hidden = !open;
  kitchensToggle.setAttribute("aria-expanded", String(open));
});

menuToggle.addEventListener("click", () => {
  const open = primaryNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
});

document.addEventListener("click", (event) => {
  if (!event.target.closest(".nav-item")) {
    kitchensMenu.hidden = true;
    kitchensToggle.setAttribute("aria-expanded", "false");
  }
  if (!event.target.closest(".preview")) {
    finishMenu.classList.remove("open");
    finishToggle.setAttribute("aria-expanded", "false");
  }
});

newsletterForm.addEventListener("submit", (event) => {
  event.preventDefault();
  newsletterStatus.textContent = "Thanks for subscribing. We'll send the latest offers and kitchen design trends.";
  newsletterForm.reset();
});

const saleDays = document.getElementById("sale-days");
const saleHours = document.getElementById("sale-hours");
const saleMins = document.getElementById("sale-mins");
const saleSecs = document.getElementById("sale-secs");
const saleCountdown = document.querySelector(".sale-countdown");
const saleEndsAt =
  Date.now() + (((1 * 24 + 7) * 60 + 48) * 60 + 49) * 1000;

function padTime(value) {
  return String(value).padStart(2, "0");
}

function renderSaleCountdown() {
  const remaining = Math.max(0, saleEndsAt - Date.now());
  const totalSeconds = Math.floor(remaining / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const mins = Math.floor((totalSeconds % 3600) / 60);
  const secs = totalSeconds % 60;

  saleDays.textContent = padTime(days);
  saleHours.textContent = padTime(hours);
  saleMins.textContent = padTime(mins);
  saleSecs.textContent = padTime(secs);
  saleCountdown.setAttribute(
    "aria-label",
    `Winter Sale starts in ${days} day, ${hours} hours, ${mins} minutes and ${secs} seconds`
  );
}

renderSaleCountdown();
setInterval(renderSaleCountdown, 1000);

renderOffer();
renderExplorer();
renderReviews();
