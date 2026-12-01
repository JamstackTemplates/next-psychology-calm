import { business } from '../content/business';
import { localCrisisLines } from '../content/crisis';

export const practiceCrisisLines = localCrisisLines(business.address);

const emergency = practiceCrisisLines.find(line => line.id === 'emergency');
const lifeline = practiceCrisisLines.find(line => line.id === 'lifeline');

export const primaryCrisisLines = [emergency, lifeline].filter(line => line !== undefined);

export function EmergencyContact({ mentionSupport = false, linkClassName = 'font-semibold underline' }: {
  mentionSupport?: boolean;
  linkClassName?: string;
}) {
  if (!emergency) return <>If you or someone else is in immediate danger, call your local emergency services.</>;

  return <>
    In Australia, call <a href={`tel:${emergency.tel}`} className={linkClassName}>{emergency.number}</a> if you or someone else is in immediate danger.
    {mentionSupport && lifeline && <> For crisis support, call {lifeline.name} on{' '}
      <a href={`tel:${lifeline.tel}`} className={linkClassName}>{lifeline.number}</a>.
    </>}
  </>;
}
