import type { Metadata } from 'next';
import {
  BeginSteps,
  CrisisBand,
  FindUsBand,
  HomeHero,
  PracticeQualities,
  RakedFeesPreview,
  ShorelineApproaches,
  SteppingClinicians,
} from '../components/sections';
import { Shoreline } from '../components/artwork';
import { approaches } from '../content/approaches';
import { clinicians, openCliniciansSummary } from '../content/clinicians';
import { business, demoLandmark, feesLabel, headline, isAustralianPractice } from '../content/business';
import { fees } from '../content/fees';
import { absoluteUrl } from '../lib/paths';
import { businessStructuredData, jsonLd } from '../lib/structured-data';

export const metadata: Metadata = {
  alternates: { canonical: absoluteUrl('/') },
};

export default function HomePage() {
  return (
    <>
      <HomeHero
        headline={headline}
        primaryAction="Make a first enquiry"
        subline={business.introduction}
        secondaryAction="Meet the clinicians"
        availabilitySummary={openCliniciansSummary(clinicians)}
      />

      <Shoreline above="var(--water-deep)" below="var(--surface)" variant={0} />

      <PracticeQualities eyebrow="What it’s like here">
        <PracticeQualities.Item step={0} phrase={demoLandmark ? 'A waiting room you rarely share.' : 'Room to take your time.'}>
          {demoLandmark
            ? 'Appointments are staggered across our rooms so arrivals and departures seldom cross paths, giving you a quiet minute to settle before you sit down.'
            : 'Your first enquiry can be brief. We can talk through what to expect before you decide whether to book.'}
        </PracticeQualities.Item>
        <PracticeQualities.Item step={1} phrase={demoLandmark ? 'Soundproofed rooms facing the water.' : 'A private space to talk.'}>
          {demoLandmark
            ? `Each room is acoustically insulated and looks towards ${demoLandmark}—warm natural timber, soft daylight and no clinical strip lighting.`
            : 'You can ask your clinician how confidentiality works and share what you feel ready to discuss.'}
        </PracticeQualities.Item>
        <PracticeQualities.Item step={2} phrase="In person, or from home by telehealth.">
          {business.serviceArea
            ? `Meet with your clinician in person or join by secure video from ${business.serviceArea}.`
            : 'Ask about in-person and telehealth availability when you enquire.'}
        </PracticeQualities.Item>
      </PracticeQualities>

      <Shoreline above="var(--surface)" below="color-mix(in srgb, var(--water) 72%, var(--sky-horizon))" variant={1} />

      <ShorelineApproaches
        eyebrow="Ways of working"
        heading={
          <>
            Seven approaches, explained <em>plainly</em>
          </>
        }
        intro="You do not need to know which acronym fits before you reach out. Your clinician will talk through what may help at your own pace."
        ctaLabel="Explore all approaches"
        items={approaches}
      />

      <Shoreline above="var(--water-deep)" below="var(--bg)" variant={2} />

      <SteppingClinicians
        eyebrow="Who you’d be talking to"
        heading={
          <>
            Four clinicians, <em>read about first</em>
          </>
        }
        intro="Three psychologists and one counsellor seeing adults (18+) and couples. Ask for someone specific, or let us know you have no preference."
        ctaLabel="Read full profiles"
        items={clinicians}
      />

      <Shoreline above="var(--bg)" below="var(--sand-deep)" variant={0} />

      <RakedFeesPreview
        eyebrow="Fees, plainly"
        heading={
          <>
            Clear fees{isAustralianPractice ? <> and <em>Medicare</em> notes</> : <> for <em>each session</em></>}
          </>
        }
        fromNote={isAustralianPractice
          ? 'Standard sessions run for 50 minutes (80 minutes for couples). Medicare rebates apply to eligible psychologist sessions with a GP plan.'
          : 'Standard sessions run for 50 minutes (80 minutes for couples). Prices are shown in AUD.'}
        ctaLabel={feesLabel}
        items={fees}
      />

      <Shoreline above="var(--sand-deep)" below="var(--surface)" variant={1} />

      <BeginSteps
        eyebrow="How to begin"
        heading={
          <>
            Four unhurried <em>steps</em>
          </>
        }
      >
        <BeginSteps.Step number="1" title="Send an enquiry">
          Write a brief note through our enquiry page or by email. You do not need to share personal details yet.
        </BeginSteps.Step>
        <BeginSteps.Step number="2" title="Have a free 15-minute fit call">
          We reply within two business days to arrange a short phone chat about who might suit and what days work.
        </BeginSteps.Step>
        <BeginSteps.Step number="3" title={isAustralianPractice ? 'Ask your GP if claiming Medicare' : 'Choose a session that suits you'}>
          {isAustralianPractice
            ? 'If you are seeing a psychologist and would like a Medicare rebate, ask your GP about a Mental Health Treatment Plan before your first session.'
            : 'Ask about the clinician, session format and fees before you book.'}
        </BeginSteps.Step>
        <BeginSteps.Step number="4" title="Come to your first session">
          We’ll confirm how to find us or join online so you can arrive with time to settle.
        </BeginSteps.Step>
      </BeginSteps>

      <Shoreline above="var(--surface)" below="var(--crisis-bg)" variant={2} />

      <CrisisBand
        eyebrow="If you need help now"
        heading={
          <>
            Support is available <em>tonight</em>
          </>
        }
        note={`${business.name} is not a crisis or emergency service. Messages are not monitored for emergencies.`}
        moreLabel="See urgent help"
      />

      <Shoreline above="var(--crisis-bg)" below="var(--bg)" variant={0} />

      <FindUsBand
        eyebrow={business.address ? 'Visit the practice' : 'Reception'}
        heading={
          <>
            {business.address
              ? demoLandmark
                ? <>On the <em>{business.address.addressLocality} Foreshore</em></>
                : <>Find us in <em>{business.address.addressLocality}</em></>
              : <>When to <em>reach us</em></>}
          </>
        }
        directionsLabel="Get directions"
        enquireLabel="Make a first enquiry"
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(businessStructuredData()) }}
      />
    </>
  );
}
