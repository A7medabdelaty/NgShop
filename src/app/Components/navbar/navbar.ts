import { Component } from '@angular/core';
import { App } from '../../app';
import { RouterLink, RouterLinkActive } from "@angular/router";

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class Navbar {
  isDarkMode: boolean = false;
  toggleMode;
  constructor() {
    this.isDarkMode = App.prototype.isDarkMode;
    this.toggleMode = App.prototype.toggleMode;
  }
}
