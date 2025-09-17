document.addEventListener("DOMContentLoaded", () => {
  const switcher = document.getElementById("language-switcher");
  if (!switcher) return;

  const defaultLang = localStorage.getItem("lang") || "en";
  loadLanguage(defaultLang);
  switcher.value = defaultLang;

  switcher.addEventListener("change", (e) => {
    const lang = e.target.value;
    localStorage.setItem("lang", lang);
    loadLanguage(lang);
  });
});

function loadLanguage(lang) {
  fetch(`lang/${lang}.json`)
    .then(res => res.json())
    .then(data => {
      document.querySelectorAll("[data-translate]").forEach(el => {
        const key = el.getAttribute("data-translate");
        if (data[key]) el.textContent = data[key];
      });
    });
}
