import { Routes } from '@angular/router';
import { Punto1Component } from './features/punto1/punto1.component';
import { Punto2ListaComponent } from './features/punto2-lista/punto2-lista.component';
import { Punto3Component } from './features/punto3/punto3.component';
import { CursoComponent } from './features/curso/curso.component';

export const routes: Routes = [  
  { 
    path: 'punto1', 
    component: Punto1Component 
  },
  { 
    path: 'punto2-lista', 
    component: Punto2ListaComponent 
  },
  { 
    path: 'punto3', 
    component: Punto3Component 
  },
  {
    path: 'curso',  
    component: CursoComponent
  }

];
