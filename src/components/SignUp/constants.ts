import { Activity, Briefcase, HeartPulse, type LucideIcon } from 'lucide-react';
import type { FormValues, Role, StepId } from './types';

export interface RoleOption {
  id: Role;
  title: string;
  description: string;
  hint: string;
  icon: LucideIcon;
}

export const ROLES: RoleOption[] = [
  {
    id: 'gp',
    title: 'General Physician',
    description: 'Send referrals to specialists',
    hint: 'General Physicians work in a General Physician clinic. No specialisation needed.',
    icon: HeartPulse,
  },
  {
    id: 'sp',
    title: 'Specialist',
    description: 'Receive referrals in your field',
    hint: 'You will choose your specialisation in a later step.',
    icon: Activity,
  },
  {
    id: 'st',
    title: 'Clinic staff',
    description: "Help manage the clinic's referrals",
    hint: 'Staff join the clinic straight away. No licence or specialisation needed.',
    icon: Briefcase,
  },
];

export const ROLE_LABEL: Record<Role, string> = { gp: 'General Physician', sp: 'Specialist', st: 'Clinic staff' };

export const LICENCE_BODIES = ['CPSO (Ontario)', 'CPSBC (British Columbia)', 'CPSA (Alberta)', 'Other'];

export const SPECIALISATIONS = [
  'Cardiology',
  'Neurology',
  'Gastroenterology',
  'Respirology',
  'Nephrology',
  'Endocrinology',
  'Dermatology',
];

/** The clinic type is not asked: it follows the role chosen at the start and is only sent to the API. */
const CLINIC_TYPE_BY_ROLE: Record<Role, string> = {
  gp: 'General Physician clinic',
  sp: 'Specialist clinic',
  st: 'Other',
};

export function clinicTypeFor(role: Role): string {
  return CLINIC_TYPE_BY_ROLE[role];
}

export const STEP_LABEL: Record<StepId, string> = {
  account: 'Account',
  clinic: 'Clinic',
  specialisation: 'Specialisation',
  review: 'Review',
};

export const INITIAL_VALUES: FormValues = {
  role: 'gp',
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  password: '',
  licenceBody: '',
  licenceNumber: '',
  clinicMode: 'existing',
  clientId: '',
  clinicId: '',
  clientName: '',
  clinicLabel: '',
  orgMode: 'existing',
  orgExisting: '',
  orgNew: '',
  specialisation: '',
  agree: false,
  website: '',
};
