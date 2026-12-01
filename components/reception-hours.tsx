import { business } from '../content/business';
import { OpenBadge } from './open-badge';
import { TimeZoneNote } from './time-zone-note';

export function ReceptionHours({ label = 'Reception hours', className }: { label?: string; className: string }) {
  if (!business.hours.length) return null;
  return (
    <div className={className}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="eyebrow text-ink/80">{label}</h2>
        <OpenBadge hours={business.hours} />
      </div>
      <dl className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1.5 text-sm">
        {business.hoursSummary.map(row => (
          <div key={row.days} className="contents">
            <dt className="font-medium text-ink">{row.days}</dt>
            <dd className="text-muted">{row.hours}</dd>
          </div>
        ))}
      </dl>
      <TimeZoneNote />
    </div>
  );
}
