import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Stats from '@/components/Stats';
import Research from '@/components/Research';
import Roadmap from '@/components/Roadmap';
import LabNextUs from '@/components/LabNextUs';
import Publications from '@/components/Publications';
import Teaching from '@/components/Teaching';
import Pembimbingan from '@/components/Pembimbingan';
import Impact from '@/components/Impact';
import Recognition from '@/components/Recognition';
import WeF from '@/components/WeF';
import AgentTeam from '@/components/AgentTeam';
import YouTube from '@/components/YouTube';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import { LanguageProvider } from '@/i18n/LanguageContext';

function App() {
  return (
    <LanguageProvider>
    <div className="min-h-screen bg-surface text-navy antialiased">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Stats />
        <Research />
        <Roadmap />
        <LabNextUs />
        <Publications />
        <Teaching />
        <Pembimbingan />
        <Impact />
        <Recognition />
        <WeF />
        <AgentTeam />
        <YouTube />
        <Contact />
      </main>
      <Footer />
    </div>
    </LanguageProvider>
  );
}

export default App;
