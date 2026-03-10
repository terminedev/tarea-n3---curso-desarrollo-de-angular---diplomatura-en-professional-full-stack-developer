import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';

export interface Product {
  id?: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
}

@Injectable({
  providedIn: 'root',
})
export class ProductsService {
  private API = 'https://fakestoreapi.com/products';

  constructor(private http: HttpClient) { }

  getProducts(): Observable<Product[]> {
    return this.http.get<Product[]>(this.API).pipe(
      catchError(error => {
        console.error('Error al obtener productos:', error);
        return throwError(() => new Error('No se pudieron cargar los productos.'));
      })
    );
  }

  addProduct(newProduct: Product): Observable<Product> {
    return this.http.post<Product>(this.API, newProduct).pipe(
      catchError(error => {
        console.error('Error al añadir producto:', error);
        return throwError(() => error);
      })
    );
  }

  deleteProduct(id: number): Observable<any> {
    return this.http.delete<any>(`${this.API}/${id}`).pipe(
      catchError(error => {
        console.error('Error al eliminar producto:', error);
        return throwError(() => new Error(`Error al eliminar el producto con ID ${id}`));
      })
    );
  }
}