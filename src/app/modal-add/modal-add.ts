import { Component, signal, inject } from '@angular/core';
import { ModalState } from '../modal-state'

@Component({
  imports: [],
  selector: 'modal-add',
  styleUrl: './modal-add.css',
  templateUrl: './modal-add.html',
})

export class ModalAdd {
  input = signal("")
  protected modal = inject(ModalState);
  setInput(event: Event) {
    this.input.set((event.target as HTMLInputElement).value);
  }
  onSubmit(event: Event) {
    event.preventDefault();
    console.log(this.input.toString());
  }
  onCancel() {
    this.modal.setLoadAdd(false);
  }
}
