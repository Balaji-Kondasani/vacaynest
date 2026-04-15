const listings = [
  {
    id: 1,
    title: "Ocean Breeze Villa",
    location: "Bali, Indonesia",
    category: "Beach",
    price: 210,
    rating: 4.9,
    guests: 6,
    images: [
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1200&q=80"
    ],
    description: "Luxury beachfront villa with private pool, open terrace, and sunset views.",
    amenities: ["Wi-Fi", "Pool", "Kitchen", "Free parking", "Ocean view"]
  },
  {
    id: 2,
    title: "Pine Peak Cabin",
    location: "Aspen, USA",
    category: "Mountains",
    price: 180,
    rating: 4.8,
    guests: 4,
    images: [
      "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1464146072230-91cabc968266?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1472224371017-08207f84aaae?auto=format&fit=crop&w=1200&q=80"
    ],
    description: "Warm wooden cabin in the mountains, ideal for hiking and winter escapes.",
    amenities: ["Fireplace", "Hot tub", "Wi-Fi", "Mountain view", "Pets allowed"]
  },
  {
    id: 3,
    title: "Skyline Loft",
    location: "Tokyo, Japan",
    category: "City",
    price: 145,
    rating: 4.7,
    guests: 2,
    images: [
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1493666438817-866a91353ca9?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1200&q=80"
    ],
    description: "A sleek city apartment close to metro, food spots, and shopping districts.",
    amenities: ["Wi-Fi", "Air conditioning", "Washer", "City view", "Self check-in"]
  },
  {
    id: 4,
    title: "Lakeside Retreat",
    location: "Interlaken, Switzerland",
    category: "Lake",
    price: 260,
    rating: 5.0,
    guests: 5,
    images: [
      "https://images.unsplash.com/photo-1470163395405-d2b80e7450ed?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1496417263034-38ec4f0b665a?auto=format&fit=crop&w=1200&q=80"
    ],
    description: "Quiet modern home with direct lake access and panoramic alpine scenery.",
    amenities: ["Kayaks", "Wi-Fi", "Kitchen", "BBQ", "Scenic deck"]
  },
  {
    id: 5,
    title: "Sahara Dune Camp",
    location: "Merzouga, Morocco",
    category: "Desert",
    price: 120,
    rating: 4.6,
    guests: 3,
    images: [
      "https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1533577116850-9cc66cad8a9b?auto=format&fit=crop&w=1200&q=80"
    ],
    description: "Unique desert tent experience with guided camel rides and starry skies.",
    amenities: ["Breakfast", "Campfire", "Guided tours", "Private bathroom", "Shuttle"]
  },
  {
    id: 6,
    title: "Harborview Studio",
    location: "Lisbon, Portugal",
    category: "City",
    price: 130,
    rating: 4.5,
    guests: 2,
    images: [
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1480074568708-e7b720bb3f09?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=1200&q=80"
    ],
    description: "Bright studio apartment near tram lines, cafes, and waterfront walkways.",
    amenities: ["Wi-Fi", "Kitchenette", "Balcony", "Workspace", "Smart TV"]
  }
];

const page = document.body.dataset.page;
const categorySet = [...new Set(listings.map((item) => item.category))];
const categoryDetails = {
  Beach: {
    tagline: "Sunny escapes",
    description: "Beachfront stays with ocean views, private pools, and easy access to sand and surf.",
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1400&q=80"
  },
  Mountains: {
    tagline: "Fresh alpine air",
    description: "Cabins and hillside homes for peaceful retreats, hiking, and cozy winter nights.",
    image:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1400&q=80"
  },
  City: {
    tagline: "Urban adventures",
    description: "Stylish apartments in vibrant neighborhoods, close to food, culture, and nightlife.",
    image:
      "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=1400&q=80"
  },
  Lake: {
    tagline: "Waterfront calm",
    description: "Relaxing homes near serene lakes with scenic decks and outdoor activities.",
    image:
      "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1400&q=80"
  },
  Desert: {
    tagline: "Golden horizons",
    description: "Unique stays among dunes, perfect for stargazing and one-of-a-kind experiences.",
    image:
      "https://images.unsplash.com/photo-1473580044384-7ba9967e16a0?auto=format&fit=crop&w=1400&q=80"
  }
};
const USERS_KEY = "vacaynest_users";
const SESSION_KEY = "vacaynest_session";
const BOOKINGS_KEY = "vacaynest_bookings";
const CLEANING_FEE = 30;
const SERVICE_FEE = 12;

function showToast(message, type = "success") {
  const toastContainer = document.getElementById("toastContainer");
  if (!toastContainer) return;
  const toast = document.createElement("div");
  toast.className = `toast toast-${type}`;
  toast.textContent = message;
  toastContainer.appendChild(toast);

  requestAnimationFrame(() => {
    toast.classList.add("visible");
  });

  setTimeout(() => {
    toast.classList.remove("visible");
    setTimeout(() => {
      toast.remove();
    }, 250);
  }, 2200);
}

function ensureBookingModal() {
  let modal = document.getElementById("bookingConfirmModal");
  if (modal) return modal;

  modal = document.createElement("div");
  modal.id = "bookingConfirmModal";
  modal.className = "booking-modal";
  modal.setAttribute("aria-hidden", "true");
  modal.innerHTML = `
    <div class="booking-modal-content card">
      <h3>Booking Confirmed</h3>
      <p id="bookingModalMessage">Your booking has been saved.</p>
      <button id="bookingModalCloseBtn" class="btn btn-primary" type="button">Great!</button>
    </div>
  `;
  document.body.appendChild(modal);

  const closeBtn = document.getElementById("bookingModalCloseBtn");
  closeBtn?.addEventListener("click", () => closeBookingModal());
  modal.addEventListener("click", (event) => {
    if (event.target === modal) closeBookingModal();
  });
  return modal;
}

function openBookingModal(message) {
  const modal = ensureBookingModal();
  const msg = document.getElementById("bookingModalMessage");
  if (msg) msg.textContent = message;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
}

function closeBookingModal() {
  const modal = document.getElementById("bookingConfirmModal");
  if (!modal) return;
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}

function getFavorites() {
  return JSON.parse(localStorage.getItem("vacaynest_favorites") || "[]");
}

function setFavorites(favorites) {
  localStorage.setItem("vacaynest_favorites", JSON.stringify(favorites));
}

function getUsers() {
  const stored = JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
  if (stored.length) return stored;
  const defaults = [
    {
      fullName: "Demo User",
      email: "demo@vacaynest.com",
      password: "demo1234"
    }
  ];
  localStorage.setItem(USERS_KEY, JSON.stringify(defaults));
  return defaults;
}

function setUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function getSession() {
  return JSON.parse(localStorage.getItem(SESSION_KEY) || "null");
}

function setSession(sessionData) {
  localStorage.setItem(SESSION_KEY, JSON.stringify(sessionData));
}

function getBookings() {
  return JSON.parse(localStorage.getItem(BOOKINGS_KEY) || "[]");
}

function setBookings(bookings) {
  localStorage.setItem(BOOKINGS_KEY, JSON.stringify(bookings));
}

function toggleFavorite(id) {
  const current = getFavorites();
  const updated = current.includes(id) ? current.filter((v) => v !== id) : [...current, id];
  setFavorites(updated);
  renderCurrentPage();
}

function propertyCard(item, options = {}) {
  const { showQuickBook = false } = options;
  const favorite = getFavorites().includes(item.id);
  const previewNights = 3;
  const previewTotal = item.price * previewNights + CLEANING_FEE + SERVICE_FEE;
  return `
    <article class="property-card card">
      <img class="property-thumb" src="${item.images[0]}" alt="${item.title}" />
      <div class="property-body">
        <div class="property-row">
          <h3>${item.title}</h3>
          <button class="favorite-btn ${favorite ? "active" : ""}" data-favorite="${item.id}" aria-label="save property">${favorite ? "❤" : "♡"}</button>
        </div>
        <p class="muted">${item.location}</p>
        <div class="property-row">
          <strong>$${item.price}/night</strong>
          <span>⭐ ${item.rating}</span>
        </div>
        ${
          showQuickBook
            ? `<button class="btn btn-primary quick-book-btn" data-quick-book="${item.id}" type="button">Mock Book This Stay</button>`
            : ""
        }
        <a class="text-link" href="property.html?id=${item.id}">View details</a>
      </div>
      <div class="hover-preview">
        <p>Quick estimate for ${previewNights} nights</p>
        <strong>$${previewTotal} total</strong>
      </div>
    </article>
  `;
}

function setupGlobalUi() {
  if (!document.getElementById("toastContainer")) {
    const container = document.createElement("div");
    container.id = "toastContainer";
    container.className = "toast-container";
    document.body.appendChild(container);
  }

  const menuToggle = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");
  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => navLinks.classList.toggle("open"));
  }

  const darkModeToggle = document.getElementById("darkModeToggle");
  const root = document.documentElement;
  const savedTheme = localStorage.getItem("vacaynest_theme") || "light";
  root.setAttribute("data-theme", savedTheme);
  if (darkModeToggle) {
    darkModeToggle.textContent = savedTheme === "dark" ? "Light" : "Dark";
    darkModeToggle.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      localStorage.setItem("vacaynest_theme", next);
      darkModeToggle.textContent = next === "dark" ? "Light" : "Dark";
    });
  }

  const session = getSession();
  const accountLinks = document.querySelectorAll('a[href="login.html"]');
  if (session && accountLinks.length) {
    accountLinks.forEach((link) => {
      link.textContent = `Hi, ${session.fullName.split(" ")[0]}`;
      link.setAttribute("title", "Open account page");
    });
  }

  if (session && navLinks && !document.getElementById("navLogoutBtn")) {
    const logoutBtn = document.createElement("button");
    logoutBtn.type = "button";
    logoutBtn.id = "navLogoutBtn";
    logoutBtn.className = "btn btn-ghost";
    logoutBtn.textContent = "Logout";
    logoutBtn.addEventListener("click", () => {
      localStorage.removeItem(SESSION_KEY);
      showToast("Logged out successfully.", "success");
      window.location.href = "index.html";
    });
    navLinks.appendChild(logoutBtn);
  }
}

function renderHome() {
  const chipsContainer = document.getElementById("categoryCards");
  const featuredContainer = document.getElementById("featuredListings");
  if (!chipsContainer || !featuredContainer) return;

  chipsContainer.innerHTML = categorySet
    .map((cat) => {
      const details = categoryDetails[cat];
      return `
        <a class="category-card card" href="category.html?name=${encodeURIComponent(cat)}">
          <div class="category-cover" style="background-image:url('${details?.image || ""}')"></div>
          <div class="category-body">
            <h3>${cat}</h3>
            <p class="muted">${details?.tagline || "Find curated stays"}</p>
          </div>
        </a>
      `;
    })
    .join("");
  featuredContainer.innerHTML = listings.slice(0, 4).map(propertyCard).join("");

  const heroSearchForm = document.getElementById("heroSearchForm");
  heroSearchForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    const form = new FormData(heroSearchForm);
    const location = String(form.get("location") || "").trim();
    window.location.href = `listings.html${location ? `?location=${encodeURIComponent(location)}` : ""}`;
  });
}

function renderCategoryPage() {
  const hero = document.getElementById("categoryHero");
  const results = document.getElementById("categoryListings");
  if (!hero || !results) return;

  const params = new URLSearchParams(window.location.search);
  const categoryName = params.get("name") || categorySet[0];
  const data = categoryDetails[categoryName] || {
    tagline: "Curated stays",
    description: "Explore handpicked properties in this category.",
    image: listings[0]?.images?.[0] || ""
  };

  const filtered = listings.filter((item) => item.category === categoryName);
  hero.innerHTML = `
    <div class="category-hero card">
      <div class="category-hero-image" style="background-image:url('${data.image}')"></div>
      <div class="category-hero-content">
        <p class="tag">${data.tagline}</p>
        <h1>${categoryName} Stays</h1>
        <p class="muted">${data.description}</p>
        <a class="btn btn-ghost" href="listings.html?category=${encodeURIComponent(categoryName)}">Explore all ${categoryName} listings</a>
      </div>
    </div>
  `;

  results.innerHTML = filtered.length
    ? filtered.map((item) => propertyCard(item, { showQuickBook: true })).join("")
    : `<p class="muted">No listings available in this category right now.</p>`;
}

function renderListings() {
  const results = document.getElementById("listingsResults");
  const categorySelect = document.getElementById("filterCategory");
  const locationInput = document.getElementById("searchLocation");
  const priceRange = document.getElementById("filterPrice");
  const priceValue = document.getElementById("priceValue");
  const clearBtn = document.getElementById("clearFilters");

  if (!results || !categorySelect || !locationInput || !priceRange || !priceValue || !clearBtn) return;

  categorySelect.innerHTML += categorySet.map((cat) => `<option value="${cat}">${cat}</option>`).join("");

  const params = new URLSearchParams(window.location.search);
  locationInput.value = params.get("location") || "";
  categorySelect.value = params.get("category") || "";

  function applyFilters() {
    const location = locationInput.value.toLowerCase().trim();
    const selectedCategory = categorySelect.value;
    const maxPrice = Number(priceRange.value);
    priceValue.textContent = `$${maxPrice}`;

    const filtered = listings.filter((item) => {
      const matchesLocation = !location || item.location.toLowerCase().includes(location);
      const matchesCategory = !selectedCategory || item.category === selectedCategory;
      const matchesPrice = item.price <= maxPrice;
      return matchesLocation && matchesCategory && matchesPrice;
    });

    results.innerHTML = filtered.length
      ? filtered.map(propertyCard).join("")
      : `<p class="muted">No listings found. Try updating your filters.</p>`;
  }

  [locationInput, categorySelect, priceRange].forEach((el) => el.addEventListener("input", applyFilters));
  clearBtn.addEventListener("click", () => {
    locationInput.value = "";
    categorySelect.value = "";
    priceRange.value = "600";
    applyFilters();
  });
  applyFilters();
}

function renderPropertyDetail() {
  const target = document.getElementById("propertyDetail");
  if (!target) return;
  const id = Number(new URLSearchParams(window.location.search).get("id") || 1);
  const property = listings.find((item) => item.id === id) || listings[0];
  target.innerHTML = `
    <div class="property-layout">
      <section>
        <h1>${property.title}</h1>
        <p class="muted">${property.location} · ⭐ ${property.rating} · ${property.guests} guests</p>
        <div class="gallery">
          ${property.images.map((img) => `<img src="${img}" alt="${property.title}" />`).join("")}
        </div>
        <div class="detail-content card">
          <h2>About this place</h2>
          <p>${property.description}</p>
          <h3>Amenities</h3>
          <div class="amenities">
            ${property.amenities.map((item) => `<span class="chip">${item}</span>`).join("")}
          </div>
        </div>
      </section>
      <aside class="booking-card card">
        <h3>$${property.price} / night</h3>
        <label>Check-in <input type="date" id="bookCheckin" /></label>
        <label>Check-out <input type="date" id="bookCheckout" /></label>
        <label>Guests <input type="number" id="bookGuests" min="1" max="${property.guests}" value="1" /></label>
        <p class="muted">Nightly subtotal: <span id="nightSubtotal">$0</span></p>
        <p class="muted">Cleaning fee: $${CLEANING_FEE}</p>
        <p class="muted">Service fee: $${SERVICE_FEE}</p>
        <p class="muted">Nights: <span id="nightCount">0</span></p>
        <p><strong>Total estimate: <span id="bookingTotal">$0</span></strong></p>
        <button id="bookNowBtn" class="btn btn-primary" type="button">Book now</button>
        <p id="bookingMessage" class="booking-msg"></p>
      </aside>
    </div>
  `;

  const checkinInput = document.getElementById("bookCheckin");
  const checkoutInput = document.getElementById("bookCheckout");
  const guestsInput = document.getElementById("bookGuests");
  const bookNowBtn = document.getElementById("bookNowBtn");
  const bookingMessage = document.getElementById("bookingMessage");
  const nightCount = document.getElementById("nightCount");
  const nightSubtotal = document.getElementById("nightSubtotal");
  const bookingTotal = document.getElementById("bookingTotal");

  const today = new Date().toISOString().split("T")[0];
  if (checkinInput && checkoutInput) {
    checkinInput.min = today;
    checkoutInput.min = today;
  }

  function calculateNights(checkin, checkout) {
    if (!checkin || !checkout) return 0;
    const start = new Date(checkin);
    const end = new Date(checkout);
    const ms = end - start;
    const days = Math.ceil(ms / (1000 * 60 * 60 * 24));
    return days > 0 ? days : 0;
  }

  function updateBookingTotals() {
    const checkin = checkinInput?.value || "";
    const checkout = checkoutInput?.value || "";
    const nights = calculateNights(checkin, checkout);
    const subtotal = nights * property.price;
    const total = subtotal + CLEANING_FEE + SERVICE_FEE;

    if (nightCount) nightCount.textContent = String(nights);
    if (nightSubtotal) nightSubtotal.textContent = `$${subtotal}`;
    if (bookingTotal) bookingTotal.textContent = `$${total}`;

    if (bookNowBtn) {
      bookNowBtn.disabled = nights === 0;
      bookNowBtn.style.opacity = nights === 0 ? "0.6" : "1";
    }

    if (checkoutInput && checkinInput?.value) {
      checkoutInput.min = checkinInput.value;
    }
  }

  checkinInput?.addEventListener("input", updateBookingTotals);
  checkoutInput?.addEventListener("input", updateBookingTotals);
  updateBookingTotals();

  bookNowBtn?.addEventListener("click", () => {
    if (!bookingMessage || !checkinInput || !checkoutInput || !guestsInput) return;

    const session = getSession();
    if (!session) {
      bookingMessage.textContent = "Please login first to complete your booking.";
      return;
    }

    const nights = calculateNights(checkinInput.value, checkoutInput.value);
    if (!nights) {
      bookingMessage.textContent = "Please choose valid check-in and check-out dates.";
      return;
    }

    const booking = {
      id: Date.now(),
      userEmail: session.email,
      propertyId: property.id,
      propertyTitle: property.title,
      location: property.location,
      checkin: checkinInput.value,
      checkout: checkoutInput.value,
      guests: Number(guestsInput.value),
      nights,
      total: nights * property.price + CLEANING_FEE + SERVICE_FEE
    };
    const bookings = getBookings();
    setBookings([...bookings, booking]);
    const successMessage = `Booked for ${nights} night(s). Total: $${booking.total}. Saved to your trips.`;
    bookingMessage.textContent = successMessage;
    openBookingModal(successMessage);
  });
}

function renderAuth() {
  const tabButtons = document.querySelectorAll(".tab-btn");
  const loginForm = document.getElementById("loginForm");
  const signupForm = document.getElementById("signupForm");
  if (!tabButtons.length || !loginForm || !signupForm) return;

  tabButtons.forEach((button) => {
    button.addEventListener("click", () => {
      tabButtons.forEach((b) => b.classList.remove("active"));
      button.classList.add("active");
      const loginView = button.dataset.tab === "login";
      loginForm.classList.toggle("active", loginView);
      signupForm.classList.toggle("active", !loginView);
    });
  });

  const authFeedback = document.getElementById("authFeedback");
  const signoutBtn = document.getElementById("signoutBtn");
  const session = getSession();
  const loginEmailError = document.getElementById("loginEmailError");
  const loginPasswordError = document.getElementById("loginPasswordError");
  const signupNameError = document.getElementById("signupNameError");
  const signupEmailError = document.getElementById("signupEmailError");
  const signupPasswordError = document.getElementById("signupPasswordError");

  function clearErrors() {
    [loginEmailError, loginPasswordError, signupNameError, signupEmailError, signupPasswordError].forEach((el) => {
      if (el) el.textContent = "";
    });
  }

  clearErrors();

  if (session && authFeedback) {
    authFeedback.textContent = `Logged in as ${session.email}`;
  }

  loginForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = new FormData(loginForm);
    const email = String(formData.get("email") || "").toLowerCase().trim();
    const password = String(formData.get("password") || "");
    const user = getUsers().find((item) => item.email === email && item.password === password);
    clearErrors();

    if (!authFeedback) return;
    let hasError = false;
    if (!email && loginEmailError) {
      loginEmailError.textContent = "Email is required.";
      hasError = true;
    }
    if (!password && loginPasswordError) {
      loginPasswordError.textContent = "Password is required.";
      hasError = true;
    }
    if (hasError) {
      authFeedback.textContent = "";
      return;
    }
    if (!user) {
      if (loginPasswordError) {
        loginPasswordError.textContent = "Invalid credentials. Try demo@vacaynest.com / demo1234.";
      }
      authFeedback.textContent = "";
      return;
    }

    setSession({ fullName: user.fullName, email: user.email });
    authFeedback.textContent = "Login successful. Redirecting to home page...";
    showToast(`Welcome back, ${user.fullName.split(" ")[0]}!`, "success");
    setTimeout(() => {
      window.location.href = "index.html";
    }, 800);
  });

  signupForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = new FormData(signupForm);
    const fullName = String(formData.get("fullName") || "").trim();
    const email = String(formData.get("email") || "").toLowerCase().trim();
    const password = String(formData.get("password") || "");
    clearErrors();

    if (!authFeedback) return;
    let hasError = false;
    if (!fullName && signupNameError) {
      signupNameError.textContent = "Full name is required.";
      hasError = true;
    }
    if (!email && signupEmailError) {
      signupEmailError.textContent = "Email is required.";
      hasError = true;
    }
    if (password.length < 6 && signupPasswordError) {
      signupPasswordError.textContent = "Password must be at least 6 characters.";
      hasError = true;
    }
    if (hasError) {
      authFeedback.textContent = "";
      return;
    }

    const users = getUsers();
    const exists = users.some((item) => item.email === email);
    if (exists) {
      if (signupEmailError) signupEmailError.textContent = "Account already exists. Please login.";
      authFeedback.textContent = "";
      return;
    }

    const newUser = { fullName, email, password };
    setUsers([...users, newUser]);
    setSession({ fullName, email });
    authFeedback.textContent = "Signup successful. Your mock account is ready!";
    showToast("Account created successfully!", "success");
    setTimeout(() => {
      window.location.href = "index.html";
    }, 900);
  });

  signoutBtn?.addEventListener("click", () => {
    localStorage.removeItem(SESSION_KEY);
    if (authFeedback) authFeedback.textContent = "Signed out successfully.";
    showToast("Signed out successfully.", "success");
  });
}

function renderTrips() {
  const tripsContainer = document.getElementById("tripsContainer");
  if (!tripsContainer) return;
  const session = getSession();
  if (!session) {
    tripsContainer.innerHTML = `
      <article class="card trips-empty">
        <h2>Please login to view your trips</h2>
        <p class="muted">Your bookings are saved by account email in local storage.</p>
        <a class="btn btn-primary trips-login" href="login.html">Go to Login</a>
      </article>
    `;
    return;
  }

  const bookings = getBookings()
    .filter((booking) => booking.userEmail === session.email)
    .sort((a, b) => b.id - a.id);

  if (!bookings.length) {
    tripsContainer.innerHTML = `
      <article class="card trips-empty">
        <h2>No trips booked yet</h2>
        <p class="muted">Your confirmed stays will appear here once you book a property.</p>
        <a class="btn btn-primary trips-login" href="listings.html">Browse Listings</a>
      </article>
    `;
    return;
  }

  tripsContainer.innerHTML = bookings
    .map(
      (booking) => `
      <article class="card trip-card">
        <div class="trip-card-head">
          <h3>${booking.propertyTitle}</h3>
          <span class="chip">${booking.nights} nights</span>
        </div>
        <p class="muted">${booking.location}</p>
        <p><strong>Check-in:</strong> ${booking.checkin}</p>
        <p><strong>Check-out:</strong> ${booking.checkout}</p>
        <p><strong>Guests:</strong> ${booking.guests}</p>
        <p><strong>Total paid (demo):</strong> $${booking.total}</p>
      </article>
    `
    )
    .join("");
}

function wireFavorites() {
  document.body.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof HTMLElement)) return;
    const id = target.dataset.favorite;
    if (!id) return;
    toggleFavorite(Number(id));
  });
}

function wireMockQuickBook() {
  document.body.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof HTMLElement)) return;
    const id = target.dataset.quickBook;
    if (!id) return;

    const property = listings.find((item) => item.id === Number(id));
    if (!property) return;
    const session = getSession();
    if (!session) {
      showToast("Please login first to use mock booking.", "error");
      return;
    }

    const today = new Date();
    const checkinDate = new Date(today);
    checkinDate.setDate(today.getDate() + 1);
    const checkoutDate = new Date(today);
    checkoutDate.setDate(today.getDate() + 2);

    const booking = {
      id: Date.now(),
      userEmail: session.email,
      propertyId: property.id,
      propertyTitle: property.title,
      location: property.location,
      checkin: checkinDate.toISOString().split("T")[0],
      checkout: checkoutDate.toISOString().split("T")[0],
      guests: 1,
      nights: 1,
      total: property.price + CLEANING_FEE + SERVICE_FEE
    };

    const bookings = getBookings();
    setBookings([...bookings, booking]);
    showToast(`Mock booking successful for ${property.title}.`, "success");
    openBookingModal(`Booking confirmed for ${property.title}. Total: $${booking.total}.`);
  });
}

function renderCurrentPage() {
  if (page === "home") renderHome();
  if (page === "listings") renderListings();
  if (page === "property") renderPropertyDetail();
  if (page === "auth") renderAuth();
  if (page === "trips") renderTrips();
  if (page === "category") renderCategoryPage();
}

setupGlobalUi();
wireFavorites();
wireMockQuickBook();
renderCurrentPage();
