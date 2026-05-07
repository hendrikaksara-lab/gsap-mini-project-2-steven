import { useEffect } from "react";
import Lenis from "lenis";

import Hero from "./components/Hero";
import Features from "./components/Features";
import HorizontalGallery from "./components/HorizontalGallery";
import Statistics from "./components/Statistics";
import LayeredCards from "./components/LayeredCards";
import FinalCTA from "./components/FinalCTA";

function App() {
  useEffect(() => {
    const lenis = new Lenis({
      smoothWheel: true,
      duration: 1.2,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);
  }, []);

  return (
    <main>
      <Hero />
      <Features />
      <HorizontalGallery />
      <Statistics />
      <LayeredCards />
      <FinalCTA />
    </main>
  );
}

export default App;rx``