import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { UsersLayoutComponent } from './modules/users/users-layout/users-layout.component';
import { ProductsLayoutComponent } from './modules/products/products-layout/products-layout.component';
import { LandingPageComponent } from './components/landing-page/landing-page.component';
import { AboutProgramComponent } from './components/about-program/about-program.component';
import { ProductDetailsComponent } from './modules/products/product-details/product-details.component';

const routes: Routes = [
  { path: 'users', component: UsersLayoutComponent },
  { path: 'products', component: ProductsLayoutComponent },
  { path: 'dashboard', component: LandingPageComponent },
  { path: 'product-details/:id', component: ProductDetailsComponent },
  { path: 'about-program', component: AboutProgramComponent },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
