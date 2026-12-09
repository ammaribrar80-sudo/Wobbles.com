const STORAGE_KEY = "laundre.marketplace.demo.v1";
const DEMO_PICKER_ID = "preview-picker";
const RAILPAR = { latitude: 23.6978176, longitude: 86.9677968 };
const MAX_NEARBY_KM = 8;
const ORDER_STAGES = [
  "Booking Confirmed",
  "Picker Assigned",
  "Pickup in Progress",
  "Clothes Collected",
  "Received by Laundry Shop",
  "Cleaning in Progress",
  "Quality Check",
  "Ready for Delivery",
  "Out for Delivery",
  "Delivered",
];
const SERVICE_CATALOG = [
  { id: "wash-fold", name: "Wash & Fold", unit: "kg", defaultPrice: 90, detail: "Washed, dried and folded with care." },
  { id: "dry-cleaning", name: "Dry Cleaning", unit: "item", defaultPrice: 180, detail: "For pieces that need a gentler clean." },
  { id: "ironing", name: "Ironing", unit: "item", defaultPrice: 35, detail: "A crisp finish, ready to wear." },
  { id: "premium", name: "Premium Care", unit: "item", defaultPrice: 250, detail: "Extra consideration for special garments." },
  { id: "express", name: "Express Service", unit: "order", defaultPrice: 120, detail: "Priority handling. Confirm timing with the shop." },
];
const EDITORIAL_IMAGES = [
  "https://images.unsplash.com/photo-1517677208171-0bc6725a3e60?auto=format&fit=crop&w=900&q=82",
  "https://images.unsplash.com/photo-1545173168-9f1947eebb7f?auto=format&fit=crop&w=900&q=82",
  "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=900&q=82",
  "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=900&q=82",
  "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=82",
  "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=900&q=82",
  "https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?auto=format&fit=crop&w=900&q=82",
  "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=82",
];
const SHOPS = [
  { id: "tumbledry", name: "Tumbledry Dry Clean & Laundry Service", address: "Burnpur Road, near Police Line", phone: "080 4809 1389", rating: 4.6, reviewCount: 76, latitude: 23.6926512, longitude: 86.9487018, turnaround: "24–48 hrs", services: ["wash-fold", "dry-cleaning", "ironing", "premium", "express"], prices: { "wash-fold": 90, "dry-cleaning": 180, ironing: 35, premium: 250, express: 120 } },
  { id: "vervel", name: "Vervel Dry Cleaners", address: "T.P. Market, Hutton Road", phone: "081457 04884", rating: 4.4, reviewCount: 14, latitude: 23.687007, longitude: 86.9707673, turnaround: "24–48 hrs", services: ["wash-fold", "dry-cleaning", "ironing", "express"], prices: { "wash-fold": 85, "dry-cleaning": 175, ironing: 32, express: 130 } },
  { id: "micro", name: "Micro Dry Cleaners", address: "S.B. Gorai Road", phone: "070013 90789", rating: 4.8, reviewCount: 178, latitude: 23.6879815, longitude: 86.9520044, turnaround: "24–48 hrs", services: ["wash-fold", "dry-cleaning", "ironing", "premium"], prices: { "wash-fold": 95, "dry-cleaning": 190, ironing: 40, premium: 260 } },
  { id: "dhobilite", name: "DhobiLite Dry Clean & Laundry Service", address: "H.P. Gas Building, S.B. Gorai Road", phone: "093320 12903", rating: 4.5, reviewCount: 52, latitude: 23.6840154, longitude: 86.9562764, turnaround: "24–48 hrs", services: ["wash-fold", "dry-cleaning", "ironing", "premium", "express"], prices: { "wash-fold": 90, "dry-cleaning": 180, ironing: 35, premium: 240, express: 150 } },
  { id: "ok-laundry", name: "O.K Laundry", address: "Chelidanga Road, near Barrett Club", phone: "095631 28586", rating: 4.8, reviewCount: 46, latitude: 23.6897193, longitude: 86.9530013, turnaround: "24–48 hrs", services: ["wash-fold", "ironing", "express"], prices: { "wash-fold": 80, ironing: 30, express: 120 } },
  { id: "bandbox", name: "Band box Dyers & Drycleaners", address: "Bastin Bazar", phone: "098322 83515", rating: 3.9, reviewCount: 41, latitude: 23.6866764, longitude: 86.9715625, turnaround: "24–48 hrs", services: ["dry-cleaning", "ironing", "premium"], prices: { "dry-cleaning": 170, ironing: 35, premium: 260 } },
  { id: "washmart", name: "Washmart Laundry & Dry Clean", address: "Vidyasagar Sarani", phone: "072177 97548", rating: 5.0, reviewCount: 2, latitude: 23.692646, longitude: 86.9423342, turnaround: "24–48 hrs", services: ["wash-fold", "dry-cleaning", "ironing", "express"], prices: { "wash-fold": 95, "dry-cleaning": 185, ironing: 38, express: 140 } },
  { id: "delhi-washing", name: "DELHI WASHING (machine dry cleaners)", address: "S.P. Mukherjee Road", phone: "", rating: 5.0, reviewCount: 11, latitude: 23.6801064, longitude: 86.9918246, turnaround: "24–48 hrs", services: ["wash-fold", "dry-cleaning", "ironing"], prices: { "wash-fold": 85, "dry-cleaning": 165, ironing: 30 } },
];

const elements = {
  headerLocation: document.querySelector("#header-location"),
  headerLocationLabel: document.querySelector("#header-location-label"),
  heroLocation: document.querySelector("#hero-location"),
  heroSearchForm: document.querySelector("#hero-search-form"),
  locationStatus: document.querySelector("#location-status"),
  shopGrid: document.querySelector("#shop-grid"),
  filters: document.querySelector("#category-filters"),
  nearbyButton: document.querySelector("#use-my-location"),
  dashboard: document.querySelector("#dashboard-content"),
  roleButtons: document.querySelectorAll(".role-switcher [data-role]"),
  bookingDialog: document.querySelector("#booking-dialog"),
  bookingForm: document.querySelector("#booking-form"),
  bookingServices: document.querySelector("#booking-services"),
  bookingAddress: document.querySelector("#booking-address"),
  bookingSavedAddress: document.querySelector("#booking-saved-address"),
  bookingPayment: document.querySelector("#payment-method"),
  bookingDate: document.querySelector("#pickup-date"),
  bookingName: document.querySelector("#customer-name"),
  bookingPhone: document.querySelector("#customer-phone"),
  bookingCity: document.querySelector("#booking-city"),
  bookingPostcode: document.querySelector("#booking-postcode"),
  bookingSlot: document.querySelector("#pickup-slot"),
  bookingNotes: document.querySelector("#pickup-notes"),
  bookingShopName: document.querySelector("#booking-shop-name"),
  bookingStepLabel: document.querySelector("#booking-step-label"),
  bookingPrice: document.querySelector("#booking-price-preview"),
  bookingNext: document.querySelector("#booking-next"),
  bookingBack: document.querySelector("#booking-back"),
  bookingConfirm: document.querySelector("#booking-confirm"),
  bookingError: document.querySelector("#booking-error"),
  bookingReview: document.querySelector("#booking-review"),
  shopDialog: document.querySelector("#shop-dialog"),
  shopDetail: document.querySelector("#shop-detail-content"),
  roleDialog: document.querySelector("#role-dialog"),
  toastRegion: document.querySelector("#toast-region"),
};

const DEFAULT_PROFILE = { name: "", phone: "", email: "", address: "", addresses: [], city: "Asansol", postcode: "" };
let storageNotice = "";
let state = loadState();
let activeFilter = "all";
let activeCoordinates = { ...RAILPAR };
let activeLocation = "Railpar, Asansol";
let hasCuratedListings = true;
let selectedShopId = null;
let bookingStep = 1;
let toastTimer = 0;
let revealObserver = null;

function defaultState() {
  return {
    role: "customer",
    orders: [],
    profile: { ...DEFAULT_PROFILE, addresses: [] },
    pickerAvailable: false,
    ownerAvailable: true,
    ownerShopId: SHOPS[0].id,
    ownerName: "Neighbourhood Laundry",
    ownerPhone: "",
    ownerHours: "9:00 AM – 8:00 PM",
    pickerProfile: { name: "Demo pickup partner", phone: "" },
    prices: Object.fromEntries(SHOPS.map((shop) => [shop.id, { ...shop.prices }])),
    services: Object.fromEntries(SHOPS.map((shop) => [shop.id, [...shop.services]])),
  };
}

function loadState() {
  const defaults = defaultState();
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return defaults;
    const saved = JSON.parse(stored);
    const profile = { ...defaults.profile, ...(saved.profile || {}) };
    profile.addresses = Array.isArray(profile.addresses) ? profile.addresses.filter((address) => typeof address === "string" && address.trim()) : [];
    if (!profile.addresses.length && profile.address) profile.addresses.push(profile.address);
    return {
      ...defaults,
      ...saved,
      profile,
      orders: Array.isArray(saved.orders) ? saved.orders : [],
      prices: { ...defaults.prices, ...(saved.prices || {}) },
      services: { ...defaults.services, ...(saved.services || {}) },
      pickerProfile: { ...defaults.pickerProfile, ...(saved.pickerProfile || {}) },
    };
  } catch (error) {
    storageNotice = "Saved demo data could not be read. A fresh local preview is open; your existing browser data was not changed.";
    console.error("LAUNDRÉ demo storage could not be read:", error);
    return defaults;
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    return true;
  } catch (error) {
    console.error("LAUNDRÉ demo data could not be saved:", error);
    showToast("This browser could not save the demo update. The change is temporary and will be lost on refresh.");
    return false;
  }
}

function escapeHtml(value = "") {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[character]);
}

function formatPrice(value) {
  return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(value);
}

function formatOrderServices(order) {
  return (order.lines || []).map((line) => `${line.name} · ${line.quantity} ${line.unit}`).join(", ") || "Services not listed";
}

function getShop(shopId) {
  return SHOPS.find((shop) => shop.id === shopId) || SHOPS[0];
}

function getShopPrice(shopId, serviceId) {
  const shop = getShop(shopId);
  return Number(state.prices[shopId]?.[serviceId] ?? shop.prices[serviceId] ?? SERVICE_CATALOG.find((item) => item.id === serviceId)?.defaultPrice ?? 0);
}

function getShopServices(shopId) {
  const shop = getShop(shopId);
  const services = state.services[shopId];
  return Array.isArray(services) ? services.filter((id) => SERVICE_CATALOG.some((service) => service.id === id)) : shop.services;
}

function distanceInKm(latitude1, longitude1, latitude2, longitude2) {
  const radians = (degrees) => (degrees * Math.PI) / 180;
  const dLat = radians(latitude2 - latitude1);
  const dLon = radians(longitude2 - longitude1);
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(radians(latitude1)) * Math.cos(radians(latitude2)) * Math.sin(dLon / 2) ** 2;
  return 6371 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function mapsSearchUrl(shop) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${shop.name}, ${shop.address}, Asansol`)}`;
}

function mapsDirectionsUrl(shop) {
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(`${shop.latitude},${shop.longitude}`)}`;
}

function updateLocationLinks(query) {
  const url = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`laundry near ${query}`)}`;
  document.querySelectorAll("[data-google-search-link]").forEach((link) => { link.href = url; });
  const mapsLink = document.querySelector("#google-maps-search");
  if (mapsLink) mapsLink.href = url;
  const directoryLink = document.querySelector("#maps-directory-link");
  if (directoryLink) directoryLink.href = url;
}

function setLocationStatus(message, mode = "") {
  elements.locationStatus.textContent = message;
  elements.locationStatus.dataset.state = mode;
}

function categoryName(id) {
  return SERVICE_CATALOG.find((service) => service.id === id)?.name || id;
}

function renderShopGrid() {
  if (!hasCuratedListings) {
    elements.shopGrid.innerHTML = `<div class="empty-state"><strong>No LAUNDRÉ preview listings near ${escapeHtml(activeLocation)} yet.</strong>Open the live Google Maps search below for current local businesses.</div>`;
    return;
  }
  const visibleShops = SHOPS
    .map((shop) => ({ ...shop, distance: distanceInKm(activeCoordinates.latitude, activeCoordinates.longitude, shop.latitude, shop.longitude) }))
    .filter((shop) => shop.distance <= MAX_NEARBY_KM)
    .filter((shop) => getShopServices(shop.id).length > 0)
    .filter((shop) => activeFilter === "all" || getShopServices(shop.id).includes(activeFilter))
    .sort((a, b) => a.distance - b.distance);

  if (!visibleShops.length) {
    const filterLabel = activeFilter === "all" ? "in this location" : `offering ${categoryName(activeFilter).toLowerCase()} here`;
    elements.shopGrid.innerHTML = `<div class="empty-state"><strong>No preview listings ${filterLabel}.</strong>Try another care filter or open the live Google Maps search for current businesses.</div>`;
    return;
  }

  elements.shopGrid.innerHTML = visibleShops.map((shop, index) => {
    const shopImage = EDITORIAL_IMAGES[SHOPS.findIndex((item) => item.id === shop.id) % EDITORIAL_IMAGES.length];
    const availableServices = getShopServices(shop.id);
    const acceptingOrders = shop.id !== state.ownerShopId || state.ownerAvailable;
    const tags = availableServices.slice(0, 3).map((service) => `<span>${escapeHtml(categoryName(service))}</span>`).join("");
    const cheapestServiceId = availableServices.reduce((cheapest, serviceId) =>
      getShopPrice(shop.id, serviceId) < getShopPrice(shop.id, cheapest) ? serviceId : cheapest,
    availableServices[0]);
    const minPrice = getShopPrice(shop.id, cheapestServiceId);
    const minPriceUnit = SERVICE_CATALOG.find((service) => service.id === cheapestServiceId).unit;
    return `
      <article class="shop-card" data-reveal style="--reveal-delay:${index * 55}ms">
        <button class="shop-card-image" type="button" data-open-shop="${escapeHtml(shop.id)}" aria-label="View ${escapeHtml(shop.name)} details">
          <img src="${shopImage}" alt="Editorial laundry-care image; not a photograph of ${escapeHtml(shop.name)}" loading="lazy" />
          <span class="image-tag">EDITORIAL IMAGE · NOT THE SHOP</span>
        </button>
        <div class="shop-card-top">
          <h3>${escapeHtml(shop.name)}</h3>
          <span class="shop-rating"><span>★</span> ${shop.rating.toFixed(1)} <small>(${shop.reviewCount})</small></span>
        </div>
        <div class="shop-card-meta"><span>${shop.distance.toFixed(1)} km away</span><span>${acceptingOrders ? `${escapeHtml(shop.turnaround)} · estimate` : "Not accepting preview orders"}</span></div>
        <div class="shop-card-tags">${tags}</div>
        <div class="shop-card-bottom">
          <span class="starting-price">DEMO FROM <strong>${formatPrice(minPrice)}</strong> / ${escapeHtml(minPriceUnit)}</span>
          <button class="shop-card-action" type="button" data-open-shop="${escapeHtml(shop.id)}">View shop <span aria-hidden="true">↗</span></button>
        </div>
      </article>`;
  }).join("");

  if (revealObserver) {
    elements.shopGrid.querySelectorAll("[data-reveal]").forEach((node) => revealObserver.observe(node));
  }
}

function updateFilterButtons() {
  elements.filters.querySelectorAll("[data-filter]").forEach((button) => {
    const selected = button.dataset.filter === activeFilter;
    button.classList.toggle("is-active", selected);
    button.setAttribute("aria-pressed", String(selected));
  });
}

function openShopDetails(shopId) {
  const shop = getShop(shopId);
  const acceptingOrders = shop.id !== state.ownerShopId || state.ownerAvailable;
  const image = EDITORIAL_IMAGES[SHOPS.findIndex((item) => item.id === shop.id) % EDITORIAL_IMAGES.length];
  const services = getShopServices(shop.id).map((serviceId) => {
    const service = SERVICE_CATALOG.find((item) => item.id === serviceId);
    return `<span><span>${escapeHtml(service.name)} <small>/ ${escapeHtml(service.unit)}</small></span><strong>${formatPrice(getShopPrice(shop.id, serviceId))}</strong></span>`;
  }).join("");

  elements.shopDetail.innerHTML = `
    <div class="shop-detail-image">
      <img src="${image}" alt="Editorial laundry-care image, not a photograph of ${escapeHtml(shop.name)}" />
      <span class="image-tag">EDITORIAL IMAGE · NOT THE SHOP</span>
    </div>
    <div class="shop-detail-body">
      <div class="shop-detail-heading">
        <div><p class="step-kicker">LOCAL PARTNER · ASANSOL</p><h2 id="shop-dialog-title">${escapeHtml(shop.name)}</h2><p>${escapeHtml(shop.address)}</p></div>
        <span class="shop-detail-rating">★ ${shop.rating.toFixed(1)} <small>(${shop.reviewCount})</small></span>
      </div>
      <div class="shop-detail-columns">
        <div><h3>CARE MENU <span class="optional-label">ILLUSTRATIVE DEMO PRICES</span></h3><div class="shop-service-list">${services}</div></div>
        <div><h3>GOOD TO KNOW</h3><div class="shop-detail-meta"><span>Estimated turnaround: ${escapeHtml(shop.turnaround)}</span><span>Approx. ${distanceInKm(activeCoordinates.latitude, activeCoordinates.longitude, shop.latitude, shop.longitude).toFixed(1)} km from your selected area</span><span>Call: ${shop.phone ? `<a href="tel:${escapeHtml(shop.phone.replace(/[^\d+]/g, ""))}">${escapeHtml(shop.phone)}</a>` : "No public phone listed"}</span><span>Confirm current services and prices with the shop.</span></div></div>
      </div>
      <div class="shop-detail-actions">
        <button class="button button-primary" type="button" data-book-shop="${escapeHtml(shop.id)}" ${acceptingOrders ? "" : "disabled"}>${acceptingOrders ? "Choose services" : "Not accepting preview orders"} <span aria-hidden="true">↗</span></button>
        <a class="button button-secondary" href="${mapsSearchUrl(shop)}" target="_blank" rel="noopener noreferrer">Shop photos &amp; reviews <span aria-hidden="true">↗</span></a>
        <a class="button button-secondary" href="${mapsDirectionsUrl(shop)}" target="_blank" rel="noopener noreferrer">Directions <span aria-hidden="true">↗</span></a>
      </div>
    </div>`;
  elements.shopDialog.showModal();
}

function getSelectedBookingLines() {
  const lines = [];
  elements.bookingServices.querySelectorAll("[data-service-check]:checked").forEach((checkbox) => {
    const service = SERVICE_CATALOG.find((item) => item.id === checkbox.value);
    const quantity = service.unit === "order" ? 1 : Number(elements.bookingServices.querySelector(`[data-service-quantity="${service.id}"]`).value);
    lines.push({ id: service.id, name: service.name, unit: service.unit, quantity, unitPrice: getShopPrice(selectedShopId, service.id), lineTotal: quantity * getShopPrice(selectedShopId, service.id) });
  });
  return lines;
}

function renderBookingServices(shop) {
  elements.bookingServices.innerHTML = getShopServices(shop.id).map((serviceId) => {
    const service = SERVICE_CATALOG.find((item) => item.id === serviceId);
    const price = getShopPrice(shop.id, serviceId);
    return `
      <label class="booking-service ${service.unit === "order" ? "booking-service-express" : ""}">
        <input type="checkbox" data-service-check value="${service.id}" aria-label="Select ${escapeHtml(service.name)}" />
        <span class="booking-service-name">${escapeHtml(service.name)}<small>${escapeHtml(service.detail)}</small></span>
        <span class="booking-service-price">${formatPrice(price)} / ${escapeHtml(service.unit)}</span>
        <input class="booking-service-quantity" type="number" min="1" max="30" value="${service.unit === "kg" ? 3 : 2}" data-service-quantity="${service.id}" aria-label="${escapeHtml(service.name)} quantity" ${service.unit === "order" ? "hidden disabled" : "disabled required"} />
      </label>`;
  }).join("");
  elements.bookingServices.querySelectorAll("[data-service-check]").forEach((checkbox) => {
    checkbox.addEventListener("change", () => {
      const quantity = elements.bookingServices.querySelector(`[data-service-quantity="${checkbox.value}"]`);
      if (quantity && quantity.type !== "hidden") quantity.disabled = !checkbox.checked;
      updateBookingPrice();
    });
  });
  elements.bookingServices.querySelectorAll("[data-service-quantity]").forEach((quantity) => quantity.addEventListener("input", updateBookingPrice));
}

function updateBookingPrice() {
  const lines = getSelectedBookingLines();
  const total = lines.reduce((sum, line) => sum + line.lineTotal, 0);
  elements.bookingPrice.innerHTML = total ? `ESTIMATED TOTAL <strong>${formatPrice(total)}</strong>` : "Choose a service to begin";
  return { lines, total };
}

function setBookingStep(step) {
  bookingStep = step;
  elements.bookingForm.querySelectorAll("[data-booking-step]").forEach((section) => {
    section.hidden = Number(section.dataset.bookingStep) !== step;
    section.classList.toggle("is-current", Number(section.dataset.bookingStep) === step);
  });
  elements.bookingStepLabel.textContent = `${String(step).padStart(2, "0")} / 03`;
  elements.bookingBack.hidden = step === 1;
  elements.bookingNext.hidden = step === 3;
  elements.bookingConfirm.hidden = step !== 3;
  elements.bookingError.textContent = "";
  if (step === 3) renderBookingReview();
}

function validateBookingStep(step) {
  if (step === 1) {
    const selected = [...elements.bookingServices.querySelectorAll("[data-service-check]:checked")];
    if (!selected.length) {
      elements.bookingError.textContent = "Choose at least one service to continue.";
      return false;
    }
    for (const checkbox of selected) {
      const quantity = elements.bookingServices.querySelector(`[data-service-quantity="${checkbox.value}"]`);
      if (quantity && !quantity.reportValidity()) return false;
    }
    return true;
  }
  const currentStep = elements.bookingForm.querySelector(`[data-booking-step="${step}"]`);
  const controls = [...currentStep.querySelectorAll("input[required], select[required], textarea[required]")];
  for (const control of controls) {
    if (!control.reportValidity()) return false;
  }
  return true;
}

function renderBookingReview() {
  const { lines, total } = updateBookingPrice();
  const date = elements.bookingDate.value ? new Date(`${elements.bookingDate.value}T12:00:00`).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" }) : "";
  const serviceRows = lines.map((line) => `<div class="review-line"><span>${escapeHtml(line.name)} · ${line.quantity} ${escapeHtml(line.unit)} × ${formatPrice(line.unitPrice)}</span><strong>${formatPrice(line.lineTotal)}</strong></div>`).join("");
  elements.bookingReview.innerHTML = `
    ${serviceRows}
    <div class="review-line"><span>Pickup · ${escapeHtml(date)} · ${escapeHtml(elements.bookingSlot.value)}</span><strong>Included</strong></div>
    <div class="review-line"><span>To · ${escapeHtml(elements.bookingAddress.value)}, ${escapeHtml(elements.bookingCity.value)} ${escapeHtml(elements.bookingPostcode.value)}</span><strong></strong></div>
    <div class="review-line"><span>Contact · ${escapeHtml(elements.bookingName.value)} · ${escapeHtml(elements.bookingPhone.value)}</span><strong></strong></div>
    <div class="review-line"><span>Payment preference</span><strong>${escapeHtml(elements.bookingPayment.selectedOptions[0].textContent)}</strong></div>
    <div class="review-line review-total"><span>INDICATIVE TOTAL · DEMO PRICING</span><strong>${formatPrice(total)}</strong></div>`;
}

function openBooking(shopId) {
  selectedShopId = shopId;
  const shop = getShop(shopId);
  if (shop.id === state.ownerShopId && !state.ownerAvailable) {
    showToast("This preview shop is marked unavailable and cannot accept a demo booking.");
    return;
  }
  if (!getShopServices(shop.id).length) {
    showToast("This preview shop has no active services right now.");
    return;
  }
  const profile = state.profile;
  elements.bookingShopName.textContent = `${shop.name} · ${shop.address}`;
  elements.bookingAddress.value = profile.address || "";
  elements.bookingCity.value = profile.city || "Asansol";
  elements.bookingPostcode.value = profile.postcode || "";
  elements.bookingName.value = profile.name || "";
  elements.bookingPhone.value = profile.phone || "";
  const savedAddresses = profile.addresses || [];
  elements.bookingSavedAddress.innerHTML = `<option value="">Choose a saved address…</option>${savedAddresses.map((address, index) => `<option value="${index}">${escapeHtml(address)}</option>`).join("")}`;
  elements.bookingSavedAddress.value = "";
  elements.bookingNotes.value = "";
  elements.bookingDate.min = localDateValue(new Date());
  elements.bookingDate.value = "";
  elements.bookingSlot.value = "";
  renderBookingServices(shop);
  updateBookingPrice();
  setBookingStep(1);
  elements.shopDialog.close();
  elements.bookingDialog.showModal();
}

function localDateValue(date) {
  const local = new Date(date.getTime() - date.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 10);
}

function createDemoOrder() {
  const shop = getShop(selectedShopId);
  const { lines, total } = updateBookingPrice();
  if (!lines.length) {
    setBookingStep(1);
    elements.bookingError.textContent = "Choose at least one service before confirming.";
    return;
  }
  const order = {
    id: `LD-${Date.now().toString(36).toUpperCase()}`,
    shopId: shop.id,
    shopName: shop.name,
    customerName: elements.bookingName.value.trim(),
    customerPhone: elements.bookingPhone.value.trim(),
    address: elements.bookingAddress.value.trim(),
    city: elements.bookingCity.value.trim(),
    postcode: elements.bookingPostcode.value.trim(),
    pickupDate: elements.bookingDate.value,
    pickupSlot: elements.bookingSlot.value,
    paymentMethod: elements.bookingPayment.value,
    paymentStatus: "not_processed",
    notes: elements.bookingNotes.value.trim(),
    lines,
    total,
    status: ORDER_STAGES[0],
    statusIndex: 0,
    shopDecision: "pending",
    pickerName: "",
    cancelled: false,
    createdAt: new Date().toISOString(),
    history: [{ status: ORDER_STAGES[0], at: new Date().toISOString(), note: "Demo order created in this browser." }],
    events: [],
  };
  state.orders.unshift(order);
  const previousProfile = state.profile;
  const previousRole = state.role;
  const addresses = [...(state.profile.addresses || [])];
  if (order.address && !addresses.includes(order.address) && addresses.length < 5) addresses.push(order.address);
  state.profile = { ...state.profile, addresses, name: order.customerName, phone: order.customerPhone, address: order.address, city: order.city, postcode: order.postcode };
  state.role = "customer";
  if (!saveState()) {
    state.orders = state.orders.filter((item) => item !== order);
    state.profile = previousProfile;
    state.role = previousRole;
    return;
  }
  elements.bookingDialog.close();
  renderDashboard();
  showToast(`Demo order ${order.id} saved on this device. No pickup has been dispatched.`);
  window.setTimeout(() => openTracking(order.id), 160);
}

function addOrderEvent(order, note) {
  order.events = Array.isArray(order.events) ? order.events : [];
  order.events.unshift({ note, at: new Date().toISOString() });
}

function setOrderStage(order, nextStage, note) {
  const expectedIndex = order.statusIndex + 1;
  if (ORDER_STAGES[expectedIndex] !== nextStage) {
    showToast("That demo status cannot be set yet. Complete the previous handoff first.");
    return false;
  }
  order.statusIndex = expectedIndex;
  order.status = nextStage;
  order.history = Array.isArray(order.history) ? order.history : [];
  order.history.push({ status: nextStage, at: new Date().toISOString(), note });
  if (!saveState()) {
    order.statusIndex = expectedIndex - 1;
    order.status = ORDER_STAGES[order.statusIndex];
    order.history.pop();
    return false;
  }
  renderDashboard();
  showToast(`${nextStage} recorded in the local demo timeline.`);
  return true;
}

function openTracking(orderId) {
  const order = state.orders.find((item) => item.id === orderId);
  if (!order) {
    showToast("That order is no longer available in this browser.");
    return;
  }
  const shop = getShop(order.shopId);
  const historyByStage = new Map((order.history || []).map((entry) => [entry.status, entry]));
  const timeline = ORDER_STAGES.map((stage, index) => {
    const entry = historyByStage.get(stage);
    const className = index < order.statusIndex ? "is-done" : index === order.statusIndex ? "is-now" : "";
    const time = entry ? new Date(entry.at).toLocaleString("en-IN", { day: "numeric", month: "short", hour: "numeric", minute: "2-digit" }) : "UP NEXT";
    return `<li class="timeline-item ${className}"><span class="timeline-marker">${index < order.statusIndex ? "✓" : String(index + 1).padStart(2, "0")}</span><div><strong>${stage}</strong><small>${escapeHtml(time)}</small>${entry?.note ? `<p>${escapeHtml(entry.note)}</p>` : ""}</div></li>`;
  }).join("");
  const eventHistory = (order.events || []).map((event) => `<p class="tracking-event">${escapeHtml(event.note)} <time>${escapeHtml(new Date(event.at).toLocaleString("en-IN", { day: "numeric", month: "short", hour: "numeric", minute: "2-digit" }))}</time></p>`).join("");
  const trackingDialog = document.createElement("dialog");
  trackingDialog.className = "app-dialog tracking-dialog";
  trackingDialog.setAttribute("aria-labelledby", "tracking-title");
  trackingDialog.innerHTML = `
    <button class="dialog-close" type="button" aria-label="Close order tracking">×</button>
    <div class="tracking-body">
      <p class="step-kicker">ORDER ${escapeHtml(order.id)} · DEVELOPMENT MODE</p>
      <h2 id="tracking-title">Your fresh things,<br /><em>on their way.</em></h2>
      <div class="tracking-summary"><span>${escapeHtml(order.shopName)}</span><strong>${escapeHtml(order.cancelled ? "Declined by shop" : order.status)}</strong><small>${escapeHtml(order.pickupDate)} · ${escapeHtml(order.pickupSlot)}</small><small>Payment preference: ${escapeHtml(order.paymentMethod || "not selected")} · not processed</small><small>${escapeHtml(formatOrderServices(order))}</small></div>
      ${order.cancelled ? '<p class="payment-demo-note">The shop declined this local demo request. No real booking was sent.</p>' : ""}
      <div class="tracking-map">
        <span class="map-pin" aria-hidden="true">⌖</span>
        <div><strong>Local demo tracking</strong><small>No live picker location is available in this preview.</small></div>
        <a href="${mapsDirectionsUrl(shop)}" target="_blank" rel="noopener noreferrer" aria-label="Open shop directions in Google Maps">↗</a>
      </div>
      <ol class="order-timeline">${timeline}</ol>
      ${eventHistory ? `<div class="tracking-events"><h3>HANDOFF NOTES</h3>${eventHistory}</div>` : ""}
      <p class="tracking-total">INDICATIVE DEMO TOTAL <strong>${formatPrice(order.total)}</strong></p>
    </div>`;
  document.body.append(trackingDialog);
  trackingDialog.showModal();
  trackingDialog.querySelector(".dialog-close").addEventListener("click", () => {
    trackingDialog.close();
    trackingDialog.remove();
  });
  trackingDialog.addEventListener("click", (event) => {
    if (event.target === trackingDialog) {
      trackingDialog.close();
      trackingDialog.remove();
    }
  });
  trackingDialog.addEventListener("close", () => trackingDialog.remove(), { once: true });
}

function showToast(message) {
  if (!elements.toastRegion) return;
  elements.toastRegion.innerHTML = `<div class="toast">${escapeHtml(message)}</div>`;
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => { elements.toastRegion.replaceChildren(); }, 4200);
}

function orderHistoryMarkup(orders, actionLabel = "Track order") {
  if (!orders.length) return `<div class="empty-orders"><strong>Nothing in the basket, yet.</strong>Your demo bookings will appear here. No real pickup will be scheduled.</div>`;
  return `<div class="order-list">${orders.map((order) => {
    const status = order.cancelled ? "Declined by shop" : order.status;
    return `<article class="order-row"><div><h5>${escapeHtml(order.shopName)} <span class="order-id">${escapeHtml(order.id)}</span></h5><p>${escapeHtml(order.pickupDate)} · ${escapeHtml(order.pickupSlot)}<br />${escapeHtml(status)} · ${formatPrice(order.total)} indicative<br />${escapeHtml(formatOrderServices(order))}</p></div><div class="order-row-actions"><button class="mini-button" type="button" data-track-order="${escapeHtml(order.id)}">${actionLabel}</button></div></article>`;
  }).join("")}</div>`;
}

function renderCustomerDashboard() {
  const orders = [...state.orders].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  const activeOrders = orders.filter((order) => !order.cancelled && order.status !== "Delivered");
  const profile = state.profile;
  const savedAddresses = profile.addresses || [];
  const savedAddressesMarkup = savedAddresses.length
    ? `<div class="saved-address-list">${savedAddresses.map((address, index) => `<div class="saved-address-row"><span>${escapeHtml(address)}</span><div><button class="mini-button" type="button" data-use-saved-address="${index}">Use</button><button class="mini-button danger" type="button" data-remove-saved-address="${index}">Remove</button></div></div>`).join("")}</div>`
    : `<p class="panel-subtitle">Save an address below to reuse it next time.</p>`;
  return `
    <div class="dashboard-head"><div><h3>Your order room</h3><p>Saved profile, addresses and demo order history.</p></div><a class="button button-primary" href="#discover">Find a laundry <span aria-hidden="true">↗</span></a></div>
    <div class="dashboard-stats"><div class="dashboard-stat"><span>Active demo orders</span><strong>${activeOrders.length}</strong></div><div class="dashboard-stat"><span>All demo orders</span><strong>${orders.length}</strong></div><div class="dashboard-stat"><span>Saved pickup addresses</span><strong>${String(savedAddresses.length).padStart(2, "0")}</strong></div></div>
    <div class="dashboard-columns">
      <section class="dashboard-panel"><h4>Order history</h4><p class="panel-subtitle">Status updates are changed manually in the partner role previews.</p>${orderHistoryMarkup(orders)}</section>
      <section class="dashboard-panel"><h4>Your details &amp; addresses</h4><p class="panel-subtitle">Saved in this browser only. Not sent to a service.</p>${savedAddressesMarkup}
        <form class="profile-form" id="customer-profile-form">
          <label>Name<input name="name" value="${escapeHtml(profile.name)}" autocomplete="name" required minlength="2" /></label>
          <label>Mobile<input name="phone" value="${escapeHtml(profile.phone)}" type="tel" autocomplete="tel" pattern="(?:\\+|[0-9]|\\(|\\)|\\s|-){10,18}" required /></label>
          <label>Email <span class="optional-label">OPTIONAL</span><input name="email" value="${escapeHtml(profile.email)}" type="email" autocomplete="email" /></label>
          <label>Saved pickup address<textarea name="address" rows="2" required minlength="8">${escapeHtml(profile.address)}</textarea></label>
          <div class="form-grid"><label>City<input name="city" value="${escapeHtml(profile.city || "Asansol")}" required /></label><label>PIN code<input name="postcode" value="${escapeHtml(profile.postcode)}" inputmode="numeric" pattern="[0-9]{6}" maxlength="6" required /></label></div>
          <button class="button button-primary" type="submit">Save in this browser <span aria-hidden="true">↗</span></button>
        </form>
      </section>
    </div>`;
}

function pickerOrderAction(order) {
  if (order.cancelled || order.status === "Delivered") return null;
  if (order.shopDecision !== "accepted") return null;
  if (order.status === "Booking Confirmed") return { label: "Accept demo pickup", next: "Picker Assigned" };
  if (order.status === "Picker Assigned") return { label: "Start pickup", next: "Pickup in Progress" };
  if (order.status === "Pickup in Progress") return { label: "Confirm clothes collected", next: "Clothes Collected" };
  if (order.status === "Ready for Delivery") return { label: "Start return delivery", next: "Out for Delivery" };
  if (order.status === "Out for Delivery") return { label: "Confirm delivered", next: "Delivered" };
  return null;
}

function renderPickerDashboard() {
  const assigned = state.orders.filter((order) => !order.cancelled && order.shopDecision === "accepted" && order.status !== "Delivered");
  const completed = state.orders.filter((order) => !order.cancelled && order.status === "Delivered");
  const statusOptions = assigned.map((order) => {
    const action = pickerOrderAction(order);
    const shop = getShop(order.shopId);
    return `<article class="order-row"><div><h5>${escapeHtml(order.shopName)} <span class="order-id">${escapeHtml(order.id)}</span></h5><p>${escapeHtml(order.address)}, ${escapeHtml(order.city)} ${escapeHtml(order.postcode)}<br />${escapeHtml(order.customerName)} · <a href="tel:${escapeHtml(order.customerPhone.replace(/[^\d+]/g, ""))}">${escapeHtml(order.customerPhone)}</a><br />${escapeHtml(order.status)} · ${escapeHtml(order.pickupDate)} ${escapeHtml(order.pickupSlot)}<br />${escapeHtml(formatOrderServices(order))}</p></div><div class="order-row-actions">${action ? `<a class="mini-button" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${order.address}, ${order.city} ${order.postcode}`)}" target="_blank" rel="noopener noreferrer">Navigate</a><button class="mini-button" type="button" data-picker-action="${action.next}" data-order-id="${escapeHtml(order.id)}">${action.label}</button>` : `<span class="status-text">Waiting for shop handoff</span>`}</div></article>`;
  }).join("");
  const completedJobs = completed.filter((order) => order.pickerId === DEMO_PICKER_ID || (!order.pickerId && order.pickerName === state.pickerProfile.name));
  const earnings = completedJobs.length * 120;
  return `
    <div class="dashboard-head"><div><h3>Pickup partner preview</h3><p>Accept a demo task, record each handoff and review your completed orders.</p></div><span class="role-badge">PICKER / DELIVERY</span></div>
    <div class="dashboard-stats"><div class="dashboard-stat"><span>Availability</span><strong>${state.pickerAvailable ? "Online" : "Offline"}</strong></div><div class="dashboard-stat"><span>Active demo jobs</span><strong>${assigned.length}</strong></div><div class="dashboard-stat"><span>Demo earnings</span><strong>${formatPrice(earnings)}</strong></div></div>
    <div class="dashboard-columns">
      <section class="dashboard-panel"><h4>Pickup &amp; delivery queue</h4><p class="panel-subtitle">No real customers or dispatch notifications are involved.</p>
        <div class="toggle-row"><span>Available for demo requests</span><button type="button" class="toggle-control" role="switch" aria-checked="${state.pickerAvailable}" aria-label="Toggle picker demo availability" data-toggle-picker></button></div>
        ${statusOptions ? `<div class="order-list">${statusOptions}</div>` : `<div class="empty-orders"><strong>No assigned demo orders.</strong>Create a demo customer order and accept it from the laundry partner view.</div>`}
      </section>
      <div class="dashboard-side-stack">
        <section class="dashboard-panel"><h4>Completed jobs</h4><p class="panel-subtitle">Estimated demo earnings use a flat ₹120 per delivered order.</p>${orderHistoryMarkup(completedJobs, "View route")}</section>
        <section class="dashboard-panel"><h4>Partner profile</h4><p class="panel-subtitle">Local demo details only; not visible to customers.</p><form class="settings-form" id="picker-profile-form"><label>Display name<input name="pickerName" value="${escapeHtml(state.pickerProfile.name)}" required /></label><label>Contact number<input name="pickerPhone" value="${escapeHtml(state.pickerProfile.phone)}" type="tel" placeholder="Optional in this preview" /></label><button class="button button-secondary" type="submit">Save preview profile</button></form></section>
      </div>
    </div>`;
}

function nextShopAction(order) {
  if (order.cancelled || order.status === "Delivered") return null;
  if (order.shopDecision === "pending") return { label: "Accept demo request", next: "ACCEPT" };
  if (order.shopDecision === "declined") return null;
  if (order.status === "Clothes Collected") return { label: "Receive clothes", next: "Received by Laundry Shop" };
  if (order.status === "Received by Laundry Shop") return { label: "Start cleaning", next: "Cleaning in Progress" };
  if (order.status === "Cleaning in Progress") return { label: "Quality check", next: "Quality Check" };
  if (order.status === "Quality Check") return { label: "Ready for delivery", next: "Ready for Delivery" };
  return null;
}

function renderShopDashboard() {
  const shopId = state.ownerShopId || SHOPS[0].id;
  const shop = getShop(shopId);
  const orders = state.orders.filter((order) => order.shopId === shopId && !order.cancelled);
  const pending = orders.filter((order) => order.shopDecision === "pending");
  const cleaning = orders.filter((order) => ["Received by Laundry Shop", "Cleaning in Progress", "Quality Check"].includes(order.status));
  const delivered = orders.filter((order) => order.status === "Delivered");
  const gross = delivered.reduce((sum, order) => sum + order.total, 0);
  const orderRows = orders.map((order) => {
    const action = nextShopAction(order);
    const decisionButtons = order.shopDecision === "pending"
      ? `<button class="mini-button" type="button" data-shop-action="ACCEPT" data-order-id="${escapeHtml(order.id)}">Accept demo request</button><button class="mini-button danger" type="button" data-shop-action="DECLINE" data-order-id="${escapeHtml(order.id)}">Decline</button>`
      : action
        ? `<button class="mini-button" type="button" data-shop-action="${escapeHtml(action.next)}" data-order-id="${escapeHtml(order.id)}">${escapeHtml(action.label)}</button>`
        : `<span class="status-text">${escapeHtml(order.status)}</span>`;
    return `<article class="order-row"><div><h5>${escapeHtml(order.customerName)} <span class="order-id">${escapeHtml(order.id)}</span></h5><p>${escapeHtml(order.status)} · ${escapeHtml(order.pickupDate)}<br />${escapeHtml(order.address)}, ${escapeHtml(order.city)} ${escapeHtml(order.postcode)}<br />${escapeHtml(order.customerPhone)} · ${formatPrice(order.total)} indicative<br />${escapeHtml(formatOrderServices(order))}${order.notes ? `<br />Note: ${escapeHtml(order.notes)}` : ""}</p></div><div class="order-row-actions">${decisionButtons}</div></article>`;
  }).join("");
  const prices = SERVICE_CATALOG.map((service) => {
    const price = getShopPrice(shopId, service.id);
    const enabled = getShopServices(shopId).includes(service.id);
    return `<div class="service-price-row"><label class="service-price-name"><input type="checkbox" name="service-${service.id}" ${enabled ? "checked" : ""} /><span>${escapeHtml(service.name)} <small>/ ${escapeHtml(service.unit)}</small></span></label><input type="number" min="1" max="99999" name="price-${service.id}" value="${price}" aria-label="${escapeHtml(service.name)} demo price in rupees" required /></div>`;
  }).join("");
  const shopOptions = SHOPS.map((item) => `<option value="${escapeHtml(item.id)}" ${item.id === shopId ? "selected" : ""}>${escapeHtml(item.name)}</option>`).join("");
  return `
    <div class="dashboard-head"><div><h3>${escapeHtml(state.ownerName)} · preview</h3><p>Manage a simulated queue, care menu, hours and demo revenue.</p></div><span class="role-badge">SHOP OWNER</span></div>
    <div class="dashboard-stats"><div class="dashboard-stat"><span>Open demo requests</span><strong>${pending.length}</strong></div><div class="dashboard-stat"><span>In care</span><strong>${cleaning.length}</strong></div><div class="dashboard-stat"><span>Demo gross delivered</span><strong>${formatPrice(gross)}</strong></div></div>
    <div class="dashboard-columns">
      <section class="dashboard-panel"><h4>Order desk</h4><p class="panel-subtitle">Only demo orders for the selected shop appear here.</p>
        <label class="field-label">Preview shop<select class="field-control" id="owner-shop-select">${shopOptions}</select></label>
        <div class="toggle-row"><span>Shop accepting demo requests</span><button type="button" class="toggle-control" role="switch" aria-checked="${state.ownerAvailable}" aria-label="Toggle shop demo availability" data-toggle-owner></button></div>
        ${orderRows ? `<div class="order-list">${orderRows}</div>` : `<div class="empty-orders"><strong>No orders for this shop.</strong>Create a customer demo order and select this listing to test the handoff.</div>`}
      </section>
      <div class="dashboard-side-stack">
        <section class="dashboard-panel"><h4>Care menu &amp; demo prices</h4><p class="panel-subtitle">These estimates do not change a real shop's prices.</p><form class="settings-form" id="shop-prices-form">${prices}<button class="button button-primary" type="submit">Save preview rates <span aria-hidden="true">↗</span></button></form></section>
        <section class="dashboard-panel"><h4>Profile &amp; working hours</h4><form class="settings-form" id="shop-profile-form"><label>Preview shop name<input name="ownerName" value="${escapeHtml(state.ownerName)}" required /></label><label>Public contact<input name="ownerPhone" value="${escapeHtml(state.ownerPhone)}" type="tel" placeholder="Not published" /></label><label>Working hours<select name="ownerHours"><option ${state.ownerHours === "9:00 AM – 8:00 PM" ? "selected" : ""}>9:00 AM – 8:00 PM</option><option ${state.ownerHours === "10:00 AM – 6:00 PM" ? "selected" : ""}>10:00 AM – 6:00 PM</option><option ${state.ownerHours === "8:00 AM – 9:00 PM" ? "selected" : ""}>8:00 AM – 9:00 PM</option><option ${state.ownerHours === "Custom hours" ? "selected" : ""}>Custom hours</option></select></label><button class="button button-secondary" type="submit">Save local profile</button></form></section>
      </div>
    </div>`;
}

function renderDashboard() {
  const role = ["customer", "picker", "shop"].includes(state.role) ? state.role : "customer";
  state.role = role;
  elements.roleButtons.forEach((button) => {
    const selected = button.dataset.role === role;
    button.classList.toggle("is-selected", selected);
    button.setAttribute("aria-pressed", String(selected));
  });
  elements.dashboard.innerHTML = role === "picker" ? renderPickerDashboard() : role === "shop" ? renderShopDashboard() : renderCustomerDashboard();
}

function activateRole(role, shouldScroll = true) {
  if (!["customer", "picker", "shop"].includes(role)) return;
  state.role = role;
  saveState();
  renderDashboard();
  if (shouldScroll) document.querySelector("#my-account").scrollIntoView({ behavior: "smooth", block: "start" });
}

function openRoleDialog() {
  elements.roleDialog.showModal();
}

function applyShopDecision(order, decision) {
  if (!order || order.shopDecision !== "pending" || order.status !== "Booking Confirmed") {
    showToast("This demo request is no longer awaiting a shop decision.");
    return;
  }
  if (decision === "ACCEPT") {
    if (!state.ownerAvailable) {
      showToast("This preview shop is marked unavailable. Turn availability on before accepting the demo request.");
      return;
    }
    order.shopDecision = "accepted";
    addOrderEvent(order, "Laundry partner accepted the demo request.");
    if (!saveState()) {
      order.shopDecision = "pending";
      order.events.shift();
      return;
    }
    renderDashboard();
    showToast("Demo request accepted. It is now available in the pickup partner preview.");
  } else if (decision === "DECLINE") {
    order.shopDecision = "declined";
    order.cancelled = true;
    addOrderEvent(order, "Laundry partner declined the demo request. No real booking was sent.");
    if (!saveState()) {
      order.shopDecision = "pending";
      order.cancelled = false;
      order.events.shift();
      return;
    }
    renderDashboard();
    showToast("Demo request declined and removed from the live queue.");
  }
}

function handleDashboardAction(event) {
  const trackButton = event.target.closest("[data-track-order]");
  if (trackButton) {
    openTracking(trackButton.dataset.trackOrder);
    return;
  }
  const useSavedAddress = event.target.closest("[data-use-saved-address]");
  if (useSavedAddress) {
    const address = state.profile.addresses[Number(useSavedAddress.dataset.useSavedAddress)];
    if (address) {
      state.profile.address = address;
      saveState();
      renderDashboard();
      showToast("Saved address selected as your default pickup address.");
    }
    return;
  }
  const removeSavedAddress = event.target.closest("[data-remove-saved-address]");
  if (removeSavedAddress) {
    const index = Number(removeSavedAddress.dataset.removeSavedAddress);
    const [removedAddress] = state.profile.addresses.splice(index, 1);
    if (removedAddress && state.profile.address === removedAddress) state.profile.address = state.profile.addresses[0] || "";
    saveState();
    renderDashboard();
    showToast("Saved address removed from this browser.");
    return;
  }
  const pickerButton = event.target.closest("[data-picker-action]");
  if (pickerButton) {
    if (pickerButton.dataset.pickerAction === "Picker Assigned" && !state.pickerAvailable) {
      showToast("Switch the pickup partner preview to available before accepting a demo pickup.");
      return;
    }
    const order = state.orders.find((item) => item.id === pickerButton.dataset.orderId);
    if (!order) return;
    if (pickerButton.dataset.pickerAction === "Picker Assigned") {
      order.pickerId = DEMO_PICKER_ID;
      order.pickerName = state.pickerProfile.name;
    }
    setOrderStage(order, pickerButton.dataset.pickerAction, `Demo pickup partner recorded: ${pickerButton.textContent.trim()}.`);
    return;
  }
  const shopButton = event.target.closest("[data-shop-action]");
  if (shopButton) {
    const order = state.orders.find((item) => item.id === shopButton.dataset.orderId);
    if (!order) return;
    if (shopButton.dataset.shopAction === "ACCEPT" || shopButton.dataset.shopAction === "DECLINE") {
      applyShopDecision(order, shopButton.dataset.shopAction);
      return;
    }
    setOrderStage(order, shopButton.dataset.shopAction, `Laundry partner recorded: ${shopButton.textContent.trim()}.`);
    return;
  }
  const pickerToggle = event.target.closest("[data-toggle-picker]");
  if (pickerToggle) {
    state.pickerAvailable = !state.pickerAvailable;
    saveState();
    renderDashboard();
    return;
  }
  const ownerToggle = event.target.closest("[data-toggle-owner]");
  if (ownerToggle) {
    state.ownerAvailable = !state.ownerAvailable;
    saveState();
    renderDashboard();
    renderShopGrid();
  }
}

function handleDashboardChange(event) {
  if (event.target.id === "owner-shop-select") {
    state.ownerShopId = event.target.value;
    saveState();
    renderDashboard();
    renderShopGrid();
  }
}

function handleDashboardSubmit(event) {
  if (event.target.id === "customer-profile-form") {
    event.preventDefault();
    if (!event.target.reportValidity()) return;
    const form = new FormData(event.target);
    const address = String(form.get("address")).trim();
    const previousProfile = state.profile;
    const addresses = [...(state.profile.addresses || [])];
    if (!addresses.includes(address) && addresses.length >= 5) {
      showToast("This preview stores up to five pickup addresses. Remove one before adding another.");
      return;
    }
    if (!addresses.includes(address)) addresses.push(address);
    state.profile = {
      ...state.profile,
      name: String(form.get("name")).trim(),
      phone: String(form.get("phone")).trim(),
      email: String(form.get("email")).trim(),
      address,
      addresses,
      city: String(form.get("city")).trim(),
      postcode: String(form.get("postcode")).trim(),
    };
    if (!saveState()) {
      state.profile = previousProfile;
      return;
    }
    renderDashboard();
    showToast("Profile and pickup address saved in this browser.");
    return;
  }
  if (event.target.id === "shop-prices-form") {
    event.preventDefault();
    if (!event.target.reportValidity()) return;
    const enabledServices = SERVICE_CATALOG.filter((service) => event.target.elements[`service-${service.id}`].checked).map((service) => service.id);
    if (!enabledServices.length) {
      showToast("Keep at least one service active for this preview shop.");
      return;
    }
    const previousPrices = state.prices[state.ownerShopId];
    const previousServices = state.services[state.ownerShopId];
    const prices = { ...(previousPrices || {}) };
    SERVICE_CATALOG.forEach((service) => {
      const input = event.target.elements[`price-${service.id}`];
      prices[service.id] = Number(input.value);
    });
    state.prices[state.ownerShopId] = prices;
    state.services[state.ownerShopId] = enabledServices;
    if (!saveState()) {
      state.prices[state.ownerShopId] = previousPrices;
      state.services[state.ownerShopId] = previousServices;
      return;
    }
    renderDashboard();
    renderShopGrid();
    showToast("Illustrative preview rates updated in this browser.");
    return;
  }
  if (event.target.id === "picker-profile-form") {
    event.preventDefault();
    if (!event.target.reportValidity()) return;
    const form = new FormData(event.target);
    const previousProfile = state.pickerProfile;
    state.pickerProfile = {
      name: String(form.get("pickerName")).trim(),
      phone: String(form.get("pickerPhone")).trim(),
    };
    if (!saveState()) {
      state.pickerProfile = previousProfile;
      return;
    }
    renderDashboard();
    showToast("Pickup partner preview profile saved in this browser.");
    return;
  }
  if (event.target.id === "shop-profile-form") {
    event.preventDefault();
    if (!event.target.reportValidity()) return;
    const form = new FormData(event.target);
    const previousProfile = { name: state.ownerName, phone: state.ownerPhone, hours: state.ownerHours };
    state.ownerName = String(form.get("ownerName")).trim();
    state.ownerPhone = String(form.get("ownerPhone")).trim();
    state.ownerHours = String(form.get("ownerHours"));
    if (!saveState()) {
      state.ownerName = previousProfile.name;
      state.ownerPhone = previousProfile.phone;
      state.ownerHours = previousProfile.hours;
      return;
    }
    renderDashboard();
    showToast("Preview shop profile saved in this browser.");
  }
}

function showToastFromStorageNotice() {
  if (storageNotice) showToast(storageNotice);
}

function initializeMotion() {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reducedMotion && window.gsap && window.ScrollTrigger) {
    window.gsap.registerPlugin(window.ScrollTrigger);
    window.gsap.from(".hero-copy > *", { opacity: 0, y: 22, duration: 0.8, stagger: 0.1, ease: "power2.out" });
    window.gsap.from(".hero-visual", { opacity: 0, x: 25, duration: 1, ease: "power2.out", delay: 0.2 });
    window.gsap.to(".hero-photo-main img", {
      yPercent: 6,
      ease: "none",
      scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true },
    });
    window.gsap.utils.toArray("[data-reveal]").forEach((item) => {
      window.gsap.fromTo(item, { opacity: 0, y: 18 }, {
        opacity: 1,
        y: 0,
        duration: 0.55,
        ease: "power2.out",
        scrollTrigger: { trigger: item, start: "top 92%", once: true },
      });
    });
  } else if (!reducedMotion && "IntersectionObserver" in window) {
    document.body.classList.add("reveal-ready");
    revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    document.querySelectorAll("[data-reveal]").forEach((node) => revealObserver.observe(node));
  }
}

function searchLocation(location) {
  const query = location.trim();
  if (!query) {
    elements.heroLocation.focus();
    return;
  }
  activeLocation = query;
  elements.headerLocationLabel.textContent = query;
  updateLocationLinks(query);
  if (/rail[\s-]*par|asansol/i.test(query)) {
    hasCuratedListings = true;
    activeCoordinates = { ...RAILPAR };
    setLocationStatus("Showing nearby Asansol listings. Ratings and illustrative prices should be confirmed with each shop.", "success");
    renderShopGrid();
  } else {
    hasCuratedListings = false;
    setLocationStatus(`No curated LAUNDRÉ listings are loaded for ${query}. The Google Maps search is ready below.`, "error");
    renderShopGrid();
  }
  document.querySelector("#discover").scrollIntoView({ behavior: "smooth", block: "start" });
}

function initialize() {
  document.querySelector("#current-year").textContent = new Date().getFullYear();
  elements.heroLocation.value = activeLocation;
  elements.headerLocationLabel.textContent = activeLocation;
  updateLocationLinks(activeLocation);
  renderShopGrid();
  renderDashboard();
  initializeMotion();
  showToastFromStorageNotice();

  const initialDate = localDateValue(new Date());
  elements.bookingDate.min = initialDate;
  elements.filters.addEventListener("click", (event) => {
    const button = event.target.closest("[data-filter]");
    if (!button) return;
    activeFilter = button.dataset.filter;
    updateFilterButtons();
    renderShopGrid();
  });
  elements.shopGrid.addEventListener("click", (event) => {
    const button = event.target.closest("[data-open-shop]");
    if (button) openShopDetails(button.dataset.openShop);
  });
  elements.shopDetail.addEventListener("click", (event) => {
    const button = event.target.closest("[data-book-shop]");
    if (button) openBooking(button.dataset.bookShop);
  });
  elements.heroSearchForm.addEventListener("submit", (event) => {
    event.preventDefault();
    searchLocation(elements.heroLocation.value);
  });
  elements.headerLocation.addEventListener("click", () => {
    document.querySelector("#discover").scrollIntoView({ behavior: "smooth", block: "start" });
    window.setTimeout(() => elements.heroLocation.focus(), 350);
  });
  elements.nearbyButton.addEventListener("click", () => {
    if (!navigator.geolocation) {
      setLocationStatus("Location access is not available in this browser. Search Railpar, Asansol or open Google Maps.", "error");
      return;
    }
    elements.nearbyButton.disabled = true;
    setLocationStatus("Finding your neighbourhood…");
    navigator.geolocation.getCurrentPosition(({ coords }) => {
      activeCoordinates = { latitude: coords.latitude, longitude: coords.longitude };
      activeLocation = "Your current location";
      elements.headerLocationLabel.textContent = activeLocation;
      elements.heroLocation.value = activeLocation;
      updateLocationLinks(`${coords.latitude}, ${coords.longitude}`);
      if (distanceInKm(coords.latitude, coords.longitude, RAILPAR.latitude, RAILPAR.longitude) <= 20) {
        hasCuratedListings = true;
        setLocationStatus("Showing available Asansol previews, sorted by your location. Open each Google Maps listing for current details.", "success");
      } else {
        hasCuratedListings = false;
        setLocationStatus("The preview directory is currently loaded for Railpar, Asansol.", "error");
      }
      renderShopGrid();
      elements.nearbyButton.disabled = false;
    }, (error) => {
      elements.nearbyButton.disabled = false;
      const message = error.code === error.PERMISSION_DENIED ? "Location access was declined. Search Railpar, Asansol instead." : "We couldn't read your location. Search Railpar, Asansol instead.";
      setLocationStatus(message, "error");
    }, { enableHighAccuracy: false, timeout: 10000, maximumAge: 300000 });
  });
  elements.bookingServices.addEventListener("input", updateBookingPrice);
  elements.bookingSavedAddress.addEventListener("change", () => {
    if (elements.bookingSavedAddress.value === "") return;
    const address = state.profile.addresses[Number(elements.bookingSavedAddress.value)];
    if (address) elements.bookingAddress.value = address;
  });
  elements.bookingNext.addEventListener("click", () => {
    if (!validateBookingStep(bookingStep)) return;
    setBookingStep(Math.min(bookingStep + 1, 3));
  });
  elements.bookingBack.addEventListener("click", () => setBookingStep(Math.max(bookingStep - 1, 1)));
  elements.bookingForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (bookingStep !== 3) return;
    createDemoOrder();
  });
  elements.dashboard.addEventListener("click", handleDashboardAction);
  elements.dashboard.addEventListener("change", handleDashboardChange);
  elements.dashboard.addEventListener("submit", handleDashboardSubmit);
  elements.roleButtons.forEach((button) => button.addEventListener("click", () => activateRole(button.dataset.role, false)));
  document.querySelectorAll("[data-open-roles]").forEach((button) => button.addEventListener("click", () => openRoleDialog()));
  document.querySelectorAll("[data-open-role]").forEach((button) => button.addEventListener("click", () => activateRole(button.dataset.openRole)));
  elements.roleDialog.querySelectorAll("[data-role-choice]").forEach((button) => button.addEventListener("click", () => {
    elements.roleDialog.close();
    activateRole(button.dataset.roleChoice);
  }));
  document.querySelectorAll("[data-close-dialog]").forEach((button) => button.addEventListener("click", () => {
    document.querySelector(`#${button.dataset.closeDialog}`).close();
  }));
  document.querySelectorAll(".primary-nav a").forEach((link) => link.addEventListener("click", closeMobileNav));
  document.querySelector(".menu-toggle").addEventListener("click", (event) => {
    const button = event.currentTarget;
    const expanded = button.getAttribute("aria-expanded") === "true";
    button.setAttribute("aria-expanded", String(!expanded));
    button.setAttribute("aria-label", expanded ? "Open navigation" : "Close navigation");
    document.querySelector("#primary-nav").classList.toggle("is-open", !expanded);
  });
}

function closeMobileNav() {
  const button = document.querySelector(".menu-toggle");
  button.setAttribute("aria-expanded", "false");
  button.setAttribute("aria-label", "Open navigation");
  document.querySelector("#primary-nav").classList.remove("is-open");
}

initialize();
