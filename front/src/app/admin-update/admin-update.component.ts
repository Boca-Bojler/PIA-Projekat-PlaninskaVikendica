import { Component, ElementRef, inject, ViewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { UserService } from '../services/user.service';
import { User } from '../models/user';
import { checkCard } from '../utils';
import { EncryptionService } from '../services/encryption.service';

@Component({
  selector: 'app-admin-update',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './admin-update.component.html',
  styleUrl: './admin-update.component.css'
})
export class AdminUpdateComponent {

  private route = inject(ActivatedRoute)
  private router = inject(Router)
  private userService = inject(UserService)
  private encryptionService = inject(EncryptionService)
  type = ""
  username = ""
  u : User = new User()
  noviPodaci : User = new User()
  active = false
  img = ""
  @ViewChild("imgInput") imgInput:ElementRef<HTMLInputElement> | undefined

  ngOnInit() : void {

    let x = localStorage.getItem("ulogovan")
    if(x) {
      this.type = JSON.parse(x).type
    }
    if(this.type != "admin") {
        alert("Nemate privilegije za pristup ovom sadržaju!")
        this.router.navigate([this.type])
    }
    this.username = this.route.snapshot.paramMap.get("username") || ""
    this.userService.getUser(this.username).subscribe(user => {
      this.u = user
      this.u.password = this.encryptionService.decryptData(this.u.password)
      this.noviPodaci = {...this.u}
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
      if((this.u.password != this.noviPodaci.password) || (this.u.firstname != this.noviPodaci.firstname) 
        || (this.u.lastname != this.noviPodaci.lastname) || (this.u.address != this.noviPodaci.address) || 
        (this.u.phone != this.noviPodaci.phone) || (this.u.card != this.noviPodaci.card) || (this.u.photo != this.noviPodaci.photo)) {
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
      
      const passwordRegex = /^(?=.*[A-ZŠĐČĆŽ])(?=(.*[a-zšđčćž]){3,})(?=.*\d)(?=.*[@$!%*?&])[A-Za-zšđčćžŠĐČĆŽ][A-Za-zšđčćžŠĐČĆŽ\d@$!%*?&]{5,9}$/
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
      if(!passwordRegex.test(this.noviPodaci.password)) {
        alert(`Lozinka mora sadržati minimalno 6 karaktera, \
maksimalno 10 karaktera, od toga bar jedno veliko slovo, tri mala slova, \
jedan broj i jedan specijalni karakter i mora počinjati slovom!`)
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
      this.userService.adminUpdateInfo(this.username, this.encryptionService.encryptData(this.noviPodaci.password), this.noviPodaci.firstname, this.noviPodaci.lastname,
         this.noviPodaci.address, this.noviPodaci.phone, this.noviPodaci.card, this.noviPodaci.photo).subscribe(resp => {
          if(resp.status == 200) {
            this.u = {...this.noviPodaci}
            this.active = false
          }
          alert(resp.body?.msg)
         })
    }
  
  undo() {
    this.noviPodaci = {...this.u}
    this.active = false
    if(this.imgInput) {
      this.imgInput.nativeElement.value = ""
    }

  }

  changeStatus(status : string) {
    this.userService.changeStatus(this.u.username, status).subscribe(resp => {
      alert(resp.msg)
      if(status == "odbijen") {
        this.router.navigate(['/admin'])
      }
      this.ngOnInit()
    })
  }
}
