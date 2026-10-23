import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css',
})
export class RegisterComponent {
  name = '';
  email = '';
  password = '';
  message = '';

  constructor(
    private auth: AuthService,
    private router: Router,
  ) {}

  register(): void {
    this.message = '';

    const success = this.auth.register(
      this.name.trim(),
      this.email.trim(),
      this.password,
    );

    if (success) {
      this.router.navigate(['/login']);
    } else {
      this.message = 'Email already registered!';
    }
  }
}
