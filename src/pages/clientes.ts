export interface Cliente {
    id: number;
    nome: string;
    cpf: string;
    telefone: string;
    conta: string;
    status: string;
}

export const clientes: Cliente[] = [
    {
        id: 1,
        nome: "João Silva",
        cpf: "123.456.789-00",
        telefone: "(11) 99999-1111",
        conta: "Corrente",
        status: "Ativo"
    },
    {
        id: 2,
        nome: "Maria Oliveira",
        cpf: "987.654.321-00",
        telefone: "(11) 98888-2222",
        conta: "Poupança",
        status: "Ativo"
    },
    {
        id: 3,
        nome: "Carlos Souza",
        cpf: "456.789.123-00",
        telefone: "(21) 97777-3333",
        conta: "Corrente",
        status: "Bloqueado"
    },
    {
        id: 4,
        nome: "Ana Costa",
        cpf: "789.123.456-00",
        telefone: "(31) 96666-4444",
        conta: "Premium",
        status: "Ativo"
    }
];