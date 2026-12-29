import { useState } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import ysseLogo from '../assets/icons/ysse-logo.jpg';

const NAV_LINKS = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About' },
  { to: '/notices', label: 'Notices' },
  { to: '/events', label: 'Events' },
  { to: '/programs', label: 'Programs' },
  { to: '/contact', label: 'Contact' },
];

/**
 * Shared top navigation bar with active NavLink styling and responsive mobile menu.
 */
function Navbar() {
  const { pathname } = useLocation();
  const [openPath, setOpenPath] = useState(null);
  const menuOpen = openPath === pathname;

  const handleToggle = () => {
    setOpenPath((prev) => (prev === pathname ? null : pathname));
  };

  const handleCloseMenu = () => {
    setOpenPath(null);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-ysse-border">
      <div className="max-w-6xl mx-auto px-5 flex items-center justify-between min-h-[72px] gap-4">
        <Link
          to="/"
          className="inline-flex items-center gap-3 shrink-0"
          aria-label="YSSE Home"
          onClick={handleCloseMenu}
        >
          <img
            src={ysseLogo}
            alt="YSSE — Stage of Innovation"
            className="w-13 h-13 object-cover rounded-xl shrink-0"
          />
          <span className="hidden sm:block text-xs font-medium text-ysse-muted leading-tight">
            Youth School for Social Entrepreneurs
          </span>
        </Link>

        <button
          type="button"
          className="md:hidden flex flex-col justify-center gap-1.5 w-10 h-10 p-2 rounded-lg border border-ysse-border bg-white cursor-pointer focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ysse-flag/30"
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={handleToggle}
        >
          <span className="block w-full h-0.5 bg-ysse-ink rounded" />
          <span className="block w-full h-0.5 bg-ysse-ink rounded" />
          <span className="block w-full h-0.5 bg-ysse-ink rounded" />
        </button>

        <nav
          id="primary-navigation"
          className={`${
            menuOpen ? 'flex' : 'hidden'
          } md:flex flex-col md:flex-row items-stretch md:items-center gap-1.5 absolute md:static top-[72px] left-0 right-0 bg-white md:bg-transparent border-b md:border-none border-ysse-border shadow-lg md:shadow-none px-5 py-3 md:p-0`}
          aria-label="Primary Navigation"
        >
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `px-3.5 py-2 rounded-lg font-semibold text-[0.95rem] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ysse-flag/30 ${
                  isActive
                    ? 'bg-ysse-flag text-white'
                    : 'text-ysse-muted hover:text-ysse-flag hover:bg-ysse-mint-deep'
                }`
              }
              onClick={handleCloseMenu}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
