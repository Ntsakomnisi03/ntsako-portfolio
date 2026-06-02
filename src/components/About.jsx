import { Mail, Phone, MapPin, Award, Code, Heart } from 'lucide-react';

const About = () => {
  const stats = [
    { icon: Code, value: '10+', label: 'Practice Projects' },
    { icon: Heart, value: '100%', label: 'Dedication' },
    { icon: Award, value: 'Frontend', label: 'Focus Area' },
  ];

  return (
    <section id="about" className="py-20 px-6 bg-gray-50">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        
        {/* Left: About Text */}
        <div>
          <span className="text-brand-pink font-semibold">ABOUT ME</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-6">
            Turning Ideas Into Beautiful Interfaces
          </h2>
          <p className="text-gray-600 mb-4">
            I'm Ntsako Lydia Mnisi, a learner of software development with a focus on front-end. I love turning ideas into beautiful interfaces that real people enjoy using.
          </p>
          <p className="text-gray-600 mb-6">
            I write clean HTML, style it with modern CSS, and build user interfaces that feel polished on both phones and desktops. I'm always learning and excited to grow into a full-stack developer.
          </p>
          <div className="flex flex-wrap gap-4 text-sm text-gray-700">
            <span className="flex items-center gap-2"><Mail size={16} className="text-brand-purple"/> Ntsakomnisi816@gmail.com</span>
            <span className="flex items-center gap-2"><Phone size={16} className="text-brand-purple"/> 076 033 5429</span>
            <span className="flex items-center gap-2"><MapPin size={16} className="text-brand-purple"/> South Africa</span>
          </div>
        </div>

        {/* Right: Quick Facts Card */}
        <div className="bg-white rounded-2xl p-8 shadow-lg">
          <h3 className="text-2xl font-bold text-gray-900 mb-6">Quick Facts</h3>
          <div className="space-y-3 mb-6">
            <div className="flex justify-between border-b pb-2">
              <span className="text-gray-500">Name</span>
              <span className="font-medium">Ntsako Lydia Mnisi</span>
            </div>
            <div className="flex justify-between border-b pb-2">
              <span className="text-gray-500">Role</span>
              <span className="font-medium">Front-End Developer</span>
            </div>
            <div className="flex justify-between border-b pb-2">
              <span className="text-gray-500">Email</span>
              <span className="font-medium text-sm">Ntsakomnisi816@gmail.com</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Phone</span>
              <span className="font-medium">076 033 5429</span>
            </div>
          </div>
          
          {/* Stats */}
          <div className="grid grid-cols-3 gap-4">
            {stats.map((stat, i) => {
              const Icon = stat.icon;
              return (
                <div key={i} className="text-center">
                  <Icon className="text-brand-purple mx-auto mb-2" size={24}/>
                  <div className="text-xl font-bold text-gray-900">{stat.value}</div>
                  <div className="text-xs text-gray-500">{stat.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;