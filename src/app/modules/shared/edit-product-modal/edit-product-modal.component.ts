import { Component, EventEmitter, inject, Input, Output } from '@angular/core';
import { IProductDto } from 'src/app/dtos/products.dto';
import { ProductsService } from 'src/app/services/products.service';
@Component({
  selector: 'app-edit-product-modal',
  templateUrl: './edit-product-modal.component.html',
  styleUrls: ['./edit-product-modal.component.css'],
})
export class EditProductModalComponent {
  private productsService = inject(ProductsService);

  newProduct?: IProductDto;
  imageUrl: string = '';

  @Input() openModal?: boolean | null;
  @Input() set confirmProduct(product: IProductDto | null | undefined) {
    if (product) {
      this.newProduct = product;
    }
  }

  @Output() closeEditModal = new EventEmitter<void>();
  onCloseModal() {
    this.closeEditModal.emit();
  }
  onAddImg() {
    if (this.imageUrl.length === 0) {
      return;
    } else {
      this.newProduct?.images.push(this.imageUrl);
      this.imageUrl = '';
    }
  }
  onDeleteImg(img: string) {
    if (this.newProduct) {
      this.newProduct.images = this.newProduct.images.filter((i) => i != img);
    }
  }
  onSubmitEdit() {
    if (this.newProduct) {
      console.log(this.newProduct.images);

      this.productsService.editProduct(this.newProduct).subscribe({
        next: (response) => {
          console.log('Product is chenged:', response);
          this.closeEditModal.emit();
        },
        error: (err) => {
          console.error('Product is not changed! :', err);
          this.closeEditModal.emit();
        },
      });
    } else {
      console.error('محصولی دریافت نشد!');
    }
  }
}
