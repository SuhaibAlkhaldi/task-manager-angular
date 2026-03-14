import { Injectable } from '@angular/core';
import { task } from '../backend-dtos/task';

@Injectable({ providedIn: 'root' })
export class TaskService {
  private readonly STORAGE_KEY = 'my_local_tasks';

  getTasks(): task[] {
    const data = localStorage.getItem(this.STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  }

  getTaskById(id: number): task | undefined {
    return this.getTasks().find(t => t.id === id);
  }

  saveTask(task: task): void {
    const tasks = this.getTasks();
    const index = tasks.findIndex(t => t.id === task.id);

    if (index > -1) {
    task.createdAt = tasks[index].createdAt; 
    tasks[index] = task;
    } else {
      // CREATE logic
      task.id = Date.now() // Simulate a DB ID
      task.createdAt = new Date().toISOString();
      tasks.push(task);
    }
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(tasks));
  }

  deleteTask(id: number): void {
    const tasks = this.getTasks().filter(t => t.id !== id);
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(tasks));
  }
}