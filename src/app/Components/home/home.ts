import { Component } from '@angular/core';
import { HomeSlider } from '../home-slider/home-slider';
import { Products } from '../products/products';

@Component({
  selector: 'app-home',
  imports: [HomeSlider, Products],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {

}
