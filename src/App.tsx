import Nav from "./components/Nav";
import About from "./components/About";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import ElectricBorder from "./components/ElectricBorder";
import ParticleText from "./components/ParticleText";
import "./App.css";

function App() {
  return (
    <>
      <Nav />
      <main className="page">
        <section id="home" className="hero">
          <ParticleText
            text="Hilton Kholokholo"
            fontSize={64}
            color="#e5e7eb"
            highlightColor="#a78bfa"
          />
          <p className="hero__subtitle">
            Aspiring Computer Scientist &middot; IT Asset Specialist &middot; Problem Solver
          </p>

          <ElectricBorder color="#7c3aed" thickness={2} className="hero__cta-wrapper">
            <a className="hero__cta" href="#contact">
              Get in touch
            </a>
          </ElectricBorder>
        </section>

        <About />
        <Projects />
        <Contact />
      </main>

      <footer className="footer">
        <p>Built with React, Vite &amp; a lot of coffee.</p>
      </footer>
    </>
  );
}

export default App;
