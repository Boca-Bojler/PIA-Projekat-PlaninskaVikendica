import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Vikendica } from '../models/vikendica';
import { Message } from '../models/message';


@Injectable({
  providedIn: 'root'
})

export class VikendicaService {

  private http = inject(HttpClient)
  uri = "http://localhost:4000/vikendice"

  constructor() { }

  getVikendice() {
    return this.http.get<Vikendica[]>(`${this.uri}/getVikendice`)
  }

  getVikendica(name : string) {
    return this.http.get<Vikendica>(`${this.uri}/getVikendica/${name}`) 
  }

  getVikendicaPlace(name : string) {
    return this.http.get<string>(`${this.uri}/getVikendicaPlace/${name}`)
  }

  getOwnerVikendice(owner : string) {
    return this.http.get<Vikendica[]>(`${this.uri}/getOwnerVikendice/${owner}`)
  }

  updateInfo(oldName : string, v : Vikendica) {
    const data = {
      oldName,
      v
    }
    return this.http.post<Message>(`${this.uri}/updateInfo`, data, {observe : "response"})
  }

  addVikendica(owner : string, v : Vikendica) {
    const data = {
      owner,
      v
    }
    return this.http.post<Message>(`${this.uri}/addVikendica`, data, {observe : "response"})
  }

  delete(name : string) {
    return this.http.post<Message>(`${this.uri}/delete`, {name})
  }
}
