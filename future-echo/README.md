# Future Echo

Meet the person you're becoming.

Future Echo is an AI-powered narrative experience that helps people build a stronger relationship with their future selves through immersive storytelling and personalized reflection.

## Project Overview

Future Echo transforms future planning from goal-setting into a conversation. Users reflect on dreams and fears, explore possible futures, meet a future version of themselves, receive a personalized letter, and leave with a commitment they choose to keep alive.

## Problem

Most people plan goals for the future but never build a relationship with their future self. Future Echo closes that gap.

## Solution

Through AI-driven personalization, users explore possible futures, meet a future version of themselves, receive a personalized letter, and leave with a commitment they choose to keep alive.

## Features

- Observatory
- Identity Reflection
- Fracture
- The Echo
- Personalized Letter
- Promise System
- Time Capsule

## Architecture

See [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) and the repo-root [`STATUS.md`](../STATUS.md) for current status versus the build plan.

## Tech Stack

- Next.js
- TypeScript
- Tailwind CSS
- Zustand
- GSAP
- Framer Motion
- Three.js / React Three Fiber
- Howler
- Deterministic narrative engines

## Setup

```bash
npm install
cp .env.example .env.local   # optional; see below
npm run dev
```

Optional: set `NEXT_PUBLIC_DEMO_MODE=true` in `.env.local` to seed a sample profile on first load (handy for demos). No API keys are needed — generation runs on deterministic in-repo engines in `src/modules/`.

Checks:

```bash
npm run typecheck   # next typegen + tsc --noEmit (typegen first: layout.tsx uses generated route types)
npm run lint
npm run build
```

## Screenshots

Official screenshots are in `public/screenshots/`.

## Roadmap

- Extended time capsule return journey
- Richer promise tracking
- Expanded narrative branches