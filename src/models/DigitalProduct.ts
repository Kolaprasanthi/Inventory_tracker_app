// Inside src/models/DigitalProduct.ts, create a DigitalProduct class that extends Product.
// Add a fileSize property (number) for digital products.
// Override the getPriceWithTax() method to calculate a final price with no tax, since the digital products do not require tax.
// Use a getter method to return the formatted file size in megabytes.

import {Product} from "./Product";

export class DigitalProduct extends Product{

     fileSize:number;

     constructor(sku: string, name: string, price: number,fileSize:number)
     {
        super(sku,name,price);
        this.fileSize=fileSize;
     }

getPriceWithTax(): number {
    const tax_rate=0;
    return this.price;
    
}
get formattedFileSize():string{

    return `${this.fileSize} Megabytes`;
}
}
