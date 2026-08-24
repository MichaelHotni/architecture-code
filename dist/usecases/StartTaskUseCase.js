"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.StartTaskUseCase = void 0;
class StartTaskUseCase {
    constructor(taskRepository) {
        this.taskRepository = taskRepository;
    }
    execute(id) {
        const task = this.taskRepository.findById(id);
        if (!task)
            throw new Error('Task tidak ditemukan');
        task.start();
        return this.taskRepository.save(task);
    }
}
exports.StartTaskUseCase = StartTaskUseCase;
