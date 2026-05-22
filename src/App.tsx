import Hero from './components/Hero';
import About from './components/About';
import Portfolio from './components/Portfolio';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ScrollingWords from './components/ScrollingWords';
import './index.css';

function App() {
  return (
    <div className="min-h-screen bg-black text-white transition-colors duration-700">
      <Hero />
      <ScrollingWords />
      <About />
      <Portfolio />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
