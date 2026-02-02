import "@/App.css";
import { LanguageProvider } from "./contexts/LanguageContext";
import { Navigation } from "./components/Navigation";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Method } from "./components/Method";
import { Services } from "./components/Services";
import { Results } from "./components/Results";
import { Testimonials } from "./components/Testimonials";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";

function App() {
  return (
    <LanguageProvider>
      <div className="app-container" data-testid="app-container">
        <Navigation />
        <main>
          <Hero />
          <About />
          <Method />
          <Services />
          <Results />
          <Testimonials />
          <Contact />
        </main>
        <Footer />
      </div>
    </LanguageProvider>
  );
}

export default App;
