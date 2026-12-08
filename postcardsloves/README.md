# PostcardsLoves (React)

A long-distance postcard app. Write a note, pick a view or upload a photo, flip the card to read it, and send the message on WhatsApp or copy it for a text.

## Run it

```bash
npm install
npm run dev
```

Then open the address Vite prints (usually http://localhost:5173).

To build for hosting:

```bash
npm run build
```

## Project layout

- `src/App.jsx`: nav bar, hero, gallery, and the add-postcard button
- `src/Postcard.jsx`: flip card with the front view and the back letter, WhatsApp send, copy for texts, remove
- `src/Compose.jsx`: the add-postcard form (view picker, photo upload, validation)
- `src/SceneArt.jsx`: built-in scenic illustrations
- `src/data.js`: sample postcards, localStorage save/load, WhatsApp link and message text
- `src/index.css`: styles, light and dark themes

## Notes

- Postcards you add are saved in the browser's localStorage. They do not sync between devices.
- WhatsApp opens `https://web.whatsapp.com/send` with the number and message filled in. If your network blocks WhatsApp Web, use **Copy for texts** and paste the message into WhatsApp yourself.
- Texting directly from a browser is not reliable across phones, so the app copies the message instead.
