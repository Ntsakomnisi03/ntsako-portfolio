import { Globe, Layout, Smartphone, Code } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: Globe,
      title: 'Web Development',
      desc: 'Crafting clean, semantic websites that load fast and look great on every device.'
    },
    {
      icon: Layout,
      title: 'UI Design',
      desc: 'Designing modern, elegant interfaces with attention to color, spacing, and typography.'
    },
    {
      icon: Smartphone,
      title: 'Responsive Design',
      desc: 'Mobile-first layouts that adapt seamlessly from phones to large desktops.'
    },
    {
      icon: Code,
      title: 'HTML & CSS',
      desc: 'Hand-coded, accessible markup and stylish, maintainable styling.'
    },
  ];

  return (
    <section id="services" className="py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <span className="text-brand-pink font-semibold">MY SERVICES</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">
            What I Can Help You Build
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <div key={i} 
                   className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-2 transition duration-300">
                <div className="w-14 h-14 bg-brand-light rounded-xl flex items-center justify-center mb-4">
                  <Icon className="text-brand-pink" size={28}/>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{service.title}</h3>
                <p className="text-gray-600 text-sm">{service.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;