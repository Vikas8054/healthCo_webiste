import { SchedulingHero } from '../../components/SchedulingHero/SchedulingHero';
import { SchedulingWalkthrough } from '../../components/SchedulingWalkthrough/SchedulingWalkthrough';
import { TestimonialsSection } from '../../components/TestimonialsSection/TestimonialsSection';

const SCHEDULING_PROOF = [
  {
    name: "2,606 bookings",
    quote: "Taken at one Brampton clinic with zero staff booking time — online, by Voice AI and by referral link.",
    role: "Brampton, ON · Jan–Aug 2026 · platform data",
    tag: "Platform data"
  },
  {
    name: "1,303 bookings",
    quote: "Taken online across four Ontario clinics, with no phone call needed.",
    role: "4 Ontario clinics · Mar–Aug 2026 · platform data",
    tag: "Platform data"
  },
  {
    name: "+13.3%",
    quote: "Growth in online bookings at those four clinics between consecutive two-month periods, after two-way RIS sync went live.",
    role: "4 Ontario clinics · May–Aug 2026 · platform data",
    tag: "Platform data"
  },
  {
    name: "~20% a month",
    quote: "Month-over-month growth in online bookings across our clients since launch — compounding, not a launch spike.",
    role: "Client base · Jan–Aug 2026",
    tag: "Aggregate"
  }
];

export function SchedulingAI() {
  return (
    <>
      <SchedulingHero />
      <TestimonialsSection testimonials={SCHEDULING_PROOF} eyebrow="ONLINE BOOKING, MEASURED" heading="What patients do when they can book themselves" />
      <SchedulingWalkthrough />
    </>
  );
}
