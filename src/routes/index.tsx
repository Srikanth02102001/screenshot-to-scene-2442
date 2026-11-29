import { useCallback, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowDown, MapPin, Phone, RotateCcw } from "lucide-react";

import { Button } from "@/components/ui/button";
import { WeddingCountdown } from "@/components/countdown";
import { Reveal } from "@/components/reveal";
import { WelcomeScreen } from "@/components/welcome-screen";
import {
  DiyaIllustration,
  GaneshaIllustration,
  ShivaParvatiIllustration,
  WeddingCoupleIllustration,
} from "@/components/wedding-art";
import { weddingData } from "@/data/wedding-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Malchalam Family Wedding Invitation" },
      {
        name: "description",
        content:
          "Join the Malchalam family to celebrate Swapna and Raj Kumar's wedding on 10 December 2026 in Shamshabad.",
      },
      { property: "og:title", content: "Malchalam Family Wedding Invitation" },
      {
        property: "og:description",
        content: "A traditional wedding invitation for Swapna and Raj Kumar, 10 December 2026.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [welcomeVisible, setWelcomeVisible] = useState(true);
  const completeWelcome = useCallback(() => setWelcomeVisible(false), []);

  if (welcomeVisible) {
    return <WelcomeScreen onComplete={completeWelcome} />;
  }

  return <WeddingInvitation onReplay={() => setWelcomeVisible(true)} />;
}

function WeddingInvitation({ onReplay }: { onReplay: () => void }) {
  return (
    <main className="invitation-page">
      <header className="invitation-toolbar">
        <p>{weddingData.invocation}</p>
        <Button
          aria-label="Replay the welcome animation"
          className="replay-button"
          onClick={onReplay}
          size="sm"
          variant="ghost"
        >
          <RotateCcw aria-hidden="true" />
          <span>Replay welcome</span>
        </Button>
      </header>

      <Reveal className="invitation-card-wrap">
        <section aria-labelledby="invitation-title" className="invitation-card">
          <FrameCorners />
          <p className="card-auspicious">
            {weddingData.auspiciousWords.map((word, index) => (
              <span key={word}>
                {index > 0 && <span aria-hidden="true" className="auspicious-separator">|</span>}
                {word}
              </span>
            ))}
          </p>
          <GaneshaIllustration className="card-ganesha" />
          <p className="card-overline">With the blessings of</p>
          <h1 className="invitation-title" id="invitation-title">Wedding Invitation</h1>
          <p className="elders-name">{weddingData.elders}</p>
          <OrnamentalDivider />
          <p className="invitation-message">{weddingData.invitationMessage}</p>

          <div className="couple-names">
            <div className="person-name">
              <span className="person-role">Bride</span>
              <p>{weddingData.bride}</p>
            </div>
            <span className="couple-with">with</span>
            <div className="person-name">
              <span className="person-role">Groom</span>
              <p>{weddingData.groom}</p>
            </div>
          </div>
          <WeddingCoupleIllustration className="card-couple" />
          <p className="groom-parents">{weddingData.groomParents}</p>
          <a className="continue-link" href="#muhurtham">
            Wedding details <ArrowDown aria-hidden="true" />
          </a>
        </section>
      </Reveal>

      <Reveal className="muhurtham-section" id="muhurtham">
        <p className="section-kicker">Auspicious moment</p>
        <h2>SUMUHURTHAM</h2>
        <div className="muhurtham-frame">
          <p>{weddingData.wedding.dateLabel}</p>
          <time dateTime={weddingData.wedding.isoDate}>{weddingData.wedding.timeLabel}</time>
          <span>{weddingData.wedding.lagnam}</span>
        </div>
        <div className="countdown-wrap">
          <h3>COUNTDOWN TO THE WEDDING</h3>
          <WeddingCountdown />
        </div>
      </Reveal>

      <Reveal className="venue-section" id="venue">
        <div className="venue-illustration-wrap">
          <ShivaParvatiIllustration className="venue-illustration" />
        </div>
        <p className="section-kicker">Together in blessings</p>
        <h2>VENUE</h2>
        <p className="venue-name">{weddingData.venue.name}</p>
        <p className="venue-location">{weddingData.venue.location}</p>
        <Button asChild className="invitation-action directions-button" size="lg">
          <a href={weddingData.venue.mapsUrl} rel="noreferrer" target="_blank">
            <MapPin aria-hidden="true" />
            Get directions
          </a>
        </Button>
      </Reveal>

      <Reveal className="family-section" id="family">
        <p className="section-kicker">With warm regards</p>
        <h2>INVITED BY</h2>
        <OrnamentalDivider />
        <div className="family-names">
          {weddingData.invitedBy.map((name) => <p key={name}>{name}</p>)}
        </div>
      </Reveal>

      <Reveal className="compliments-section" id="compliments">
        <p className="section-kicker">In celebration and friendship</p>
        <h2>WITH BEST COMPLIMENTS FROM</h2>
        <ul className="compliments-list">
          {weddingData.compliments.map((name) => <li key={name}>{name}</li>)}
        </ul>
      </Reveal>

      <Reveal className="contact-section" id="contact">
        <DiyaIllustration className="contact-diya" />
        <h2>FOR MORE INFORMATION</h2>
        <Button asChild className="invitation-action contact-button" size="lg">
          <a href={`tel:${weddingData.contactNumber}`}>
            <Phone aria-hidden="true" />
            Contact family
          </a>
        </Button>
      </Reveal>

      <footer className="invitation-footer">
        <OrnamentalDivider />
        <p>With love and blessings,</p>
        <p className="footer-family">{weddingData.familyName}</p>
      </footer>
    </main>
  );
}

function FrameCorners() {
  return (
    <div aria-hidden="true" className="frame-corners">
      <span className="frame-corner frame-corner--top-left" />
      <span className="frame-corner frame-corner--top-right" />
      <span className="frame-corner frame-corner--bottom-left" />
      <span className="frame-corner frame-corner--bottom-right" />
    </div>
  );
}

function OrnamentalDivider() {
  return (
    <div aria-hidden="true" className="ornamental-divider">
      <span />
      <span />
      <span />
    </div>
  );
}
