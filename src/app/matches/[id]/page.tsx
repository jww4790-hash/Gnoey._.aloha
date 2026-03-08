import { notFound } from 'next/navigation';
import Link from 'next/link';
import fixtures from '@/data/fixtures.json';
import Countdown from '@/components/Countdown';

export async function generateStaticParams() {
  return fixtures.map((match) => ({
    id: match.id.toString(),
  }));
}

export default function MatchDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const match = fixtures.find((f) => f.id.toString() === params.id);

  if (!match) {
    notFound();
  }

  const isHome = match.venue === 'Home';
  const matchDate = new Date(match.date);

  // Mock data for Match Insights (MVP scope)
  const insights = [
    {
      title: 'Current Form',
      content: 'Chelsea is looking to maintain their aggressive pressing game from the last fixture.',
    },
    {
      title: 'Key Battle',
      content: 'Midfield control will be crucial in this matchup. Expect intense duels in the center of the pitch.',
    },
    {
      title: 'What to Watch',
      content: 'How the wings open up space against a potentially low-block defense.',
    },
  ];

  return (
    <div className="flex flex-col gap-8 pb-12">
      <div className="mb-4">
        <Link
          href="/fixtures"
          className="inline-flex items-center text-sm font-semibold text-text-secondary transition-colors hover:text-white"
        >
          ← Back to Fixtures
        </Link>
      </div>

      <section className="relative overflow-hidden rounded-3xl border border-border bg-card p-8 shadow-2xl sm:p-12 lg:p-16">
        <div
          className={`absolute inset-0 bg-gradient-to-br ${
            isHome ? 'from-chelsea-blue/20' : 'from-white/10'
          } to-transparent`}
        ></div>
        
        <div className="relative z-10">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-border/50 pb-6">
            <div className="flex items-center gap-3">
              <span
                className={`rounded px-3 py-1 text-sm font-bold uppercase tracking-widest ${
                  isHome
                    ? 'bg-chelsea-blue text-white'
                    : 'bg-white text-chelsea-blue'
                }`}
              >
                {match.venue}
              </span>
              <span className="text-lg font-bold text-text-secondary">
                {match.competition}
              </span>
            </div>
            <div className="flex items-center gap-2">
              {match.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-black/40 px-3 py-1.5 text-xs font-semibold text-chelsea-yellow ring-1 ring-chelsea-yellow/30"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="mb-10 flex flex-col items-center text-center lg:flex-row lg:justify-between lg:text-left">
            <div className="lg:w-1/2">
              <h1 className="mb-2 text-5xl font-black tracking-tight text-white md:text-6xl lg:text-7xl">
                {match.opponent}
              </h1>
              <p className="text-xl font-medium text-text-secondary">
                {matchDate.toLocaleDateString('en-US', {
                  weekday: 'long',
                  day: 'numeric',
                  month: 'long',
                  year: 'numeric',
                })}
              </p>
              <p className="mt-2 flex items-center justify-center gap-2 text-lg text-text-secondary lg:justify-start">
                <span className="text-white">Kick-off:</span>
                {matchDate.toLocaleTimeString('en-US', {
                  hour: '2-digit',
                  minute: '2-digit',
                  hour12: false,
                })}
                {' | '}
                {match.stadium}
              </p>
            </div>
            
            <div className="mt-10 w-full rounded-2xl border border-white/5 bg-black/40 p-6 backdrop-blur-sm lg:mt-0 lg:w-auto">
              <h2 className="mb-4 text-center text-xs font-bold uppercase tracking-widest text-text-secondary">
                Time Until Kick-off
              </h2>
              <Countdown targetDate={match.date} />
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-3">
        {insights.map((insight, index) => (
          <div
            key={index}
            className="flex flex-col rounded-2xl border border-border bg-card p-6 shadow-lg"
          >
            <h3 className="mb-3 text-lg font-bold text-chelsea-yellow">
              {insight.title}
            </h3>
            <p className="text-base font-medium leading-relaxed text-text-secondary">
              {insight.content}
            </p>
          </div>
        ))}
      </section>

      <section className="mt-8 rounded-2xl border border-border bg-card p-8 text-center text-text-secondary">
        <p className="font-semibold italic">
          "Form is temporary, class is permanent." - Keep the blue flag flying high.
        </p>
      </section>
    </div>
  );
}
