import { Component, signal } from '@angular/core';
import { Navbar } from "./Components/navbar/navbar";
import { Footer } from "./Components/footer/footer";
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [Navbar, Footer, RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Angular-Project');
  isDarkMode: boolean;

  constructor() {
    this.isDarkMode = false;
  }

  toggleMode() {
    this.isDarkMode = !this.isDarkMode
    document.body.classList.toggle('dark-mode');
    document.querySelectorAll(".card").forEach(card => card.classList.toggle('card-dark-mode'));
  }
}
