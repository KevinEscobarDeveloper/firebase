import { Injectable } from '@angular/core';
import { Auth, signInWithPopup, GoogleAuthProvider, signOut, user, User } from '@angular/fire/auth';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  user$: Observable<User | null>;

  constructor(private auth: Auth) {
    // Observable que emite cuando el estado de autenticación cambia
    this.user$ = user(this.auth);
  }

  async login() {
    const provider = new GoogleAuthProvider();
    try {
      const result = await signInWithPopup(this.auth, provider);
      console.log('Usuario logueado:', result.user);
      return result.user;
    } catch (error) {
      console.error('Error al iniciar sesión:', error);
      throw error;
    }
  }

  async logout() {
    try {
      await signOut(this.auth);
      console.log('Usuario deslogueado');
    } catch (error) {
      console.error('Error al cerrar sesión:', error);
      throw error;
    }
  }

  get currentUser() {
    return this.auth.currentUser;
  }
}
