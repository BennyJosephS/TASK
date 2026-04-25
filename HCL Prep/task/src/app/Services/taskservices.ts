import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Task } from '../Task';

@Injectable({
  providedIn: 'root',
})
export class Taskservices {
  
  baseUrl = 'https://localhost:5001/api/tasks';

  constructor(private http: HttpClient) {}

  getTasks() {
    return this.http.get<Task[]>(this.baseUrl);
  }

  createTask(data: any) {
    return this.http.post<Task>(this.baseUrl, data);
  }

  updateTask(id: number, data: any) {
    return this.http.put<Task>(`${this.baseUrl}/${id}`, data);
  }

  deleteTask(id: number) {
    return this.http.delete(`${this.baseUrl}/${id}`);
  }
}
