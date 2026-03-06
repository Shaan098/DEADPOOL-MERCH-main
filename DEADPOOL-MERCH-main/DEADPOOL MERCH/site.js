const menu = document.getElementById("menu");
const nav = document.getElementById("nav");
const THEME_KEY = 'deadpoolTheme';


function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
}


function getSavedTheme() {
    return localStorage.getItem(THEME_KEY) || 'dark';
}


function createThemeToggle() {
    const header = document.querySelector('header');

    if (!header || document.getElementById('themeToggle')) {
        return;
    }

    const toggleButton = document.createElement('button');
    toggleButton.id = 'themeToggle';
    toggleButton.className = 'theme-toggle';
    toggleButton.type = 'button';

    const setButtonState = () => {
        const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
        const isLight = currentTheme === 'light';
        toggleButton.textContent = isLight ? '🌙' : '☀️';
        toggleButton.setAttribute('aria-label', isLight ? 'Switch to dark theme' : 'Switch to light theme');
        toggleButton.title = isLight ? 'Switch to dark theme' : 'Switch to light theme';
    };

    toggleButton.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
        const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
        applyTheme(nextTheme);
        localStorage.setItem(THEME_KEY, nextTheme);
        setButtonState();
    });

    const cartIcon = header.querySelector('.cart-icon');
    if (cartIcon) {
        header.insertBefore(toggleButton, cartIcon);
    } else {
        header.appendChild(toggleButton);
    }

    setButtonState();
}


applyTheme(getSavedTheme());


if (menu && nav) {
    menu.addEventListener("click", () => {
        nav.classList.toggle("active");
    });
}


document.querySelectorAll(".nav a").forEach(link => {
    link.addEventListener("click", () => {
        if (nav) {
            nav.classList.remove("active");
        }
    });
});


let cart = JSON.parse(localStorage.getItem('deadpoolCart')) || [];

function addToCart(button) {
    const product = {
        id: button.dataset.id,
        name: button.dataset.name,
        price: parseFloat(button.dataset.price),
        image: button.dataset.image,
        quantity: 1
    };

    const existingItem = cart.find(item => item.id === product.id);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push(product);
    }

  
    localStorage.setItem('deadpoolCart', JSON.stringify(cart));

    updateCartCount();

    button.textContent = 'Added! ✓';
    button.style.background = '#28a745';

    setTimeout(() => {
        button.textContent = 'Add to Cart';
        button.style.background = '';
    }, 1500);
}


function updateCartCount() {
    const cartCount = document.getElementById('cartCount');
    if (cartCount) {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCount.textContent = totalItems;

       
        cartCount.style.transform = 'scale(1.3)';
        setTimeout(() => {
            cartCount.style.transform = 'scale(1)';
        }, 200);
    }
}


document.addEventListener('DOMContentLoaded', () => {
    createThemeToggle();
    updateCartCount();
});
