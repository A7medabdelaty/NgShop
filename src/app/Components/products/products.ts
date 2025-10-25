import { AfterViewInit, Component, OnInit } from '@angular/core';
import { ProductCard } from "../product-card/product-card";
import { IProduct } from '../../Model/iproduct';
import { ProductsService } from '../../Services/products';
import { ICategory } from '../../Model/icategory';
import { Router } from '@angular/router';

@Component({
  selector: 'app-products',
  imports: [ProductCard],
  templateUrl: './products.html',
  styleUrl: './products.css'
})
export class Products implements OnInit, AfterViewInit{
  
  categories:ICategory[] = [];
  selectedCategory:string="All";
  products?: IProduct[] = [];

  constructor(private productsService: ProductsService, private router: Router) {}

  ngOnInit(): void {
    this.categories.push(...[{name:'All',slug:'All',url:''}]);
    this.productsService.getProducts().subscribe(
      {
        next:(res)=>{
          this.products = res['products'];
        },
        error:(err)=>{
          console.log(err)
        },
        complete:()=>{
          console.log("Completed")
        }
    });

    this.productsService.getCategories().subscribe(
      {
        next:(res)=>{
          this.categories.push(...res);
        },
        error:(error)=>{
          console.log(error)
        },
        complete:()=>{
          console.log('Complete')
        }
      });
  }

  getProductsByCategory() {
    if (this.selectedCategory === 'All') {
      return this.products;
    }
    return this.products?.filter(product => product.category === this.selectedCategory);
  }

  getOffer(){
    this.products = this.products?.map(product => ({
      ...product,
      price: product.discountPercentage ? +(product.price * (1 - product.discountPercentage / 100)).toFixed(2) : product.price
    }));
  }

  ngAfterViewInit(): void {
        this.getOffer();
  }

  viewProductDetails(productId:number){
    this.router.navigate(['/products', productId]);
  }
}
