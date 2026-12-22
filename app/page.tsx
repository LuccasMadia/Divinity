import Abertura from "@/components/Abertura";
import Caimento from "@/components/Caimento";
import Colecao from "@/components/Colecao";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { products } from "@/data/products";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Abertura products={products} />
        <Colecao products={products} />
        <Caimento />
      </main>
      <Footer />
    </>
  );
}
