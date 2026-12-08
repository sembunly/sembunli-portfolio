import { Nav } from "./components/Nav";
import { Divider, Footer } from "./components/portfolio/Primitives";
import { Hero } from "./sections/Hero";
import { Marquee } from "./sections/Marquee";
import { About } from "./sections/About";
import { Skills } from "./sections/Skills";
import { Education, Experience } from "./sections/Career";
import { VisualMerchandising } from "./sections/VisualMerchandising";
import { Projects } from "./sections/Projects";
import { GitHubActivity } from "./sections/GitHubActivity";
import { Contact } from "./sections/Contact";
import "./styles/tokens.css";
import "./styles/typography.css";
import "./styles/portfolio.css";

export function Portfolio() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Experience />
        <VisualMerchandising />
        <Education />
        <Divider />
        <Skills />
        <Divider />
        <Projects />
        <Divider />
        <GitHubActivity />
        <Divider />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
