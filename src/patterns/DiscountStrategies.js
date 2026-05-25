// Strategy Pattern
// Each discount strategy has the same calculate(total) method.
// This allows the cart to change discount behavior without changing cart logic.

export class NoDiscountStrategy {
  calculate(total) {
    return total;
  }
}

export class PercentageDiscountStrategy {
  constructor(percentage) {
    this.percentage = percentage;
  }

  calculate(total) {
    return total - total * (this.percentage / 100);
  }
}

export class FixedDiscountStrategy {
  constructor(amount) {
    this.amount = amount;
  }

  calculate(total) {
    return Math.max(total - this.amount, 0);
  }
}
