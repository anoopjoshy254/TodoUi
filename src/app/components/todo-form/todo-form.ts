import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-todo-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './todo-form.html',
  styleUrl: './todo-form.css'
})
export class TodoFormComponent {
  @Output() add = new EventEmitter<string>();
  title = '';

  addTodo() {
    if (this.title.trim()) {
      this.add.emit(this.title.trim());
      this.title = '';
    }
  }

  onSubmit(): void {
    this.addTodo();
  }
}
