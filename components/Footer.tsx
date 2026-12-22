export default function Footer() {
  return (
    <footer
      id="sobre-o-projeto"
      className="scroll-mt-16 bg-fundo px-5 pb-10 pt-20 text-texto lg:px-10 lg:pt-28"
    >
      <p className="nome-peca text-[15vw] lg:text-[12vw]">Divinity</p>
      <p className="mt-8 max-w-[46ch] text-lg leading-relaxed">
        Projeto demonstrativo feito por{" "}
        <a
          href="https://www.luccasmadia.com.br"
          className="font-semibold underline underline-offset-4"
        >
          Luccas Madia
        </a>
        . A Divinity não é uma loja real.
      </p>
    </footer>
  );
}
