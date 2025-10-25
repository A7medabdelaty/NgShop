import { Routes } from '@angular/router';
import { Products } from './Components/products/products';
import { Home } from './Components/home/home';
import { NotFound } from './Components/not-found/not-found';
import { ContactUs } from './Components/contact-us/contact-us';
import { About } from './Components/about/about';
import { ProductsDetails } from './Components/products-details/products-details';

export const routes: Routes = [
    { path: '', redirectTo: 'home', pathMatch: 'full' },
    { path: 'home', component: Home },
    { path: 'products', component: Products },
    { path: 'contact-us', component: ContactUs },
    { path: 'about', component: About },
    {path:'products/:id', component: ProductsDetails},
    { path: '**', component: NotFound }
];
