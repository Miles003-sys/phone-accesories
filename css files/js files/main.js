// Main JavaScript file for Miles International

// Global variables
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Update cart count in navigation
function updateCartCount() {
  const cartCounts = document.querySelectorAll(".cart-count");
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  cartCounts.forEach((count) => {
    count.textContent = totalItems;
  });
}

// Format price in KES
function formatPrice(price) {
  return new Intl.NumberFormat("en-KE", {
    style: "currency",
    currency: "KES",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  })
    .format(price)
    .replace("KES", "KES ");
}

// Add to cart function
function addToCart(productId, quantity = 1) {
  const product = products.find((p) => p.id === productId);
  if (!product) return;

  const existingItem = cart.find((item) => item.id === productId);

  if (existingItem) {
    existingItem.quantity += quantity;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity: quantity,
    });
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();

  // Show notification
  showNotification("Product added to cart!");
}

// Remove from cart
function removeFromCart(productId) {
  cart = cart.filter((item) => item.id !== productId);
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();

  // Refresh cart page if on cart page
  if (window.location.pathname.includes("cart.html")) {
    displayCart();
  }
}

// Update cart item quantity
function updateCartItem(productId, newQuantity) {
  const item = cart.find((item) => item.id === productId);
  if (item) {
    if (newQuantity <= 0) {
      removeFromCart(productId);
    } else {
      item.quantity = newQuantity;
      localStorage.setItem("cart", JSON.stringify(cart));
      updateCartCount();

      // Refresh cart page if on cart page
      if (window.location.pathname.includes("cart.html")) {
        displayCart();
      }
    }
  }
}

// Show notification
function showNotification(message, type = "success") {
  const notification = document.createElement("div");
  notification.className = `notification ${type}`;
  notification.innerHTML = `
        <i class="fas ${type === "success" ? "fa-check-circle" : "fa-exclamation-circle"}"></i>
        <span>${message}</span>
    `;

  document.body.appendChild(notification);

  setTimeout(() => {
    notification.classList.add("show");
  }, 100);

  setTimeout(() => {
    notification.classList.remove("show");
    setTimeout(() => {
      notification.remove();
    }, 300);
  }, 3000);
}

// Mobile menu toggle
document.addEventListener("DOMContentLoaded", function () {
  const hamburger = document.querySelector(".hamburger");
  const navLinks = document.querySelector(".nav-links");

  if (hamburger) {
    hamburger.addEventListener("click", function () {
      navLinks.classList.toggle("active");
    });
  }

  // Close mobile menu when clicking outside
  document.addEventListener("click", function (event) {
    if (!event.target.closest(".nav-container")) {
      navLinks.classList.remove("active");
    }
  });

  // Initialize cart count
  updateCartCount();
});

// Product data (temporary for frontend)
const products = [
  {
    id: 1,
    name: "iPhone 14 Pro Max",
    price: 145000,
    image: "https://via.placeholder.com/300x200",
    category: "phones",
    rating: 4.5,
    reviews: 128,
    badge: "New",
    description: "Latest iPhone with A16 Bionic chip and Dynamic Island",
  },
  {
    id: 2,
    name: "Samsung Galaxy S23 Ultra",
    price: 135000,
    image: "https://via.placeholder.com/300x200",
    category: "phones",
    rating: 4.7,
    reviews: 95,
    badge: "Hot",
    description: "200MP camera with Snapdragon 8 Gen 2",
  },
  {
    id: 3,
    name: "Original Apple Charger",
    price: 4500,
    image: "https://via.placeholder.com/300x200",
    category: "chargers",
    rating: 4.3,
    reviews: 256,
    badge: "Best Seller",
    description: "20W USB-C Power Adapter",
  },
  {
    id: 4,
    name: "Samsung 25W Fast Charger",
    price: 3500,
    image: "https://via.placeholder.com/300x200",
    category: "chargers",
    rating: 4.4,
    reviews: 189,
    badge: "",
    description: "Super Fast Charging for Samsung devices",
  },
  {
    id: 5,
    name: "iPhone 13 Battery",
    price: 5500,
    image: "https://via.placeholder.com/300x200",
    category: "batteries",
    rating: 4.2,
    reviews: 67,
    badge: "",
    description: "Original Apple iPhone 13 replacement battery",
  },
  {
    id: 6,
    name: "AirPods Pro 2",
    price: 32000,
    image: "https://via.placeholder.com/300x200",
    category: "audio",
    rating: 4.8,
    reviews: 312,
    badge: "New",
    description: "Active Noise Cancellation and Adaptive Transparency",
  },
];

// Display featured products on index page
function displayFeaturedProducts() {
  const featuredContainer = document.getElementById("featured-products");
  if (!featuredContainer) return;

  const featured = products.slice(0, 4);

  featuredContainer.innerHTML = featured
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

// Generate star rating HTML
function generateStars(rating) {
  const fullStars = Math.floor(rating);
  const halfStar = rating % 1 >= 0.5;
  const emptyStars = 5 - fullStars - (halfStar ? 1 : 0);

  let stars = "";

  for (let i = 0; i < fullStars; i++) {
    stars += '<i class="fas fa-star"></i>';
  }

  if (halfStar) {
    stars += '<i class="fas fa-star-half-alt"></i>';
  }

  for (let i = 0; i < emptyStars; i++) {
    stars += '<i class="far fa-star"></i>';
  }

  return stars;
}

// View product details
function viewProduct(productId) {
  window.location.href = `product-info.html?id=${productId}`;
}

// Initialize on page load
document.addEventListener("DOMContentLoaded", function () {
  displayFeaturedProducts();
});

// Add notification styles
const style = document.createElement("style");
style.textContent = `
    .notification {
        position: fixed;
        top: 20px;
        right: 20px;
        background: white;
        padding: 1rem 2rem;
        border-radius: 5px;
        box-shadow: 0 5px 20px rgba(0,0,0,0.2);
        display: flex;
        align-items: center;
        gap: 1rem;
        transform: translateX(400px);
        transition: transform 0.3s ease;
        z-index: 9999;
    }
    
    .notification.show {
        transform: translateX(0);
    }
    
    .notification.success {
        border-left: 4px solid var(--success-color);
    }
    
    .notification.error {
        border-left: 4px solid var(--error-color);
    }
    
    .notification i {
        font-size: 1.5rem;
    }
    
    .notification.success i {
        color: var(--success-color);
    }
    
    .notification.error i {
        color: var(--error-color);
    }
`;

document.head.appendChild(style);
