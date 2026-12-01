const cardList = document.querySelector("#catalog-products");
const categorySelect = document.querySelector("#category");
const budgetInput = document.querySelector("#budget");
const filters = document.querySelector("#filters");

for (const product of products) {
  categorySelect.add(new Option(product.category, product.category));
}

function showResults() {
  const category = categorySelect.value;
  const budget = budgetInput.value;
  const matches = products.filter(product =>
    (!category || product.category === category) &&
    (budget === "" || product.price <= Number(budget))
  );
  cardList.innerHTML = matches.map(productCard).join("");
  document.querySelector("#result-count").textContent = "Найдено моделей: " + matches.length;
  document.querySelector("#no-results").hidden = matches.length > 0;
}

filters.addEventListener("input", showResults);
filters.addEventListener("submit", event => event.preventDefault());
filters.addEventListener("reset", () => requestAnimationFrame(showResults));
document.querySelector("#clear-empty").addEventListener("click", () => {
  filters.reset();
  categorySelect.focus();
});
showResults();
