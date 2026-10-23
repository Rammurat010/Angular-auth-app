import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private userKey = 'currentUser';
  private usersKey = 'registeredUsers';

  register(name: string, email: string, password: string): boolean {
    const users = JSON.parse(localStorage.getItem(this.usersKey) || '[]');

    if (users.some((user: any) => user.email === email)) {
      return false;
    }

    users.push({ name, email, password });
    localStorage.setItem(this.usersKey, JSON.stringify(users));

    return true;
  }

  login(email: string, password: string): boolean {
    const users = JSON.parse(localStorage.getItem(this.usersKey) || '[]');

    const user = users.find(
      (item: any) => item.email === email && item.password === password,
    );

    if (!user) {
      return false;
    }

    localStorage.setItem(
      this.userKey,
      JSON.stringify({ name: user.name, email: user.email }),
    );

    return true;
  }

  isLoggedIn(): boolean {
    return localStorage.getItem(this.userKey) !== null;
  }

  getName(): string {
    const user = JSON.parse(localStorage.getItem(this.userKey) || 'null');

    return user?.name || '';
  }

  logout(): void {
    localStorage.removeItem(this.userKey);
  }
}
