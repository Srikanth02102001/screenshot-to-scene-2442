import { useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";

import { Button } from "@/components/ui/button";
import { weddingData } from "@/data/wedding-data";

export function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasError, setHasError] = useState(false);

  if (!weddingData.musicSrc) return null;

  const toggleMusic = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
      return;
    }

    try {
      await audio.play();
      setIsPlaying(true);
      setHasError(false);
    } catch {
      setIsPlaying(false);
      setHasError(true);
    }
  };

  return (
    <div className="music-player">
      <audio
        loop
        preload="none"
        ref={audioRef}
        src={weddingData.musicSrc}
        onError={() => {
          setIsPlaying(false);
          setHasError(true);
        }}
        onPause={() => setIsPlaying(false)}
        onPlay={() => setIsPlaying(true)}
      />
      <Button
        aria-label={isPlaying ? "Turn wedding music off" : "Turn wedding music on"}
        aria-pressed={isPlaying}
        className="music-toggle"
        onClick={toggleMusic}
        size="sm"
        variant="outline"
      >
        {isPlaying ? <Volume2 aria-hidden="true" /> : <VolumeX aria-hidden="true" />}
        <span>{isPlaying ? "Music on" : "Music off"}</span>
      </Button>
      {hasError && (
        <p aria-live="polite" className="music-error">
          Music could not be played. Please try again later.
        </p>
      )}
    </div>
  );
}
