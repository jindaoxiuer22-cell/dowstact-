
// DOWSTACT — INTERACTION SYSTEM

const menuButton = document.getElementById("menuButton");
const closeMenu = document.getElementById("closeMenu");
const menuOverlay = document.getElementById("menuOverlay");

// Fullscreen navigation
menuButton.addEventListener("click", () => {
  menuOverlay.classList.add("active");
  document.body.style.overflow = "hidden";
});

function closeNavigation() {
  menuOverlay.classList.remove("active");
  document.body.style.overflow = "";
}

closeMenu.addEventListener("click", closeNavigation);

document.querySelectorAll(".menu-overlay a").forEach(link => {
  link.addEventListener("click", closeNavigation);
});

// Scroll reveal animation
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.15
});

document.querySelectorAll(".reveal").forEach(element => {
  observer.observe(element);
});

// Smooth navigation
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener("click", event => {
    const target = document.querySelector(link.getAttribute("href"));

    if (target) {
      event.preventDefault();
      target.scrollIntoView({
        behavior: "smooth"
      });
    }
  });
});

console.log("DOWSTACT — SYSTEM INITIALIZED.");
