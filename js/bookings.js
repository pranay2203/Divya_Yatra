(function () {
  const { Queue, HashTable, LinkedList } = window.DivyaDSA;
  const { loadBookings, getSession } = window.DivyaStorage;
  const { downloadTicket } = window.DivyaBooking;

  const session = getSession();
  const bookings = loadBookings().filter((b) => {
    if (!session) return true;
    return (b.ownerEmail || b.email) === session.email;
  });

  const queue = new Queue(bookings);
  const hashTable = new HashTable();
  const linkedList = new LinkedList();

  bookings.forEach((b) => {
    hashTable.set(b.id, b);
    linkedList.insertAtHead(b);
  });

  const queueList = document.getElementById("queueList");
  const historyList = document.getElementById("historyList");
  const searchInput = document.getElementById("searchBookingId");
  const searchBtn = document.getElementById("searchBtn");
  const searchResult = document.getElementById("searchResult");

  function bookingCardTemplate(b) {
    return `
      <li class="booking-item">
        <article class="booking-entry">
          <p class="booking-title">${b.destinationName}</p>
          <div class="booking-meta-grid">
            <p><strong>Booking ID:</strong> ${b.id}</p>
            <p><strong>Date:</strong> ${b.date || "N/A"}</p>
            <p><strong>Time Slot:</strong> ${b.slot || "N/A"}</p>
            <p><strong>Tickets:</strong> ${b.tickets}</p>
          </div>
        </article>
      </li>
    `;
  }

  function renderQueue() {
    const items = queue.toArray();
    queueList.innerHTML = items.length
      ? items.map((b) => bookingCardTemplate(b)).join("")
      : '<li class="booking-empty">No upcoming bookings.</li>';
  }

  function renderHistory() {
    const items = linkedList.toArray();
    historyList.innerHTML = items.length
      ? items.map((b) => bookingCardTemplate(b)).join("")
      : '<li class="booking-empty">No past bookings yet.</li>';
  }

  function renderSearchCard(booking) {
    searchResult.innerHTML = `
      <div class="ticket-card">
        <p><strong>Booking ID:</strong> ${booking.id}</p>
        <p><strong>Temple:</strong> ${booking.destinationName}</p>
        <p><strong>Date:</strong> ${booking.date || "N/A"}</p>
        <p><strong>Slot:</strong> ${booking.slot}</p>
        <p><strong>Visitor:</strong> ${booking.visitorName || booking.name}</p>
        <p><strong>Tickets:</strong> ${booking.tickets}</p>
        <button id="downloadSearchTicket" class="btn small" type="button">Download Ticket</button>
      </div>
    `;

    const btn = document.getElementById("downloadSearchTicket");
    btn.addEventListener("click", () => downloadTicket(booking));
  }

  function onSearch() {
    const id = searchInput.value.trim().toUpperCase();
    if (!id) {
      searchResult.textContent = "Enter a booking ID.";
      searchResult.style.color = "#ff7d7d";
      return;
    }

    const booking = hashTable.get(id);
    if (!booking) {
      searchResult.textContent = `No booking found for ID: ${id}`;
      searchResult.style.color = "#ff7d7d";
      return;
    }

    searchResult.style.color = "inherit";
    renderSearchCard(booking);
  }

  searchBtn.addEventListener("click", onSearch);

  renderQueue();
  renderHistory();
})();
