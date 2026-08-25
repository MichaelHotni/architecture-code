# Eksplorasi Arsitektur Kode: DDD vs Clean Architecture vs Gabungan

Eksplorasi tiga pendekatan arsitektur kode — **Domain-Driven Design (DDD)**, **Clean Architecture**, dan **gabungan keduanya** menggunakan studi kasus yang sama: **Task Management** (`create`, `start`, `complete`) dengan Node.js + TypeScript. Setiap pendekatan diimplementasikan di branch terpisah agar bisa dibandingkan langsung.

| Branch | Pendekatan |
|---|---|
| [`ddd`](../../tree/ddd) | Domain-Driven Design |
| [`clean-architecture`](../../tree/clean-architecture) | Clean Architecture |
| [`ddd-clean-architecture`](../../tree/ddd-clean-architecture) | Gabungan DDD + Clean Architecture |

Ringkasan lengkap & pembahasan detail ada di [PDF resume](./Perbandingan_Arsitektur_DDD_CleanArchitecture.pdf).

---

## 1. Domain-Driven Design (DDD)

Fokus pada **pemodelan domain bisnis** — business rule dijaga langsung di dalam entity, bukan tersebar di banyak tempat.

```
src/
  domain/       -> entities, valueObjects, repositories (interface)
  infrastructure/ -> implementasi repository
  application/  -> TaskService (semua aksi digabung 1 file)
```

```typescript
start(): void {
  if (this.status !== TaskStatus.PENDING) {
    throw new Error('Task hanya bisa di-start dari status PENDING');
  }
  this.status = TaskStatus.IN_PROGRESS;
}
```

**Kelebihan:** aturan bisnis sulit dilanggar, kode mudah dipahami sesuai bahasa bisnis.
**Kekurangan:** struktur folder tidak diatur ketat, butuh pemahaman domain yang dalam.

---

## 2. Clean Architecture

Fokus pada **struktur & arah dependency** — lapisan luar boleh bergantung ke lapisan dalam, tidak sebaliknya (Dependency Rule).

```
src/
  entities/     -> business object murni
  usecases/     -> 1 class per 1 aksi (CreateTaskUseCase, dst)
  interfaces/   -> repository interface
  infrastructure/ -> implementasi teknis
```

```typescript
export class CreateTaskUseCase {
  constructor(private taskRepository: TaskRepository) {}
  execute(title: string): Task {
    const task = new Task(randomUUID(), title);
    return this.taskRepository.save(task);
  }
}
```

**Kelebihan:** struktur konsisten & mudah diikuti tim besar, gampang ganti detail teknis.
**Kekurangan:** lebih banyak file/boilerplate, domain modeling kurang digali.

---

## 3. DDD + Clean Architecture (Gabungan)

**DDD** untuk memodelkan domain, **Clean Architecture** untuk struktur layer & dependency. Kombinasi paling umum dipakai di proyek nyata.

```
src/
  domain/         -> entities, valueObjects, repositories
  application/usecases/ -> 1 class per 1 aksi
  infrastructure/ -> implementasi teknis
```

**Kelebihan:** domain solid + struktur rapi, skalabel untuk business logic kompleks.
**Kekurangan:** paling kompleks, kurva belajar lebih tinggi.

---

## Perbandingan Ringkas

| Aspek | DDD | Clean Architecture | Gabungan |
|---|---|---|---|
| Fokus | Domain bisnis | Struktur & dependency | Domain + struktur |
| Kompleksitas | Sedang | Sedang–Tinggi | Tinggi |
| Cocok untuk | Domain bisnis kompleks | Tim besar, butuh konsistensi | Proyek jangka panjang, logic kompleks |

## Bukti Business Rule Terjaga

Ketiga branch diuji dengan memanggil `completeTask` tanpa `startTask` dulu — hasilnya **konsisten**, semua menolak dengan error:
```
Error: Task hanya bisa diselesaikan jika sedang IN_PROGRESS
```
Ini membuktikan business rule tetap terjaga di ketiga pendekatan, meski struktur kodenya beda.

## Kesimpulan

- **DDD murni** → domain bisnis kompleks, butuh kolaborasi dekat dengan domain expert.
- **Clean Architecture murni** → butuh struktur konsisten, business logic relatif simpel.
- **Gabungan** → proyek jangka panjang dengan business logic kompleks. Paling relevan dengan tech stack TypeScript + Golang yang dipakai di tempat magang.

## Cara Menjalankan

```bash
git checkout <nama-branch>   # ddd / clean-architecture / ddd-clean-architecture
npm install
npm run start
```
