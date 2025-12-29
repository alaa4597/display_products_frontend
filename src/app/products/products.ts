import { CommonModule } from '@angular/common';
import { HttpClient} from '@angular/common/http';
  import { Component, OnInit } from '@angular/core';
  import { FormsModule } from '@angular/forms';

  interface Product {
    _id: string;
    name: string;
    description: string;
    price: number;
    category: string;
    imageUrl: string;
    inStock: boolean;
  }

  interface ApiResponse {
    success: boolean;
    message: string;
    data: Product[] | Product; 
  }

  @Component({
    selector: 'app-products',
    imports: [CommonModule,FormsModule],
    templateUrl: './products.html',
    styleUrl: './products.css',
  })


  export class Products implements OnInit{
    products: Product[] = [];
    loading: boolean = true;
    error: string = '';
    apiUrl='http://localhost:3000/api/products'

    constructor(private http: HttpClient) {}

    ngOnInit(): void {
      this.fetchProducts();
    }

    fetchProducts(): void {
      this.http.get<ApiResponse>(this.apiUrl).subscribe({
          next: (res) => {
          if (res.success && Array.isArray(res.data)) {
              this.products = res.data as Product[];
            } else {
              this.error = 'No products found.';
            }
            this.loading = false;
          },
          error: (err) => {
            this.error = 'Failed to load products. Please try again later.';
            this.loading = false;
            console.error('Error fetching products:', err);
          }
        });
    }
  }

