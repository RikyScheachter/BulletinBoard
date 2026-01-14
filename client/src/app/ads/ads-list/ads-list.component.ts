import { Component, OnInit } from '@angular/core';
import { Ad } from '../../models/ad.model';
import { AdsService } from '../../services/ads.service';

@Component({
  selector: 'app-ads-list',
  templateUrl: './ads-list.component.html',
  styleUrls: ['./ads-list.component.css']
})
export class AdsListComponent implements OnInit  {
  ads: Ad[] = [];
  search = '';
  searchText = ''; 
  showForm = false;
  selectedAd: Ad | null = null;
  currentUserId = 123;
  constructor(private service: AdsService) {}

  ngOnInit() {
    this.load();
  }

  load() {
    this.service.getAll().subscribe(data => this.ads = data);
  }

  filtered() {
    return this.ads.filter(a =>
      (a.title || '').includes(this.searchText) ||
      (a.description || '').includes(this.searchText)
    );
  }
  applyFilter() {
    this.searchText = this.search;
  }
  clearFilter() {
    this.searchText = '';
    this.search = '';
  }
  openForm() {
    this.selectedAd = null;
    this.showForm = true;
  }

  closeForm() {
    this.showForm = false;
    this.selectedAd = null;
  }
  onAdSaved() {
    this.showForm = false;
    this.load(); // רענון הרשימה
  }
  remove(id: number) {
    this.service.delete(id).subscribe(() => this.load());
  }
  edit(id: number) {
    // מחפשים את המודעה לפי id
    this.selectedAd = this.ads.find(a => a.id === id) || null;
    console.log(this.selectedAd);
    
    this.showForm = true; // פותחים את הפופאפ
  }
}

