import { Hero } from "@/components/sections/Hero";
import { Marquee } from "@/components/sections/Marquee";
import { Services } from "@/components/sections/Services";
import { Approach } from "@/components/sections/Approach";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";

/**
 * Pagina one-page: compone las secciones en orden dentro de <main>.
 * Navbar y Footer se montan en app/layout.tsx alrededor del contenido.
 * Solo Hero emite <h1> (invariante de un unico h1, design B.12).
 */
export default function Home() {
  return (
    <main>
      <Hero />
      <Marquee />
      <Services />
      <Approach />
      <About />
      <Contact />
    </main>
  );
}
