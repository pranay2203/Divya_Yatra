(function () {
  if (!window.DIVYA_DESTINATIONS) return;

  const { mergeSort, bubbleSort } = window.DivyaDSA;
  const { createBooking, getSlotUsage } = window.DivyaBooking;
  const { getSession } = window.DivyaStorage;

  const grid = document.getElementById("destinationsGrid");
  const sortType = document.getElementById("sortType");
  const searchInput = document.getElementById("searchTemple");

  const modal = document.getElementById("bookingModal");
  const closeModalBtn = document.getElementById("closeBookingModal");
  const modalTempleName = document.getElementById("modalTempleName");
  const form = document.getElementById("bookingForm");
  const formMessage = document.getElementById("formMessage");

  const nameInput = document.getElementById("name");
  const emailInput = document.getElementById("email");
  const dateInput = document.getElementById("date");
  const slotSelect = document.getElementById("slot");
  const ticketsInput = document.getElementById("tickets");
  const QR_LIB_URL = "https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js";
  let qrLibPromise = null;

  const session = getSession();
  if (session) {
    nameInput.value = session.name || "";
    emailInput.value = session.email || "";
  }

  let destinations = [...window.DIVYA_DESTINATIONS];
  let visibleDestinations = [...destinations];
  let activeTemple = null;
  const wikiImageCache = new Map();
  let renderVersion = 0;

  function getToday() {
    return new Date().toISOString().slice(0, 10);
  }

  function applySort(list) {
    if (sortType.value === "price") return mergeSort(list, "price");
    return bubbleSort(list, "rating", true);
  }

  async function getWikiImage(name) {
    if (wikiImageCache.has(name)) return wikiImageCache.get(name);
    const endpoint = `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(name)}`;

    try {
      const res = await fetch(endpoint);
      if (!res.ok) throw new Error("wiki_summary_fetch_failed");
      const data = await res.json();
      const imageUrl = data?.thumbnail?.source || data?.originalimage?.source || null;
      wikiImageCache.set(name, imageUrl);
      return imageUrl;
    } catch (_err) {
      wikiImageCache.set(name, null);
      return null;
    }
  }

  async function renderDestinations(list) {
    const version = ++renderVersion;

    if (!list.length) {
      grid.innerHTML = '<article class="card"><h3>No results</h3><p>Try another search term.</p></article>';
      return;
    }

    const cards = await Promise.all(list.map(async (d) => {
        const resolveUrl = (url) => {
          try {
            return new URL(url, window.location.href).href;
          } catch (_e) {
            return url;
          }
        };
        const shortDesc = (d.description || "").length > 92
          ? `${d.description.slice(0, 92).trim()}...`
          : (d.description || "");
        const defaultCardImage = resolveUrl("assets/images/temple-photo.svg");
        const wikiImage = await getWikiImage(d.name);
        const imgFallback = resolveUrl(d.imageBackup || defaultCardImage);
        const finalFallback = defaultCardImage;
        const primaryImage = resolveUrl(wikiImage || d.image || d.imageRemote || imgFallback);

        return `
        <article class="card destination-card fade-in-up">
          <div class="destination-art">
            <img src="${primaryImage}" alt="${d.name}" loading="lazy" data-fallback="${imgFallback}" data-final-fallback="${finalFallback}" onerror="if(!this.dataset.fallbackApplied){this.dataset.fallbackApplied='1';this.src=this.dataset.fallback || this.dataset.finalFallback;}else{this.onerror=null;this.src=this.dataset.finalFallback;}" />
          </div>
          <div class="destination-body">
            <p class="destination-meta">${d.category} Entry Rs.${d.price}</p>
            <h3 class="destination-name">${d.name}</h3>
            <p class="destination-meta">${d.location || ""}</p>
            <p class="destination-desc">${shortDesc}</p>
            <p class="destination-meta">Rating ${d.rating}</p>
            <div class="hero-actions card-actions">
              <button data-book="${d.id}" class="btn small" type="button">Book Now</button>
              <a href="temple.html?id=${encodeURIComponent(d.id)}" class="btn btn-outline small">Details</a>
            </div>
          </div>
        </article>
      `;
      }));

    if (version !== renderVersion) return;
    grid.innerHTML = cards.join("");

    grid.querySelectorAll("button[data-book]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const templeId = btn.getAttribute("data-book");
        const temple = destinations.find((d) => d.id === templeId);
        if (temple) openBookingModal(temple);
      });
    });
  }

  function renderSlotOptions() {
    if (!activeTemple) return;
    const date = dateInput.value || getToday();
    const requested = Number(ticketsInput.value) || 1;

    slotSelect.innerHTML = [...activeTemple.slots]
      .sort()
      .map((slot) => {
        const used = getSlotUsage(activeTemple.id, date, slot);
        const capacity = activeTemple.slotCapacity || 20;
        const remaining = capacity - used;
        const full = remaining < requested;
        return `<option value="${slot}" ${full ? "disabled" : ""}>${slot} ${full ? "- Slot Full" : `- ${remaining} left`}</option>`;
      })
      .join("");
  }

  function openBookingModal(temple) {
    activeTemple = temple;
    modalTempleName.textContent = `Book Ticket - ${temple.name}`;
    formMessage.innerHTML = "";
    dateInput.min = getToday();
    dateInput.value = getToday();
    ticketsInput.value = 1;
    renderSlotOptions();
    modal.classList.remove("hidden");
  }

  function closeBookingModal() {
    modal.classList.add("hidden");
    activeTemple = null;
  }

  function validateForm() {
    if (!activeTemple) return "Choose a temple first.";
    if (nameInput.value.trim().length < 3) return "Name must be at least 3 characters.";
    if (!/^\S+@\S+\.\S+$/.test(emailInput.value.trim())) return "Enter a valid email.";
    if (!dateInput.value) return "Select a date.";
    const tickets = Number(ticketsInput.value);
    if (!Number.isInteger(tickets) || tickets < 1 || tickets > 10) return "Tickets must be between 1 and 10.";
    if (!slotSelect.value) return "Select an available slot.";
    return "";
  }

  function applyFiltersAndSort() {
    const query = (searchInput.value || "").trim().toLowerCase();
    visibleDestinations = destinations.filter((d) => {
      if (!query) return true;
      return d.name.toLowerCase().includes(query) || d.location.toLowerCase().includes(query);
    });
    visibleDestinations = applySort(visibleDestinations);
    renderDestinations(visibleDestinations);
  }

  function createChecksum(value) {
    let hash = 0;
    for (let i = 0; i < value.length; i += 1) {
      hash = ((hash << 5) - hash) + value.charCodeAt(i);
      hash |= 0;
    }
    return Math.abs(hash).toString(16).toUpperCase();
  }

  function buildQrMeta(booking) {
    const seed = `${booking.id}|${booking.destinationName}|${booking.slot}|${booking.tickets}|${booking.createdAt || ""}`;
    const token = `DY-${createChecksum(seed)}`;
    const payload = JSON.stringify({
      bookingId: booking.id,
      temple: booking.destinationName,
      timeSlot: booking.slot,
      tickets: booking.tickets,
      date: booking.date || "N/A",
      token
    });
    return { token, payload };
  }

  function ensureQrLibrary() {
    if (window.QRCode) return Promise.resolve(window.QRCode);
    if (qrLibPromise) return qrLibPromise;

    qrLibPromise = new Promise((resolve, reject) => {
      const existing = document.querySelector(`script[src="${QR_LIB_URL}"]`);
      if (existing) {
        existing.addEventListener("load", () => resolve(window.QRCode));
        existing.addEventListener("error", () => reject(new Error("qr_script_failed")));
        return;
      }

      const script = document.createElement("script");
      script.src = QR_LIB_URL;
      script.async = true;
      script.onload = () => resolve(window.QRCode);
      script.onerror = () => reject(new Error("qr_script_failed"));
      document.head.appendChild(script);
    });

    return qrLibPromise;
  }

  async function renderBookingQr(booking) {
    const qrRoot = document.getElementById("bookingModalQr");
    const tokenEl = document.getElementById("bookingModalToken");
    if (!qrRoot) return;
    qrRoot.innerHTML = "";
    const qrMeta = buildQrMeta(booking);
    if (tokenEl) tokenEl.textContent = `Ticket Token: ${qrMeta.token}`;

    try {
      await ensureQrLibrary();
      if (!window.QRCode) throw new Error("qr_unavailable");

      new window.QRCode(qrRoot, {
        text: qrMeta.payload,
        width: 120,
        height: 120,
        colorDark: "#0f1b2d",
        colorLight: "#f7f2e4",
        correctLevel: window.QRCode.CorrectLevel.M
      });
    } catch (_err) {
      qrRoot.innerHTML = "<p class=\"destination-meta\">QR failed to load.</p>";
    }
  }

  function onSubmit(e) {
    e.preventDefault();
    const error = validateForm();
    if (error) {
      formMessage.textContent = error;
      formMessage.style.color = "#ff7d7d";
      return;
    }

    const result = createBooking(activeTemple, {
      name: nameInput.value.trim(),
      email: emailInput.value.trim(),
      date: dateInput.value,
      slot: slotSelect.value,
      tickets: Number(ticketsInput.value)
    });

    if (!result.ok) {
      formMessage.textContent = result.message;
      formMessage.style.color = "#ff7d7d";
      renderSlotOptions();
      return;
    }

    formMessage.style.color = "inherit";
    formMessage.innerHTML = `
      <div class="booking-confirm-wrap">
        <p class="booking-confirm-text">Booking confirmed. ID: ${result.booking.id}</p>
        <div class="ticket-qr-wrap">
          <p id="bookingModalToken" class="ticket-token"></p>
          <p class="ticket-qr-title"><strong>Ticket QR</strong></p>
          <div id="bookingModalQr" class="ticket-qr-box" aria-label="Booking QR code"></div>
        </div>
      </div>
    `;
    renderBookingQr(result.booking);
  }

  sortType.addEventListener("change", applyFiltersAndSort);
  searchInput.addEventListener("input", applyFiltersAndSort);
  closeModalBtn.addEventListener("click", closeBookingModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeBookingModal();
  });

  dateInput.addEventListener("change", renderSlotOptions);
  ticketsInput.addEventListener("input", renderSlotOptions);
  form.addEventListener("submit", onSubmit);

  applyFiltersAndSort();
})();
