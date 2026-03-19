import React, { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import { Filter, Search, ChevronDown } from 'lucide-react';
import { VENUES, VenueCategory } from '@/src/constants';
import { VenueCard } from '@/src/components/VenueCard';
import { cn } from '@/src/lib/utils';

export const Directory = () => {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<VenueCategory | 'All'>('All');
  const [region, setRegion] = useState<'All' | 'Europe' | 'Americas' | 'Asia' | 'Middle East' | 'Oceania'>('All');

  const filteredVenues = useMemo(() => {
    return VENUES.filter((v) => {
      const matchesSearch = v.name.toLowerCase().includes(search.toLowerCase()) || 
                           v.location.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = category === 'All' || v.category === category;
      const matchesRegion = region === 'All' || v.region === region;
      return matchesSearch && matchesCategory && matchesRegion;
    });
  }, [search, category, region]);

  const categories: (VenueCategory | 'All')[] = ['All', 'Private Club', 'Casino Resort', 'Luxury Hotel', 'Rooftop Bar', 'Exclusive Lounge'];
  const regions = ['All', 'Europe', 'Americas', 'Asia', 'Middle East', 'Oceania'];

  return (
    <div className="pt-32 pb-20 px-6 bg-paper min-h-screen">
      <div className="max-w-7xl mx-auto">
        <header className="mb-16">
          <span className="text-gold font-sans-modern text-[10px] tracking-[0.4em] uppercase mb-4 block">The Directory</span>
          <h1 className="text-5xl md:text-7xl font-serif-display text-primary mb-8">
            The <span className="italic">Collection</span>
          </h1>
          <p className="text-primary/60 font-serif-body text-lg max-w-2xl leading-relaxed">
            Browse our meticulously curated selection of the world's most prestigious entertainment destinations.
          </p>
        </header>

        {/* Filters */}
        <div className="bg-white p-8 luxury-shadow mb-12 border border-primary/5 flex flex-col lg:flex-row gap-8 items-end">
          <div className="flex-grow w-full">
            <label className="block text-[10px] font-sans-modern tracking-[0.2em] uppercase text-primary/40 mb-3">Search Venues</label>
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-primary/30" size={16} />
              <input
                type="text"
                placeholder="Name or location..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-paper border border-primary/5 pl-12 pr-4 py-3 font-sans text-sm focus:outline-none focus:border-gold transition-colors"
              />
            </div>
          </div>

          <div className="w-full lg:w-64">
            <label className="block text-[10px] font-sans-modern tracking-[0.2em] uppercase text-primary/40 mb-3">Category</label>
            <div className="relative">
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as any)}
                className="w-full appearance-none bg-paper border border-primary/5 px-4 py-3 font-sans text-sm focus:outline-none focus:border-gold transition-colors cursor-pointer"
              >
                {categories.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
              <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-primary/30 pointer-events-none" size={16} />
            </div>
          </div>

          <div className="w-full lg:w-64">
            <label className="block text-[10px] font-sans-modern tracking-[0.2em] uppercase text-primary/40 mb-3">Region</label>
            <div className="relative">
              <select
                value={region}
                onChange={(e) => setRegion(e.target.value as any)}
                className="w-full appearance-none bg-paper border border-primary/5 px-4 py-3 font-sans text-sm focus:outline-none focus:border-gold transition-colors cursor-pointer"
              >
                {regions.map(r => <option key={r} value={r}>{r}</option>)}
              </select>
              <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-primary/30 pointer-events-none" size={16} />
            </div>
          </div>
        </div>

        {/* Results */}
        <div className="mb-8 flex justify-between items-center">
          <p className="text-[10px] font-sans-modern tracking-[0.2em] uppercase text-primary/40">
            Showing {filteredVenues.length} Results
          </p>
        </div>

        {filteredVenues.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {filteredVenues.map((venue, i) => (
              <VenueCard key={venue.id} venue={venue} index={i} />
            ))}
          </div>
        ) : (
          <div className="py-40 text-center">
            <h3 className="text-2xl font-serif-display text-primary/40 mb-4 italic">No venues found matching your criteria.</h3>
            <button 
              onClick={() => { setSearch(''); setCategory('All'); setRegion('All'); }}
              className="text-gold font-sans-modern text-[10px] tracking-[0.3em] uppercase border-b border-gold/30 hover:border-gold transition-all pb-1"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
