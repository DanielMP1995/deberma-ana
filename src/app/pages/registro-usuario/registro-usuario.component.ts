import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { UsuarioService, Usuario } from '../../services/usuario.service';

@Component({
  selector: 'app-registro-usuario',
  standalone: true,
  imports: [ /* agrega imports necesarios aquí, como CommonModule, ReactiveFormsModule si usas standalone */ ],
  templateUrl: './registro-usuario.component.html',
  styleUrls: ['./registro-usuario.component.css']
})
export class RegistroUsuarioComponent {
  registroForm: FormGroup;
  mensaje = '';

  constructor(private fb: FormBuilder, private usuarioService: UsuarioService) {
    this.registroForm = this.fb.group({
      nombre: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required]
    });
  }

  registrar(): void {
    if (this.registroForm.valid) {
      const nuevoUsuario: Usuario = {
        id: 0, // se asigna en el servicio
        nombre: this.registroForm.value.nombre,
        email: this.registroForm.value.email,
        password: this.registroForm.value.password
      };

      this.usuarioService.registrarUsuario(nuevoUsuario).subscribe({
        next: (usuario) => {
          this.mensaje = `Usuario ${usuario.nombre} registrado con éxito!`;
          this.registroForm.reset();
        },
        error: (err) => {
          this.mensaje = 'Error al registrar usuario.';
          console.error(err);
        }
      });
    } else {
      this.mensaje = 'Por favor completa todos los campos correctamente.';
    }
  }
}
