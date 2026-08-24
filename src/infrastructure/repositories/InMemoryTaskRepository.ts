import { Task } from '../../entities/Task';
import { TaskRepository } from '../../interfaces/repositories/TaskRepository';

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