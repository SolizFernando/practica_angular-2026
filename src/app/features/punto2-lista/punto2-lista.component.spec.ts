import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Punto2ListaComponent } from './punto2-lista.component';

describe('Punto2ListaComponent', () => {
  let component: Punto2ListaComponent;
  let fixture: ComponentFixture<Punto2ListaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Punto2ListaComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Punto2ListaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
