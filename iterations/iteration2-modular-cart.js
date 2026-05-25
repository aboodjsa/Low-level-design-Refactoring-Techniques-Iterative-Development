// Iteration 2: Modular Cart
// Improvements:
// - Encapsulated cart data inside a module
// - Reduced global variables
// - Grouped related behavior together
// - Improved maintainability

const ShoppingCart = (() => {
  let items = [];

  function calculateItemTotal(item) {
    return item.quantity * item.price;
  }

  function calculateCartTotal() {
    return items.reduce((total, item) => total + calculateItemTotal(item), 0);
  }

  return {
    addItem(name, quantity, price) {
      items.push({ name, quantity, price });
    },

    removeItem(name) {
      items = items.filter((item) => item.name !== name);
    },

    clearCart() {
      items = [];
      console.log("Cart cleared.");
    },

    viewCart() {
      console.log("\n--- Iteration 2: Modular Cart ---");

      if (items.length === 0) {
        console.log("Cart is empty.");
        return;
      }

      items.forEach((item) => {
        console.log(
          `${item.name} (x${item.quantity}) - ${calculateItemTotal(item).toFixed(2)} TND`
        );
      });

      console.log(`Total: ${calculateCartTotal().toFixed(2)} TND`);
    },
  };
})();

// Demo
ShoppingCart.addItem("Apple", 2, 1.5);
ShoppingCart.addItem("Orange", 3, 2.0);
ShoppingCart.viewCart();

ShoppingCart.removeItem("Apple");
ShoppingCart.viewCart();

ShoppingCart.clearCart();
ShoppingCart.viewCart();
