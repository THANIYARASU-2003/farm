import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Varieties from "@/components/Varieties";
import Recipes from "@/components/Recipes";
import About from "@/components/About";
import OrderForm from "@/components/OrderForm";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Varieties />
        <Recipes />
        <About />
        <OrderForm />
      </main>
      <Footer />
    </>
  );
}
