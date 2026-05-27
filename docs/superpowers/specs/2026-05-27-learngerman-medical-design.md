# LearnGerman (Medical Edition) — Design Spec
**Date:** 2026-05-27  
**Status:** Approved  
**Learner:** Anvi (3rd-year medical student, targeting Fachsprachprüfung in 18–24 months)

---

## Overview

A web-based German language learning app for medical students, modelled on the LearnTelugu project (`/Users/srmallip/projects/learntelugu`). Anvi is a complete beginner (A0) who needs German for patient conversations and the Fachsprachprüfung (FSP) — the German medical licensing language exam. She has 30–45 min/day and prefers app-based/gamified learning plus monthly speaking practice.

---

## Tech Stack

| Layer | Choice |
|-------|--------|
| Framework | Next.js (App Router) + TypeScript |
| Styling | Tailwind CSS 4 |
| Content | Static JSON files |
| Progress | Browser localStorage |
| Testing | Vitest + Testing Library |
| Hosting | Vercel (free tier) |

**Copy pattern directly from `/Users/srmallip/projects/learntelugu`** — same folder structure, same component patterns, same progress/lives/XP logic.

---

## Color Theme — Clinical Blue + German Gold

| Token | Hex | Usage |
|-------|-----|-------|
| `primary` | `#1E40AF` | Buttons, active states, links |
| `primary-dark` | `#1E3A8A` | Hover states |
| `accent` | `#F59E0B` | XP, streaks, highlights |
| `background` | `#F8FAFC` | Page background |
| `surface` | `#FFFFFF` | Cards |
| `success` | `#10B981` | Correct answers |
| `error` | `#EF4444` | Wrong answers |
| `text` | `#1E293B` | Body text |
| `text-muted` | `#64748B` | Secondary text |

---

## Content Architecture

### Survival Kit — 50 Essential Medical Phrases

Categories:
- **greetings** (10): Introductions, formal address, farewells
- **numbers** (10): Pain scale 1–10, ages, dosage counts
- **polite** (10): Bitte, Danke, Entschuldigung, verstehen
- **emergency** (10): Urgent phrases, calling for help
- **body** (10): Core body parts

Each phrase:
```typescript
{
  id: string,
  german: string,       // "Wie kann ich Ihnen helfen?"
  pronunciation: string, // "vee kann ikh EE-nen HEL-fen"
  english: string,       // "How can I help you?"
  category: string,
  tip?: string           // optional grammar/cultural tip
}
```

### 6 Modules × 3 Lessons Each

| # | Slug | Title | Emoji | Phase | Theme Color |
|---|------|-------|-------|-------|-------------|
| 1 | `first-contact` | Erster Kontakt | 👋 | Phase 1 | Blue |
| 2 | `pain-and-body` | Schmerz & Körper | 🩺 | Phase 1 | Teal |
| 3 | `anamnese` | Anamnese | 📋 | Phase 2 | Indigo |
| 4 | `medications` | Medikamente | 💊 | Phase 2 | Purple |
| 5 | `examination` | Untersuchung | 🔬 | Phase 3 | Cyan |
| 6 | `diagnosis` | Diagnose & Entlassung | 📄 | Phase 3 | Slate |

#### Module 1 — Erster Kontakt (First Contact)
- Lesson 1: Greeting & introducing yourself as a doctor
- Lesson 2: Formal Sie vs informal du — always Sie with patients
- Lesson 3: Asking the opening question, listening to chief complaint

#### Module 2 — Schmerz & Körper (Pain & Body)
- Lesson 1: Body parts (Kopf, Brust, Bauch, Rücken, Arm, Bein)
- Lesson 2: Describing pain (dull/sharp/burning/constant/intermittent)
- Lesson 3: Pain scale conversation (1–10 scale, duration, location)

#### Module 3 — Anamnese (Patient History)
- Lesson 1: Chief complaint + onset ("Seit wann haben Sie...?")
- Lesson 2: Past medical history, medications, allergies
- Lesson 3: Family history, social history, lifestyle

#### Module 4 — Medikamente (Medications)
- Lesson 1: Asking about current medications
- Lesson 2: Explaining dosage ("zweimal täglich nach dem Essen")
- Lesson 3: Allergy check and side-effect warnings

#### Module 5 — Untersuchung (Examination)
- Lesson 1: Asking patient to undress/prepare ("Bitte legen Sie sich hin")
- Lesson 2: Giving examination instructions (breathe in/out, say Ah)
- Lesson 3: Describing examination findings to the patient

#### Module 6 — Diagnose & Entlassung (Diagnosis & Discharge)
- Lesson 1: Explaining a diagnosis in simple patient-friendly language
- Lesson 2: Consent conversation (Aufklärungsgespräch)
- Lesson 3: Discharge instructions and follow-up

### Patient Characters (recurring across modules)

| Character | Description | Used in |
|-----------|-------------|---------|
| Herr Müller | 67, retired teacher, chest pain | Modules 1, 2, 3 |
| Frau Schmidt | 34, office worker, headache/stress | Modules 3, 4 |
| Kind Jonas | 8, schoolboy (with mother), fever | Modules 2, 4 |
| Herr Yilmaz | 52, construction worker, back injury | Modules 2, 5 |
| Frau Weber | 78, pensioner, chronic medications | Modules 4, 6 |
| Herr Bauer | 45, manager, pre-op consent | Modules 5, 6 |

---

## Component Architecture

Mirrors learntelugu exactly. File-for-file mapping:

```
app/
  page.tsx                    # Home — modules grid + survival kit CTA
  layout.tsx                  # Root layout with Navbar
  HomeClient.tsx              # Client: progress display
  survival-kit/
    page.tsx                  # Survival kit phrase review
  module/[slug]/[lessonId]/
    page.tsx                  # Dynamic lesson page

components/
  Navbar.tsx                  # Logo + XP + streak + lives display
  ModuleCard.tsx              # Module tile with lock/progress
  ProgressBar.tsx             # Reusable progress bar
  PhraseOfTheDay.tsx          # Daily German medical phrase
  lesson/
    LessonPlayer.tsx          # Main lesson orchestrator
    DialogueBubble.tsx        # Speaker + German + pronunciation + English
    AnswerChoices.tsx         # 3-option multiple choice
    FeedbackPanel.tsx         # Correct/wrong/out-of-lives feedback
    SceneSetter.tsx           # Hospital scene context display
    GrammarTip.tsx            # NEW: grammar/cultural tip callout (blue card)
    CognateHighlight.tsx      # NEW: highlights English cognates in feedback

data/
  survival-kit.json           # 50 medical phrases
  modules/
    01-first-contact.json
    02-pain-and-body.json
    03-anamnese.json
    04-medications.json
    05-examination.json
    06-diagnosis.json

lib/
  progress.ts                 # localStorage read/write
  streak.ts                   # Daily streak logic
  unlock.ts                   # 60% gate for module unlock
  phraseOfDay.ts              # Daily phrase rotation

types/
  index.ts                    # All shared TypeScript types
```

### Two New Components (vs learntelugu)

**GrammarTip.tsx** — shown in feedback after correct answers:
```
💡 Grammar Tip
"Always use 'Sie' (formal) with patients — never 'du'
 unless the patient explicitly asks."
```

**CognateHighlight.tsx** — shown in feedback vocab section:
```
📖 Symptom = Symptom (same word!)
   Diagnose = Diagnosis
   Medikament = Medication
```
Leverages Anvi's English fluency to fast-track medical vocabulary recognition.

---

## Gamification (identical to learntelugu)

| System | Rules |
|--------|-------|
| **Lives** | 3 hearts; wrong answer costs 1; regenerates every 30 min |
| **XP** | +10 per correct answer; +50 lesson completion bonus |
| **Streak** | Daily active learning streak |
| **Unlock** | Must complete 50% Survival Kit to unlock Module 1; 60% of each module to unlock next |

---

## TypeScript Types

```typescript
// Phrase (Survival Kit)
type Phrase = {
  id: string
  german: string
  pronunciation: string
  english: string
  category: 'greetings' | 'numbers' | 'polite' | 'emergency' | 'body'
  tip?: string
}

// Lesson step types
type DialogueStep = {
  type: 'dialogue'
  speaker: 'doctor' | 'patient'
  german: string
  pronunciation: string
  english: string
}

type ChoiceStep = {
  type: 'choice'
  prompt: string
  choices: Choice[]
  grammarTip?: string
}

type Choice = {
  german: string
  english: string
  correct: boolean
  hint?: string
  cognates?: string[]  // NEW: English cognates to highlight
}

// Lesson & Module
type Lesson = {
  id: string
  title: string
  scene: string         // e.g. "Room 12, Herr Müller, 67, chest pain"
  sceneEmoji: string
  steps: (DialogueStep | ChoiceStep)[]
}

type Module = {
  slug: string
  title: string
  germanTitle: string
  emoji: string
  color: string
  phase: 1 | 2 | 3
  lessons: Lesson[]
}

// Progress
type AppProgress = {
  survivalKit: Record<string, { gotIt: boolean; nextReview: number }>
  modules: Record<string, { lessons: Record<string, { completed: boolean; xp: number }> }>
  xp: number
  streak: { count: number; lastActiveDate: string }
  lives: { count: number; lastRegenTime: number }
}
```

---

## Home Page Layout

```
┌─────────────────────────────────────────────────────┐
│  🇩🇪 LearnGerman  [❤️❤️❤️] [⚡ 240 XP] [🔥 7]      │
├─────────────────────────────────────────────────────┤
│                                                     │
│  Guten Tag, Anvi! 👩‍⚕️                               │
│  "Your patients are waiting — let's practice"       │
│                                                     │
│  [🩺 Continue Learning]  [📚 Survival Kit]          │
│                                                     │
│  📖 Phrase of the Day                               │
│  "Wo genau tut es weh?" — Where exactly does it hurt│
├─────────────────────────────────────────────────────┤
│  Phase 1 — Foundation                               │
│  [👋 Erster Kontakt ████░ 67%]  [🩺 Schmerz 🔒]    │
│                                                     │
│  Phase 2 — Patient History                          │
│  [📋 Anamnese 🔒]  [💊 Medikamente 🔒]              │
│                                                     │
│  Phase 3 — Clinical                                 │
│  [🔬 Untersuchung 🔒]  [📄 Diagnose 🔒]             │
└─────────────────────────────────────────────────────┘
```

---

## Build Sequence

1. Scaffold Next.js project (copy learntelugu config)
2. Set up types (`types/index.ts`)
3. Set up progress lib (`lib/progress.ts`, `lib/streak.ts`, `lib/unlock.ts`)
4. Write all JSON content (survival-kit + 6 modules × 3 lessons)
5. Build core components (Navbar, ModuleCard, ProgressBar, PhraseOfTheDay)
6. Build lesson components (LessonPlayer, DialogueBubble, AnswerChoices, FeedbackPanel, SceneSetter, GrammarTip, CognateHighlight)
7. Build pages (home, survival-kit, module/[slug]/[lessonId])
8. Wire progress tracking end-to-end
9. Style with clinical blue/gold theme
10. Test + deploy to Vercel
