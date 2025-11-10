import Header from './components/Header';
import Hero from './components/Hero';

function App() {
  return (
    // This outer div creates the background and the swooping curve effect
    <div className="relative min-h-screen w-full bg-[#1e3a5f] overflow-hidden">
      {/* This pseudo-element creates the teal curve */}
      <div 
        className="absolute bottom-0 right-0 transform translate-x-1/4 translate-y-1/4"
        style={{
            width: '150%',
            paddingBottom: '150%',
            backgroundColor: '#157a8a',
            borderRadius: '50%',
            opacity: '0.6'
        }}
      ></div>
      
      {/* Content */}
      <div className="relative">
        <Header />
        <Hero />
      </div>
    </div>
  );
}

export default App;