import { useEffect, useState } from "react";
import media from "../docs/paper-media.json";

export default function PaperFigures({ paperId }) {
  const figures = media[paperId]?.figures || [];
  const [active, setActive] = useState(-1);
  const [failed, setFailed] = useState(() => new Set());

  useEffect(() => {
    if (active < 0) return undefined;
    const onKeyDown = (event) => {
      if (event.key === "Escape") setActive(-1);
      if (event.key === "ArrowRight") setActive((index) => (index + 1) % figures.length);
      if (event.key === "ArrowLeft") setActive((index) => (index - 1 + figures.length) % figures.length);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [active, figures.length]);

  if (!figures.length) return null;
  const markFailed = (index) => setFailed((current) => new Set(current).add(index));
  const figure = figures[active];

  return (
    <section className="paper-figures" aria-label="Figures from the original paper">
      <div className="paper-figures-heading">
        <h3>Figures from the original paper</h3>
        <span>{figures.length} figures</span>
      </div>
      <div className="paper-figure-grid">
        {figures.map((item, index) => (
          <button className="paper-figure" key={item.url} onClick={() => setActive(index)} aria-label={`View figure ${index + 1}`}>
            {failed.has(index) ? <span className="figure-unavailable">Figure unavailable</span> : <img src={item.url} alt={item.alt || item.caption} loading="lazy" onError={() => markFailed(index)} />}
            <span>{item.caption}</span>
          </button>
        ))}
      </div>
      {active >= 0 && (
        <div className="figure-lightbox" role="dialog" aria-modal="true" aria-label={`Figure ${active + 1} of ${figures.length}`} onClick={() => setActive(-1)}>
          <button className="figure-lightbox-close" aria-label="Close figure" onClick={() => setActive(-1)}>
            ×
          </button>
          <button className="figure-step figure-previous" aria-label="Previous figure" onClick={(event) => { event.stopPropagation(); setActive((active - 1 + figures.length) % figures.length); }}>
            ‹
          </button>
          <div className="figure-lightbox-content" onClick={(event) => event.stopPropagation()}>
            {failed.has(active) ? <p className="figure-unavailable">This source image could not be loaded.</p> : <img src={figure.url} alt={figure.alt || figure.caption} onError={() => markFailed(active)} />}
            <p>{figure.caption}</p>
            <a href={figure.sourceUrl || media[paperId].sourceUrl} target="_blank" rel="noopener noreferrer" onClick={(event) => event.stopPropagation()}>
              View figure at the original source ↗
            </a>
          </div>
          <button className="figure-step figure-next" aria-label="Next figure" onClick={(event) => { event.stopPropagation(); setActive((active + 1) % figures.length); }}>
            ›
          </button>
          <span className="figure-count">{active + 1} / {figures.length}</span>
        </div>
      )}
    </section>
  );
}
