import salesBg from '../assets/images/features/sales-bg.jpg';
import iconMeetingsHand from '../assets/images/features/icon-meetings-hand.png';
import iconNumbersSteps from '../assets/images/features/icon-numbers-steps.png';
import iconTeamCycle from '../assets/images/features/icon-team-cycle.png';
import { features } from './featuresData';

// Home Three "Keep Up The Sales Remote Features" (dark photo version). Heading, intro text and the
// 3 card titles / texts come from featuresData.js – the same as Home One's Features card.
// Only the icons differ (this design has its own set).
const icons = [iconMeetingsHand, iconNumbersSteps, iconTeamCycle];

export const featuresThree = {
  subtitle: features.subtitle,
  title: features.title,
  text: features.text,
  items: features.items.map((item, i) => ({ ...item, icon: icons[i] ?? item.icon })),
  highlights: ['Enterprise-class applications', 'Leading CRM vendors', 'Relentless focus on re-invention'],
  background: salesBg,
};
