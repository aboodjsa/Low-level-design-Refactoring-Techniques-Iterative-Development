// Observer Pattern
// Subscribers are notified when a product price drops.

export class PriceDropNotifier {
  constructor() {
    this.subscribers = [];
  }

  subscribe(observer) {
    this.subscribers.push(observer);
  }

  notify(productName, oldPrice, newPrice) {
    this.subscribers.forEach((observer) => {
      observer.update(productName, oldPrice, newPrice);
    });
  }
}

export class UserNotificationObserver {
  constructor(userName) {
    this.userName = userName;
  }

  update(productName, oldPrice, newPrice) {
    console.log(
      `Notification for ${this.userName}: ${productName} price dropped from ${oldPrice.toFixed(
        2
      )} TND to ${newPrice.toFixed(2)} TND`
    );
  }
}
