import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './header/header';
import { Footer } from './footer/footer';
import { ErrorComponent } from './error-component/error-component';

@Component({
  selector: 'app-root',
  imports: [Header,RouterOutlet,Footer,ErrorComponent],

  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('Routing-homework');
}
