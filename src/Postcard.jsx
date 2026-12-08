import { useState } from "react";
import SceneArt from "./SceneArt.jsx";
import { IS_LOCAL } from "./config.js";
import { buildShareMessage, buildWhatsAppUrl } from "./share.js";

export default function Postcard({ card, onRemove, onToast }) {
  const [flipped, setFlipped] = useState(false);
  const [phone, setPhone] = useState(card.phone || "");
  const [sending, setSending] = useState(false);
  const [armed, setArmed] = useState(false);

  const digits = phone.replace(/\D/g, "");
  const ready = digits.length >= 8;
  const message = buildShareMessage(card);

  function sendWhatsApp(e) {
    e.stopPropagation();
    if (!ready) {
      onToast("Add a phone number with country code first");
      return;
    }
    if (IS_LOCAL) {
      onToast("Link only works on your computer until you deploy. See the README.");
    }
    setSending(true);
    window.open(buildWhatsAppUrl(phone, message), "_blank", "noopener,noreferrer");
    setTimeout(() => setSending(false), 1000);
  }

  function copyLink(e) {
    e.stopPropagation();
    const clip = navigator.clipboard;
    if (!clip) {
      onToast("Copy isn't available here. Select the text instead.");
      return;
    }
    clip.writeText(message).then(
      () => onToast("Copied. Paste it into WhatsApp or a text."),
      () => onToast("Copy was blocked here. Select the text instead.")
    );
  }

  function handleRemove(e) {
    e.stopPropagation();
    if (armed) onRemove(card.id);
    else setArmed(true);
  }

  return (
    <div className="flip-wrap" onClick={() => setFlipped((f) => !f)}>
      <div className={"flip-inner" + (flipped ? " flipped" : "")}>
        <div className="face front">
          <div className="art">
            {card.image ? <img src={card.image} alt={card.place} /> : <SceneArt kind={card.scene} />}
          </div>
          <div className="stamp">{card.date}</div>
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
          <div className="controls" onClick={(e) => e.stopPropagation()}>
            <input
              id={"phone-" + card.id}
              type="tel"
              inputMode="tel"
              placeholder="Number with country code, e.g. +91 98765 43210"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              aria-label="Recipient phone number"
            />
            <div className="btn-row">
              <button className="btn wa" disabled={!ready} onClick={sendWhatsApp}>
                Send on WhatsApp
              </button>
              <button className="btn ghost" onClick={copyLink}>
                Copy link
              </button>
              {card.userAdded && (
                <button className="btn link" onClick={handleRemove}>
                  {armed ? "Tap again to remove" : "Remove"}
                </button>
              )}
            </div>
            <p className="sms-note">
              WhatsApp gets a short message with a tap-to-open link to the animated postcard.
            </p>
          </div>
        </div>
      </div>
      {sending && (
        <div className="fly" aria-hidden="true">
          💌
        </div>
      )}
    </div>
  );
}
