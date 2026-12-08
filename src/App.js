import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import ThemeToggle from './components/ThemeToggle/ThemeToggle';
import BackToTop from './components/BackToTop/BackToTop';
import { ToastProvider } from './components/Toast/ToastProvider';
import { AuthProvider } from './context/AuthContext';
import HomePage from './pages/HomePage';
import HomeTwoPage from './pages/HomeTwoPage';
import HomeThreePage from './pages/HomeThreePage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import FaqPage from './pages/FaqPage';
import NotFoundPage from './pages/NotFoundPage';
import ProfilePage from './pages/ProfilePage';
import SearchPage from './pages/SearchPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import { getCurrentPath } from './utils/currentPath';

// Simple path-based pages: nav links are plain <a href> links, so every page load
// picks its page here. Add new pages to this map (or switch to react-router later).
const routes = {
  '/': HomePage,
  '/home-two': HomeTwoPage,
  '/home-three': HomeThreePage,
  '/about': AboutPage,
  '/contact': ContactPage,
  '/faq': FaqPage,
  '/404': NotFoundPage,
  '/profile': ProfilePage,
  '/search': SearchPage,
  '/login': LoginPage,
  '/register': RegisterPage,
};

// Per-page layout options (pages not listed get the defaults):
//   overlayHeader    – see-through header over the page's hero (Header's overlay prop)
//   footerNewsletter – 'dark' (default), 'red' (red band) or 'card' (red card with photo) at the top of the footer
const pageLayout = {
  '/home-two': { footerNewsletter: 'card' },
  '/home-three': { overlayHeader: true, footerNewsletter: 'red' },
};

function App() {
  const path = getCurrentPath();
  const Page = routes[path] ?? NotFoundPage;
  const isNotFound = Page === NotFoundPage;
  const isSearch = Page === SearchPage;
  const layout = pageLayout[path] ?? {};

  return (
    <AuthProvider>
      <ToastProvider>
        {!isNotFound && <Header overlay={Boolean(layout.overlayHeader)} />}

        <main>
          <Page />
        </main>

        {!isNotFound && !isSearch && <Footer newsletter={layout.footerNewsletter} />}
        {!isNotFound && !isSearch && <ThemeToggle />}
        {!isNotFound && !isSearch && <BackToTop />}
      </ToastProvider>
    </AuthProvider>
  );
}

export default App;
