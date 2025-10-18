import { LanguageProvider } from './context/LanguageContext';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { CBAS } from './components/CBAS';
import { Services } from './components/Services';
import { Contact } from './components/Contact';
import { CTA } from './components/CTA';
import { Footer } from './components/Footer';
import { AdminPanel } from './components/AdminPanel';

function App() {
  return (
    <LanguageProvider>
      <div className="min-h-screen bg-white">
        <Header />
        <main>
          <Hero />
          <About />
          <CBAS />
          <Services />
          <Contact />
          <CTA />
        </main>
        <Footer />
        <AdminPanel />
      </div>
    </LanguageProvider>
  );
}

export default App;
