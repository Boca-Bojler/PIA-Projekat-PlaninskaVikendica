import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { UserService } from '../services/user.service';
import { sha512 } from 'js-sha512';
import { Router } from '@angular/router';
import { EncryptionService } from '../services/encryption.service';

@Component({
  selector: 'app-password-change',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './password-change.component.html',
  styleUrl: './password-change.component.css'
})
export class PasswordChangeComponent {

  oldPassword = ""
  newPassword = ""
  newPasswordRepeat = ""
  message = ""
  username = ""
  type = ""
  private userService = inject(UserService)
  private router = inject(Router)
  private encryptionService = inject(EncryptionService)

  ngOnInit() {
    
    let x = localStorage.getItem("ulogovan")
    if(x) {
      this.username = JSON.parse(x).username
      this.type = JSON.parse(x).type
    }
  }

  passwordChange() {
    const passwordRegex = /^(?=.*[A-ZŠĐČĆŽ])(?=(.*[a-zšđčćž]){3,})(?=.*\d)(?=.*[@$!%*?&])[A-Za-zšđčćžŠĐČĆŽ][A-Za-zšđčćžŠĐČĆŽ\d@$!%*?&]{5,9}$/
    this.userService.getUser(this.username).subscribe(user => {
      let old = this.encryptionService.decryptData(user.password)
      if(old != this.oldPassword) {
        this.message = "Stara lozinka je nevalidna!"
        return
      }
      if(!passwordRegex.test(this.newPassword)) {
        this.message = `Lozinka mora sadržati minimalno 6 karaktera, 
          maksimalno 10 karaktera, od toga bar jedno veliko slovo, tri mala slova, 
          jedan broj i jedan specijalni karakter i mora počinjati slovom!`
        return
      }
      if(this.newPassword != this.newPasswordRepeat) {
        this.message = "Nove lozinke se ne poklapaju!"
        return
      }
      if(this.oldPassword == this.newPassword) {
        this.message = "Nova lozinka ne sme biti ista kao stara!"
        return
      }
      this.userService.changePassword(this.username, this.encryptionService.encryptData(this.newPassword)).subscribe(ok => {
        alert("Vaša šifra je uspešno promenjena, bićete vraćeni na stranicu za logovanje!")
        localStorage.clear()
        this.router.navigate([this.type == "admin" ? '/admin-login' : '/login'])
      })
    })
  }
}
