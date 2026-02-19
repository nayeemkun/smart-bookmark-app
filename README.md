# Smart Bookmark App

Hey there! Welcome to my Smart Bookmark App. I built this full-stack project to let users safely save and sync their bookmarks instantly. 

## What it does
* **Google Login:** You can log in easily and securely using your Google account.
* **Real-Time Sync:** If you add a bookmark on your phone, it pops up on your computer right away without refreshing the page.
* **Total Privacy:** Your data is locked down. You can only see your own bookmarks thanks to Row Level Security (RLS) in the database.

## What I used
* **Frontend:** Next.js
* **Backend & Database:** Supabase (PostgreSQL)
* **Hosting:** Vercel

## The biggest hurdle
While building this, my local computer's network gave me a massive headache. A DNS issue kept blocking my app from talking to the Supabase API, throwing a `DNS_PROBE_FINISHED_NXDOMAIN` error. Because of this, I couldn't even test the Google login on my own machine!

To fix it, I decided to bypass my local setup completely. I pushed my code to GitHub and deployed it straight to Vercel. Since Vercel's servers handle DNS correctly, the connection worked perfectly, and I was able to test all the real-time features on the live site.

## Want to run it locally?
1. Clone this repo to your computer.
2. Run `npm install` to grab all the dependencies.
3. Make a `.env.local` file in the main folder and add your Supabase keys:
   `NEXT_PUBLIC_SUPABASE_URL=your_url`
   `NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key`
4. Run `npm run dev` to start the server.
