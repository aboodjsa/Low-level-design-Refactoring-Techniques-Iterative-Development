// Iteration 3: Design Patterns
// Improvements:
// - Strategy Pattern for discounts
// - Observer Pattern for price drop notifications
// - Builder Pattern for product creation

import {
  NoDiscountStrategy,
  PercentageDiscountStrategy,
} from "../src/patterns/DiscountStrategies.js";

import {
  PriceDropNotifier,
  UserNotificationObserver,
} from "../src/patterns/PriceDropNotifier.js";

import { ProductBuilder } from "../src/patterns/ProductBuilder.js";

class ShoppingCart {
  constructor(discountStrategy = new NoDiscountStrategy()) {
    this.items = [];
    this.discountStrategy = discountStrategy;
  }

  addItem(product) {
    this.items.push(product);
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

  viewCart() {
    console.log("\n--- Iteration 3: Cart With Design Patterns ---");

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

// Builder Pattern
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

// Strategy Pattern
const cart = new ShoppingCart(new PercentageDiscountStrategy(10));
cart.addItem(apple);
cart.addItem(orange);
cart.viewCart();

// Observer Pattern
const notifier = new PriceDropNotifier();
const userObserver = new UserNotificationObserver("Abood");
notifier.subscribe(userObserver);
notifier.notify("Apple", 1.5, 1.2);
