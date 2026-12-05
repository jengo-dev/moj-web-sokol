const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector("#site-nav");

if (menuToggle && siteNav) {
  menuToggle.addEventListener("click", () => {
    const open = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!open));
    siteNav.classList.toggle("is-open", !open);
  });
  siteNav.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      menuToggle.setAttribute("aria-expanded", "false");
      siteNav.classList.remove("is-open");
    }
  });
}

const year = document.querySelector("#current-year");
if (year) year.textContent = String(new Date().getFullYear());

document.querySelectorAll(".filter-button").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter-button").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    const filter = button.dataset.filter;
    document.querySelectorAll(".project-card").forEach((card) => {
      card.classList.toggle("is-hidden", filter !== "all" && card.dataset.category !== filter);
    });
  });
});

const contactForm = document.querySelector("#contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const note = document.querySelector("#form-note");

    if (!contactForm.checkValidity()) {
      contactForm.reportValidity();
      note.textContent = "Skontrolujte povinné údaje a súhlas s spracovaním.";
      note.className = "form-note error";
      return;
    }

    const data = new FormData(contactForm);
    const subject = `Dopyt: ${data.get("service")} — ${data.get("name")}`;
    const body = [
      `Meno: ${data.get("name")}`,
      `E-mail: ${data.get("email")}`,
      `Telefón: ${data.get("phone")}`,
      `Služba: ${data.get("service")}`,
      `Rozloha: ${data.get("area") || "neuvedená"} m²`,
      `Lokalita: ${data.get("location")}`,
      `Rozpočet: ${data.get("budget") || "neuvedený"}`,
      "",
      String(data.get("message") || "")
    ].join("\n");

    note.textContent = "Žiadosť je pripravená. Otváram váš e-mailový program.";
    note.className = "form-note success";
    window.location.href = `mailto:info@flovex.sk?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
}
