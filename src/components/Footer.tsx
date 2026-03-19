import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Twitter, Facebook, Mail } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-primary text-white pt-20 pb-10 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
        <div className="col-span-1 md:col-span-2">
          <Link to="/" className="flex flex-col items-start mb-6">
            <span className="text-3xl font-serif-display tracking-[0.2em] text-white leading-none">
              THE VENUE
            </span>
            <span className="text-xs font-sans-modern tracking-[0.5em] text-gold mt-1 uppercase">
              Collection
            </span>
          </Link>
          <p className="text-white/60 font-serif-body text-lg max-w-md leading-relaxed">
            Curating the world's finest entertainment destinations. An exclusive directory for those who seek the extraordinary in every corner of the globe.
          </p>
          <div className="flex space-x-6 mt-8">
            <a href="#" className="text-white/40 hover:text-gold transition-colors"><Instagram size={20} /></a>
            <a href="#" className="text-white/40 hover:text-gold transition-colors"><Twitter size={20} /></a>
            <a href="#" className="text-white/40 hover:text-gold transition-colors"><Facebook size={20} /></a>
          </div>
        </div>

        <div>
          <h4 className="font-sans-modern text-xs tracking-[0.2em] uppercase text-gold mb-8">Navigation</h4>
          <ul className="space-y-4 font-sans text-sm tracking-widest uppercase text-white/60">
            <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
            <li><Link to="/directory" className="hover:text-white transition-colors">Directory</Link></li>
            <li><Link to="/about" className="hover:text-white transition-colors">About</Link></li>
            <li><Link to="/directory?category=Private Club" className="hover:text-white transition-colors">Private Clubs</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-sans-modern text-xs tracking-[0.2em] uppercase text-gold mb-8">Contact</h4>
          <ul className="space-y-4 font-sans text-sm text-white/60">
            <li className="flex items-center space-x-3">
              <Mail size={16} className="text-gold" />
              <span>editorial@thevenuecollection.com</span>
            </li>
            <li>Mayfair, London</li>
            <li>New York City, NY</li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-10 border-t border-white/10 flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0 text-[10px] tracking-[0.3em] uppercase text-white/30">
        <p>© 2026 THE VENUE COLLECTION. ALL RIGHTS RESERVED.</p>
        <div className="flex space-x-8">
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
        </div>
      </div>
      
      <div className="max-w-4xl mx-auto mt-12 text-center">
        <p className="text-[9px] font-sans tracking-widest text-white/20 leading-loose uppercase">
          Disclaimer: The Venue Collection is an independent editorial guide. Inclusion in the collection is by invitation only. We do not accept payment for listings to maintain the integrity of our curation.
        </p>
      </div>
    </footer>
  );
};
