import Abertura from "@/components/Abertura";
import Caimento from "@/components/Caimento";
import Colecoes from "@/components/Colecoes";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { destaques } from "@/data/products";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Abertura products={destaques} />
        <Colecoes />
        <Caimento />
      </main>
      <Footer />
    </>
  );
}
