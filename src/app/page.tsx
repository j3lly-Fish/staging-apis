import Header from "@/components/sections/Header";
import Hero from "@/components/sections/Hero";
import ValueProposition from "@/components/sections/ValueProposition";
import Features from "@/components/sections/Features";
import ProductTiers from "@/components/sections/ProductTiers";
import Integrations from "@/components/sections/Integrations";
import PricingCalculator from "@/components/sections/PricingCalculator";
import DemoForm from "@/components/sections/DemoForm";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main className="min-h-screen">
        <Hero />
        <ValueProposition />
        <Features />
        <ProductTiers />
        <Integrations />
        <PricingCalculator />
        <DemoForm />
      </main>
      <Footer />
    </>
  );
}
