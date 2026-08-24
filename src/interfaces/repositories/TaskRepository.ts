import { Task } from '../../entities/Task';

export interface TaskRepository {
  save(task: Task): Task;
  findById(id: string): Task | null;
  findAll(): Task[];
}