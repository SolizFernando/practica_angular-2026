import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Carta {
  id: number;
  valor: string;
  volteado: boolean;
  descubierto: boolean;
}

@Component({
  standalone: true,
  selector: 'app-punto3',
  imports: [CommonModule],
  templateUrl: './punto3.component.html',
  styleUrls: ['./punto3.component.css']
})
export class Punto3Component {

  /* estado del tablero */
  cartas: Carta[] = [];

  /* control del flujo del juego */
  juegoIniciado = false;
  puedeIntentar = false;
  juegoTerminado = false;

  /* control de intentos */
  intentosRestantes = 10;
  intentosMaximos = 10;

  /* control de selección de cartas */
  primeraCarta?: Carta;
  segundaCarta?: Carta;

  /* progreso del jugador */
  paresEncontrados = 0;
  paresTotal = 6;

  /* mensaje de estado del juego */
  mensaje = 'Presiona INICIAR para comenzar.';

  /* inicialización del componente */
  ngOnInit(): void {
    this.reiniciarJuego();
  }

  /* reinicia completamente el estado del juego */
  reiniciarJuego(): void {
    this.juegoIniciado = false;
    this.puedeIntentar = false;
    this.juegoTerminado = false;

    this.intentosRestantes = this.intentosMaximos;

    this.primeraCarta = undefined;
    this.segundaCarta = undefined;

    this.paresEncontrados = 0;

    this.mensaje = 'Presiona INICIAR para comenzar.';

    this.cartas = this.crearBaraja();
  }

  /* inicia una nueva partida */
  iniciarJuego(): void {
    this.reiniciarJuego();
    this.juegoIniciado = true;
    this.mensaje = 'Presiona INTENTAR para voltear dos cartas.';
  }

  /* activa la fase de selección de cartas */
  intentar(): void {
    if (!this.juegoIniciado || this.juegoTerminado || this.puedeIntentar) {
      return;
    }

    this.primeraCarta = undefined;
    this.segundaCarta = undefined;

    this.puedeIntentar = true;

    this.mensaje = 'Elige dos cartas para intentar.';
  }

  /* genera y mezcla el mazo de cartas */
  crearBaraja(): Carta[] {
    const values = ['🍎', '🐶', '⚽', '🎵', '🚀', '🌟'];

    const duplicated = [...values, ...values];

    const shuffled = duplicated.sort(() => Math.random() - 0.5);

    return shuffled.map((valor, index) => ({
      id: index + 1,
      valor,
      volteado: false,
      descubierto: false
    }));
  }

  /* lógica principal de selección de cartas */
  seleccionarCarta(card: Carta): void {

    /* bloqueos de seguridad del juego */
    if (!this.juegoIniciado || this.juegoTerminado || !this.puedeIntentar) {
      return;
    }

    /* evitar seleccionar cartas ya resueltas */
    if (card.volteado || card.descubierto) {
      return;
    }

    /* evitar más de 2 cartas seleccionadas */
    if (this.segundaCarta) {
      return;
    }

    /* voltear carta seleccionada */
    this.cartas = this.cartas.map(c =>
      c.id === card.id ? { ...c, volteado: true } : c
    );

    const cartaSeleccionada = this.cartas.find(c => c.id === card.id);

    if (!cartaSeleccionada) {
      return;
    }

    /* primera selección */
    if (!this.primeraCarta) {
      this.primeraCarta = cartaSeleccionada;
      this.mensaje = 'Ahora elige la segunda carta.';
      return;
    }

    /* evitar seleccionar la misma carta */
    if (this.primeraCarta.id === cartaSeleccionada.id) {
      return;
    }

    /* segunda selección */
    this.segundaCarta = cartaSeleccionada;
    this.puedeIntentar = false;

    const idPrimera = this.primeraCarta.id;
    const idSegunda = this.segundaCarta.id;

    /* caso de coincidencia */
    if (this.primeraCarta.valor === this.segundaCarta.valor) {

      this.cartas = this.cartas.map(c =>
        c.id === idPrimera || c.id === idSegunda
          ? { ...c, descubierto: true }
          : c
      );

      this.paresEncontrados += 1;

      this.primeraCarta = undefined;
      this.segundaCarta = undefined;

      this.mensaje = '¡Coincidencia! Presiona INTENTAR para continuar.';

      this.verificarFin();
      return;
    }

    /* caso de error (no coinciden) */
    this.mensaje = 'No coinciden. Se volverán a tapar.';

    setTimeout(() => {

      this.cartas = this.cartas.map(c =>
        c.id === idPrimera || c.id === idSegunda
          ? { ...c, volteado: false }
          : c
      );

      this.intentosRestantes -= 1;

      this.primeraCarta = undefined;
      this.segundaCarta = undefined;

      this.verificarFin();

      if (!this.juegoTerminado) {
        this.mensaje = this.intentosRestantes > 0
          ? 'Presiona INTENTAR para continuar.'
          : 'No quedan intentos. Presiona REINICIAR para jugar otra vez.';
      }

    }, 700);
  }

  /* verifica condiciones de fin del juego */
  verificarFin(): void {

    /* victoria */
    if (this.paresEncontrados === this.paresTotal) {
      this.juegoTerminado = true;
      this.mensaje = '¡Ganaste! Descubriste todas las parejas.';
      return;
    }

    /* derrota por intentos */
    if (this.intentosRestantes <= 0) {
      this.juegoTerminado = true;
      this.mensaje = 'Se acabaron los intentos. Intenta de nuevo.';

      this.cartas = this.cartas.map(c => ({
        ...c,
        volteado: false
      }));
    }
  }
}