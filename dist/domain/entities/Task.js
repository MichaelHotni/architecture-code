"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Task = void 0;
const TaskStatus_1 = require("../valueObjects/TaskStatus");
class Task {
    constructor(id, title) {
        if (!title || title.trim() === '') {
            throw new Error('Judul task tidak boleh kosong');
        }
        this.id = id;
        this.title = title;
        this.status = TaskStatus_1.TaskStatus.PENDING;
    }
    // Business logic tetap ada di dalam entity -- prinsip DDD
    start() {
        if (this.status !== TaskStatus_1.TaskStatus.PENDING) {
            throw new Error('Task hanya bisa di-start dari status PENDING');
        }
        this.status = TaskStatus_1.TaskStatus.IN_PROGRESS;
    }
    complete() {
        if (this.status !== TaskStatus_1.TaskStatus.IN_PROGRESS) {
            throw new Error('Task hanya bisa diselesaikan jika sedang IN_PROGRESS');
        }
        this.status = TaskStatus_1.TaskStatus.DONE;
    }
}
exports.Task = Task;
