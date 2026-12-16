"use client";
import { useEffect } from "react";

const APPROACH_IMAGES = [
  "/images/all_products.webp",
  "/images/ReliableSupply.webp",
  "/images/StrongerHealthcare.webp",
  "/images/Long-TermPartnerships.webp",
];

/**
 * Wires interactive controls on the cloned De Becker Code homepage:
 * 1. Hero scroll-collapse & inset reveal on desktop (.hero-scroll-wrapper)
 * 2. Scroll-triggered image swap in "Decoding Longevity" (.approach-section)
 * 3. Carousel prev/next buttons in "Articles & Studies"
 */
export default function DbcInteractions() {
  useEffect(() => {
    const cleanups: Array<() => void> = [];

    // Ensure hero background video plays reliably after client-side route navigation
    const heroVideo = document.querySelector(".hero-section__video") as HTMLVideoElement | null;
    if (heroVideo) {
      heroVideo.muted = true;
      heroVideo.play().catch(() => {});
    }

    // 1. Hero scroll-collapse effect (matches De Becker Code GSAP ScrollTrigger)
    const heroSection = document.querySelector(
      ".hero-scroll-wrapper .hero-section"
    ) as HTMLElement | null;
    const heroBg = document.querySelector(
      ".hero-scroll-wrapper .hero-section__background"
    ) as HTMLElement | null;

    if (heroSection) {
      const updateHeroOnScroll = () => {
        if (window.innerWidth < 1024) {
          heroSection.style.clipPath = "";
          if (heroBg) heroBg.style.transform = "";
          return;
        }
        const vh = window.innerHeight || 900;
        const scrollStart = 40;
        const rawScroll = Math.max(0, window.scrollY - scrollStart);
        const progress = Math.min(1, rawScroll / Math.max(1, vh - scrollStart));
        const topInset = progress * 155;
        const sideInset = Math.min(12, progress * 36);
        heroSection.style.clipPath =
          progress > 0
            ? `inset(${topInset}px ${sideInset}px 0px ${sideInset}px)`
            : "";
        if (heroBg) {
          heroBg.style.transform = `translate3d(0, ${-progress * 50}px, 0)`;
        }
      };

      updateHeroOnScroll();
      window.addEventListener("scroll", updateHeroOnScroll, { passive: true });
      window.addEventListener("resize", updateHeroOnScroll, { passive: true });
      cleanups.push(() => {
        window.removeEventListener("scroll", updateHeroOnScroll);
        window.removeEventListener("resize", updateHeroOnScroll);
      });
    }

    // 2. Approach section: swap sticky right-column image as user scrolls past each pillar card
    const approachContainer = document.querySelector(
      ".approach-section__image-container"
    ) as HTMLElement | null;
    const pillarCards = Array.from(
      document.querySelectorAll(".approach-section .pillar-card")
    ) as HTMLElement[];

    if (approachContainer && pillarCards.length > 0) {
      approachContainer.style.setProperty(
        "--current-image",
        `url(${APPROACH_IMAGES[0]})`
      );

      APPROACH_IMAGES.forEach((src) => {
        const img = new Image();
        img.src = src;
      });

      const updateActiveByScroll = () => {
        const viewportCenter = window.innerHeight * 0.45;
        let activeIdx = 0;
        let minDistance = Infinity;

        pillarCards.forEach((card, idx) => {
          const rect = card.getBoundingClientRect();
          const cardCenter = rect.top + rect.height / 2;
          const dist = Math.abs(cardCenter - viewportCenter);
          if (dist < minDistance) {
            minDistance = dist;
            activeIdx = idx;
          }
        });

        const nextImg = APPROACH_IMAGES[activeIdx] ?? APPROACH_IMAGES[0];
        approachContainer.style.setProperty("--current-image", `url(${nextImg})`);
      };

      updateActiveByScroll();
      window.addEventListener("scroll", updateActiveByScroll, { passive: true });
      cleanups.push(() => window.removeEventListener("scroll", updateActiveByScroll));
    }

    // 3. Articles carousel controls
    const articlesSection = document.querySelector(".articles-carousel-section");
    if (articlesSection) {
      const track = articlesSection.querySelector(".articles-carousel__track") as HTMLElement | null;
      const prevBtn = articlesSection.querySelector('[aria-label*="Previous"]') as HTMLButtonElement | null;
      const nextBtn = articlesSection.querySelector('[aria-label*="Next"]') as HTMLButtonElement | null;

      if (track && prevBtn && nextBtn) {
        const onPrev = () => track.scrollBy({ left: -380, behavior: "smooth" });
        const onNext = () => track.scrollBy({ left: 380, behavior: "smooth" });
        prevBtn.removeAttribute("disabled");
        nextBtn.removeAttribute("disabled");
        prevBtn.addEventListener("click", onPrev);
        nextBtn.addEventListener("click", onNext);
        cleanups.push(() => {
          prevBtn.removeEventListener("click", onPrev);
          nextBtn.removeEventListener("click", onNext);
        });
      }
    }

    return () => {
      cleanups.forEach((fn) => fn());
    };
  }, []);

  return null;
}
