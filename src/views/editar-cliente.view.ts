import { buscarClientePorId } from "../services/cliente.service";


export function EditarClienteView(id: number): string {


  const cliente = buscarClientePorId(id);



  if (!cliente) {

    return `

      <section class="pagina">

        <h1>Cliente não encontrado</h1>

      </section>

    `;

  }



  return `

    <section class="pagina">


      <h1>Editar Cliente</h1>



      <div class="formulario">


        <label>
          Nome
        </label>


        <input
          id="nome"
          value="${cliente.nome}"
        >



        <label>
          Email
        </label>


        <input
          id="email"
          value="${cliente.email}"
        >



        <label>
          Telefone
        </label>


        <input
          id="telefone"
          value="${cliente.telefone}"
        >



        <button
          class="btn"
          id="salvar-cliente">

          Salvar alterações

        </button>



      </div>



    </section>

  `;

}