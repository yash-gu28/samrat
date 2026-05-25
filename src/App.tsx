import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Story from './components/Story';
import Menu from './components/Menu';
import Branches from './components/Branches';
import Gallery from './components/Gallery';
import Reviews from './components/Reviews';
import Footer from './components/Footer';

function App() {
  return (
    <div className="font-sans bg-brown-950">
      <Navbar />
      <main>
        <Hero />
        <Story />
        <Menu />
        <Branches />
        <Gallery />
        <Reviews />
      </main>
      <Footer />
    </div>
  );
}

export default App;
