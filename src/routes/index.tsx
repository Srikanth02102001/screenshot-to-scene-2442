import { useCallback, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowDown, MapPin, Phone, RotateCcw } from "lucide-react";

import { Button } from "@/components/ui/button";
import { WeddingCountdown } from "@/components/countdown";
import { EventTimeline } from "@/components/event-timeline";
import { MusicPlayer } from "@/components/music-player";
import { PhotoGallery } from "@/components/photo-gallery";
import { Reveal } from "@/components/reveal";
import { WelcomeScreen } from "@/components/welcome-screen";
import { DiyaIllustration } from "@/components/wedding-art";
import { getWeddingDescription, weddingData } from "@/data/wedding-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: weddingData.siteTitle },
      { name: "description", content: getWeddingDescription() },
      { property: "og:title", content: weddingData.siteTitle },
      { property: "og:description", content: getWeddingDescription() },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [phase, setPhase] = useState<"welcome" | "opening" | "invitation">("welcome");
  const beginOpening = useCallback(() => setPhase("opening"), []);
  const completeWelcome = useCallback(() => setPhase("invitation"), []);
  const replayWelcome = useCallback(() => setPhase("welcome"), []);

  return (
    <>
      {phase !== "welcome" && (
        <div
          aria-hidden={phase === "opening"}
          className="invitation-underlay"
          inert={phase === "opening"}
        >
          <WeddingInvitation onReplay={replayWelcome} />
        </div>
      )}
      {phase !== "invitation" && (
        <WelcomeScreen onOpening={beginOpening} onComplete={completeWelcome} />
      )}
    </>
  );
}

function WeddingInvitation({ onReplay }: { onReplay: () => void }) {
  return (
    <main className="invitation-page">
      <header className="invitation-toolbar">
        <p>{weddingData.familyName}</p>
        <div className="toolbar-actions">
          <MusicPlayer />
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
        </div>
      </header>

      <Reveal className="invitation-card-wrap">
        <section aria-labelledby="invitation-title" className="invitation-card">
          <FrameCorners />
          <div className="invitation-card-header">
            <p className="card-auspicious">
              {weddingData.auspiciousWords.map((word, index) => (
                <span key={word}>
                  {index > 0 && (
                    <span aria-hidden="true" className="auspicious-separator">
                      |
                    </span>
                  )}
                  {word}
                </span>
              ))}
            </p>
            <div className="card-crest">
              <img
                alt={weddingData.ganeshaImage.alt}
                className="card-ganesha"
                decoding="async"
                height="768"
                src={weddingData.ganeshaImage.src}
                width="769"
              />
            </div>

            <h1 className="invitation-title" id="invitation-title">
              {weddingData.invitationTitle}
            </h1>
            <p className="elders-name">{weddingData.elders}</p>
            <OrnamentalDivider />
          </div>
          <p className="invitation-message">{weddingData.invitationMessage}</p>
          <div className="couple-details">
            <p className="couple-name">{weddingData.bride}</p>
            <p className="couple-connector">with</p>
            <p className="couple-name">{weddingData.groom}</p>
            <p className="couple-parents">{weddingData.groomParents}</p>
            <img
              alt={weddingData.coupleImage.alt}
              className="couple-image"
              decoding="async"
              height="320"
              loading="lazy"
              src={weddingData.coupleImage.src}
              width="320"
            />
          </div>
          <div aria-hidden="true" className="invitation-floral-divider">
            <span />
            <span />
            <span />
          </div>
          <a className="continue-link" href="#muhurtham">
            Wedding details <ArrowDown aria-hidden="true" />
          </a>
        </section>
      </Reveal>

      <Reveal className="muhurtham-section" id="muhurtham">
        <p className="section-kicker">Auspicious moment</p>
        <h2>SUMUHURTHAM</h2>
        <div className="muhurtham-frame">
          <FrameCorners />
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
        <div className="venue-card">
          <FrameCorners />

          <div className="venue-illustration-wrap">
            <img
              alt={weddingData.venue.image.alt}
              className="venue-illustration"
              decoding="async"
              height="960"
              loading="lazy"
              src={weddingData.venue.image.src}
              width="960"
            />
          </div>
          <h2>VENUE</h2>
          <p className="venue-name">{weddingData.venue.name}</p>
          <p className="venue-location">{weddingData.venue.location}</p>
          {weddingData.venue.mapsUrl && (
            <Button asChild className="invitation-action directions-button" size="lg">
              <a href={weddingData.venue.mapsUrl} rel="noreferrer" target="_blank">
                <MapPin aria-hidden="true" />
                Get directions
              </a>
            </Button>
          )}
        </div>
      </Reveal>

      <Reveal className="family-section" id="family">
        <p className="section-kicker">With warm regards</p>
        <h2>INVITED BY</h2>
        <OrnamentalDivider />
        <div className="family-names">
          {weddingData.invitedBy.map((name) => (
            <p key={name}>{name}</p>
          ))}
        </div>
        {weddingData.additionalFamilyMessages.length > 0 && (
          <div className="family-messages">
            {weddingData.additionalFamilyMessages.map((message) => (
              <p key={message}>{message}</p>
            ))}
          </div>
        )}
      </Reveal>

      <EventTimeline />
      <PhotoGallery />

      <Reveal className="contact-section" id="contact">
        <DiyaIllustration className="contact-diya" />
        <h2>FOR MORE INFORMATION</h2>
        {weddingData.contactNumber && (
          <Button asChild className="invitation-action contact-button" size="lg">
            <a href={`tel:${weddingData.contactNumber}`}>
              <Phone aria-hidden="true" />
              Contact family
            </a>
          </Button>
        )}
      </Reveal>

      <footer className="invitation-footer">
        <OrnamentalDivider />
        <p>{weddingData.closingMessage}</p>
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
