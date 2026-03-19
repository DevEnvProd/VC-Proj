import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { MapPin, Star } from 'lucide-react';
import { Venue } from '@/src/constants';

interface VenueCardProps {
  venue: Venue;
  index: number;
}

export const VenueCard: React.FC<VenueCardProps> = ({ venue, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.6 }}
      className="group bg-white overflow-hidden luxury-shadow border border-primary/5 flex flex-col h-full"
    >
      <Link to={`/venue/${venue.id}`} className="relative h-72 overflow-hidden block">
        <img
          src={venue.image}
          alt={venue.name}
          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-4 left-4">
          <span className="bg-primary/80 backdrop-blur-sm text-gold text-[10px] font-sans-modern tracking-[0.2em] uppercase px-3 py-1 border border-gold/30">
            {venue.category}
          </span>
        </div>
      </Link>

      <div className="p-8 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h3 className="text-2xl font-serif-display text-primary mb-1 group-hover:text-gold transition-colors">
              {venue.name}
            </h3>
            <div className="flex items-center text-primary/40 text-[10px] font-sans-modern tracking-widest uppercase">
              <MapPin size={12} className="mr-1 text-gold" />
              {venue.location}
            </div>
          </div>
          <div className="flex items-center bg-paper px-2 py-1 rounded border border-primary/5">
            <Star size={12} className="text-gold fill-gold mr-1" />
            <span className="text-xs font-sans-modern font-bold text-primary">{venue.curatorRating}</span>
          </div>
        </div>

        <p className="text-primary/60 font-serif-body text-sm leading-relaxed mb-8 line-clamp-3">
          {venue.description}
        </p>

        <div className="mt-auto pt-6 border-t border-primary/5 flex justify-between items-center">
          <Link
            to={`/venue/${venue.id}`}
            className="text-[10px] font-sans-modern tracking-[0.3em] uppercase text-primary hover:text-gold transition-colors flex items-center group/btn"
          >
            View Details
            <motion.span
              className="ml-2"
              animate={{ x: [0, 5, 0] }}
              transition={{ repeat: Infinity, duration: 2 }}
            >
              →
            </motion.span>
          </Link>
          <span className="text-[10px] font-sans-modern tracking-[0.2em] uppercase text-primary/30">
            {venue.region}
          </span>
        </div>
      </div>
    </motion.div>
  );
};
