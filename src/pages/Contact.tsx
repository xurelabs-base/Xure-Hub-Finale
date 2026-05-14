import React, { useState } from 'react';
import { MapPin, Phone, Mail, Send } from 'lucide-react';

export default function Contact() {
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('submitting');
    // Simulate API call
    setTimeout(() => {
      setFormStatus('success');
    }, 1500);
  };

  return (
    <div className="flex flex-col w-full bg-gray-50">
      <section className="bg-brand-blue py-20 text-center relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">Contact Us</h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto leading-relaxed">
            Reach out to partner, inquire, or learn more about our work in Mbale.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            
            {/* Contact Information & Map */}
            <div>
              <h2 className="text-3xl font-bold text-brand-blue mb-8">Get in Touch</h2>
              
              <div className="space-y-8 mb-10">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-white shadow-sm flex flex-shrink-0 items-center justify-center text-sunset-yellow border border-gray-100">
                    <MapPin />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-gray-900 mb-1">Our Hub</h4>
                    <p className="text-gray-600 leading-relaxed">
                      Plot 12, Republic Street<br/>
                      P.O Box 1234<br/>
                      Mbale, Uganda
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-white shadow-sm flex flex-shrink-0 items-center justify-center text-sunset-yellow border border-gray-100">
                    <Phone />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-gray-900 mb-1">Call Us</h4>
                    <p className="text-gray-600 leading-relaxed">
                      +256 700 000 000<br/>
                      +256 700 111 111
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-white shadow-sm flex flex-shrink-0 items-center justify-center text-sunset-yellow border border-gray-100">
                    <Mail />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-gray-900 mb-1">Email</h4>
                    <p className="text-gray-600 leading-relaxed">
                      contact@xurehub.org<br/>
                      partnerships@xurehub.org
                    </p>
                  </div>
                </div>
              </div>
              
              {/* Fake Map visual */}
              <div className="bg-gray-200 w-full h-64 rounded-xl overflow-hidden shadow-default relative flex items-center justify-center border border-gray-300">
                  <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1524661135-423995f22d0b?w=800&q=80&auto=format&fit=crop')] bg-cover bg-center opacity-40 blur-[2px]"></div>
                  <div className="bg-white/90 backdrop-blur p-4 rounded-lg shadow-lg relative z-10 font-bold text-brand-blue flex items-center gap-2">
                    <MapPin className="text-sunset-yellow" /> Mbale, Uganda
                  </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-white rounded-2xl shadow-xl p-8 lg:p-10 border border-gray-100">
              <h3 className="text-2xl font-bold text-brand-blue mb-6">Send a Message</h3>
              
              {formStatus === 'success' ? (
                <div className="bg-green-50 text-green-800 p-6 rounded-xl border border-green-200 text-center h-full flex flex-col items-center justify-center min-h-[300px]">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center text-green-600 mb-4">
                    <Send size={32} />
                  </div>
                  <h4 className="text-xl font-bold mb-2">Message Sent!</h4>
                  <p>Thank you for reaching out to Xure Hub. We will get back to you shortly.</p>
                  <button 
                    onClick={() => setFormStatus('idle')}
                    className="mt-6 text-brand-blue font-bold underline"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="firstName" className="block text-sm font-bold text-gray-700 mb-1.5">First Name</label>
                      <input 
                        type="text" 
                        id="firstName" 
                        required 
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-sunset-yellow focus:border-sunset-yellow outline-none transition-all"
                        placeholder="John"
                      />
                    </div>
                    <div>
                      <label htmlFor="lastName" className="block text-sm font-bold text-gray-700 mb-1.5">Last Name</label>
                      <input 
                        type="text" 
                        id="lastName" 
                        required 
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-sunset-yellow focus:border-sunset-yellow outline-none transition-all"
                        placeholder="Doe"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label htmlFor="email" className="block text-sm font-bold text-gray-700 mb-1.5">Email Address</label>
                    <input 
                      type="email" 
                      id="email" 
                      required 
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-sunset-yellow focus:border-sunset-yellow outline-none transition-all"
                      placeholder="john@example.com"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="subject" className="block text-sm font-bold text-gray-700 mb-1.5">Subject</label>
                    <select 
                      id="subject"
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-sunset-yellow focus:border-sunset-yellow outline-none transition-all bg-white"
                    >
                      <option>General Inquiry</option>
                      <option>Partnership Proposal</option>
                      <option>Press & Media</option>
                      <option>Donation Information</option>
                    </select>
                  </div>
                  
                  <div>
                    <label htmlFor="message" className="block text-sm font-bold text-gray-700 mb-1.5">Your Message</label>
                    <textarea 
                      id="message" 
                      required 
                      rows={5}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-sunset-yellow focus:border-sunset-yellow outline-none transition-all resize-none"
                      placeholder="How can we help you?"
                    ></textarea>
                  </div>
                  
                  <button 
                    type="submit" 
                    disabled={formStatus === 'submitting'}
                    className={`w-full text-brand-blue font-bold py-4 rounded-lg shadow-md transition-all flex justify-center items-center gap-2
                      ${formStatus === 'submitting' ? 'bg-gray-300 cursor-not-allowed' : 'bg-sunset-yellow hover:bg-sunset-light hover:shadow-lg'}`}
                  >
                    {formStatus === 'submitting' ? 'Sending...' : 'Send Message'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
