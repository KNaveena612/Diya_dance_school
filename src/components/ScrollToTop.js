// src/components/ScrollToTop.js - Enhanced for Instant Top Scroll

import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const ScrollToTop = () => {
  const { pathname } = useLocation();  // Detects route changes (e.g., / to /about)

  useEffect(() => {
    // Small delay for route to fully load (helps on responsive/mobile)
    const timer = setTimeout(() => {
      window.scrollTo({
        top: 0,  // Always scroll to exact top (y=0)
        behavior: "auto",  // Instant scroll (change to "smooth" if you prefer animation)
        left: 0,  // Ensure no horizontal offset
      });
    }, 0);  // 0ms delay – runs after current execution

    return () => clearTimeout(timer);  // Cleanup
  }, [pathname]);  // Triggers on every route change (navbar click)

  // Invisible component
  return null;
};

export default ScrollToTop;