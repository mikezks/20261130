import { inject, ResourceRef, Service, Signal } from '@angular/core';
import { Flight, FlightFilter } from '../model/flight';
import { HttpClient, httpResource } from '@angular/common/http';
import { firstValueFrom, Observable } from 'rxjs';

@Service()
export class FlightService {
  private readonly http = inject(HttpClient);

  save(flight: Flight): Observable<Flight> {
    return this.http.post<Flight>(
      'https://demo.angulararchitects.io/api/flight',
      flight
    );
  }

  saveAsPromise(flight: Flight): Promise<Flight> {
    return firstValueFrom(this.save(flight));
  }

  createFlightResource(
    query: Signal<FlightFilter | undefined>
  ): ResourceRef<Flight[]> {
    return httpResource<Flight[]>(() =>
      query()
        ? {
          url: 'https://demo.angulararchitects.io/api/flight',
          params: { ...query() } }
        : undefined
    , { defaultValue: [] });
  }
}
