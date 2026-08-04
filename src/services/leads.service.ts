import { leads } from "../data/leads";
import type { Lead } from "../models/lead.model";


export function obterLeads(): Lead[] {

  return leads;

}



export function buscarLeadPorId(
  id: number
): Lead | undefined {

  return leads.find(
    (lead) => lead.id === id
  );

}



export function adicionarLead(
  lead: Lead
): void {

  leads.push(lead);

}



export function atualizarLead(
  id: number,
  dadosAtualizados: Partial<Lead>
): void {

  const lead = leads.find(
    (lead) => lead.id === id
  );


  if (lead) {

    Object.assign(
      lead,
      dadosAtualizados
    );

  }

}



export function removerLead(
  id: number
): void {

  const indice = leads.findIndex(
    (lead) => lead.id === id
  );


  if (indice !== -1) {

    leads.splice(indice, 1);

  }

}