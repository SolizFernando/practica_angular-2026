import { Component } from '@angular/core';

@Component({
  selector: 'app-punto1',
  templateUrl: './punto1.component.html',
  styleUrl: './punto1.component.css'
})
export class Punto1Component {
  // sección: array de eventos con sus propiedades
  eventos = [
    {
      nombre: 'Taller de Angular',
      descripcion: `En el marco de nuestro compromiso con la formación técnica de vanguardia, hemos consolidado un programa de capacitación diseñado para maximizar el rendimiento y la eficiencia en el flujo de trabajo de los desarrolladores modernos. A lo largo de las últimas ediciones, hemos integrado metodologías de enseñanza que potencian el impacto técnico al aplicarse de forma integral en proyectos reales.     
      La excelente recepción por parte de los asistentes y el creciente compromiso en nuestras jornadas tecnológicas confirman la solidez de nuestra propuesta académica. La sesión de hoy profundiza en una serie de herramientas avanzadas y patrones de diseño que le permitirán estructurar aplicaciones web robustas, escalables y de alto rendimiento con total seguridad profesional.`,
      img: 'assets/img/punto1/noticias/angular-news.jpeg'
    },
    {
      nombre: 'Taller de Programación con IA',
      descripcion: `La incorporación de inteligencia artificial en el desarrollo de software está redefiniendo la forma en que los programadores escriben, analizan y optimizan código. En esta jornada se trabajará con Cursor, un editor de código potenciado por IA que permite generar funciones, detectar errores y comprender proyectos de manera más eficiente.     
      Durante el taller, los participantes explorarán cómo integrar estas capacidades en su flujo de trabajo diario, mejorando la productividad y la calidad del desarrollo. La propuesta está orientada a brindar una experiencia práctica con herramientas actuales, alineadas con las nuevas tendencias del sector tecnológico.`,
      img: 'assets/img/punto1/noticias/cursor-ia-news.jpeg'
    },
    {
      nombre: 'Taller de Node.js',
      descripcion: `Node.js se ha consolidado como una de las tecnologías más utilizadas para el desarrollo de aplicaciones backend modernas, gracias a su enfoque asincrónico y su alto rendimiento. En este taller, los participantes abordarán los fundamentos necesarios para construir servidores eficientes y escalables utilizando JavaScript.    
      A lo largo de la jornada, se trabajará en la creación de APIs, manejo de rutas, interacción con bases de datos y buenas prácticas en la estructuración de proyectos. La propuesta está orientada a brindar una base sólida que permita desarrollar soluciones dinámicas y adaptadas a las demandas actuales del entorno tecnológico.`,
      img: 'assets/img/punto1/noticias/node-js-news.jpeg'
    }
  ];

  // sección: índice actual para controlar la navegación
  indiceActual = 0;

  // sección: método para navegar al evento anterior
  anterior() {
    if (this.indiceActual > 0) {
      this.indiceActual--;
    }
  }

  // sección: método para navegar al siguiente evento
  siguiente() {
    if (this.indiceActual < this.eventos.length - 1) {
      this.indiceActual++;
    }
  }
}
