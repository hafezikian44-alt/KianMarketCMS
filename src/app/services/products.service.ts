import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import {
  ICreateProductDto,
  IProductDto,
  IProductsResponseDto,
} from '../dtos/products.dto';
import { forkJoin, Observable, Subject } from 'rxjs';
@Injectable({
  providedIn: 'root',
})
export class ProductsService {
  private http = inject(HttpClient);
  private router = inject(Router);
  categurySub = new Subject<string[]>();
  categurySlug = this.categurySub.asObservable();
  categurySubArray: string[] = [];
  productDetails?: IProductDto;
  limit: number = 1;
  skip: number = 6;
  constructor() {}

  getLimitAndSkip(limit: number, skip: number) {
    this.limit = limit;
    this.skip = skip;
  }

  getProducts(page: number, limit: number) {
    const skip: number = (page - 1) * limit;
    return this.http.get<IProductsResponseDto>(
      `https://dummyjson.com/products?limit=${limit}&skip=${skip}`,
    );
  }
  deleteProduct(product: IProductDto) {
    return this.http.delete(`https://dummyjson.com/products/${product.id}/`);
  }
  editProduct(newProduct: IProductDto) {
    console.log(`محصول با شناسه ${newProduct.id} تغییر کرد !`);

    return this.http.put(
      `https://dummyjson.com/products/${newProduct.id}`,
      newProduct,
    );
  }
  createProduct(product: ICreateProductDto) {
    console.log('createProduct is called !');

    return this.http.post('https://dummyjson.com/products/add', product);
  }

  searchProduct(query: string) {
    console.log('search products is called !');

    return this.http.get<IProductsResponseDto>(
      `https://dummyjson.com/products/search?q=${query}&limit=${this.limit}&skip=${this.skip}`,
    );
  }

  getProductSlug(slug: string) {
    const existingSlug = this.categurySubArray.find((s) => s === slug);
    if (existingSlug) {
      return;
    } else {
      this.categurySubArray.push(slug);
      this.categurySub.next(this.categurySubArray);
      console.log(this.categurySlug);
    }
  }
  resetProductSlug() {
    this.categurySub.next([]);
    this.categurySubArray = [];
  }

  getProductDetails(product: IProductDto) {
    this.productDetails = product;
    this.router.navigate(['/product-details/', product.id]);
    console.log('getProductDetails is called', this.productDetails);
  }

  getProductsByCategory(
    slugs: string[],
  ): Observable<IProductsResponseDto | IProductsResponseDto[]> {
    if (slugs.length === 0) {
      return this.http.get<IProductsResponseDto[]>(
        `https://dummyjson.com/products?limit=6&skip=0`,
      );
    }
    const request = slugs.map((slug) => {
      return this.http.get<IProductsResponseDto>(
        `https://dummyjson.com/products/category/${slug}?limit=${this.limit}&skip=${this.skip}`,
      );
    });
    return forkJoin(request);
  }
}
