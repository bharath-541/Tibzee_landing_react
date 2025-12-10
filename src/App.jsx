import { useState } from 'react';
import ScrollNavigation from './components/ScrollNavigation';
import Hero from './components/Hero';
import Features from './components/Features';
import Demo from './components/Demo';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FreeTrialModal from './components/FreeTrialModal';

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="scroll-smooth">
      <ScrollNavigation onOpenModal={() => setIsModalOpen(true)} />
      <main>
        <Hero onOpenModal={() => setIsModalOpen(true)} />
        <Features onOpenModal={() => setIsModalOpen(true)} />
        <Demo />
        <Contact />
      </main>
      <Footer onOpenModal={() => setIsModalOpen(true)} />
      <FreeTrialModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
}

export default App;
