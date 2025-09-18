import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';


import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Navbar } from './Components/navbar/navbar';
import { Login } from './Components/login/login';
import { Menu } from './Components/menu/menu';
import { AddFoodItem } from './Components/add-food-item/add-food-item';
import { EditFoodItem } from './Components/edit-food-item/edit-food-item';
import { ErrorPage } from './Components/error-page/error-page';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

@NgModule({
  declarations: [
    App,
    Navbar,
    Login,
    Menu,
    AddFoodItem,
    EditFoodItem,
    ErrorPage
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    FormsModule
  ],
  providers: [
    provideBrowserGlobalErrorListeners()
  ],
  bootstrap: [App]
})
export class AppModule { }
