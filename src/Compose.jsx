import { useEffect, useState } from "react";
import SceneArt from "./SceneArt.jsx";
import { SCENES } from "./data.js";

const MAX_PHOTO_BYTES = 1.5 * 1024 * 1024;

export default function Compose({ onClose, onSave, initial }) {
  const [f, setF] = useState({
    place: "",
    from: initial?.from || "",
    to: initial?.to || "",
    message: "",
    phone: "",
    scene: initial?.scene || "sunset",
    image: "",
  });
  const [err, setErr] = useState("");

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const set = (key) => (e) => {
    const value = e.target.value;
    setF((s) => ({ ...s, [key]: value }));
  };

  function handleFile(e) {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    if (file.size > MAX_PHOTO_BYTES) {
      setErr("Please pick a photo under 1.5 MB.");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => setF((s) => ({ ...s, image: reader.result }));
    reader.readAsDataURL(file);
  }

  function submit(e) {
    e.preventDefault();
    if (!f.place.trim() || !f.from.trim() || !f.to.trim() || !f.message.trim()) {
      setErr("Please fill in the place, from, to and message.");
      return;
    }
    const date = new Date().toLocaleDateString(undefined, {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
    onSave({ ...f, id: Date.now().toString(36), date, userAdded: true });
  }

  return (
    <div className="overlay" onClick={onClose}>
      <form className="sheet" onClick={(e) => e.stopPropagation()} onSubmit={submit} noValidate>
        <div className="sheet-head">
          <h2>Write a new postcard</h2>
          <button type="button" className="close" onClick={onClose} aria-label="Close">
            ×
          </button>
        </div>

        <div className="preview" style={{ marginBottom: 14 }}>
          {f.image ? <img src={f.image} alt="" /> : <SceneArt kind={f.scene} />}
          <span className="place-tag">{f.place || "Your place"}</span>
        </div>

        <div className="form">
          <div className="full">
            <span className="field-label">Choose a view</span>
            <div className="scene-picker">
              {SCENES.map((s) => (
                <button
                  type="button"
                  key={s.id}
                  className="chip"
                  aria-pressed={f.scene === s.id && !f.image}
                  onClick={() => setF((st) => ({ ...st, scene: s.id, image: "" }))}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>

          <label className="full">
            Or upload your own photo
            <input type="file" accept="image/*" onChange={handleFile} />
          </label>

          <label>
            Place
            <input value={f.place} onChange={set("place")} placeholder="Paris, France" maxLength={60} />
          </label>
          <label>
            Date sent
            <input value="Today" disabled />
          </label>
          <label>
            From
            <input value={f.from} onChange={set("from")} placeholder="Your name" maxLength={40} />
          </label>
          <label>
            To
            <input value={f.to} onChange={set("to")} placeholder="Their name" maxLength={40} />
          </label>

          <label className="full">
            Your message
            <textarea
              value={f.message}
              onChange={set("message")}
              placeholder="Dear you, the view here is…"
              maxLength={600}
            />
          </label>

          <label className="full">
            Their WhatsApp number (optional)
            <input
              type="tel"
              inputMode="tel"
              value={f.phone}
              onChange={set("phone")}
              placeholder="+91 98765 43210"
            />
          </label>
        </div>

        {err && (
          <p className="err" role="alert">
            {err}
          </p>
        )}
        <p className="help">Postcards are saved in this browser. Photos are kept under 1.5 MB each.</p>

        <div className="form-actions">
          <button type="button" className="btn ghost" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" className="btn btn-primary">
            Save postcard
          </button>
        </div>
      </form>
    </div>
  );
}
