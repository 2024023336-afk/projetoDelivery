export interface Pedido {
  id: string;
  cliente: string;
  produto: string;
  quantidade: number;
  valor: number;
  status: 'Recebido' | 'Em preparo' | 'Saiu para entrega' | 'Entregue';
}
