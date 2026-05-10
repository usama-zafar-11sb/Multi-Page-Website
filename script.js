document.addEventListener("DOMContentLoaded", () => {
  // Intersection Observer for scroll animations
  const observerOptions = {
    threshold: 0.1,
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("animate-up");
        entry.target.style.opacity = "1";
      }
    });
  }, observerOptions);

  document.querySelectorAll("section, .project-card, .about-grid, .contact-card").forEach((el) => {
    el.style.opacity = "0";
    observer.observe(el);
  });

  // Dynamic Copyright Year
  const yearSpan = document.getElementById("current-year");
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  // Sticky Header Effect
  window.addEventListener("scroll", () => {
    const header = document.querySelector("header");
    if (header) {
      if (window.scrollY > 50) {
        header.style.padding = "0.8rem 0";
        header.style.background = "rgba(3, 7, 18, 0.9)";
      } else {
        header.style.padding = "1rem 0";
        header.style.background = "rgba(3, 7, 18, 0.7)";
      }
    }
  });
});
