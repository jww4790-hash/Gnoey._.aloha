'use client';

import { LEAGUES, VENUE } from '@/constants';

interface FilterBarProps {
  activeLeague: string | null;
  activeVenue: string | null;
  onLeagueChange: (league: string | null) => void;
  onVenueChange: (venue: string | null) => void;
}

export default function FilterBar({
  activeLeague,
  activeVenue,
  onLeagueChange,
  onVenueChange,
}: FilterBarProps) {
  const leagues = Object.values(LEAGUES);
  const venues = Object.values(VENUE);

  return (
    <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-border pb-6">
      <div className="flex flex-wrap items-center gap-2">
        <span className="mr-2 text-sm font-bold uppercase tracking-widest text-text-secondary">
          Competition
        </span>
        <FilterButton
          label="All"
          isActive={activeLeague === null}
          onClick={() => onLeagueChange(null)}
        />
        {leagues.map((league) => (
          <FilterButton
            key={league}
            label={league}
            isActive={activeLeague === league}
            onClick={() => onLeagueChange(league)}
          />
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <span className="mr-2 text-sm font-bold uppercase tracking-widest text-text-secondary">
          Location
        </span>
        <FilterButton
          label="All"
          isActive={activeVenue === null}
          onClick={() => onVenueChange(null)}
        />
        {venues.map((venue) => (
          <FilterButton
            key={venue}
            label={venue}
            isActive={activeVenue === venue}
            onClick={() => onVenueChange(venue)}
          />
        ))}
      </div>
    </div>
  );
}

function FilterButton({
  label,
  isActive,
  onClick,
}: {
  label: string;
  isActive: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`rounded-full border px-4 py-1.5 text-sm font-semibold transition-all ${
        isActive
          ? 'border-chelsea-blue bg-chelsea-blue text-white shadow-md'
          : 'border-border bg-card text-text-secondary hover:border-chelsea-blue/50 hover:text-white'
      }`}
    >
      {label}
    </button>
  );
}
