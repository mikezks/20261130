
import { Routes } from "@angular/router";
import { FlightEdit } from "../features/flight-edit/flight-edit";
import { FlightSearch } from "../features/flight-search/flight-search";

export const bookingRoutes: Routes = [
  {
    path: '',
    children: [
      {
        path: '',
        redirectTo: 'flight',
        pathMatch: 'full'
      },
      {
        path: 'flight',
        children: [
          {
            path: '',
            redirectTo: 'search',
            pathMatch: 'full'
          },
          {
            path: 'search',
            component: FlightSearch
          },
          {
            path: 'edit/:id',
            component: FlightEdit
          },
        ]
      },
    ]
  }
];

export default bookingRoutes;