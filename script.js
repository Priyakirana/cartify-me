const products = [
    {
        id: 1,
        name: "Milk",
        price: 50,
        image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b"
    },
    {
        id: 2,
        name: "Bread",
        price: 30,
        image: "https://images.unsplash.com/photo-1608198093002-ad4e005484ec"
    },
    {
        id: 3,
        name: "Fruits",
        price: 120,
        image: "https://images.unsplash.com/photo-1619566636858-adf3ef46400b"
    },
    {
        id: 4,
        name: "Eggs",
        price: 90,
        image: "https://images.unsplash.com/photo-1587486913049-53fc88980cfc"
    }
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];

const productContainer = document.getElementById("productContainer");
const cartCount = document.getElementById("cart-count");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const searchInput = document.getElementById("searchInput");

function displayProducts(productList) {
    productContainer.innerHTML = "";

    productList.forEach(product => {
        productContainer.innerHTML += `
            <div class="product-card">
                <img src="${product.image}">
                <h3>${product.name}</h3>
                <p>₹${product.price}</p>
                <button onclick="addToCart(${product.id})">
                    Add to Cart
                </button>
            </div>
        `;
    });
}

function addToCart(id) {
    const product = products.find(p => p.id === id);
    cart.push(product);
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCart();
}

function updateCart() {
    cartItems.innerHTML = "";
    let total = 0;

    cart.forEach(item => {
        total += item.price;
        cartItems.innerHTML += `
            <p>${item.name} - ₹${item.price}</p>
        `;
    });

    cartTotal.textContent = total;
    cartCount.textContent = cart.length;
}

function toggleCart() {
    document.getElementById("cartSidebar").classList.toggle("active");
}

function clearCart() {
    cart = [];
    localStorage.removeItem("cart");
    updateCart();
}

searchInput.addEventListener("input", function () {
    const value = this.value.toLowerCase();
    const filtered = products.filter(p =>
        p.name.toLowerCase().includes(value)
    );
    displayProducts(filtered);
});

displayProducts(products);
updateCart();
