function setPeriod(period) {
  document.querySelectorAll(".price").forEach(function (price) {
    price.textContent = Number(price.dataset[period]).toLocaleString("en-IN");
  });

  document.querySelectorAll(".unit, .billing-note").forEach(function (element) {
    element.textContent = element.dataset[period];
  });

  document.querySelectorAll("#monthly, #yearly").forEach(function (button) {
    var isActive = button.id === period;
    button.classList.toggle("active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });
}

document.getElementById("monthly").addEventListener("click", function () {
  setPeriod("monthly");
});

document.getElementById("yearly").addEventListener("click", function () {
  setPeriod("yearly");
});

setPeriod("monthly");
