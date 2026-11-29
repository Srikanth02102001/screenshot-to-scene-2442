import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { weddingData } from "@/data/wedding-data";
import { DiyaIllustration, GaneshaIllustration } from "@/components/wedding-art";

type WelcomeScreenProps = {
  onComplete: () => void;
};

export function WelcomeScreen({ onComplete }: WelcomeScreenProps) {
  const [opening, setOpening] = useState(false);

  useEffect(() => {
    if (!opening) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      onComplete();
      return;
    }

    const timeoutId = window.setTimeout(onComplete, 950);
    return () => window.clearTimeout(timeoutId);
  }, [onComplete, opening]);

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

      <Button
        className="welcome-skip"
        onClick={onComplete}
        size="sm"
        variant="ghost"
      >
        Skip intro
      </Button>

      <div className="welcome-content">
        <DiyaIllustration className="welcome-diya" />
        <p className="welcome-invocation">{weddingData.invocation}</p>
        <GaneshaIllustration className="welcome-ganesha" />
        <p className="welcome-auspicious">
          {weddingData.auspiciousWords.map((word, index) => (
            <span key={word}>
              {index > 0 && <span aria-hidden="true" className="auspicious-separator">|</span>}
              {word}
            </span>
          ))}
        </p>
        <p className="welcome-blessing">{weddingData.welcomeBlessing}</p>
        <h1 className="welcome-family" id="welcome-title">{weddingData.familyName}</h1>
        <p className="welcome-invitation">{weddingData.openingInvite}</p>
        <p className="welcome-occasion">{weddingData.occasionLine}</p>
        <Button
          className="invitation-action welcome-open"
          onClick={() => setOpening(true)}
          size="lg"
        >
          Open wedding invitation
        </Button>
      </div>

      <div aria-hidden="true" className="golden-curtain golden-curtain--left" />
      <div aria-hidden="true" className="golden-curtain golden-curtain--right" />
      <span aria-hidden="true" className="gold-speck gold-speck--one" />
      <span aria-hidden="true" className="gold-speck gold-speck--two" />
      <span aria-hidden="true" className="gold-speck gold-speck--three" />
    </section>
  );
}