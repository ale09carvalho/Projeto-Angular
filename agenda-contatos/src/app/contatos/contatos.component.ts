import { Component } from '@angular/core';

// Interface que define a estrutura de um contato
interface Contato {
  nome: string;
  telefone: string;
}

@Component({
  // selector: define a tag HTML personalizada que representa o componente.
  // Esse nome será usado assim: <app-contatos></app-contatos>
  selector: 'app-contatos',

  // templateUrl: indica o arquivo HTML que contém o layout do componente
  templateUrl: './contatos.component.html',

  // styleUrls: lista de arquivos CSS usados para estilizar o componente
  styleUrls: ['./contatos.component.css']
})
// Classe do componente.
// Aqui ficam a lógica, variáveis e métodos do componente.
export class ContatosComponent {
  contatos: Contato[] = [];   // agora usa a interface correta

  novoNome: string = '';
  novoTelefone: string = '';

  adicionarContato() {
    const nome = this.novoNome.trim();      // retirar espaços
    const telefone = this.novoTelefone.trim();

    // Só adiciona se os dois campos estiverem preenchidos
    if (nome === '' || telefone === '') return;

    this.contatos.push({ nome, telefone });
    this.novoNome = ' ';
    this.novoTelefone = ' ';
  }

  // Esse método remove UM contato específico da lista.
  removerContato(index: number) {
    // index: number é a posição do contato no array
    this.contatos.splice(index, 1);
  }
}