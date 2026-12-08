import { useCallback, useEffect, useState } from "react";
import Postcard from "./Postcard.jsx";
import Compose from "./Compose.jsx";
import { SAMPLES, loadCards, saveCards } from "./data.js";

function Logo() {
  return (
    <div className="logo-mark" aria-hidden="true">
      ♥
    </div>
  );
}

export default function App() {
  const [userCards, setUserCards] = useState(loadCards);
  const [composing, setComposing] = useState(false);
  const [toast, setToast] = useState("");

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
    setToast("Postcard added 💌");
  }

  function removeCard(id) {
    setUserCards((c) => c.filter((x) => x.id !== id));
    setToast("Postcard removed");
  }

  const closeCompose = useCallback(() => setComposing(false), []);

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
          Pick a view, write a note, then tap a card to flip it over. Send the message straight to their
          WhatsApp, or copy it for a text.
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

      {composing && <Compose onClose={closeCompose} onSave={addCard} />}
      {toast && (
        <div className="toast" role="status">
          {toast}
        </div>
      )}
    </>
  );
}
