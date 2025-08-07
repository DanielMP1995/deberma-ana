import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { map } from 'rxjs/operators';

export interface Usuario {
  id: number;
  nombre: string;
  email: string;
  password: string;
}

@Injectable({
  providedIn: 'root'
})
export class UsuarioService {
  private usuariosUrl = 'assets/data/usuarios.json';

  constructor(private http: HttpClient) {}

  obtenerUsuarios(): Observable<Usuario[]> {
    return this.http.get<Usuario[]>(this.usuariosUrl);
  }

  // Método para simular registro de usuario (no escribe en JSON real porque es estático)
  registrarUsuario(usuario: Usuario): Observable<Usuario> {
    // En un backend real aquí harías POST
    // Aquí solo devolvemos el usuario con un id simulado
    usuario.id = Math.floor(Math.random() * 10000) + 1;
    return of(usuario);
  }
}
