(() => {
  const root = document.documentElement;
  const themeButtons = document.querySelectorAll(".theme-toggle");
  const savedTheme = localStorage.getItem("portfolio-theme");
  const systemLight = window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches;
  const initialTheme = savedTheme || (systemLight ? "light" : "dark");

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    themeButtons.forEach((button) => {
      const isDark = theme === "dark";
      button.setAttribute("aria-label", isDark ? "Switch to light theme" : "Switch to dark theme");
      const icon = button.querySelector(".theme-icon");
      if (icon) icon.textContent = isDark ? "☼" : "☾";
    });
    localStorage.setItem("portfolio-theme", theme);
  }
  applyTheme(initialTheme);
  themeButtons.forEach((button) => button.addEventListener("click", () => {
    applyTheme(root.getAttribute("data-theme") === "dark" ? "light" : "dark");
  }));

  const menuButton = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");
  if (menuButton && navLinks) {
    menuButton.addEventListener("click", () => {
      const open = navLinks.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(open));
      menuButton.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
    });
    navLinks.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation menu");
    }));
  }

  document.querySelectorAll(".year").forEach((element) => {
    element.textContent = new Date().getFullYear();
  });

  const form = document.querySelector("#contact-form");
  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const data = new FormData(form);
      const recipient = "your-email@example.com"; // Replace with your email address.
      const subject = encodeURIComponent(data.get("subject"));
      const body = encodeURIComponent(
        `Name: ${data.get("name")}\nEmail: ${data.get("email")}\n\n${data.get("message")}`
      );
      const status = document.querySelector("#form-status");
      if (recipient === "your-email@example.com") {
        status.textContent = "Demo mode: replace your-email@example.com in js/script.js with your real email address to activate this form.";
        return;
      }
      status.textContent = "Opening your email app…";
      window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;
    });
  }
})();