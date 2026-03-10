function scrollToSection(id) {
  const el = document.getElementById(id);
  if (!el) return;
  const navOffset = 72;
  const rect = el.getBoundingClientRect();
  const target = rect.top + window.scrollY - navOffset;
  window.scrollTo({ top: target, behavior: "smooth" });
}

document.addEventListener("DOMContentLoaded", () => {
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
});

