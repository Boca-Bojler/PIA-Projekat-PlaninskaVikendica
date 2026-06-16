import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { User } from '../models/user';
import { UserService } from '../services/user.service';
import { VikendicaService } from '../services/vikendica.service';
import { Vikendica } from '../models/vikendica';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [],
  templateUrl: './admin.component.html',
  styleUrl: './admin.component.css'
})
export class AdminComponent {

  username = ""
  type = ""
  private router = inject(Router)
  users : User[] = [] 
  vikendice : Vikendica[] = []
  private userService = inject(UserService)
  private vikendicaService = inject(VikendicaService)

  ngOnInit() : void {

    let x = localStorage.getItem("ulogovan")
    if(x) {
      this.username = JSON.parse(x).username
      this.type = JSON.parse(x).type
    }
    if(this.type != "admin") {
      alert("Nemate privilegije za pristup ovom sadržaju!")
      this.router.navigate([this.type])
    }
    this.userService.getAllUsers().subscribe(users => {
      this.users = users
    })
    this.vikendicaService.getVikendice().subscribe(vikendice => {
      this.vikendice = vikendice
      this.vikendice.forEach(v => {
        v.average = 0
        if(v.reviews.length == 0)
          return
        v.badReviews = true
        let cnt = 0
        let sum = 0
        let n = v.reviews.length
        if(n >= 3) {
          for(let i = n - 3; i < n; i++) {
            if(v.reviews[i].grade >= 2)
              v.badReviews = false
          }
        }
        else {
          v.badReviews = false
        }
        v.reviews.forEach(r => {
          sum += r.grade
          cnt++
        })
        v.average = Math.round(sum/cnt*100)/100
      })
    })
    
  }

  updateUser(username : string) {

    this.router.navigate(['admin-update', {username}])
  }
}
