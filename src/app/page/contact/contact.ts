import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormGroup, FormControl, Validators, ReactiveFormsModule } from '@angular/forms';


@Component({
  selector: 'app-contact',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class Contact implements OnInit  {
  
  contactForm!: FormGroup; 

  constructor() { }

  ngOnInit(): void {
    // 🟢 Inicialização do FormGroup (onde os FormControls são criados)
    this.contactForm = new FormGroup({
      name: new FormControl('', [
        Validators.required, 
        Validators.minLength(3)
      ]),
      
      email: new FormControl('', [
        Validators.required, 
        Validators.email
      ]),
      
      message: new FormControl('', [
        Validators.required
      ])
    });
  }

  onSubmit() {
    if (this.contactForm.valid) {
      console.log('Formulário Enviado!', this.contactForm.value);
      alert('Mensagem enviada com sucesso! (Veja o console)');
      this.contactForm.reset();
    } else {
      // Força a exibição dos erros no template
      this.contactForm.markAllAsTouched();
      alert('Por favor, preencha todos os campos obrigatórios corretamente.');
    }
  }

  // Propriedade auxiliar para acessar os controles no HTML
  get f() { 
    return this.contactForm.controls; 
  }
}