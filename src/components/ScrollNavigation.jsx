import { useState, useEffect, useLayoutEffect, useRef } from 'react';
import Header from './Header';
import CardNav from './CardNav';
import { gsap } from 'gsap';

const ScrollNavigation = ({ onOpenModal }) => {
  const [showCardNav, setShowCardNav] = useState(false);
  const headerWrapRef = useRef(null);
  const cardNavRef = useRef(null);
  const tlRef = useRef(null);

  useEffect(() => {
    const scrollThreshold = 100; // Pixels to scroll before switching

    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY > scrollThreshold && !showCardNav) {
        // User scrolled down past threshold, show CardNav
        setShowCardNav(true);
      } else if (currentScrollY <= scrollThreshold && showCardNav) {
        // User scrolled back to top, show original Header
        setShowCardNav(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [showCardNav]);

  const cardNavItems = [
    {
      label: "Features",
      bgColor: "#FFC0CB",
      textColor: "#333",
      links: [
        { label: "AI Teaching Assistant", href: "#features", ariaLabel: "AI Teaching Assistant" },
        { label: "Smart Analytics", href: "#features", ariaLabel: "Smart Analytics" }
      ]
    },
    {
      label: "Resources",
      bgColor: "#FFE4E1",
      textColor: "#333",
      links: [
        { label: "How It Works", href: "#how-it-works", ariaLabel: "How It Works" },
        { label: "Demo", href: "#demo", ariaLabel: "Demo Video" }
      ]
    },
    {
      label: "Get Started",
      bgColor: "#9333ea",
      textColor: "#fff",
      links: [
        { label: "Free Trial", href: "#", ariaLabel: "Start Free Trial" },
        { label: "Contact Us", href: "#contact", ariaLabel: "Contact Us" }
      ]
    }
  ];

  // Setup smooth compress/expand animation
  useLayoutEffect(() => {
    const headerEl = headerWrapRef.current;
    const cardEl = cardNavRef.current; // .card-nav-container root
    if (!headerEl || !cardEl) return;

    const headerHeight = headerEl.offsetHeight || 80;

    // Fixed positioning handled by wrapper; keep height constant
    gsap.set(headerEl, {
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      zIndex: 60,
      height: headerHeight,
      opacity: 1,
      x: 0
    });

    // New nav starts slightly offset horizontally and fades in
    gsap.set(cardEl, { opacity: 0, x: 16, pointerEvents: 'none' });

    const tl = gsap.timeline({ paused: true });
    // Header slides left and fades out (horizontal only)
    tl.to(headerEl, { x: -16, opacity: 0, duration: 0.35, ease: 'power2.out' }, 0);
    // Card slides to center and fades in
    tl.to(cardEl, { x: 0, opacity: 1, duration: 0.45, ease: 'power2.out' }, 0);
    tl.call(() => { cardEl.style.pointerEvents = 'auto'; }, null, '>-0.05');

    tlRef.current = tl;

    return () => { tl.kill(); tlRef.current = null; };
  }, []);

  useEffect(() => {
    const tl = tlRef.current;
    const cardEl = cardNavRef.current;
    const headerEl = headerWrapRef.current;
    if (!tl || !cardEl || !headerEl) return;

    if (showCardNav) {
      tl.play();
    } else {
      // Reset pointer events so header remains clickable
      cardEl.style.pointerEvents = 'none';
      tl.reverse();
    }
  }, [showCardNav]);

  return (
    <>
      {/* Original Header wrapped (fixed) to control height animation */}
      <div ref={headerWrapRef}>
        <Header onOpenModal={onOpenModal} />
      </div>

      {/* Card Navigation with ref to root container for animation */}
      <CardNav
        ref={cardNavRef}
        logo="/tibzee_logo.png"
        logoAlt="Tibzee Logo"
        items={cardNavItems}
        baseColor="#fff"
        menuColor="#000"
        buttonBgColor="#9333ea"
        buttonTextColor="#fff"
        ease="power3.out"
        onOpenModal={onOpenModal}
      />
    </>
  );
};

export default ScrollNavigation;
