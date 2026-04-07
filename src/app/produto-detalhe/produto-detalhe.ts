import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-produto-detalhe',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './produto-detalhe.html'
})
export class ProdutoDetalheComponent implements OnInit {
  produto: any;
  dados = [
    { id: 1, nome: 'Rímel', preco: 100, descricao: 'Cor Preta', emEstoque: true },
    { id: 2, nome: 'Base Líquida', preco: 150, descricao: 'Em 5 tonalidades diferentes', emEstoque: true },
    { id: 3, nome: 'Batom matte', preco: 80, descricao: 'Em 10 tonalidades diferentes', emEstoque: false }
  ];
  constructor(private route: ActivatedRoute) {}
  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.produto = this.dados.find(p => p.id === id);
  }
}
