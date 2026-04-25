import { TaskForm } from './../task-form/task-form';
import { Component } from '@angular/core';
import { Taskservices } from '../../Services/taskservices';
import { Task } from '../../Task';

@Component({
  selector: 'app-dashboard',
  imports: [TaskForm],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {
logout() {
throw new Error('Method not implemented.');
}
tasks: Task[] = [];

constructor(private taskService: Taskservices) {}

ngOnInit() {
  this.loadTasks();
}

loadTasks() {
  this.taskService.getTasks().subscribe(res => {
    this.tasks = res;
  });
}

delete(id: number) {
  this.taskService.deleteTask(id).subscribe(() => {
    this.loadTasks();
  });
}
toggle(task: any) {
  this.taskService.updateTask(task.id, {
    title: task.title,
    description: task.description,
    isCompleted: !task.isCompleted
  }).subscribe(() => {
    this.loadTasks();
  });
}

}
