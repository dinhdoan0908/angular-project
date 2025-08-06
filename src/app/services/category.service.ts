import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
export type Category={
  id:number,
  name:string
};
@Injectable({
  providedIn: 'root'
})
export class CategoryService {

  constructor(private http:HttpClient) { }
  getAllCategory(){
return this.http.get<Category[]>('http://localhost:3001/categories')
  }
}
