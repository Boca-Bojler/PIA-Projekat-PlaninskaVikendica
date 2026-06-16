import { Component, ElementRef, inject, ViewChild } from '@angular/core';
import { User } from '../models/user';
import { UserService } from '../services/user.service';
import { FormsModule } from '@angular/forms';
import { checkCard } from '../utils';

@Component({
  selector: 'app-tourist',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './tourist.component.html',
  styleUrl: './tourist.component.css'
})
export class TouristComponent {

  ulogovan : User = new User()
  noviPodaci : User = new User()
  username = ""
  private userService = inject(UserService)
  message = ""
  active = false
  img = ""
  @ViewChild("imgInput") imgInput:ElementRef<HTMLInputElement> | undefined

  ngOnInit() : void {

    let x = localStorage.getItem("ulogovan") || ""
    if(x) {
      this.username = JSON.parse(x).username
    }
    this.userService.getUser(this.username).subscribe(user => {
      this.ulogovan = user
      this.noviPodaci = {...user}
      this.img = checkCard(this.noviPodaci.card)
    })
    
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
   
    reader.onload = () => {
      if(reader.result) {
        const img = new Image()
        img.src = reader.result.toString()
        img.onload = () => {
          const width = img.width;
          const height = img.height;
          console.log(width)
          console.log(height)
          if ( width >= 100 && width <= 300 && height >= 100 && height <= 300) {
            this.noviPodaci.photo = reader.result as string
            this.active = true
    
          } 
          else {
            alert("Dimenzije slike moraju biti između 100x100 i 300x300 piksela!")
          }

        }

        img.onerror = () => {
          alert("Greška prilikom učitavanja slike!");
        }
      }
    }
    
    reader.onerror = (error) => {
      console.error("Error reading file:", error)
      alert("Greška prilikom čitanja datoteke!");
    }
    reader.readAsDataURL(file)
  }

  checkForChanges() {
    if((this.ulogovan.firstname != this.noviPodaci.firstname) || (this.ulogovan.lastname != this.noviPodaci.lastname)
      || (this.ulogovan.address != this.noviPodaci.address) || (this.ulogovan.phone != this.noviPodaci.phone) ||
      (this.ulogovan.card != this.noviPodaci.card) || (this.ulogovan.email != this.noviPodaci.email) || (this.ulogovan.photo
      != this.noviPodaci.photo)) {
        this.active = true
      }
    else {
      this.active = false
    }
  }

  onCardChange() {
    this.img = checkCard(this.noviPodaci.card)
    this.checkForChanges()
  }

  updateInfo() {
    
    const phoneRegex = /^((\+3816)|(06))\d{7,8}$/
    const mailRegex = /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/
    const nameRegex = /^[A-ZŠĐČĆŽ][a-zšđčćž]+$/
    if(!nameRegex.test(this.noviPodaci.firstname)) {
      alert("Ime nije u ispravnom formatu!")
      return
    }
    if(!nameRegex.test(this.noviPodaci.lastname)) {
      alert("Prezime nije u ispravnom formatu!")
      return
    }
    if(!phoneRegex.test(this.noviPodaci.phone)) {
      alert("Telefon nije u ispravnom formatu!")
      return
    }
    if(!mailRegex.test(this.noviPodaci.email)) {
      alert("Mail nije u ispravnom formatu!")
      return
    }
    if(!this.img) {
      alert("Neispravan broj kreditne kartice!")
      return
    }
    this.userService.updateInfo(this.username, this.noviPodaci.firstname, this.noviPodaci.lastname, this.noviPodaci.address,
       this.noviPodaci.phone, this.noviPodaci.email, this.noviPodaci.card, this.noviPodaci.photo).subscribe(resp => {
        if(resp.status == 200) {
          this.ulogovan = {...this.noviPodaci}
          this.active = false
        }
        alert(resp.body?.msg)

       })
  }

  undo() {
    this.noviPodaci = {...this.ulogovan}
    this.active = false
    if(this.imgInput) {
      this.imgInput.nativeElement.value = ""
    }
  }
}
