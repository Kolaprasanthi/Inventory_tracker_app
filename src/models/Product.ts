 // Inside src/models/Product.ts, create a Product base class with the following:
// Properties: sku (string), name (string), price (number).
// Methods:
// displayDetails() - a method that returns a formatted string with the product’s details.
// getPriceWithTax() - a method that calculates the final price of the product with tax.

export class Product
 {

   sku :string ;
   name :string ;
   price :number;

constructor(sku: string, name: string, price: number) {
    this.sku = sku;
    this.name = name;
    this.price = price;
  }


 displayDetails():string{

    return `${this.sku}, (${this.name} - ${this.price})`;
}

 getPriceWithTax():number{
    const tax=0.02;
    return this.price+tax;

}

}
