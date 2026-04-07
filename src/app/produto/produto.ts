import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-produto',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './produto.html',
})
export class Produto {
  produtos = [
    { id: 1, nome: 'Rímel', preco: 100, descricao: 'Cor: Preta', emEstoque: true },
    { id: 2, nome: 'Base Líquida', preco: 150, descricao: 'Em 5 tonalidades diferentes', emEstoque: true },
    { id: 3, nome: 'Batom matte', preco: 80, descricao: 'Em 10 tonalidades diferentes', emEstoque: false }
  ];
  constructor(private router: Router) {}
  comprar(id: number) {
    this.router.navigate(['/produto-detalhe', id]);
  }
}
