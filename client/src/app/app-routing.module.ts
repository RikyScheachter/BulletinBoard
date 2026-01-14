import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AdFormComponent } from 'src/app/ads/ad-form/ad-form.component';
import { AdsListComponent } from 'src/app/ads/ads-list/ads-list.component';

const routes: Routes = [
  { path: 'app-ad-form', component: AdFormComponent },
  { path: 'app-ads-list', component: AdsListComponent },
];

@NgModule({
  // imports: [RouterModule.forRoot(routes, { enableTracing: true })],
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
  providers: [],
})
export class AppRoutingModule {}
