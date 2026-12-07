import salesForce from '../assets/images/platform/sales-force.jpg';
import processManagement from '../assets/images/platform/process-management.jpg';
import omniChannel from '../assets/images/platform/omni-channel.jpg';
import marketingAutomation from '../assets/images/platform/marketing-automation.jpg';
import teamCollaboration from '../assets/images/platform/team-collaboration.jpg';
import iconRules from '../assets/images/platform/icon-rules.png';
import iconBuilder from '../assets/images/platform/icon-builder.png';

// "Features Selling Easier" tabs section. Edit text here – each tab object is one tab.
export const platformIntro = {
  subtitle: 'Jilva Platform',
  title: 'Features Selling Easier',
  text: 'Conquer every stage of the customer journey with Jilva CRM completely free CRM at its core the customer They’re powerful alone',
};

// Two points shown under each tab's title (the layout is made for exactly two)
const defaultPoints = [
  {
    icon: iconRules,
    title: 'Processing Rules',
    text: 'Your home equity by paying amet seeturlit sed dolor',
  },
  {
    icon: iconBuilder,
    title: 'Sales Process Builder',
    text: 'Your home equity by paying amet seeturlit sed dolor',
  },
];

// accent = colour of the tab's left border: 'red' | 'blue' | 'dark'
export const platformTabs = [
  {
    id: 'sales-force-automation',
    label: 'Sales Force Automation',
    accent: 'red',
    image: { src: salesForce, alt: 'Two colleagues smiling while working on a laptop in an office' },
    points: defaultPoints,
    link: { label: 'Discover More', href: '/features' },
  },
  {
    id: 'process-management',
    label: 'Process Management',
    accent: 'blue',
    image: { src: processManagement, alt: 'Woman planning her work with a notebook and laptop' },
    points: defaultPoints,
    link: { label: 'Discover More', href: '/features' },
  },
  {
    id: 'omni-channel',
    label: 'Omni Channel',
    accent: 'dark',
    image: { src: omniChannel, alt: 'Business partners shaking hands over a signed contract' },
    points: defaultPoints,
    link: { label: 'Discover More', href: '/features' },
  },
  {
    id: 'marketing-automation',
    label: 'Marketing Automation',
    accent: 'red',
    image: { src: marketingAutomation, alt: 'Two businessmen shaking hands' },
    points: defaultPoints,
    link: { label: 'Discover More', href: '/features' },
  },
  {
    id: 'team-collaboration',
    label: 'Team Collaboration',
    accent: 'blue',
    image: { src: teamCollaboration, alt: 'Woman thinking while working on a laptop at her desk' },
    points: defaultPoints,
    link: { label: 'Discover More', href: '/features' },
  },
];
