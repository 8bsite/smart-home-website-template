'use client';

import { useEffect, useRef, useState } from 'react';

/** navigation: top bar with the brand, six section links, a Book a survey button and a Menu button; full-screen menu with links, phone and email */
export default function NavigationMenu() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const openRef = useRef(false);
  const bar = useRef<HTMLDivElement>(null);
  const openButton = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const wasOpen = useRef(false);

  openRef.current = open;

  // The menu covers the page: stop the smooth wheel scrolling under it and move focus into it.
  useEffect(() => {
    if (open) {
      window.motionKit?.wheel?.stop();
      closeButton.current?.focus();
    } else if (wasOpen.current) window.motionKit?.wheel?.start();
    wasOpen.current = open;
  }, [open]);

  // Bar height for the CSS, and hide the bar while scrolling down.
  useEffect(() => {
    const setOffset = () => {
      if (bar.current) document.documentElement.style.setProperty('--navigation-h', bar.current.offsetHeight + 'px');
    };
    setOffset();
    let last = scrollY, travel = 0;
    const onScroll = () => {
      const y = scrollY, d = y - last;
      last = y;
      if (openRef.current) return;
      if (y < (bar.current?.offsetHeight ?? 0)) { travel = 0; setHidden(false); return; }
      if (d === 0) return;
      if ((d > 0) !== (travel > 0)) travel = 0;
      travel += d;
      if (travel > 24) setHidden(true);
      else if (travel < -12) setHidden(false);
    };
    addEventListener('resize', setOffset);
    addEventListener('scroll', onScroll, { passive: true });
    return () => {
      removeEventListener('resize', setOffset);
      removeEventListener('scroll', onScroll);
    };
  }, []);

  const closeAndFocus = () => { setOpen(false); openButton.current?.focus(); };

  return (
    <header id="navigation" data-8b-section="navigation" data-hidden={hidden ? '' : undefined} onFocus={() => setHidden(false)}>
      <div className="nav__bar" ref={bar}>
        <a className="nav__brand" href="#opening">
          <span className="nav__mark" aria-hidden="true" />
          <span>Kelvin House</span>
        </a>
        {" "}
        <nav className="nav__links" aria-label="Main">
          <a className="m-link" href="#systems">Systems</a>
          {" "}
          <a className="m-link" href="#houses">Houses</a>
          {" "}
          <a className="m-link" href="#scenes">Scenes</a>
          {" "}
          <a className="m-link" href="#process">Process</a>
          {" "}
          <a className="m-link" href="#plans">Plans</a>
          {" "}
          <a className="m-link" href="#faq">FAQ</a>
        </nav>
        {" "}
        <a className="m-btn nav__cta" href="#contact">
          <span className="m-btn__label">Book a survey</span>
          <span className="m-btn__lamp" aria-hidden="true">
            <svg viewBox="0 0 16 16">
              <path d="M6 3.5 10.5 8 6 12.5" />
            </svg>
          </span>
        </a>
        {" "}
        <button className="nav__menu" type="button" aria-expanded={open} aria-controls="menu" ref={openButton} onClick={() => setOpen(true)}>Menu</button>
      </div>
      <div className="menu" id="menu" data-ground="dark" role="dialog" aria-modal="true" aria-label="Menu" hidden={!open} onKeyDown={event => { if (event.key === 'Escape') closeAndFocus(); }}>
        <div className="menu__top">
          <span className="m-text-4">Kelvin House</span>
          {" "}
          <button className="m-icon menu__close" type="button" aria-label="Close menu" ref={closeButton} onClick={closeAndFocus}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M6.4 5 12 10.6 17.6 5 19 6.4 13.4 12 19 17.6 17.6 19 12 13.4 6.4 19 5 17.6 10.6 12 5 6.4z" />
            </svg>
          </button>
        </div>
        <nav className="menu__links" aria-label="Menu" onClick={event => { if ((event.target as HTMLElement).closest('a[href^="#"]')) setOpen(false); }}>
          <a href="#systems">Systems</a>
          {" "}
          <a href="#houses">Houses</a>
          {" "}
          <a href="#scenes">Scenes</a>
          {" "}
          <a href="#process">Process</a>
          {" "}
          <a href="#plans">Plans</a>
          {" "}
          <a href="#faq">FAQ</a>
          {" "}
          <a href="#contact">Contact</a>
        </nav>
        <div className="menu__foot m-text">
          <a data-8b-placeholder="phone" className="m-link-2" href="tel:+441130000000">0113 000 0000</a>
          {" "}
          <a data-8b-placeholder="email" className="m-link-2" href="mailto:hello@kelvin-house.example">hello@kelvin-house.example</a>
        </div>
      </div>
    </header>
  );
}
