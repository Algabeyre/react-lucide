import { useEffect } from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import PrayerTimes from './components/PrayerTimes';
import Jummah from './components/Jummah';
import Announcements from './components/Announcements';
import Events from './components/Events';
import Donate from './components/Donate';
import Contact from './components/Contact';
import About from './components/About';
import Footer from './components/Footer';

function App() {
  useEffect(() => {
    document.documentElement.style.scrollBehavior = 'smooth';
    return () => {
      document.documentElement.style.scrollBehavior = 'auto';
    };
  }, []);

  return (
    <div className="min-h-screen">
      <Navigation />
      <Hero />
      <PrayerTimes />
      <Jummah />
      <Announcements />
      <Events />
      <Donate />
      <Contact />
      <About />
      <Footer />
    </div>
  );
}

export default App;
