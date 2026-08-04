import { obterClientes } from "../services/cliente.service";
import type { Cliente } from "../models/cliente.model";


export function ClientesView(): string {


  const clientes: Cliente[] = obterClientes();


  return `

    <section class="pagina">


      <h1>Clientes</h1>



      <div class="acoes">

        <button 
        class="btn"
        id="novo-cliente">

        + Novo Cliente

        </button>

      </div>




      <div class="tabela-container">


        <table>


          <thead>

            <tr>

              <th>ID</th>
              <th>Nome</th>
              <th>Email</th>
              <th>Telefone</th>
              <th>CPF</th>
              <th>Data Cadastro</th>
              <th>Ações</th>

            </tr>

          </thead>




          <tbody>


            ${
              clientes
                .map(
                  (cliente) => `

                  <tr>


                    <td>
                      ${cliente.id}
                    </td>


                    <td>
                      ${cliente.nome}
                    </td>


                    <td>
                      ${cliente.email}
                    </td>


                    <td>
                      ${cliente.telefone}
                    </td>


                    <td>
                      ${cliente.cpf}
                    </td>


                    <td>
                      ${cliente.dataCadastro}
                    </td>



                    <td>


                      <button
                        class="btn-editar"
                        data-id="${cliente.id}">
                        Editar
                      </button>



                      <button
                        class="btn-excluir"
                        data-id="${cliente.id}">
                        Excluir
                      </button>


                    </td>


                  </tr>

                `
                )
                .join("")
            }


          </tbody>


        </table>


      </div>



      <script>


        document
          .querySelectorAll(".btn-editar")
          .forEach((botao) => {


            botao.addEventListener(
              "click",
              () => {


                const id = Number(
                  botao.getAttribute("data-id")
                );


                window.location.hash =
                  "#/editar-cliente/" + id;


              }
            );


          });





        document
          .querySelectorAll(".btn-excluir")
          .forEach((botao) => {


            botao.addEventListener(
              "click",
              () => {


                const id = Number(
                  botao.getAttribute("data-id")
                );


                console.log(
                  "Excluir cliente:",
                  id
                );


              }
            );


          });



      </script>


    </section>

  `;

}