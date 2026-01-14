import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';

import { AppComponent } from './app.component';
import { AdsListComponent } from './ads/ads-list/ads-list.component';
import { AdFormComponent } from './ads/ad-form/ad-form.component';


@NgModule({
  declarations: [
    AppComponent,
    AdsListComponent,
    AdFormComponent
  ],
  imports: [
    BrowserModule,
    FormsModule,
    HttpClientModule,
  ],
  bootstrap: [AppComponent]
})
export class AppModule {}