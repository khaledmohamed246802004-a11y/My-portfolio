// ===== SHARED: mobile menu + scroll reveal =====
var hamburger = document.getElementById("hamburger");
var navLinks = document.getElementById("navLinks");
hamburger.addEventListener("click", function () {   // open/close the menu
  hamburger.classList.toggle("open");
  navLinks.classList.toggle("open");
});
var revealItems = document.querySelectorAll(".reveal");
function showOnScroll() {                            // fade items in when visible
  for (var i = 0; i < revealItems.length; i++) {
    if (revealItems[i].getBoundingClientRect().top < window.innerHeight - 60) revealItems[i].classList.add("visible");
  }
}
window.addEventListener("scroll", showOnScroll);
window.addEventListener("load", showOnScroll);
// ===== PAGE-SPECIFIC CODE =====
// Prices are examples in EGP. Yearly plans include a discount.
var prices = {
  basic: { monthly: 500, yearly: 5000 },
  premium: { monthly: 800, yearly: 8000 },
  elite: { monthly: 1300, yearly: 13000 }
};
var addonPrices = { monthly: 400, yearly: 4000 };
var currentDuration = "monthly";
var btnMonthly = document.getElementById("btnMonthly");
var btnYearly = document.getElementById("btnYearly");

function updatePrices(duration) {
  currentDuration = duration;
  var plans = ["basic", "premium", "elite"];
  for (var i = 0; i < plans.length; i++) {
    var plan = plans[i];
    document.getElementById("price-" + plan).textContent = prices[plan][duration].toLocaleString();
    var saving = prices[plan].monthly * 12 - prices[plan].yearly;
    document.getElementById("period-" + plan).textContent =
      duration === "monthly" ? "per month" : "per year (save " + saving.toLocaleString() + " EGP)";
  }
  btnMonthly.classList.toggle("active", duration === "monthly");
  btnYearly.classList.toggle("active", duration === "yearly");
  document.getElementById("selectDuration").value = duration;
  updateSelection();
}
btnMonthly.addEventListener("click", function () { updatePrices("monthly"); });
btnYearly.addEventListener("click", function () { updatePrices("yearly"); });

var selectPlan = document.getElementById("selectPlan");
var selectDuration = document.getElementById("selectDuration");
var strengthAddon = document.getElementById("strengthAddon");
var addonMessage = document.getElementById("addonMessage");

function updateSelection() {
  var plan = selectPlan.value;
  var duration = selectDuration.value;
  var included = plan === "elite";
  if (included) {
    strengthAddon.checked = false;
    strengthAddon.disabled = true;
    addonMessage.textContent = "Strength Athletics is already included in your Elite membership.";
  } else {
    strengthAddon.disabled = false;
    addonMessage.textContent = "Optional paid add-on: " + addonPrices[duration].toLocaleString() + " EGP.";
  }
  var total = prices[plan][duration];
  if (strengthAddon.checked && !included) total += addonPrices[duration];
  document.getElementById("selectionTotal").textContent = total.toLocaleString() + " EGP";
}
selectPlan.addEventListener("change", updateSelection);
selectDuration.addEventListener("change", function () {
  currentDuration = selectDuration.value;
  updatePrices(currentDuration);
});
strengthAddon.addEventListener("change", updateSelection);

// The package cards select that package in the membership builder.
var packageButtons = document.querySelectorAll(".join-btn");
for (var i = 0; i < packageButtons.length; i++) {
  packageButtons[i].addEventListener("click", function () {
    selectPlan.value = this.getAttribute("data-plan");
    updateSelection();
    document.querySelector(".selection-panel").scrollIntoView({ behavior: "smooth", block: "center" });
  });
}

document.getElementById("continueMembership").addEventListener("click", function () {
  var plan = selectPlan.value;
  var duration = selectDuration.value;
  var included = plan === "elite";
  var paidAddon = strengthAddon.checked && !included;   // extra charge only for Basic/Premium
  var choice = {
    plan: plan,
    duration: duration,
    // keys read by account.js
    strength: included || paidAddon,
    strengthPaid: paidAddon,
    // descriptive keys from the reference version
    strengthAthletics: included || paidAddon,
    strengthAthleticsAddon: paidAddon,
    strengthAthleticsIncluded: included
  };
  localStorage.setItem("gymMembership", JSON.stringify(choice));
  window.location.href = "account.html";
});
document.getElementById("viewCoach").addEventListener("click", function () {
  window.location.href = "trainers.html#:~:text=Strength%20Athletics%20Coach";   // opens the existing Strength Athletics Coach section
});
updatePrices("monthly");
