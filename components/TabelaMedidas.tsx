const medidas = [
  { tamanho: "P", largura: 56, comprimento: 72 },
  { tamanho: "M", largura: 59, comprimento: 74 },
  { tamanho: "G", largura: 62, comprimento: 76 },
  { tamanho: "GG", largura: 65, comprimento: 78 },
];

export default function TabelaMedidas() {
  return (
    <table className="w-full max-w-md text-left">
      <caption className="pb-3 text-left text-lg font-semibold">
        Medidas da peça em centímetros
      </caption>
      <thead>
        <tr className="border-b-2 border-current">
          <th scope="col" className="py-2 font-semibold">Tamanho</th>
          <th scope="col" className="py-2 font-semibold">Largura</th>
          <th scope="col" className="py-2 font-semibold">Comprimento</th>
        </tr>
      </thead>
      <tbody>
        {medidas.map((m) => (
          <tr key={m.tamanho}>
            <th scope="row" className="py-2 font-semibold">{m.tamanho}</th>
            <td className="py-2 tabular-nums">{m.largura}</td>
            <td className="py-2 tabular-nums">{m.comprimento}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
