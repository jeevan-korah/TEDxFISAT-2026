import { useState } from 'react';
import { Loader } from './components/Loader';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Speakers } from './components/Speakers';
import { Schedule } from './components/Schedule';
import { Venue } from './components/Venue';
import { Gallery } from './components/Gallery';
import { Register } from './components/Register';
import { Footer } from './components/Footer';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <>
      {isLoading && <Loader onComplete={() => setIsLoading(false)} />}
      
      <div className="min-h-screen">
        <Header />
        <Hero />
        <About />
        <Speakers />
        <Schedule />
        <Venue />
        <Gallery />
        <Register />
        <Footer />
      </div>
    </>
  );
}
