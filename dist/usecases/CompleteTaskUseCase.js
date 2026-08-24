"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CompleteTaskUseCase = void 0;
class CompleteTaskUseCase {
    constructor(taskRepository) {
        this.taskRepository = taskRepository;
    }
    execute(id) {
        const task = this.taskRepository.findById(id);
        if (!task)
            throw new Error('Task tidak ditemukan');
        task.complete();
        return this.taskRepository.save(task);
    }
}
exports.CompleteTaskUseCase = CompleteTaskUseCase;
