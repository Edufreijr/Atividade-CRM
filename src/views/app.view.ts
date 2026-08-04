import { criarNavbar } from "../components/navbar";
import { criarFooter } from "../components/footer";


export function AppView(conteudo:string){

    return `
        <div class="app">

            ${criarNavbar()}

            <div class="content">

                <div class="page-content">
                    ${conteudo}
                </div>

                ${criarFooter()}

            </div>

        </div>
    `;
}