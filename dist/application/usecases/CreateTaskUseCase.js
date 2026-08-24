"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreateTaskUseCase = void 0;
const crypto_1 = require("crypto");
const Task_1 = require("../../domain/entities/Task");
class CreateTaskUseCase {
    constructor(taskRepository) {
        this.taskRepository = taskRepository;
    }
    execute(title) {
        const task = new Task_1.Task((0, crypto_1.randomUUID)(), title);
        return this.taskRepository.save(task);
    }
}
exports.CreateTaskUseCase = CreateTaskUseCase;
