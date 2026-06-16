import { Component, ElementRef, inject, ViewChild } from '@angular/core';
import { VikendicaService } from '../services/vikendica.service';
import { Vikendica } from '../models/vikendica';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { UserService } from '../services/user.service';

@Component({
  selector: 'app-owner-vikendice',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './owner-vikendice.component.html',
  styleUrl: './owner-vikendice.component.css'
})
export class OwnerVikendiceComponent {

  private vikendicaService = inject(VikendicaService)
  private userService = inject(UserService)
  mojeVikendice : Vikendica[] = []
  owner = ""
  private router = inject(Router)
  vikendica : Vikendica = new Vikendica()
  @ViewChild("imgInput") imgInput:ElementRef<HTMLInputElement> | undefined
  
  ngOnInit() : void {

    let x = localStorage.getItem("ulogovan")
    if(x)
      this.owner = JSON.parse(x).username
    this.userService.getUser(this.owner).subscribe(user => {
      this.vikendica = new Vikendica()
      this.vikendica.phone = user.phone
    })
    this.vikendicaService.getOwnerVikendice(this.owner).subscribe(vikendice => {
      this.mojeVikendice = vikendice
      this.mojeVikendice.forEach(mv => {
        mv.average = 0
        if(mv.reviews.length > 0) {
        let cnt = 0
        let sum = 0
        mv.reviews.forEach(r => {
          cnt++
          sum += r.grade
        })
        mv.average = Math.round(sum/cnt*100)/100
      }
      })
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

  updateInfo(name : string) {
    this.router.navigate(['vlasnik-vikendica-detaljno', {name}])
  }

  removePhoto(index : number) {
    this.vikendica.gallery.splice(index, 1)
  }

  onFileSelected(event : Event) {
    const inputElement = event.target as HTMLInputElement
    if(inputElement.files && inputElement.files.length > 0) {
      const file = inputElement.files[0]
      const allowedTypes = ["image/png", "image/jpg", "image/jpeg"]
      const type = file.type
      if(!allowedTypes.includes(type)) {
        alert("Dozvoljeni formati slika su: .png, .jpg, .jpeg!")
        inputElement.value = ""
        return
      }
      this.convertToBase64(file)
    }
  }

  convertToBase64(file : File) {
    
    const reader = new FileReader()
    const size = 400
    const quality = 0.8
   
    reader.onload = () => {
      const img = new Image()
      img.src = reader.result as string
      img.onload = () => {
        const minSide = Math.min(img.width, img.height)
        const sx = (img.width - minSide) / 2
        const sy = (img.height - minSide) / 2

        const canvas = document.createElement("canvas")
        canvas.width = size
        canvas.height = size
        const ctx = canvas.getContext("2d")
        if(!ctx) {
          alert("Greška")
          return
        }
        ctx.drawImage(img, sx, sy, minSide, minSide, 0, 0, size, size)
        const base64 = canvas.toDataURL("image/jpeg", quality)
        this.vikendica.gallery.push(base64)
        
        if (this.imgInput) {
          this.imgInput.nativeElement.value = ""
        } 
      }
      img.onerror = () => {
        alert("Greška prilikom učitavanja slike!"); 
      } 
    }
    
    reader.onerror = (error) => {
      console.error("Error reading file:", error)
      alert("Greška prilikom čitanja datoteke!");
    }
    reader.readAsDataURL(file)
  }

  addVikendica() {
    console.log(this.vikendica)
    if(!this.vikendica.name || !this.vikendica.place || !this.vikendica.phone || this.vikendica.gallery.length == 0) {
      alert("Morate uneti naziv, mesto, kontakt telefon i minimum jednu sliku nove vikendice")
      return
    }
    if(this.vikendica.adultPrice <= 0 || this.vikendica.adultPriceSummer <=0
       || this.vikendica.childPrice <= 0 || this.vikendica.adultPrice <= 0) {
        alert("Cene moraju biti veće od 0!")
       }
    this.vikendicaService.addVikendica(this.owner, this.vikendica).subscribe(resp => {
      alert(resp.body?.msg)
      if(resp.status == 200) {
        this.ngOnInit()
      }
    })
  }

  delete(name : string) {
    let proceed = confirm("Da li ste sigurni da želite da uklonite ovu vikendicu?")
    if(!proceed)
      return
    this.vikendicaService.delete(name).subscribe(resp => {
      alert(resp.msg)
      this.ngOnInit()
    }) 
  }
}
