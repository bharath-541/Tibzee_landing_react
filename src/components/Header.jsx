import { useState } from 'react';

const Header = ({ onOpenModal }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const handleFreeTrial = (e) => {
    e.preventDefault();
    onOpenModal();
  };

  return (
    <header className="bg-white/90 backdrop-blur-lg w-full transition-all duration-300 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-3 flex justify-between items-center">
        <div className="flex items-center">
          <img src="/tibzee_logo.png" alt="Tibzee Logo" className="h-14 w-auto mr-3" />
        </div>
        <nav className="hidden md:flex space-x-6 lg:space-x-8 text-base lg:text-lg font-semibold">
          <a href="#how-it-works" className="text-gray-700 hover:text-pink-500 transition">How It Works</a>
          <a href="#features" className="text-gray-700 hover:text-pink-500 transition">Features</a>
          <a href="#demo" className="text-gray-700 hover:text-pink-500 transition">Demo</a>
          <a href="#" onClick={handleFreeTrial} className="text-gray-700 hover:text-pink-500 transition">Free Trial</a>
        </nav>
        <a
          href="#contact"
          className="btn-bubble hidden md:block text-navy-900 font-bold px-5 py-2 rounded-full transition-transform transform hover:scale-105"
          style={{ backgroundColor: 'var(--c-yellow)' }}
        >
          Contact Us
        </a>
        <button
          onClick={toggleMobileMenu}
          className="md:hidden text-gray-800"
        >
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7"></path>
          </svg>
        </button>
      </div>
      {mobileMenuOpen && (
        <div className="md:hidden px-4 md:px-8 pb-4">
          <a href="#how-it-works" className="block py-2 text-center text-lg font-bold text-gray-600 hover:text-pink-500">How It Works</a>
          <a href="#features" className="block py-2 text-center text-lg font-bold text-gray-600 hover:text-pink-500">Features</a>
          <a href="#demo" className="block py-2 text-center text-lg font-bold text-gray-600 hover:text-pink-500">Demo</a>
          <a href="#" onClick={handleFreeTrial} className="block py-2 text-center text-lg font-bold text-gray-600 hover:text-pink-500">Free Trial</a>
          <a href="#contact" className="btn-bubble block mt-2 text-center text-navy-900 font-bold px-5 py-3 rounded-3xl" style={{ backgroundColor: 'var(--c-yellow)' }}>Contact Us</a>
        </div>
      )}
    </header>
  );
};

export default Header;
