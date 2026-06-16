import { Component, inject } from '@angular/core';
import { User } from '../models/user';
import { Router, RouterLink } from '@angular/router';
import { UserService } from '../services/user.service';

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './menu.component.html',
  styleUrl: './menu.component.css'
})
export class MenuComponent {

  username = ""
  type = ""
  private userService = inject(UserService)
  private router = inject(Router)
  admin = false

  ngOnInit() {

    this.router.events.subscribe(() => {
      this.admin = this.router.url == "/admin-login"
      this.parseUser()
    })
    this.parseUser()
  }

  logout() {
    localStorage.clear()
    this.router.navigate([""])
  }

  parseUser() {
    let x = localStorage.getItem("ulogovan")
    if(x) {
      let user = JSON.parse(x)
      this.username = user.username
      this.type = user.type
    }
    else {
      this.username = ""
      this.type = ""
    }
  }

  profilNavigacija() {
    this.router.navigate(['/turista'])
  }

  vikendiceNavigacija() {
    this.router.navigate(['/turista-vikendice'])
  }

  rezervacijeNavigacija() {
    this.router.navigate(['/turista-rezervacije'])
  }

  vlasnikProfilNavigacija() {
    this.router.navigate(['/vlasnik'])
  }

  mojeVikendiceNavigacija() {
    this.router.navigate(['/vlasnik-vikendice'])
  }

  vlasnikRezervacijeNavigacija() {
    this.router.navigate(['/vlasnik-rezervacije'])
  }

  statistikaNavigacija() {
    this.router.navigate(['vlasnik-statistika'])
  }

  passwordChange() {
    this.router.navigate(['/password-change'])
  }
}
