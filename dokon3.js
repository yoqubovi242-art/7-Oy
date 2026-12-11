const productsGrid = document.getElementById('products-grid');
const loadingText = document.getElementById('loading');
const pageTitle = document.getElementById('page-title');

const API_URL = 'https://fakestoreapi.com/products';


async function getProducts() {
    try {
        const response = await fetch(API_URL);
        
        if (!response.ok) {
            throw new Error("Serverdan ma'lumot olishda xatolik yuz berdi");
        }

        const products = await response.json();

        
        loadingText.style.display = 'none';

       
        pageTitle.textContent = `Barcha mahsulotlar (${products.length} ta)`;

       
        renderProducts(products);

    } catch (error) {
        loadingText.textContent = "Xatolik: Mahsulotlarni yuklab bo'lmadi!";
        loadingText.style.color = "red";
        console.error(error);
    }
}


function renderProducts(products) {
    productsGrid.innerHTML = ''; 

    products.forEach(product => {
        const card = document.createElement('div');
        card.classList.add('product-card');

        card.innerHTML = `
            <div>
                <img src="${product.image}" alt="${product.title}" class="product-image">
                <p class="product-category">${product.category}</p>
                <h3 class="product-title" title="${product.title}">${product.title}</h3>
            </div>
            
            <div>
                <div class="product-info">
                    <span class="product-price">$${product.price}</span>
                    <span class="product-rating">⭐ ${product.rating.rate}</span>
                </div>
                <button class="add-to-cart-btn">Savatga qo‘shish</button>
            </div>
        `;

        productsGrid.appendChild(card);
    });
}


getProducts();
