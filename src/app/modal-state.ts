import { signal, Injectable } from '@angular/core'


@Injectable({ providedIn: 'root' })
export class ModalState {
  readonly loadAdd = signal(false);

  setLoadAdd(val: boolean) {
    this.loadAdd.set(val);
  }
}