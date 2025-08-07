import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';

export interface Usuario {
  id: number;
  nombre: string;
  email: string;
  password: string;
}

@Injectable({
  providedIn: 'root'
})
export class RegistroService {
  private usuarios: Usuario[] = [];

  constructor(private http: HttpClient) {
    this.cargarUsuarios();
  }

  // Leer usuarios desde el archivo JSON
  cargarUsuarios() {
    this.http.get<Usuario[]>('assets/data/usuario/usuarios.json').subscribe(data => {
      this.usuarios = data;
    });
  }

  // Simular registro de usuario
  registrar(usuario: Usuario): Observable<string> {
    const existe = this.usuarios.find(u => u.email === usuario.email);

    if (existe) {
      return of('❌ El usuario ya existe');
    }

    usuario.id = this.usuarios.length + 1;
    this.usuarios.push(usuario);
    return of('✅ Usuario registrado con éxito (simulado)');
  }

  // Obtener todos los usuarios
  getUsuarios(): Usuario[] {
    return this.usuarios;
  }
}
