export interface Transacao {

  id: number;

  contaId: number;

  tipo: "Entrada" | "Saida";

  valor: number;

  descricao: string;

  data: string;

}