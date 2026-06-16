import { Component, inject } from '@angular/core';
import { Rezervacija } from '../models/rezervacija';
import { RezervacijaService } from '../services/rezervacija.service';
import { UserService } from '../services/user.service';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-owner-rezervacije',
  standalone: true,
  imports: [DatePipe],
  templateUrl: './owner-rezervacije.component.html',
  styleUrl: './owner-rezervacije.component.css'
})
export class OwnerRezervacijeComponent {

  mojeRezervacije : Rezervacija[] = []
  private rezervacijaService = inject(RezervacijaService)
  private userService = inject(UserService)
  username = ""

  ngOnInit() : void {
    let x = localStorage.getItem("ulogovan")
    if(x)
      this.username = JSON.parse(x).username
    this.rezervacijaService.getOwnerRezervacije(this.username).subscribe(rezervacije => {
      this.mojeRezervacije = rezervacije
      this.mojeRezervacije.forEach(mr => {
        this.userService.getUser(mr.guest).subscribe(user => {
          mr.guestFirstname = user.firstname
          mr.guestLastname = user.lastname
        })
      })
    })
  }

  accept(id : string) {
    this.rezervacijaService.accept(id).subscribe(resp => {
      if(resp.status == 200) {
        this.ngOnInit()
      }
    })
  }

  reject(id : string) {
    let reason = prompt("Razlog za odbijanje")
    if(reason !== null) {
      this.rezervacijaService.reject(id, reason).subscribe(resp => {
        if(resp.status == 200) {
          this.ngOnInit()
        }
      })
    }
  }
}
