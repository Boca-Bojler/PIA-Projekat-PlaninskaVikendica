import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { User } from '../models/user';
import { Message } from '../models/message';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  constructor() { }

  private http = inject(HttpClient)
  uri = "http://localhost:4000/users"

  register(u : User) {
    return this.http.post<Message>(`${this.uri}/register`, u, {observe: "response"})
  }

  login(username : string, password : string) {
    return this.http.post<User>(`${this.uri}/login`, {username, password}, {observe: "response"})
  }

  getUser(username : string) {
    return this.http.get<User>(`${this.uri}/getUser/${username}`)
  }

  changePassword(username : string, password : string) {
    const data = {
      username,
      password
    }
    return this.http.post<Message>(`${this.uri}/changePassword`, data)
  }

  getVlasnikCnt() {
    return this.http.get<number>(`${this.uri}/getOwnerCnt`)
  }

  updateInfo(username : string, firstname : string, lastname : string, address : string, phone : string, email : string, card : string, photo : string) {
    const data = {
      username,
      firstname, 
      lastname,
      address,
      phone,
      email,
      card,
      photo
    }
    return this.http.post<Message>(`${this.uri}/updateInfo`, data, {observe: "response"})
  }

  getAllUsers() {
     return this.http.get<User[]>(`${this.uri}/getAllUsers`)
  }

  adminUpdateInfo(username : string, password : string, firstname : string, lastname : string, address : string, phone : string, card : string, photo : string) {
    const data = {
      username,
      password,
      firstname, 
      lastname,
      address,
      phone,
      card,
      photo
    }
    return this.http.post<Message>(`${this.uri}/adminUpdateInfo`, data, {observe: "response"})
  }

  changeStatus(username: string, status: string) {
    const data = {
      username,
      status
    }
    return this.http.post<Message>(`${this.uri}/changeStatus`, data)
  }
}
