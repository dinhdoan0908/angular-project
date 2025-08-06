import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-brand-list',
  imports: [CommonModule],
  templateUrl: './brand-list.html',
  styleUrl: './brand-list.css'
})
export class BrandList {
 brands = [
    { id: 1, name: 'Sam Sung' },
    { id: 2, name: 'Iphone' },
    { id: 3, name: 'Acer' },
    { id: 4, name: 'Msi' },
    { id: 5, name: 'Oppo' },
  ];
}
