let cart = [];

const buttons = document.querySelectorAll(".add-to-cart");
const cartContainer = document.getElementById("cart");
const totalElement = document.getElementById("total");
const clearBtn = document.getElementById("clear");
const payBtn = document.getElementById("pay");
const filter = document.getElementById("filter");
const products = document.querySelectorAll(".product");

// Добавление товара
buttons.forEach(button => {
    button.addEventListener("click", () => {
        const product = button.parentElement;

        const price = Number(product.dataset.price);
        const name = product.querySelector("p").textContent;

        cart.push({ name, price });

        renderCart();
    });
});

const calculateTotal = () => {
    let total = 0;

    cart.forEach(item => total += item.price);

    return total;
};

// Корзина
const renderCart = () => {
    cartContainer.innerHTML = "";

    cart.forEach((item, index) => {
        const div = document.createElement("div");

        div.textContent = item.name + " - " + item.price + " руб ";

        const removeBtn = document.createElement("button");
        removeBtn.textContent = "Удалить";

        removeBtn.addEventListener("click", () => {
            cart.splice(index, 1);
            renderCart();
        });

        div.appendChild(removeBtn);
        cartContainer.appendChild(div);
    });

    totalElement.textContent = "Итого: " + calculateTotal();
};

// Очистка корзины
clearBtn.addEventListener("click", () => {
    cart = [];
    renderCart();
});

// Оплата
payBtn.addEventListener("click", () => {
    if (cart.length === 0) {
        alert("Корзина пуста");
    } else {
        alert("Покупка прошла успешно!");
        cart = [];
        renderCart();
    }
});

// Фильтр товаров
filter.addEventListener("change", () => {
    const value = filter.value;

    products.forEach(product => {
        const category = product.dataset.category;

        if (value === "all" || category === value) {
            product.style.display = "block";
        } else {
            product.style.display = "none";
        }
    });
});