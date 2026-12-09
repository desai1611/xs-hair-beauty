import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import logo from '../assets/logo.png';
import { SALON } from '../config/salon';

const links = [
  { to: '/', label: 'Home' },
  { to: '/hair-services', label: 'Hair Services' },
  { to: '/beauty-services', label: 'Beauty Services' },
  { to: '/products', label: 'Products' },
  { to: '/reviews', label: 'Reviews' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-[100] px-3 sm:px-5 pt-3">
      <div className="max-w-[1240px] mx-auto relative">
        <div className="glass-bar rounded-full pl-5 pr-2.5 py-2 flex items-center justify-between gap-4">
          <Link to="/" className="flex items-center flex-shrink-0 whitespace-nowrap" aria-label="XS Hair & Beauty — home" onClick={() => setOpen(false)}>
            <img src={logo} alt="XS Hair & Beauty Salon — Your Look, Our Art" className="h-11 lg:h-12 w-auto object-contain" />
          </Link>

          <nav className="hidden lg:flex items-center gap-1" aria-label="Main">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === '/'}
                className={({ isActive }) =>
                  `text-[14px] font-semibold px-4 py-2 rounded-full whitespace-nowrap transition-colors ${
                    isActive ? 'bg-plum-900 text-white' : 'text-plum-900 hover:bg-pink-100'
                  }`
                }
              >
                {l.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2 flex-shrink-0">
            {/* On phones the bottom bar already has Book, so the header stays clean: logo + menu. */}
            <a href={SALON.booking} target="_blank" rel="noopener noreferrer" className="hidden sm:inline-flex btn btn-pink btn-sm">Book Now</a>
            <button
              className="lg:hidden w-11 h-11 rounded-full bg-plum-900 flex flex-col items-center justify-center gap-1.5"
              aria-label="Toggle menu"
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
            >
              <span className={`w-5 h-0.5 bg-white rounded-full transition-transform ${open ? 'translate-y-[4px] rotate-45' : ''}`} />
              <span className={`w-5 h-0.5 bg-white rounded-full transition-transform ${open ? '-translate-y-[4px] -rotate-45' : ''}`} />
            </button>
          </div>
        </div>

        {open && (
          <div className="lg:hidden fixed inset-0 -z-10" onClick={() => setOpen(false)} aria-hidden="true" />
        )}
        {open && (
          <nav className="lg:hidden absolute left-0 right-0 top-[calc(100%+8px)] glass-menu rounded-[28px] p-3 flex flex-col" aria-label="Mobile">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === '/'}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `text-[16px] font-semibold px-5 py-3.5 rounded-full ${isActive ? 'bg-plum-900 text-white' : 'text-plum-900 hover:bg-pink-100'}`
                }
              >
                {l.label}
              </NavLink>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}
