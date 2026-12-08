"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Registers smooth GSAP + ScrollTrigger section & card reveals across the page.
 * Safe against F5 scroll restoration and React 19 StrictMode double-mounts:
 * elements already in or above the viewport on load are never hidden at opacity 0.
 */
export function ScrollReveal() {
  useEffect(() => {
    if (
      typeof window === "undefined" ||
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const vh = window.innerHeight || 900;

      // Only run the hero entrance when the page loads near the top
      if (window.scrollY < 160) {
        gsap.fromTo(
          "[data-hero-reveal]",
          { y: 16, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            stagger: 0.07,
            ease: "power3.out",
            clearProps: "transform,opacity",
          }
        );
      }

      // Scroll-triggered section reveals (skip elements already scrolled past or visible on F5)
      gsap.utils.toArray<HTMLElement>("[data-scroll-reveal]").forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < vh * 0.92) return;

        gsap.fromTo(
          el,
          { y: 22, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            ease: "power2.out",
            immediateRender: false,
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: el,
              start: "top 88%",
              once: true,
            },
          }
        );
      });

      // Staggered grid children (skip groups already in or above viewport on F5)
      gsap.utils.toArray<HTMLElement>("[data-stagger-group]").forEach((group) => {
        const rect = group.getBoundingClientRect();
        if (rect.top < vh * 0.92) return;

        const items = group.querySelectorAll<HTMLElement>("[data-stagger-item]");
        if (!items.length) return;

        gsap.fromTo(
          items,
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.5,
            stagger: 0.06,
            ease: "power2.out",
            immediateRender: false,
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: group,
              start: "top 88%",
              once: true,
            },
          }
        );
      });

      ScrollTrigger.refresh();
    });

    return () => {
      ctx.revert();
    };
  }, []);

  return null;
}
