(function () {
  const params = new URLSearchParams(window.location.search);
  const templeId = params.get("id");
  const temple = (window.DIVYA_DESTINATIONS || []).find((d) => d.id === templeId);
  const detailsEl = document.getElementById("templeDetails");
  const form = document.getElementById("templeBookingForm");
  const message = document.getElementById("templeMessage");
  const confirmation = document.getElementById("confirmationCard");

  const nameInput = document.getElementById("visitorName");
  const emailInput = document.getElementById("visitorEmail");
  const dateInput = document.getElementById("visitDate");
  const slotInput = document.getElementById("visitSlot");
  const ticketsInput = document.getElementById("visitTickets");

  const session = window.DivyaStorage.getSession();
  if (session) {
    nameInput.value = session.name || "";
    emailInput.value = session.email || "";
  }

  function getToday() {
    return new Date().toISOString().slice(0, 10);
  }

  function setMessage(text, ok) {
    message.textContent = text;
    message.style.color = ok ? "#6fd6a2" : "#ff7d7d";
  }

  if (!temple) {
    detailsEl.innerHTML = "<h2>Temple not found</h2><p>Please return to destinations and select a valid temple.</p>";
    form.classList.add("hidden");
    return;
  }

  const resolveUrl = (url) => {
    try {
      return new URL(url, window.location.href).href;
    } catch (_e) {
      return url;
    }
  };
  const detailFallback = resolveUrl(temple.imageBackup || (temple.type === "Temple"
    ? "assets/images/temple-photo.svg"
    : "assets/images/monument-photo.svg"));
  const detailFinalFallback = resolveUrl(temple.type === "Temple"
    ? "assets/images/temple-photo.svg"
    : "assets/images/monument-photo.svg");
  const detailPrimaryImage = resolveUrl(temple.image || temple.imageRemote || detailFallback);

  detailsEl.innerHTML = `
    <div class="temple-visual"><img src="${detailPrimaryImage}" alt="${temple.name}" data-fallback="${detailFallback}" data-final-fallback="${detailFinalFallback}" onerror="if(!this.dataset.fallbackApplied){this.dataset.fallbackApplied='1';this.src=this.dataset.fallback || this.dataset.finalFallback;}else{this.onerror=null;this.src=this.dataset.finalFallback;}" /></div>
    <div>
      <p class="page-chip">Temple Details</p>
      <h2 class="section-title">${temple.name}</h2>
      <p class="section-subtitle">${temple.location}</p>
      <p>${temple.description}</p>
      <p class="destination-meta">Ticket Price: Rs.${temple.price}</p>
      <p class="destination-meta">Daily Slot Capacity: ${temple.slotCapacity || 20}</p>
    </div>
  `;

  dateInput.min = getToday();
  dateInput.value = getToday();

  function renderSlots() {
    const date = dateInput.value || getToday();
    const requested = Number(ticketsInput.value) || 1;

    slotInput.innerHTML = [...temple.slots].sort().map((slot) => {
      const used = window.DivyaBooking.getSlotUsage(temple.id, date, slot);
      const cap = temple.slotCapacity || 20;
      const left = cap - used;
      const isFull = left < requested;
      return `<option value="${slot}" ${isFull ? "disabled" : ""}>${slot} ${isFull ? "- Slot Full" : `- ${left} left`}</option>`;
    }).join("");
  }

  function validate() {
    if (nameInput.value.trim().length < 3) return "Name must be at least 3 characters.";
    if (!/^\S+@\S+\.\S+$/.test(emailInput.value.trim())) return "Enter a valid email.";
    if (!dateInput.value) return "Select a visit date.";
    const tickets = Number(ticketsInput.value);
    if (!Number.isInteger(tickets) || tickets < 1 || tickets > 10) return "Tickets must be between 1 and 10.";
    if (!slotInput.value) return "Select an available slot.";
    return "";
  }

  function buildQrPayload(booking) {
    return [
      `Booking ID: ${booking.id}`,
      `Temple: ${booking.destinationName}`,
      `Time Slot: ${booking.slot}`,
      `Tickets: ${booking.tickets}`,
      `Date: ${booking.date || "N/A"}`
    ].join("\n");
  }

  function renderBookingQrCode(booking) {
    const qrRoot = document.getElementById("bookingQrCode");
    if (!qrRoot) return;
    qrRoot.innerHTML = "";

    if (!window.QRCode) {
      qrRoot.innerHTML = "<p class=\"destination-meta\">QR unavailable.</p>";
      return;
    }

    const qrText = buildQrPayload(booking);
    new window.QRCode(qrRoot, {
      text: qrText,
      width: 136,
      height: 136,
      colorDark: "#0f1b2d",
      colorLight: "#f7f2e4",
      correctLevel: window.QRCode.CorrectLevel.M
    });
  }

  function renderConfirmation(booking) {
    confirmation.classList.remove("hidden");
    confirmation.innerHTML = `
      <h3>Booking Confirmed</h3>
      <p class="message" style="color:#6fd6a2">Your booking is successful.</p>
      <div class="ticket-card">
        <p><strong>Booking ID:</strong> ${booking.id}</p>
        <p><strong>Temple:</strong> ${booking.destinationName}</p>
        <p><strong>Date:</strong> ${booking.date}</p>
        <p><strong>Time Slot:</strong> ${booking.slot}</p>
        <p><strong>Tickets:</strong> ${booking.tickets}</p>
        <p><strong>Visitor:</strong> ${booking.visitorName}</p>
        <div class="ticket-qr-wrap">
          <p class="ticket-qr-title"><strong>Ticket QR</strong></p>
          <div id="bookingQrCode" class="ticket-qr-box" aria-label="Booking QR code"></div>
        </div>
      </div>
      <div class="hero-actions">
        <button id="downloadTicketBtn" class="btn" type="button">Download Ticket</button>
        <a href="bookings.html" class="btn btn-outline">Go to My Bookings</a>
      </div>
    `;

    document.getElementById("downloadTicketBtn").addEventListener("click", () => {
      window.DivyaBooking.downloadTicket(booking);
    });
    renderBookingQrCode(booking);
  }

  dateInput.addEventListener("change", renderSlots);
  ticketsInput.addEventListener("input", renderSlots);

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const error = validate();
    if (error) {
      setMessage(error, false);
      return;
    }

    const result = window.DivyaBooking.createBooking(temple, {
      name: nameInput.value.trim(),
      email: emailInput.value.trim(),
      date: dateInput.value,
      slot: slotInput.value,
      tickets: Number(ticketsInput.value)
    });

    if (!result.ok) {
      setMessage(result.message, false);
      renderSlots();
      return;
    }

    setMessage(`Booking confirmed. ID: ${result.booking.id}`, true);
    renderConfirmation(result.booking);
    renderSlots();
  });

  renderSlots();
})();
