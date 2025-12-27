export async function fetchTopCoins() {
    const url =
        "https://api.coingecko.com/api/v3/coins/markets" +
        "?vs_currency=usd" +
        "&order=market_cap_desc" +
        "&per_page=100" +
        "&page=1" +
        "&price_change_percentage=24h";

    const res = await fetch(url);
    return res.json();
}

export async function fetchCoinDetails(coinId) {
    const url = `https://api.coingecko.com/api/v3/coins/${coinId}`;
    const res = await fetch(url);
    return res.json();
}

export async function fetchCoinHistory(coinId) {
    const url =
        `https://api.coingecko.com/api/v3/coins/${coinId}/market_chart` +
        `?vs_currency=usd&days=365`;
    const res = await fetch(url);
    return res.json();
}
