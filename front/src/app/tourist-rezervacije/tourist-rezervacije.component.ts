import { Component, inject } from '@angular/core';
import { RezervacijaService } from '../services/rezervacija.service';
import { VikendicaService } from '../services/vikendica.service';
import { Rezervacija } from '../models/rezervacija';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-tourist-rezervacije',
  standalone: true,
  imports: [DatePipe],
  templateUrl: './tourist-rezervacije.component.html',
  styleUrl: './tourist-rezervacije.component.css'
})
export class TouristRezervacijeComponent {

  username = ""
  private rezervacijaService = inject(RezervacijaService)
  private vikendicaService = inject(VikendicaService)
  mojeRezervacije : Rezervacija[] = []

  ngOnInit() : void {

    let x = localStorage.getItem("ulogovan")
    if(x)
      this.username = JSON.parse(x).username
    this.rezervacijaService.getTouristRezervacije(this.username).subscribe(rezervacije => {
      this.mojeRezervacije = rezervacije
      this.mojeRezervacije.forEach(mr => {
        this.vikendicaService.getVikendicaPlace(mr.name).subscribe(place => {
          mr.place = place
        })
      })
    })
  }

  rejectDetail(reason : string) {
    alert(reason)
  }
}
