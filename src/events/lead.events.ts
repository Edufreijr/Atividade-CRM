import { removerLead } from "../services/leads.service";


export function configurarEventosLeads(): void {

  const botoesExcluir = document.querySelectorAll(
    ".btn-excluir"
  );


  botoesExcluir.forEach((botao) => {

    botao.addEventListener("click", () => {

      const id = Number(
        (botao as HTMLElement).dataset.id
      );


      removerLead(id);

      location.reload();

    });

  });

}