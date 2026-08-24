"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InMemoryTaskRepository = void 0;
class InMemoryTaskRepository {
    constructor() {
        this.tasks = new Map();
    }
    save(task) {
        this.tasks.set(task.id, task);
        return task;
    }
    findById(id) {
        return this.tasks.get(id) || null;
    }
    findAll() {
        return Array.from(this.tasks.values());
    }
}
exports.InMemoryTaskRepository = InMemoryTaskRepository;
