// Products page functionality

document.addEventListener("DOMContentLoaded", function () {
  displayProducts();

  // Add event listeners for filters
  const searchInput = document.getElementById("searchInput");
  const categoryFilter = document.getElementById("categoryFilter");
  const sortFilter = document.getElementById("sortFilter");

  if (searchInput) {
    searchInput.addEventListener("input", filterProducts);
  }

  if (categoryFilter) {
    categoryFilter.addEventListener("change", filterProducts);
  }

  if (sortFilter) {
    sortFilter.addEventListener("change", filterProducts);
  }
});

// Display all products
function displayProducts() {
  const productsContainer = document.getElementById("productsContainer");
  if (!productsContainer) return;

  productsContainer.innerHTML = products
    .map(
      (product) => `
        <div class="product-card" onclick="viewProduct(${product.id})">
            ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ""}
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <div class="product-info">
                <h3 class="product-title">${product.name}</h3>
                <div class="product-price">${formatPrice(product.price)}</div>
                <div class="product-rating">
                    ${generateStars(product.rating)}
                    <span>(${product.reviews})</span>
                </div>
                <button class="add-to-cart" onclick="event.stopPropagation(); addToCart(${product.id})">
                    <i class="fas fa-shopping-cart"></i> Add to Cart
                </button>
            </div>
        </div>
    `,
    )
    .join("");
}

// Filter products based on search, category, and sort
function filterProducts() {
  const searchTerm =
    document.getElementById("searchInput")?.value.toLowerCase() || "";
  const category = document.getElementById("categoryFilter")?.value || "all";
  const sortBy = document.getElementById("sortFilter")?.value || "default";

  let filteredProducts = products.filter((product) => {
    // Search filter
    const matchesSearch =
      product.name.toLowerCase().includes(searchTerm) ||
      product.description.toLowerCase().includes(searchTerm);

    // Category filter
    const matchesCategory = category === "all" || product.category === category;

    return matchesSearch && matchesCategory;
  });

  // Sort products
  switch (sortBy) {
    case "price-low":
      filteredProducts.sort((a, b) => a.price - b.price);
      break;
    case "price-high":
      filteredProducts.sort((a, b) => b.price - a.price);
      break;
    case "name":
      filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
      break;
    default:
      // Keep original order
      break;
  }

  displayFilteredProducts(filteredProducts);
}

// Display filtered products
function displayFilteredProducts(filteredProducts) {
  const productsContainer = document.getElementById("productsContainer");

  if (filteredProducts.length === 0) {
    productsContainer.innerHTML = `
            <div class="no-products">
                <i class="fas fa-search"></i>
                <h3>No products found</h3>
                <p>Try adjusting your search or filter criteria</p>
            </div>
        `;
    return;
  }

  productsContainer.innerHTML = filteredProducts
    .map(
      (product) => `
        <div class="product-card" onclick="viewProduct(${product.id})">
            ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ""}
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <div class="product-info">
                <h3 class="product-title">${product.name}</h3>
                <div class="product-price">${formatPrice(product.price)}</div>
                <div class="product-rating">
                    ${generateStars(product.rating)}
                    <span>(${product.reviews})</span>
                </div>
                <button class="add-to-cart" onclick="event.stopPropagation(); addToCart(${product.id})">
                    <i class="fas fa-shopping-cart"></i> Add to Cart
                </button>
            </div>
        </div>
    `,
    )
    .join("");
}

// Add no products style
const style = document.createElement("style");
style.textContent += `
    .no-products {
        text-align: center;
        padding: 4rem;
        grid-column: 1 / -1;
    }
    
    .no-products i {
        font-size: 4rem;
        color: #ccc;
        margin-bottom: 1rem;
    }
    
    .no-products h3 {
        margin-bottom: 0.5rem;
        color: var(--primary-color);
    }
    
    .no-products p {
        color: #666;
    }
`;

document.head.appendChild(style);
