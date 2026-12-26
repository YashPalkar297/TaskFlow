const monthlyBtn = document.getElementById("monthly");
const yearlyBtn = document.getElementById("yearly");

const prices = document.querySelectorAll(".price");

function updatePricing(cycle) {

    prices.forEach((price) => {

        const monthlyPrice = price.dataset.monthly;
        const yearlyPrice = price.dataset.yearly;

        if (cycle === "monthly") {
            price.textContent = monthlyPrice;
        } else {
            price.textContent = yearlyPrice;
        }

        const unit = price.parentElement.querySelector(".unit");

        if (monthlyPrice === "Free") {
            unit.textContent = "Forever";
        } else {
            unit.textContent = cycle === "monthly"
                ? "per month"
                : "per year";
        }
    });

    monthlyBtn.classList.toggle("active", cycle === "monthly");
    yearlyBtn.classList.toggle("active", cycle === "yearly");

    monthlyBtn.setAttribute("aria-pressed", cycle === "monthly");
    yearlyBtn.setAttribute("aria-pressed", cycle === "yearly");
}

monthlyBtn.addEventListener("click", () => {
    updatePricing("monthly");
});

yearlyBtn.addEventListener("click", () => {
    updatePricing("yearly");
});