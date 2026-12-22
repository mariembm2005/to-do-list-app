import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-root',
  imports: [FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  public items: string[] = [];
  public newTask = "";
  public addToList() {
    if (this.newTask == "") {
    }
    else {
      this.items.push(this.newTask);
      this.newTask = "";

    }
  }
  public deleteTask(index: any) {
    this.items.splice(index, 1);
  }

}
