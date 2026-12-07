import PageBanner from '../components/PageBanner/PageBanner';
import ContactForm from '../components/ContactForm/ContactForm';
import ContactMap from '../components/ContactMap/ContactMap';
import PromoCards from '../components/PromoCards/PromoCards';
import { contactBanner, promoCards } from '../data/contactData';

function ContactPage() {
  return (
    <>
      {/* React 19 moves this <title> into <head> */}
      <title>Contact - Jilva CRM Software</title>

      <PageBanner {...contactBanner} />
      <ContactForm />
      <ContactMap />
      <PromoCards cards={promoCards} />
    </>
  );
}

export default ContactPage;
