// Test file for dashboard functions
import {
  getDashboardStats,
  getCategoryData,
  getMostPopularBooks,
  getAdditionalMetrics,
} from "./data";

// Test the dashboard functions
console.log("=== Dashboard Statistics ===");
const stats = getDashboardStats();
console.log(`Total Books: ${stats.totalBooks}`);
console.log(`Number of Borrowers: ${stats.numberOfBorrowers}`);
console.log(`Books Borrowed: ${stats.booksBorrowed}`);

console.log("\n=== Category Data (for Doughnut Chart) ===");
const categoryData = getCategoryData();
categoryData.forEach((cat) => {
  console.log(`${cat.category}: ${cat.count} books (${cat.color})`);
});

console.log("\n=== Most Popular Books ===");
const popularBooks = getMostPopularBooks();
popularBooks.forEach((book, index) => {
  console.log(
    `${index + 1}. ${book.title} by ${book.author} - ${
      book.borrowCount
    } borrows`
  );
});

console.log("\n=== Additional Metrics ===");
const additionalMetrics = getAdditionalMetrics();
console.log(`Active Borrowers: ${additionalMetrics.activeBorrowers}`);
console.log(`Available Books: ${additionalMetrics.availableBooks}`);
console.log(`Most Popular Category: ${additionalMetrics.mostPopularCategory}`);
console.log(`Total Categories: ${additionalMetrics.totalCategories}`);
