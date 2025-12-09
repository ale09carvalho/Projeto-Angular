import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-painel-principal',
  templateUrl: './painel-principal.component.html',
  styleUrls: ['./painel-principal.component.css']
})

export class PainelPrincipalComponent implements OnInit {

  // Lista de produtos (pode ser tipada com interface)
  produtos: any[] = [
    { id: 1, produto: 'Jogo A', descricao: 'Jogo de aventura', preco: 100, foto: 'jogo1.png' },
    { id: 2, produto: 'Jogo B', descricao: 'Jogo de estratégia', preco: 200, foto: 'jogo2.png' }
  ];

  constructor() {}

  ngOnInit(): void {
    // Aqui você pode carregar os produtos de um serviço ou API
  }

  editarProduto(id: number): void {
    console.log('Editar produto com id:', id);
    // lógica de edição
  }

  excluirProduto(id: number): void {
    console.log('Excluir produto com id:', id);
    // lógica de exclusão
    this.produtos = this.produtos.filter(p => p.id !== id);
  }
}