const products = [
  {
    id: "gpu", name: "Vector 16", category: "Видеокарты", badge: "Новинка", price: 59900,
    summary: "16 ГБ GDDR6 · 3 вентилятора",
    description: "Видеокарта с 16 ГБ памяти для игр с детализированными текстурами. Три вентилятора отводят тепло от радиатора.",
    specs: { "Видеопамять": "16 ГБ", "Тип памяти": "GDDR6", "Охлаждение": "3 вентилятора", "Рекомендуемый блок питания": "750 Вт" }
  },
  {
    id: "cpu", name: "Core 8", category: "Процессоры", badge: "Хит", price: 24900,
    summary: "8 ядер · 16 потоков · S5",
    description: "Восьмиядерный процессор для игр, компиляции кода и повседневной работы. Подходит к плате Base S5.",
    specs: { "Ядра / потоки": "8 / 16", "Базовая частота": "3,8 ГГц", "Сокет": "S5", "Тепловыделение": "65 Вт" }
  },
  {
    id: "ram", name: "Pulse 32", category: "Оперативная память", badge: "Комплект", price: 9900,
    summary: "32 ГБ · DDR5 · 2 × 16 ГБ",
    description: "Два модуля DDR5 по 16 ГБ для работы с несколькими приложениями. В комплекте подобрана пара для двухканального режима.",
    specs: { "Объём": "32 ГБ", "Комплект": "2 × 16 ГБ", "Тип памяти": "DDR5", "Частота": "6000 МГц" }
  },
  {
    id: "board", name: "Base S5", category: "Материнские платы", badge: "Платформа S5", price: 14900,
    summary: "S5 · DDR5 · ATX",
    description: "Полноразмерная материнская плата с четырьмя слотами DDR5. На ней можно собрать систему с процессором Core 8 и памятью Pulse 32.",
    specs: { "Сокет": "S5", "Форм-фактор": "ATX", "Тип памяти": "DDR5", "Слоты памяти": "4" }
  },
  {
    id: "ssd", name: "Flash 1TB", category: "Накопители", badge: "NVMe", price: 7900,
    summary: "1 ТБ · PCIe 4.0 · M.2",
    description: "Компактный твердотельный накопитель для системы, проектов и игр. Устанавливается в разъём M.2 на материнской плате.",
    specs: { "Объём": "1 ТБ", "Форм-фактор": "M.2 2280", "Интерфейс": "PCIe 4.0", "Протокол": "NVMe" }
  },
  {
    id: "cooler", name: "Air Tower", category: "Охлаждение", badge: "Башенный", price: 4900,
    summary: "120 мм · 4 теплотрубки",
    description: "Башенный кулер для процессора с сокетом S5. Четыре тепловые трубки передают тепло радиатору, который обдувает 120-миллиметровый вентилятор.",
    specs: { "Тип": "Башенный кулер", "Вентилятор": "120 мм", "Теплотрубки": "4", "Совместимый сокет": "S5" }
  }
];

function formatPrice(value) {
  return value.toLocaleString("ru-RU") + " ₽";
}

function findProduct(id) {
  return products.find(product => product.id === id);
}

function productCard(product) {
  return `
    <div class="col-12 col-md-6 col-lg-4">
      <article class="card product-card h-100">
        <div class="card-photo">
          <img src="images/${product.id}.webp" width="512" height="512" alt="" loading="lazy">
          <span class="badge product-badge">${product.badge}</span>
        </div>
        <div class="card-body d-flex flex-column">
          <p class="product-category">${product.category}</p>
          <h3 class="card-title">${product.name}</h3>
          <p class="card-text text-secondary">${product.summary}</p>
          <div class="card-actions mt-auto">
            <strong class="price">${formatPrice(product.price)}</strong>
            <a class="btn btn-outline-dark btn-sm stretched-link" href="product.html?id=${product.id}"
               aria-label="Подробнее о ${product.name}">Подробнее</a>
          </div>
        </div>
      </article>
    </div>`;
}
