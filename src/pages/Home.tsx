import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { VENUES } from '@/src/constants';
import { VenueCard } from '@/src/components/VenueCard';

export const Home = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=2000"
            alt="Luxury Venue"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-primary/60 backdrop-blur-[2px]" />
        </div>

        <div className="relative z-10 text-center px-6 max-w-5xl">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-gold font-sans-modern text-xs md:text-sm tracking-[0.5em] uppercase mb-6 block"
          >
            Curating the world's finest
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-8xl font-serif-display text-white mb-8 leading-tight"
          >
            Entertainment <br /> <span className="italic">Destinations</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="text-white/70 font-serif-body text-lg md:text-xl max-w-2xl mx-auto mb-12 leading-relaxed"
          >
            An exclusive directory of high-end venues worldwide, from hidden speakeasies in Mayfair to architectural marvels in Singapore.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.8 }}
            className="flex flex-col md:flex-row items-center justify-center space-y-4 md:space-y-0 md:space-x-8"
          >
            <Link
              to="/directory"
              className="bg-gold hover:bg-gold/90 text-primary px-10 py-4 font-sans-modern text-xs tracking-[0.3em] uppercase transition-all luxury-shadow"
            >
              Explore Collection
            </Link>
            <Link
              to="/about"
              className="text-white hover:text-gold border-b border-white/30 hover:border-gold px-2 py-2 font-sans-modern text-xs tracking-[0.3em] uppercase transition-all"
            >
              Our Philosophy
            </Link>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center text-white/40"
        >
          <span className="text-[8px] tracking-[0.5em] uppercase mb-2">Scroll</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-gold to-transparent" />
        </motion.div>
      </section>

      {/* Featured Section */}
      <section className="py-32 px-6 bg-paper">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16">
            <div className="max-w-2xl">
              <span className="text-gold font-sans-modern text-[10px] tracking-[0.4em] uppercase mb-4 block">Selection 01</span>
              <h2 className="text-4xl md:text-6xl font-serif-display text-primary leading-tight">
                Curator's <span className="italic">Featured Picks</span>
              </h2>
            </div>
            <Link to="/directory" className="text-primary/40 hover:text-gold font-sans-modern text-[10px] tracking-[0.3em] uppercase mt-6 md:mt-0 flex items-center group">
              View All Venues <ArrowRight size={14} className="ml-2 group-hover:translate-x-2 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {VENUES.slice(0, 3).map((venue, i) => (
              <VenueCard key={venue.id} venue={venue} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-32 px-6 bg-primary text-white overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <span className="text-gold font-sans-modern text-[10px] tracking-[0.4em] uppercase mb-4 block">Discovery</span>
            <h2 className="text-4xl md:text-6xl font-serif-display mb-6">Explore by Category</h2>
            <div className="w-24 h-[1px] bg-gold mx-auto" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
            {[
              { name: 'Private Clubs', img: 'https://images.unsplash.com/photo-1560624052-449f5ddf0c3d?auto=format&fit=crop&q=80&w=500' },
              { name: 'Casino Resorts', img: 'https://images.unsplash.com/photo-1527661591475-527312dd65f5?auto=format&fit=crop&q=80&w=500' },
              { name: 'Luxury Hotels', img: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&q=80&w=500' },
              { name: 'Rooftop Bars', img: 'https://images.unsplash.com/photo-1570126688035-1e6adbd61053?auto=format&fit=crop&q=80&w=500' },
              { name: 'Exclusive Lounges', img: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=500' },
            ].map((cat, i) => (
              <motion.div
                key={cat.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group relative h-96 overflow-hidden cursor-pointer"
              >
                <img
                  src={cat.img}
                  alt={cat.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-50 group-hover:opacity-80"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                  <h3 className="text-xl font-serif-display tracking-widest uppercase mb-4 group-hover:text-gold transition-colors">
                    {cat.name}
                  </h3>
                  <div className="w-0 group-hover:w-12 h-[1px] bg-gold transition-all duration-500" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-32 px-6 bg-paper relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-gold/5 -skew-x-12 translate-x-1/2" />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-4xl md:text-6xl font-serif-display text-primary mb-8">Join The Collection</h2>
          <p className="text-primary/60 font-serif-body text-lg mb-12 max-w-xl mx-auto">
            Receive exclusive updates, private event invitations, and early access to our latest venue additions.
          </p>
          <form className="flex flex-col md:flex-row gap-4 max-w-lg mx-auto">
            <input
              type="email"
              placeholder="Your Email Address"
              className="flex-grow bg-white border border-primary/10 px-6 py-4 font-sans text-sm focus:outline-none focus:border-gold transition-colors"
            />
            <button className="bg-primary text-gold px-8 py-4 font-sans-modern text-[10px] tracking-[0.3em] uppercase hover:bg-primary/90 transition-colors">
              Subscribe
            </button>
          </form>
          <p className="text-[10px] text-primary/30 mt-6 tracking-widest uppercase">
            Privacy is our priority. No spam, only excellence.
          </p>
        </div>
      </section>
    </div>
  );
};
