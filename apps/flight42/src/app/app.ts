import { Component, signal } from '@angular/core';
import { Headerbar } from './headerbar/headerbar';
import { Sidebar } from './sidebar/sidebar';
import { FlightSearch } from './flight-search/flight-search';

@Component({
  selector: 'app-root',
  imports: [
    Headerbar, Sidebar,
    FlightSearch
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  private readonly title = signal('Hello World!');

  private changeTitle(): void {
    this.title.set('Hello Angular!');
  }
}
