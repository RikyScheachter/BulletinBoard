import { Component } from '@angular/core';
import { Ad } from './models/ad.model';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-root', 
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  constructor(private http: HttpClient) {}

  title = 'לוח מודעות';
//   ads: Ad[] = [];
// filteredAds: Ad[] = [];
// searchText = '';
// selectedCategory = '';
// categories = ['Sale', 'Events', 'Rent'];

// loadAds() {
//   this.http.get<Ad[]>('/api/ads').subscribe(data => {
//     this.ads = data;
//     this.applyFilters();
//   });
// }
// showAddForm = false;

// openAdd() {
//   this.showAddForm = true;
// }
// applyFilters() {
//   this.filteredAds = this.ads.filter(a =>
//     (!this.selectedCategory || a.category === this.selectedCategory) &&
//     (!this.searchText || a.title.includes(this.searchText))
//   );
// }

}

