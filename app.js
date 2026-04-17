const CATEGORY_OPTIONS = [
  "All",
  "Milk Tea",
  "Frappes",
  "Coffee",
  "Ice Series",
  "Lemonade Coolers",
  "Hot Drinks",
  "Blended Coffee",
  "Original Tea",
  "Fruit Tea",
  "Soda Pops",
  "Rice Meals",
  "Snacks",
  "Pasta",
  "Sandwich",
  "Wings",
  "Add-ons"
];

const CATEGORY_THEMES = {
  "Milk Tea": { start: "#8b5e3c", end: "#f1dac0", accent: "#603b20", icon: "cup" },
  "Frappes": { start: "#7a4b36", end: "#f1d2bf", accent: "#4c2818", icon: "cup" },
  "Coffee": { start: "#5e3a24", end: "#ddc1a8", accent: "#352013", icon: "mug" },
  "Ice Series": { start: "#6a4d3b", end: "#f0dac8", accent: "#3f281c", icon: "glass" },
  "Lemonade Coolers": { start: "#e5a93d", end: "#fff1b1", accent: "#7c5d0b", icon: "glass" },
  "Hot Drinks": { start: "#8e4f30", end: "#f5d3b9", accent: "#5b2f18", icon: "mug" },
  "Blended Coffee": { start: "#6f4733", end: "#ebc9b0", accent: "#402313", icon: "cup" },
  "Original Tea": { start: "#55733d", end: "#d6e8b5", accent: "#2f491f", icon: "glass" },
  "Fruit Tea": { start: "#d15f55", end: "#ffd7d0", accent: "#8a2f30", icon: "glass" },
  "Soda Pops": { start: "#c75265", end: "#ffd4df", accent: "#7f2336", icon: "glass" },
  "Rice Meals": { start: "#7b5a39", end: "#ead7bb", accent: "#4f341a", icon: "plate" },
  "Snacks": { start: "#d98b3e", end: "#ffe1bd", accent: "#81440f", icon: "snack" },
  "Pasta": { start: "#b85f3e", end: "#ffd8bf", accent: "#6f301a", icon: "plate" },
  "Sandwich": { start: "#916c3d", end: "#f7e0af", accent: "#5f4319", icon: "toast" },
  "Wings": { start: "#b54a34", end: "#ffcbb5", accent: "#6f2419", icon: "plate" },
  "Add-ons": { start: "#7d5f90", end: "#eadbff", accent: "#4a3257", icon: "add" }
};

const MENU_DEFINITIONS = {
  "Milk Tea": [
    ["Almond", 145, 155],
    ["Hazelnut", 145, 155],
    ["Taro", 145, 155],
    ["Caramel", 145, 155],
    ["Chocolate", 145, 155],
    ["Coffee Jelly", 145, 155],
    ["Iced Coffee", 145, 155],
    ["Strawberry", 145, 155],
    ["Vanilla", 145, 155],
    ["Caramel with Brown Sugar Jelly", 155, 165],
    ["Dark Cocoa Pudding", 155, 165],
    ["Okinawa", 155, 165],
    ["Oreo", 155, 165],
    ["Peppermint", 155, 165],
    ["Wintermelon", 155, 165],
    ["Blueberry", 155, 165],
    ["Chocolate Almond", 155, 165],
    ["Hokkaido", 165, 175],
    ["Salted Cream Wintermelon", 175, 185],
    ["Three Brothers", 175, 185],
    ["Biscoff Milk Tea", 175, 185],
    ["Premium Tiger Sugar", 175, 195],
    ["Cheesecake Milk Tea Series", 195, 195, true],
    ["Cream Cheese Series", 195, 195, true]
  ],
  "Frappes": [
    ["Caramel", 165, 175],
    ["Cookies and Cream", 165, 175],
    ["Vanilla", 165, 175],
    ["Chocolate Almond", 165, 175],
    ["Taro Cookie Crumble", 165, 175],
    ["Dark Chocolate Cookie Crumble", 165, 175],
    ["Green Tea Hazelnut", 165, 175],
    ["Mint Chocolate", 165, 175],
    ["Mocha Cookie Crumble", 165, 175],
    ["Taro Taro", 165, 175],
    ["Matcha Frappe", 175, 185],
    ["Strawberry Mousse", 175, 185],
    ["Double Dutch", 175, 185],
    ["Blueberry Cheesecake", 175, 185],
    ["Mango Cheesecake", 175, 185],
    ["Strawberries and Cream", 175, 185],
    ["White Chocolate Raspberry", 185, 185, true],
    ["Chocolate Mousse", 185, 195],
    ["Tiramisu", 185, 195],
    ["Black Forest", 195, 195, true]
  ],
  "Coffee": [
    ["Espresso", 160, 160, true],
    ["Americano", 160, 170],
    ["Cappuccino", 160, 170],
    ["Cafe Latte", 170, 180],
    ["Mochaccino", 180, 190],
    ["Dark Cappuccino", 180, 190],
    ["Dark Cafe Mocha", 180, 190],
    ["Cafe Mocha", 190, 200],
    ["Caramel Macchiato", 190, 200],
    ["Dirty Matcha", 190, 190, true],
    ["Spanish Latte", 200, 200, true]
  ],
  "Ice Series": [
    ["Taro", 150, 160],
    ["Mocha", 155, 165],
    ["Vanilla", 155, 165],
    ["Milo Godzilla", 155, 165],
    ["Original Soya", 145, 155],
    ["Chocolate Soya", 155, 165],
    ["Matcha Soya", 165, 175]
  ],
  "Lemonade Coolers": [
    ["Blueberry", 145, 155],
    ["Cherry", 145, 155],
    ["Green Apple", 145, 155],
    ["Peach", 145, 155],
    ["Strawberry", 145, 155],
    ["Wintermelon", 155, 155],
    ["Raspberry", 155, 155],
    ["Watermelon Kiwi", 155, 165]
  ],
  "Hot Drinks": [
    ["Chocolate", 150, 160],
    ["Coffee", 150, 160],
    ["Coffee Vanilla", 150, 160],
    ["Dark Chocolate", 150, 160],
    ["Mocha", 150, 160],
    ["Original Milk Tea", 150, 160],
    ["Vanilla", 150, 160],
    ["Matcha Latte", 170, 180]
  ],
  "Blended Coffee": [
    ["Milo Cappuccino", 190, 190, true],
    ["Vanilla Coffee Frappe", 200, 200, true],
    ["Hazelnut Coffee Frappe", 200, 200, true],
    ["Dark Mocha Frappe", 200, 200, true],
    ["Coffee Mousse", 200, 200, true],
    ["Mocha Frappe", 210, 210, true],
    ["Java Chip Frappe", 220, 220, true]
  ],
  "Original Tea": [
    ["Wintermelon Juice", 135, 145],
    ["Black Tea with Honey Lemon", 145, 155],
    ["Wintermelon Kiss", 145, 155],
    ["Jasmine Tea with Honey Lemon", 145, 155]
  ],
  "Fruit Tea": [
    ["Blueberry", 135, 145],
    ["Kiwi", 135, 145],
    ["Lemon", 135, 145],
    ["Mango", 135, 145],
    ["Green Apple", 145, 155],
    ["Lychee", 145, 155],
    ["Peach", 145, 155],
    ["Watermelon Kiwi", 145, 155],
    ["Lemon Peppermint", 145, 155],
    ["Peach Lychee", 145, 155],
    ["Peach Mint", 145, 155],
    ["Raspberry", 145, 155],
    ["Watermelon Lime", 145, 155],
    ["Green Apple (Peach / Lychee)", 165, 165, true],
    ["Passion Fruit", 175, 175, true]
  ],
  "Soda Pops": [
    ["Strawberry", 155, 155, true],
    ["Green Apple", 155, 155, true],
    ["Lychee", 155, 155, true],
    ["Peach", 155, 155, true],
    ["Blueberry", 155, 155, true],
    ["Lemon", 155, 155, true],
    ["Raspberry", 155, 155, true]
  ],
  "Rice Meals": [
    ["Chicken Tocino", 260, 260, true],
    ["Corned Beef", 260, 260, true],
    ["Ebi Fry Tempura", 260, 260, true],
    ["Chicken Katsu", 270, 270, true],
    ["Flavored Poppers", 270, 270, true],
    ["Quarter Leg Chicken", 270, 270, true],
    ["Boneless Bangus", 300, 300, true],
    ["Beef Tapa", 310, 310, true],
    ["Bistek Tagalog", 310, 310, true],
    ["Angus Beef Steak", 320, 320, true]
  ],
  "Snacks": [
    ["Potato Fries", 185, 185, true],
    ["Creamy Spicy Noodles", 205, 205, true],
    ["Taiwanese Poppers", 215, 215, true],
    ["Criss Cross Fries", 250, 250, true],
    ["Twister Fries", 250, 250, true],
    ["Nachos Overload", 285, 285, true],
    ["Food Wheel", 285, 285, true],
    ["Overloaded Fries", 295, 295, true],
    ["Ramen", 295, 295, true]
  ],
  "Pasta": [
    ["Spicy Tuna", 260, 260, true],
    ["Creamy Spaghetti", 270, 270, true],
    ["Aglio Olio Spanish Sardines", 280, 280, true],
    ["Classic Carbonara", 280, 280, true],
    ["Tuna Pesto", 280, 280, true],
    ["Spaghetti Bolognese", 300, 300, true],
    ["Chicken Alfredo", 300, 300, true]
  ],
  "Sandwich": [
    ["Egg Drop Sandwich", 220, 220, true],
    ["French Toast", 220, 220, true],
    ["Chicken Katsu and Cheese", 240, 240, true],
    ["Royal Toast", 240, 240, true],
    ["Chicken Pesto", 260, 260, true],
    ["Clubhouse Chicken", 280, 280, true],
    ["Angus Beef Burger", 350, 350, true]
  ],
  "Wings": [
    ["Buffalo Wings (6 pcs)", 255, 255, true],
    ["Honey Buffalo Wings (6 pcs)", 275, 275, true],
    ["Salted Egg Wings (6 pcs)", 275, 275, true],
    ["Flavored Wings (6 pcs)", 275, 275, true],
    ["Buffalo Wings (12 pcs)", 430, 430, true],
    ["Honey Buffalo Wings (12 pcs)", 460, 460, true],
    ["Salted Egg Wings (12 pcs)", 460, 460, true],
    ["Flavored Wings (12 pcs)", 460, 460, true]
  ],
  "Add-ons": [
    ["Black Pearl", 30, 30, true],
    ["Nata de Coco", 30, 30, true],
    ["Egg Pudding", 30, 30, true],
    ["Chocolate Pudding", 30, 30, true],
    ["Assorted Jelly", 35, 35, true],
    ["Brown Sugar Jelly", 35, 35, true],
    ["Coffee Jelly", 35, 35, true],
    ["Chocolate Top", 40, 40, true],
    ["Caramel Top", 40, 40, true],
    ["Cheesecake", 60, 60, true],
    ["Cream Cheese", 60, 60, true],
    ["Salted Cream", 60, 60, true],
    ["Whip Cream", 60, 60, true]
  ]
};

const DEMO_MENU = buildDemoMenu();
const MENU_STORAGE_VERSION = "2026-04-17-full-menu";

const state = {
  menuItems: [],
  selectedCategory: "All",
  searchTerm: "",
  maxPrice: 500,
  analytics: new Map(),
  usingSupabase: false,
  supabase: null,
  currentUser: null
};

const els = {
  modeBadge: document.getElementById("modeBadge"),
  menuCount: document.getElementById("menuCount"),
  statusBanner: document.getElementById("statusBanner"),
  searchInput: document.getElementById("searchInput"),
  priceRange: document.getElementById("priceRange"),
  priceRangeValue: document.getElementById("priceRangeValue"),
  categoryFilters: document.getElementById("categoryFilters"),
  menuGrid: document.getElementById("menuGrid"),
  emptyState: document.getElementById("emptyState"),
  analyticsList: document.getElementById("analyticsList"),
  adminModal: document.getElementById("adminModal"),
  adminToggle: document.getElementById("adminToggle"),
  authStatus: document.getElementById("authStatus"),
  logoutButton: document.getElementById("logoutButton"),
  authCard: document.getElementById("authCard"),
  editorCard: document.getElementById("editorCard"),
  loginForm: document.getElementById("loginForm"),
  menuForm: document.getElementById("menuForm"),
  resetFormButton: document.getElementById("resetFormButton"),
  adminTableBody: document.getElementById("adminTableBody"),
  itemId: document.getElementById("itemId"),
  itemName: document.getElementById("itemName"),
  itemCategory: document.getElementById("itemCategory"),
  itemMediumPrice: document.getElementById("itemMediumPrice"),
  itemLargePrice: document.getElementById("itemLargePrice"),
  itemDescription: document.getElementById("itemDescription"),
  itemImage: document.getElementById("itemImage")
};

init();

async function init() {
  populateCategorySelect();
  bindEvents();
  setupSupabase();
  await refreshAuthState();
  await loadMenuItems();
  await loadAnalytics();
  render();
  if (state.usingSupabase) {
    setupRealtime();
  }
}

function buildDemoMenu() {
  return Object.entries(MENU_DEFINITIONS).flatMap(([category, items]) =>
    items.map(([name, mediumPrice, largePrice, singlePrice = false]) => ({
      id: crypto.randomUUID(),
      name,
      category,
      medium_price: mediumPrice,
      large_price: largePrice,
      single_price: singlePrice || mediumPrice === largePrice,
      description: makeDescription(category, name),
      image_url: makeMenuArtwork(name, category)
    }))
  );
}

function populateCategorySelect() {
  CATEGORY_OPTIONS.filter(category => category !== "All").forEach(category => {
    const option = document.createElement("option");
    option.value = category;
    option.textContent = category;
    els.itemCategory.appendChild(option);
  });
}

function bindEvents() {
  els.searchInput.addEventListener("input", event => {
    state.searchTerm = event.target.value.trim().toLowerCase();
    render();
  });

  els.priceRange.addEventListener("input", event => {
    state.maxPrice = Number(event.target.value);
    els.priceRangeValue.textContent = `Up to ${formatPeso(state.maxPrice)}`;
    render();
  });

  els.adminToggle.addEventListener("click", () => toggleModal(true));
  els.logoutButton.addEventListener("click", logout);
  els.resetFormButton.addEventListener("click", resetForm);
  els.loginForm.addEventListener("submit", handleLogin);
  els.menuForm.addEventListener("submit", handleMenuSubmit);

  document.querySelectorAll("[data-close-modal]").forEach(node => {
    node.addEventListener("click", () => toggleModal(false));
  });
}

function setupSupabase() {
  if (window.SUPABASE_URL && window.SUPABASE_ANON_KEY && window.supabase) {
    state.supabase = window.supabase.createClient(window.SUPABASE_URL, window.SUPABASE_ANON_KEY);
    state.usingSupabase = true;
    els.modeBadge.textContent = "Cloud";
    setStatus("Supabase connected. Live menu sync is enabled.");
    return;
  }

  state.usingSupabase = false;
  els.modeBadge.textContent = "Demo";
  setStatus("Demo mode is active. The full Infinitea menu is loaded locally.");
}

async function refreshAuthState() {
  if (state.usingSupabase) {
    const { data } = await state.supabase.auth.getSession();
    state.currentUser = data.session?.user ?? null;
  } else {
    state.currentUser = getLocalSession();
  }
  renderAuthState();
}

async function loadMenuItems() {
  if (state.usingSupabase) {
    const { data, error } = await state.supabase
      .from("menu_items")
      .select("*");

    if (error) {
      console.error(error);
      state.menuItems = normalizeMenuItems(DEMO_MENU);
      setStatus("Supabase query failed. Showing the built-in Infinitea menu instead.");
      return;
    }

    state.menuItems = normalizeMenuItems(data);
    setStatus("Live menu loaded from cloud database.");
    return;
  }

  const storedVersion = localStorage.getItem("infinitea-menu-version");
  const localItems = JSON.parse(localStorage.getItem("infinitea-menu-items") || "null");
  const seededItems = storedVersion === MENU_STORAGE_VERSION && localItems?.length
    ? localItems
    : DEMO_MENU;

  state.menuItems = normalizeMenuItems(seededItems);
  persistLocalMenu();
}

async function loadAnalytics() {
  if (state.usingSupabase) {
    const { data, error } = await state.supabase
      .from("menu_analytics")
      .select("menu_item_id")
      .limit(500);

    if (error) {
      console.error(error);
      return;
    }

    state.analytics.clear();
    data.forEach(entry => {
      const key = String(entry.menu_item_id);
      state.analytics.set(key, (state.analytics.get(key) || 0) + 1);
    });
    return;
  }

  const stored = JSON.parse(localStorage.getItem("infinitea-analytics") || "{}");
  state.analytics.clear();
  Object.entries(stored).forEach(([id, count]) => state.analytics.set(id, count));
}

function normalizeMenuItems(items) {
  return items
    .map(item => ({
      id: item.id || crypto.randomUUID(),
      name: item.name,
      category: item.category,
      medium_price: Number(item.medium_price),
      large_price: Number(item.large_price),
      single_price: Boolean(item.single_price || Number(item.medium_price) === Number(item.large_price)),
      description: item.description || makeDescription(item.category, item.name),
      image_url: item.image_url || makeMenuArtwork(item.name, item.category)
    }))
    .sort(compareMenuItems);
}

function compareMenuItems(left, right) {
  const categoryDiff = categoryIndex(left.category) - categoryIndex(right.category);
  if (categoryDiff !== 0) return categoryDiff;

  const priceDiff = getComparablePrice(left) - getComparablePrice(right);
  if (priceDiff !== 0) return priceDiff;

  return left.name.localeCompare(right.name);
}

function categoryIndex(category) {
  const index = CATEGORY_OPTIONS.indexOf(category);
  return index === -1 ? Number.MAX_SAFE_INTEGER : index;
}

function getComparablePrice(item) {
  return item.single_price ? Number(item.large_price) : Number(item.medium_price);
}

function render() {
  renderFilters();
  renderMenu();
  renderAdminTable();
  renderAnalytics();
  els.menuCount.textContent = String(state.menuItems.length);
}

function renderFilters() {
  els.categoryFilters.innerHTML = "";
  CATEGORY_OPTIONS.forEach(category => {
    const button = document.createElement("button");
    button.className = `chip-button ${state.selectedCategory === category ? "active" : ""}`;
    button.type = "button";
    button.textContent = category;
    button.addEventListener("click", () => {
      state.selectedCategory = category;
      render();
    });
    els.categoryFilters.appendChild(button);
  });
}

function getFilteredItems() {
  return state.menuItems.filter(item => {
    const matchesCategory = state.selectedCategory === "All" || item.category === state.selectedCategory;
    const haystack = [item.name, item.category, item.description || ""].join(" ").toLowerCase();
    const matchesSearch = !state.searchTerm || haystack.includes(state.searchTerm);
    const matchesPrice = getComparablePrice(item) <= state.maxPrice;
    return matchesCategory && matchesSearch && matchesPrice;
  });
}

function renderMenu() {
  const items = getFilteredItems();
  els.menuGrid.innerHTML = "";
  els.emptyState.classList.toggle("hidden", items.length > 0);

  items.forEach(item => {
    const card = document.createElement("article");
    card.className = "menu-card";
    card.innerHTML = `
      <div class="menu-card-body">
        <div class="menu-card-header">
          <img class="menu-thumb" src="${escapeHtml(item.image_url)}" alt="${escapeHtml(item.name)}">
          <div class="menu-title-block">
            <span class="menu-category">${escapeHtml(item.category)}</span>
            <h4>${escapeHtml(item.name)}</h4>
            <p class="menu-description">${escapeHtml(item.description)}</p>
          </div>
        </div>
        ${renderPriceMarkup(item)}
        <div class="card-footer">
          <small>${getViewCount(item.id)} views</small>
          <button class="ghost-link-button" type="button">View Item</button>
        </div>
      </div>
    `;

    card.querySelector(".ghost-link-button").addEventListener("click", () => trackDrinkView(item));
    els.menuGrid.appendChild(card);
  });
}

function renderPriceMarkup(item) {
  if (item.single_price) {
    return `
      <div class="price-grid single">
        <div class="price-box">
          <span>${item.category === "Add-ons" ? "Add-on Price" : "Price"}</span>
          <strong>${formatPeso(item.large_price)}</strong>
        </div>
      </div>
    `;
  }

  return `
    <div class="price-grid">
      <div class="price-box">
        <span>Medium</span>
        <strong>${formatPeso(item.medium_price)}</strong>
      </div>
      <div class="price-box">
        <span>Large</span>
        <strong>${formatPeso(item.large_price)}</strong>
      </div>
    </div>
  `;
}

function renderAdminTable() {
  els.adminTableBody.innerHTML = "";

  state.menuItems.forEach(item => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${escapeHtml(item.name)}</td>
      <td>${escapeHtml(item.category)}</td>
      <td>${formatAdminPrice(item, "medium")}</td>
      <td>${formatAdminPrice(item, "large")}</td>
      <td>
        <div class="table-actions">
          <button class="ghost-button" type="button" data-action="edit">Edit</button>
          <button class="danger-button" type="button" data-action="delete">Delete</button>
        </div>
      </td>
    `;

    row.querySelector('[data-action="edit"]').addEventListener("click", () => populateForm(item));
    row.querySelector('[data-action="delete"]').addEventListener("click", () => handleDelete(item.id));
    els.adminTableBody.appendChild(row);
  });
}

function formatAdminPrice(item, side) {
  if (item.single_price) {
    return side === "medium" ? formatPeso(item.large_price) : "Single";
  }
  return side === "medium" ? formatPeso(item.medium_price) : formatPeso(item.large_price);
}

function renderAnalytics() {
  els.analyticsList.innerHTML = "";

  const topItems = [...state.analytics.entries()]
    .sort((left, right) => right[1] - left[1])
    .slice(0, 5);

  if (!topItems.length) {
    els.analyticsList.innerHTML = '<div class="analytics-pill"><strong>No analytics yet</strong><span>Views appear when customers open item cards.</span></div>';
    return;
  }

  topItems.forEach(([id, count]) => {
    const item = state.menuItems.find(menuItem => String(menuItem.id) === String(id));
    if (!item) return;

    const pill = document.createElement("div");
    pill.className = "analytics-pill";
    pill.innerHTML = `
      <strong>${escapeHtml(item.name)}</strong>
      <span>${count} tracked views</span>
    `;
    els.analyticsList.appendChild(pill);
  });
}

function renderAuthState() {
  const isAuthed = Boolean(state.currentUser);
  els.authStatus.textContent = isAuthed
    ? `Signed in as ${state.currentUser.email || "Infinitea admin"}`
    : "Signed out";

  els.logoutButton.classList.toggle("hidden", !isAuthed);
  els.authCard.classList.toggle("hidden", isAuthed);
  els.editorCard.classList.toggle("hidden", !isAuthed);
}

async function handleLogin(event) {
  event.preventDefault();
  const email = document.getElementById("loginEmail").value.trim();
  const password = document.getElementById("loginPassword").value;

  if (state.usingSupabase) {
    const { error } = await state.supabase.auth.signInWithPassword({ email, password });
    if (error) {
      setStatus(`Login failed: ${error.message}`);
      return;
    }
    setStatus("Admin signed in.");
  } else {
    const demoEmail = window.DEMO_ADMIN_EMAIL || "admin@infinitea.local";
    const demoPassword = window.DEMO_ADMIN_PASSWORD || "InfiniteaAdmin2026!";

    if (email !== demoEmail || password !== demoPassword) {
      setStatus("Demo login failed. Use the configured Infinitea admin email and password.");
      return;
    }

    localStorage.setItem("infinitea-demo-user", JSON.stringify({ email }));
    setStatus("Infinitea admin unlocked.");
  }

  await refreshAuthState();
}

async function logout() {
  if (state.usingSupabase) {
    await state.supabase.auth.signOut();
  } else {
    localStorage.removeItem("infinitea-demo-user");
  }
  state.currentUser = null;
  renderAuthState();
  setStatus("Admin signed out.");
}

function toggleModal(open) {
  els.adminModal.classList.toggle("hidden", !open);
  els.adminModal.setAttribute("aria-hidden", String(!open));
}

async function handleMenuSubmit(event) {
  event.preventDefault();

  const mediumPrice = Number(els.itemMediumPrice.value);
  const largePrice = Number(els.itemLargePrice.value || els.itemMediumPrice.value);
  const payload = {
    id: els.itemId.value || crypto.randomUUID(),
    name: els.itemName.value.trim(),
    category: els.itemCategory.value,
    medium_price: mediumPrice,
    large_price: largePrice,
    single_price: mediumPrice === largePrice,
    description: els.itemDescription.value.trim()
  };

  if (!payload.name || !payload.category) {
    setStatus("Name and category are required.");
    return;
  }

  let imageUrl = "";
  const imageFile = els.itemImage.files[0];
  try {
    if (imageFile) {
      const optimizedBlob = await compressImage(imageFile);
      imageUrl = state.usingSupabase
        ? await uploadToSupabaseStorage(optimizedBlob)
        : await blobToDataUrl(optimizedBlob);
    }
  } catch (error) {
    console.error(error);
    setStatus("Image processing failed. Please try a different image.");
    return;
  }

  if (imageUrl) {
    payload.image_url = imageUrl;
  } else {
    const existing = state.menuItems.find(item => String(item.id) === String(payload.id));
    payload.image_url = existing?.image_url || makeMenuArtwork(payload.name, payload.category);
  }

  if (!payload.description) {
    payload.description = makeDescription(payload.category, payload.name);
  }

  if (state.usingSupabase) {
    const { error } = await state.supabase.from("menu_items").upsert(payload);
    if (error) {
      setStatus(`Save failed: ${error.message}`);
      return;
    }
    setStatus("Menu item saved to cloud.");
    await loadMenuItems();
  } else {
    const index = state.menuItems.findIndex(item => String(item.id) === String(payload.id));
    if (index >= 0) {
      state.menuItems[index] = payload;
    } else {
      state.menuItems.push(payload);
    }
    state.menuItems = normalizeMenuItems(state.menuItems);
    persistLocalMenu();
    setStatus("Menu item saved in demo mode.");
  }

  resetForm();
  render();
}

async function handleDelete(itemId) {
  if (!confirm("Delete this menu item?")) return;

  if (state.usingSupabase) {
    const { error } = await state.supabase.from("menu_items").delete().eq("id", itemId);
    if (error) {
      setStatus(`Delete failed: ${error.message}`);
      return;
    }
    await loadMenuItems();
    setStatus("Menu item deleted.");
  } else {
    state.menuItems = state.menuItems.filter(item => String(item.id) !== String(itemId));
    persistLocalMenu();
    setStatus("Menu item deleted in demo mode.");
  }

  render();
}

function populateForm(item) {
  els.itemId.value = item.id;
  els.itemName.value = item.name;
  els.itemCategory.value = item.category;
  els.itemMediumPrice.value = item.medium_price;
  els.itemLargePrice.value = item.large_price;
  els.itemDescription.value = item.description || "";
  toggleModal(true);
}

function resetForm() {
  els.menuForm.reset();
  els.itemId.value = "";
}

function trackDrinkView(item) {
  const current = getViewCount(item.id) + 1;
  state.analytics.set(String(item.id), current);
  renderAnalytics();

  if (state.usingSupabase) {
    state.supabase.from("menu_analytics").insert({
      menu_item_id: item.id,
      item_name: item.name,
      event_type: "view"
    }).then(({ error }) => {
      if (error) console.error(error);
    });
  } else {
    localStorage.setItem("infinitea-analytics", JSON.stringify(Object.fromEntries(state.analytics)));
  }
}

function getViewCount(itemId) {
  return state.analytics.get(String(itemId)) || 0;
}

function persistLocalMenu() {
  localStorage.setItem("infinitea-menu-items", JSON.stringify(state.menuItems));
  localStorage.setItem("infinitea-menu-version", MENU_STORAGE_VERSION);
}

function setStatus(message) {
  els.statusBanner.textContent = message;
}

function formatPeso(value) {
  return new Intl.NumberFormat("en-PH", {
    style: "currency",
    currency: "PHP",
    maximumFractionDigits: 0
  }).format(Number(value || 0));
}

function getLocalSession() {
  return JSON.parse(localStorage.getItem("infinitea-demo-user") || "null");
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function makeDescription(category, name) {
  if (category === "Add-ons") return `${name} add-on for customizing your drink.`;
  if (category === "Rice Meals") return `${name} rice meal from the Infinitea kitchen menu.`;
  if (category === "Snacks") return `${name} snack item from the Infinitea menu board.`;
  if (category === "Pasta") return `${name} pasta selection for a heavier meal.`;
  if (category === "Sandwich") return `${name} sandwich and toast item for a quick bite.`;
  if (category === "Wings") return `${name} wing platter from the savory menu.`;
  return `${name} from Infinitea's ${category.toLowerCase()} selection.`;
}

function makeMenuArtwork(label, category) {
  const theme = CATEGORY_THEMES[category] || CATEGORY_THEMES["Milk Tea"];
  const safeLabel = String(label)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
  const icon = renderIcon(theme.icon, theme.accent);
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 240">
      <defs>
        <linearGradient id="g" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stop-color="${theme.start}" />
          <stop offset="100%" stop-color="${theme.end}" />
        </linearGradient>
      </defs>
      <rect width="360" height="240" rx="28" fill="url(#g)" />
      <circle cx="300" cy="60" r="38" fill="rgba(255,255,255,0.18)" />
      <circle cx="70" cy="200" r="56" fill="rgba(255,255,255,0.12)" />
      ${icon}
      <text x="28" y="42" fill="rgba(255,255,255,0.88)" font-size="16" font-family="Arial, sans-serif" font-weight="700">${category}</text>
      <text x="28" y="188" fill="white" font-size="26" font-family="Arial, sans-serif" font-weight="700">${safeLabel}</text>
    </svg>
  `;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function renderIcon(kind, accent) {
  if (kind === "plate") {
    return `
      <ellipse cx="180" cy="118" rx="70" ry="22" fill="rgba(255,255,255,0.28)" />
      <circle cx="180" cy="100" r="52" fill="rgba(255,255,255,0.82)" />
      <circle cx="180" cy="100" r="32" fill="${accent}" opacity="0.26" />
    `;
  }

  if (kind === "toast") {
    return `
      <rect x="126" y="54" width="108" height="88" rx="22" fill="rgba(255,255,255,0.88)" />
      <rect x="142" y="68" width="76" height="54" rx="14" fill="${accent}" opacity="0.24" />
    `;
  }

  if (kind === "snack") {
    return `
      <path d="M138 54h84l14 88H124z" fill="rgba(255,255,255,0.88)" />
      <path d="M150 50h60" stroke="${accent}" stroke-width="6" stroke-linecap="round" />
      <path d="M152 92l16-22M176 96l14-22M198 92l14-22" stroke="${accent}" stroke-width="6" stroke-linecap="round" />
    `;
  }

  if (kind === "add") {
    return `
      <circle cx="180" cy="98" r="52" fill="rgba(255,255,255,0.88)" />
      <path d="M180 70v56M152 98h56" stroke="${accent}" stroke-width="10" stroke-linecap="round" />
    `;
  }

  if (kind === "mug") {
    return `
      <rect x="130" y="68" width="86" height="72" rx="18" fill="rgba(255,255,255,0.88)" />
      <path d="M216 82h16a16 16 0 0 1 0 32h-16" fill="none" stroke="rgba(255,255,255,0.88)" stroke-width="10" />
      <path d="M150 52c0 10-10 14-10 26M176 50c0 11-10 15-10 27M202 52c0 10-10 14-10 26" stroke="rgba(255,255,255,0.45)" stroke-width="6" stroke-linecap="round" fill="none" />
    `;
  }

  if (kind === "glass") {
    return `
      <path d="M138 52h84l-18 104h-48z" fill="rgba(255,255,255,0.88)" />
      <rect x="170" y="156" width="20" height="26" rx="8" fill="rgba(255,255,255,0.88)" />
      <rect x="146" y="78" width="68" height="54" rx="18" fill="${accent}" opacity="0.22" />
    `;
  }

  return `
    <path d="M138 52h84l-18 104h-48z" fill="rgba(255,255,255,0.88)" />
    <circle cx="176" cy="138" r="10" fill="${accent}" opacity="0.28" />
  `;
}

async function compressImage(file) {
  const bitmap = await createImageBitmap(file);
  const maxWidth = 1280;
  const scale = Math.min(1, maxWidth / bitmap.width);
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  const context = canvas.getContext("2d");
  context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  return new Promise(resolve => {
    canvas.toBlob(blob => resolve(blob || file), "image/jpeg", 0.8);
  });
}

async function blobToDataUrl(blob) {
  return new Promise(resolve => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.readAsDataURL(blob);
  });
}

async function uploadToSupabaseStorage(blob) {
  const fileName = `menu/${Date.now()}-${crypto.randomUUID()}.jpg`;
  const { error } = await state.supabase.storage
    .from("menu-images")
    .upload(fileName, blob, { contentType: "image/jpeg", upsert: false });

  if (error) {
    setStatus(`Image upload failed: ${error.message}`);
    throw error;
  }

  const { data } = state.supabase.storage.from("menu-images").getPublicUrl(fileName);
  return data.publicUrl;
}

function setupRealtime() {
  state.supabase
    .channel("menu-items-live")
    .on(
      "postgres_changes",
      { event: "*", schema: "public", table: "menu_items" },
      async () => {
        await loadMenuItems();
        render();
        setStatus("Menu updated in real time.");
      }
    )
    .subscribe();
}
