import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FoodItem } from '../../Models/food-item';
import { FoodCourt } from '../../Services/food-court';

@Component({
  selector: 'app-edit-food-item',
  standalone: false,
  templateUrl: './edit-food-item.html',
  styleUrl: './edit-food-item.css'
})
export class EditFoodItem implements OnInit {
foodItem: FoodItem | null = null;
  itemId: number = 0;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private foodCourtService: FoodCourt
  ) { }

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      this.itemId = +params['id'];
      if (this.itemId) {
        this.foodCourtService.getFoodItemById(this.itemId).subscribe(
          data => {
            this.foodItem = data;
          },
          error => {
            console.error('Error fetching food item:', error);
            this.foodItem = null;
          }
        );
      }
    });
  }

  onEditItemSubmit(): void {
    if (this.foodItem) {
      this.foodCourtService.updateFoodItem(this.itemId, this.foodItem).subscribe(
        () => {
          this.router.navigate(['/menu']);
        },
        error => {
          console.error('Error updating food item:', error);
        }
      );
    }
  }
}
