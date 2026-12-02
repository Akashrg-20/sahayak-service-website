// TODO(ACubeX): confirm final service names and details with the team before publishing.
// Add or remove entries freely; the UI renders from this list.
export const services = [
  {
    id: 'everyday',
    icon: 'Home',
    name: 'Everyday Help',
    summary: 'Support with day-to-day tasks and household needs.',
    items: [
      { name: 'Household tasks', detail: 'Help with routine tasks around the home, so everyday jobs are easier to get done.' },
      { name: 'Errands', detail: 'Help with running local errands when you are short on time.' },
      { name: 'Small repairs', detail: 'Assistance with minor fixes and small jobs around the house.' },
    ],
  },
  {
    id: 'professional',
    icon: 'Briefcase',
    name: 'Skilled Professionals',
    summary: 'Finding people with the right skills for a job.',
    items: [
      { name: 'Trades and technicians', detail: 'Connecting you with skilled workers for the job you need done.' },
      { name: 'Specialist advice', detail: 'Guidance from people with the right expertise for your situation.' },
    ],
  },
  {
    id: 'care',
    icon: 'HeartHandshake',
    name: 'Care and Support',
    summary: 'Support for people who need an extra hand.',
    items: [
      { name: 'Companionship', detail: 'Friendly, regular support for those who would like company.' },
      { name: 'Assisted tasks', detail: 'Help with daily activities for those who need an extra hand.' },
    ],
  },
  {
    id: 'local',
    icon: 'MapPin',
    name: 'Local Guidance',
    summary: 'Finding help and information close to you.',
    items: [
      { name: 'Nearby help', detail: 'Discovering the help that is available close to where you are.' },
      { name: 'Local information', detail: 'Simple pointers that make it clear where to start.' },
    ],
  },
];
