import { Component, ElementRef, inject, ViewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { VikendicaService } from '../services/vikendica.service';
import { Vikendica } from '../models/vikendica';

@Component({
  selector: 'app-owner-vikendica-detail',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './owner-vikendica-detail.component.html',
  styleUrl: './owner-vikendica-detail.component.css'
})
export class OwnerVikendicaDetailComponent {

  name = ""
  private route = inject(ActivatedRoute)
  private vikendicaService = inject(VikendicaService)
  vikendica : Vikendica = new Vikendica()
  noviPodaci : Vikendica = new Vikendica()
  active = false
  private router = inject(Router)
  @ViewChild("imgInput") imgInput:ElementRef<HTMLInputElement> | undefined

  ngOnInit() : void {

    this.name = this.route.snapshot.paramMap.get("name") || ""
    this.vikendicaService.getVikendica(this.name).subscribe(vikendica => {
      this.vikendica = vikendica
      this.noviPodaci = JSON.parse(JSON.stringify(vikendica))
    })
  }

  checkForChanges() {
    if(JSON.stringify(this.vikendica) != JSON.stringify(this.noviPodaci)) {
      this.active = true
    }
    else {
      this.active = false
    }
  }

  undo() {
    this.noviPodaci = JSON.parse(JSON.stringify(this.vikendica))
    this.active = false
  }

  updateInfo() {
    this.vikendicaService.updateInfo(this.vikendica.name, this.noviPodaci).subscribe(resp => {
      alert(resp.body?.msg)
      if(resp.status == 200) {
        this.router.navigate(['vlasnik-vikendica-detaljno', {name : this.noviPodaci.name}])
        this.ngOnInit()
        this.active = false
      }
    })
  }

  removePhoto(index : number) {
    this.noviPodaci.gallery.splice(index, 1)
    this.checkForChanges()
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
        this.noviPodaci.gallery.push(base64)
        this.active = true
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
}
