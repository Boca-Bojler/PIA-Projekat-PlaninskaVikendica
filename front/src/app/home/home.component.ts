import { Component, inject } from '@angular/core';
import { VikendicaService } from '../services/vikendica.service';
import { RezervacijaService } from '../services/rezervacija.service';
import { Vikendica } from '../models/vikendica';
import { Rezervacija } from '../models/rezervacija';
import { FormsModule } from '@angular/forms';
import { UserService } from '../services/user.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {

  private vikendicaService = inject(VikendicaService)
  private rezervacijaService = inject(RezervacijaService)
  private userService = inject(UserService)

  vikendice : Vikendica[] = []
  rezervacije : Rezervacija[] = []
  last24hours = 0
  last7days = 0
  last30days = 0
  vlasnikCnt = 0
  searchNaziv = ""
  searchMesto = ""
  ascending = true
  sortField = "naziv"

  ngOnInit() : void {

    this.vikendicaService.getVikendice().subscribe(vikendice => {
      this.vikendice = vikendice
    })
    this.rezervacijaService.getRezervacije().subscribe(rezervacije => {
      this.rezervacije = rezervacije
      console.log(this.rezervacije)
      this.rezervacije.forEach(r => {
        r.reserveDate = new Date(r.reserveDate)
      })
      let vikendice = new Set(this.rezervacije.filter(r => {
        let date = new Date()
        date.setDate(date.getDate() - 1)
        return r.reserveDate >= date && r.reserveDate <= new Date()
      }).map(r => r.name))
      this.last24hours = vikendice.size
      vikendice = new Set(this.rezervacije.filter(r => {
        let date = new Date()
        date.setDate(date.getDate() - 7)
        return r.reserveDate >= date && r.reserveDate <= new Date()
      }).map(r => r.name))
      this.last7days = vikendice.size
      vikendice = new Set(this.rezervacije.filter(r => {
        let date = new Date()
        date.setDate(date.getDate() - 30)
        return r.reserveDate >= date && r.reserveDate <= new Date()
      }).map(r => r.name))
      this.last30days = vikendice.size
    })
    this.userService.getVlasnikCnt().subscribe(cnt => {
      this.vlasnikCnt = cnt
    })
  }

  vikendiceSearch() {
    return this.vikendice.filter(v => {
      let nazivMatch = this.searchNaziv ? v.name.toLowerCase().includes(this.searchNaziv.toLowerCase()) : true
      let mestoMatch = this.searchMesto ? v.place.toLowerCase().includes(this.searchMesto.toLowerCase()) : true
      return nazivMatch && mestoMatch
    });
  }

  toggleSort(type : string) {
    if(this.sortField == type) {
      this.ascending = !this.ascending
    }
    else {
      this.sortField = type
      this.ascending = true
    }

    this.vikendice.sort((v1, v2) => {
      let res = type == "naziv" ? v1.name.localeCompare(v2.name) : v1.place.localeCompare(v2.place)
      return this.ascending ? res : -res
    })
  }
}
