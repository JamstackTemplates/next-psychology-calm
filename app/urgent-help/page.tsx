import type { Metadata } from 'next';
import { LakesideLamp } from '../../components/artwork';
import { PageHead } from '../../components/page-head';
import { PageCta, UrgentSupportList } from '../../components/sections';
import { business } from '../../content/business';
import { EmergencyContact, practiceCrisisLines } from '../../components/crisis-contact';
import { absoluteUrl } from '../../lib/paths';

export const metadata: Metadata = {
  title: 'Urgent help',
  description: `Urgent help and crisis support. ${business.name} is not an emergency service.`,
  alternates: { canonical: absoluteUrl('/urgent-help/') },
};

export default function UrgentHelpPage() {
  return (
    <>
      <PageHead
        eyebrow="Urgent help"
        title={
          <>
            If you need <em>help now</em>
          </>
        }
        art={<LakesideLamp className="h-40 w-32 sm:h-48 sm:w-36" />}
      >
        <p className="font-display text-[clamp(1.6rem,3.2vw,2.35rem)] leading-[1.2] font-light text-ink">
          <EmergencyContact linkClassName="font-normal text-clay underline decoration-clay/50 hover:decoration-clay" />
        </p>
        <p className="mt-4 text-base text-muted">
          {business.name} is not a crisis or emergency service. Messages are not monitored for emergencies.
        </p>
      </PageHead>

      {practiceCrisisLines.length > 0 && <section aria-label="Crisis and support phone lines" className="bg-bg py-12 sm:py-16">
        <div className="wrap">
          <p className="eyebrow mb-6">24/7 and specialist support lines</p>
          <UrgentSupportList lines={practiceCrisisLines} />
        </div>
      </section>}

      <PageCta
        eyebrow="After you’re safe"
        heading={
          <>
            When you are ready for <em>ongoing support</em>
          </>
        }
        body={`Once the immediate moment has passed, you can enquire with ${business.name} about ongoing counselling and psychology.`}
        actionLabel="Make a first enquiry"
        tone="surface"
      />
    </>
  );
}
