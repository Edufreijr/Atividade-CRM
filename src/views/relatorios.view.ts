import { vendas } from "../data/vendas";
import type { Venda } from "../models/venda.model";


export function RelatoriosView(): string {


  const totalVendas =
    vendas.reduce(
      (
        total: number,
        venda: Venda
      ) => total + venda.valor,
      0
    );


  const vendasFinalizadas =
    vendas.filter(
      (venda: Venda) =>
        venda.status === "Finalizada"
    ).length;



  return `

    <section class="pagina">


      <h1>Relatórios</h1>




      <div class="cards-relatorios">



        <div class="card">

          <h3>
            Total vendido
          </h3>

          <p>
            R$ ${totalVendas.toFixed(2)}
          </p>

        </div>





        <div class="card">

          <h3>
            Vendas finalizadas
          </h3>

          <p>
            ${vendasFinalizadas}
          </p>

        </div>





        <div class="card">

          <h3>
            Quantidade de vendas
          </h3>

          <p>
            ${vendas.length}
          </p>

        </div>




      </div>





      <div class="tabela-container">



        <table>



          <thead>

            <tr>

              <th>ID</th>
              <th>Cliente</th>
              <th>Valor</th>
              <th>Status</th>

            </tr>

          </thead>





          <tbody>


            ${
              vendas.map(
                (venda: Venda) => `

                <tr>


                  <td>
                    ${venda.id}
                  </td>



                  <td>
                    ${venda.cliente}
                  </td>



                  <td>
                    R$ ${venda.valor.toFixed(2)}
                  </td>



                  <td>
                    ${venda.status}
                  </td>



                </tr>

                `
              ).join("")
            }



          </tbody>



        </table>



      </div>



    </section>


  `;

}