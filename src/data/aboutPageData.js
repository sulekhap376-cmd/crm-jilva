import bannerImage from '../assets/images/about/about-banner.jpg';
import team1 from '../assets/images/team/team-1.png';
import team2 from '../assets/images/team/team-2.png';
import team3 from '../assets/images/team/team-3.png';
import { FacebookIcon, InstagramIcon, LinkedinIcon, TwitterIcon } from '../components/Icons';

// About page (/about). The about text, brands, "Why We’re Awesome CRM?" and promo cards
// reuse the Home One / Contact data – only the banner and the team are defined here.
export const aboutBanner = {
  title: 'About Us',
  image: bannerImage, // replace src/assets/images/about/about-banner.jpg with the final banner photo
  breadcrumb: [{ label: 'Home', href: '/' }, { label: 'About' }],
};

export const teamIntro = {
  subtitle: 'Team',
  title: 'Our Expert Team',
  text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt labore et dolore magna aliqua Quis ipsum',
};

// Social links shown on every card – swap the "#" for each person's real profile.
const socials = (name) => [
  { label: `${name} on Facebook`, href: '#', Icon: FacebookIcon },
  { label: `${name} on Twitter`, href: '#', Icon: TwitterIcon },
  { label: `${name} on LinkedIn`, href: '#', Icon: LinkedinIcon },
  { label: `${name} on Instagram`, href: '#', Icon: InstagramIcon },
];

// Add / remove people here – 3 cards per row on desktop.
export const teamMembers = [
  { name: 'Alex Maxwel', role: 'Founder', image: team1 },
  { name: 'Daniel Brooks', role: 'Sales Manager', image: team2 },
  { name: 'Emma Watson', role: 'Marketing Lead', image: team3 },
].map((member) => ({ ...member, socials: socials(member.name) }));
