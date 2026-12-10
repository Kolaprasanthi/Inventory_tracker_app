// Inside src/main.ts, import the PhysicalProduct and DigitalProduct classes, and create instances of both.
// Use a loop to display the details of each product, calculate prices with tax, and display the final prices.
// Hint: Utilize polymorphism to your advantage here.


import { PhysicalProduct } from "./models/PhysicalProduct";
import { DigitalProduct } from "./models/DigitalProduct";

const products = [
  new PhysicalProduct("P001", "Notebook", 12.99, 0.5),
  new DigitalProduct("D001", "TypeScript eBook", 19.99, 0),
];

const taxRate = 0.08;

for (const product of products) {
  product.displayDetails();

  const finalPrice = product.getPriceWithTax();
  console.log(`Final price: $${finalPrice.toFixed(2)}`);
}