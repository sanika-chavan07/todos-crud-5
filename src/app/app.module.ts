import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

import { MatSnackBarModule } from '@angular/material/snack-bar';
import { MatButtonModule } from '@angular/material/button';
import { FormsModule } from '@angular/forms';
import{MatIconModule} from '@angular/material/icon';
import {MatDialogModule} from '@angular/material/dialog';
import {MatCardModule} from '@angular/material/card';
import { TodoFormComponent } from './todo-form/todo-form.component';
import { TodoDashboardComponent } from './todo-dashboard/todo-dashboard.component';
import { TodoListComponent } from './todo-list/todo-list.component';
import { SnackBarService } from './shared/serivce/sanckBar.service';




@NgModule({
  declarations: [
    AppComponent,
    TodoFormComponent,
    TodoDashboardComponent,
    TodoListComponent,
    
  
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    MatSnackBarModule,
    MatButtonModule,
    FormsModule,
    MatIconModule,
    MatDialogModule,
    MatCardModule
   
   
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }