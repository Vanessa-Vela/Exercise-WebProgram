const loginForm = document.getElementById("login-form");
if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const user = document.getElementById("username").value;
        const pass = document.getElementById("password").value;

        if (user === "admin" && pass === "1234") {
            localStorage.setItem("isLogged", "true");
            window.location.href = "dashboard.html";
        } else {
            document.getElementById("error-msg").innerText = "Credenciales incorrectas";
        }
    });
}

// LÓGICA DE LA TIENDA (Página 2)
let allProducts = [];

async function loadProducts() {
    const res = await fetch('https://fakestoreapi.com/products');
    allProducts = await res.json();
    displayProducts(allProducts);
}

function displayProducts(products) {
    const container = document.getElementById('results-grid');
    if (!container) return;
    container.innerHTML = '';

    products.forEach(item => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <img src="${item.image}" alt="${item.title}">
            <div>
                <h3>${item.title}</h3>
                <p class="price">$${item.price}</p>
            </div>
        `;
        card.onclick = () => {
            localStorage.setItem('selectedProduct', JSON.stringify(item));
            window.location.href = 'detail.html';
        };
        container.appendChild(card);
    });
}

// Buscador
const searchBtn = document.getElementById('search-btn');
if (searchBtn) {
    searchBtn.onclick = () => {
        const text = document.getElementById('search-input').value.toLowerCase();
        const filtered = allProducts.filter(p => p.title.toLowerCase().includes(text));
        displayProducts(filtered);
    };
}

// PÁGINA DE DETALLE (Página 3)
function showDetail() {
    const product = JSON.parse(localStorage.getItem('selectedProduct'));
    const container = document.getElementById('detail-view');
    if (!product || !container) return;

    container.innerHTML = `
        <img src="${product.image}" style="width: 250px; object-fit: contain;">
        <div>
            <h1>${product.title}</h1>
            <p style="color: #64748b; text-transform: uppercase; font-size: 0.8rem;">${product.category}</p>
            <p class="price" style="font-size: 2rem;">$${product.price}</p>
            <p>${product.description}</p>
            <p> Rating: ${product.rating.rate} (${product.rating.count} reviews)</p>
            <button onclick="window.history.back()" style="background: #334155; color: white; padding: 10px 20px; border: none; border-radius: 5px; cursor: pointer;">Volver atrás</button>
        </div>
    `;
}