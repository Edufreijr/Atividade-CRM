import { DashboardView } from "./views/dashboard.view";
import { ClientesView } from "./views/clientes.view";
import { ContaView } from "./views/conta.view";
import { RelatoriosView } from "./views/relatorios.view";
import { EditarClienteView } from "./views/editar-cliente.view";
import { LeadsView } from "./views/leads.view";
import { NovoClienteView } from "./views/novo-cliente.view";
import { NovoLeadView } from "./views/novo-lead.view";
export function Router(){


  const rota =
    window.location.hash
      .replace("#/", "")
      || "dashboard";



  const partes =
    rota.split("/");



  const pagina = partes[0];



  switch(pagina){



    case "clientes":

      return ClientesView();



    case "contas":

      return ContaView();



    case "relatorios":

      return RelatoriosView();



    case "editar-cliente":


      const id =
        Number(partes[1]);


      return EditarClienteView(id);

    case "novo-cliente":

        return NovoClienteView();
    case "novo-lead":

        return NovoLeadView();

    case "leads":

        return LeadsView();

    
    
    default:

      return DashboardView();


  }


}