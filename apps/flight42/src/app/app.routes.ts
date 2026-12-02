import { Routes } from "@angular/router";
import { Home } from "./core/home/home";
import { FlightSearch } from "./booking/features/flight-search/flight-search";
import { bookingRoutes } from "./booking/routes/booking.routes";

export const appRoutes: Routes = [
  {
    path: '',
    redirectTo: '/home',
    pathMatch: 'full'
  },
  {
    path: 'home',
    component: Home
  },
  {
    path: 'booking',
    loadChildren: () => import('./booking/routes/booking.routes')
  },
  {
    path: '**',
    redirectTo: '/home'
  },
];