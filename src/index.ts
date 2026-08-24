import { InMemoryTaskRepository } from './infrastructure/repositories/InMemoryTaskRepository';
import { CreateTaskUseCase } from './application/usecases/CreateTaskUseCase';
import { StartTaskUseCase } from './application/usecases/StartTaskUseCase';
import { CompleteTaskUseCase } from './application/usecases/CompleteTaskUseCase';

const repo = new InMemoryTaskRepository();
const createTask = new CreateTaskUseCase(repo);
const startTask = new StartTaskUseCase(repo);
const completeTask = new CompleteTaskUseCase(repo);

const task = createTask.execute('Belajar DDD + Clean Architecture');
console.log('Created:', task);

startTask.execute(task.id);
completeTask.execute(task.id);

console.log('Final:', repo.findById(task.id));