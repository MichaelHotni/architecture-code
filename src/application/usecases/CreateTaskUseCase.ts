import { randomUUID } from 'crypto';
import { Task } from '../../domain/entities/Task';
import { TaskRepository } from '../../domain/repositories/TaskRepository';

export class CreateTaskUseCase {
  constructor(private taskRepository: TaskRepository) {}

  execute(title: string): Task {
    const task = new Task(randomUUID(), title);
    return this.taskRepository.save(task);
  }
}