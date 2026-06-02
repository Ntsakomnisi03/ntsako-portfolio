import { Star, Quote } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      name: 'Lerato K.',
      role: 'Small Business Owner',
      text: 'Ntsako built my bakery\'s website with so much care. It looks beautiful on my phone and customers finally find me online.'
    },
    {
      name: 'Thandi M.',
      role: 'Bootcamp Mentor',
      text: 'One of the most dedicated learners I\'ve worked with. Clean HTML, thoughtful CSS and she ships on time.'
    },
    {
      name: 'Sipho N.',
      role: 'Freelance Designer',
      text: 'I hand her a Figma file and get back pixel-perfect, responsive code. A real pleasure to collaborate with.'
    }
  ];

  return (
    <section className="py-20 px-6 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <span className="text-brand-pink font-semibold">TESTIMONIALS</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">
            Kind Words From Clients & Mentors
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div key={i} className="bg-white p-8 rounded-2xl shadow-md relative">
              <Quote className="text-brand-pink absolute top-4 right-4" size={32} opacity={0.2}/>
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, idx) => (
                  <Star key={idx} size={16} className="fill-yellow-400 text-yellow-400"/>
                ))}
              </div>
              <p className="text-gray-600 italic mb-6">"{t.text}"</p>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-brand-purple to-brand-pink flex items-center justify-center text-white font-bold">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">{t.name}</h4>
                  <p className="text-sm text-gray-500">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;