import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  imports: [CommonModule, FormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.scss'
})
export class Contact {
  messageSent = false;

  formData = {
    name: '',
    email: '',
    subject: '',
    message: ''
  };

  sendMessage() {
    if (this.formData.name && this.formData.email && this.formData.message) {
      console.log('Message envoyé :', this.formData);
      this.messageSent = true;
      this.formData = { name: '', email: '', subject: '', message: '' };
      setTimeout(() => this.messageSent = false, 4000);
    }
  }
}