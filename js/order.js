const form = document.querySelector("#order-form");
const select = document.querySelector("#order-product");
const receipt = document.querySelector("#receipt");

for (const product of products) {
  select.add(new Option(product.name + " — " + formatPrice(product.price), product.id));
}

const initialId = new URLSearchParams(location.search).get("product");
if (findProduct(initialId)) select.value = initialId;

function updateSummary() {
  const product = findProduct(select.value);
  document.querySelector("#summary-empty").hidden = Boolean(product);
  document.querySelector("#summary-details").hidden = !product;
  if (product) {
    document.querySelector("#summary-image").src = "images/" + product.id + ".webp";
    document.querySelector("#summary-category").textContent = product.category;
    document.querySelector("#summary-name").textContent = product.name;
    document.querySelector("#summary-price").textContent = formatPrice(product.price);
  }
}

select.addEventListener("change", updateSummary);
form.addEventListener("submit", event => {
  event.preventDefault();
  const product = findProduct(select.value);
  if (!form.reportValidity() || !product) return;
  document.querySelector("#receipt-message").textContent =
    "Выбрана модель " + product.name + " за " + formatPrice(product.price) + ". Данные остались в браузере.";
  form.reset();
  select.value = product.id;
  updateSummary();
  form.hidden = true;
  receipt.hidden = false;
  receipt.focus();
});

document.querySelector("#new-order").addEventListener("click", () => {
  receipt.hidden = true;
  form.hidden = false;
  select.value = "";
  updateSummary();
  document.querySelector("#customer-name").focus();
});

document.querySelector("#order-fields").disabled = false;
updateSummary();
