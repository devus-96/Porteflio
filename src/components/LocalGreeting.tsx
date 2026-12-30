import React, { useEffect, useState } from 'react';

const TIME_ZONE = 'Africa/Douala';

const timeFormatter = new Intl.DateTimeFormat('fr-FR', {
  timeZone: TIME_ZONE,
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
});

const hourFormatter = new Intl.DateTimeFormat('en-US', {
  timeZone: TIME_ZONE,
  hour: 'numeric',
  hourCycle: 'h23',
});

const getGreeting = (hour: number) => {
  if (hour >= 5 && hour < 12) return 'Bonne matinée';
  if (hour >= 12 && hour < 18) return 'Bon après-midi';
  return 'Bonne soirée';
};

/** Salutation et heure actuelle au Cameroun, quel que soit le fuseau du visiteur. */
const LocalGreeting: React.FC = () => {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const hour = Number(hourFormatter.format(now));
  const isDay = hour >= 5 && hour < 18;

  return (
    <p className="flex items-center gap-2 text-sm mb-10 md:mb-14">
      <svg
        width="14"
        height="14"
        viewBox="0 0 24 24"
        fill="none"
        stroke="var(--text-muted)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="shrink-0"
        aria-hidden="true"
      >
        {isDay ? (
          <>
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
          </>
        ) : (
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
        )}
      </svg>
      <span className="font-medium text-[var(--text-primary)] bg-[var(--accent-red)]/40">{getGreeting(hour)}</span>
      <span className="text-red-600" aria-hidden="true">·</span>
      <time className="tabular-nums text-[var(--text-muted)]" title="Heure locale au Cameroun">
        {timeFormatter.format(now)}
      </time>
    </p>
  );
};

export default LocalGreeting;
