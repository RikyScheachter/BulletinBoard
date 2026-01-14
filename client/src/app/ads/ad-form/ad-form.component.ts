import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Ad } from '../../models/ad.model';
import { AdsService } from '../../services/ads.service';

@Component({
  selector: 'app-ad-form',
  templateUrl: './ad-form.component.html',
  styleUrls: ['./ad-form.component.css']
})
export class AdFormComponent  implements OnInit{
  @Output() saved = new EventEmitter<void>();
  @Input() selectedAd: Ad | null = null;

  ad: Ad = {
    title: '',
    description: '',
    category: '',
    location: '',
    userId:0
  };

  constructor(private service: AdsService) {}
  ngOnInit() {
if( this.selectedAd) {
  this.ad = this.selectedAd;
}
 }
  save() {
    if (this.selectedAd) {
      // עדכון מודעה קיימת
      const updatedAd: Ad = { ...this.ad, title: this.selectedAd.title, description: this.selectedAd.description };
      this.service.update(this.ad.id!, updatedAd).subscribe(() => {
        this.saved.emit();
      });
    } else {
      // יצירת מודעה חדשה
      const newAd: Ad = { title: this.ad.title, description: this.ad.description, location: this.ad.location, id: 0, category: this.ad.category,userId: 123};
      this.service.add(newAd).subscribe(() => {
        this.saved.emit();
      });
    }
  }
  // save() {
  //   this.service.add(this.ad).subscribe();
  //     this.saved.emit();

  // }
}

