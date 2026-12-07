import background from '../assets/images/why-choose-us/why-bg.jpg';
import userInterface from '../assets/images/why-choose-us/user-interface.jpg';
import developerPlatform from '../assets/images/why-choose-us/developer-platform.jpg';
import migrationWizard from '../assets/images/why-choose-us/migration-wizard.jpg';
import orderTracking from '../assets/images/why-choose-us/order-tracking.jpg';
import onboarding from '../assets/images/why-choose-us/onboarding.jpg';
import crmApps from '../assets/images/why-choose-us/crm-apps.jpg';

// "Why We’re Awesome CRM?" section. Each card shows its photo + title, and its text on hover.
const cardText =
  'Migration dolor sit amet conseetur diisci velit sed quia non nuam eius modi tempora incidunt';

export const whyChoose = {
  subtitle: 'Why Choose Us',
  title: 'Why We’re Awesome CRM?',
  text: 'With more than 15 years of experience in the CRM industry we know what it’s like to be at every stage of a growing business',
  background,
  cards: [
    { image: userInterface, title: 'Simple Straight Forward User Interface Ect', text: cardText },
    // NOTE: developer-platform.jpg is a stand-in photo – replace the file with the classroom image
    { image: developerPlatform, title: 'Developer Platform That Tighter Integration', text: cardText },
    { image: migrationWizard, title: 'Migration Wizard To Data From Spreadly', text: cardText },
    // NOTE: placeholder title – this card's title wasn't visible in the design
    { image: orderTracking, title: 'Track Every Deal From Lead To Delivery', text: cardText },
    { image: onboarding, title: 'Consult, Onboarding And Training Programs', text: cardText },
    { image: crmApps, title: 'Sell On The With Our Awarded Crm Apps', text: cardText },
  ],
};
