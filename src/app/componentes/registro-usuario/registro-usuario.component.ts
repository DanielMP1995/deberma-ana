import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-registro-usuario',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './registro-usuario.component.html',
  styleUrls: ['./registro-usuario.component.css']
})
export class RegistroUsuarioComponent {
  registroForm: FormGroup;
  mensaje: string = '';

  constructor(private fb: FormBuilder) {
    this.registroForm = this.fb.group({
      nombre: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required]
    });
  }

  registrar() {
    if (this.registroForm.valid) {
      const nuevoUsuario = this.registroForm.value;
      console.log('Usuario a registrar:', nuevoUsuario);
      this.mensaje = '¡Registro exitoso!';

      // Aquí puedes agregar la lógica para enviar los datos al servicio
      // por ahora solo reseteamos el formulario
      this.registroForm.reset();
    } else {
      this.mensaje = '';
      this.registroForm.markAllAsTouched();
    }
  }
}
