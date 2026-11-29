import { Reveal } from "@/components/reveal";
import { weddingData } from "@/data/wedding-data";

export function PhotoGallery() {
  if (weddingData.galleryImages.length === 0) return null;

  return (
    <Reveal className="gallery-section" id="gallery">
      <p className="section-kicker">Moments to treasure</p>
      <h2>WEDDING PHOTOGRAPHS</h2>
      <div className="gallery-grid">
        {weddingData.galleryImages.map((image) => (
          <figure className="gallery-item" key={image.src}>
            <img alt={image.alt} decoding="async" loading="lazy" src={image.src} />
            {image.caption && <figcaption>{image.caption}</figcaption>}
          </figure>
        ))}
      </div>
    </Reveal>
  );
}
