import { randomUUID } from 'crypto';
import { Task } from '../domain/entities/Task';
import { TaskRepository } from '../domain/repositories/TaskRepository';

export class TaskService {
  private taskRepository: TaskRepository;

  constructor(taskRepository: TaskRepository) {
    this.taskRepository = taskRepository;
  }

  createTask(title: string): Task {
    const task = new Task(randomUUID(), title);
    return this.taskRepository.save(task);
  }

  startTask(id: string): Task {
    const task = this.taskRepository.findById(id);
    if (!task) throw new Error('Task tidak ditemukan');
    task.start();
    return this.taskRepository.save(task);
  }

  completeTask(id: string): Task {
    const task = this.taskRepository.findById(id);
    if (!task) throw new Error('Task tidak ditemukan');
    task.complete();
    return this.taskRepository.save(task);
  }
}