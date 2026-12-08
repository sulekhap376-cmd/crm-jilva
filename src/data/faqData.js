import faqBanner from '../assets/images/faq/faq-banner.jpg';

// FAQ page (/faq). Edit questions and answers here – add objects to `faqs` for more questions.
export const faqBannerData = {
  title: 'FAQ',
  image: faqBanner,
  breadcrumb: [{ label: 'Home', href: '/' }, { label: 'FAQ' }],
};

export const faqIntro = {
  subtitle: 'FAQ',
  title: 'Frequently Asked Questions',
  text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
};

const answer =
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Quis ipsum suspendisse ultrices gravida. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Quis ipsum suspendisse ultrices gravida.';

export const faqs = [
  { question: 'Why Jilva For My Small Business CRM?', answer },
  { question: 'What Access Do I Have On The Free Plan?', answer },
  { question: 'How Do I Know If My Small Business Needs CRM?', answer },
  { question: 'Which Material Types Can You Work With?', answer },
  { question: 'Does CRM Help My Teams Work Better Together?', answer },
  { question: 'How To Get Started With Us?', answer },
  { question: 'Is CRM Worth It If I’ve Got A Small Customer Base?', answer },
];

// "Do You Have Any Questions?" form heading (the form itself is the Contact page form)
export const questionsIntro = {
  subtitle: 'Questions',
  title: 'Do You Have Any Questions?',
  text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua',
};
