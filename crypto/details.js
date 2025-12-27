import { fetchCoinDetails, fetchCoinHistory } from "./api.js";

// Read coin id from URL
const params = new URLSearchParams(window.location.search);
const coinId = params.get("id");

const nameEl = document.getElementById("coinName");
const descEl = document.getElementById("coinDescription");
const table = document.getElementById("detailsTable");



async function loadDetails() {
    const data = await fetchCoinDetails(coinId);
    const history = await fetchCoinHistory(coinId);

    nameEl.innerText = data.name;

    // Description (simple)
    descEl.innerText =
        data.description.en
            ? data.description.en.slice(0, 400) + "..."
            : "No description available.";

    // 1 Year low & high (calculated)
    const prices = history.prices.map(p => p[1]);
    const oneYearLow = Math.min(...prices);
    const oneYearHigh = Math.max(...prices);

    const rows = [
        ["Current Price", `$${data.market_data.current_price.usd}`],
        ["Market Rank", data.market_cap_rank],
        ["Market Cap", `$${data.market_data.market_cap.usd.toLocaleString()}`],
        ["Global Volume", `$${data.market_data.total_volume.usd.toLocaleString()}`],
        ["All Time High (ATH)", `$${data.market_data.ath.usd}`],
        ["1 Year Low", `$${oneYearLow.toFixed(2)}`],
        ["1 Year High", `$${oneYearHigh.toFixed(2)}`]
    ];

    table.innerHTML = "";
    rows.forEach(row => {
        table.innerHTML += `
            <tr>
                <td><b>${row[0]}</b></td>
                <td>${row[1]}</td>
            </tr>
        `;
    });
}

loadDetails();
// ---------- INVESTMENT SIMULATOR (Educational) ----------

const slider = document.getElementById("amountSlider");
const amountValue = document.getElementById("amountValue");
const investedAmount = document.getElementById("investedAmount");
const totalValueEl = document.getElementById("totalValue");
const profitTextEl = document.getElementById("profitText");
const percentageTextEl = document.getElementById("percentageText");

if (slider) {
    slider.addEventListener("input", () => {
        amountValue.innerText = slider.value;
        investedAmount.innerText = slider.value;
        totalValue.innerText = "Your total investment would be ₹0";
    });

    document.querySelectorAll(".year-buttons button").forEach(btn => {
        btn.addEventListener("click", () => {
            const years = Number(btn.dataset.years);
            calculateReturn(years);
        });
    });
}

function calculateReturn(years) {
    const amount = Number(slider.value);

    let multiplier = 1;
    if (years === 1) multiplier = 1.5;
    if (years === 2) multiplier = 3.2;
    if (years === 3) multiplier = 5.7;

    const total = Math.round(amount * multiplier);
    const profit = total - amount;
    const percentage = ((profit / amount) * 100).toFixed(0);

    document.getElementById("totalValue").innerText =
        `"Your total investment would be : ₹${total.toLocaleString("en-IN")}`;

    document.getElementById("profitText").innerText =
        `Profit: ₹${profit.toLocaleString("en-IN")}`;

    document.getElementById("percentageText").innerText =
        `Return: +${percentage}%`;
}

