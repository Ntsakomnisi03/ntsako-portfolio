import { useState } from 'react';
import { Menu, X, Code2 } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  
  const links = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Portfolio', href: '#portfolio' },
    { name: 'Skills', href: '#skills' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className="fixed top-0 w-full bg-white/90 backdrop-blur-md shadow-sm z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <a href="#home" className="flex items-center gap-2 text-2xl font-bold">
          <Code2 className="text-brand-purple" />
          <span>Ntsako<span className="text-brand-pink">.</span></span>
        </a>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-8">
          {links.map(link => (
            <li key={link.name}>
              <a href={link.href} 
                 className="text-gray-700 hover:text-brand-purple transition font-medium">
                {link.name}
              </a>
            </li>
          ))}
        </ul>

        {/* Hire Me Button */}
        <a href="#contact" 
           className="hidden md:inline-block bg-gradient-to-r from-brand-purple to-brand-pink text-white px-6 py-2 rounded-full hover:opacity-90 transition">
          Hire Me
        </a>

        {/* Mobile Menu Button */}
        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t">
          <ul className="flex flex-col gap-4 p-6">
            {links.map(link => (
              <li key={link.name}>
                <a href={link.href} 
                   onClick={() => setIsOpen(false)}
                   className="text-gray-700 hover:text-brand-purple font-medium">
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;