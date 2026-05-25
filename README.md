# Shopping Cart System — Refactoring Techniques & Iterative Development

This project demonstrates how a messy Shopping Cart System can be improved step by step using refactoring techniques, clean code principles, and design patterns.

## Objective

The goal is to start with a rough version of a shopping cart system and iteratively refactor it into a clean, modular, and maintainable codebase.

The final version applies:

- Refactoring techniques
- Clean code principles
- Strategy Pattern
- Observer Pattern
- Builder Pattern
- Modular JavaScript using ES Modules

---

## Features

- Add products to the shopping cart
- Remove products from the cart
- View cart items
- Calculate subtotal
- Apply discounts using Strategy Pattern
- Notify users about price drops using Observer Pattern
- Build complex product objects using Builder Pattern

---

## Project Structure

```text
shopping-cart-refactoring-checkpoint/
│
├── README.md
├── package.json
├── summary-report.md
│
├── src/
│   ├── messyCart.js
│   ├── finalCart.js
│   └── patterns/
│       ├── DiscountStrategies.js
│       ├── PriceDropNotifier.js
│       └── ProductBuilder.js
│
└── iterations/
    ├── iteration1-clean-functions.js
    ├── iteration2-modular-cart.js
    └── iteration3-patterns.js
```

---

## How to Run

Open the project folder in VS Code, then run:

```bash
npm install
```

### Run messy version

```bash
npm run messy
```

### Run iteration 1

```bash
npm run iteration1
```

### Run iteration 2

```bash
npm run iteration2
```

### Run iteration 3

```bash
npm run iteration3
```

### Run final version

```bash
npm start
```

---

## Refactoring Iterations

### Initial Version: Messy Code

The first version contains common code smells:

- Global variables
- Repeated calculation logic
- Poor naming
- Long functions
- Tight coupling
- No design patterns

### Iteration 1: Clean Functions

The code is improved by:

- Renaming unclear variables
- Extracting repeated logic into functions
- Improving readability
- Removing unnecessary code

### Iteration 2: Modular Cart

The cart is organized into a reusable module.

Improvements:

- Encapsulation
- Separation of concerns
- Cleaner method names
- Less global scope pollution

### Iteration 3: Design Patterns

The system introduces:

- Strategy Pattern for discount calculation
- Observer Pattern for price drop notifications
- Builder Pattern for flexible product creation

---

## Design Patterns Used

### Strategy Pattern

Used to calculate discounts in different ways without changing the shopping cart logic.

### Observer Pattern

Used to notify users when a product price drops.

### Builder Pattern

Used to create complex product objects step by step.

---

## Clean Code Principles Applied

- Meaningful variable and method names
- Small focused functions
- Single responsibility principle
- Separation of concerns
- Reduced duplication
- Modular code
- Easier testing and maintenance

---

## Author

Abood Jamal

Low Level Design — Refactoring Techniques & Iterative Development Checkpoint
