// Builder Pattern
// Builds complex Product objects step by step.

export class Product {
  constructor({ name, quantity, price, category, description }) {
    this.name = name;
    this.quantity = quantity;
    this.price = price;
    this.category = category;
    this.description = description;
  }
}

export class ProductBuilder {
  constructor() {
    this.product = {};
  }

  setName(name) {
    this.product.name = name;
    return this;
  }

  setQuantity(quantity) {
    this.product.quantity = quantity;
    return this;
  }

  setPrice(price) {
    this.product.price = price;
    return this;
  }

  setCategory(category) {
    this.product.category = category;
    return this;
  }

  setDescription(description) {
    this.product.description = description;
    return this;
  }

  build() {
    if (!this.product.name || !this.product.quantity || !this.product.price) {
      throw new Error("Product must have a name, quantity, and price.");
    }

    return new Product(this.product);
  }
}
