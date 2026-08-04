export function NovoLeadView(): string {


  return `

    <section class="pagina">


      <h1>
        Novo Lead
      </h1>



      <div class="formulario">


        <label>
          Nome
        </label>

        <input id="nome">



        <label>
          Email
        </label>

        <input id="email">



        <label>
          Telefone
        </label>

        <input id="telefone">



        <label>
          Status
        </label>


        <select id="status">

          <option>
            Novo
          </option>

          <option>
            Contato realizado
          </option>

          <option>
            Negociação
          </option>

          <option>
            Convertido
          </option>

        </select>



        <button
          class="btn"
          id="salvar-lead">

          Salvar Lead

        </button>


      </div>


    </section>

  `;

}