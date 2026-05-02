/* ===== imports ===== */
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';

/* ===== decorador del componente ===== */
@Component({
  selector: 'app-footer',  
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.css'
})

/* ===== clase del componente ===== */
export class FooterComponent {
  
  /* ===== propiedades ===== */
  newsletterForm: FormGroup;
  isSubmitting = false;
  showSpinner = false;
  showModal = false;

  /* ===== constructor ===== */
  constructor(private fb: FormBuilder) {
    // Iniciamos el formulario con validaciones
    this.newsletterForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]]
    });
  }

  /* ===== métodos ===== */
  // Método para manejar la entrada del email
  onEmailInput() {
    const emailControl = this.newsletterForm.get('email');
    if (emailControl?.valid) {
      emailControl.setErrors(null); // Elimina el error si es válido
    } else {
      emailControl?.setErrors({ invalid: true }); // Muestra el error si no es válido
    }
  }

  // Método para manejar el envío del formulario
  onSubmit() {
  if (this.newsletterForm.invalid) {
    return;
  }

  this.isSubmitting = true;
  this.showSpinner = true;

  setTimeout(() => {
    this.isSubmitting = false;
    this.showSpinner = false;
    this.showModal = true;

    // Reset del formulario
    this.newsletterForm.reset();
    this.newsletterForm.markAsPristine();
    this.newsletterForm.markAsUntouched();

  }, 2000);
}

  // Método para cerrar el modal
  closeModal() {
    this.showModal = false;
  }
  
}
