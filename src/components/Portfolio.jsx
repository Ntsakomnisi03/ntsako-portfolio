import { ExternalLink } from 'lucide-react';

const Portfolio = () => {
  const projects = [
    {
      title: 'Personal Blog',
      tag: 'HTML & CSS',
      desc: 'A clean, responsive blog template built with HTML, CSS and a soft pink theme.',
      color: 'from-pink-400 to-purple-500'
    },
    {
      title: 'Landing Page',
      tag: 'HTML & JS',
      desc: 'Modern product landing page with smooth scroll and mobile-first layout.',
      color: 'from-purple-400 to-pink-500'
    },
    {
      title: 'Portfolio Site',
      tag: 'React & Tailwind',
      desc: 'This very portfolio - designed and developed from scratch with care.',
      color: 'from-fuchsia-400 to-purple-500'
    }
  ];

  return (
    <section id="portfolio" className="py-20 px-6 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <span className="text-brand-pink font-semibold">MY PROJECTS</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">
            Recent Work
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <div key={i} 
                 className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition duration-300">
              {/* Image placeholder with gradient */}
              <div className={`h-48 bg-gradient-to-br ${project.color} flex items-center justify-center text-white text-4xl font-bold`}>
                {project.title.charAt(0)}
              </div>
              <div className="p-6">
                <span className="text-xs bg-brand-light text-brand-purple px-3 py-1 rounded-full">
                  {project.tag}
                </span>
                <h3 className="text-xl font-bold text-gray-900 mt-3 mb-2">{project.title}</h3>
                <p className="text-gray-600 text-sm mb-4">{project.desc}</p>
                <a href="#" 
                   className="inline-flex items-center gap-2 text-brand-purple font-medium hover:gap-3 transition-all">
                  View Project <ExternalLink size={16}/>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;