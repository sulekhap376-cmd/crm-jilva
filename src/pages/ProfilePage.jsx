import PageBanner from '../components/PageBanner/PageBanner';
import { UserIcon } from '../components/Icons';
import { useAuth } from '../context/AuthContext';
import { authBanners } from '../data/authData';
import './ProfilePage.css';

function ProfilePage() {
  const { user, signOut } = useAuth();

  return (
    <>
      <title>Profile - Jilva CRM Software</title>
      <PageBanner
        title="Profile"
        image={authBanners.signin.image}
        breadcrumb={[{ label: 'Home', href: '/' }, { label: 'Profile' }]}
      />
      <section className="profile" aria-labelledby="profile-title">
        <div className="container">
          {user ? (
            <div className="profile__card">
              <div className="profile__avatar" aria-hidden="true">
                <UserIcon />
              </div>
              <h2 id="profile-title" className="profile__title">
                Your Profile
              </h2>
              <p className="profile__email">{user.email}</p>
              <button type="button" className="profile__sign-out" onClick={signOut}>
                Sign Out
              </button>
            </div>
          ) : (
            <div className="profile__card">
              <h2 id="profile-title" className="profile__title">
                Sign in to view your profile
              </h2>
              <a className="profile__sign-in" href="/login">
                Go to Sign In
              </a>
            </div>
          )}
        </div>
      </section>
    </>
  );
}

export default ProfilePage;
