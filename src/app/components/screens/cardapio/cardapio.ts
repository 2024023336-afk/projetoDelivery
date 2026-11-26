import { Component } from '@angular/core';
import { CurrencyPipe } from '@angular/common';

export interface ItemCardapio {
  nome: string;
  descricao: string;
  valor: number;
  categoria: string;
}

export const CARDAPIO: ItemCardapio[] = [
  { nome: 'X-Burger', descricao: 'Pão, hambúrguer, queijo e molho especial', valor: 18.90, categoria: 'Hambúrgueres' },
  { nome: 'X-Salada', descricao: 'Pão, hambúrguer, queijo, alface e tomate', valor: 21.90, categoria: 'Hambúrgueres' },
  { nome: 'X-Bacon', descricao: 'Pão, hambúrguer, queijo e bacon', valor: 24.90, categoria: 'Hambúrgueres' },
  { nome: 'Batata frita', descricao: 'Porção individual de batatas fritas', valor: 12.00, categoria: 'Acompanhamentos' },
  { nome: 'Nuggets', descricao: 'Porção com 6 unidades', valor: 14.00, categoria: 'Acompanhamentos' },
  { nome: 'Refrigerante lata', descricao: 'Lata de 350 ml', valor: 6.00, categoria: 'Bebidas' },
  { nome: 'Suco natural', descricao: 'Suco natural de 300 ml', valor: 8.00, categoria: 'Bebidas' },
  { nome: 'Água mineral', descricao: 'Garrafa de 500 ml', valor: 4.00, categoria: 'Bebidas' },
];

@Component({
  imports: [CurrencyPipe],
  standalone: true,
  selector: 'app-cardapio',
  styleUrl: './cardapio.css',
  templateUrl: './cardapio.html',
})
export class Cardapio {
  readonly itens = CARDAPIO;
}
