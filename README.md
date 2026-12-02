# BuildSync AI — AI-Powered Construction Project Management Platform

BuildSync AI is an intelligent construction management platform that helps construction companies manage projects, track expenses, monitor workers, manage materials and generate progress reports through one centralized dashboard.

**Author: Ayesha Madni**

## The Problem
Construction companies face problems managing multiple projects: manual expense recording, scattered project information, material and inventory mismanagement, delayed project updates, and poor budget visibility.

## The Solution
- Project Management Dashboard (KPIs, Gantt timeline, AI risk alerts, site activity)
- Expense & Budget Tracking (category charts, live budget updates)
- Material Inventory Management (stock, in-transit deliveries, low-stock alerts)
- Worker Management (attendance, daily wage bill)
- Daily Logs with photos (field updates)
- Schedule / Gantt phase timelines
- Client Portal (owners follow progress + photo updates)
- Weather Intelligence (live site weather via Open-Meteo)

## AI Features
- AI Project Report Generator
- AI Expense Analyzer
- AI Budget Insights
- AI Document Summarizer
- AI Project Risk Alerts (prioritized High/Med/Low)

AI runs in demo mode on real app data; add `GEMINI_API_KEY` in Vercel environment variables to switch to live Gemini AI.

## Technologies
| Technology | Purpose |
|---|---|
| React / Next.js | Frontend + API routes |
| Tailwind CSS | UI design |
| Node.js (Next API) | Backend / AI proxy |
| MongoDB-ready data layer | Database (local demo store included) |
| Gemini API | AI features |
| Open-Meteo | Live weather |

## Run locally
```bash
npm install
npm run dev
```

## Design
Navy `#0b1f3a` + construction amber `#f59e0b`, Manrope + Inter. UI/UX research notes and design samples are in the project design folder.
