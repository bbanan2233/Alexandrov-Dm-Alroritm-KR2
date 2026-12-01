const productId = new URLSearchParams(location.search).get("id");
const product = findProduct(productId ?? "gpu");

if (!product) {
  document.querySelector("#missing-product").hidden = false;
  document.title = "Модель не найдена · SHIFT PC";
} else {
  document.title = product.name + " · SHIFT PC";
  document.querySelector("#crumb-name").textContent = product.name;
  document.querySelector("#product-name").textContent = product.name;
  document.querySelector("#product-category").textContent = product.category;
  document.querySelector("#product-badge").textContent = product.badge;
  document.querySelector("#product-summary").textContent = product.summary;
  document.querySelector("#product-price").textContent = formatPrice(product.price);
  document.querySelector("#product-description").textContent = product.description;
  const photo = document.querySelector("#product-image");
  photo.src = "images/" + product.id + ".webp";
  photo.alt = product.category + " — " + product.name;
  document.querySelector("#order-link").href = "order.html?product=" + product.id;
  document.querySelector("#specs-list").innerHTML = Object.entries(product.specs)
    .map(([parameter, value]) => `<tr><th scope="row">${parameter}</th><td>${value}</td></tr>`).join("");
  document.querySelector("#product-detail").hidden = false;
}
