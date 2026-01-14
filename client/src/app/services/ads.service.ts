import { HttpClient } from "@angular/common/http";
import { Ad } from "../models/ad.model";
import { Injectable } from "@angular/core";

@Injectable({ providedIn: 'root' })
export class AdsService {
  api = 'http://localhost:5000/api/ads';

  constructor(private http: HttpClient) {}

  getAll() {
    return this.http.get<Ad[]>(this.api);
  }

  add(ad: Ad) {
    console.log(ad);
    
    return this.http.post(this.api, ad);
  }

  update(id: number, ad: Ad) {
    return this.http.put(`${this.api}/${id}`, ad);
  }

  delete(id: number) {
    return this.http.delete(`${this.api}/${id}`);
  }
}
