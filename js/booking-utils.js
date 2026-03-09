(function () {
  if (!window.DivyaStorage) return;

  const { loadBookings, saveBookings, loadSlotUsage, saveSlotUsage, generateBookingId, getSession } = window.DivyaStorage;

  function slotKey(destinationId, date, slot) {
    return `${destinationId}|${date}|${slot}`;
  }

  function getSlotUsage(destinationId, date, slot) {
    const usage = loadSlotUsage();
    return usage[slotKey(destinationId, date, slot)] || 0;
  }

  function isSlotAvailable(destination, date, slot, tickets) {
    const used = getSlotUsage(destination.id, date, slot);
    const capacity = destination.slotCapacity || 20;
    return used + tickets <= capacity;
  }

  function createBooking(destination, payload) {
    const tickets = Number(payload.tickets);
    if (!Number.isInteger(tickets) || tickets < 1 || tickets > 10) {
      return { ok: false, message: "Tickets must be between 1 and 10." };
    }

    if (!isSlotAvailable(destination, payload.date, payload.slot, tickets)) {
      return { ok: false, message: "Slot Full. Choose another time slot." };
    }

    const session = getSession();
    const booking = {
      id: generateBookingId(),
      name: payload.name,
      email: payload.email,
      visitorName: payload.name,
      destinationId: destination.id,
      destinationName: destination.name,
      location: destination.location,
      date: payload.date,
      slot: payload.slot,
      tickets,
      totalPrice: tickets * destination.price,
      createdAt: new Date().toISOString(),
      ownerEmail: session ? session.email : payload.email
    };

    const bookings = loadBookings();
    bookings.push(booking);
    saveBookings(bookings);

    const usage = loadSlotUsage();
    const key = slotKey(destination.id, payload.date, payload.slot);
    usage[key] = (usage[key] || 0) + tickets;
    saveSlotUsage(usage);

    return { ok: true, booking };
  }

  function downloadTicket(booking) {
    const ticket = [
      "DIVYAYATRA E-TICKET",
      "-------------------",
      `Booking ID: ${booking.id}`,
      `Temple: ${booking.destinationName}`,
      `Date: ${booking.date}`,
      `Time Slot: ${booking.slot}`,
      `Visitor: ${booking.visitorName || booking.name}`,
      `Tickets: ${booking.tickets}`,
      `Location: ${booking.location || "-"}`
    ].join("\n");

    const blob = new Blob([ticket], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${booking.id}-ticket.txt`;
    a.click();
    URL.revokeObjectURL(url);
  }

  window.DivyaBooking = {
    slotKey,
    getSlotUsage,
    isSlotAvailable,
    createBooking,
    downloadTicket
  };
})();
