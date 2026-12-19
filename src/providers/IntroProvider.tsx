"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
} from "react";
import { INTRO_KEY } from "@/lib/intro";

interface IntroContextType {
  hasPlayed: boolean;
  isAnimating: boolean;
  introResolved: boolean;
  completeIntro: () => void;
}

const IntroContext = createContext<IntroContextType>({
  hasPlayed: true,
  isAnimating: false,
  introResolved: false,
  completeIntro: () => {},
});

export function useIntro() {
  return useContext(IntroContext);
}

export default function IntroProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  // Start with hasPlayed=true to match SSR (no flash of intro)
  const [hasPlayed, setHasPlayed] = useState(true);
  const [isAnimating, setIsAnimating] = useState(false);
  const [introResolved, setIntroResolved] = useState(false);

  // After mount, check sessionStorage and trigger intro if needed.
  // It plays only when a visit starts on the home page: someone opening a deck,
  // a case study or a film from a link goes straight to it, and the intro
  // doesn't come back later in that visit.
  useEffect(() => {
    let played = true;
    try {
      played = sessionStorage.getItem(INTRO_KEY) === "true";
      if (!played && window.location.pathname !== "/") {
        sessionStorage.setItem(INTRO_KEY, "true");
        played = true;
      }
    } catch {}
    // No intro: lift the early cover the head script may have set
    if (played) document.documentElement.removeAttribute("data-intro");
    const frame = requestAnimationFrame(() => {
      if (!played) {
        setHasPlayed(false);
        setIsAnimating(true);
      }
      setIntroResolved(true);
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  const completeIntro = useCallback(() => {
    setIsAnimating(false);
    setHasPlayed(true);
    try {
      sessionStorage.setItem(INTRO_KEY, "true");
    } catch {}
  }, []);

  return (
    <IntroContext.Provider value={{ hasPlayed, isAnimating, introResolved, completeIntro }}>
      {children}
    </IntroContext.Provider>
  );
}
