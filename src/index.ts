import { InMemoryTaskRepository } from './infrastructure/repositories/InMemoryTaskRepository';
import { CreateTaskUseCase } from './usecases/CreateTaskUseCase';
import { StartTaskUseCase } from './usecases/StartTaskUseCase';
import { CompleteTaskUseCase } from './usecases/CompleteTaskUseCase';

const repo = new InMemoryTaskRepository();
const createTask = new CreateTaskUseCase(repo);
const startTask = new StartTaskUseCase(repo);
const completeTask = new CompleteTaskUseCase(repo);

const task = createTask.execute('Belajar Clean Architecture');
console.log('Created:', task);

startTask.execute(task.id);
completeTask.execute(task.id);

console.log('Final:', repo.findById(task.id));