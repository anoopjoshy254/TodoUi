import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Todo, TodoService } from '../../core/services/todo.service';
import { TodoFormComponent } from '../../components/todo-form/todo-form';
import { TodoItemComponent } from '../../components/todo-item/todo-item';
import { NavbarComponent } from '../../components/navbar/navbar';

@Component({
  selector: 'app-todos',
  standalone: true,
  imports: [CommonModule, NavbarComponent, TodoFormComponent, TodoItemComponent],
  templateUrl: './todos.html',
  styleUrl: './todos.css'
})
export class TodosComponent implements OnInit {
  todos: Todo[] = [];

  constructor(private todoService: TodoService) {}

  ngOnInit(): void {
    this.loadTodos();
  }

  loadTodos(): void {
    this.todoService.getTodos().subscribe({
      next: (todos) => (this.todos = todos),
      error: (err) => console.error('Failed to load todos', err)
    });
  }

  addTodo(title: string): void {
    this.todoService.createTodo(title).subscribe({
      next: (todo) => this.todos.push(todo),
      error: (err) => console.error('Failed to add todo', err)
    });
  }

  toggleTodo(todo: Todo): void {
    this.todoService.toggleTodo(todo.id).subscribe({
      next: (updatedTodo) => {
        const index = this.todos.findIndex(t => t.id === updatedTodo.id);
        if (index !== -1) {
          this.todos[index] = updatedTodo;
        }
      },
      error: (err) => console.error('Failed to toggle todo', err)
    });
  }

  deleteTodo(todo: Todo): void {
    this.todoService.deleteTodo(todo.id).subscribe({
      next: () => {
        this.todos = this.todos.filter(t => t.id !== todo.id);
      },
      error: (err) => console.error('Failed to delete todo', err)
    });
  }
}
