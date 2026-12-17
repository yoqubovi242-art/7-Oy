const API = "https://6b1940ea024dcaf4a4c203ca.mockapi.io/products";

const form = document.getElementById("form");
const title = document.getElementById("title");
const price = document.getElementById("price");
const image = document.getElementById("image");
const description = document.getElementById("description");
const products = document.getElementById("products");
const btn = document.getElementById("btn");

let id = null;

async function getProducts () {
    const res = await fetch(API);
        const data = await res.json();

    products.innerHTML = "";

    data.forEach(item => {
        products.innerHTML += `
            <div class="card">
                <img src="${item.image}">
                <h3>${item.title}</h3>
                <p>${item.price} so'm</p>
                <p>${item.description}</p>

                <button class="edit" onclick="editProduct('${item.id}')">Edit</button>
                <button class="delete" onclick="deleteProduct('${item.id}')">Delete</button>
            </div>
        `;
    });
}
form.addEventListener("submit", async function(e) {
    e.preventDefault();

    const newProduct = {
        title: title.value,
        price: price.value,
        image: image.value,
        description: description.value
    };

    if (id === null) {
        await fetch(API, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(newProduct)
        });
    } else {
        await fetch(API + "/" + id, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(newProduct)
        });

        id = null;
        btn.textContent = "Qo'shish";
    }

    form.reset();
    getProducts();
});

async function editProduct(productId) {
    const res = await fetch(API + "/" + productId);
    const data = await res.json();

    title.value = data.title;
    price.value = data.price;
    image.value = data.image;
    description.value = data.description;

    id = productId;
    btn.textContent = "Saqlash";
}

async function deleteProduct(productId) {
    await fetch(API + "/" + productId, {
        method: "DELETE"
    });

    getProducts();
}

getProducts();

    
