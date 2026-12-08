import { useEffect, useMemo, useState } from "react";
import SceneArt from "./SceneArt.jsx";
import "./open.css";

// Full-screen postcard page for a shared link: envelope opens, card rises, flips to the letter.
export default function ViewPostcard({ card, onWriteBack }) {
  const [opened, setOpened] = useState(false);
  const [flipped, setFlipped] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setOpened(true), 900);
    const t2 = setTimeout(() => setFlipped(true), 2800);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  const hearts = useMemo(
    () =>
      Array.from({ length: 16 }, (_, i) => ({
        id: i,
        left: 5 + Math.random() * 90,
        delay: 1.8 + Math.random() * 1.6,
        duration: 3 + Math.random() * 2,
        size: 16 + Math.random() * 18,
      })),
    []
  );

  return (
    <main className="open-page">
      <p className="open-kicker">You got a postcard!</p>

      <div className="open-stage">
        <div className={"open-card" + (opened ? " rise" : "")}>
          <div
            className="flip-wrap"
            role="button"
            tabIndex={0}
            aria-label="Flip the postcard"
            onClick={() => setFlipped((f) => !f)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setFlipped((f) => !f);
              }
            }}
          >
            <div className={"flip-inner" + (flipped ? " flipped" : "")}>
              <div className="face front">
                <div className="art">
                  <SceneArt kind={card.scene} />
                </div>
                {card.date && <div className="stamp">{card.date}</div>}
                <span className="place-tag">{card.place}</span>
                <span className="hint">Tap to flip</span>
              </div>

              <div className="face back">
                <div className="back-head">
                  <span className="label">POSTCARD</span>
                  <span className="mini">{card.place}</span>
                </div>
                <div className="addr">
                  <p>
                    <b>From</b> {card.from}
                  </p>
                  <p>
                    <b>To</b> {card.to}
                  </p>
                </div>
                <div className="letter">{card.message}</div>
              </div>
            </div>
          </div>
        </div>

        <div className={"envelope" + (opened ? " opened" : "")} aria-hidden="true">
          <div className="env-flap" />
          <div className="env-body">From {card.from}</div>
        </div>

        {opened && (
          <div className="hearts" aria-hidden="true">
            {hearts.map((h) => (
              <span
                key={h.id}
                className="heart"
                style={{
                  left: `${h.left}%`,
                  fontSize: `${h.size}px`,
                  animationDuration: `${h.duration}s`,
                  animationDelay: `${h.delay}s`,
                }}
              >
                ♥
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="open-actions">
        <button className="btn btn-primary" onClick={onWriteBack}>
          Write one back 💌
        </button>
        <p>Tap the card to flip it</p>
      </div>
    </main>
  );
}
