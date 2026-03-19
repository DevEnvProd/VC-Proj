import React, { useEffect } from 'react';
import { useParams, Link, useLocation } from 'react-router-dom';
import { motion } from 'motion/react';
import { MapPin, Star, Check, Info, ArrowLeft, ExternalLink } from 'lucide-react';
import { VENUES } from '@/src/constants';
import { VenueCard } from '@/src/components/VenueCard';
import { cn } from '@/src/lib/utils';

export const VenueDetail = () => {
  const { id } = useParams();
  const location = useLocation();
  const venue = VENUES.find(v => v.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);

  if (!venue) {
    return (
      <div className="h-screen flex flex-col items-center justify-center bg-paper">
        <h1 className="text-4xl font-serif-display text-primary mb-6">Venue Not Found</h1>
        <Link to="/directory" className="text-gold font-sans-modern text-xs tracking-widest uppercase border-b border-gold pb-1">
          Back to Directory
        </Link>
      </div>
    );
  }

  const similarVenues = VENUES.filter(v => v.category === venue.category && v.id !== venue.id).slice(0, 3);

  return (
    <div className="bg-paper min-h-screen">
      {/* Header Image */}
      <section className="relative h-[70vh] overflow-hidden">
        <img
          src={venue.image}
          alt={venue.name}
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/20 to-transparent" />
        
        <div className="absolute bottom-0 left-0 right-0 p-12">
          <div className="max-w-7xl mx-auto">
            <Link to="/directory" className="text-white/60 hover:text-white flex items-center text-[10px] font-sans-modern tracking-[0.3em] uppercase mb-8 transition-colors">
              <ArrowLeft size={14} className="mr-2" /> Back to Collection
            </Link>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
              <div>
                <span className="bg-gold text-primary text-[10px] font-sans-modern tracking-[0.2em] uppercase px-4 py-1 mb-6 inline-block">
                  {venue.category}
                </span>
                <h1 className="text-5xl md:text-8xl font-serif-display text-white mb-4 leading-none">
                  {venue.name}
                </h1>
                <div className="flex items-center text-white/80 text-sm font-sans-modern tracking-widest uppercase">
                  <MapPin size={16} className="mr-2 text-gold" />
                  {venue.location}
                </div>
              </div>
              <div className="flex items-center bg-white/10 backdrop-blur-md border border-white/20 p-6">
                <div className="text-center px-6 border-r border-white/10">
                  <span className="block text-[10px] font-sans-modern tracking-widest text-white/40 uppercase mb-2">Rating</span>
                  <div className="flex items-center justify-center">
                    <Star size={16} className="text-gold fill-gold mr-2" />
                    <span className="text-2xl font-serif-display text-white">{venue.curatorRating}</span>
                  </div>
                </div>
                <div className="text-center px-6">
                  <span className="block text-[10px] font-sans-modern tracking-widest text-white/40 uppercase mb-2">Region</span>
                  <span className="text-xl font-serif-display text-white">{venue.region}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-20">
          {/* Main Column */}
          <div className="lg:col-span-8">
            <div className="mb-20">
              <h2 className="text-3xl font-serif-display text-primary mb-8 italic">Curator's Review</h2>
              <p className="text-primary/70 font-serif-body text-xl leading-relaxed mb-10 first-letter:text-5xl first-letter:font-serif-display first-letter:text-gold first-letter:mr-3 first-letter:float-left">
                {venue.review}
              </p>
              <p className="text-primary/60 font-serif-body text-lg leading-relaxed">
                {venue.description}
              </p>
            </div>

            {/* Gallery */}
            {venue.gallery.length > 0 && (
              <div className="mb-20">
                <h2 className="text-3xl font-serif-display text-primary mb-10">Image Gallery</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {venue.gallery.map((img, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, scale: 0.95 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      className={cn("overflow-hidden h-80", i === 0 && "md:col-span-2 h-[500px]")}
                    >
                      <img src={img} alt={`${venue.name} gallery ${i}`} className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000" referrerPolicy="no-referrer" />
                    </motion.div>
                  ))}
                </div>
              </div>
            )}

            {/* Partner Spotlight */}
            <div className="bg-primary text-white p-12 relative overflow-hidden mb-20">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gold/10 -translate-y-1/2 translate-x-1/2 rounded-full blur-3xl" />
              <span className="text-gold font-sans-modern text-[10px] tracking-[0.4em] uppercase mb-4 block">Partner Spotlight</span>
              <h3 className="text-3xl font-serif-display mb-6">Exclusive Concierge Access</h3>
              <p className="text-white/60 font-serif-body text-lg mb-8 max-w-xl">
                Members of The Collection enjoy priority reservations and exclusive benefits at this venue through our global concierge partners.
              </p>
              <button className="bg-gold text-primary px-8 py-3 font-sans-modern text-[10px] tracking-[0.3em] uppercase hover:bg-white transition-colors">
                Inquire for Access
              </button>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-4">
            <div className="sticky top-32 space-y-12">
              <div className="bg-white p-10 luxury-shadow border border-primary/5">
                <h3 className="text-xl font-serif-display text-primary mb-8 border-b border-paper pb-4">Key Features</h3>
                <ul className="space-y-4">
                  {venue.features.map((feature, i) => (
                    <li key={i} className="flex items-center text-primary/70 text-sm font-serif-body">
                      <Check size={16} className="text-gold mr-3 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-paper border border-gold/20 p-10">
                <div className="flex items-center text-gold mb-6">
                  <Info size={20} className="mr-3" />
                  <h3 className="text-xl font-serif-display text-primary">Insider Tips</h3>
                </div>
                <p className="text-primary/70 font-serif-body text-sm leading-relaxed italic">
                  "{venue.insiderTips}"
                </p>
              </div>

              <div className="text-center">
                <button className="w-full bg-primary text-white py-5 font-sans-modern text-xs tracking-[0.3em] uppercase hover:bg-primary/90 transition-all flex items-center justify-center">
                  Visit Official Website <ExternalLink size={14} className="ml-3" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Similar Venues */}
      {similarVenues.length > 0 && (
        <section className="py-24 px-6 border-t border-primary/5">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-4xl font-serif-display text-primary mb-16 text-center">Similar <span className="italic">Destinations</span></h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
              {similarVenues.map((v, i) => (
                <VenueCard key={v.id} venue={v} index={i} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
};
