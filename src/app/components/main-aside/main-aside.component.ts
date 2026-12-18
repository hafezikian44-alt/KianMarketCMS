import { Component, HostListener, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ICategoryDto } from 'src/app/dtos/products.dto';
import { categoriesDb } from 'src/app/Db/category.db';
import { changeCategoryStatus } from 'src/app/Db/category.db';
import { resetCategories } from 'src/app/Db/category.db';
import { ProductsService } from 'src/app/services/products.service';
import Fuse from 'fuse.js';
@Component({
  selector: 'app-main-aside',
  templateUrl: './main-aside.component.html',
  styleUrls: ['./main-aside.component.css'],
})
export class MainAsideComponent implements OnInit {
  productsService = inject(ProductsService);
  categoriesDb: ICategoryDto[] = categoriesDb;
  categories: ICategoryDto[] = [];
  searchValue: string = '';

  isMobile: boolean = false;

  ngOnInit(): void {
    this.checkScreenSize();
  }
  @HostListener('window:resize')
  onResize() {
    this.checkScreenSize();
  }

  checkScreenSize() {
    if (window.innerWidth <= 950) {
      this.isMobile = true;
    } else {
      this.isMobile = false;
    }
  }

  getCategoriesValue() {
    this.categories = categoriesDb.filter(
      (category) => category.isActive === true,
    );
    console.log(this.categories);
  }

  onCategory(slug: string) {
    this.productsService.getProductSlug(slug);
    changeCategoryStatus(slug);
    this.getCategoriesValue();
  }

  onResetFilter() {
    this.productsService.resetProductSlug();
    resetCategories();
    this.getCategoriesValue();
  }

  onSearchBtn() {
    if (this.searchValue === '') {
      this.categoriesDb = categoriesDb;
    } else {
      const fuse = new Fuse(this.categoriesDb, {
        keys: ['name'],
        threshold: 0.6,
      });
      const result = fuse.search(this.searchValue).map((r) => {
        return r.item;
      });
      this.categoriesDb = result;
    }
  }
}
