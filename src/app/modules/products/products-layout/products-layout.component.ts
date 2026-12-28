import { Component, inject, OnInit } from '@angular/core';
import { debounceTime, Observable, skip, switchMap } from 'rxjs';
import { IProductDto } from 'src/app/dtos/products.dto';
import { ProductsService } from 'src/app/services/products.service';
import { Subject } from 'rxjs';

type LoadProductsViewMood = 'normal' | 'filter' | 'search';
@Component({
  selector: 'app-products-layout',
  templateUrl: './products-layout.component.html',
  styleUrls: ['./products-layout.component.css'],
})
export class ProductsLayoutComponent implements OnInit {
  productsSerevice = inject(ProductsService);

  products: IProductDto[] = [];
  confirmEditProduct?: IProductDto | null;
  currentDelProduct?: IProductDto | null;
  isDeleteModalOpen: boolean = false;
  isEditModalOpen: boolean = false;
  isCreateModalOpen: boolean = false;

  currentPage: number = 1;
  limit: number = 6;
  totalProducts: number = 0;
  visiblePage: number = 5;
  currentMood: LoadProductsViewMood = 'normal';

  searchValue: string = '';

  existingSearchProduct: boolean = true;

  ngOnInit() {
    this.getProducts(this.currentPage, this.limit);
    this.getProductsByCategory();
    // this.productsSerevice.limit = this.limit;
    // this.productsSerevice.skip = this.currentPage;
  }
  getProducts(currentPage: number, limit: number) {
    this.productsSerevice
      .getProducts(currentPage, limit)
      .subscribe((response) => {
        this.products = response.products;
        this.totalProducts = response.total;
      });
  }
  getProductsByCategory() {
    this.productsSerevice.categurySlug.subscribe({
      next: (response) => {
        this.productsSerevice
          .getProductsByCategory(response, this.limit, this.currentPage)
          .subscribe({
            next: (response) => {
              this.currentMood = 'filter';
              console.log('filterd products are got successfuly:', response);
              this.products = [];
              if (Array.isArray(response)) {
                response.forEach((category) => {
                  category.products.forEach((product) => {
                    this.totalProducts = this.products.length + 1;
                    this.products.push(product);
                    // this.clientSidePagination()
                    console.log('filterd products: ', product);
                  });
                });
              } else {
                this.getProducts(this.currentPage, this.limit);

                this.currentMood = 'normal';
              }
            },
            error: (err) =>
              console.error('products couldent got by categury', err),
          });
      },
      error: (err) => {
        console.error('filterd products couldent got:', err);
      },
    });
  }

  get pagination(): number[] {
    let startPage = Math.max(
      1,
      this.currentPage - Math.floor(this.visiblePage / 2),
    );
    let endPage = Math.min(this.totalPages, startPage + this.visiblePage - 1);
    startPage = Math.max(1, endPage - this.visiblePage + 1);
    return Array.from(
      { length: endPage - startPage + 1 },
      (_, index) => startPage + index,
    );
  }

  get totalPages(): number {
    if (this.totalProducts <= 0 || this.limit <= 0) return 0;
    return Math.ceil(this.totalProducts / this.limit);
  }
  get pages(): number[] {
    return Array.from({ length: this.totalPages }, (_, index) => index + 1);
  }

  clientSidePagination(products: IProductDto[]): void {
    const startIndex = (this.currentPage - 1) * this.limit;

    this.products = products.slice(startIndex, startIndex + this.limit);
  }

  onChangePage(page: number): void {
    console.log(this.currentMood);

    if (page <= 0 || page > this.totalPages) return;
    this.currentPage = page;
    if (this.currentMood === 'normal') {
      this.getProducts(this.currentPage, this.limit);
    } else if (this.currentMood === 'search') {
      this.searchRequest();
    }
  }

  previousPage() {
    if (this.currentPage <= 1) return;
    this.currentPage = this.currentPage - 1;
    this.onChangePage(this.currentPage);
  }
  nextPage() {
    if (this.currentPage >= this.totalPages) return;
    this.currentPage = this.currentPage + 1;
    this.onChangePage(this.currentPage);
  }

  onDetailProduct(product: IProductDto) {
    console.log('onDetailsProduct is called');

    this.productsSerevice.getProductDetails(product);
  }

  onCloseEditModal() {
    this.isEditModalOpen = false;
  }
  onEditProduct(product: IProductDto) {
    this.confirmEditProduct = product;
    this.isEditModalOpen = true;
  }
  onCloseDeleteModal() {
    this.isDeleteModalOpen = false;
  }
  onDeleteProduct(product: IProductDto) {
    this.currentDelProduct = product;
    this.isDeleteModalOpen = true;
  }

  onCreateProduct() {
    this.isCreateModalOpen = true;
    console.log('on create product');
  }
  onCloseCreateProductModal() {
    this.isCreateModalOpen = false;
  }

  searchRequest() {
    this.currentMood = 'search';
    this.productsSerevice
      .searchProduct(this.searchValue, this.limit, this.currentPage)
      .pipe(debounceTime(5000))
      .subscribe({
        next: (response) => {
          console.log('search opration was successful:', response.products);
          this.products = response.products;
          this.totalProducts = response.total;
          if (response.products.length === 0) {
            this.existingSearchProduct = false;
          } else {
            this.existingSearchProduct = true;
          }
        },
        error: (err) =>
          console.error('search opration was not successful:', err),
      });
    if (this.searchValue === '') {
      this.getProducts(this.currentPage, this.limit);
    }
  }
}
