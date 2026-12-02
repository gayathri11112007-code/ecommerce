// Product Details

const products = [
    {
        id: 1,
        name: "Wireless Headphones",
        price: 1499,
        image: "https://placehold.co/300x200?text=Headphones"
    },
    {
        id: 2,
        name: "Smart Watch",
        price: 2499,
        image: "https://placehold.co/300x200?text=Smart+Watch"
    },
    {
        id: 3,
        name: "Keyboard",
        price: 999,
        image: "https://placehold.co/300x200?text=Keyboard"
    },
    {
        id: 4,
        name: "Wireless Mouse",
        price: 499,
        image: "https://placehold.co/300x200?text=Mouse"
    },
    {
        id: 5,
        name: "Laptop Stand",
        price: 799,
        image: "https://placehold.co/300x200?text=Laptop+Stand"
    },
    {
        id: 6,
        name: "Bluetooth Speaker",
        price: 1299,
        image: "https://placehold.co/300x200?text=Speaker"
    }
];

let cart = [];

// Display Products

function displayProducts() {

    const container = document.getElementById("product-container");

    container.innerHTML = "";

    products.forEach(product => {

        container.innerHTML += `
            <div class="product-card">

                <img src="${product.image}" alt="${product.name}">

                <h3>${product.name}</h3>

                <p>₹${product.price}</p>

                <button onclick="addToCart(${product.id})">
                    Add to Cart
                </button>

            </div>
        `;

    });

}

// Add to Cart

function addToCart(id) {

    const product = products.find(item => item.id === id);

    const existingItem = cart.find(item => item.id === id);

    if (existingItem) {

        existingItem.quantity++;

    } else {

        cart.push({
            ...product,
            quantity: 1
        });

    }

    displayCart();

}

// Display Cart

function displayCart() {

    const cartItems = document.getElementById("cart-items");

    const cartCount = document.getElementById("cart-count");

    const totalPrice = document.getElementById("total-price");

    cartItems.innerHTML = "";

    let count = 0;

    let total = 0;

    if (cart.length === 0) {

        cartItems.innerHTML = '<p class="empty">Your cart is empty!</p>';

    }

    cart.forEach(item => {

        count += item.quantity;

        total += item.price * item.quantity;

        cartItems.innerHTML += `

            <div class="cart-item">

                <span>${item.name}</span>

                <div>
                    <button class="quantity-btn" onclick="changeQuantity(${item.id}, -1)">-</button>

                    ${item.quantity}

                    <button class="quantity-btn" onclick="changeQuantity(${item.id}, 1)">+</button>
                </div>

                <span>₹${item.price * item.quantity}</span>

                <button onclick="removeItem(${item.id})">Remove</button>

            </div>

        `;

    });

    cartCount.innerText = count;

    totalPrice.innerText = total;

}

// Change Quantity

function changeQuantity(id, change) {

    const item = cart.find(product => product.id === id);

    if (!item) return;

    item.quantity += change;

    if (item.quantity <= 0) {

        removeItem(id);

    } else {

        displayCart();

    }

}

// Remove Item

function removeItem(id) {

    cart = cart.filter(item => item.id !== id);

    displayCart();

}

// Checkout Modal

const checkoutBtn = document.getElementById("checkout-btn");

const modal = document.getElementById("checkout-modal");

const closeModal = document.getElementById("close-modal");

checkoutBtn.addEventListener("click", function() {

    if (cart.length === 0) {

        alert("Your cart is empty!");

        return;

    }

    const details = document.getElementById("checkout-details");

    const checkoutTotal = document.getElementById("checkout-total");

    details.innerHTML = "";

    let total = 0;

    cart.forEach(item => {

        total += item.price * item.quantity;

        details.innerHTML += `
            <p>
                ${item.name} × ${item.quantity}
                = ₹${item.price * item.quantity}
            </p>
        `;

    });

    checkoutTotal.innerText = total;

    modal.style.display = "flex";

});

// Close Modal

closeModal.addEventListener("click", function() {

    modal.style.display = "none";

});

// Confirm Order

document.getElementById("confirm-btn").addEventListener("click", function() {

    alert("Your order has been placed successfully!");

    cart = [];

    displayCart();

    modal.style.display = "none";

});

// Initial Display

displayProducts();

displayCart();