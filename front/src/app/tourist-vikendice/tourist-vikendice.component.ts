import { Component, inject } from '@angular/core';
import { Vikendica } from '../models/vikendica';
import { VikendicaService } from '../services/vikendica.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-tourist-vikendice',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './tourist-vikendice.component.html',
  styleUrl: './tourist-vikendice.component.css'
})
export class TouristVikendiceComponent {

  vikendice : Vikendica[] = []
  private vikendicaService = inject(VikendicaService)
  searchName = ""
  searchPlace = ""
  sortField = "name"
  ascending = true


  ngOnInit() : void {
    this.vikendicaService.getVikendice().subscribe(vikendice => {
      this.vikendice = vikendice
      this.vikendice.forEach(v => {
        v.average = 0
        if(v.reviews.length > 0) {
          let cnt = 0
          let sum = 0
          v.reviews.forEach(r => {
            sum += r.grade
            cnt++
          })
          v.average = Math.round(sum/cnt*100)/100
        }
      })
    })
  }

  vikendiceSearch() {
    return this.vikendice.filter(v => {
      let nazivMatch = this.searchName ? v.name.toLowerCase().includes(this.searchName.toLowerCase()) : true
      let mestoMatch = this.searchPlace ? v.place.toLowerCase().includes(this.searchPlace.toLowerCase()) : true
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
      let res = 0
      switch(type) {
        case 'name':
          res = v1.name.localeCompare(v2.name)
          break
        case 'place':
          res = v1.place.localeCompare(v2.place)
          break
        case 'average':
          res = v1.average - v2.average
      }
      return this.ascending ? res : -res
    })
  }

  calcWidth(avg : number, i : number) {

    const min = 7
    const max = 17
    if(avg >= i) 
      return 24
    if(avg <= i - 1)
      return 0
    return min + (avg - i + 1)*(max - min)
  }
}
