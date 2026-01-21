// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();

    document.querySelector(this.getAttribute("href")).scrollIntoView({
      behavior: "smooth",
    });
  });
});

// Simple animation on scroll (optional enhancement)
const observerOptions = {
  root: null,
  rootMargin: "0px",
  threshold: 0.1,
};

const observer = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("animate-fade-in-up");
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

document.querySelectorAll("section").forEach((section) => {
  section.classList.add(
    "opacity-0",
    "transition",
    "duration-1000",
    "transform",
    "translate-y-4",
  ); // Initial state
  observer.observe(section);
});

// Add class when visible
document.addEventListener("DOMContentLoaded", () => {
  const style = document.createElement("style");
  style.innerHTML = `
        .animate-fade-in-up {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
    `;
  document.head.appendChild(style);
});

const modalBtn = document.querySelector("#modal-btn");
const closeModalBtn = document.querySelector("#close-modal-btn");

modalBtn.addEventListener("click", () => {
  document.querySelector("dialog").showModal();
});

closeModalBtn.addEventListener("click", () => {
  document.querySelector("dialog").close();
});
