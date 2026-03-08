import Link from 'next/link';

interface MatchCardProps {
  id: number;
  opponent: string;
  stadium: string;
  competition: string;
  date: string;
  venue: string;
  tags: string[];
}

export default function MatchCard({
  id,
  opponent,
  stadium,
  competition,
  date,
  venue,
  tags,
}: MatchCardProps) {
  const isHome = venue === 'Home';
  const matchDate = new Date(date);

  return (
    <Link
      href={`/matches/${id}`}
      className="group relative block overflow-hidden rounded-2xl border border-border bg-card p-6 transition-all hover:-translate-y-1 hover:border-chelsea-blue/50 hover:shadow-[0_10px_30px_rgba(3,70,148,0.15)]"
    >
      <div className="absolute -right-16 -top-16 h-32 w-32 rounded-full bg-chelsea-blue/10 blur-2xl transition-all group-hover:bg-chelsea-blue/20"></div>
      
      <div className="relative z-10 flex flex-col h-full">
        <div className="mb-4 flex items-center justify-between">
          <span
            className={`rounded px-2.5 py-1 text-xs font-bold uppercase tracking-wider ${
              isHome
                ? 'bg-chelsea-blue text-white'
                : 'bg-white text-chelsea-blue'
            }`}
          >
            {venue}
          </span>
          <span className="text-sm font-semibold text-text-secondary">
            {competition}
          </span>
        </div>

        <h3 className="mb-1 text-2xl font-black tracking-tight text-white group-hover:text-chelsea-yellow transition-colors">
          {opponent}
        </h3>
        
        <p className="mb-6 text-sm text-text-secondary">
          {matchDate.toLocaleDateString('en-US', {
            weekday: 'short',
            month: 'short',
            day: 'numeric',
          })}
          {' • '}
          {matchDate.toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit',
            hour12: false,
          })}
          {' • '}
          {stadium}
        </p>

        <div className="mt-auto flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-border/50 px-3 py-1 text-xs font-medium text-text-secondary border border-border"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}
