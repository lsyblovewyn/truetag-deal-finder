// TrueTag board logic: renders the deals, wires the search box, the store /
// discount / verdict filters, the category chips and the sort order. Filter
// state also lives in the URL hash (for example #cat=Audio&min=40) so a view
// can be linked or photographed exactly as filtered. No network requests:
// everything shown comes from deals.js in this folder.

import { deals } from "./deals.js";
import { VERDICTS, discountPercent, savingAmount, formatMoney, formatChecked } from "./verdicts.js";

const state = { query: "", category: "All", store: "All", minDiscount: 0, verdict: "", sort: "discount" };

const grid = document.getElementById("deal-grid");
const emptyState = document.getElementById("empty-state");
const resultCount = document.getElementById("result-count");
const searchInput = document.getElementById("search");
const storeFilter = document.getElementById("store-filter");
const discountFilter = document.getElementById("discount-filter");
const verdictFilter = document.getElementById("verdict-filter");
const sortOrder = document.getElementById("sort-order");
const chipsBox = document.getElementById("category-chips");
const headStats = document.getElementById("head-stats");

function uniqueSorted(values) {
  return [...new Set(values)].sort((a, b) => a.localeCompare(b));
}

function buildControls() {
  const stores = uniqueSorted(deals.map((d) => d.store));
  storeFilter.innerHTML = ["All", ...stores]
    .map((s) => `<option value="${s}">${s === "All" ? "All stores" : s}</option>`)
    .join("");

  const categories = ["All", ...uniqueSorted(deals.map((d) => d.category))];
  chipsBox.innerHTML = categories
    .map((c) => `<button type="button" class="chip" data-category="${c}">${c}</button>`)
    .join("");
  chipsBox.querySelectorAll(".chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      state.category = chip.dataset.category;
      syncHash();
      render();
    });
  });

  const storeCount = stores.length;
  const trueLows = deals.filter((d) => d.verdict === "true-low").length;
  headStats.textContent =
    `${deals.length} deals · ${storeCount} stores · ${trueLows} tagged True low · every price checked Nov 28, 2026 (UTC)`;
}

function dealMatches(deal) {
  if (state.category !== "All" && deal.category !== state.category) return false;
  if (state.store !== "All" && deal.store !== state.store) return false;
  if (discountPercent(deal) < state.minDiscount) return false;
  if (state.verdict && deal.verdict !== state.verdict) return false;
  if (state.query) {
    const haystack = `${deal.title} ${deal.store} ${deal.category}`.toLowerCase();
    if (!haystack.includes(state.query.toLowerCase())) return false;
  }
  return true;
}

function sortedDeals(list) {
  const by = {
    "discount": (a, b) => discountPercent(b) - discountPercent(a) || savingAmount(b) - savingAmount(a),
    "saving": (a, b) => savingAmount(b) - savingAmount(a),
    "price-low": (a, b) => a.price - b.price,
    "price-high": (a, b) => b.price - a.price,
  }[state.sort];
  return [...list].sort(by);
}

function cardHtml(deal) {
  const pct = discountPercent(deal);
  const verdict = VERDICTS[deal.verdict];
  return `
  <article class="card">
    <div class="card-top">
      <span class="store">${deal.store}</span>
      <span class="category">${deal.category}</span>
      <span class="off">-${pct}%</span>
    </div>
    <h3 class="card-title">${deal.title}</h3>
    <p class="prices">
      <span class="price">${formatMoney(deal.price)}</span>
      <span class="was">${formatMoney(deal.was)}</span>
      <span class="save">Save ${formatMoney(savingAmount(deal))}</span>
    </p>
    <p class="verdict-line"><span class="pill pill-${deal.verdict}">${verdict.label}</span></p>
    <p class="why">${deal.why}</p>
    <p class="meta">${formatChecked(deal.checked)}<br>Source: ${deal.source}</p>
    <a class="store-link" href="${deal.url}" target="_blank" rel="noopener">View at ${deal.store} →</a>
  </article>`;
}

function render() {
  const visible = sortedDeals(deals.filter(dealMatches));
  grid.innerHTML = visible.map(cardHtml).join("");
  emptyState.hidden = visible.length > 0;
  resultCount.textContent =
    visible.length === deals.length
      ? `Showing all ${visible.length} deals`
      : `Showing ${visible.length} of ${deals.length} deals`;
  chipsBox.querySelectorAll(".chip").forEach((chip) => {
    chip.classList.toggle("chip-active", chip.dataset.category === state.category);
  });
  storeFilter.value = state.store;
  discountFilter.value = String(state.minDiscount);
  verdictFilter.value = state.verdict;
  sortOrder.value = state.sort;
  if (searchInput.value !== state.query) searchInput.value = state.query;
}

function syncHash() {
  const params = new URLSearchParams();
  if (state.query) params.set("q", state.query);
  if (state.category !== "All") params.set("cat", state.category);
  if (state.store !== "All") params.set("store", state.store);
  if (state.minDiscount) params.set("min", String(state.minDiscount));
  if (state.verdict) params.set("tag", state.verdict);
  if (state.sort !== "discount") params.set("sort", state.sort);
  const text = params.toString();
  history.replaceState(null, "", text ? `#${text}` : location.pathname + location.search);
}

function readHash() {
  const params = new URLSearchParams(location.hash.replace(/^#/, ""));
  state.query = params.get("q") || "";
  state.category = params.get("cat") || "All";
  state.store = params.get("store") || "All";
  state.minDiscount = Number(params.get("min") || 0);
  state.verdict = params.get("tag") || "";
  state.sort = params.get("sort") || "discount";
}

searchInput.addEventListener("input", () => { state.query = searchInput.value.trim(); syncHash(); render(); });
storeFilter.addEventListener("change", () => { state.store = storeFilter.value; syncHash(); render(); });
discountFilter.addEventListener("change", () => { state.minDiscount = Number(discountFilter.value); syncHash(); render(); });
verdictFilter.addEventListener("change", () => { state.verdict = verdictFilter.value; syncHash(); render(); });
sortOrder.addEventListener("change", () => { state.sort = sortOrder.value; syncHash(); render(); });
window.addEventListener("hashchange", () => { readHash(); render(); });

buildControls();
readHash();
render();
