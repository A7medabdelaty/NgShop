import { App } from '../../app';
import { Component } from '@angular/core';

@Component({
  selector: 'app-home-slider',
  imports: [],
  templateUrl: './home-slider.html',
  styleUrl: './home-slider.css'
})
export class HomeSlider {

  slides: { imageUrl: string; altText: string }[];

  isDarkMode: boolean;

  constructor() {
      this.isDarkMode = App.prototype.isDarkMode;
      this.slides = [
    { imageUrl: 'slider_1.jpg', altText: 'Slide 1' },
    { imageUrl: 'slider_2.jpg', altText: 'Slide 2' },
    { imageUrl: 'slider_3.jpg', altText: 'Slide 3' }
  ];
  }
}
