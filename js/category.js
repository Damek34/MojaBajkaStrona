// ==========================================
// OBSŁUGA KATEGORII PRODUKTÓW
// ==========================================

// Pobierz typ kategorii z URL
const params = new URLSearchParams(window.location.search);
const categoryType = params.get('type');

// Globalna zmienna do przechowywania produktów
let allProducts = {};

// Załaduj dane produktów
async function loadProducts() {
    try {
        const response = await fetch('data/products.json');
        if (!response.ok) {
            throw new Error(`Nie udało się pobrać katalogu produktów: ${response.status}`);
        }
        allProducts = await response.json();
        displayCategory();
    } catch (error) {
        console.error('Błąd podczas ładowania produktów:', error);
        showLoadError();
    }
}

// Wyświetl kategorię produktów
function displayCategory() {
    if (!categoryType || !allProducts.categories[categoryType]) {
        showNoProducts();
        return;
    }

    const category = allProducts.categories[categoryType];
    document.getElementById('categoryTitle').textContent = category.name;
    document.getElementById('categoryDescription').textContent = category.description || '';
    document.title = `${category.name} - Moja Bajka`;

    const gallery = document.querySelector('.products-gallery');
    gallery.innerHTML = '';

    if (!category.products || category.products.length === 0) {
        document.getElementById('imageFolder').textContent = `${category.imageFolder}/`;
        showNoProducts();
        return;
    }

    document.getElementById('categoryContent').style.display = 'block';
    document.getElementById('noproducts').style.display = 'none';

    category.products.forEach((product, index) => {
        const productCard = createProductCard(product);
        gallery.appendChild(productCard);
        
        // Animacja pojawienia się
        setTimeout(() => {
            productCard.style.animation = 'fadeInUp 0.6s ease-out forwards';
        }, index * 100);
    });

    // Dodaj CSS animacji jeśli nie istnieje
    addAnimationStyles();
}

// Tworzenie karty produktu
function createProductCard(product) {
    const card = document.createElement('figure');
    card.className = 'product-item';
    card.style.opacity = '0';

    if (product.image) {
        const image = document.createElement('img');
        image.src = new URL(product.image, document.baseURI).href;
        image.alt = `${document.getElementById('categoryTitle').textContent} — ${product.title}`;
        image.loading = 'lazy';
        card.appendChild(image);
    }

    return card;
}

// Wyświetl informację o braku produktów
function showNoProducts() {
    document.getElementById('noproducts').style.display = 'block';
    document.getElementById('categoryContent').style.display = 'none';
}

function showLoadError() {
    document.getElementById('noproducts').style.display = 'none';
    document.getElementById('categoryContent').style.display = 'none';
    document.getElementById('loadError').style.display = 'block';
    document.getElementById('localFileHelp').style.display =
        window.location.protocol === 'file:' ? 'block' : 'none';
}

// Dodaj style animacji
function addAnimationStyles() {
    if (!document.getElementById('animation-styles')) {
        const style = document.createElement('style');
        style.id = 'animation-styles';
        style.textContent = `
            @keyframes fadeInUp {
                from {
                    opacity: 0;
                    transform: translateY(30px);
                }
                to {
                    opacity: 1;
                    transform: translateY(0);
                }
            }
        `;
        document.head.appendChild(style);
    }
}

// Załaduj produkty gdy strona się zaladuje
document.addEventListener('DOMContentLoaded', loadProducts);

// ==========================================
// SCROLL ANIMATION
// ==========================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = `fadeInUp 0.6s ease-out forwards`;
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

console.log('🌸 Strona kategorii załadowana pomyślnie!');
