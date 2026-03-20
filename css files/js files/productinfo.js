// Product info page functionality

// Get product ID from URL
const urlParams = new URLSearchParams(window.location.search);
const productId = parseInt(urlParams.get("id"));

// Find product
const product = products.find((p) => p.id === productId);

document.addEventListener("DOMContentLoaded", function () {
  if (!product) {
    window.location.href = "product.html";
    return;
  }

  displayProductDetails();
  displayRelatedProducts();
});

// Display product details
function displayProductDetails() {
  // Set page title
  document.title = `${product.name} - Miles International`;

  // Update breadcrumb category
  document.getElementById("productCategory").textContent = product.category;

  // Set main image
  document.getElementById("productMainImage").src = product.image;
  document.getElementById("productMainImage").alt = product.name;

  // Set product name
  document.getElementById("productName").textContent = product.name;

  // Set rating
  document.getElementById("productRating").innerHTML = generateStars(
    product.rating,
  );
  document.getElementById("reviewsCount").textContent =
    `(${product.reviews} reviews)`;

  // Set price
  document.getElementById("productPrice").textContent = formatPrice(
    product.price,
  );

  // Set availability
  const availabilityEl = document.getElementById("productAvailability");
  availabilityEl.textContent = "In Stock";
  availabilityEl.classList.add("in-stock");

  // Set description
  document.getElementById("productDescription").textContent =
    product.description;

  // Set specs
  const specsList = document.getElementById("productSpecs");
  const specs = [
    "Brand: " +
      (product.name.includes("iPhone")
        ? "Apple"
        : product.name.includes("Samsung")
          ? "Samsung"
          : "Generic"),
    "Warranty: 1 Year",
    "Condition: New",
    "Color: Various",
  ];

  specsList.innerHTML = specs.map((spec) => `<li>${spec}</li>`).join("");

  // Set meta information
  document.getElementById("productCategoryTag").textContent = product.category;
  document.getElementById("productSKU").textContent =
    `MI-${product.id}-${product.category}`;
  document.getElementById("productTags").textContent =
    product.category + ", phone accessories";

  // Set tab content
  document.getElementById("descriptionTab").innerHTML = `
        <h3>Product Description</h3>
        <p>${product.description}</p>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.</p>
    `;

  document.getElementById("specificationsTab").innerHTML = `
        <h3>Technical Specifications</h3>
        <table class="specs-table">
            <tr>
                <td>Brand</td>
                <td>${product.name.includes("iPhone") ? "Apple" : product.name.includes("Samsung") ? "Samsung" : "Generic"}</td>
            </tr>
            <tr>
                <td>Model</td>
                <td>${product.name}</td>
            </tr>
            <tr>
                <td>Warranty</td>
                <td>1 Year</td>
            </tr>
            <tr>
                <td>Condition</td>
                <td>New</td>
            </tr>
            <tr>
                <td>Color</td>
                <td>Various</td>
            </tr>
        </table>
    `;

  // Set average rating in reviews tab
  document.getElementById("avgRating").textContent = product.rating.toFixed(1);
  document.getElementById("avgRatingStars").innerHTML = generateStars(
    product.rating,
  );
  document.getElementById("totalReviews").textContent =
    `Based on ${product.reviews} reviews`;

  // Display reviews
  displayProductReviews();
}

// Display product reviews
function displayProductReviews() {
  const reviewsList = document.getElementById("productReviewsList");

  // Sample reviews
  const reviews = [
    {
      name: "John Doe",
      date: "2024-01-15",
      rating: 5,
      title: "Excellent product!",
      content:
        "This product exceeded my expectations. Great quality and fast delivery.",
    },
    {
      name: "Jane Smith",
      date: "2024-01-10",
      rating: 4,
      title: "Good value for money",
      content: "Very satisfied with the purchase. Would recommend to others.",
    },
    {
      name: "Mike Johnson",
      date: "2024-01-05",
      rating: 5,
      title: "Perfect!",
      content: "Exactly as described. Works perfectly.",
    },
  ];

  reviewsList.innerHTML = reviews
    .map(
      (review) => `
        <div class="review-card">
            <div class="review-header">
                <span class="reviewer-name">${review.name}</span>
                <span class="review-date">${review.date}</span>
            </div>
            <div class="review-rating">${generateStars(review.rating)}</div>
            <h4 class="review-title">${review.title}</h4>
            <p class="review-content">${review.content}</p>
        </div>
    `,
    )
    .join("");
}

// Display related products
function displayRelatedProducts() {
  const relatedContainer = document.getElementById("relatedProducts");

  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  if (related.length === 0) {
    relatedContainer.parentElement.style.display = "none";
    return;
  }

  relatedContainer.innerHTML = related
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
            </div>
        </div>
    `,
    )
    .join("");
}

// Update quantity
function updateQuantity(change) {
  const quantityInput = document.getElementById("quantity");
  let newValue = parseInt(quantityInput.value) + change;

  if (newValue < 1) newValue = 1;
  if (newValue > 10) newValue = 10;

  quantityInput.value = newValue;
}

// Add to cart from product page
function addToCart() {
  const quantity = parseInt(document.getElementById("quantity").value);
  window.addToCart(product.id, quantity);
}

// Buy now
function buyNow() {
  addToCart();
  window.location.href = "cart.html";
}

// Switch tabs
function showTab(tabName) {
  // Remove active class from all tabs and content
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.classList.remove("active");
  });

  document.querySelectorAll(".tab-content").forEach((content) => {
    content.classList.remove("active");
  });

  // Add active class to selected tab and content
  const tabBtn = Array.from(document.querySelectorAll(".tab-btn")).find((btn) =>
    btn.textContent.toLowerCase().includes(tabName),
  );

  if (tabBtn) {
    tabBtn.classList.add("active");
  }

  document.getElementById(`${tabName}Tab`).classList.add("active");
}

// Star rating input
document.addEventListener("DOMContentLoaded", function () {
  const starsInput = document.querySelectorAll(".stars-input i");
  let currentRating = 0;

  starsInput.forEach((star, index) => {
    star.addEventListener("mouseover", function () {
      starsInput.forEach((s, i) => {
        if (i <= index) {
          s.classList.add("active");
          s.classList.remove("far");
          s.classList.add("fas");
        } else {
          s.classList.remove("active");
          s.classList.remove("fas");
          s.classList.add("far");
        }
      });
    });

    star.addEventListener("click", function () {
      currentRating = index + 1;
    });
  });

  document
    .querySelector(".stars-input")
    .addEventListener("mouseleave", function () {
      starsInput.forEach((s, i) => {
        if (i < currentRating) {
          s.classList.add("active");
          s.classList.remove("far");
          s.classList.add("fas");
        } else {
          s.classList.remove("active");
          s.classList.remove("fas");
          s.classList.add("far");
        }
      });
    });

  // Handle review form submission
  const reviewForm = document.getElementById("reviewForm");
  if (reviewForm) {
    reviewForm.addEventListener("submit", function (e) {
      e.preventDefault();
      showNotification("Thank you for your review!", "success");
      this.reset();
      currentRating = 0;
    });
  }
});

// Add styles
const style = document.createElement("style");
style.textContent += `
    .in-stock {
        background: #e8f5e8;
        color: var(--success-color);
    }
    
    .specs-table {
        width: 100%;
        border-collapse: collapse;
    }
    
    .specs-table tr {
        border-bottom: 1px solid var(--border-color);
    }
    
    .specs-table td {
        padding: 1rem;
    }
    
    .specs-table td:first-child {
        font-weight: 600;
        width: 200px;
    }
`;

document.head.appendChild(style);
