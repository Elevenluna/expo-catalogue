// Пример данных (можно подтягивать с сервера)
// ===== ДАННЫЕ КАТАЛОГА =====
import catalogData from "./catalogData.js";
console.log("инициализация sidebar");
// ===== ЭЛЕМЕНТЫ СТРАНИЦЫ =====
const catalog = document.getElementById("catalog");
const title = document.getElementById("categoryTitle");

// ===== ФУНКЦИЯ ОТРИСОВКИ =====
function renderSubtitle(subtitle) {
    if (Array.isArray(subtitle)) {
        return `
            <ul>
                ${subtitle.map(text => `<li>${text}</li>`).join("")}
            </ul>
        `;
    }
    return subtitle ? `<p>${subtitle}</p>` : "";
}

function renderCatalog(categoryKey, title) {
    const catalog = document.getElementById("catalog");
    const categoryTitle = document.getElementById("categoryTitle");

    categoryTitle.textContent = title;
    catalog.innerHTML = "";

    const items = catalogData[categoryKey] || [];

    items.forEach(item => {
        const card = document.createElement("div");
        card.className = "card";

      card.innerHTML = `
        <div class="card-image">
          <img src="${item.img || 'https://via.placeholder.com/220x260'}" alt="">
        </div>
        <div class="card-body">
          <div class="card-title">${item.title}</div>
          <div class="card-subtitle">${renderSubtitle(item.subtitle)}</div>
          <div class="card-price">$ ${item.price}</div>
        </div>
      `;

        catalog.appendChild(card);
    });
}
// ===== КЛИК ПО ПОДМЕНЮ =====
document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll(".sub-menu li").forEach(item => {
       item.addEventListener("click", () => {
           const category = item.dataset.category;
         renderCatalog(category, item.textContent);
         });
    });
});
// ===== РАСКРЫТИЕ ГРУПП САЙДБАРА =====
document.querySelectorAll(".group-title").forEach(title => {
    title.addEventListener("click", () => {
        const menu = title.nextElementSibling;
        if (!menu) return;

        document.querySelectorAll(".sub-menu").forEach(sm => {
            if (sm !== menu) sm.classList.remove("open");
        });

        menu.classList.toggle("open")
    });
});
