(function () {
  const body = document.body;
  if (!body || !body.classList.contains("page-cinematic")) return;

  const spotlight = document.createElement("div");
  spotlight.className = "spotlight";
  body.prepend(spotlight);

  window.addEventListener("mousemove", (e) => {
    const x = `${Math.round((e.clientX / window.innerWidth) * 100)}%`;
    const y = `${Math.round((e.clientY / window.innerHeight) * 100)}%`;
    body.style.setProperty("--mx", x);
    body.style.setProperty("--my", y);
  });
})();
