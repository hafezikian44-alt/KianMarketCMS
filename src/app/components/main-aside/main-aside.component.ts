import { Component, HostListener, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ICategoryDto } from 'src/app/dtos/products.dto';
import { categoriesDb } from 'src/app/Db/category.db';
import { ProductsService } from 'src/app/services/products.service';
import Fuse from 'fuse.js';
@Component({
  selector: 'app-main-aside',
  templateUrl: './main-aside.component.html',
  styleUrls: ['./main-aside.component.css'],
})
export class MainAsideComponent {
  productsService = inject(ProductsService);
  categories: ICategoryDto[] = categoriesDb;
  searchValue: string = '';

  isMobile: boolean = false;
  @HostListener('window:resize')
  onResize() {
    if (window.innerWidth <= 950) {
      this.isMobile = true;
    } else {
      this.isMobile = false;
    }
  }

  onCategory(slug: string) {
    this.productsService.getProductSlug(slug);
    categoriesDb.forEach((cat) => cat.slug === slug);
  }

  onResetFilter() {
    this.productsService.resetProductSlug();
  }

  onSearchBtn() {
    if (this.searchValue === '') {
      this.categories = categoriesDb;
    } else {
      const fuse = new Fuse(this.categories, {
        keys: ['name'],
        threshold: 0.6,
      });
      const result = fuse.search(this.searchValue).map((r) => {
        return r.item;
      });
      this.categories = result;
    }
  }
}
