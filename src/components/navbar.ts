export function criarNavbar() {
  return `
    <nav class="navbar">
      <div class="logo">
        🏦 EDUBANK CRM
      </div>

      <ul class="menu">
        <li><a href="#/">Dashboard</a></li>
        <li><a href="#/clientes">Clientes</a></li>
        <li><a href="#/contas">Contas</a></li>
        <li><a href="#/leads">Leads</a></li>
        <li><a href="#/relatorios">Relatórios</a></li>
      </ul>
    </nav>
  `;
}