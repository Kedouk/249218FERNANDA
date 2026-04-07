import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Produto } from './produto/produto';
import { Sobre } from './sobre/sobre';
import { ProdutoDetalheComponent } from './produto-detalhe/produto-detalhe';

export const routes: Routes = [
  { path: 'home', component: Home },
  { path: 'produtos', component: Produto },
  { path: 'sobre', component: Sobre },
  { path: 'produto-detalhe/:id', component: ProdutoDetalheComponent },
  { path: '', redirectTo: '/home', pathMatch: 'full' }
];