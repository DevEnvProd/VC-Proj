import React from 'react';
import { motion } from 'motion/react';
import { Mail, MapPin, Phone } from 'lucide-react';

export const About = () => {
  return (
    <div className="pt-32 pb-20 bg-paper min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        <header className="mb-24 text-center max-w-3xl mx-auto">
          <span className="text-gold font-sans-modern text-[10px] tracking-[0.4em] uppercase mb-4 block">Our Story</span>
          <h1 className="text-5xl md:text-7xl font-serif-display text-primary mb-8">
            The Art of <span className="italic">Curation</span>
          </h1>
          <p className="text-primary/60 font-serif-body text-xl leading-relaxed">
            THE VENUE COLLECTION was born from a simple desire: to document and celebrate the world's most exceptional entertainment spaces.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-32">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <h2 className="text-4xl font-serif-display text-primary italic">Our Philosophy</h2>
            <p className="text-primary/70 font-serif-body text-lg leading-relaxed">
              We believe that a venue is more than just a location; it's an experience, a memory, and a statement. Our editorial team travels the globe to personally vet each destination, ensuring it meets our rigorous standards for atmosphere, service, and exclusivity.
            </p>
            <p className="text-primary/70 font-serif-body text-lg leading-relaxed">
              Inclusion in The Collection cannot be bought. It is earned through consistent excellence and a unique vision that sets a venue apart from the ordinary.
            </p>
            <div className="pt-6">
              <div className="flex items-center space-x-4 mb-4">
                <div className="w-12 h-[1px] bg-gold" />
                <span className="text-primary font-serif-display italic text-xl">The Curator's Promise</span>
              </div>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative h-[600px]"
          >
            <img
              src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=1000"
              alt="Luxury Interior"
              className="w-full h-full object-cover luxury-shadow"
              referrerPolicy="no-referrer"
            />
            <div className="absolute -bottom-10 -left-10 bg-primary text-white p-12 hidden md:block">
              <p className="font-serif-display text-2xl italic mb-4">"Excellence is not a skill, it is an attitude."</p>
              <span className="text-gold font-sans-modern text-[10px] tracking-widest uppercase">— Editorial Board</span>
            </div>
          </motion.div>
        </div>

        {/* Team Section */}
        <section className="mb-32">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-serif-display text-primary mb-4">The Editorial Team</h2>
            <div className="w-24 h-[1px] bg-gold mx-auto" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { name: 'Julian Vane', role: 'Editor-in-Chief', bio: 'Former luxury travel editor with 15 years of experience in the global hospitality industry.' },
              { name: 'Elena Rossi', role: 'European Curator', bio: 'Specializing in historic private clubs and hidden Riviera gems.' },
              { name: 'Marcus Chen', role: 'Asia-Pacific Lead', bio: 'Expert in modern architectural marvels and high-end integrated resorts.' },
            ].map((member, i) => (
              <div key={i} className="text-center group">
                <div className="w-32 h-32 bg-primary/5 rounded-full mx-auto mb-8 flex items-center justify-center border border-gold/20 group-hover:border-gold transition-colors">
                  <span className="text-3xl font-serif-display text-gold">{member.name[0]}</span>
                </div>
                <h3 className="text-2xl font-serif-display text-primary mb-2">{member.name}</h3>
                <span className="text-gold font-sans-modern text-[10px] tracking-widest uppercase mb-4 block">{member.role}</span>
                <p className="text-primary/60 font-serif-body text-sm leading-relaxed">{member.bio}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Submission Guidelines */}
        <section className="bg-white p-16 luxury-shadow border border-primary/5 mb-32">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl font-serif-display text-primary mb-8 italic">Submission Guidelines</h2>
            <p className="text-primary/70 font-serif-body text-lg mb-10">
              Think your venue belongs in The Collection? We are always looking for exceptional destinations. Please note that we receive a high volume of inquiries and only respond to those that align with our current editorial focus.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
              <div className="p-6 bg-paper border border-primary/5">
                <h4 className="font-sans-modern text-xs tracking-widest uppercase text-gold mb-4">What we look for</h4>
                <ul className="text-sm font-serif-body text-primary/60 space-y-2">
                  <li>• Unique architectural vision</li>
                  <li>• Exceptional service standards</li>
                  <li>• Cultural significance</li>
                  <li>• Exclusive atmosphere</li>
                </ul>
              </div>
              <div className="p-6 bg-paper border border-primary/5">
                <h4 className="font-sans-modern text-xs tracking-widest uppercase text-gold mb-4">How to apply</h4>
                <p className="text-sm font-serif-body text-primary/60">
                  Send a high-resolution press kit and a brief overview of your venue's philosophy to submissions@thevenuecollection.com.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section className="text-center">
          <h2 className="text-4xl font-serif-display text-primary mb-12">Get in Touch</h2>
          <div className="flex flex-col md:flex-row justify-center items-center space-y-8 md:space-y-0 md:space-x-20">
            <div className="flex flex-col items-center">
              <Mail className="text-gold mb-4" size={24} />
              <span className="text-primary font-sans text-sm">hello@thevenuecollection.com</span>
            </div>
            <div className="flex flex-col items-center">
              <MapPin className="text-gold mb-4" size={24} />
              <span className="text-primary font-sans text-sm">Mayfair, London, W1J</span>
            </div>
            <div className="flex flex-col items-center">
              <Phone className="text-gold mb-4" size={24} />
              <span className="text-primary font-sans text-sm">+44 20 7946 0123</span>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
