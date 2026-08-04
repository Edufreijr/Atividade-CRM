import { faker } from "@faker-js/faker";
import type { Conta } from "../models/conta.model";


export const contas: Conta[] =
  Array.from(
    { length: 20 },
    (_, index) => ({

      id: index + 1,

      clienteId: faker.number.int({
        min: 1,
        max: 20
      }),

      agencia:
        faker.number.int({
          min: 1000,
          max: 9999
        }).toString(),

      numero:
        faker.finance.accountNumber(),

      tipo:
        faker.helpers.arrayElement([
          "Corrente",
          "Poupança"
        ]),

      saldo:
        Number(
          faker.finance.amount({
            min: 100,
            max: 50000,
            dec: 2
          })
        )

    })
  );