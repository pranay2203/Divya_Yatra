(function () {
  const SESSION_KEY = "divya_auth_session";
  const USERS_KEY = "divya_auth_users";

  const gate = document.getElementById("authGate");
  if (!gate) return;

  const body = document.body;
  const tabLogin = document.getElementById("tabLogin");
  const tabSignup = document.getElementById("tabSignup");
  const loginForm = document.getElementById("gateLoginForm");
  const signupForm = document.getElementById("gateSignupForm");
  const message = document.getElementById("gateMessage");

  function loadUsers() {
    try {
      const raw = localStorage.getItem(USERS_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  function saveUsers(users) {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  }

  function setMessage(text, ok = false) {
    message.textContent = text;
    message.style.color = ok ? "#6fd6a2" : "#ff7d7d";
  }

  function switchTab(mode) {
    const loginMode = mode === "login";
    loginForm.classList.toggle("hidden", !loginMode);
    signupForm.classList.toggle("hidden", loginMode);
    tabLogin.classList.toggle("active", loginMode);
    tabSignup.classList.toggle("active", !loginMode);
    setMessage("");
  }

  function unlockHome(user) {
    localStorage.setItem(SESSION_KEY, JSON.stringify(user));
    gate.classList.add("hidden");
    window.setTimeout(() => {
      gate.setAttribute("hidden", "hidden");
      body.classList.remove("gate-locked");
    }, 420);
  }

  function validateEmail(email) {
    return /^\S+@\S+\.\S+$/.test(email);
  }

  tabLogin.addEventListener("click", () => switchTab("login"));
  tabSignup.addEventListener("click", () => switchTab("signup"));

  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("gateLoginEmail").value.trim().toLowerCase();
    const password = document.getElementById("gateLoginPassword").value;

    if (!validateEmail(email)) {
      setMessage("Enter a valid email.");
      return;
    }

    if (password.length < 6) {
      setMessage("Password must be at least 6 characters.");
      return;
    }

    const users = loadUsers();
    const found = users.find((u) => u.email === email && u.password === password);
    if (!found) {
      setMessage("Invalid email or password.");
      return;
    }

    setMessage("Login successful. Redirecting...", true);
    unlockHome({ name: found.name, email: found.email, at: new Date().toISOString() });
  });

  signupForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("gateSignupName").value.trim();
    const email = document.getElementById("gateSignupEmail").value.trim().toLowerCase();
    const password = document.getElementById("gateSignupPassword").value;

    if (name.length < 3) {
      setMessage("Name must be at least 3 characters.");
      return;
    }

    if (!validateEmail(email)) {
      setMessage("Enter a valid email.");
      return;
    }

    if (password.length < 6) {
      setMessage("Password must be at least 6 characters.");
      return;
    }

    const users = loadUsers();
    if (users.some((u) => u.email === email)) {
      setMessage("Account already exists. Please login.");
      switchTab("login");
      document.getElementById("gateLoginEmail").value = email;
      return;
    }

    const user = { name, email, password };
    users.push(user);
    saveUsers(users);

    setMessage("Sign-up successful. Redirecting...", true);
    unlockHome({ name: user.name, email: user.email, at: new Date().toISOString() });
  });

  const existingSession = localStorage.getItem(SESSION_KEY);
  if (existingSession) {
    gate.setAttribute("hidden", "hidden");
    body.classList.remove("gate-locked");
  }
})();
