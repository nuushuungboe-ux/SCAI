import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Hero from "../components/sections/Hero";
import About from "../components/sections/About";
import Activities from "../components/sections/Activities";
import Impact from "../components/sections/Impact";
import Implementation from "../components/sections/Implementation";
import CapacityBuilding from "../components/sections/CapacityBuilding";
import Evaluation from "../components/sections/Evaluation";
import Partnerships from "../components/sections/Partnerships";
import Team from "../components/sections/Team";
import Contact from "../components/sections/Contact";

export default function Home() {
  const location = useLocation();

  // Handle /#section deep links from other routes
  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace("#", "");
      const el = document.getElementById(id);
      if (el) {
        setTimeout(() => {
          if (window.__lenis)
            window.__lenis.scrollTo(el, { offset: -80, duration: 1.0 });
          else el.scrollIntoView({ behavior: "smooth" });
        }, 80);
      }
    }
  }, [location]);

  return (
    <main data-testid="home-page">
      <Hero />
      <About />
      <Activities />
      <Impact />
      <Implementation />
      <CapacityBuilding />
      <Evaluation />
      <Partnerships />
      <Team />
      <Contact />
    </main>
  );
}
