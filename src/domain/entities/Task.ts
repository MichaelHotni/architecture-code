import { TaskStatus } from '../valueObjects/TaskStatus';

export class Task {
  public readonly id: string;
  public title: string;
  public status: TaskStatus;

  constructor(id: string, title: string) {
    if (!title || title.trim() === '') {
      throw new Error('Judul task tidak boleh kosong');
    }
    this.id = id;
    this.title = title;
    this.status = TaskStatus.PENDING;
  }

  // Business logic tetap ada di dalam entity -- prinsip DDD
  start(): void {
    if (this.status !== TaskStatus.PENDING) {
      throw new Error('Task hanya bisa di-start dari status PENDING');
    }
    this.status = TaskStatus.IN_PROGRESS;
  }

  complete(): void {
    if (this.status !== TaskStatus.IN_PROGRESS) {
      throw new Error('Task hanya bisa diselesaikan jika sedang IN_PROGRESS');
    }
    this.status = TaskStatus.DONE;
  }
}