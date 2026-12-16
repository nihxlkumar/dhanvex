"use client";
import { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/#about" },
  { label: "Products", href: "/products" },
  { label: "Business Network", href: "/#business-network" },
  { label: "Why Choose Us", href: "/#why-choose-us" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [hiddenPath, setHiddenPath] = useState<string | null>(null);
  const [mobileOpenPath, setMobileOpenPath] = useState<string | null>(null);
  const lastScrollY = useRef(0);
  const downScrollAccum = useRef(0);
  const pathname = usePathname();
  const router = useRouter();

  const hidden = hiddenPath === pathname;
  const mobileOpen = mobileOpenPath === pathname;

  const setHidden = useCallback(
    (next: boolean) => setHiddenPath(next ? pathname : null),
    [pathname]
  );

  const setMobileOpen = useCallback(
    (next: boolean | ((prev: boolean) => boolean)) => {
      setMobileOpenPath((prev) => {
        const isOpen = prev === pathname;
        const resolved = typeof next === "function" ? next(isOpen) : next;
        return resolved ? pathname : null;
      });
    },
    [pathname]
  );

  useEffect(() => {
    lastScrollY.current = window.scrollY;
    downScrollAccum.current = 0;

    const hash = window.location.hash?.slice(1);
    if (hash) {
      const timer = window.setTimeout(() => {
        document.getElementById(hash)?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 120);
      return () => window.clearTimeout(timer);
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    setMobileOpen(false);

    if (href === "/" && pathname === "/") {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
      window.history.replaceState(null, "", "/");
      return;
    }

    if (href.startsWith("/#")) {
      e.preventDefault();
      const id = href.slice(2);
      if (pathname !== "/") {
        router.push(href);
        return;
      }
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        window.history.replaceState(null, "", `/#${id}`);
      }
      return;
    }

    const hashIndex = href.indexOf("#");
    if (hashIndex !== -1) {
      const id = href.slice(hashIndex + 1);
      const target = document.getElementById(id);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        window.history.replaceState(null, "", `${pathname}#${id}`);
      }
    }
  };

  useEffect(() => {
    lastScrollY.current = window.scrollY;

    const onScroll = () => {
      const currentY = window.scrollY;
      setScrolled(currentY > 40);

      // Never hide while the mobile menu is open or near the top
      if (mobileOpen || currentY <= 40) {
        setHidden(false);
        downScrollAccum.current = 0;
        lastScrollY.current = currentY;
        return;
      }

      const delta = currentY - lastScrollY.current;
      const whyWeExist = document.querySelector(".why-we-exist-section");
      const productsHero = document.getElementById("products-hero");

      if (productsHero) {
        const crossedHero = productsHero.getBoundingClientRect().bottom <= 220;
        if (!crossedHero) {
          setHidden(false);
          downScrollAccum.current = 0;
        } else if (delta < -2) {
          downScrollAccum.current = 0;
          setHidden(false);
        } else if (delta >= 0) {
          setHidden(true);
        }
        lastScrollY.current = currentY;
        return;
      }

      const pastThreshold = whyWeExist
        ? whyWeExist.getBoundingClientRect().bottom <= 0
        : currentY > 400;

      if (!pastThreshold) {
        setHidden(false);
        downScrollAccum.current = 0;
      } else if (delta < 0) {
        // Reveal immediately on any upward scroll movement (works with Lenis sub-pixel steps)
        downScrollAccum.current = 0;
        setHidden(false);
      } else if (delta > 0) {
        downScrollAccum.current += delta;
        if (downScrollAccum.current > 16) {
          setHidden(true);
        }
      }

      lastScrollY.current = currentY;
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [mobileOpen, setHidden]);

  return (
    <header
      className={`debecker-theme header-navigation svelte-ow2l6a header-navigation--variant-default header-navigation--transparent ${
        scrolled ? "header-navigation--scrolled" : ""
      } ${hidden ? "header-navigation--hidden" : ""}`}
    >
      <div className="header-navigation__container svelte-ow2l6a">
        <div className="header-navigation__centered-content svelte-ow2l6a">
          <div className="header-navigation__logo svelte-ow2l6a">
            <Link
              href="/"
              className="header-navigation__logo-link svelte-ow2l6a"
              onClick={(e) => handleNavClick(e, "/")}
            >
              <img
                src="/images/logo.png"
                alt="Dhanvex Healthcare"
                className={`header-navigation__logo-image svelte-ow2l6a ${
                  scrolled ? "header-navigation__logo-image--scrolled" : ""
                }`}
              />
            </Link>
          </div>

          <nav className="header-navigation__nav svelte-ow2l6a" aria-label="Main navigation">
            <ul className="header-navigation__nav-container svelte-ow2l6a" role="menubar">
              {NAV_ITEMS.map((item) => (
                <li key={item.href} className="header-navigation__nav-item svelte-ow2l6a" role="menuitem">
                  <Link
                    href={item.href}
                    className="header-navigation__nav-link svelte-ow2l6a"
                    onClick={(e) => handleNavClick(e, item.href)}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <button
            className="header-navigation__mobile-toggle svelte-ow2l6a"
            aria-label="Toggle mobile menu"
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            onClick={() => setMobileOpen((v) => !v)}
          >
            <span className="header-navigation__hamburger svelte-ow2l6a" aria-hidden="true" />
            <span className="header-navigation__hamburger svelte-ow2l6a" aria-hidden="true" />
            <span className="header-navigation__hamburger svelte-ow2l6a" aria-hidden="true" />
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div id="mobile-menu" className="header-navigation__mobile-menu svelte-ow2l6a">
          <div className="header-navigation__mobile-header svelte-ow2l6a">
            <div className="header-navigation__mobile-logo svelte-ow2l6a">
              <img
                src="/images/logo.png"
                alt="Dhanvex Healthcare"
                className="header-navigation__mobile-logo-image svelte-ow2l6a"
              />
            </div>
            <button
              className="header-navigation__mobile-close svelte-ow2l6a"
              aria-label="Close mobile menu"
              onClick={() => setMobileOpen(false)}
            >
              <svg className="header-navigation__close-icon svelte-ow2l6a" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          <nav className="header-navigation__mobile-nav svelte-ow2l6a">
            {NAV_ITEMS.map((item) => (
              <div key={item.href} className="header-navigation__mobile-item svelte-ow2l6a">
                <Link
                  href={item.href}
                  className="header-navigation__mobile-link svelte-ow2l6a"
                  onClick={(e) => handleNavClick(e, item.href)}
                >
                  {item.label}
                </Link>
              </div>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
