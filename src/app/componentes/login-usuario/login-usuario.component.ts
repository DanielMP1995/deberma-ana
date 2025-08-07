import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { UsuarioService, Usuario } from '../../services/usuario.service'; 

@Component({
  selector: 'app-login-usuario',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './login-usuario.component.html',
  styleUrls: ['./login-usuario.component.css']
})
export class LoginUsuarioComponent {
  loginForm: FormGroup;
  mensaje: string = '';

  constructor(private fb: FormBuilder, private usuarioService: UsuarioService) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required]
    });
  }

  iniciarSesion() {
    if (this.loginForm.valid) {
      const { email, password } = this.loginForm.value;
      this.usuarioService.obtenerUsuarios().subscribe((usuarios: Usuario[]) => {
        const usuarioEncontrado = usuarios.find(u => u.email === email && u.password === password);
        if (usuarioEncontrado) {
          this.mensaje = `¡Bienvenido, ${usuarioEncontrado.nombre}!`;
          this.loginForm.reset();
          // Aquí podrías redirigir o guardar token simulado, etc.
        } else {
          this.mensaje = 'Email o contraseña incorrectos.';
        }
      });
    } else {
      this.mensaje = '';
      this.loginForm.markAllAsTouched();
    }
  }
}
