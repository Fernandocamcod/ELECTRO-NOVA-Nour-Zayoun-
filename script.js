/***********************
 * EMAILJS INICIALIZAR
 ***********************/
document.addEventListener("DOMContentLoaded", () => {
    emailjs.init("bvzFeSPjP5EEuXBQj");
});

/***********************
 * PRODUCTOS
 ***********************/
let products = [
    { id: 1, name: "Resistencia 220Ω", description: "Resistencia para circuitos electrónicos", price: 0.10 },
    { id: 2, name: "Capacitor 10μF", description: "Condensador electrolítico", price: 0.25 },
    { id: 3, name: "LED Rojo", description: "LED de alta luminosidad", price: 0.15 },
    { id: 4, name: "Transistor NPN", description: "Transistor general", price: 0.50 },
    { id: 5, name: "Arduino UNO", description: "Placa microcontrolador", price: 15.00 }
];

let cart = [];

/***********************
 * CARRITO
 ***********************/
const cartSection = document.getElementById("cart-section");
document.getElementById("toggle-cart").onclick = () => {
    cartSection.classList.toggle("show");
};

function addToCart(product) {
    const item = cart.find(i => i.id === product.id);
    if (item) item.quantity++;
    else cart.push({ ...product, quantity: 1 });
    renderCart();
}

function renderProducts() {
    const productList = document.getElementById("product-list");
    productList.innerHTML = "";

    products.forEach(p => {
        const card = document.createElement("div");
        card.className = "card";
        card.innerHTML = `
            <h3>${p.name}</h3>
            <p>${p.description}</p>
            <p class="price">$${p.price.toFixed(2)}</p>
            <button class="button">Agregar</button>
        `;
        card.querySelector("button").onclick = () => addToCart(p);
        productList.appendChild(card);
    });
}

function renderCart() {
    const cartList = document.getElementById("cart-list");
    cartList.innerHTML = "";

    if (cart.length === 0) {
        cartList.innerHTML = "<li>Tu carrito está vacío</li>";
        return;
    }

    let total = 0;
    cart.forEach(item => {
        total += item.price * item.quantity;
        const li = document.createElement("li");
        li.textContent = `${item.name} x${item.quantity} - $${(item.price * item.quantity).toFixed(2)}`;
        cartList.appendChild(li);
    });

    const totalEl = document.createElement("li");
    totalEl.style.fontWeight = "bold";
    totalEl.textContent = `Total: $${total.toFixed(2)}`;
    cartList.appendChild(totalEl);
}

/***********************
 * FACTURA
 ***********************/
const invoiceContainer = document.getElementById("invoice-form-container");
const facturaDisplay = document.getElementById("factura-display");
const facturaContent = document.getElementById("factura-content");

document.getElementById("checkout-btn").onclick = () => {
    if (cart.length === 0) {
        alert("Agrega productos antes de continuar");
        return;
    }
    invoiceContainer.style.display = "flex";
};

document.getElementById("close-form").onclick = () => {
    invoiceContainer.style.display = "none";
};

document.getElementById("facturaForm").addEventListener("submit", e => {
    e.preventDefault();

    if (cart.length === 0) {
        alert("Carrito vacío");
        return;
    }

    const f = e.target;
    const total = cart.reduce((s, i) => s + i.price * i.quantity, 0).toFixed(2);

    const productos = cart.map(i =>
        `${i.name} x${i.quantity} - $${(i.price * i.quantity).toFixed(2)}`
    ).join("\n");

    const params = {
        cliente: `${f.nombre.value} ${f.apellido.value}`,
        cedula: f.cedula.value,
        direccion: `${f.direccion.value}, ${f.ciudad.value}`,
        telefono: f.telefono.value,
        to_email: f.correo.value,
        productos,
        total
    };

    emailjs.send("service_c9aiqy9", "template_05l2yoj", params)
        .then(() => {
            facturaContent.innerHTML = `
                <p><strong>Cliente:</strong> ${params.cliente}</p>
                <p><strong>Cédula:</strong> ${params.cedula}</p>
                <p><strong>Dirección:</strong> ${params.direccion}</p>
                <p><strong>Teléfono:</strong> ${params.telefono}</p>
                <hr>
                <pre>${productos}</pre>
                <h3>Total: $${total}</h3>
            `;

            invoiceContainer.style.display = "none";
            facturaDisplay.style.display = "flex";
            cart = [];
            renderCart();
            alert("Factura generada y enviada correctamente");
        })
        .catch(err => {
            console.error(err);
            alert("Error al enviar la factura");
        });
});

document.getElementById("close-factura").onclick = () => {
    facturaDisplay.style.display = "none";
};

/***********************
 * INICIALIZAR
 ***********************/
renderProducts();
renderCart();

/***********************
 * CANVAS
 ***********************/
const canvas = document.getElementById("bg-canvas");
if (canvas) {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
