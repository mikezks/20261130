import { JsonPipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { FormField, FormRoot, form } from '@angular/forms/signals';
import { FlightCard } from '../flight-card/flight-card';
import { FlightFilter } from '../model/flight';
import { StatusFilterPipe } from '../shared/pipes/status-filter-pipe';
import { FlightService } from './flight-service';

@Component({
  selector: 'app-flight-search',
  imports: [
    JsonPipe,
    FormField, FormRoot,
    StatusFilterPipe,
    FlightCard
  ],
  templateUrl: './flight-search.html',
  styleUrl: './flight-search.scss',
})
export class FlightSearch {
  protected readonly filterModel = signal({ onlyDelayed: false });
  protected readonly filterForm = form(this.filterModel);
  protected readonly searchModel = signal({ from: 'Hamburg', to: 'Graz' });
  protected readonly searchForm = form(this.searchModel, {
    submission: { action: async () => this.search() },
  });
  private readonly basket = signal<Record<number, boolean>>({
    2: true,
    5: true
  });
  protected readonly query = signal<FlightFilter | undefined>(undefined);
  private readonly flightService = inject(FlightService);
  protected readonly flightsResource = this.flightService.createSearchResource(this.query);

  protected search(): void {
    const from = this.searchModel().from.trim();
    const to = this.searchModel().to.trim();
    if (!from || !to) return;
    this.query.set({ from, to });
  }

  updateBasket(id: number, selected: boolean): void {
    this.basket.update(curr => ({
      ...curr,
      [id]: selected
    }));
  }
}
