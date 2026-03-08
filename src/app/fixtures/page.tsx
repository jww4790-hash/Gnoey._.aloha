'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import fixtures from '@/data/fixtures.json';
import MatchCard from '@/components/MatchCard';
import FilterBar from '@/components/FilterBar';

export default function FixturesPage() {
  const [activeLeague, setActiveLeague] = useState<string | null>(null);
  const [activeVenue, setActiveVenue] = useState<string | null>(null);

  const filteredMatches = fixtures.filter((match) => {
    const isLeagueMatch = activeLeague ? match.competition === activeLeague : true;
    const isVenueMatch = activeVenue ? match.venue === activeVenue : true;
    return isLeagueMatch && isVenueMatch;
  });

  return (
    <div className="flex flex-col">
      <div className="mb-10 text-center sm:text-left">
        <h1 className="mb-4 text-4xl font-black tracking-tight text-white lg:text-5xl">
          Season Fixtures
        </h1>
        <p className="text-lg text-text-secondary">
          Stay updated with Chelsea's upcoming fixtures across all competitions.
        </p>
      </div>

      <FilterBar
        activeLeague={activeLeague}
        activeVenue={activeVenue}
        onLeagueChange={setActiveLeague}
        onVenueChange={setActiveVenue}
      />

      {filteredMatches.length === 0 ? (
        <div className="flex h-40 items-center justify-center rounded-2xl border border-border bg-card">
          <p className="text-lg font-semibold text-text-secondary">
            No matches found for the selected filters.
          </p>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence>
            {filteredMatches.map((match) => (
              <motion.div
                key={match.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.2 }}
              >
                <MatchCard {...match} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
