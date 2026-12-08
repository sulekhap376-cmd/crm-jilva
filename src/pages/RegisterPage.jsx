import PageBanner from '../components/PageBanner/PageBanner';
import AuthForm from '../components/AuthForm/AuthForm';
import PromoCards from '../components/PromoCards/PromoCards';
import { authBanners } from '../data/authData';
import { promoCards } from '../data/contactData';

function RegisterPage() {
  return (
    <>
      <title>Sign Up - Jilva CRM Software</title>
      <PageBanner {...authBanners.signup} />
      <AuthForm mode="signup" />
      <PromoCards cards={promoCards} />
    </>
  );
}

export default RegisterPage;
