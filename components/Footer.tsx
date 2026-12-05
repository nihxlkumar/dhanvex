import Link from "next/link";
import ContactSection from "@/components/ContactSection";

export default function Footer() {
  return (
    <>
      <ContactSection />

      <footer className="debecker-theme footer svelte-vrs2b3 dv-footer">
        <div className="dv-footer__inner">
          <div className="dv-footer__main">
            {/* Left: Company Logo + WhatsApp Quick Enquiry Button */}
            <div className="footer__left svelte-vrs2b3 dv-footer__brand">
              <Link href="/" className="footer__logo">
                <img
                  src="/images/logo.png"
                  alt="Dhanvex Healthcare"
                  className="footer__logo-image svelte-vrs2b3"
                />
              </Link>
              <div className="dv-footer__cta">
                <a
                  href="https://wa.me/919818259467"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--primary btn--small svelte-1aglvtq dv-footer__cta-btn"
                >
                  <span className="btn__text svelte-1aglvtq">WhatsApp Quick Enquiry →</span>
                </a>
              </div>
            </div>

            {/* Center: Copyright + Tagline */}
            <div className="dv-footer__center">
              <p className="footer__copyright svelte-vrs2b3">
                © 2026 Dhanvex Healthcare | All Rights Reserved
              </p>
              <p className="footer__attribution svelte-vrs2b3">
                Reliable Products. Reliable Partners. Stronger Healthcare. • Serving healthcare partners Pan-India
              </p>
            </div>

            {/* Right: Direct Contact Items stacked vertically */}
            <div className="dv-footer__contacts">
              <a href="tel:+919818259467" className="dv-footer__contact-item">
                <div className="dv-footer__contact-icon">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                    />
                  </svg>
                </div>
                <span className="dv-footer__contact-value">+91 9818259467</span>
              </a>

              <a href="mailto:dhanvexhealthcare@gmail.com" className="dv-footer__contact-item">
                <div className="dv-footer__contact-icon">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                </div>
                <span className="dv-footer__contact-value">dhanvexhealthcare@gmail.com</span>
              </a>

              <div className="dv-footer__contact-item">
                <div className="dv-footer__contact-icon">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <span className="dv-footer__contact-value">Gurugram, Haryana, India</span>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
