let products = [
  {
    id: 1,
    name: "Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops",
    price: 109.95,
    category: "men's clothing",
    image: "",
    description:
      "Your perfect pack for everyday use and walks in the forest. Stash your laptop (up to 15 inches) in the padded sleeve, your everyday"
  },
  {
    id: 2,
    name: "Mens Casual Premium Slim Fit T-Shirts",
    price: 22.30,
    category: "men's clothing",
    image: "",
    description:
      "Slim-fitting style, contrast raglan long sleeve, three-button henley placket, light weight & soft fabric for breathable and..."
  },
  {
    id: 3,
    name: "Mens Cotton Jacket",
    price: 55.99,
    category: "men's clothing",
    image: "",
    description:
      "great outerwear jackets for Spring/Autumn/Winter, suitable for many occasions, such as working, hiking..."
  },
  {
    id: 4,
    name: "Mens Casual Slim Fit",
    price: 15.99,
    category: "men's clothing",
    image: "",
    description:
      "The color could be slightly different between on the screen and in practice. / Please note that body builds vary by..."
  }
];

const productGrid = document.getElementById("productGrid");
const productCount = document.getElementById("productCount");
const searchInput = document.getElementById("searchInput");

const addModal = document.getElementById("addModal");
const editModal = document.getElementById("editModal");
const openAddModalBtn = document.getElementById("openAddModalBtn");
const addProductForm = document.getElementById("addProductForm");
const editProductForm = document.getElementById("editProductForm");

function renderProducts(list) {
  productGrid.innerHTML = "";
  productCount.textContent = `${list.length} products`;

  list.forEach((item) => {
    const card = document.createElement("article");
    card.className = "product-card";

    const mediaContent = item.image
      ? `<img src="${item.image}" alt="${item.name}" />`
      : `<div class="no-image-placeholder">No Image</div>`;

    card.innerHTML = `
      <div class="card-media">
        <span class="category-badge">${item.category}</span>
        ${mediaContent}
      </div>
      <div class="card-body">
        <h3 class="product-title">${item.name}</h3>
        <p class="product-price">$${Number(item.price).toFixed(2)}</p>
        <p class="product-desc">${item.description}</p>
      </div>
      <div class="card-footer">
        <button class="icon-btn edit-btn" onclick="openEditModal(${item.id})">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M12 20h9" />
            <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
          </svg>
          <span>Edit</span>
        </button>
        <button class="icon-btn delete-btn" onclick="deleteProduct(${item.id})" title="Delete product">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="3 6 5 6 21 6" />
            <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
            <path d="M10 11v6" />
            <path d="M14 11v6" />
          </svg>
        </button>
      </div>
    `;

    productGrid.appendChild(card);
  });
}

openAddModalBtn.addEventListener("click", () => {
  addProductForm.reset();
  addModal.classList.remove("hidden");
});

document.querySelectorAll("[data-close]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const targetId = btn.getAttribute("data-close");
    document.getElementById(targetId).classList.add("hidden");
  });
});

addProductForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const newProduct = {
    id: Date.now(),
    name: document.getElementById("addName").value.trim(),
    price: parseFloat(document.getElementById("addPrice").value),
    category: document.getElementById("addCategory").value,
    image: document.getElementById("addImage").value.trim(),
    description: document.getElementById("addDesc").value.trim()
  };

  products.push(newProduct);
  renderProducts(products);
  addModal.classList.add("hidden");
});

function openEditModal(id) {
  const item = products.find((p) => p.id === id);
  if (!item) return;

  document.getElementById("editId").value = item.id;
  document.getElementById("editName").value = item.name;
  document.getElementById("editPrice").value = item.price;
  document.getElementById("editCategory").value = item.category;
  document.getElementById("editImage").value = item.image;
  document.getElementById("editDesc").value = item.description;

  editModal.classList.remove("hidden");
}

editProductForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const id = Number(document.getElementById("editId").value);
  const index = products.findIndex((p) => p.id === id);
  if (index === -1) return;

  products[index] = {
    ...products[index],
    name: document.getElementById("editName").value.trim(),
    price: parseFloat(document.getElementById("editPrice").value),
    category: document.getElementById("editCategory").value,
    image: document.getElementById("editImage").value.trim(),
    description: document.getElementById("editDesc").value.trim()
  };

  renderProducts(products);
  editModal.classList.add("hidden");
});

function deleteProduct(id) {
  products = products.filter((p) => p.id !== id);
  renderProducts(products);
}

searchInput.addEventListener("input", (e) => {
  const keyword = e.target.value.toLowerCase();
  const filtered = products.filter(
    (p) =>
      p.name.toLowerCase().includes(keyword) ||
      p.category.toLowerCase().includes(keyword)
  );
  renderProducts(filtered);
});

renderProducts(products);