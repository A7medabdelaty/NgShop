import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { Hover } from "../../Directives/hover";
import { RatingStarsPipe } from '../../Pipes/rating-stars-pipe';
import { CurrencyPipe } from '@angular/common';
import { HoverColor } from "../../Directives/hover-color";
import { IProduct } from '../../Model/iproduct';

@Component({
  selector: 'app-product-card',
  imports: [RatingStarsPipe, CurrencyPipe, HoverColor, Hover],
  templateUrl: './product-card.html',
  styleUrl: './product-card.css'
})
export class ProductCard implements OnChanges{
  oldPrice?:number;

  @Input()
  product?: IProduct;

  ngOnChanges(changes: SimpleChanges): void {
      this.oldPrice = changes['product'].previousValue?.price;
  }
}
