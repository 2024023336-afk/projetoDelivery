import { Routes } from '@angular/router';
import { PaginaInicial } from './components/screens/paginaInicial/paginaInicial';
import { Tarefas } from './components/screens/tarefas/tarefas';
import { Cardapio } from './components/screens/cardapio/cardapio';

export const routes: Routes = [
  { path: '', component: PaginaInicial },
  { path: 'cardapio', component: Cardapio },
  { path: 'pedidos', component: Tarefas },
  { path: '**', redirectTo: '' },
];
