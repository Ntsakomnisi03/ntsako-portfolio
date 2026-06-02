import { ArrowRight, Briefcase } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="min-h-screen pt-24 pb-12 px-6 flex items-center">
      <div className="max-w-7xl mx-auto w-full grid md:grid-cols-2 gap-12 items-center">
        
        {/* Left Side: Text */}
        <div>
          <span className="inline-block bg-brand-light text-brand-purple px-4 py-1 rounded-full text-sm font-medium mb-4">
            FRONT-END DEVELOPER
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-4">
            Hi, I'm <span className="text-brand-purple">Ntsako</span><br/>
            Lydia Mnisi
          </h1>
          <p className="text-gray-600 text-lg mb-8 max-w-lg">
            A passionate software development learner crafting clean, modern, and responsive websites with HTML, CSS, and JavaScript.
          </p>
          <div className="flex flex-wrap gap-4">
            <a href="#contact" 
               className="bg-gradient-to-r from-brand-purple to-brand-pink text-white px-8 py-3 rounded-full font-medium hover:opacity-90 transition inline-flex items-center gap-2">
              Hire Me <ArrowRight size={18} />
            </a>
            <a href="#portfolio" 
               className="border-2 border-brand-purple text-brand-purple px-8 py-3 rounded-full font-medium hover:bg-brand-purple hover:text-white transition inline-flex items-center gap-2">
              View Projects <Briefcase size={18} />
            </a>
          </div>
        </div>

        {/* Right Side: Image placeholder */}
        <div className="flex justify-center md:justify-end">
          <div className="relative">
            <div className="w-72 h-72 md:w-80 md:h-80 rounded-full bg-gradient-to-br from-brand-purple to-brand-pink opacity-20 absolute -top-4 -left-4"></div>
            <div className="w-72 h-72 md:w-80 md:h-80 rounded-full bg-gradient-to-br from-brand-purple to-brand-pink flex items-center justify-center text-white text-9xl font-bold relative">
              NL
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;