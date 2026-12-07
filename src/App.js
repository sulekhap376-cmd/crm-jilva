import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import ThemeToggle from './components/ThemeToggle/ThemeToggle';
import BackToTop from './components/BackToTop/BackToTop';
import { ToastProvider } from './components/Toast/ToastProvider';
import HomePage from './pages/HomePage';
import HomeTwoPage from './pages/HomeTwoPage';
import HomeThreePage from './pages/HomeThreePage';
import ContactPage from './pages/ContactPage';
import { getCurrentPath } from './utils/currentPath';

// Simple path-based pages: nav links are plain <a href> links, so every page load
// picks its page here. Add new pages to this map (or switch to react-router later).
const routes = {
  '/': HomePage,
  '/home-two': HomeTwoPage,
  '/home-three': HomeThreePage,
  '/contact': ContactPage,
};

// Pages whose hero runs under a see-through header (see Header's overlay prop)
const overlayHeaderPages = new Set(['/home-three']);

function App() {
  const path = getCurrentPath();
  const Page = routes[path] ?? HomePage;

  return (
    <ToastProvider>
      <Header overlay={overlayHeaderPages.has(path)} />

      <main>
        <Page />
      </main>

      <Footer />
      <ThemeToggle />
      <BackToTop />
    </ToastProvider>
  );
}

export default App;
