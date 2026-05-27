# LearnGerman Medical Edition — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a Next.js German medical language learning app for Anvi, mirroring the learntelugu architecture.

**Architecture:** Static Next.js app (App Router) with localStorage progress, JSON content files, Tailwind CSS 4. Six modules of 3 lessons each plus a 50-phrase survival kit. Same component patterns as `/Users/srmallip/projects/learntelugu`.

**Tech Stack:** Next.js 16, React 19, TypeScript 5, Tailwind CSS 4, Vitest

---

### Task 1: Scaffold project + config files
**Files:** package.json, next.config.ts, tsconfig.json, postcss.config.mjs, vitest.config.ts, vitest.setup.ts, app/globals.css

### Task 2: Types + lib utilities + tests
**Files:** types/index.ts, lib/progress.ts, lib/streak.ts, lib/unlock.ts, lib/phraseOfDay.ts, __tests__/lib/*.test.ts

### Task 3: Survival Kit JSON (50 phrases)
**Files:** data/survival-kit.json

### Task 4: Module JSON data — Modules 1–3
**Files:** data/modules/01-first-contact.json, 02-pain-and-body.json, 03-anamnese.json

### Task 5: Module JSON data — Modules 4–6
**Files:** data/modules/04-medications.json, 05-examination.json, 06-diagnosis.json

### Task 6: Core UI components
**Files:** components/Navbar.tsx, components/ModuleCard.tsx, components/ProgressBar.tsx, components/PhraseOfTheDay.tsx

### Task 7: Survival Kit Flashcard + lesson components
**Files:** components/survival-kit/Flashcard.tsx, components/lesson/SceneSetter.tsx, components/lesson/DialogueBubble.tsx, components/lesson/GrammarTip.tsx, components/lesson/AnswerChoices.tsx, components/lesson/FeedbackPanel.tsx, components/lesson/LessonPlayer.tsx

### Task 8: All pages
**Files:** app/layout.tsx, app/globals.css, app/page.tsx, app/HomeClient.tsx, app/survival-kit/page.tsx, app/module/[slug]/page.tsx, app/module/[slug]/ModuleOverviewClient.tsx, app/module/[slug]/[lessonId]/page.tsx
