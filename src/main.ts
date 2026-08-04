import "./css/style.css";
import "./css/dashboard.css";

import { carregarGraficosDashboard } from "./scripts/dashboard.graficos";
import {
  adicionarLead
} from "./services/leads.service";
import { AppView } from "./views/app.view";
import { Router } from "./router";

import {
  removerCliente,
  atualizarCliente,
  adicionarCliente
} from "./services/cliente.service";



function carregarApp(){


  const app =
    document.querySelector<HTMLDivElement>(
      "#app"
    );


  if(!app) return;



  app.innerHTML =
    AppView(
      Router()
    );



  ativarEventosClientes();

  ativarEventosEditarCliente();

  ativarNovoCliente();


  carregarGraficosDashboard();
    ativarNovoLead();

}



function ativarNovoLead(){


  const botao =
    document.getElementById(
      "novo-lead"
    );


  if(botao){

    botao.addEventListener(
      "click",
      ()=>{

        window.location.hash =
          "#/novo-lead";

      }
    );

  }




  const salvar =
    document.getElementById(
      "salvar-lead"
    );


  if(salvar){

    salvar.addEventListener(
      "click",
      ()=>{


        const nome =
          document.querySelector<HTMLInputElement>(
            "#nome"
          )?.value || "";



        const email =
          document.querySelector<HTMLInputElement>(
            "#email"
          )?.value || "";



        const telefone =
          document.querySelector<HTMLInputElement>(
            "#telefone"
          )?.value || "";



        const status =
          document.querySelector<HTMLSelectElement>(
            "#status"
          )?.value || "Novo";



        adicionarLead({

          id: Date.now(),

          nome,

          email,

          telefone,

          status

        });



        window.location.hash =
          "#/leads";


      }
    );

  }


}




function ativarEventosClientes(){


  document
    .querySelectorAll(".btn-editar")
    .forEach((botao)=>{


      botao.addEventListener(
        "click",
        ()=>{


          const id =
            Number(
              botao.getAttribute("data-id")
            );



          window.location.hash =
            "#/editar-cliente/" + id;


        }
      );


    });






  document
    .querySelectorAll(".btn-excluir")
    .forEach((botao)=>{


      botao.addEventListener(
        "click",
        ()=>{


          const id =
            Number(
              botao.getAttribute("data-id")
            );



          removerCliente(id);



          carregarApp();


        }
      );


    });


}









function ativarEventosEditarCliente(){


  const botao =
    document.getElementById(
      "salvar-cliente"
    );



  if(!botao) return;



  botao.addEventListener(
    "click",
    ()=>{


      const id =
        Number(
          window.location.hash.split("/")[2]
        );



      const nomeInput =
        document.querySelector<HTMLInputElement>(
          "#nome"
        );


      const emailInput =
        document.querySelector<HTMLInputElement>(
          "#email"
        );


      const telefoneInput =
        document.querySelector<HTMLInputElement>(
          "#telefone"
        );



      if(
        !nomeInput ||
        !emailInput ||
        !telefoneInput
      ){

        return;

      }



      atualizarCliente(
        id,
        {

          nome: nomeInput.value,

          email: emailInput.value,

          telefone: telefoneInput.value

        }
      );



      window.location.hash =
        "#/clientes";


    }
  );


}









function ativarNovoCliente(){


  const botaoNovo =
    document.getElementById(
      "novo-cliente"
    );



  if(botaoNovo){


    botaoNovo.addEventListener(
      "click",
      ()=>{


        window.location.hash =
          "#/novo-cliente";


      }
    );


  }






  const salvar =
    document.getElementById(
      "salvar-novo-cliente"
    );



  if(salvar){


    salvar.addEventListener(
      "click",
      ()=>{


        const nomeInput =
          document.querySelector<HTMLInputElement>(
            "#nome"
          );


        const emailInput =
          document.querySelector<HTMLInputElement>(
            "#email"
          );


        const telefoneInput =
          document.querySelector<HTMLInputElement>(
            "#telefone"
          );



        if(
          !nomeInput ||
          !emailInput ||
          !telefoneInput
        ){

          return;

        }




        adicionarCliente({

          id: Date.now(),

          nome: nomeInput.value,

          email: emailInput.value,

          telefone: telefoneInput.value,

          cpf: "",

          dataCadastro: new Date().toISOString()

        });





        window.location.hash =
          "#/clientes";


      }
    );


  }


}









carregarApp();






window.addEventListener(
  "hashchange",
  ()=>{


    carregarApp();


  }
);