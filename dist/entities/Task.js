"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Task = exports.TaskStatus = void 0;
var TaskStatus;
(function (TaskStatus) {
    TaskStatus["PENDING"] = "PENDING";
    TaskStatus["IN_PROGRESS"] = "IN_PROGRESS";
    TaskStatus["DONE"] = "DONE";
})(TaskStatus || (exports.TaskStatus = TaskStatus = {}));
class Task {
    constructor(id, title) {
        if (!title || title.trim() === '') {
            throw new Error('Judul task tidak boleh kosong');
        }
        this.id = id;
        this.title = title;
        this.status = TaskStatus.PENDING;
    }
    start() {
        if (this.status !== TaskStatus.PENDING) {
            throw new Error('Task hanya bisa di-start dari status PENDING');
        }
        this.status = TaskStatus.IN_PROGRESS;
    }
    complete() {
        if (this.status !== TaskStatus.IN_PROGRESS) {
            throw new Error('Task hanya bisa diselesaikan jika sedang IN_PROGRESS');
        }
        this.status = TaskStatus.DONE;
    }
}
exports.Task = Task;
