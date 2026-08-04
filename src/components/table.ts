export function criarTabela(
  cabecalhos: string[],
  linhas: string[][]
) {

  const header = cabecalhos
    .map(
      (item) => `
        <th>
          ${item}
        </th>
      `
    )
    .join("");

  const body = linhas
    .map(
      (linha) => `
        <tr>
          ${linha
            .map(
              (coluna) => `
                <td>
                  ${coluna}
                </td>
              `
            )
            .join("")}
        </tr>
      `
    )
    .join("");

  return `
    <table class="tabela">

      <thead>
        <tr>
          ${header}
        </tr>
      </thead>

      <tbody>
        ${body}
      </tbody>

    </table>
  `;
}