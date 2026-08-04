import { obterLeads } from "../services/leads.service";
import type { Lead } from "../models/lead.model";


export function LeadsView(): string {


  const leads: Lead[] = obterLeads();



  return `

    <section class="pagina">


      <h1>Leads</h1>


      <div class="acoes">

        <button 
            class="btn"
            id="novo-lead">

            + Novo Lead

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
              <th>Status</th>

            </tr>

          </thead>



          <tbody>


            ${leads.map(
              (lead: Lead) => `

                <tr>

                  <td>
                    ${lead.id}
                  </td>


                  <td>
                    ${lead.nome}
                  </td>


                  <td>
                    ${lead.email}
                  </td>


                  <td>
                    ${lead.telefone}
                  </td>


                  <td>

                    <span class="status">
                      ${lead.status}
                    </span>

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