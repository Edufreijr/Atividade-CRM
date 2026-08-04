export function NovoClienteView(): string {


  return `

    <section class="pagina">


      <h1>Novo Cliente</h1>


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



        <button 
          class="btn"
          id="salvar-novo-cliente">

          Salvar Cliente

        </button>


      </div>


    </section>

  `;

}