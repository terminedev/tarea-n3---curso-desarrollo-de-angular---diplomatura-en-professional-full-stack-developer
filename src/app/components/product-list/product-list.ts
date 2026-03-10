import { Component, OnInit, signal } from '@angular/core';
import { Product, ProductsService } from '../../services/products';
import { catchError, of } from 'rxjs';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { DiscountPipe } from '../../pipes/discount-pipe';

@Component({
  selector: 'app-product-list',
  imports: [CurrencyPipe, DatePipe, DiscountPipe],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css',
  standalone: true,
})
export class ProductList implements OnInit {

  products = signal<Product[]>([]);
  isLoading = signal<boolean>(true);
  dateNow = new Date();

  constructor(private productService: ProductsService) { }

  ngOnInit(): void {
    this.isLoading.set(true);

    this.productService.getProducts()
      .pipe(
        catchError(_err => {
          this.isLoading.set(false);
          return of([]);
        })
      )
      .subscribe(data => {
        this.products.set(data);
        this.isLoading.set(false);
      })
  }

  removeProduct(id: number | undefined): void {
    if (!id) return;

    this.isLoading.set(true);

    this.productService.deleteProduct(id)
      .pipe(
        catchError(_err => {
          this.isLoading.set(false);
          return of(this.products);
        })
      )
      .subscribe(() => {
        this.products.update(prevProducts =>
          prevProducts.filter(product => product.id !== id)
        );
        this.isLoading.set(false);
      });
  }
}