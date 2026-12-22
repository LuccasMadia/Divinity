import Link from "next/link";
import Header from "@/components/Header";

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="flex min-h-[calc(100svh-4rem)] flex-col items-start justify-center px-5 lg:px-10">
        <h1 className="nome-peca max-w-[12ch] text-[min(11vw,7rem)]">
          Essa página não está na coleção
        </h1>
        <Link
          href="/#colecoes"
          className="mt-10 flex h-12 items-center rounded bg-texto px-6 font-semibold text-fundo underline-offset-4 hover:underline"
        >
          Ver as coleções
        </Link>
      </main>
    </>
  );
}
