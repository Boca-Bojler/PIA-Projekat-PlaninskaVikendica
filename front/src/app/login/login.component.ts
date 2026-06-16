import { Component, inject } from '@angular/core';
import { UserService } from '../services/user.service';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { sha512 } from 'js-sha512';
import { EncryptionService } from '../services/encryption.service';


@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {

  username = ""
  password = ""
  private userService = inject(UserService)
  private encryptionService = inject(EncryptionService)
  private router = inject(Router)
  message = ""

  ngOnInit() : void {
    localStorage.clear()
  }

  login() {
    console.log(this.encryptionService.encryptData(this.password))
    this.userService.login(this.username, this.encryptionService.encryptData(this.password)).subscribe(resp => {
      if(resp.status == 205) {
        this.message = "Neispravni podaci!"
      }
      else if(resp.status == 204) {
        this.message = "Vaš nalog još nije aktiviran, molimo sačekajte."
      }
      else if(resp.status == 206) {
        this.message = "Vaš nalog je deaktiviran."
      }
      else if(resp.status == 207) {
        this.message = "Vaš nalog je odbijen."
      }
      else if(resp.status == 200) {
        if(resp.body?.type == "admin") {
          this.message = "Nemate ovlašćenja za pristup ovoj stranici!"
        }
        else {
          localStorage.setItem("ulogovan", JSON.stringify({username : resp.body?.username, type : resp.body?.type}))
          this.router.navigate([`${resp.body?.type}`])
        }
      }
    })
  }

}
