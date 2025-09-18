import { Component, OnInit } from '@angular/core';
import { FoodItem } from '../../Models/food-item';
import { FoodCourt } from '../../Services/food-court';
import { Auth } from '../../Services/auth';

@Component({
  selector: 'app-menu',
  standalone: false,
  templateUrl: './menu.html',
  styleUrl: './menu.css'
})
export class Menu implements OnInit{
foodItems: FoodItem[] = [];
  isLoggedIn: boolean = false;

  constructor(private foodCourtService: FoodCourt, private authService: Auth) { }

  ngOnInit(): void {
    this.isLoggedIn = this.authService.isLoggedIn();
    this.loadFoodItems();
  }

  loadFoodItems(): void {
    this.foodCourtService.getAllFoodItems().subscribe(
      data => {
        this.foodItems = data;
      },
      error => {
        console.error('Error fetching food items:', error);
      }
    );
  }

  deleteItem(id: number): void {
    if (confirm('Are you sure you want to delete this item?')) {
      this.foodCourtService.deleteFoodItem(id).subscribe(
        () => {
          this.loadFoodItems(); // Refresh the list
        },
        error => {
          console.error('Error deleting item:', error);
        }
      );
    }
  }
}
