import { useCallback, useEffect, useState } from "react";
import Postcard from "./Postcard.jsx";
import Compose from "./Compose.jsx";
import ViewPostcard from "./ViewPostcard.jsx";
import { SAMPLES, loadCards, saveCards } from "./data.js";
import { readSharedFromHash } from "./share.js";

function Logo() {
  return (
    <div className="logo-mark" aria-hidden="true">
      ♥
    </div>
  );
}

export default function App() {
  const [shared, setShared] = useState(readSharedFromHash);
  const [userCards, setUserCards] = useState(loadCards);
  const [composing, setComposing] = useState(false);
  const [reply, setReply] = useState(null);
  const [toast, setToast] = useState("");

  // Opening a link (#p=...) shows that postcard; clearing the hash returns to the gallery.
  useEffect(() => {
    const onHash = () => setShared(readSharedFromHash());
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  useEffect(() => {
    if (!saveCards(userCards)) {
      setToast("Storage is full. Remove a photo postcard to make room.");
    }
  }, [userCards]);

  useEffect(() => {
    if (!toast) return undefined;
    const t = setTimeout(() => setToast(""), 2600);
    return () => clearTimeout(t);
  }, [toast]);

  const cards = [...userCards, ...SAMPLES];

  function addCard(card) {
    setUserCards((c) => [card, ...c]);
    setComposing(false);
    setReply(null);
    setToast("Postcard added 💌");
  }

  function removeCard(id) {
    setUserCards((c) => c.filter((x) => x.id !== id));
    setToast("Postcard removed");
  }

  const closeCompose = useCallback(() => {
    setComposing(false);
    setReply(null);
  }, []);

  // "Write one back": the composer opens with names swapped and the same view.
  function writeBack(card) {
    setReply({ from: card.to, to: card.from, scene: card.scene });
    setComposing(true);
    window.location.hash = "";
  }

  if (shared) {
    if (shared.invalid) {
      return (
        <main className="open-page">
          <p className="open-kicker">This postcard link is broken.</p>
          <button className="btn btn-primary" onClick={() => (window.location.hash = "")}>
            Go to PostcardsLoves
          </button>
        </main>
      );
    }
    return <ViewPostcard card={shared} onWriteBack={() => writeBack(shared)} />;
  }

  return (
    <>
      <nav className="nav">
        <div className="brand">
          <Logo />
          <span className="brand-name">
            Postcards<em>Loves</em>
          </span>
        </div>
        <button className="btn btn-primary" onClick={() => setComposing(true)}>
          + Add New Postcard
        </button>
      </nav>

      <header className="hero">
        <p className="kicker">for the people far away</p>
        <h1>
          Distance can't stop a <em>postcard</em>.
        </h1>
        <p>
          Pick a view, write a note, then tap a card to flip it over. Send it on WhatsApp and they get a link
          that opens the postcard with an animation.
        </p>
      </header>

      <div className="section-head">
        <h2>Memories from far away</h2>
        <span>{cards.length} postcards</span>
      </div>

      <section className="grid">
        {cards.map((card) => (
          <Postcard key={card.id} card={card} onRemove={removeCard} onToast={setToast} />
        ))}
      </section>

      {composing && <Compose onClose={closeCompose} onSave={addCard} initial={reply} />}
      {toast && (
        <div className="toast" role="status">
          {toast}
        </div>
      )}
    </>
  );
}
