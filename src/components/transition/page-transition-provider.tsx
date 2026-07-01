"use client";

import { gsap } from "gsap";
import { TransitionRouter } from "next-transition-router";

export function PageTransitionProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <TransitionRouter
      leave={(next) => {
        const tween = gsap.to("main", {
          autoAlpha: 0,
          y: 16,
          duration: 0.35,
          ease: "power2.in",
          onComplete: next,
        });
        return () => tween.kill();
      }}
      enter={(next) => {
        const tween = gsap.fromTo(
          "main",
          { autoAlpha: 0, y: 16 },
          { autoAlpha: 1, y: 0, duration: 0.45, ease: "power2.out", onComplete: next }
        );
        return () => tween.kill();
      }}
    >
      {children}
    </TransitionRouter>
  );
}
