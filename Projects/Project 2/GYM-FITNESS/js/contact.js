// ============================================================
// GYM FITNESS - contact.js
// Code order follows contact.html: header first, then the
// "Send a Message" form field by field.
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

// ===== SECTION 1: "Send a Message" form =====

// ---- Form helpers used by every field ----
function isValidEmail(email) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email); }
// Show an error under a field (or clear it when the message is empty)
function setError(id, message) {
  var field = document.getElementById(id).closest(".field");
  field.querySelector(".error").textContent = message;
  if (message) field.classList.add("invalid"); else field.classList.remove("invalid");
  return message === "";
}

var contactForm = document.getElementById("contactForm");

// ---- Field 1: Full name (3-40 chars, letters, spaces, hyphens, apostrophes) ----
var namePattern = /^[A-Za-z][A-Za-z '\-]{1,38}[A-Za-z]$/;
function nameError(value) {
  if (value === "") return "Full name is required.";
  if (value.length < 3) return "Name must be at least 3 characters.";
  if (value.length > 40) return "Name must be 40 characters or fewer.";
  if (!namePattern.test(value)) return "Use letters, spaces, hyphens or apostrophes only (no numbers).";
  return "";
}

// ---- Field 2: Email ----
function emailError(value) {
  if (value === "") return "Email is required.";
  if (!isValidEmail(value)) return "Please enter a valid email like example@email.com.";
  return "";
}

// ---- Field 4: Message, with its live character counter (#msgCount) ----
var messageBox = document.getElementById("cMessage");
messageBox.addEventListener("input", function () {
  document.getElementById("msgCount").textContent = messageBox.value.length + " / 500 characters";
});

// ---- Submit button: check every field, then show the success box ----
contactForm.addEventListener("submit", function (e) {
  e.preventDefault();
  var name = document.getElementById("cName").value.trim();
  var email = document.getElementById("cEmail").value.trim();
  var subject = document.getElementById("cSubject").value.trim();
  var message = messageBox.value.trim();
  var ok = true;
  ok = setError("cName", nameError(name)) && ok;
  ok = setError("cEmail", emailError(email)) && ok;
  // Field 3: Subject (3-60 characters)
  var subjectMsg = "";
  if (subject === "") subjectMsg = "Subject is required.";
  else if (subject.length < 3) subjectMsg = "Subject must be at least 3 characters.";
  else if (subject.length > 60) subjectMsg = "Subject must be 60 characters or fewer.";
  ok = setError("cSubject", subjectMsg) && ok;
  var messageMsg = "";
  if (message === "") messageMsg = "Message is required.";
  else if (message.length < 10) messageMsg = "Message must be at least 10 characters.";
  else if (message.length > 500) messageMsg = "Message must be 500 characters or fewer.";
  ok = setError("cMessage", messageMsg) && ok;
  if (!ok) return;
  var box = document.getElementById("contactSuccess");
  box.textContent = "Thank you, " + name + "! Your form was validated successfully. (Demo only – no email is actually sent.)";
  box.classList.add("show");
  contactForm.reset();
  document.getElementById("msgCount").textContent = "0 / 500 characters";
});

// ===== SECTION 2: gym information, opening hours, map - no script =====
