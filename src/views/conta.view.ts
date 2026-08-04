import { contas } from "../data/contas";


export function ContaView(): string {


  return `

    <section class="pagina">


      <h1>
        Contas
      </h1>



      <div class="tabela-container">


        <table>


          <thead>

            <tr>

              <th>ID</th>

              <th>Cliente ID</th>

              <th>Tipo</th>

              <th>Agência</th>

              <th>Número</th>

              <th>Saldo</th>

            </tr>

          </thead>




          <tbody>


            ${contas.map(
              (conta)=>`

                <tr>


                  <td>
                    ${conta.id}
                  </td>



                  <td>
                    ${conta.clienteId}
                  </td>



                  <td>
                    ${conta.tipo}
                  </td>



                  <td>
                    ${conta.agencia}
                  </td>



                  <td>
                    ${conta.numero}
                  </td>



                  <td>
                    R$ ${conta.saldo.toLocaleString(
                      "pt-BR",
                      {
                        minimumFractionDigits:2
                      }
                    )}
                  </td>



                </tr>

              `
            ).join("")}



          </tbody>



        </table>



      </div>



    </section>

  `;

}