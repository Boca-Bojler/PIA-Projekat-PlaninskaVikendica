import { Component, ElementRef, inject, ViewChild } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { VikendicaService } from '../services/vikendica.service';
import { Vikendica } from '../models/vikendica';
import { FormsModule } from '@angular/forms';
import { User } from '../models/user';
import { UserService } from '../services/user.service';
import { checkCard } from '../utils';
import { DatePipe } from '@angular/common';
import { RezervacijaService } from '../services/rezervacija.service';

@Component({
  selector: 'app-tourist-vikendica-detail',
  standalone: true,
  imports: [FormsModule, DatePipe],
  templateUrl: './tourist-vikendica-detail.component.html',
  styleUrl: './tourist-vikendica-detail.component.css'
})
export class TouristVikendicaDetailComponent {

  private route = inject(ActivatedRoute)
  name = ""
  private vikendicaService = inject(VikendicaService)
  private userService = inject(UserService)
  private rezervacijaService = inject(RezervacijaService)
  tourist : User = new User()
  username = ""
  vikendica : Vikendica = new Vikendica()
  imgIndex = 0
  card = ""
  disclaimer = ""
  childCnt = 0
  adultCnt = 0
  price = 0
  start = ""
  end = ""
  paymentPage = false

  ngOnInit() : void {

    this.name = this.route.snapshot.paramMap.get("name") || ""
    let x = localStorage.getItem("ulogovan")
    if(x)
      this.username = JSON.parse(x).username
    this.userService.getUser(this.username).subscribe(user => {
      this.tourist = user
      this.card = this.tourist.card
    })
    this.vikendicaService.getVikendica(this.name).subscribe(vikendica => {
      this.vikendica = vikendica
      this.vikendica.average = 0
      let sum = 0
      let cnt = 0
      vikendica.reviews.forEach(r => {
        cnt++
        sum += r.grade
      })
      vikendica.average = Math.round(sum/cnt*100)/100
    })
  }

  rotateImg(dir : number) {
    const n = this.vikendica.gallery.length;
    this.imgIndex = (this.imgIndex + n + dir) % n;
  }

  toPayment() {
    let start = new Date(this.start)
    let end = new Date(this.end)
    if(this.adultCnt < 1 || this.childCnt < 0) {
      alert("Mora postojati minimum jedan odrasli gost i brojevi gostiju moraju biti pozitivni brojevi!")
      return
    }
    if(end.getTime() < start.getTime()) {
      alert("Vreme završetka mora biti nakon vremena početka!")
      return
    }
    if(start.getTime() <= Date.now()) {
      alert("Datum početka mora biti u budućnosti!")
      return
    }
    if(start.getHours() < 14 || end.getHours() >= 10) {
      alert("Ulaz mora biti nakon 14h a izlaz mora biti pre 10h!")
      return
    }
    this.price = 0
    for(let cur = start; cur.getTime() < end.getTime(); cur.setDate(cur.getDate() + 1)) {
      this.price += (cur.getMonth() + 1 >= 5 && cur.getMonth() + 1 <= 8) ? 
        this.adultCnt*this.vikendica.adultPriceSummer + this.childCnt*this.vikendica.childPriceSummer :
        this.adultCnt*this.vikendica.adultPrice + this.childCnt*this.vikendica.childPrice
    }
    this.paymentPage = true
  }

  back() {
    this.paymentPage = false
  }

  reserve() {

    if(!checkCard(this.card)) {
      alert("Nevalidan broj kartice!")
      return
    }

    this.rezervacijaService.reserve(this.vikendica.name, this.start, this.end, this.tourist.username, this.adultCnt, this.childCnt,
       this.disclaimer, this.price, this.vikendica.owner)
      .subscribe(resp => {
        alert(resp.body?.msg)
        this.paymentPage = false
        if(resp.status == 200) {
          this.start = ""
          this.end = ""
          this.adultCnt = 0
          this.childCnt = 0
        }
      })

  }
}
