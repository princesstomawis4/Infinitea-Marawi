# Infinitea Website

Lightweight browser-based website for Infinitea with:

- Branch information for the 3 Marawi City locations
- Complete drinks and food menu based on the provided menu photos
- Interactive menu with category, search, and price filters
- Browser admin panel for add/edit/delete
- Image compression before upload
- Live updates through Supabase Realtime
- Basic menu popularity tracking

## Files

- `index.html` - main website UI
- `styles.css` - styling
- `app.js` - menu logic, admin logic, filters, analytics, realtime
- `config.js` - place your Supabase credentials here
- `supabase-schema.sql` - database schema and RLS policies

## Run In WebStorm

1. Open this folder in WebStorm.
2. Open `index.html` with a local server.
   - WebStorm usually provides "Open in Browser" or you can use any simple static server.
3. The site works immediately in demo mode.

## Connect Supabase

1. Create a Supabase project.
2. In the Supabase SQL editor, run `supabase-schema.sql`.
3. Enable Realtime for the `menu_items` table.
4. Create one admin user in Supabase Auth.
5. Put your credentials in `config.js`:

```js
window.SUPABASE_URL = "https://YOUR_PROJECT.supabase.co";
window.SUPABASE_ANON_KEY = "YOUR_SUPABASE_ANON_KEY";
window.DEMO_ADMIN_EMAIL = "admin@infinitea.local";
window.DEMO_ADMIN_PASSWORD = "InfiniteaAdmin2026!";
```

## Notes

- Without Supabase credentials, the site uses demo mode with `localStorage`.
- With Supabase enabled, menu data and uploaded images are stored in the cloud.
- The admin login uses Supabase Auth when cloud mode is enabled.
- In demo mode, use the configured admin email and password from `config.js`.
- Food items and add-ons are stored as single-price items.
