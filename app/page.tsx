import Abertura from "@/components/Abertura";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { products } from "@/data/products";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Abertura products={products} />
      </main>
      <Footer />
    </>
  );
}
