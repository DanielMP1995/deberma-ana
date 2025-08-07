// src/app/services/auth.service.ts

import { Injectable } from '@angular/core';
import { UsuarioService, Usuario } from './usuario.service';
import { Observable, of } from 'rxjs';
import { map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private usuarioActual: Usuario | null = null;

  constructor(private usuarioService: UsuarioService) {}

  // Método para autenticar un usuario
  login(email: string, password: string): Observable<boolean> {
    return this.usuarioService.obtenerUsuarios().pipe(
      map((usuarios: Usuario[]) => {
        const usuario = usuarios.find(
          u => u.email === email && u.password === password
        );

        if (usuario) {
          this.usuarioActual = usuario;
          localStorage.setItem('usuario', JSON.stringify(usuario));
          return true;
        } else {
          return false;
        }
      })
    );
  }

  logout(): void {
    this.usuarioActual = null;
    localStorage.removeItem('usuario');
  }

  estaAutenticado(): boolean {
    return !!localStorage.getItem('usuario');
  }

  obtenerUsuario(): Usuario | null {
    return this.usuarioActual;
  }
}
