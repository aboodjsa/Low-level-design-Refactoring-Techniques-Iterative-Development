// Initial messy shopping cart version
// This file intentionally contains code smells for refactoring practice.

let c = [];

function add(n, q, p) {
  c.push({ n: n, q: q, p: p });
}

function show() {
  let t = 0;

  console.log("\n--- Messy Cart ---");

  for (let i = 0; i < c.length; i++) {
    let x = c[i].q * c[i].p;
    t = t + x;
    console.log(c[i].n + " (x" + c[i].q + ") - " + x.toFixed(2) + " TND");
  }

  console.log("Total: " + t.toFixed(2) + " TND");
}

function remove(n) {
  for (let i = 0; i < c.length; i++) {
    if (c[i].n === n) {
      c.splice(i, 1);
      break;
    }
  }
}

function clear() {
  c = [];
  console.log("Cart cleared");
}

// Demo
add("Apple", 2, 1.5);
add("Orange", 3, 2.0);
show();

remove("Apple");
show();

clear();
show();
