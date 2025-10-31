import { Component, signal, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';
import { Subscription } from 'rxjs';
import { User } from '@angular/fire/auth';

interface GoogleUser {
  name?: string;
  email?: string;
  picture?: string;
}

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './login.html',
  styleUrls: ['./login.scss'],
})
export class Login implements OnInit, OnDestroy {
  user = signal<GoogleUser | null>(null);
  loggedIn = signal(false);
  private userSubscription?: Subscription;

  constructor(public auth: AuthService) {}

  ngOnInit() {
    // Escuchar cambios en el estado de autenticación de Firebase
    this.userSubscription = this.auth.user$.subscribe((firebaseUser: User | null) => {
      if (firebaseUser) {
        // Usuario logueado en Firebase
        this.user.set({
          name: firebaseUser.displayName || undefined,
          email: firebaseUser.email || undefined,
          picture: firebaseUser.photoURL || undefined,
        });
        this.loggedIn.set(true);
        console.log('Usuario de Firebase:', firebaseUser);
      } else {
        // Usuario no logueado
        this.user.set(null);
        this.loggedIn.set(false);
      }
    });
  }

  ngOnDestroy() {
    this.userSubscription?.unsubscribe();
  }

  async login() {
    try {
      await this.auth.login();
    } catch (error) {
      console.error('Error en login:', error);
    }
  }

  async logout() {
    try {
      await this.auth.logout();
    } catch (error) {
      console.error('Error en logout:', error);
    }
  }
}
