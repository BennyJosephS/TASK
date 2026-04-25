import { FormsModule } from '@angular/forms';
import { Taskservices } from './../../Services/taskservices';
import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-task-form',
  imports: [FormsModule],
  templateUrl: './task-form.html',
  styleUrl: './task-form.css',
})
export class TaskForm {
 title = '';
  description = '';

  @Output() taskCreated = new EventEmitter<void>();

  constructor(private taskService: Taskservices) {}

  createTask() {
    this.taskService.createTask({
      title: this.title,
      description: this.description
    }).subscribe(() => {
      this.title = '';
      this.description = '';
      this.taskCreated.emit(); 
    });
  }
}
