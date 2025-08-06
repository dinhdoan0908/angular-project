import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink, RouterModule } from '@angular/router';
import { Product, ProductService } from '../services/product.service';

@Component({
  selector: 'app-product-list',
  imports: [CommonModule, FormsModule,RouterLink,RouterModule],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css',
})
export class ProductList {
    products: Product[] = [];
  // products = [
  //   { id: 1, name: 'Iphone 16', price: 15000000, inStock: true },
  //   { id: 2, name: 'Samsung Galaxy Z Flip7 ', price: 7000000, inStock: false },
  //   { id: 3, name: 'OPPO A5i Pro ', price: 5000000, inStock: true },
  //    { id: 4, name: 'Laptop Acer', price: 20000000, inStock: false },
  //     { id: 5, name: 'Laptop MSI', price: 25000000, inStock: false },
  //      { id: 6, name: 'Đồng hồ casio', price: 2000000, inStock: true },
  // ];

  constructor(private productService: ProductService) {}
 ngOnInit() {
    this.productService.getAllProduct().subscribe({
      next: (data) => {
        console.log(data);
        this.products = data;
      },
      error: (err) => {
        console.log(err);
      },
    });
  }
  filterText = '';

  // filterProducts() {
  //   return this.products.filter((product) =>
  //     product.name.toLowerCase().includes(this.filterText.toLowerCase())
  //   );
  // }
}