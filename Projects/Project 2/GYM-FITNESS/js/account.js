// ============================================================
// GYM FITNESS - account.js
// Code order follows account.html: header first, then the tabs,
// then the Login panel and the Create Account panel field by field.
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

// ===== SECTION 1: the account card (.auth) =====

// ---- Form helpers used by both panels ----
function isValidEmail(email) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email); }
// Show an error under a field (or clear it when the message is empty)
function setError(id, message) {
  var field = document.getElementById(id).closest(".field");
  field.querySelector(".error").textContent = message;
  if (message) field.classList.add("invalid"); else field.classList.remove("invalid");
  return message === "";
}
// Full name: 3-40 chars, letters, spaces, hyphens and apostrophes only
var namePattern = /^[A-Za-z][A-Za-z '\-]{1,38}[A-Za-z]$/;
function nameError(value) {
  if (value === "") return "Full name is required.";
  if (value.length < 3) return "Name must be at least 3 characters.";
  if (value.length > 40) return "Name must be 40 characters or fewer.";
  if (!namePattern.test(value)) return "Use letters, spaces, hyphens or apostrophes only (no numbers).";
  return "";
}
function emailError(value) {
  if (value === "") return "Email is required.";
  if (!isValidEmail(value)) return "Please enter a valid email like example@email.com.";
  return "";
}

// ---- Tabs at the top of the card (.tabs) ----
var tabLogin = document.getElementById("tabLogin"), tabRegister = document.getElementById("tabRegister");
var loginForm = document.getElementById("loginForm"), registerForm = document.getElementById("registerForm");

// Switch between Login and Create Account tabs
function showTab(name) {
  var isLogin = name === "login";
  tabLogin.classList.toggle("active", isLogin);
  tabRegister.classList.toggle("active", !isLogin);
  loginForm.classList.toggle("show", isLogin);
  registerForm.classList.toggle("show", !isLogin);
}
tabLogin.addEventListener("click", function () { showTab("login"); });
tabRegister.addEventListener("click", function () { showTab("register"); });

// ---- Login panel (#loginForm) ----

// Show / hide password (shared by both panels)
function togglePassword(ids) {
  for (var i = 0; i < ids.length; i++) {
    var box = document.getElementById(ids[i]);
    box.type = box.type === "password" ? "text" : "password";
  }
}

// Email + password fields, the Show/Hide button and the Remember me box
document.getElementById("toggleLoginPw").addEventListener("click", function () { togglePassword(["loginPassword"]); });

// Login validation (simulated login)
loginForm.addEventListener("submit", function (e) {
  e.preventDefault();
  var email = document.getElementById("loginEmail").value.trim();
  var password = document.getElementById("loginPassword").value;
  var ok = true;
  ok = setError("loginEmail", emailError(email)) && ok;
  ok = setError("loginPassword", password === "" ? "Password is required." : "") && ok;
  if (!ok) return;
  if (document.getElementById("rememberMe").checked) localStorage.setItem("gymRememberedEmail", email);
  else localStorage.removeItem("gymRememberedEmail");
  var box = document.getElementById("loginSuccess");
  box.textContent = "Login successful (simulated demo). Welcome back!";
  box.classList.add("show");
});
// Fill the login form with the remembered email, if there is one
var rememberedEmail = localStorage.getItem("gymRememberedEmail");
if (rememberedEmail) { document.getElementById("loginEmail").value = rememberedEmail; document.getElementById("rememberMe").checked = true; }

// "Create Account" link at the bottom of the login panel
document.getElementById("goRegister").addEventListener("click", function (e) { e.preventDefault(); showTab("register"); });

// ---- Create Account panel (#registerForm) ----

// Field: Full Name (validated on submit with nameError)
// Field: Email (validated on submit with emailError)

// Field: Phone Number
var phonePattern = /^(?:\+20|0)?1[0125]\d{8}$/;

// Field: Password, with the live rules checklist (#pwRules)
function passwordError(pw) {
  if (pw === "") return "Password is required.";
  if (pw.length < 8) return "Password must be at least 8 characters.";
  if (pw.length > 30) return "Password must be 30 characters or fewer.";
  if (!/[A-Z]/.test(pw)) return "Password needs at least one uppercase letter.";
  if (!/[a-z]/.test(pw)) return "Password needs at least one lowercase letter.";
  if (!/[0-9]/.test(pw)) return "Password needs at least one number.";
  return "";
}
document.getElementById("regPassword").addEventListener("input", function () {
  var pw = this.value;
  document.getElementById("ruleLen").classList.toggle("ok", pw.length >= 8 && pw.length <= 30);
  document.getElementById("ruleUpper").classList.toggle("ok", /[A-Z]/.test(pw));
  document.getElementById("ruleLower").classList.toggle("ok", /[a-z]/.test(pw));
  document.getElementById("ruleNum").classList.toggle("ok", /[0-9]/.test(pw));
});

// Field: Confirm Password (compared in the submit handler)
// Show / Hide Passwords button under the confirm field
document.getElementById("toggleRegPw").addEventListener("click", function () { togglePassword(["regPassword", "regConfirm"]); });

// Field: Gender radios, which also fill the gym schedule box (#scheduleInfo)
var scheduleInfo = document.getElementById("scheduleInfo");
function getGender() {
  var picked = document.querySelector('input[name="gender"]:checked');
  return picked ? picked.value : "";
}
function scheduleText(gender) {
  if (gender === "male") return "Men's gym access: 24 hours a day, 7 days a week (24/7).";
  if (gender === "female") return "Women's gym access: 6:00 AM until 12:00 AM (midnight).";
  return "";
}
var genderRadios = document.querySelectorAll('input[name="gender"]');
for (var g = 0; g < genderRadios.length; g++) {
  genderRadios[g].addEventListener("change", function () {
    scheduleInfo.style.display = "block";
    scheduleInfo.textContent = scheduleText(getGender());
    setError("genderMale", "");
  });
}

// Fields: Membership Package, Subscription Duration and the Strength Athletics box.
// They feed the summary box (#selectedInfo) that sits at the top of this panel.
var planSelect = document.getElementById("regPlan"), durationSelect = document.getElementById("regDuration");
var strengthBox = document.getElementById("regStrength");
var selectedInfo = document.getElementById("selectedInfo");
var strengthWanted = false;      // what the user ticked (Elite shows it ticked but free)

// Same price table as the Membership page (EGP)
var prices = { basic: {monthly: 500, yearly: 5000}, premium: {monthly: 800, yearly: 8000}, elite: {monthly: 1300, yearly: 13000} };
var strengthPrice = {monthly: 400, yearly: 4000};
var planLabels = { basic: "Basic", premium: "Premium", elite: "Elite" };

function getTotal() {
  var total = prices[planSelect.value][durationSelect.value];
  if (planSelect.value !== "elite" && strengthWanted) total += strengthPrice[durationSelect.value];
  return total;
}
function strengthText() {
  if (planSelect.value === "elite") return "Included in Elite (0 EGP)";
  return strengthWanted ? "Added (+" + strengthPrice[durationSelect.value].toLocaleString() + " EGP)" : "Not added";
}
function refreshSummary() {
  var isElite = planSelect.value === "elite";
  strengthBox.checked = isElite ? true : strengthWanted;
  strengthBox.disabled = isElite;
  document.getElementById("strengthNote").textContent = isElite
    ? "Strength Athletics is already included in your Elite membership."
    : "Optional add-on: " + strengthPrice[durationSelect.value].toLocaleString() + " EGP per " + (durationSelect.value === "monthly" ? "month" : "year") + ".";
  selectedInfo.style.display = "block";
  selectedInfo.innerHTML = "<strong>Your membership</strong><br>Package: " + planLabels[planSelect.value] + " (" + durationSelect.value + ")<br>Strength Athletics: " + strengthText() + "<br><strong>Total: " + getTotal().toLocaleString() + " EGP</strong>";
}
// A plan picked on the Membership page is waiting in localStorage
var saved = localStorage.getItem("gymMembership");
if (saved) {
  var choice = JSON.parse(saved);
  planSelect.value = choice.plan;
  durationSelect.value = choice.duration;
  strengthWanted = choice.strengthPaid === true;
  showTab("register");      // visitor came from Membership: open registration
}
planSelect.addEventListener("change", refreshSummary);
durationSelect.addEventListener("change", refreshSummary);
strengthBox.addEventListener("change", function () { strengthWanted = strengthBox.checked; refreshSummary(); });
refreshSummary();

// Field: Terms and Conditions, then the Create Account button
registerForm.addEventListener("submit", function (e) {
  e.preventDefault();
  var name = document.getElementById("regName").value.trim();
  var email = document.getElementById("regEmail").value.trim();
  var phone = document.getElementById("regPhone").value.trim();
  var password = document.getElementById("regPassword").value;
  var confirm = document.getElementById("regConfirm").value;
  var gender = getGender();
  var ok = true;
  ok = setError("regName", nameError(name)) && ok;
  ok = setError("regEmail", emailError(email)) && ok;
  var phoneMsg = "";
  if (phone === "") phoneMsg = "Phone number is required.";
  else if (!phonePattern.test(phone)) phoneMsg = "Enter a valid Egyptian mobile number, e.g. 01012345678 or +201012345678.";
  ok = setError("regPhone", phoneMsg) && ok;
  ok = setError("regPassword", passwordError(password)) && ok;
  var confirmMsg = "";
  if (confirm === "") confirmMsg = "Please confirm your password.";
  else if (confirm !== password) confirmMsg = "Passwords do not match.";
  ok = setError("regConfirm", confirmMsg) && ok;
  ok = setError("genderMale", gender === "" ? "Please select your gender (Male or Female)." : "") && ok;
  ok = setError("regTerms", document.getElementById("regTerms").checked ? "" : "You must accept the Terms and Conditions.") && ok;
  if (!ok) return;
  // Save only non-sensitive demo info (NO password)
  localStorage.setItem("gymDemoUser", JSON.stringify({ name: name, email: email, gender: gender, plan: planSelect.value, duration: durationSelect.value, strength: planSelect.value === "elite" || strengthWanted, total: getTotal() }));
  localStorage.removeItem("gymMembership");
  var box = document.getElementById("registerSuccess");
  box.textContent = "Account created! Welcome, " + name + ". " + planLabels[planSelect.value] + " (" + durationSelect.value + ") – Strength Athletics: " + strengthText() + " – Total: " + getTotal().toLocaleString() + " EGP. " + scheduleText(gender);
  box.classList.add("show");
  registerForm.reset();
  strengthWanted = false;
  scheduleInfo.style.display = "none";
  refreshSummary();
  document.getElementById("registerSuccess").scrollIntoView();
});

// "Login" link at the bottom of the register panel
document.getElementById("goLogin").addEventListener("click", function (e) { e.preventDefault(); showTab("login"); });

// ===== SECTION 2: demo note, footer - no script =====
