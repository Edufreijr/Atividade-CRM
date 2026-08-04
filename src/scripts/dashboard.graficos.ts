import Chart from "chart.js/auto";
import { leads } from "../data/leads";
import { vendas } from "../data/vendas";


export function carregarGraficosDashboard(){


  const graficoLeads =
    document.getElementById("graficoLeads") as HTMLCanvasElement;


  const graficoVendas =
    document.getElementById("graficoVendas") as HTMLCanvasElement;



  if(!graficoLeads || !graficoVendas)
    return;



  new Chart(graficoLeads, {

    type: "doughnut",

    data: {

      labels:[
        "Novo",
        "Negociação",
        "Convertido"
      ],

      datasets:[{

        data:[

          leads.filter(
            l => l.status === "Novo"
          ).length,


          leads.filter(
            l => l.status === "Negociação"
          ).length,


          leads.filter(
            l => l.status === "Convertido"
          ).length

        ]

      }]

    }

  });



  new Chart(graficoVendas, {

    type:"bar",

    data:{

      labels:[
        "Finalizada",
        "Pendente",
        "Cancelada"
      ],


      datasets:[{

        label:"Vendas",

        data:[

          vendas.filter(
            v => v.status === "Finalizada"
          ).length,


          vendas.filter(
            v => v.status === "Pendente"
          ).length,


          vendas.filter(
            v => v.status === "Cancelada"
          ).length

        ]

      }]

    }

  });


}