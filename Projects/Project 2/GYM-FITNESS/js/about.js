// ============================================================
// GYM FITNESS - about.js
// Code order follows about.html: header first, then the main
// content, then the footer.
// ============================================================

// ===== HEADER / NAVBAR: mobile menu =====
var hamburger = document.getElementById("hamburger");
var navLinks = document.getElementById("navLinks");
hamburger.addEventListener("click", function () {   // open/close the menu
  hamburger.classList.toggle("open");
  navLinks.classList.toggle("open");
});

// ===== MAIN: fade sections in on scroll (.reveal) =====
var revealItems = document.querySelectorAll(".reveal");
function showOnScroll() {                            // fade items in when visible
  for (var i = 0; i < revealItems.length; i++) {
    if (revealItems[i].getBoundingClientRect().top < window.innerHeight - 60) revealItems[i].classList.add("visible");
  }
}
window.addEventListener("scroll", showOnScroll);
window.addEventListener("load", showOnScroll);

// ===== PAGE-SPECIFIC CODE =====
// About page: no extra logic needed beyond the menu and the reveal effect.
