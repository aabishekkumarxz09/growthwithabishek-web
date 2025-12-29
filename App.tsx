
import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import Platforms from './components/Platforms';
import Testimonials from './components/Testimonials';
import About from './components/About';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import { FormOption } from './types';

const App: React.FC = () => {
  const [selectedService, setSelectedService] = useState<FormOption>(FormOption.NotSure);

  const handleCtaClick = useCallback((option: FormOption) => {
    setSelectedService(option);
    const element = document.getElementById('contact');
    if (element) {
      const offset = 80; // Header height
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  }, []);

  return (
    <div className="relative min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
        <Hero onCtaClick={handleCtaClick} />
        <Services />
        <Platforms />
        <Testimonials />
        <About />
        <ContactForm 
          selectedOption={selectedService} 
          onOptionChange={setSelectedService} 
        />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default App;
