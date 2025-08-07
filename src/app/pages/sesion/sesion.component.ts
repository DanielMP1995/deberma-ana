import { Component } from '@angular/core';
import { LoginUsuarioComponent } from "../../componentes/login-usuario/login-usuario.component";

@Component({
  selector: 'app-sesion',
  standalone: true,
  imports: [LoginUsuarioComponent],
  templateUrl: './sesion.component.html',
  styleUrl: './sesion.component.css'
})
export class SesionComponent {

}
