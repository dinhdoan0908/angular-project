import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-user-list',
  imports: [CommonModule],
  templateUrl: './user-list.html',
  styleUrl: './user-list.css'
})
export class UserList {
  users = [
    { name: 'Đỗ Đình Đoàn', email: 'doan@gmail.com', role: 'Admin', status: true },
    { name: 'Trần Quang Huy', email: 'huy@gmail.com', role: 'User', status: false },
    { name: 'Đỗ Phi Long', email: 'long@gmail.com', role: 'Staff', status: true },
  ];
}
