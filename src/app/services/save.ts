import { effect, Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class SaveService {
  private saveKey = 'weather.save'
  private saveIdSignal = signal<number[]>(this.loadSaveIds());

  saveIds = this.saveIdSignal.asReadonly();

  constructor() {
    effect(() => {
      try {
        localStorage.setItem(this.saveKey, JSON.stringify(this.saveIds()));
      }catch(error) {
        console.log(error);
      }

    });
  }

  toggle(id: number): void {
    this.saveIdSignal.update((currentIds) =>
      currentIds.includes(id) ? currentIds.filter((existingId) =>
        existingId !== id) : [...currentIds, id],
    );
  }

  isSaved(id: number): boolean {
    return this.saveIdSignal().includes(id);
  }

  loadSaveIds(): number[] {
    const savedIds = localStorage.getItem(this.saveKey);
    if (!savedIds) {
      return [];
    }
    const parsedSaveIds = JSON.parse(savedIds);
    if(!Array.isArray(parsedSaveIds)) {
      return [];
    }
    return parsedSaveIds.filter((saveId) => typeof saveId == 'number');
  }

}
