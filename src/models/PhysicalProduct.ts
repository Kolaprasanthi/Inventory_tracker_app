// Inside src/models/PhysicalProduct.ts, create a PhysicalProduct class that extends Product.
// Add a weight property (number) for physical products.
// Override the getPriceWithTax() method to calculate a final price that includes a 10% tax rate.
// Use a getter method to return the formatted weight in kilograms (e.g. “2.5 kg”).
import {Product} from "./Product"

export class PhysicalProduct extends Product{

  weight:number;

   constructor(sku: string, name: string, price: number, weight: number) {
    super(sku, name, price);
    this.weight = weight;
  }

 getPriceWithTax():number{

    const tax_rate=0.10;
    return this.price * tax_rate;
 }
  get formattedWeight(): string {
    return `${this.weight} kg`;
  }
}