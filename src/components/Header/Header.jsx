import { useEffect, useRef, useState } from 'react';
import Logo from '../Logo/Logo';
import { navItems, contactPhone } from '../../data/navData';
import { getExactSearchPage } from '../../data/searchData';
import { useAuth } from '../../context/AuthContext';
import { getCurrentPath } from '../../utils/currentPath';
import {
  ChevronDownIcon,
  CloseIcon,
  MenuIcon,
  PhoneIcon,
  SearchIcon,
  UserIcon,
} from '../Icons';
import './Header.css';

// Highlight the menu item for the page being viewed
const isActiveItem = (item, path) =>
  item.href === path || Boolean(item.children?.some((child) => child.href === path));

// Must match the mobile breakpoint in Header.css
const DESKTOP_QUERY = '(min-width: 1200px)';

// overlay: header floats over the page's hero (Home Three). It is transparent with white text
// at the top of the page, and turns into the normal white header once the page scrolls.
function Header({ overlay = false }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openSubmenu, setOpenSubmenu] = useState(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [scrolled, setScrolled] = useState(false);
  const searchInputRef = useRef(null);
  const searchPanelRef = useRef(null);
  const searchBtnRef = useRef(null);
  const currentPath = getCurrentPath();
  const { user } = useAuth();
  const exactSearchPage = getExactSearchPage(searchTerm);

  const closeMenu = () => {
    setMenuOpen(false);
    setOpenSubmenu(null);
  };

  const closeSearch = () => {
    setSearchOpen(false);
    setSearchTerm('');
  };

  // Shadow on the sticky header once the page scrolls
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Reset the mobile menu when the viewport grows back to desktop
  useEffect(() => {
    if (!window.matchMedia) return undefined;
    const mql = window.matchMedia(DESKTOP_QUERY);
    const onChange = (e) => {
      if (e.matches) closeMenu();
    };
    mql.addEventListener('change', onChange);
    return () => mql.removeEventListener('change', onChange);
  }, []);

  // Escape closes the search panel and the mobile menu
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        closeSearch();
        closeMenu();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, []);

  // Focus the input on open; close when clicking anywhere outside the dropdown
  useEffect(() => {
    if (!searchOpen) return undefined;
    searchInputRef.current?.focus();

    const onPointerDown = (e) => {
      if (
        searchPanelRef.current?.contains(e.target) ||
        searchBtnRef.current?.contains(e.target)
      ) {
        return;
      }
      closeSearch();
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [searchOpen]);

  const toggleMenu = () => {
    closeSearch();
    if (menuOpen) closeMenu();
    else setMenuOpen(true);
  };

  const toggleSearch = () => {
    closeMenu();
    if (searchOpen) closeSearch();
    else setSearchOpen(true);
  };

  // see-through only at the very top, and not while the mobile menu panel is open
  const transparent = overlay && !scrolled && !menuOpen;

  return (
    <header
      className={`header${overlay ? ' header--overlay' : ''}${transparent ? ' header--transparent' : ''}${
        scrolled ? ' is-scrolled' : ''
      }`}
    >
      <div className="header__bar">
        <Logo className="header__logo" />

        <nav
          id="primary-navigation"
          className={`header__nav${menuOpen ? ' is-open' : ''}`}
          aria-label="Main"
        >
          <ul className="header__menu">
            {navItems.map((item) => {
              const hasChildren = Boolean(item.children?.length);
              const isOpen = openSubmenu === item.label;
              const isActive = isActiveItem(item, currentPath);

              return (
                <li
                  key={item.label}
                  className={`header__item${hasChildren ? ' has-dropdown' : ''}${
                    isOpen ? ' is-open' : ''
                  }`}
                >
                  <a
                    href={item.href}
                    className={`header__link${isActive ? ' is-active' : ''}`}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={hasChildren ? undefined : closeMenu}
                  >
                    {item.label}
                    {hasChildren && <ChevronDownIcon className="header__chevron" />}
                  </a>

                  {hasChildren && (
                    <>
                      {/* Mobile-only accordion toggle */}
                      <button
                        type="button"
                        className="header__submenu-toggle"
                        aria-label={`${isOpen ? 'Collapse' : 'Expand'} ${item.label} menu`}
                        aria-expanded={isOpen}
                        onClick={() => setOpenSubmenu(isOpen ? null : item.label)}
                      >
                        <ChevronDownIcon />
                      </button>

                      <ul className="header__dropdown">
                        {item.children.map((child) => (
                          <li key={child.label}>
                            <a
                              href={child.href}
                              className="header__dropdown-link"
                              onClick={closeMenu}
                            >
                              {child.label}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="header__actions">
          {user && (
            <a href="/profile" className="header__action header__profile" aria-label="Open profile">
              <UserIcon />
            </a>
          )}

          <button
            ref={searchBtnRef}
            type="button"
            className="header__action header__search-btn"
            aria-label={searchOpen ? 'Close search' : 'Open search'}
            aria-expanded={searchOpen}
            aria-controls="header-search"
            onClick={toggleSearch}
          >
            {searchOpen ? <CloseIcon /> : <SearchIcon />}
          </button>

          <a
            href={contactPhone.href}
            className="header__action header__phone"
            aria-label={`Call us at ${contactPhone.display}`}
          >
            <PhoneIcon className="header__phone-icon" />
            <span className="header__phone-number">{contactPhone.display}</span>
          </a>

          <button
            type="button"
            className="header__action header__toggler"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            onClick={toggleMenu}
          >
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>

        {searchOpen && (
          <div id="header-search" className="header__search-panel" ref={searchPanelRef}>
            <form
              className="header__search-form"
              role="search"
              action={exactSearchPage ? exactSearchPage.href : '/search'}
              method="get"
            >
              <label htmlFor="header-search-input" className="visually-hidden">
                Search
              </label>
              <input
                ref={searchInputRef}
                id="header-search-input"
                type="search"
                className="header__search-input"
                placeholder="Search"
                name={exactSearchPage ? undefined : 'q'}
                required
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <button type="submit" className="header__search-submit" aria-label="Submit search">
                <SearchIcon />
              </button>
            </form>
          </div>
        )}
      </div>
    </header>
  );
}

export default Header;
