import { Routes } from '@angular/router';
import { Nextpage } from "./pages/nextpage/nextpage";
import { Homepage } from "./pages/homepage/homepage";

export const routes: Routes = [
  { path: '', redirectTo: '/homepage', pathMatch: 'full' },
  { path: 'homepage', component: Homepage },
  { path: 'nextpage', component: Nextpage }
];