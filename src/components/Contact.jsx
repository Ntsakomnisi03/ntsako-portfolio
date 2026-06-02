import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '', email: '', message: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Thanks ${formData.name}! Your message has been received.`);
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <span className="text-brand-pink font-semibold">GET IN TOUCH</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">
            Have a Project in Mind? Let's Talk
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8 bg-white rounded-2xl shadow-lg overflow-hidden">
          
          {/* Left: Contact Info */}
          <div className="bg-gradient-to-br from-brand-purple to-brand-pink text-white p-8">
            <h3 className="text-2xl font-bold mb-6">Contact Information</h3>
            <p className="mb-8 opacity-90">Let's build something amazing together!</p>
            
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                  <Mail size={18}/>
                </div>
                <div>
                  <p className="text-sm opacity-80">Email</p>
                  <p className="font-medium">Ntsakomnisi816@gmail.com</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                  <Phone size={18}/>
                </div>
                <div>
                  <p className="text-sm opacity-80">Phone</p>
                  <p className="font-medium">076 033 5429</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                  <MapPin size={18}/>
                </div>
                <div>
                  <p className="text-sm opacity-80">Location</p>
                  <p className="font-medium">South Africa</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Form */}
          <form onSubmit={handleSubmit} className="p-8 space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Your Name</label>
              <input type="text" name="name" value={formData.name} onChange={handleChange} required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-purple focus:border-transparent outline-none"
                placeholder="John Doe"/>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Your Email</label>
              <input type="email" name="email" value={formData.email} onChange={handleChange} required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-purple focus:border-transparent outline-none"
                placeholder="you@example.com"/>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Your Message</label>
              <textarea name="message" value={formData.message} onChange={handleChange} required rows="5"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-purple focus:border-transparent outline-none resize-none"
                placeholder="Tell me about your project..."></textarea>
            </div>
            <button type="submit" 
              className="w-full bg-gradient-to-r from-brand-purple to-brand-pink text-white py-3 rounded-lg font-medium hover:opacity-90 transition inline-flex items-center justify-center gap-2">
              Send Message <Send size={18}/>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;