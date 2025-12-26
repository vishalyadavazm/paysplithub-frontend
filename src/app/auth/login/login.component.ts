import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
})
export class LoginComponent implements OnInit {
  constructor(private router: Router) {}

  ngOnInit(): void {}
  email = '';
  password = '';

  login() {
    if (!this.email || !this.password) {
      return;
    }

    console.log('Login Data:', {
      email: this.email,
      password: this.password,
    });

    // TODO: Call backend API here
  }
  register() {
    this.router.navigate(['/registration']);
}
}
