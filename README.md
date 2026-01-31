# 🎯 Vyora

> **AI-powered sponsorship intelligence for YouTube creators**

Enter your YouTube channel → Get insights on sponsorship rates, brand matches, and market positioning.

## Architecture

![Vyora Architecture](public/image.png)

## How It Works

| Step | Process | Description |
|------|---------|-------------|
| 1 | **Input** | User enters YouTube channel name |
| 2 | **Fetch Channel** | Apify scrapes channel metadata |
| 3 | **Generate Queries** | OpenAI creates niche-relevant YT search queries |
| 4 | **Ingest Data** | Nexla pipelines video/channel data → Supabase |
| 5 | **AI Analysis** | Analyze data for rate estimation, sponsor detection & insights |

## Features

- 💰 **Rate Estimation** — AI-calculated sponsorship rates based on your metrics
- 🔍 **Sponsor Detection** — Extract brand mentions from descriptions & transcripts  
- 📊 **Channel Insights** — Engagement analysis & market positioning

## Tech Stack

| Component | Technology |
|-----------|------------|
| Frontend | Next.js |
| Scraping | Apify |
| Pipeline | Nexla |
| Database | Supabase |
| AI | OpenAI |

---

<p align="center">Built for the Creator Economy</p>
