import { Component, inject } from '@angular/core';
import { User } from '../models/user';
import { FormsModule } from '@angular/forms';
import { sha512 } from 'js-sha512';
import { checkCard, imgDiners, imgMaster, imgVisa } from '../utils';
import { UserService } from '../services/user.service';
import { Router } from '@angular/router';
import { EncryptionService } from '../services/encryption.service';


@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})

export class RegisterComponent {

  u : User = new User()
  message = ""
  
  img = ""

  private encryptionService = inject(EncryptionService)
  private userService = inject(UserService)
  private router = inject(Router)

  onFileSelected(event : Event) : void {
    
    const inputElement = event.target as HTMLInputElement
    if(inputElement.files && inputElement.files.length > 0) {
      const file = inputElement.files[0]
      const allowedTypes = ["image/png", "image/jpg", "image/jpeg"]
      const type = file.type
      if(!allowedTypes.includes(type)) {
        this.message = "Dozvoljeni formati slika su: .png, .jpg, .jpeg!"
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
            this.u.photo = reader.result as string
            this.message = "";
          } 
          else {
            this.message = "Dimenzije slike moraju biti između 100x100 i 300x300 piksela!";
          }

        }

        img.onerror = () => {
          this.message = "Greška prilikom učitavanja slike!";
        }
      }
    }
    
    reader.onerror = (error) => {
      console.error("Error reading file:", error)
      this.message = "Greška prilikom čitanja datoteke!";
    }
    reader.readAsDataURL(file)
  }

  onCardChange() {
    this.img = checkCard(this.u.card)
    
  }

  register() {
    let passwordRegex = /^(?=.*[A-ZŠĐČĆŽ])(?=(.*[a-zšđčćž]){3,})(?=.*\d)(?=.*[@$!%*?&])[A-Za-zšđčćžŠĐČĆŽ][A-Za-zšđčćžŠĐČĆŽ\d@$!%*?&]{5,9}$/
    let phoneRegex = /^((\+3816)|(06))\d{7,8}$/
    let mailRegex = /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/
    let nameRegex = /^[A-ZŠĐČĆŽ][a-zšđčćž]+$/
    if(!(this.u.username && this.u.password && this.u.firstname && this.u.lastname && this.u.email && this.u.address && this.u.phone && this.u.gender && this.u.card && this.u.type)) {
      this.message = "Molimo popunite sva polja!"
      return
    }
    if(!passwordRegex.test(this.u.password)) {
      this.message = "Lozinka nije u ispravnom formatu!"
      return
    }
    if(!nameRegex.test(this.u.firstname)) {
      this.message = "Ime nije u ispravnom formatu!"
      return
    }
    if(!nameRegex.test(this.u.lastname)) {
      this.message = "Prezime nije u ispravnom formatu!"
      return
    }
    if(!phoneRegex.test(this.u.phone)) {
      this.message = "Telefon nije u ispravnom formatu!"
      return
    }
    if(!mailRegex.test(this.u.email)) {
      this.message = "Mail nije u ispravnom formatu!"
      return
    }
    if(!this.img) {
      this.message = "Neispravan broj kreditne kartice!"
      return
    }
    let user = this.u
    user.password = this.encryptionService.encryptData(user.password)
    this.userService.register(user).subscribe(resp => {
      alert(resp.body?.msg)
      if(resp.status == 200) {
        this.router.navigate([''])
      } 
    })
  }
}
