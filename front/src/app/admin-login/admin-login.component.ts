import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { UserService } from '../services/user.service';
import { sha512 } from 'js-sha512';
import { Router } from '@angular/router';
import { EncryptionService } from '../services/encryption.service';

@Component({
  selector: 'app-admin-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './admin-login.component.html',
  styleUrl: './admin-login.component.css'
})
export class AdminLoginComponent {

  type = "admin"
  username = ""
  password = ""
  message = ""
  private userService = inject(UserService)
  private encryptionService = inject(EncryptionService)
  private router = inject(Router)

  ngOnInit() : void {

    localStorage.clear()
  }

  login() {

    this.userService.login(this.username, this.encryptionService.encryptData(this.password)).subscribe(user => {
      if(user.status == 205) {
        this.message = "Nevalidni kredencijali!"
      }
      else if(user.status == 200) {
        if(user.body?.type!= "admin") {
          this.message = "Nemate ovlašćenje za pristup ovom sadržaju!"
        }
        else {
          localStorage.setItem("ulogovan", JSON.stringify({username : user.body.username, type : user.body.type}))
          this.router.navigate(['/admin'])
        }
      } 
    })
  }
}
