import { Task } from '../../domain/entities/Task';
import { TaskRepository } from '../../domain/repositories/TaskRepository';

export class InMemoryTaskRepository implements TaskRepository {
  private tasks: Map<string, Task> = new Map();

  save(task: Task): Task {
    this.tasks.set(task.id, task);
    return task;
  }

  findById(id: string): Task | null {
    return this.tasks.get(id) || null;
  }

  findAll(): Task[] {
    return Array.from(this.tasks.values());
  }
}