document.addEventListener("DOMContentLoaded", function () {
  initFAQToggle();
  initCookieConsent();

  const year = document.getElementById("current-year");
  if (year) year.textContent = new Date().getFullYear();

  if (typeof initFooterYear === "function") initFooterYear();
  if (typeof initCookieConsent === "function") initCookieConsent();
});

function initFAQToggle() {
  const questions = document.querySelectorAll(".faq-question");

  questions.forEach((btn) => {
    btn.addEventListener("click", function () {
      const icon = btn.querySelector("i");
      const answer = btn.nextElementSibling;

      document.querySelectorAll(".faq-answer").forEach(a => {
        if (a !== answer) a.classList.remove("show");
      });
      document.querySelectorAll(".faq-question").forEach(q => {
        if (q !== btn) q.classList.remove("active");
        const i = q.querySelector("i");
        if (q !== btn && i) {
          i.classList.remove("fa-chevron-up");
          i.classList.add("fa-chevron-down");
        }
      });

      btn.classList.toggle("active");
      answer.classList.toggle("show");
      icon.classList.toggle("fa-chevron-down");
      icon.classList.toggle("fa-chevron-up");
    });
  });
}