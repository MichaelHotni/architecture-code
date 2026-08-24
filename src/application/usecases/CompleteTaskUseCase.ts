import { Task } from '../../domain/entities/Task';
import { TaskRepository } from '../../domain/repositories/TaskRepository';

export class CompleteTaskUseCase {
  constructor(private taskRepository: TaskRepository) {}

  execute(id: string): Task {
    const task = this.taskRepository.findById(id);
    if (!task) throw new Error('Task tidak ditemukan');
    task.complete();
    return this.taskRepository.save(task);
  }
}