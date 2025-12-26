import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule],
  templateUrl: './registration.component.html',
})
export class RegisterComponent {
  constructor() {}

  ngOnInit(): void {}
  email = '';
  password = '';
  mobileNumber = '';
  name = '';
  lastName = '';
  confirmPassword = '';
  address = '';

  register() {
    if (!this.email || !this.password) {
      return;
    }

    console.log('Login Data:', {
      email: this.email,
      password: this.password,
    });

    // TODO: Call backend API here
  }
}
