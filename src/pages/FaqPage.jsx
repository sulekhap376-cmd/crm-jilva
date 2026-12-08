import PageBanner from '../components/PageBanner/PageBanner';
import Faq from '../components/Faq/Faq';
import ContactForm from '../components/ContactForm/ContactForm';
import PromoCards from '../components/PromoCards/PromoCards';
import { faqBannerData, questionsIntro } from '../data/faqData';
import { promoCards } from '../data/contactData';

function FaqPage() {
  return (
    <>
      <title>FAQ - Jilva CRM Software</title>
      <PageBanner {...faqBannerData} />
      <Faq />
      <ContactForm variant="plain" heading={questionsIntro} />
      <PromoCards cards={promoCards} />
    </>
  );
}

export default FaqPage;
