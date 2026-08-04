import {
  describe,
  expect,
  test
} from "vitest";


import {
  criarCard
} from "../components/card";



describe(
  "Componente Card",
  () => {


    test(
      "deve criar um card com título e valor",
      () => {


        const resultado =
          criarCard(
            "Clientes",
            150
          );


        expect(
          resultado
        )
        .toContain(
          "Clientes"
        );


        expect(
          resultado
        )
        .toContain(
          "150"
        );


      }
    );


  }
);