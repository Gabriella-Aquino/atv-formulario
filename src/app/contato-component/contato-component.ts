import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { email } from '@angular/forms/signals';

@Component({
  selector: 'app-contato-component',
  imports: [FormsModule],
  templateUrl: './contato-component.html',
  styleUrl: './contato-component.css',
})
export class ContatoComponent {
  contato = {
    nome: '',
    email: '',
    assunto: '',
    mensagem: '',
  };

  onSubmit = (data: NgForm) => {
    console.log('formulário enviado');
    console.log(this.contato);
  };
}
