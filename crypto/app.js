import { fetchTopCoins } from "./api.js";

const table = document.getElementById("coinTable");
const searchInput = document.getElementById("searchInput");
const sortSelect = document.getElementById("sortSelect");

const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const pageInfo = document.getElementById("pageInfo");

let coinsData = [];
let filteredData = [];

const ITEMS_PER_PAGE = 20;
let currentPage = 1;

// ---------------- LOAD COINS ----------------
async function loadCoins() {
    coinsData = await fetchTopCoins();
    filteredData = coinsData;
    currentPage = 1;
    renderPage();
}

// ---------------- RENDER PAGE ----------------
function renderPage() {
    table.innerHTML = "";

    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    const end = start + ITEMS_PER_PAGE;
    const pageCoins = filteredData.slice(start, end);

    pageCoins.forEach(coin => {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${coin.market_cap_rank}</td>
            <td class="coin-link" data-id="${coin.id}">
                ${coin.name} (${coin.symbol.toUpperCase()})
            </td>
            <td>$${coin.current_price.toLocaleString()}</td>
            <td class="${coin.price_change_percentage_24h >= 0 ? 'green' : 'red'}">
                ${coin.price_change_percentage_24h.toFixed(2)}%
            </td>
        `;

        row.querySelector(".coin-link").addEventListener("click", () => {
            window.location.href = `details.html?id=${coin.id}`;
        });

        table.appendChild(row);
    });

    const totalPages = Math.ceil(filteredData.length / ITEMS_PER_PAGE);
    pageInfo.innerText = `Page ${currentPage} of ${totalPages}`;

    prevBtn.disabled = currentPage === 1;
    nextBtn.disabled = currentPage === totalPages;
}

// ---------------- PAGINATION CONTROLS ----------------
prevBtn.addEventListener("click", () => {
    if (currentPage > 1) {
        currentPage--;
        renderPage();
    }
});

nextBtn.addEventListener("click", () => {
    const totalPages = Math.ceil(filteredData.length / ITEMS_PER_PAGE);
    if (currentPage < totalPages) {
        currentPage++;
        renderPage();
    }
});

// ---------------- SEARCH ----------------
searchInput.addEventListener("input", () => {
    const value = searchInput.value.toLowerCase();
    filteredData = coinsData.filter(coin =>
        coin.name.toLowerCase().includes(value)
    );
    currentPage = 1;
    renderPage();
});

// ---------------- SORTING ----------------
sortSelect.addEventListener("change", () => {
    const value = sortSelect.value;
    filteredData = [...filteredData];

    if (value === "market_cap") {
        filteredData.sort((a, b) => b.market_cap - a.market_cap);
    } 
    else if (value === "price") {
        filteredData.sort((a, b) => b.current_price - a.current_price);
    } 
    else if (value === "change") {
        filteredData.sort(
            (a, b) => b.price_change_percentage_24h - a.price_change_percentage_24h
        );
    }

    currentPage = 1;
    renderPage();
});

// ---------------- AUTO REFRESH ----------------
setInterval(loadCoins, 30000);
loadCoins();
