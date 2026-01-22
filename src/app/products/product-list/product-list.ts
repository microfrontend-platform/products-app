import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="container">
      <h2>Məhsullar Siyahısı</h2>
      <div class="product-grid">
        <div class="product-card" *ngFor="let product of products">
          <h3>{{product.name}}</h3>
          <p class="price">Qiymət: {{product.price}} AZN</p>
          <p>{{product.description}}</p>
          <button class="btn">Səbətə əlavə et</button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .container {
      padding: 20px;
      background-color: #f0f8ff;
      min-height: 100vh;
    }
    h2 {
      color: #2c3e50;
      margin-bottom: 20px;
      font-size: 28px;
    }
    .product-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
      gap: 20px;
    }
    .product-card {
      background: white;
      padding: 20px;
      border-radius: 12px;
      box-shadow: 0 4px 6px rgba(0,0,0,0.1);
      transition: transform 0.2s;
    }
    .product-card:hover {
      transform: translateY(-5px);
      box-shadow: 0 6px 12px rgba(0,0,0,0.15);
    }
    .product-card h3 {
      color: #3498db;
      margin-bottom: 10px;
      font-size: 20px;
    }
    .price {
      color: #27ae60;
      font-weight: bold;
      font-size: 18px;
      margin: 10px 0;
    }
    .btn {
      background: #3498db;
      color: white;
      border: none;
      padding: 10px 20px;
      border-radius: 6px;
      cursor: pointer;
      margin-top: 10px;
      width: 100%;
    }
    .btn:hover {
      background: #2980b9;
    }
  `]
})
export class ProductListComponent {
  products = [
    { name: 'Laptop HP', price: 1500, description: 'Güclü iş kompüteri, Intel i7' },
    { name: 'iPhone 15', price: 2800, description: 'Ən yeni smart telefon' },
    { name: 'iPad Pro', price: 1200, description: 'Portativ planşet, 12.9 inch' },
    { name: 'AirPods Pro', price: 450, description: 'Simsiz qulaqlıqlar' },
    { name: 'Apple Watch', price: 650, description: 'Smart saat, fitness tracker' },
    { name: 'MacBook Pro', price: 3500, description: 'Professional laptop, M3 chip' }
  ];
}