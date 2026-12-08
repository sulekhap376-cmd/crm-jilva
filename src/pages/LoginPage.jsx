import PageBanner from '../components/PageBanner/PageBanner';
import AuthForm from '../components/AuthForm/AuthForm';
import PromoCards from '../components/PromoCards/PromoCards';
import { authBanners } from '../data/authData';
import { promoCards } from '../data/contactData';

function LoginPage() {
  return (
    <>
      <title>Sign In - Jilva CRM Software</title>
      <PageBanner {...authBanners.signin} />
      <AuthForm mode="signin" />
      <PromoCards cards={promoCards} />
    </>
  );
}

export default LoginPage;
