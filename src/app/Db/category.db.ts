import { ICategoryDto } from '../dtos/products.dto';

export let categoriesDb: ICategoryDto[] = [
  { name: 'Beauty', slug: 'beauty', isActive: false },
  { name: 'Fragrances', slug: 'fragrances', isActive: false },
  { name: 'Furniture', slug: 'furniture', isActive: false },
  { name: 'Groceries', slug: 'groceries', isActive: false },
  { name: 'Home Decoration', slug: 'home-decoration', isActive: false },
  { name: 'Kitchen Accessories', slug: 'kitchen-accessories', isActive: false },
  { name: 'Laptops', slug: 'laptops', isActive: false },
  { name: 'Mens Shirts', slug: 'mens-shirts', isActive: false },
  { name: 'Mens Shoes', slug: 'mens-shoes', isActive: false },
  { name: 'Mens Watches', slug: 'mens-watches', isActive: false },
  { name: 'Mobile Accessories', slug: 'mobile-accessories', isActive: false },
  { name: 'Motorcycle', slug: 'motorcycle', isActive: false },
  { name: 'Skin Care', slug: 'skin-care', isActive: false },
  { name: 'Smartphones', slug: 'smartphones', isActive: false },
  { name: 'Sports Accessories', slug: 'sports-accessories', isActive: false },
  { name: 'Sunglasses', slug: 'sunglasses', isActive: false },
  { name: 'Tablets', slug: 'tablets', isActive: false },
  { name: 'Tops', slug: 'tops', isActive: false },
  { name: 'Vehicle', slug: 'vehicle', isActive: false },
  { name: 'Womens Bags', slug: 'womens-bags', isActive: false },
  { name: 'Womens Dresses', slug: 'womens-dresses', isActive: false },
  { name: 'Womens Jewellery', slug: 'womens-jewellery', isActive: false },
  { name: 'Womens Shoes', slug: 'womens-shoes', isActive: false },
  { name: 'Womens Watches', slug: 'womens-watches', isActive: false },
];

export const changeCategoryStatus = (slag: string) => {
  categoriesDb = categoriesDb.map((category) =>
    category.slug === slag ? { ...category, isActive: true } : category,
  );
  console.log('category status is changed', categoriesDb);
};
export const resetCategories = () => {
  categoriesDb.map((category) => {
    category.isActive = false;
  });
};
