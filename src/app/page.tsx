import { Preloader } from "@/components/layout/Preloader";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingContact } from "@/components/layout/FloatingContact";
import { SideNav } from "@/components/layout/SideNav";
import { ScrollEffects } from "@/components/providers/ScrollEffects";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Services } from "@/components/sections/Services";
import { Package } from "@/components/sections/Package";
import { Collection } from "@/components/sections/Collection";
import { Gallery } from "@/components/sections/Gallery";
import { Quote } from "@/components/sections/Quote";
import { Process } from "@/components/sections/Process";
import { FreeFitting } from "@/components/sections/FreeFitting";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Preloader />
      <Header />
      <SideNav />
      <main>
        <Hero />
        <About />
        <Services />
        <Package />
        <Collection />
        <Gallery />
        <Quote />
        <Process />
        <FreeFitting />
        <Contact />
      </main>
      <Footer />
      <FloatingContact />
      <ScrollEffects />
    </>
  );
}
