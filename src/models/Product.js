"use strict";
// Inside src/models/Product.ts, create a Product base class with the following:
// Properties: sku (string), name (string), price (number).
// Methods:
// displayDetails() - a method that returns a formatted string with the product’s details.
// getPriceWithTax() - a method that calculates the final price of the product with tax.
Object.defineProperty(exports, "__esModule", { value: true });
exports.Product = void 0;
class Product {
    sku;
    name;
    price;
    constructor(sku, name, price) {
        this.sku = sku;
        this.name = name;
        this.price = price;
    }
    displayDetails() {
        return `${this.sku}, (${this.name} - ${this.price})`;
    }
    getPriceWithTax() {
        const tax = 0.02;
        return this.price + tax;
    }
}
exports.Product = Product;
//# sourceMappingURL=Product.js.map