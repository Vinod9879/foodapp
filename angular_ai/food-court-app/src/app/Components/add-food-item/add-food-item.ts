import { Component } from '@angular/core';
import { FoodCourt } from '../../Services/food-court';
import { Router } from '@angular/router';
import { FoodItem } from '../../Models/food-item';

@Component({
  selector: 'app-add-food-item',
  standalone: false,
  templateUrl: './add-food-item.html',
  styleUrl: './add-food-item.css'
})
export class AddFoodItem {
 foodItem: FoodItem = { id: 0, name: '', price: 0, description: '', category: '' };

  constructor(private foodCourtService: FoodCourt, private router: Router) { }

  onAddItemSubmit(): void {
    this.foodCourtService.addFoodItem(this.foodItem).subscribe(
      () => {
        this.router.navigate(['/menu']);
      },
      error => {
        console.error('Error adding food item:', error);
      }
    );
  }
}
