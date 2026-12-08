import authBanner from '../assets/images/auth/auth-banner.jpg';

// Sign In (/login) and Sign Up (/register) pages. Edit texts and links here.
export const authBanners = {
  signin: {
    title: 'Sign In',
    image: authBanner,
    breadcrumb: [{ label: 'Home', href: '/' }, { label: 'Sign In' }],
  },
  signup: {
    title: 'Sign Up',
    image: authBanner,
    breadcrumb: [{ label: 'Home', href: '/' }, { label: 'Sign Up' }],
  },
};

export const authForms = {
  signin: {
    title: 'Welcome Back!',
    text: 'Please Sign In to your account.',
    fields: ['email', 'password'],
    remember: 'Keep me signed in',
    forgot: { label: 'Forgot Password?', href: '/forgot-password' },
    submit: 'Sign In Now',
    switchTo: { text: 'Don’t have account?', label: 'Signup!', href: '/register' },
    success: { title: 'Signed in', message: () => 'Welcome back! You are now signed in.' },
  },
  signup: {
    title: 'Create Your Account',
    fields: ['username', 'email', 'password'],
    remember: 'Keep me signed in',
    submit: 'Sign Up Now',
    switchTo: { text: 'Already a registered user?', label: 'Signin!', href: '/login' },
    success: {
      title: 'Account created',
      message: (values) => `Welcome to Jilva, ${values.username.trim()}!`,
    },
  },
};
