import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent {
  email = '';
  password = '';
  message = '';

  constructor(
    private auth: AuthService,
    private router: Router,
  ) {}

  login(): void {
    this.message = '';

    if (this.auth.login(this.email.trim(), this.password)) {
      this.router.navigate(['/']);
    } else {
      this.message = 'Invalid email or password!';
    }
  }
}
