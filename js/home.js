const popularList = document.querySelector("#popular-products");
popularList.innerHTML = products.slice(0, 3).map(productCard).join("");
