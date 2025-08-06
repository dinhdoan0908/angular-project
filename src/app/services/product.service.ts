
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

export type Product={
   id?: number;
  name: string;
  price: number;
  inStock: boolean;
};

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private apiURL="http://localhost:3001/products";

  constructor(private http: HttpClient) { }
   getAllProduct() {
    return this.http.get<Product[]>(this.apiURL);
  }
  addProduct(product:Product):Observable<Product>{
    return this.http.post<Product>(this.apiURL,product)

  }
  updateProduct(product:Product):Observable<Product>{
    return this.http.put<Product>(`${this.apiURL}/${product.id}`,product)
  }
deleteProduct(id:number):Observable<void>{

  return this.http.delete<void>(`${this.apiURL}/ ${id}`)
}
  }

