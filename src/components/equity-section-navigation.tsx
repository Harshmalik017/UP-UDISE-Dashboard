"use client";

import { useEffect, useState } from "react";
import { ChartColumn, MapPinned } from "lucide-react";
import { EquityGoToTop } from "./equity-go-to-top";

const sections = [
  { id: "district-overview", label: "District priorities", Icon: MapPinned },
  { id: "equity-gaps", label: "Education gaps", Icon: ChartColumn },
];

export function EquitySectionNavigation() {
  const [current, setCurrent] = useState(sections[0].id);

  useEffect(() => {
    const landmarks = sections.map(({ id }) => document.getElementById(id));
    let frame = 0;
    const update = () => {
      frame = 0;
      let active = sections[0].id;
      landmarks.forEach((landmark, index) => {
        if (
          landmark &&
          landmark.getBoundingClientRect().top <=
            parseFloat(getComputedStyle(landmark).scrollMarginTop) + 2
        ) {
          active = sections[index].id;
        }
      });
      if (
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 2
      ) {
        active = sections[sections.length - 1].id;
      }
      setCurrent(active);
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.addEventListener("hashchange", schedule);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("hashchange", schedule);
    };
  }, []);

  return (
    <div className="equity-section-rail">
      <nav
        className="equity-section-links"
        aria-label="Equity planning sections"
      >
        {sections.map(({ id, label, Icon }) => (
          <a
            className="equity-control"
            key={id}
            href={`#${id}`}
            aria-current={current === id ? "location" : undefined}
          >
            <Icon size={18} aria-hidden="true" />
            {label}
          </a>
        ))}
      </nav>
      <EquityGoToTop />
    </div>
  );
}
