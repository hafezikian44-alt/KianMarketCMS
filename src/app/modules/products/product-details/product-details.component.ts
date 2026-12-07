import { Component, inject, OnInit } from '@angular/core';
import { IProductDto } from 'src/app/dtos/products.dto';
import { ProductsService } from 'src/app/services/products.service';

@Component({
  selector: 'app-product-details',
  templateUrl: './product-details.component.html',
  styleUrls: ['./product-details.component.css'],
})
export class ProductDetailsComponent implements OnInit {
  productService = inject(ProductsService);
  product?: IProductDto;
  confirmEditProduct?: IProductDto | null;
  currentDelProduct?: IProductDto | null;
  isDeleteModalOpen: boolean = false;
  isEditModalOpen: boolean = false;
  ngOnInit(): void {
    this.product = this.productService.productDetails;
  }

  onCloseEditModal() {
    this.isEditModalOpen = false;
  }
  onEditProduct(product: IProductDto | undefined) {
    this.confirmEditProduct = product;
    this.isEditModalOpen = true;
  }
  onCloseDeleteModal() {
    this.isDeleteModalOpen = false;
  }
  onDeleteProduct(product: IProductDto | undefined) {
    this.currentDelProduct = product;
    this.isDeleteModalOpen = true;
  }
}
