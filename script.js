
// Get Monthly and Yearly buttons
const buttons = {
    monthly: document.getElementById("monthly"),
    yearly: document.getElementById("yearly")
};

// Get all pricing elements
const prices = document.querySelectorAll(".price span");
const units = document.querySelectorAll(".unit");

// Function to change billing period
function setPeriod(period) {

    // Update all prices
    prices.forEach(function(price) {
        price.textContent = Number(
            price.dataset[period]
        ).toLocaleString("en-IN");
    });

    // Update billing labels
    units.forEach(function(unit) {
        unit.textContent =
            period === "monthly"
                ? "per month"
                : "per year";
    });

    // Update active button
    Object.keys(buttons).forEach(function(key) {

        buttons[key].setAttribute(
            "aria-pressed",
            String(key === period)
        );

        buttons[key].classList.toggle(
            "active",
            key === period
        );
    });
}

// Monthly button click
buttons.monthly.addEventListener("click", function() {
    setPeriod("monthly");
});

// Yearly button click
buttons.yearly.addEventListener("click", function() {
    setPeriod("yearly");
});

// Default billing period
setPeriod("monthly");
