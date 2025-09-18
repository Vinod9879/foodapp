import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Menu } from './Components/menu/menu';
import { Login } from './Components/login/login';
import { AddFoodItem } from './Components/add-food-item/add-food-item';
import { EditFoodItem } from './Components/edit-food-item/edit-food-item';
import { ErrorPage } from './Components/error-page/error-page';

const routes: Routes = [
  { path: '', redirectTo: 'menu', pathMatch: 'full' },
  { path: 'menu', component: Menu },
  { path: 'login', component: Login },
  { path: 'add-item', component: AddFoodItem },
  { path: 'edit-item/:id', component: EditFoodItem },
  { path: '**', component: ErrorPage}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
