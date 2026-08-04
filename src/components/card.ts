export function criarCard(
  titulo: string,
  valor: number | string
): string {

  return `
    <div class="card">

      <h3>
        ${titulo}
      </h3>

      <p>
        ${valor}
      </p>

    </div>
  `;
}