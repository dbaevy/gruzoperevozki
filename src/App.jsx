import React from 'react';
import Hero from './components/Hero';
import Trust from './components/Trust';
import Services from './components/Services';
import Team from './components/Team';
import Testimonials from './components/Testimonials';
import ContactForm from './components/ContactForm';

function App() {
  return (
    <div className="min-h-screen bg-white">


      <main>
        <Hero />
        <Trust />
        <Services />
        <Team />
        <Testimonials />
        <ContactForm />
      </main>

      <footer className="bg-gray-50 py-12 border-t border-gray-100 flex-shrink-0">
        <div className="max-w-6xl mx-auto px-4 text-center text-sm text-gray-500">
          <p>© 2026 Транспортная компания Аксель. Все права защищены.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
