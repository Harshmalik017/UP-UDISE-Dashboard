"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

export function EquityGoToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const update = () => setVisible(window.scrollY >= window.innerHeight);
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <a
      className="equity-control equity-top-link"
      aria-label="Go to Top"
      href="#equity-top"
      hidden={!visible}
      onClick={(event) => {
        const heading = document.getElementById("equity-top");
        if (!heading) return;
        event.preventDefault();
        heading.focus({ preventScroll: true });
        heading.scrollIntoView({
          behavior: window.matchMedia("(prefers-reduced-motion: reduce)")
            .matches
            ? "instant"
            : "smooth",
        });
        window.history.replaceState(window.history.state, "", "#equity-top");
      }}
    >
      <ArrowUp size={18} aria-hidden="true" /> <span>Go to Top</span>
    </a>
  );
}
