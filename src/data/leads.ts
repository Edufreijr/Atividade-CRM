import { faker } from "@faker-js/faker";
import type { Lead } from "../models/lead.model";


export const leads: Lead[] = Array.from(
  { length: 20 },

  (_, index) => ({

    id: index + 1,

    nome:
      faker.person.fullName(),

    email:
      faker.internet.email(),

    telefone:
      faker.phone.number(),

    status:
      faker.helpers.arrayElement([
        "Novo",
        "Contato realizado",
        "Negociação",
        "Convertido"
      ])

  })
);