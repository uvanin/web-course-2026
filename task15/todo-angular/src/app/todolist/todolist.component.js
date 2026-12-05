import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TODO_SERVICE } from '../todo.service';

@Component({
  selector: 'app-todolist',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './todolist.component.html',
  styleUrls: ['./todolist.component.css']
})
export class TodoListComponent {
  todoService = inject(TODO_SERVICE);
  newTitle = '';
  
  filterMode = 'all'; 

  setFilter(mode) {
    this.filterMode = mode;
  }

  get filteredTodos() {
    const todos = this.todoService.getTodos();
    if (this.filterMode === 'active') {
      return todos.filter(t => !t.done);
    }
    if (this.filterMode === 'completed') {
      return todos.filter(t => t.done);
    }
    return todos; 
  }

  add() {
    this.todoService.addTodo(this.newTitle);
    this.newTitle = '';
  }

  toggle(id) {
    this.todoService.toggleTodo(id);
  }

  remove(id) {
    this.todoService.removeTodo(id);
  }
}