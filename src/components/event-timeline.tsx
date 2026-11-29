import { CalendarDays, MapPin } from "lucide-react";

import { weddingData } from "@/data/wedding-data";
import { Reveal } from "@/components/reveal";

export function EventTimeline() {
  if (weddingData.additionalEvents.length === 0) return null;

  return (
    <Reveal className="events-section" id="events">
      <p className="section-kicker">Celebrations together</p>
      <h2>WEDDING CELEBRATIONS</h2>
      <div className="event-list">
        {weddingData.additionalEvents.map((event) => (
          <article className="event-card" key={`${event.title}-${event.dateLabel ?? ""}`}>
            <CalendarDays aria-hidden="true" className="event-icon" />
            <h3>{event.title}</h3>
            {event.dateLabel && <p>{event.dateLabel}</p>}
            {event.timeLabel && <p>{event.timeLabel}</p>}
            {event.venue && (
              <p className="event-venue">
                <MapPin aria-hidden="true" />
                {event.venue}
              </p>
            )}
          </article>
        ))}
      </div>
    </Reveal>
  );
}
