import { Code2, Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-8 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <a href="#home" className="flex items-center gap-2 text-xl font-bold">
          <Code2 className="text-brand-pink"/>
          <span>Ntsako<span className="text-brand-pink">.</span></span>
        </a>
        <p className="text-sm text-gray-400 flex items-center gap-1">
          © 2026 Ntsako Lydia Mnisi. Made with <Heart className="text-brand-pink inline" size={14} fill="currentColor"/>
        </p>
        <div className="flex gap-4 text-sm">
          <a href="#about" className="hover:text-brand-pink transition">About</a>
          <a href="#portfolio" className="hover:text-brand-pink transition">Work</a>
          <a href="#contact" className="hover:text-brand-pink transition">Contact</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;