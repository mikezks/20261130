import { inject, ResourceRef, Service, signal, Signal } from '@angular/core';
import { Flight, FlightFilter } from '../model/flight';
import { HttpClient, httpResource } from '@angular/common/http';
import { firstValueFrom, Observable } from 'rxjs';
import { BASE_URL } from '../app.provider';

@Service()
export class FlightService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = inject(BASE_URL);

  airportName = signal('VIE');

  save(flight: Flight): Observable<Flight> {
    return this.http.post<Flight>(
      this.baseUrl + '/flight',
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
          url: `${ this.baseUrl }/flight`,
          params: { ...query() } }
        : undefined
    , { defaultValue: [] });
  }
}
