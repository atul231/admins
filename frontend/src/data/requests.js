import {
  UserIcon,
  AcademicCapIcon,
  BriefcaseIcon,
  BuildingOffice2Icon,
  UsersIcon
} from '@heroicons/react/24/outline';

// Data for the tabs (replaces your old requestStats object)
export const requestTabs = [
  { name: 'All Requests', count: 22300, icon: UsersIcon, current: true },
  { name: 'Students', count: 8000, icon: AcademicCapIcon, current: false },
  { name: 'Freshers', count: 3260, icon: UserIcon, current: false },
  { name: 'Professionals', count: 5260, icon: BriefcaseIcon, current: false },
  { name: 'Companies', count: 50, icon: BuildingOffice2Icon, current: false },
];

// Updated data for the table with new fields like 'source' and 'assignedTo'
export const requestsData = [
  {
    id: 'REQ-2024-001',
    source: { name: 'Student', icon: AcademicCapIcon },
    type: 'Mock Interview',
    requestedBy: 'Jonathan Higgins',
    status: 'New',
    priority: 'High',
    assignedTo: 'Uassam',
  },
  {
    id: 'REQ-2024-001',
    source: { name: 'Fresher', icon: UserIcon },
    type: 'Career Craft',
    requestedBy: 'Devon Miles',
    status: 'In Progress',
    priority: 'Medium',
    assignedTo: 'Rick',
  },
  {
    id: 'REQ-2024-002',
    source: { name: 'Professional', icon: BriefcaseIcon },
    type: 'Referral Job Posting',
    requestedBy: 'Col. Roderick Decker',
    status: 'Awaiting Info',
    priority: 'Low',
    assignedTo: 'Col. F',
  },
  {
    id: 'REQ-2024-003',
    source: { name: 'Company', icon: BuildingOffice2Icon },
    type: 'Company Branding',
    requestedBy: 'TalentConnect',
    status: 'New',
    priority: 'Medium',
    assignedTo: 'B.A. B',
  },
  {
    id: 'REQ-2024-004',
    source: { name: 'College', icon: BuildingOffice2Icon },
    type: 'Transformative Seminar',
    requestedBy: 'ABC College',
    status: 'Resolved',
    priority: 'High',
    assignedTo: 'Dori',
  },
  {
    id: 'REQ-2024-005',
    source: { name: 'Student', icon: AcademicCapIcon },
    type: 'Counselling Session',
    requestedBy: 'Alicia Sierra',
    status: 'Closed',
    priority: 'High',
    assignedTo: 'Angel',
  },
];