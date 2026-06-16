import { Routes } from '@angular/router';
import { RegisterComponent } from './register/register.component';
import { LoginComponent } from './login/login.component';
import { AdminLoginComponent } from './admin-login/admin-login.component';
import { HomeComponent } from './home/home.component';
import { TouristComponent } from './tourist/tourist.component';
import { OwnerComponent } from './owner/owner.component';
import { TouristRezervacijeComponent } from './tourist-rezervacije/tourist-rezervacije.component';
import { TouristVikendiceComponent } from './tourist-vikendice/tourist-vikendice.component';
import { AdminComponent } from './admin/admin.component';
import { OwnerVikendiceComponent } from './owner-vikendice/owner-vikendice.component';
import { OwnerRezervacijeComponent } from './owner-rezervacije/owner-rezervacije.component';
import { OwnerStatistikaComponent } from './owner-statistika/owner-statistika.component';
import { PasswordChangeComponent } from './password-change/password-change.component';
import { AdminUpdateComponent } from './admin-update/admin-update.component';
import { TouristVikendicaDetailComponent } from './tourist-vikendica-detail/tourist-vikendica-detail.component';
import { OwnerVikendicaDetailComponent } from './owner-vikendica-detail/owner-vikendica-detail.component';

export const routes: Routes = [
    {path: "", component: HomeComponent},
    {path: "register", component: RegisterComponent},
    {path: "login", component: LoginComponent},
    {path: "admin-login", component: AdminLoginComponent},
    {path: "admin", component: AdminComponent},
    {path: "admin-update", component: AdminUpdateComponent},
    {path: "turista", component: TouristComponent},
    {path: "turista-vikendice", component: TouristVikendiceComponent},
    {path: "turista-rezervacije", component: TouristRezervacijeComponent},
    {path: "turista-vikendica-detaljno", component: TouristVikendicaDetailComponent},
    {path: "vlasnik", component: OwnerComponent},
    {path: "vlasnik-vikendice", component: OwnerVikendiceComponent},
    {path: "vlasnik-vikendica-detaljno", component: OwnerVikendicaDetailComponent},
    {path: "vlasnik-rezervacije", component: OwnerRezervacijeComponent},
    {path: "vlasnik-statistika", component: OwnerStatistikaComponent},
    {path: "password-change", component: PasswordChangeComponent}
    
];
