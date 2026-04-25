import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Dashboard } from "./Components/dashboard/dashboard";
import { Login } from "./Components/login/login";
import { Register } from "./Components/register/register";
import { TaskForm } from "./Components/task-form/task-form";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Dashboard, Login, Register, TaskForm],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('task');
}
