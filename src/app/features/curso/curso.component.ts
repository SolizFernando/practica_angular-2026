import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { Inscripcion } from '../../models/curso';
import { CursoService } from '../../services/curso.service';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';
import { CustomCurrencyPipe } from '../../custom-pipes/custom-currency/custom-currency.pipe';

interface Resumen {
  categoriaAlumno: number;
  etiqueta: string;
  cantidadInscripciones: number;
  precioAcumulado: number;
}

@Component({
  selector: 'app-curso',
  standalone: true,
  imports: [CommonModule, FormsModule, NgxDatatableModule, CustomCurrencyPipe],
  templateUrl: './curso.component.html',
  styleUrl: './curso.component.css'
})
export class CursoComponent implements OnInit {

  /* Propiedades del componente */
  inscripciones: Array<Inscripcion> = [];
  resumenes: Array<Resumen> = [];
  totalGeneral: number = 0;

  dni: string = '';
  email: string = '';
  cursoNombre: string = '';
  precioCurso?: number;
  categoriaAlumno?: number;
  precioTotal: number = 0;

  categorias = [
    { value: 1, label: 'Estudiante' },
    { value: 2, label: 'Egresado' },
    { value: 3, label: 'Particular' }
  ];

  constructor(private cursoService: CursoService) {
  }

  /* Inicialización */
  ngOnInit(): void {
    this.obtenerInscripciones();
    this.generarResumenes();
  }

  /* Cálculos */
  calcularPrecioFinal(precioBase?: number, categoriaAlumno?: number): number {
    if (!precioBase || !categoriaAlumno) return 0;

    switch (categoriaAlumno) {
      case 1:
        return precioBase * 0.65;
      case 2:
        return precioBase * 0.5;
      default:
        return precioBase;
    }
  }

  actualizarPrecioTotal(): void {
    this.precioTotal = this.calcularPrecioFinal(this.precioCurso, this.categoriaAlumno);
  }

  obtenerNombreCategoria(categoriaAlumno: number): string {
    switch (categoriaAlumno) {
      case 1:
        return 'Estudiante';
      case 2:
        return 'Egresado';
      case 3:
        return 'Particular';
      default:
        return '';
    }
  }

  /* Gestión de inscripciones */
  existenInscripciones(): boolean {
    return this.cursoService.existenInscripciones();
  }

  registrarInscripcion(): void {
    if (!this.dni || !this.precioCurso || !this.categoriaAlumno || !this.email || !this.cursoNombre) {
      return;
    }

    const nuevaInscripcion = new Inscripcion(
      this.dni,
      this.precioCurso,
      this.categoriaAlumno,
      this.email,
      this.cursoNombre
    );

    this.cursoService.agregarInscripcion(nuevaInscripcion);
    this.obtenerInscripciones();
    this.generarResumenes();
    this.limpiarFormulario();
  }

  /* Utilidades */
  limpiarFormulario(): void {
    this.dni = '';
    this.email = '';
    this.cursoNombre = '';
    this.precioCurso = undefined;
    this.categoriaAlumno = undefined;
    this.precioTotal = 0;
  }

  obtenerInscripciones(): void {
    this.inscripciones = this.cursoService.obtenerInscripciones();
  }

  generarResumenes(): void {
    this.resumenes = [];

    for (let categoriaAlumno = 1; categoriaAlumno <= 3; categoriaAlumno++) {
      const cantidadInscripciones = this.cursoService.obtenerCantidadPorCategoria(categoriaAlumno);
      const precioAcumulado = this.cursoService.obtenerPrecioAcumuladoPorCategoria(categoriaAlumno);

      this.resumenes.push({
        categoriaAlumno,
        etiqueta: this.obtenerNombreCategoria(categoriaAlumno),
        cantidadInscripciones,
        precioAcumulado
      });
    }

    this.totalGeneral = this.cursoService.obtenerTotalGeneral();
  }
}
