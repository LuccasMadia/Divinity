import Image from "next/image";
import TabelaMedidas from "./TabelaMedidas";

const detalhes = [
  { titulo: "Tecido", texto: "algodão encorpado" },
  { titulo: "Gola", texto: "canelada e firme" },
  { titulo: "Modelagem", texto: "ombro caído e manga até o cotovelo" },
];

export default function Caimento() {
  return (
    <section
      id="caimento"
      className="grid scroll-mt-16 bg-fundo text-texto lg:grid-cols-2"
    >
      <div className="relative aspect-square lg:aspect-auto lg:min-h-[760px]">
        <Image
          src="/images/camiseta-over-fe.webp"
          alt="Camiseta marrom vista de perto, com ombro caído e barra longa"
          fill
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover object-bottom"
        />
      </div>
      <div className="flex flex-col justify-center px-5 py-16 lg:px-16">
        <h2 className="nome-peca text-[min(10.5vw,4.5rem)] lg:text-[min(4.6vw,5rem)]">
          Ampla no corpo, firme na forma
        </h2>
        <dl className="my-12 grid gap-4 text-lg">
          {detalhes.map((d) => (
            <div key={d.titulo} className="grid grid-cols-[7.5rem_1fr] gap-4">
              <dt className="font-semibold">{d.titulo}</dt>
              <dd>{d.texto}</dd>
            </div>
          ))}
        </dl>
        <TabelaMedidas />
      </div>
    </section>
  );
}
