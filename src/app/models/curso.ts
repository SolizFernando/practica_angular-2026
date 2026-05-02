export class Inscripcion {
  dni?: string;
  precio: number = 0;
  categoriaAlumno: number = 0;
  fechaInscripcion: Date;
  email?: string;
  curso?: string;

  constructor(dni?: string, precioBase?: number, categoriaAlumno?: number, email?: string, curso?: string) {
    this.dni = dni;
    this.categoriaAlumno = categoriaAlumno ?? 0;
    this.email = email;
    this.curso = curso;
    this.fechaInscripcion = new Date();
    this.precio = this.calcularPrecioFinal(precioBase, categoriaAlumno);
  }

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
}
