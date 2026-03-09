(function () {
  const session = window.DivyaStorage.getSession();
  if (!session) return;

  const bookings = window.DivyaStorage.loadBookings();
  const mine = bookings.filter((b) => (b.ownerEmail || b.email) === session.email);
  const today = new Date().toISOString().slice(0, 10);
  const upcoming = mine.filter((b) => (b.date || "") >= today);

  document.getElementById("profileName").textContent = session.name || "-";
  document.getElementById("profileEmail").textContent = session.email || "-";
  document.getElementById("totalBookings").textContent = String(mine.length);
  document.getElementById("upcomingBookings").textContent = String(upcoming.length);

  document.getElementById("logoutBtn").addEventListener("click", () => {
    localStorage.removeItem("divya_auth_session");
    window.location.href = "auth.html";
  });
})();
