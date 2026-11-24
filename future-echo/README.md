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

See `docs/architecture.md`.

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
npm run dev
```

Checks:

```bash
npm run build
npx tsc --noEmit
npx eslint src --max-warnings=0
```

Environment:

Copy `.env.example` to `.env.local`.

## Screenshots

Official screenshots are in `public/screenshots/`.

## Roadmap

- Extended time capsule return journey
- Richer promise tracking
- Expanded narrative branches