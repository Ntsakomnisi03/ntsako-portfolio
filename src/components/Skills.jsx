const Skills = () => {
  const skills = [
    { name: 'HTML5', level: 95 },
    { name: 'CSS3', level: 90 },
    { name: 'JavaScript', level: 75 },
    { name: 'React', level: 70 },
    { name: 'Tailwind CSS', level: 80 },
    { name: 'Responsive Design', level: 90 },
  ];

  return (
    <section id="skills" className="py-20 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <span className="text-brand-pink font-semibold">MY SKILLS</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">
            Technical Proficiencies
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skills.map((skill, i) => (
            <div key={i} className="bg-white p-6 rounded-xl shadow-sm">
              <div className="flex justify-between mb-2">
                <span className="font-semibold text-gray-900">{skill.name}</span>
                <span className="text-brand-purple font-bold">{skill.level}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2.5">
                <div 
                  className="bg-gradient-to-r from-brand-purple to-brand-pink h-2.5 rounded-full transition-all duration-1000"
                  style={{ width: `${skill.level}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;