import { business, feesLabel } from '../content/business';
import { RippleMark, Shoreline, StoneCairn } from './artwork';
import { LampIcon, MailIcon, PhoneIcon } from './icons';
import { EmergencyContact } from './crisis-contact';
import { ReceptionHours } from './reception-hours';
import { SiteLink } from './site-link';

export function SiteFooter() {
  return (
    <footer className="relative lake-water-plain text-ink">
      <Shoreline above="var(--bg)" below="color-mix(in srgb, var(--water) 72%, var(--sky-horizon))" variant={1} />

      <div className="wrap py-14 sm:py-16">
        {/* Top row: cairn + wordmark + details */}
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-start gap-4">
              <StoneCairn className="h-14 w-16 shrink-0" />
              <div>
                <SiteLink href="/" aria-label={business.name} className="inline-flex flex-wrap items-center gap-2 no-underline hover:no-underline">
                  <RippleMark className="h-5 w-7 shrink-0" />
                  <span className="font-display text-2xl italic text-ink wrap-anywhere">{business.wordmark.primary}</span>
                  {business.wordmark.secondary && <span className="text-[0.68rem] font-semibold tracking-[0.18em] uppercase text-ink/75">
                    {business.wordmark.secondary}
                  </span>}
                </SiteLink>
                {business.address && <>
                  {business.locationNote && <p className="mt-3 max-w-sm text-sm leading-relaxed text-ink/80">{business.locationNote}</p>}
                  <address className="mt-3 text-sm font-medium not-italic text-ink">{business.formattedAddress}</address>
                </>}
              </div>
            </div>
          </div>

          <ReceptionHours label="Reception & sessions" className="md:col-span-4" />

          <div className={business.hours.length ? 'md:col-span-3' : 'md:col-span-7'}>
            <p className="eyebrow text-ink/70">Contact</p>
            <ul className="mt-3 list-none space-y-2.5 p-0 text-sm">
              <li>
                <a
                  href={`mailto:${business.email}`}
                  className="inline-flex items-center gap-2 break-all text-ink underline decoration-ink/40 hover:decoration-ink"
                >
                  <MailIcon className="h-4 w-4 shrink-0" />
                  <span>{business.email}</span>
                </a>
              </li>
              {business.phone && <li>
                <a
                  href={`tel:${business.phoneTel}`}
                  className="inline-flex items-center gap-2 text-ink underline decoration-ink/40 hover:decoration-ink"
                >
                  <PhoneIcon className="h-4 w-4 shrink-0" />
                  <span>{business.phone}</span>
                </a>
              </li>}
            </ul>

            <nav aria-label="Footer" className="mt-6 flex flex-wrap gap-x-4 gap-y-2 text-sm">
              <SiteLink href="/approaches/" className="text-ink/85 hover:text-ink hover:underline">Approaches</SiteLink>
              <SiteLink href="/clinicians/" className="text-ink/85 hover:text-ink hover:underline">Clinicians</SiteLink>
              <SiteLink href="/fees/" className="text-ink/85 hover:text-ink hover:underline">{feesLabel}</SiteLink>
              <SiteLink href="/contact/" className="text-ink/85 hover:text-ink hover:underline">Contact</SiteLink>
              <SiteLink href="/urgent-help/" className="font-semibold text-clay hover:underline">Urgent help</SiteLink>
            </nav>
          </div>
        </div>

        {/* One-line crisis note on every page */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-6 text-sm">
          <p className="inline-flex flex-wrap items-center gap-x-2 gap-y-1 text-ink">
            <LampIcon className="h-4 w-4 shrink-0 text-clay" />
            <span>
              {business.name} is not an emergency service. <EmergencyContact mentionSupport />
            </span>
          </p>
          <SiteLink href="/urgent-help/" className="font-semibold text-ink underline decoration-ink/50 hover:decoration-ink">
            All urgent support lines
          </SiteLink>
        </div>

        {/* Acknowledgement of Country & credit */}
        <div className="mt-6 flex flex-wrap items-baseline justify-between gap-4 border-t border-line pt-6 text-xs text-ink/75">
          {business.acknowledgement && <p className="max-w-2xl leading-relaxed">{business.acknowledgement}</p>}
          <span title="Made with care on jamstacks.net">
            Built with{' '}
            <a className="underline decoration-ink/40 hover:decoration-ink" href="https://jamstacks.net">
              jamstacks.net
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
