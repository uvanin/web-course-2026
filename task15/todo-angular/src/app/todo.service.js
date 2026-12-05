import { InjectionToken } from '@angular/core';

export const TODO_SERVICE = new InjectionToken('TODO_SERVICE');

export function createTodoService() {
  let todos = [
    { id: 1, title: 'Выучить Angular', done: false },
    { id: 2, title: 'Сделать лабораторную', done: true }
  ];
  let nextId = 3;

  return {
    getTodos: () => todos,
    addTodo: (title) => {
      const trimmed = (title || '').trim();
      if (!trimmed) return;
      todos.push({ id: nextId++, title: trimmed, done: false });
    },
    toggleTodo: (id) => {
      const todo = todos.find(t => t.id === id);
      if (todo) todo.done = !todo.done;
    },
    removeTodo: (id) => {
      const idx = todos.findIndex(t => t.id === id);
      if (idx !== -1) todos.splice(idx, 1);
    }
  };
}