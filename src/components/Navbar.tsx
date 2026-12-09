import { useCallback, useEffect, useRef, useState } from 'react';
import { siteContent, type SectionId } from '../content/siteContent';
import { presentText } from '../utils/content';

interface NavbarProps {
  visibleSections: Record<SectionId, boolean>;
}

export function Navbar({ visibleSections }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleButtonRef = useRef<HTMLButtonElement | null>(null);

  const navItems = siteContent.ui.navItems.filter((item) => visibleSections[item.id]);
  const [activeSection, setActiveSection] = useState<SectionId>(navItems[0]?.id ?? 'home');

  const closeMenuAndReturnFocus = useCallback((preventScroll = false) => {
    setMenuOpen(false);
    requestAnimationFrame(() => {
      toggleButtonRef.current?.focus({ preventScroll });
    });
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 16);

      if (window.scrollY < 48 && navItems[0]) {
        setActiveSection(navItems[0].id);
      } else if (
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24 &&
        navItems.length > 0
      ) {
        setActiveSection(navItems[navItems.length - 1].id);
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [navItems.length]);

  useEffect(() => {
    const ids = navItems.map((item) => item.id);
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveSection(visible[0].target.id as SectionId);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [navItems.length]);

  useEffect(() => {
    if (!menuOpen) {
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeMenuAndReturnFocus(false);
      }
    };

    const onResize = () => {
      if (window.innerWidth >= 768) {
        setMenuOpen(false);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
    };
  }, [menuOpen, closeMenuAndReturnFocus]);

  const brandName = presentText(siteContent.site.name);
  const mobileMenuId = 'mobile-nav-menu';

  if (navItems.length === 0 && !brandName) {
    return null;
  }

  return (
    <header className={`navbar${isScrolled ? ' navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        {brandName ? (
          <a href="#home" className="navbar__brand">
            {brandName}
          </a>
        ) : (
          <span />
        )}

        {navItems.length > 0 ? (
          <nav aria-label={siteContent.ui.navLabel}>
            <ul className="navbar__links">
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className={`navbar__link${isActive ? ' navbar__link--active' : ''}`}
                      aria-current={isActive ? 'location' : undefined}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>

            <button
              ref={toggleButtonRef}
              type="button"
              className="navbar__toggle"
              aria-expanded={menuOpen}
              aria-controls={mobileMenuId}
              aria-label={
                menuOpen
                  ? siteContent.ui.mobileMenuCloseLabel
                  : siteContent.ui.mobileMenuOpenLabel
              }
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              {menuOpen ? (
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M5 5L15 15M15 5L5 15"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                  />
                </svg>
              ) : (
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M3 5.5H17M3 10H17M3 14.5H17"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                  />
                </svg>
              )}
            </button>

            {menuOpen ? (
              <div id={mobileMenuId} className="navbar__mobile">
                {navItems.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      className={`navbar__mobile-link${
                        isActive ? ' navbar__mobile-link--active' : ''
                      }`}
                      aria-current={isActive ? 'location' : undefined}
                      onClick={() => closeMenuAndReturnFocus(true)}
                    >
                      {item.label}
                    </a>
                  );
                })}
              </div>
            ) : null}
          </nav>
        ) : null}
      </div>
    </header>
  );
}

