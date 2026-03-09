(function () {
  const STORAGE_KEY = "divyayatra_bookings";
  const SLOT_USAGE_KEY = "divyayatra_slot_usage";
  const SESSION_KEY = "divya_auth_session";

  function loadBookings() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  function saveBookings(bookings) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));
  }

  function generateBookingId() {
    const rand = Math.random().toString(36).slice(2, 8).toUpperCase();
    return `DY-${rand}`;
  }

  function loadSlotUsage() {
    try {
      const raw = localStorage.getItem(SLOT_USAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  }

  function saveSlotUsage(slotMap) {
    localStorage.setItem(SLOT_USAGE_KEY, JSON.stringify(slotMap));
  }

  function getSession() {
    try {
      const raw = localStorage.getItem(SESSION_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }

  window.DivyaStorage = {
    loadBookings,
    saveBookings,
    generateBookingId,
    loadSlotUsage,
    saveSlotUsage,
    getSession
  };
})();
