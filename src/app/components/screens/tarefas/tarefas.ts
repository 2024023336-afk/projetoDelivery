import { Component, inject, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Title } from '../../shared/title/title';
import { TarefasService } from '../../../services/tarefas.service';
import { Pedido } from '../../shared/model/tarefa.entity';
import { CARDAPIO } from '../cardapio/cardapio';

@Component({
  imports: [Title, FormsModule, CurrencyPipe],
  standalone: true,
  selector: 'app-tarefas',
  styleUrl: './tarefas.css',
  templateUrl: './tarefas.html',
})
export class Tarefas {
  readonly pedidosService = inject(TarefasService);
  readonly editandoId = signal<string | null>(null);
  readonly cardapio = CARDAPIO;
  cliente = '';
  produto = '';
  quantidade = 1;
  valor = 0;
  status: Pedido['status'] = 'Recebido';

  selecionarProduto(): void {
    const item = this.cardapio.find(opcao => opcao.nome === this.produto);
    if (item) this.valor = Number((item.valor * this.quantidade).toFixed(2));
  }

  atualizarQuantidade(): void {
    this.selecionarProduto();
  }

  salvar(): void {
    if (!this.cliente.trim() || !this.produto.trim() || this.quantidade < 1 || this.valor < 0) return;
    const dados = {
      cliente: this.cliente.trim(),
      produto: this.produto.trim(),
      quantidade: Number(this.quantidade),
      valor: Number(this.valor),
      status: this.status,
    };
    if (this.editandoId()) {
      this.pedidosService.update(this.editandoId()!, dados);
    } else {
      this.pedidosService.add(dados);
    }
    this.limpar();
  }

  editar(pedido: Pedido): void {
    this.editandoId.set(pedido.id);
    this.cliente = pedido.cliente;
    this.produto = pedido.produto;
    this.quantidade = pedido.quantidade;
    this.valor = pedido.valor;
    this.status = pedido.status;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  excluir(id: string): void {
    if (confirm('Deseja realmente excluir este pedido?')) this.pedidosService.remove(id);
  }

  limpar(): void {
    this.editandoId.set(null);
    this.cliente = '';
    this.produto = '';
    this.quantidade = 1;
    this.valor = 0;
    this.status = 'Recebido';
  }

  trackPedido(_: number, pedido: Pedido): string { return pedido.id; }
}
