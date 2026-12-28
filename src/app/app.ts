import { Component, signal } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';
import { Home } from './home/home';

@Component({
  imports: [RouterOutlet, RouterLink],
  selector: 'app-root',
  styleUrl: './app.css',
  template:`
    <main>
      <a [routerLink]="['/']" >
      <header class="brand-name">
        <img class="brand-logo" src="/logo.svg" alt="logo" aria-hidden="true" />
      </header>
      </a>
      <section class="content">
        <router-outlet />
      </section>
    </main>
  `
})
export class App {
  protected readonly title = signal('first-app');
}
