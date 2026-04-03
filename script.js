const products = {
    free: [
        { name: "CS2 Internal", game: "Counter Strike 2", status: "Undetected" },
        { name: "Fortnite ESP", game: "Fortnite", status: "Undetected" },
        { name: "Valorant Glow", game: "Valorant", status: "Updating" },
        { name: "Roblox Exec", game: "Roblox", status: "Undetected" },
        { name: "R6S Helper", game: "Rainbow Six Siege", status: "Undetected" },
        { name: "Arc Multi", game: "Arc Raiders", status: "Undetected" }
    ],
    paid: [
        { name: "CS2 Prime VIP", game: "Counter Strike 2", price: "€15.00", status: "Undetected" },
        { name: "Fortnite Pro", game: "Fortnite", price: "€25.00", status: "Undetected" },
        { name: "Valorant VIP", game: "Valorant", price: "€50.00", status: "Undetected" },
        { name: "R6S Elite", game: "Rainbow Six Siege", price: "€19.99", status: "Undetected" }
    ]
};

window.onload = function() {
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    const savedUser = localStorage.getItem('username');
    if (isLoggedIn === 'true') {
        showDashboard(savedUser);
    }
};

function login() {
    const user = document.getElementById('username').value;
    const email = document.getElementById('email').value;
    const pass = document.getElementById('password').value;

    if(user.length >= 3 && email && pass) {
        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('username', user);
        showDashboard(user);
    } else {
        alert("Please fill in all fields!");
    }
}

function logout() {
    localStorage.clear();
    location.reload();
}

function showDashboard(user) {
    document.getElementById('login-overlay').style.display = 'none';
    document.getElementById('app').style.display = 'flex';
    document.getElementById('user-name').innerText = user;
    renderProducts('free'); 
}

function switchTab(type, element) {
    document.querySelectorAll('.nav-item').forEach(item => item.classList.remove('active'));
    element.classList.add('active');
    document.getElementById('view-title').innerText = type === 'free' ? "Free Software" : "Premium Keys";
    document.getElementById('current-tab-name').innerText = type === 'free' ? "Free Versions" : "Premium Keys";
    renderProducts(type);
}

function renderProducts(type) {
    const grid = document.getElementById('product-grid');
    grid.innerHTML = '';

    products[type].forEach(item => {
        const card = document.createElement('div');
        card.className = 'card';
        const btnText = type === 'free' ? 'Download' : 'Buy Now';
        const priceLabel = type === 'free' ? 'FREE' : item.price;
        const statusColor = item.status === 'Undetected' ? '#2ecc71' : '#e67e22';

        card.innerHTML = `
            <div style="display: flex; justify-content: space-between; margin-bottom: 15px;">
                <span class="badge" style="background: ${statusColor}">${item.status}</span>
                <span style="color: var(--text-dim); font-size: 11px;">${item.game}</span>
            </div>
            <h3 style="margin: 0 0 10px 0;">${item.name}</h3>
            <p style="color: var(--text-dim); font-size: 12px; margin-bottom: 20px;">Stable Build</p>
            <div style="display: flex; justify-content: space-between; align-items: center; border-top: 1px solid var(--border); padding-top: 15px;">
                <span class="price">${priceLabel}</span>
                <button class="btn-primary">${btnText}</button>
            </div>
        `;
        grid.appendChild(card);
    });
}