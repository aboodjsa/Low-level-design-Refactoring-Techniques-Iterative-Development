# Summary Report

## Project Overview

This project started with a messy version of an online Shopping Cart System. The original version worked, but it had many design problems such as global variables, repeated code, unclear function names, and tightly coupled logic. The goal of the checkpoint was to refactor the code step by step while keeping the system runnable after every improvement.

## Code Smells Identified

The first version contained several code smells. The cart data was stored globally, which made it easy for any part of the program to modify it directly. Some functions were doing too many things at once, such as calculating totals and printing output together. There was also duplicated calculation logic and poor separation between data, business rules, and display logic.

## Refactoring Changes Made

In the first iteration, I improved the naming of variables and functions to make the code easier to understand. I also extracted repeated logic into smaller helper functions. In the second iteration, I organized the cart operations into a module-like structure so the cart data became protected and easier to manage. In the final iteration, I introduced design patterns to make the system more flexible and maintainable.

## Design Patterns Applied

The Strategy Pattern was used for discount calculation. This allows the system to switch between different discount methods without changing the cart logic. The Observer Pattern was used to notify users when a product price drops. The Builder Pattern was used to create Product objects in a flexible and readable way.

## How Clean Code Principles Were Followed

The final code follows clean code principles by using meaningful names, small functions, clear responsibilities, and modular structure. Each class or module has one main purpose. This makes the system easier to read, test, debug, and extend.

## Conclusion

Using iterative refactoring improved the shopping cart system without changing its main behavior. Design patterns made the system more scalable because new discount types, notification methods, and product options can be added with minimal changes to existing code.
