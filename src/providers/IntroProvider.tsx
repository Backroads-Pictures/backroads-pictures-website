"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
} from "react";

interface IntroContextType {
  hasPlayed: boolean;
  isAnimating: boolean;
  completeIntro: () => void;
}

const IntroContext = createContext<IntroContextType>({
  hasPlayed: true,
  isAnimating: false,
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

  // After mount, check sessionStorage and trigger intro if needed
  useEffect(() => {
    const played =
      sessionStorage.getItem("backroads-intro-played") === "true";
    if (!played) {
      const frame = requestAnimationFrame(() => {
        setHasPlayed(false);
        setIsAnimating(true);
      });
      return () => cancelAnimationFrame(frame);
    }
  }, []);

  const completeIntro = useCallback(() => {
    setIsAnimating(false);
    setHasPlayed(true);
    sessionStorage.setItem("backroads-intro-played", "true");
  }, []);

  return (
    <IntroContext.Provider value={{ hasPlayed, isAnimating, completeIntro }}>
      {children}
    </IntroContext.Provider>
  );
}
