import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  // imports: [RouterOutlet],
  selector: 'app-root',
  // styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  count = signal(0)
  increment() {
    this.count.update(value => value + 1)
  } 
  protected readonly title = signal('app');
}
