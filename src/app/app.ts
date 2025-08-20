import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  standalone: true,
  selector: 'app-root',
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <header style="padding:1rem;background:#bd464e;color:white; text-align:center;">
      <h1>PRUEBA FRONTEND</h1>
      <nav>
        <a routerLink="/home" style="margin-right:1rem;color:white;" routerLinkActive="active"
          >Inicio</a
        >
        <a routerLink="/jugadores" style="margin-right:1rem;color:white;" routerLinkActive="active"
          >Jugadores</a
        >
        <a routerLink="/ejercicios" style="color:white;" routerLinkActive="active">Ejercicios</a>
      </nav>
    </header>

    <main style="padding:1rem; text-align:center;">
      <router-outlet></router-outlet>
    </main>
  `,
})
export class App {}
