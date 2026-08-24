import { randomUUID } from 'crypto';
import { Task } from '../entities/Task';
import { TaskRepository } from '../interfaces/repositories/TaskRepository';

export class CreateTaskUseCase {
  constructor(private taskRepository: TaskRepository) {}

  execute(title: string): Task {
    const task = new Task(randomUUID(), title);
    return this.taskRepository.save(task);
  }
}