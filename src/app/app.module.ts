import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { Punto1Component } from './features/punto1/punto1.component';
import { Punto2ListaComponent } from './features/punto2-lista/punto2-lista.component';
import { Punto3Component } from './features/punto3/punto3.component';

@NgModule({
  declarations: [],
  imports: [
    BrowserModule,
    AppComponent,
    Punto1Component,
    Punto2ListaComponent,
    Punto3Component
  ],
  providers: [],
  bootstrap: []
})
export class AppModule { }
