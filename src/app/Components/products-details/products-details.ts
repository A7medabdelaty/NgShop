import { ProductsService } from './../../Services/products';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { IProductDetails } from '../../Model/iproduct-details';
import { RatingStarsPipe } from '../../Pipes/rating-stars-pipe';
import { CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-products-details',
  imports: [RatingStarsPipe,CurrencyPipe],
  templateUrl: './products-details.html',
  styleUrl: './products-details.css'
})
export class ProductsDetails implements OnInit {

  productDetails?:IProductDetails;
  priceAfterDiscount?:number;
  constructor(private router: Router, private route:ActivatedRoute,private productsService:ProductsService) {
  }
  productId!:number;
  ngOnInit(): void {
    this.route.params.subscribe(param=>{
      this.productId = +param['id']
    })
    this.productsService.getProductById(this.productId).subscribe({
      next:(res)=>{
        this.productDetails = res
        this.priceAfterDiscount = this.productDetails?.price! - (this.productDetails?.price! * this.productDetails?.discountPercentage! / 100);
      },
      error:(err)=>{
        console.log(err)
      },
      complete:()=>{
        console.log('Complete')
      }
    });

  }


  backToProducts(){
    this.router.navigate(['/products'])
  }

}
