import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Rezervacija } from '../models/rezervacija';
import { Message } from '../models/message';

@Injectable({
  providedIn: 'root'
})
export class RezervacijaService {

  private http = inject(HttpClient)
  uri = "http://localhost:4000/rezervacije"

  constructor() { }

  getRezervacije() {
    return this.http.get<Rezervacija[]>(`${this.uri}/getRezervacije`)
  }

  reserve(name : string, start : string, end : string, tourist: string, adultCnt : number, childCnt : number,
     disclaimer : string, price : number, owner : string) {
    const data = {
      name,
      start,
      end,
      tourist,
      adultCnt,
      childCnt,
      disclaimer,
      price,
      owner
    }
    return this.http.post<Message>(`${this.uri}/reserve`, data, {observe: "response"})
  }

  getTouristRezervacije(tourist : string) {
    return this.http.get<Rezervacija[]>(`${this.uri}/getTouristRezervacije/${tourist}`)
  }

  getOwnerRezervacije(owner : string) {
    return this.http.get<Rezervacija[]>(`${this.uri}/getOwnerRezervacije/${owner}`)
  }

  accept(_id : string) {
    const data = {
      _id
    }
    return this.http.post<Message>(`${this.uri}/accept`, data, {observe: "response"})
  }

  reject(_id : string, reason : string) {
    const data = {
      _id,
      reason
    }
    return this.http.post<Message>(`${this.uri}/reject`, data, {observe: "response"})
  }
}
