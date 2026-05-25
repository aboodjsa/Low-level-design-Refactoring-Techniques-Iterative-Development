// Iteration 1: Clean functions and better naming
// Improvements:
// - Renamed unclear variables
// - Extracted calculation logic
// - Improved readability
// - Kept the procedural structure

let cartItems = [];

function addItem(name, quantity, price) {
  cartItems.push({
    name,
    quantity,
    price,
  });
}

function calculateItemTotal(item) {
  return item.quantity * item.price;
}

function calculateCartTotal() {
  let total = 0;

  for (const item of cartItems) {
    total += calculateItemTotal(item);
  }

  return total;
}

function viewCart() {
  console.log("\n--- Iteration 1: Clean Procedural Cart ---");

  if (cartItems.length === 0) {
    console.log("Cart is empty.");
    return;
  }

  for (const item of cartItems) {
    console.log(
      `${item.name} (x${item.quantity}) - ${calculateItemTotal(item).toFixed(2)} TND`
    );
  }

  console.log(`Total: ${calculateCartTotal().toFixed(2)} TND`);
}

function removeItem(name) {
  cartItems = cartItems.filter((item) => item.name !== name);
}

function clearCart() {
  cartItems = [];
  console.log("Cart cleared.");
}

// Demo
addItem("Apple", 2, 1.5);
addItem("Orange", 3, 2.0);
viewCart();

removeItem("Apple");
viewCart();

clearCart();
viewCart();
