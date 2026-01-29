import { useEffect, useRef } from "react";
import gsap from "gsap";

interface LampGlowProps {
  xOffset?: number;
  yOffset?: number;
  size?: number; // size of the glow area
}

export const LampGlow = ({
  xOffset,
  yOffset,
  size,
}: LampGlowProps) => {
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!glowRef.current) return;

    // subtle glow pulse
    gsap.to(glowRef.current, {
      duration: 2,
      boxShadow: "0 0 20px 40px rgba(218, 181, 113, 0.6)",
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });

    // optional flicker via opacity
    gsap.to(glowRef.current, {
      duration: 4,
      opacity: 0.5,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });
  }, []);

  return (
    <div
      ref={glowRef}
      className="absolute rounded-full pointer-events-none"
      style={{
        width: size,
        height: size,
        left: `calc(50% + ${xOffset}px)`,
        top: `calc(50% + ${yOffset}px)`,
        backgroundColor: "transparent", // remove the solid circle
      }}
    />
  );
};
