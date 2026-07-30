import { PatientCommsHero } from '../../components/PatientCommsHero/PatientCommsHero';
import { PatientCommsWalkthrough } from '../../components/PatientCommsWalkthrough/PatientCommsWalkthrough';
import { TestimonialsSection } from '../../components/TestimonialsSection/TestimonialsSection';

const PATIENT_TESTIMONIALS = [
  {
    name: 'Dr. Elena Rostova',
    role: 'Pediatrician — Kids Care Clinic',
    quote: "Parents love the simple SMS reminders. No-shows decreased by 40% and we didn't have to call anyone manually.",
  },
  {
    name: 'Marcus T.',
    role: 'Verified Patient',
    quote: 'Being able to upload my health insurance photo and confirm my slot in 2 minutes is so convenient. No more clipboards!',
  },
  {
    name: "Liam O'Connor",
    role: 'Practice Director — Summit Wellness',
    quote: 'WhatsApp intake consent has saved our front desk 10 hours a week. Patients respond much faster than they do to emails.',
  },
  {
    name: 'Sarah Jenkins',
    role: 'Clinic Manager — Metro Health Group',
    quote: 'The patient communication module has transformed our check-in process. Our form completion rate went from 40% to 85% in the first month.',
  },
];

export function PatientComms() {
  return (
    <>
      <PatientCommsHero />
      <PatientCommsWalkthrough />
      <TestimonialsSection testimonials={PATIENT_TESTIMONIALS} heading="What Patients & Clinicians Say" />
    </>
  );
}
