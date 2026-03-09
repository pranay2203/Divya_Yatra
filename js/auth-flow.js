(function () {
  const SESSION_KEY = "divya_auth_session";
  const USERS_KEY = "divya_auth_users";
  const path = (window.location.pathname.split("/").pop() || "index.html").toLowerCase();
  const isAuthPage = path === "auth.html";
  const sessionRaw = localStorage.getItem(SESSION_KEY);

  function validEmail(email) {
    return /^\S+@\S+\.\S+$/.test(email);
  }

  function getUsers() {
    try {
      const raw = localStorage.getItem(USERS_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  function setUsers(users) {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  }

  function goHomeWithTransition() {
    document.body.classList.add("auth-leaving");
    setTimeout(() => {
      window.location.href = "index.html";
    }, 380);
  }

  if (!isAuthPage) {
    if (!sessionRaw) {
      window.location.replace("auth.html");
    }
    return;
  }

  if (sessionRaw) {
    window.location.replace("index.html");
    return;
  }

  const loginForm = document.getElementById("loginForm");
  const signupForm = document.getElementById("signupForm");
  const message = document.getElementById("authMessage");

  if (!loginForm || !signupForm || !message) return;

  function setMessage(text, ok) {
    message.textContent = text;
    message.style.color = ok ? "#6fd6a2" : "#ff7d7d";
  }

  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("loginEmail").value.trim().toLowerCase();
    const password = document.getElementById("loginPassword").value;

    if (!validEmail(email)) {
      setMessage("Enter a valid email.", false);
      return;
    }

    if (password.length < 6) {
      setMessage("Password must be at least 6 characters.", false);
      return;
    }

    const users = getUsers();
    const user = users.find((u) => u.email === email && u.password === password);
    if (!user) {
      setMessage("Invalid email or password.", false);
      return;
    }

    localStorage.setItem(SESSION_KEY, JSON.stringify({ name: user.name, email: user.email, at: new Date().toISOString() }));
    setMessage("Login successful. Opening home...", true);
    goHomeWithTransition();
  });

  signupForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("signupName").value.trim();
    const email = document.getElementById("signupEmail").value.trim().toLowerCase();
    const password = document.getElementById("signupPassword").value;

    if (name.length < 3) {
      setMessage("Name must be at least 3 characters.", false);
      return;
    }

    if (!validEmail(email)) {
      setMessage("Enter a valid email.", false);
      return;
    }

    if (password.length < 6) {
      setMessage("Password must be at least 6 characters.", false);
      return;
    }

    const users = getUsers();
    if (users.some((u) => u.email === email)) {
      setMessage("Account exists. Please login.", false);
      return;
    }

    const newUser = { name, email, password };
    users.push(newUser);
    setUsers(users);
    localStorage.setItem(SESSION_KEY, JSON.stringify({ name, email, at: new Date().toISOString() }));
    setMessage("Sign up successful. Opening home...", true);
    goHomeWithTransition();
  });
})();
