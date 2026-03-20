// Reviews page functionality

document.addEventListener("DOMContentLoaded", function () {
  displayAllReviews();

  const sortSelect = document.getElementById("reviewSort");
  if (sortSelect) {
    sortSelect.addEventListener("change", displayAllReviews);
  }
});

// Display all reviews
function displayAllReviews() {
  const reviewsContainer = document.getElementById("allReviews");
  if (!reviewsContainer) return;

  const sortBy = document.getElementById("reviewSort")?.value || "recent";

  // Sample reviews data
  const allReviews = [
    {
      id: 1,
      productName: "iPhone 14 Pro Max",
      productImage: "https://via.placeholder.com/100x100",
      name: "John Doe",
      date: "2024-01-15",
      rating: 5,
      title: "Best phone I've ever owned",
      content:
        "The camera quality is amazing and the battery life lasts all day. Highly recommended!",
      helpful: 45,
    },
    {
      id: 2,
      productName: "Samsung Galaxy S23 Ultra",
      productImage: "https://via.placeholder.com/100x100",
      name: "Jane Smith",
      date: "2024-01-14",
      rating: 4,
      title: "Great phone but expensive",
      content:
        "Excellent performance and camera. The S Pen is a nice addition. However, the price is a bit high.",
      helpful: 32,
    },
    {
      id: 3,
      productName: "Original Apple Charger",
      productImage: "https://via.placeholder.com/100x100",
      name: "Mike Johnson",
      date: "2024-01-12",
      rating: 5,
      title: "Fast charging, original quality",
      content: "Charges my iPhone quickly. Definitely original Apple product.",
      helpful: 28,
    },
    {
      id: 4,
      productName: "AirPods Pro 2",
      productImage: "https://via.placeholder.com/100x100",
      name: "Sarah Williams",
      date: "2024-01-10",
      rating: 5,
      title: "Incredible noise cancellation",
      content: "The noise cancellation is amazing. Sound quality is top notch.",
      helpful: 56,
    },
    {
      id: 5,
      productName: "iPhone 13 Battery",
      productImage: "https://via.placeholder.com/100x100",
      name: "David Brown",
      date: "2024-01-08",
      rating: 4,
      title: "Good replacement battery",
      content:
        "Works as expected. Battery health is good. Installation was easy.",
      helpful: 15,
    },
    {
      id: 6,
      productName: "Samsung 25W Fast Charger",
      productImage: "https://via.placeholder.com/100x100",
      name: "Emily Davis",
      date: "2024-01-05",
      rating: 5,
      title: "Super fast charging",
      content:
        "Charges my S23 Ultra from 0 to 100% in about an hour. Great product!",
      helpful: 22,
    },
  ];

  // Sort reviews
  let sortedReviews = [...allReviews];
  switch (sortBy) {
    case "recent":
      sortedReviews.sort((a, b) => new Date(b.date) - new Date(a.date));
      break;
    case "highest":
      sortedReviews.sort((a, b) => b.rating - a.rating);
      break;
    case "lowest":
      sortedReviews.sort((a, b) => a.rating - b.rating);
  }
}
