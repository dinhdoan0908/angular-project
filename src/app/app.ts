import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';


import { ProductList } from './product-list/product-list';
import { Sidebar } from './sidebar/sidebar';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,Sidebar],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected title = 'my-angular-app';
}
