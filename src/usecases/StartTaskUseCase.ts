import { Task } from '../entities/Task';
import { TaskRepository } from '../interfaces/repositories/TaskRepository';

export class StartTaskUseCase {
  constructor(private taskRepository: TaskRepository) {}

  execute(id: string): Task {
    const task = this.taskRepository.findById(id);
    if (!task) throw new Error('Task tidak ditemukan');
    task.start();
    return this.taskRepository.save(task);
  }
}