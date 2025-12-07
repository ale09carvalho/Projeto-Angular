import { Component } from '@angular/core';

@Component({
  selector: 'app-tarefas',
  templateUrl: './tarefas.component.html',
  styleUrls: ['./tarefas.component.css']
})
export class TarefasComponent {
  novaTarefa: string = '';
  tarefas: string[] = [];

  adicionarTarefa(){
    const valor = this.novaTarefa.trim(); //trim()- metodo do JS que remove espaço no inio e no fim
    if(valor !==''){
      this.tarefas.push(this.novaTarefa); // push(valor) ai adcionar valor na lista
      this.novaTarefa='';
    }
  }
  removerTarefa(index: number){
    this.tarefas.splice(index,1 );
  }
  
}



