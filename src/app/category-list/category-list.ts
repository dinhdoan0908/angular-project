import { Category, CategoryService } from './../services/category.service';
import { CommonModule } from '@angular/common';
import { Component  } from '@angular/core';

@Component({
  selector: 'app-category-list',
  imports: [CommonModule],
  templateUrl: './category-list.html',
  styleUrl: './category-list.css',
})
export class CategoryList {
categories: Category[] = [];

  constructor(private CategoryService:CategoryService){};
   ngOnInit(){
    this.CategoryService.getAllCategory().subscribe({
      next: (data)=>{
        console.log(data);
        this.categories=data;
      },
       error: (err) => {
        console.log(err);
      },
    })
  }

}