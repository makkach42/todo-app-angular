import { Component, OnInit, inject, signal, Injectable } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ModalAdd } from './modal-add/modal-add';
import { Api } from './api'
import { showToast } from './toast';
import { ModalState } from './modal-state';


@Component({
  imports: [RouterOutlet, ModalAdd],
  selector: 'app-root',
  // styleUrl: './app.css',
  templateUrl: './app.html',
})

// let loadAdd = signal(false)
// export const setLoadAdd = (val: boolean) => loadAdd.set(val);

export class App implements OnInit{
  protected modal = inject(ModalState);
  protected readonly title = signal('app');
  private api = inject(Api);
  tasks = signal<{ id: string; the_task: string; done: boolean }[]>([]);

loadTasks() {
  // this.api.customFetch<{ id: string; the_task: string; done: boolean }[]>('/todos/')
  //   .subscribe({
  //     next: data => this.tasks.set(data),
  //     error: err => showToast(err),
  //   });
    this.tasks.set([
    { id: '1', the_task: 'Buy milk', done: false },
    { id: '2', the_task: 'Learn Angular', done: true },
  ]);
}

  ngOnInit() {
    this.loadTasks();
  }
}
