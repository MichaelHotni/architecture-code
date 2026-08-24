"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TaskService = void 0;
const crypto_1 = require("crypto");
const Task_1 = require("../domain/entities/Task");
class TaskService {
    constructor(taskRepository) {
        this.taskRepository = taskRepository;
    }
    createTask(title) {
        const task = new Task_1.Task((0, crypto_1.randomUUID)(), title);
        return this.taskRepository.save(task);
    }
    startTask(id) {
        const task = this.taskRepository.findById(id);
        if (!task)
            throw new Error('Task tidak ditemukan');
        task.start();
        return this.taskRepository.save(task);
    }
    completeTask(id) {
        const task = this.taskRepository.findById(id);
        if (!task)
            throw new Error('Task tidak ditemukan');
        task.complete();
        return this.taskRepository.save(task);
    }
}
exports.TaskService = TaskService;
