import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { weddingData } from "@/data/wedding-data";
import { DiyaIllustration } from "@/components/wedding-art";

type WelcomeScreenProps = {
  onOpening: () => void;
  onComplete: () => void;
};

export function WelcomeScreen({ onOpening, onComplete }: WelcomeScreenProps) {
  const [opening, setOpening] = useState(false);

  useEffect(() => {
    if (!opening) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timeoutId = window.setTimeout(onComplete, prefersReducedMotion ? 600 : 1800);
    return () => window.clearTimeout(timeoutId);
  }, [onComplete, opening]);

  const handleOpen = () => {
    onOpening();
    setOpening(true);
  };

  return (
    <section
      aria-labelledby="welcome-title"
      className={`welcome-screen${opening ? " welcome-screen--opening" : ""}`}
    >
      <div aria-hidden="true" className="welcome-frame">
        <span className="frame-corner frame-corner--top-left" />
        <span className="frame-corner frame-corner--top-right" />
        <span className="frame-corner frame-corner--bottom-left" />
        <span className="frame-corner frame-corner--bottom-right" />
      </div>

      <Button className="welcome-skip" onClick={onComplete} size="sm" variant="ghost">
        Skip intro
      </Button>

      <div className="welcome-content">
        <DiyaIllustration className="welcome-diya" />
        <div className="welcome-ganesha-wrap">
          <img
            alt={weddingData.ganeshaImage.alt}
            className="welcome-ganesha-image"
            decoding="async"
            fetchPriority="high"
            height="768"
            src={weddingData.ganeshaImage.src}
            width="769"
          />
        </div>
        <div aria-label="Auspicious Telugu blessings" className="welcome-auspicious" lang="te">
          {weddingData.welcomeAuspiciousWords.map((word) => (
            <span key={word}>{word}</span>
          ))}
        </div>
        <p className="welcome-blessing">{weddingData.welcomeBlessing}</p>
        <h1 className="welcome-family" id="welcome-title">
          {weddingData.familyName}
        </h1>
        <p className="welcome-invitation">{weddingData.openingInvite}</p>
        <p className="welcome-occasion">{weddingData.occasionLine}</p>
        <Button className="invitation-action welcome-open" onClick={handleOpen} size="lg">
          Open wedding invitation
        </Button>
      </div>

      <div aria-hidden="true" className="golden-curtain golden-curtain--left" />
      <div aria-hidden="true" className="golden-curtain golden-curtain--right" />
      <span aria-hidden="true" className="gold-speck gold-speck--one" />
      <span aria-hidden="true" className="gold-speck gold-speck--two" />
      <span aria-hidden="true" className="gold-speck gold-speck--three" />
      <span aria-hidden="true" className="welcome-petal welcome-petal--one" />
      <span aria-hidden="true" className="welcome-petal welcome-petal--two" />
      <span aria-hidden="true" className="welcome-petal welcome-petal--three" />
    </section>
  );
}
