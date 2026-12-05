import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app.component';
import { TODO_SERVICE, createTodoService } from './app/todo.service';

bootstrapApplication(AppComponent, {
  providers: [
    { provide: TODO_SERVICE, useFactory: createTodoService }
  ]
}).catch(err => console.error(err));