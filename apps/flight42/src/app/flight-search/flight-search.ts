import { Component, signal } from '@angular/core';
import { form, FormField, FormRoot } from '@angular/forms/signals';
import { Flight, initialFlightFilter } from '../model/flight';

@Component({
  imports: [FormField, FormRoot],
  selector: 'app-flight-search',
  styleUrl: './flight-search.scss',
  templateUrl: './flight-search.html',
})
export class FlightSearch {
  private readonly searchModel = signal({
    from: 'Hamburg',
    to: 'Graz'
  });
  private readonly searchForm = form(
    this.searchModel,
    { submission: { action: async () => this.search() }}
  );

  private search(): void {
    console.log(this.searchForm().value());
  }
}
