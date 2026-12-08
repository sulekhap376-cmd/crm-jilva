import photo from '../assets/images/assistant/assistant.jpg';
// line icons shared with the stats strip; AssistantSection.css turns them red
import iconUser from '../assets/images/stats/icon-user.png';
import iconHands from '../assets/images/stats/icon-professionals.png';
import iconClipboard from '../assets/images/stats/icon-employee.png';

// Home Three "Conversational AI For Smarter Selling" section
export const assistant = {
  subtitle: 'Personal Assistant',
  title: 'Conversational AI For Smarter Selling',
  features: [
    {
      icon: iconUser,
      title: 'Successful Interaction',
      text: 'Task reminders and suggestions for the best times to contact your leads based on successful interactions',
    },
    {
      icon: iconHands,
      title: 'Leads Identification',
      text: 'Predictions from Jilva so that you can identify the leads that are likely to convert and ultimately',
    },
    {
      icon: iconClipboard,
      title: 'AI-Powered Sales Assistant',
      text: 'Information you need from your CRM data instantly with the help of Zani your AI-powered sales assistant',
    },
  ],
  button: { label: 'Join Offer', href: '/register' },
  image: { src: photo, alt: 'Smiling Jilva sales assistant in a suit' },
};
