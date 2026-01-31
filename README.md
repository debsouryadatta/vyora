# 🎯 Vyora

> AI-powered sponsorship intelligence for YouTube creators

## How It Works

1. **User Input** → Enter your YouTube channel name
2. **Channel Data** → Apify fetches channel information
3. **Smart Search** → OpenAI generates relevant YT search queries for your niche
4. **Data Pipeline** → Nexla ingests videos/channel data and stores in Supabase
5. **AI Analysis** → Fetches data from Supabase and provides:
   - Sponsorship rate estimation
   - Brand sponsor matches (from YT descriptions & transcripts)
   - Channel insights

## Tech Stack

- **Frontend:** Next.js
- **Data Scraping:** Apify
- **Data Pipeline:** Nexla
- **Database:** Supabase
- **AI:** OpenAI
