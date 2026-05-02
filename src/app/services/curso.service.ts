import { Injectable } from '@angular/core';
import { Inscripcion } from '../models/curso';

@Injectable({
  providedIn: 'root'
})
export class CursoService {
  private inscripciones: Array<Inscripcion> = [];

  constructor() {
  }

  /* Métodos de consulta */
  existenInscripciones(): boolean {
    return this.inscripciones.length > 0;
  }

  obtenerInscripciones(): Inscripcion[] {
    return this.inscripciones;
  }

  /* Métodos de modificación */
  agregarInscripcion(inscripcion: Inscripcion): void {
    this.inscripciones.push(inscripcion);
  }

  actualizarInscripcion(index: number, inscripcion: Inscripcion): void {
    if (index >= 0 && index < this.inscripciones.length) {
      this.inscripciones[index] = inscripcion;
    }
  }

  eliminarInscripcion(index: number): void {
    if (index >= 0 && index < this.inscripciones.length) {
      this.inscripciones.splice(index, 1);
    }
  }

  /* Métodos de cálculo */
  obtenerCantidadPorCategoria(categoriaAlumno: number): number {
    return this.inscripciones.filter(inscripcion => inscripcion.categoriaAlumno === categoriaAlumno).length;
  }

  obtenerPrecioAcumuladoPorCategoria(categoriaAlumno: number): number {
    return this.inscripciones
      .filter(inscripcion => inscripcion.categoriaAlumno === categoriaAlumno)
      .reduce((total, inscripcion) => total + (inscripcion.precio ?? 0), 0);
  }

  obtenerTotalGeneral(): number {
    return this.inscripciones.reduce((total, inscripcion) => total + (inscripcion.precio ?? 0), 0);
  }
}
