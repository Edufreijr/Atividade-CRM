import { faker } from "@faker-js/faker";
import type { Cliente } from "../models/cliente.model";



export const clientes: Cliente[] = Array.from(
  { length: 20 },

  (_, index) => ({

    id: index + 1,


    nome:
      faker.person.fullName(),


    email:
      faker.internet.email(),


    telefone:
      faker.phone.number(),


    cpf:
      faker.string.numeric(11),


    dataCadastro:
      faker.date
        .past()
        .toISOString()
        .split("T")[0]


  })
);