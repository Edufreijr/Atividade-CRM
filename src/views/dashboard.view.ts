import { obterResumoDashboard } from "../services/dashboard.service";


export function DashboardView(): string {

  const resumo = obterResumoDashboard();


  return `

    <section class="pagina">

      <h1>Dashboard</h1>


      <div class="cards-dashboard">


        <div class="card">
          <h3>Clientes</h3>
          <span>${resumo.clientes}</span>
        </div>


        <div class="card">
          <h3>Contas</h3>
          <span>${resumo.contas}</span>
        </div>


        <div class="card">
          <h3>Leads</h3>
          <span>${resumo.leads}</span>
        </div>


        <div class="card">
          <h3>Vendas</h3>
          <span>${resumo.vendas}</span>
        </div>


      </div>



      <div class="graficos">


        <div class="card-grafico">

          <h3>Status dos Leads</h3>

          <canvas id="graficoLeads"></canvas>

        </div>



        <div class="card-grafico">

          <h3>Status das Vendas</h3>

          <canvas id="graficoVendas"></canvas>

        </div>


      </div>


    </section>

  `;
}