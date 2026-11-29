import { useEffect, useRef, useState, type ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  id?: string;
};

export function Reveal({ children, className, id }: RevealProps) {
  const elementRef = useRef<HTMLDivElement>(null);
  const [observation, setObservation] = useState({ active: false, visible: true });

  useEffect(() => {
    const element = elementRef.current;
    if (!element || !window.IntersectionObserver) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;
        setObservation({ active: true, visible: entry.isIntersecting });
        if (entry.isIntersecting) observer.unobserve(element);
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <div
      className={className}
      data-reveal-active={observation.active}
      data-reveal-visible={observation.visible}
      id={id}
      ref={elementRef}
    >
      {children}
    </div>
  );
}
