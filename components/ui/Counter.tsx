"use client";

import { useEffect, useRef, useState } from "react";
import { easeOutExpo, prefersReducedMotion, DURATION } from "@/lib/animations";

type CounterProps = {
  value: number;
  prefix?: string;
  suffix?: string;
  className?: string;
};

/**
 * Chiffre qui s'incrémente sur 1,2 s à l'entrée dans le viewport, une seule fois.
 *
 * La valeur finale est celle du HTML rendu côté serveur : sans JavaScript,
 * avant l'hydratation, en mouvement réduit ou si le comptage ne part pas,
 * c'est elle qu'on lit — jamais 0. Le comptage ne s'arme que si le chiffre
 * est encore sous le pli au montage : déjà à l'écran (rechargement en milieu
 * de page) ou masqué, il garde sa valeur plutôt que de clignoter à 0.
 */
export default function Counter({
  value,
  prefix = "",
  suffix = "",
  className = "",
}: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    const el = ref.current;
    if (
      !el ||
      prefersReducedMotion() ||
      typeof IntersectionObserver === "undefined"
    ) {
      setDisplay(value);
      return;
    }

    const rect = el.getBoundingClientRect();
    if (rect.height === 0 || rect.top < window.innerHeight) {
      setDisplay(value);
      return;
    }

    setDisplay(0);
    let raf = 0;
    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[entries.length - 1];
        if (entry.isIntersecting) {
          io.disconnect();
          const start = performance.now();
          const total = DURATION.counter * 1000;
          const tick = (now: number) => {
            const p = Math.min(1, (now - start) / total);
            setDisplay(p < 1 ? Math.round(easeOutExpo(p) * value) : value);
            if (p < 1) raf = requestAnimationFrame(tick);
          };
          raf = requestAnimationFrame(tick);
        } else if (entry.boundingClientRect.bottom < 0) {
          // Dépassé sans avoir été vu (saut d'ancre) : pas de comptage
          // rétroactif, la valeur finale directement.
          io.disconnect();
          setDisplay(value);
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    io.observe(el);

    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      // Démontage ou comptage interrompu : on ne reste jamais en chemin.
      setDisplay(value);
    };
  }, [value]);

  return (
    <span ref={ref} className={className}>
      {prefix}
      {display}
      {suffix}
    </span>
  );
}
