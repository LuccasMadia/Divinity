import VitrineColecao from "./VitrineColecao";
import { colecoes } from "@/data/products";

export default function Colecoes() {
  return (
    <section
      id="colecoes"
      aria-label="Coleções"
      className="scroll-mt-16 bg-[#f3f2ef] text-[#1a1a1a]"
    >
      {colecoes.map((colecao) => (
        <VitrineColecao key={colecao.slug} colecao={colecao} />
      ))}
    </section>
  );
}
