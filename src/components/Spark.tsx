import { useEffect, useRef } from "react";
import gsap from "gsap";

interface FireSparksProps {
  count?: number;
  xOffset?: number;
  yOffset?: number;
  size?: number;
  color?: string;
}

export const FireSparks = ({
  count = 42,
  xOffset = 0,
  yOffset = 0,
  size = 6,
  color = "yellow",
}: FireSparksProps) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
  if (!containerRef.current) return;

  const sparks = Array.from(containerRef.current.children) as HTMLElement[];

  sparks.forEach((spark, i) => {
    const tl = gsap.timeline({
      repeat: -1,
      delay: i * 0.25,
    });

    tl.fromTo(
      spark,
      {
        x: 0,
        y: 0,
        scale: gsap.utils.random(0.5, 1),
        opacity: 1,
      },
      {
        duration: gsap.utils.random(3, 13),
        x: () => gsap.utils.random(-80, 80),
        y: () => gsap.utils.random(-160, -280),
        scale: () => gsap.utils.random(0.3, 1.8),
        opacity: 0,
        ease: "power2.out",
        onComplete: () => {
          gsap.set(spark, { x: 0, y: 0 });
        },
      }
    );
  });
}, []);

  return (
    <div
      ref={containerRef}
      className="absolute z-15 pointer-events-none"
      style={{
        left: `calc(50% + ${xOffset}px)`,
        top: `calc(50% + ${yOffset}px)`,
      }}
    >
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className={`absolute rounded-full ${color}`}
          style={{
            width: size,
            height: size,
          }}
        />
      ))}
    </div>
  );
};
