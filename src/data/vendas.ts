import { faker } from "@faker-js/faker";
import type { Venda } from "../models/venda.model";


export const vendas: Venda[] = Array.from(
  { length: 30 },

  (_, index) => ({

    id: index + 1,


    cliente:
      faker.person.fullName(),


    valor:
      Number(
        faker.finance.amount({
          min: 500,
          max: 15000,
          dec: 2
        })
      ),


    status:
      faker.helpers.arrayElement([
        "Finalizada",
        "Pendente",
        "Cancelada"
      ])

  })
);