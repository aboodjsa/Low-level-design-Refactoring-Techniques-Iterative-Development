import {
  NoDiscountStrategy,
  PercentageDiscountStrategy,
  FixedDiscountStrategy,
} from "./patterns/DiscountStrategies.js";

import {
  PriceDropNotifier,
  UserNotificationObserver,
} from "./patterns/PriceDropNotifier.js";

import { ProductBuilder } from "./patterns/ProductBuilder.js";

class ShoppingCart {
  constructor(discountStrategy = new NoDiscountStrategy()) {
    this.items = [];
    this.discountStrategy = discountStrategy;
  }

  addItem(product) {
    this.items.push(product);
    console.log(`${product.name} added to cart.`);
  }

  removeItem(productName) {
    this.items = this.items.filter((item) => item.name !== productName);
    console.log(`${productName} removed from cart.`);
  }

  clearCart() {
    this.items = [];
    console.log("Cart cleared.");
  }

  calculateItemTotal(item) {
    return item.quantity * item.price;
  }

  calculateSubtotal() {
    return this.items.reduce(
      (total, item) => total + this.calculateItemTotal(item),
      0
    );
  }

  calculateFinalTotal() {
    return this.discountStrategy.calculate(this.calculateSubtotal());
  }

  setDiscountStrategy(discountStrategy) {
    this.discountStrategy = discountStrategy;
  }

  viewCart() {
    console.log("\n--- Final Refactored Shopping Cart ---");

    if (this.items.length === 0) {
      console.log("Cart is empty.");
      return;
    }

    this.items.forEach((item) => {
      console.log(
        `${item.name} (x${item.quantity}) - ${this.calculateItemTotal(item).toFixed(
          2
        )} TND`
      );
    });

    console.log(`Subtotal: ${this.calculateSubtotal().toFixed(2)} TND`);
    console.log(`Final Total: ${this.calculateFinalTotal().toFixed(2)} TND`);
  }
}

// Builder Pattern: Creating products flexibly
const apple = new ProductBuilder()
  .setName("Apple")
  .setQuantity(2)
  .setPrice(1.5)
  .setCategory("Fruit")
  .setDescription("Fresh red apples")
  .build();

const orange = new ProductBuilder()
  .setName("Orange")
  .setQuantity(3)
  .setPrice(2.0)
  .setCategory("Fruit")
  .setDescription("Sweet oranges")
  .build();

const laptop = new ProductBuilder()
  .setName("Laptop")
  .setQuantity(1)
  .setPrice(1200)
  .setCategory("Electronics")
  .setDescription("Lightweight student laptop")
  .build();

// Strategy Pattern: Discount logic is injected into the cart
const cart = new ShoppingCart(new NoDiscountStrategy());

cart.addItem(apple);
cart.addItem(orange);
cart.viewCart();

cart.setDiscountStrategy(new PercentageDiscountStrategy(10));
console.log("\nApplying 10% discount...");
cart.viewCart();

cart.addItem(laptop);
cart.setDiscountStrategy(new FixedDiscountStrategy(50));
console.log("\nApplying fixed 50 TND discount...");
cart.viewCart();

cart.removeItem("Apple");
cart.viewCart();

// Observer Pattern: Notify user about price drop
const notifier = new PriceDropNotifier();
const userObserver = new UserNotificationObserver("Abood");
notifier.subscribe(userObserver);

console.log("\n--- Price Drop Notification ---");
notifier.notify("Laptop", 1200, 999);

cart.clearCart();
cart.viewCart();
