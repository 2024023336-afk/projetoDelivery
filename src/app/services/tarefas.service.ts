import { Injectable, signal } from '@angular/core';
import { Pedido } from '../components/shared/model/tarefa.entity';

@Injectable({ providedIn: 'root' })
export class TarefasService {
  private readonly _items = signal<Pedido[]>([]);
  readonly items = this._items.asReadonly();

  add(dados: Omit<Pedido, 'id'>): void {
    this._items.update(items => [...items, { id: crypto.randomUUID(), ...dados }]);
  }

  update(id: string, dados: Omit<Pedido, 'id'>): void {
    this._items.update(items => items.map(item => item.id === id ? { ...item, ...dados } : item));
  }

  remove(id: string): void {
    this._items.update(items => items.filter(item => item.id !== id));
  }
}
