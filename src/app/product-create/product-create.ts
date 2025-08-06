import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../services/product.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-product-create',
  imports: [FormsModule,CommonModule],
  templateUrl: './product-create.html',
  styleUrl: './product-create.css'
})
export class ProductCreate {
product={
  name:'',
  Image:'',
  price:0,
  inStock:true,
};
  
 constructor(
    private productService: ProductService,
   
    private router: Router
    
  ) {}
 handleSubmit(productForm :any){
  console.log("name",this.product)
  if(productForm.valid){
    // submit
    this.productService.addProduct(productForm.value).subscribe({
      next:()=>{
        console.log('submit thanh cong');
        
          this.router.navigate(['/products']);
      },
      error: () => {
        
        },
    })
  }
 }
}
