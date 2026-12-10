"use strict";
// Inside src/main.ts, import the PhysicalProduct and DigitalProduct classes, and create instances of both.
// Use a loop to display the details of each product, calculate prices with tax, and display the final prices.
// Hint: Utilize polymorphism to your advantage here.
Object.defineProperty(exports, "__esModule", { value: true });
const PhysicalProduct_1 = require("./models/PhysicalProduct");
const DigitalProduct_1 = require("./models/DigitalProduct");
const products = [
    new PhysicalProduct_1.PhysicalProduct("P001", "Notebook", 12.99, 0.5),
    new DigitalProduct_1.DigitalProduct("D001", "TypeScript eBook", 19.99, 0),
];
const taxRate = 0.08;
for (const product of products) {
    product.displayDetails();
    const finalPrice = product.getPriceWithTax();
    console.log(`Final price: $${finalPrice.toFixed(2)}`);
}
//# sourceMappingURL=main.js.map