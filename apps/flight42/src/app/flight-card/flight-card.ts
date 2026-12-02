import { Component, input, model } from '@angular/core';
import { Flight, initialFlight } from '../model/flight';
import { DatePipe } from '@angular/common';

@Component({
  imports: [
    DatePipe
  ],
  selector: 'app-flight-card',
  template: `
    <div
      [class.selected]="selected()"
      class="card"
    >
      <div class="card-header">
        <h2 class="card-title">
          {{ item().from }} - {{ item().to }}
        </h2>
        <ng-content select=".sub-headline" />
      </div>

      <div class="card-body">
        <p>Flight No: {{ item().id }}</p>
        <p>Date: {{ item().date | date:'dd.MM.yyyy HH:mm' }}</p>
        <ng-content />
        <div class="form-group">
          <button
            (click)="toggleSelection()"
            class="btn btn-default"
          >
            {{ selected() ? 'Remove' : 'Select' }}
          </button>
        </div>
      </div>
    </div>
  `
})
export class FlightCard {
  readonly item = input.required<Flight>();
  readonly selected = model(false);

  toggleSelection(): void {
    this.selected.update(curr => !curr);
  }
}
