// let cart = [];
// let orders = [
//   {
//     id: 17854,
//     date: "26.12.2026, 13:26",
//     address: "Насирдин Исанов 57, подъезд 3, этаж 1",
//     items: [
//       { id: 1, name: "Шаурма классикалык — уй эти", price: 290, qty: 1, img: "./src/img/shawarma-1.jpeg" },
//       { id: 7, name: "Манты с рубленой говядиной (5 шт)", price: 280, qty: 1, img: "./src/img/manty-1.jpeg" }
//     ],
//     total: 570,
//     earned: 17
//   }
// ];

// let currentCategory = "all";
// let deliveryType = "delivery";
// let userBalance = 267;

// // Фильтрация карточек в HTML по категории и поиску
// function filterMenu() {
//   const searchText = document.getElementById("searchInput").value.toLowerCase();

//   document.querySelectorAll("#menuContainer .section").forEach((sec) => {
//     const matchesCat = currentCategory === "all" || sec.dataset.section === currentCategory;
//     let visibleCards = 0;

//     sec.querySelectorAll(".card").forEach((card) => {
//       const name = card.dataset.name.toLowerCase();
//       if (matchesCat && name.includes(searchText)) {
//         card.style.display = "flex";
//         visibleCards++;
//       } else {
//         card.style.display = "none";
//       }
//     });

//     sec.style.display = visibleCards > 0 ? "block" : "none";
//   });
// }

// // Добавление блюда в корзину по клику на кнопку "+"
// function addToCart(btn) {
//   const card = btn.closest(".card");
//   const id = Number(card.dataset.id);
//   const name = card.dataset.name;
//   const price = Number(card.dataset.price);
//   const img = card.querySelector(".card__img").getAttribute("src");

//   const existing = cart.find((c) => c.id === id);
//   if (existing) {
//     existing.qty++;
//   } else {
//     cart.push({ id, name, price, qty: 1, img });
//   }

//   updateCart();
// }

// // Изменение количества в корзине
// function changeQty(id, delta) {
//   const item = cart.find((c) => c.id === id);
//   if (!item) return;

//   item.qty += delta;
//   if (item.qty <= 0) {
//     cart = cart.filter((c) => c.id !== id);
//   }

//   updateCart();
// }

// // Обновление корзины и расчётов
// function updateCart() {
//   const totalQty = cart.reduce((sum, i) => sum + i.qty, 0);
//   const dishesSum = cart.reduce((sum, i) => sum + i.price * i.qty, 0);

//   document.getElementById("navCartCount").textContent = totalQty;
//   document.getElementById("cartCountTop").textContent = totalQty;

//   const floatingCart = document.getElementById("floatingCart");
//   const isMenuActive = document.getElementById("page-menu").classList.contains("active");

//   if (totalQty > 0 && isMenuActive) {
//     floatingCart.style.display = "flex";
//     document.getElementById("floatQty").textContent = totalQty;
//     document.getElementById("floatPrice").textContent = dishesSum + " сом";
//   } else {
//     floatingCart.style.display = "none";
//   }

//   const cartItems = document.getElementById("cartItems");
//   const checkoutDetails = document.getElementById("checkoutDetails");

//   if (cart.length === 0) {
//     cartItems.innerHTML = `<p class="page-box__empty">Корзина пока пуста. Выберите блюда из меню!</p>`;
//     checkoutDetails.style.display = "none";
//     return;
//   }

//   checkoutDetails.style.display = "block";

//   cartItems.innerHTML = cart
//     .map(
//       (item) => `
//       <div class="cart-item">
//         <img class="cart-item__img" src="${item.img}" alt="${item.name}">
//         <div class="cart-item__info">
//           <p class="cart-item__title">${item.name}</p>
//           <p class="cart-item__price">${item.price * item.qty} сом</p>
//         </div>
//         <div class="cart-controls">
//           <button onclick="changeQty(${item.id}, -1)">−</button>
//           <span>${item.qty}</span>
//           <button onclick="changeQty(${item.id}, 1)">+</button>
//         </div>
//       </div>
//     `
//     )
//     .join("");

//   const left = Math.max(0, 5000 - dishesSum);
//   const percent = Math.min(100, (dishesSum / 5000) * 100);
//   document.getElementById("leftToCashback").textContent = left + " сом";
//   document.getElementById("progressFill").style.width = percent + "%";

//   const maxAllowed = Math.min(userBalance, Math.floor(dishesSum * 0.2));
//   document.getElementById("userBalance").textContent = userBalance;
//   document.getElementById("maxBonus").textContent = maxAllowed;

//   const useBonus = document.getElementById("useBonusToggle").checked;
//   const discount = useBonus ? maxAllowed : 0;
//   const finalSum = dishesSum - discount;
//   const earned = Math.floor(finalSum * 0.03);

//   document.getElementById("dishesTotal").textContent = dishesSum + " сом";
//   document.getElementById("bonusRow").style.display = useBonus ? "flex" : "none";
//   document.getElementById("bonusDiscount").textContent = "-" + discount + " сом";
//   document.getElementById("finalTotal").textContent = finalSum + " сом";
//   document.getElementById("btnTotal").textContent = finalSum + " сом";
//   document.getElementById("earnedPoints").textContent = `+${earned} баллов кэшбэка за этот заказ`;
// }


// // Отрисовка истории заказов
// function renderOrders() {
//   const list = document.getElementById("ordersList");

//   if (orders.length === 0) {
//     list.innerHTML = `<p class="page-box__empty">У вас пока нет активных заказов</p>`;
//     return;
//   }

//   list.innerHTML = orders
//     .map(
//       (order, index) => `
//       <div class="order-card">
//         <div class="order-card__top">
//           <strong>Заказ #${order.id}</strong>
//           <span class="order-card__status">Подтверждён</span>
//         </div>
//         <p class="order-card__address">${order.date} • ${order.address}</p>
//         ${order.items
//           .map((i) => `<p class="order-card__line">${i.name} × ${i.qty} — ${i.price * i.qty} сом</p>`)
//           .join("")}
//         <p class="order-card__line" style="color: #28a745; margin-top: 6px;">Начислено баллов: +${order.earned}</p>
//         <div class="order-card__bottom">
//           <strong>${order.total} сом</strong>
//           <div class="order-card__actions">
//             <button class="cancel-btn" onclick="cancelOrder(${index})">✕ Отменить</button>
//             <button class="repeat-btn" onclick="repeatOrder(${index})">↻ Повторить</button>
//           </div>
//         </div>
//       </div>
//     `
//     )
//     .join("");
// }

// // Отмена заказа
// function cancelOrder(orderIndex) {
//   orders.splice(orderIndex, 1);
//   renderOrders();
// }

// // Повтор прошлого заказа
// function repeatOrder(orderIndex) {
//   const order = orders[orderIndex];
//   cart = order.items.map((item) => ({ ...item }));
//   updateCart();
//   switchTab("cart");
// }

// // Подтверждение нового заказа
// document.getElementById("submitOrderBtn").addEventListener("click", () => {
//   const dishesSum = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
//   const maxAllowed = Math.min(userBalance, Math.floor(dishesSum * 0.2));
//   const useBonus = document.getElementById("useBonusToggle").checked;
//   const discount = useBonus ? maxAllowed : 0;
//   const finalSum = dishesSum - discount;
//   const earned = Math.floor(finalSum * 0.03);

//   userBalance = userBalance - discount + earned;

//   const address =
//     deliveryType === "delivery"
//       ? document.getElementById("addressInput").value || "Адрес не указан"
//       : "Самовывоз из ресторана";

//   const now = new Date();
//   const dateStr =
//     now.toLocaleDateString("ru-RU") +
//     ", " +
//     now.toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit" });

//   orders.unshift({
//     id: Math.floor(18000 + Math.random() * 1000),
//     date: dateStr,
//     address: address,
//     items: cart.map((i) => ({ ...i })),
//     total: finalSum,
//     earned: earned
//   });

//   cart = [];
//   document.getElementById("useBonusToggle").checked = false;
//   updateCart();
//   renderOrders();
//   switchTab("orders");
// });

// // Переключение вкладок
// function switchTab(tabName) {
//   document.querySelectorAll(".tab-page").forEach((p) => p.classList.remove("active"));
//   document.querySelectorAll(".nav-btn").forEach((b) => b.classList.remove("active"));

//   document.getElementById("page-" + tabName).classList.add("active");
//   document.querySelector(`.nav-btn[data-tab="${tabName}"]`).classList.add("active");
//   updateCart();
// }

// // События кнопок
// document.querySelectorAll(".cat-btn").forEach((btn) => {
//   btn.addEventListener("click", () => {
//     document.querySelectorAll(".cat-btn").forEach((b) => b.classList.remove("active"));
//     btn.classList.add("active");
//     currentCategory = btn.dataset.cat;
//     filterMenu();
//   });
// });

// document.getElementById("searchInput").addEventListener("input", filterMenu);
// document.getElementById("useBonusToggle").addEventListener("change", updateCart);

// document.querySelectorAll(".delivery-btn").forEach((btn) => {
//   btn.addEventListener("click", () => {
//     document.querySelectorAll(".delivery-btn").forEach((b) => b.classList.remove("active"));
//     btn.classList.add("active");
//     deliveryType = btn.dataset.type;
//     document.getElementById("addressBox").style.display = deliveryType === "delivery" ? "block" : "none";
//   });
// });

// document.querySelectorAll(".nav-btn").forEach((btn) => {
//   btn.addEventListener("click", () => switchTab(btn.dataset.tab));
// });

// document.getElementById("floatingCart").addEventListener("click", () => switchTab("cart"));
// document.getElementById("backToMenuBtn").addEventListener("click", () => switchTab("menu"));

// updateCart();
// renderOrders();










// ВПИШИТЕ СЮДА ВАШ НОМЕР WHATSAPP (в формате 996XXXXXXXXX, без плюса и пробелов)
const ADMIN_WHATSAPP = "996700000000";

let cart = [];
let orders = [
  {
    id: 17854,
    date: "26.12.2026, 13:26",
    address: "Насирдин Исанов 57, подъезд 3, этаж 1",
    phone: "+996 (700) 12-34-56",
    status: "accepted", // "pending" (ожидает) или "accepted" (принят)
    items: [
      { id: 1, name: "Шаурма классикалык — уй эти", price: 290, qty: 1, img: "./src/img/shawarma-1.jpeg" },
      { id: 7, name: "Манты с рубленой говядиной (5 шт)", price: 280, qty: 1, img: "./src/img/manty-1.jpeg" }
    ],
    total: 570,
    earned: 17
  }
];

let currentCategory = "all";
let deliveryType = "delivery";
let userBalance = 267;

// Фильтрация карточек в HTML по категории и поиску
function filterMenu() {
  const searchText = document.getElementById("searchInput").value.toLowerCase();

  document.querySelectorAll("#menuContainer .section").forEach((sec) => {
    const matchesCat = currentCategory === "all" || sec.dataset.section === currentCategory;
    let visibleCards = 0;

    sec.querySelectorAll(".card").forEach((card) => {
      const name = card.dataset.name.toLowerCase();
      if (matchesCat && name.includes(searchText)) {
        card.style.display = "flex";
        visibleCards++;
      } else {
        card.style.display = "none";
      }
    });

    sec.style.display = visibleCards > 0 ? "block" : "none";
  });
}

// Добавление блюда в корзину
function addToCart(btn) {
  const card = btn.closest(".card");
  const id = Number(card.dataset.id);
  const name = card.dataset.name;
  const price = Number(card.dataset.price);
  const img = card.querySelector(".card__img").getAttribute("src");

  const existing = cart.find((c) => c.id === id);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ id, name, price, qty: 1, img });
  }

  updateCart();
}

// Изменение количества в корзине
function changeQty(id, delta) {
  const item = cart.find((c) => c.id === id);
  if (!item) return;

  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter((c) => c.id !== id);
  }

  updateCart();
}

// Обновление корзины и расчётов
function updateCart() {
  const totalQty = cart.reduce((sum, i) => sum + i.qty, 0);
  const dishesSum = cart.reduce((sum, i) => sum + i.price * i.qty, 0);

  document.getElementById("navCartCount").textContent = totalQty;
  document.getElementById("cartCountTop").textContent = totalQty;

  const floatingCart = document.getElementById("floatingCart");
  const isMenuActive = document.getElementById("page-menu").classList.contains("active");

  if (totalQty > 0 && isMenuActive) {
    floatingCart.style.display = "flex";
    document.getElementById("floatQty").textContent = totalQty;
    document.getElementById("floatPrice").textContent = dishesSum + " сом";
  } else {
    floatingCart.style.display = "none";
  }

  const cartItems = document.getElementById("cartItems");
  const checkoutDetails = document.getElementById("checkoutDetails");

  if (cart.length === 0) {
    cartItems.innerHTML = `<p class="page-box__empty">Корзина пока пуста. Выберите блюда из меню!</p>`;
    checkoutDetails.style.display = "none";
    return;
  }

  checkoutDetails.style.display = "block";

  cartItems.innerHTML = cart
    .map(
      (item) => `
      <div class="cart-item">
        <img class="cart-item__img" src="${item.img}" alt="${item.name}">
        <div class="cart-item__info">
          <p class="cart-item__title">${item.name}</p>
          <p class="cart-item__price">${item.price * item.qty} сом</p>
        </div>
        <div class="cart-controls">
          <button onclick="changeQty(${item.id}, -1)">−</button>
          <span>${item.qty}</span>
          <button onclick="changeQty(${item.id}, 1)">+</button>
        </div>
      </div>
    `
    )
    .join("");

  const left = Math.max(0, 5000 - dishesSum);
  const percent = Math.min(100, (dishesSum / 5000) * 100);
  document.getElementById("leftToCashback").textContent = left + " сом";
  document.getElementById("progressFill").style.width = percent + "%";

  const maxAllowed = Math.min(userBalance, Math.floor(dishesSum * 0.2));
  document.getElementById("userBalance").textContent = userBalance;
  document.getElementById("maxBonus").textContent = maxAllowed;

  const useBonus = document.getElementById("useBonusToggle").checked;
  const discount = useBonus ? maxAllowed : 0;
  const finalSum = dishesSum - discount;
  const earned = Math.floor(finalSum * 0.03);

  document.getElementById("dishesTotal").textContent = dishesSum + " сом";
  document.getElementById("bonusRow").style.display = useBonus ? "flex" : "none";
  document.getElementById("bonusDiscount").textContent = "-" + discount + " сом";
  document.getElementById("finalTotal").textContent = finalSum + " сом";
  document.getElementById("btnTotal").textContent = finalSum + " сом";
  document.getElementById("earnedPoints").textContent = `+${earned} баллов кэшбэка за этот заказ`;
}

// Отрисовка истории заказов (со статусом и кнопкой "Принять заказ")
function renderOrders() {
  const list = document.getElementById("ordersList");

  if (orders.length === 0) {
    list.innerHTML = `<p class="page-box__empty">У вас пока нет активных заказов</p>`;
    return;
  }

  list.innerHTML = orders
    .map((order, index) => {
      const isPending = order.status === "pending";
      const statusBadge = isPending
        ? `<span style="color: #ff9500; font-size: 12px; font-weight: 700;">⏳ Ожидает подтверждения</span>`
        : `<span class="order-card__status">✅ Принят</span>`;

      const acceptButton = isPending
        ? `<button onclick="acceptOrder(${index})" style="padding: 8px 14px; border-radius: 10px; border: none; background-color: #34c759; color: #ffffff; font-size: 13px; font-weight: 700; cursor: pointer;">✓ Принять</button>`
        : "";

      return `
        <div class="order-card">
          <div class="order-card__top">
            <strong>Заказ #${order.id}</strong>
            ${statusBadge}
          </div>
          <p class="order-card__address">${order.date} • ${order.address}</p>
          <p class="order-card__address">📞 ${order.phone}</p>
          ${order.items
            .map((i) => `<p class="order-card__line">${i.name} × ${i.qty} — ${i.price * i.qty} сом</p>`)
            .join("")}
          <p class="order-card__line" style="color: #28a745; margin-top: 6px;">Начислено баллов: +${order.earned}</p>
          <div class="order-card__bottom">
            <strong>${order.total} сом</strong>
            <div class="order-card__actions">
              ${acceptButton}
              <button class="cancel-btn" onclick="cancelOrder(${index})">✕ Отменить</button>
              <button class="repeat-btn" onclick="repeatOrder(${index})">↻ Повторить</button>
            </div>
          </div>
        </div>
      `;
    })
    .join("");
}

// Принятие заказа вами
function acceptOrder(orderIndex) {
  orders[orderIndex].status = "accepted";
  renderOrders();
}

// Отмена заказа
function cancelOrder(orderIndex) {
  orders.splice(orderIndex, 1);
  renderOrders();
}

// Повтор прошлого заказа
function repeatOrder(orderIndex) {
  const order = orders[orderIndex];
  cart = order.items.map((item) => ({ ...item }));
  updateCart();
  switchTab("cart");
}

// Подтверждение нового заказа + отправка вам в WhatsApp
document.getElementById("submitOrderBtn").addEventListener("click", () => {
  const phoneInput = document.getElementById("phoneInput");
  const phone = phoneInput.value.trim();

  // Проверка, что номер телефона введён
  if (phone === "") {
    alert("Пожалуйста, введите номер телефона для связи!");
    phoneInput.focus();
    return;
  }

  const dishesSum = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const maxAllowed = Math.min(userBalance, Math.floor(dishesSum * 0.2));
  const useBonus = document.getElementById("useBonusToggle").checked;
  const discount = useBonus ? maxAllowed : 0;
  const finalSum = dishesSum - discount;
  const earned = Math.floor(finalSum * 0.03);

  userBalance = userBalance - discount + earned;

  const address =
    deliveryType === "delivery"
      ? document.getElementById("addressInput").value || "Адрес не указан"
      : "Самовывоз из ресторана";

  const comment = document.getElementById("commentInput").value.trim();
  const orderId = Math.floor(18000 + Math.random() * 1000);

  const now = new Date();
  const dateStr =
    now.toLocaleDateString("ru-RU") +
    ", " +
    now.toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit" });

  // Добавляем заказ в список со статусом "pending" (Ожидает вашего принятия)
  orders.unshift({
    id: orderId,
    date: dateStr,
    address: address,
    phone: phone,
    status: "pending",
    items: cart.map((i) => ({ ...i })),
    total: finalSum,
    earned: earned
  });

  // Формируем сообщение с заказом и номером клиента для отправки вам в WhatsApp
  const itemsText = cart.map((i) => `• ${i.name} × ${i.qty} = ${i.price * i.qty} сом`).join("\n");
  const message =
    `🔥 *Новый заказ #${orderId} (Мангал Шаурма)*\n\n` +
    `📞 Телефон: ${phone}\n` +
    `📍 Адрес: ${address}\n` +
    (comment ? `💬 Комментарий: ${comment}\n` : "") +
    `\n*Заказ:*\n${itemsText}\n\n` +
    `💰 *Итого: ${finalSum} сом*`;

  const whatsappUrl = `https://wa.me{ADMIN_WHATSAPP}?text=${encodeURIComponent(message)}`;
  window.open(whatsappUrl, "_blank");

  cart = [];
  document.getElementById("useBonusToggle").checked = false;
  phoneInput.value = "";
  document.getElementById("commentInput").value = "";
  updateCart();
  renderOrders();
  switchTab("orders");
});

// Переключение вкладок
function switchTab(tabName) {
  document.querySelectorAll(".tab-page").forEach((p) => p.classList.remove("active"));
  document.querySelectorAll(".nav-btn").forEach((b) => b.classList.remove("active"));

  document.getElementById("page-" + tabName).classList.add("active");
  document.querySelector(`.nav-btn[data-tab="${tabName}"]`).classList.add("active");
  updateCart();
}

// События кнопок категорий
document.querySelectorAll(".cat-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".cat-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    currentCategory = btn.dataset.cat;
    filterMenu();
  });
});

// Событие ввода в поиск
document.getElementById("searchInput").addEventListener("input", filterMenu);

// Событие переключателя списания баллов
document.getElementById("useBonusToggle").addEventListener("change", updateCart);

// События кнопок "Доставка" / "Самовывоз"
document.querySelectorAll(".delivery-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".delivery-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    deliveryType = btn.dataset.type;
    document.getElementById("addressBox").style.display = deliveryType === "delivery" ? "block" : "none";
  });
});

// События кнопок нижнего меню
document.querySelectorAll(".nav-btn").forEach((btn) => {
  btn.addEventListener("click", () => switchTab(btn.dataset.tab));
});

// Плавающая кнопка корзины и кнопка "Назад в меню"
document.getElementById("floatingCart").addEventListener("click", () => switchTab("cart"));
document.getElementById("backToMenuBtn").addEventListener("click", () => switchTab("menu"));

// Первый запуск при открытии страницы
updateCart();
renderOrders();



// Логика оплаты 400 сом для открытия сайта
const paywallModal = document.getElementById("paywallModal");
const confirmPayBtn = document.getElementById("confirmPayBtn");
const payInput = document.getElementById("payInput");

// Проверяем, оплачивал ли пользователь ранее
if (localStorage.getItem("sitePaid400") === "true") {
  paywallModal.classList.add("hidden");
}

confirmPayBtn.addEventListener("click", () => {
  const info = payInput.value.trim();

  if (info === "") {
    alert("Введите ваш номер телефона или номер чека после перевода 400 сом!");
    payInput.focus();
    return;
  }

  localStorage.setItem("sitePaid400", "true");
  paywallModal.classList.add("hidden");
});