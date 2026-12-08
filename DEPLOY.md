# Put the postcard links online

WhatsApp links only work for other people when the app is on the internet. Your computer's `localhost` address works only for you.

## 1. Build the app

```bash
npm install
npm run build
```

This creates a `dist` folder.

## 2. Publish it (free)

Netlify (no coding needed):
1. Go to https://app.netlify.com/drop and sign up or log in.
2. Drag the `dist` folder onto the page.
3. Netlify gives you an address such as `https://random-name.netlify.app`. You can rename it in the site settings.

## 3. Tell the app its address

1. In the project folder, copy `.env.example` to `.env`.
2. Set your address:
   ```
   VITE_SHARE_BASE_URL=https://your-name.netlify.app
   ```
3. Build again with `npm run build` and upload the new `dist` folder to the same Netlify site.

After this, the **Send on WhatsApp** and **Copy link** buttons create links to your live site.

## Shorter links

The link contains the whole postcard, so it's long but still clickable in WhatsApp. To make it shorter, paste it into a link shortener such as https://tinyurl.com. A shorter address also helps if you change the site name later.
