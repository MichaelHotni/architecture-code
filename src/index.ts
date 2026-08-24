import { InMemoryTaskRepository } from './infrastructure/repositories/InMemoryTaskRepository';
import { TaskService } from './application/TaskService';

const repo = new InMemoryTaskRepository();
const service = new TaskService(repo);

const task = service.createTask('Belajar DDD');
console.log('Created:', task);

service.startTask(task.id);
service.completeTask(task.id);

console.log('Final:', repo.findById(task.id));