import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // Importante para capturar datos

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css']
})
export class ContactComponent {
  // Variables para guardar lo que el usuario escribe
  contactData = {
    name: '',
    email: '',
    message: ''
  };

  // Función que se ejecuta al dar clic en enviar
  enviarMensaje() {
    if (this.contactData.name && this.contactData.email && this.contactData.message) {
      // Aquí simulamos el envío
      console.log('Datos enviados:', this.contactData);
      
      alert('¡Gracias ' + this.contactData.name + '! Tu mensaje ha sido enviado con éxito.');
      
      // Limpiamos el formulario
      this.contactData = { name: '', email: '', message: '' };
    } else {
      alert('Por favor, rellena todos los campos.');
    }
  }
}