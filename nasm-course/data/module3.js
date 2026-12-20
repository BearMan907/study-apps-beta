// NASM CPT 7th Edition — Module 3: The OPT Model
// Covers: Periodization, All 5 Phases, Programming Variables, Exercise Selection

window.NASM_MODULE_3 = {
  id: "opt-model",
  number: 3,
  title: "The OPT Model",
  examWeight: "Chapters 13–20 (~21% of exam — highest weight)",

  topics: [

    // ============================================================
    // TOPIC 1: OPT Overview & Periodization
    // ============================================================
    {
      id: "opt-overview",
      title: "OPT Model Overview & Periodization",
      content: `## The OPT Model: Optimum Performance Training

The **OPT Model** is NASM's proprietary periodization framework and the foundational system that distinguishes NASM from other certifications. Every program design decision flows from this model. It is the highest-tested topic on the NASM CPT exam.

---

## What Is Periodization?

**Periodization** is the systematic, scientific manipulation of training variables (volume, intensity, rest, exercise selection) over time to:
- Optimize performance adaptations
- Prevent overtraining
- Minimize injury risk
- Ensure progressive overload

NASM's OPT model organizes these manipulations into **5 phases** across **3 levels**.

---

## The Three Levels

| Level | Phases | Focus |
|---|---|---|
| **Stabilization** | Phase 1 | Joint stability, proprioception, movement quality |
| **Strength** | Phases 2, 3 | Hypertrophy, maximal strength, muscular endurance |
| **Power** | Phases 4, 5 | Rate of force development, explosive performance |

---

## The Five Phases At a Glance

<div class="exam-strategy"><strong>Most-Tested Framework:</strong> Memorize sets, reps, intensity (%1RM), tempo, and rest for ALL 5 phases. The exam will give you a training scenario and ask which phase it describes, or give you a phase and ask for its variables.</div>

| Phase | Name | Sets | Reps | % 1RM | Tempo | Rest |
|---|---|---|---|---|---|---|
| **1** | Stabilization Endurance | 1–3 | 12–20 | 50–70% | 4-2-1 | 0–90 sec |
| **2** | Strength Endurance | 2–4 | 8–12 / 12–15 | 70–80% | 2-0-2 | 0–90 sec |
| **3** | Muscular Development (Hypertrophy) | 3–5 | 6–12 | 75–85% | 2-0-2 | 0–60 sec |
| **4** | Maximal Strength | 4–6 | 1–5 | 85–100% | Explosive | 3–5 min |
| **5** | Power | 3–6 | 1–10 | 30–45% (power) / 85–100% | As fast as possible | 3–5 min |

---

## OPT Model Diagram

<div style="text-align:center;margin:20px 0;">
  <img src="img/opt-model.svg" alt="NASM OPT Model — 5 Phase Periodization" style="max-width:100%;border-radius:8px;border:1px solid var(--gray-light);">
</div>

---

## Key Periodization Principles

### Progressive Overload
Training stimulus must continually increase to drive adaptation. NASM uses the **2-for-2 rule**: if a client can perform 2 more reps than prescribed on 2 consecutive sessions, increase load by 5–10%.

### Specificity (SAID Principle)
**Specific Adaptation to Imposed Demands** — the body adapts specifically to the stress placed on it. This is why Phase 1 uses unstable surfaces (specificity for balance) while Phase 4 uses heavy loads (specificity for strength).

### Variation
Training stimulus must be varied to avoid adaptation plateaus. This is why phases are rotated rather than indefinitely repeated.

### Overreaching vs. Overtraining
- **Overreaching:** Short-term excessive training — performance drop that recovers within days/weeks
- **Overtraining Syndrome (OTS):** Prolonged overreaching — chronic performance decline, mood disturbance, hormonal dysregulation — takes weeks to months to recover

---

## Mesocycle and Microcycle Structure

| Term | Definition | Duration |
|---|---|---|
| **Macrocycle** | Full training plan (annual or seasonal) | 3–12 months |
| **Mesocycle** | Block of training with consistent variables | 4–6 weeks |
| **Microcycle** | Single week of training | 1 week |

NASM recommends spending **4 weeks** in each phase before progressing (less for highly trained athletes, more for deconditioned populations).

---

## Who Starts Where?

| Client Type | Starting Phase |
|---|---|
| Deconditioned, beginner, post-rehab | Phase 1 — always |
| Recreational exerciser with good movement quality | Phase 1 or 2 |
| Active individual with consistent training history | Phase 2–3 |
| Athlete seeking power development | Must complete Phases 1–4 first |

<div class="exam-strategy"><strong>Rule:</strong> ALL new clients start in Phase 1, regardless of fitness level. Even an experienced athlete returning from injury or starting with a new trainer begins with Phase 1 to establish movement quality and the trainer-client relationship.</div>
`,
      media: [
        { type: "image", src: "img/opt-model.svg", alt: "NASM OPT Model Phases 1–5" }
      ]
    },

    // ============================================================
    // TOPIC 2: Phase 1 — Stabilization Endurance
    // ============================================================
    {
      id: "phase1-stabilization",
      title: "Phase 1 — Stabilization Endurance",
      media: [
        { type: "youtube", id: "jhEGLti85xI", title: "OPT Phase 1 Stabilization Training (Axiom Fitness)", placement: "bottom" }
      ],
      content: `## Phase 1: Stabilization Endurance

Phase 1 is the foundation of all NASM programming. Without joint stability and proprioception, higher-intensity training breaks down and injury risk increases.

---

## Phase 1 Training Variables

| Variable | Value |
|---|---|
| **Sets** | 1–3 |
| **Reps** | 12–20 |
| **Intensity** | 50–70% 1RM |
| **Tempo** | 4-2-1 (slow and controlled) |
| **Rest** | 0–90 seconds |
| **Training days/week** | 2–4 days |
| **Duration** | 4 weeks minimum |

### Tempo Explained: 4-2-1
- **4** = eccentric phase (lowering) — slow to maximize time under tension and proprioception
- **2** = isometric hold at end range — challenges stability
- **1** = concentric phase (lifting) — controlled

---

## Goals of Phase 1

1. **Improve proprioception** — the body's ability to sense joint position and movement (feedback from muscle spindles, GTO, mechanoreceptors)
2. **Develop joint stability** — especially in the ankle, knee, and lumbo-pelvic-hip complex
3. **Improve movement quality** — address postural distortions identified in assessments
4. **Establish neuromuscular efficiency** — train the nervous system, not just the muscles
5. **Prepare the body** for the higher loads and velocities in later phases

---

## Program Format: Circuit or Straight Sets

**Circuit Training** (preferred in Phase 1):
- 1 set per exercise before moving to the next
- Keeps rest low, improves endurance, maintains training density
- Suitable for deconditioned clients

**Straight Sets:**
- Multiple sets of one exercise before moving on
- Can be used for small muscle groups or when circuit logistics are impractical

---

## Exercise Selection Principles for Phase 1

Phase 1 exercises emphasize **proprioceptive challenge** — unstable surfaces, single-leg stances, and slow tempos that demand high neural drive.

### Core & Stabilization Exercises
- Floor bridges (glute activation)
- Dead bug (TVA stabilization)
- Bird dog (multiplanar core stability)
- Plank progressions

### Lower Body
- Bodyweight squats advancing to single-leg squats
- Multiplanar lunges (sagittal, frontal, transverse)
- Step-ups with balance holds

### Upper Body
- Cable rows (single-arm)
- Push-ups on unstable surface (BOSU, stability ball)
- Dumbbell shoulder press (single-arm, standing)

---

## Corrective Strategy Integration

Phase 1 is when corrective exercise from OHSA findings is most directly applied:

1. **SMR** (foam roll overactive muscles) — used in warm-up
2. **Static stretch** overactive muscles — warm-up
3. **Isolated activation** of underactive muscles — within the workout
4. **Integration** movements — the Phase 1 exercises themselves

---

## Key Phase 1 Concepts

**Autogenic Inhibition:** When a Golgi tendon organ (GTO) fires, it inhibits the muscle it is monitoring, allowing relaxation. Foam rolling exploits this mechanism.

**Reciprocal Inhibition:** When an agonist contracts, the antagonist is neurally inhibited. Tight hip flexors chronically inhibit the glutes (LCS pattern). Phase 1 corrective exercise breaks this cycle.

**Neuromuscular Efficiency:** The ability of the neuromuscular system to recruit the right muscles, at the right time, with the right force. Phase 1 trains this quality more than any other phase.

<div class="exam-strategy"><strong>Exam Focus:</strong> Know the Phase 1 variables cold. The exam loves: "Which training tempo is characteristic of Phase 1?" (4-2-1). "Phase 1 rest periods are ___?" (0–90 sec). "What is the primary goal of Phase 1?" (proprioception/joint stability). "Who always starts in Phase 1?" (all new/deconditioned clients).</div>

<div class="trainer-corner"><strong>Trainer's Corner:</strong> The slow tempo of Phase 1 (4-2-1) will feel painfully slow to athletic clients. Embrace it — explain that the 4-second lowering phase is where neuromuscular adaptation happens, not the part where they lift the weight. A Phase 1 squat with perfect bracing, neutral spine, and knee-over-toe tracking does more for long-term performance than a fast, sloppy squat with double the weight. Slowing down exposes weaknesses that would otherwise be hidden and compensated.</div>
`
    },

    // ============================================================
    // TOPIC 3: Phases 2 & 3 — Strength Level
    // ============================================================
    {
      id: "phases2-3-strength",
      title: "Phases 2 & 3 — Strength Level",
      media: [
        { type: "youtube", id: "1QVAd7OtdjM", title: "OPT Phase 3 Muscular Development (Axiom Fitness)", placement: "bottom" }
      ],
      content: `## Phases 2 & 3: The Strength Level

The Strength Level builds on Phase 1's foundation with heavier loads, increased volume, and progressively more challenging stimuli for muscular hypertrophy and maximal strength.

---

## Phase 2: Strength Endurance

Phase 2 bridges stabilization and pure strength training through a unique **superset format** that trains both simultaneously.

### Phase 2 Training Variables

| Variable | Value |
|---|---|
| **Sets** | 2–4 |
| **Reps** | 8–12 (strength exercise) / 12–15 (stabilization exercise) |
| **Intensity** | 70–80% 1RM |
| **Tempo** | 2-0-2 |
| **Rest** | 0–90 seconds between supersets |

### The Phase 2 Superset Format

Phase 2 uses a **strength + stabilization superset**:

1. **Exercise 1:** Compound strength movement (e.g., dumbbell chest press) — 8–12 reps at 70–80% 1RM
2. **Exercise 2 (immediately after):** Stabilization exercise for same muscle (e.g., push-up on BOSU) — 12–15 reps, bodyweight

**Why:** The fatigued muscle must now perform a neuromuscular stabilization challenge. This creates simultaneous strength and proprioceptive development.

**Examples:**
- Barbell squat → Ball squat (stability ball against wall)
- Cable row → TRX row (unstable)
- Chest press → Push-up with reach

---

## Phase 3: Muscular Development (Hypertrophy)

Phase 3 maximizes muscle cross-sectional area through high volume, moderate intensity, and short rest periods that maximize metabolic stress.

### Phase 3 Training Variables

| Variable | Value |
|---|---|
| **Sets** | 3–5 |
| **Reps** | 6–12 |
| **Intensity** | 75–85% 1RM |
| **Tempo** | 2-0-2 |
| **Rest** | 0–60 seconds |
| **Volume** | Highest of all phases |

### Mechanisms of Hypertrophy

NASM identifies three primary drivers:
1. **Mechanical tension** — force production against load (heavy weight)
2. **Metabolic stress** — lactate, hydrogen ions, growth factors from short rest and high volume
3. **Muscle damage** — microtrauma during eccentric loading triggers repair and remodeling

### Exercise Selection for Phase 3
- **Straight sets** (not supersets like Phase 2)
- Multiple exercises per muscle group
- Compound movements plus isolation work
- Example chest workout: Barbell bench press 4x10, Dumbbell incline press 3x10, Cable fly 3x12, Dips 3xAMRAP

---

## Strength Level Comparison

| Factor | Phase 2 | Phase 3 |
|---|---|---|
| Primary goal | Strength endurance | Hypertrophy |
| Format | Strength + stabilization superset | Straight sets |
| Reps | 8–12 + 12–15 stabilization | 6–12 |
| %1RM | 70–80% | 75–85% |
| Rest | 0–90 sec | 0–60 sec |
| Volume | Moderate | High |

---

## Tempo in Strength Phases: 2-0-2

Phases 2 and 3 both use **2-0-2 tempo:**
- **2** = eccentric (lowering) — still slow enough to build time under tension
- **0** = no isometric pause at bottom
- **2** = concentric (lifting) — controlled but not maximal velocity

<div class="exam-strategy"><strong>Key Distinctions to Memorize:</strong>
- Phase 2 ONLY uses the strength+stabilization superset — this is its defining characteristic
- Phase 3 uses STRAIGHT SETS — no supersets in Phase 3
- Phase 3 rest is SHORTER (0–60 sec) than Phase 2 (0–90 sec) despite being heavier — this maximizes metabolic stress for hypertrophy
- Phase 3 has the HIGHEST VOLUME of all 5 phases</div>
`
    },

    // ============================================================
    // TOPIC 4: Phases 4 & 5 — Power Level
    // ============================================================
    {
      id: "phases4-5-power",
      title: "Phases 4 & 5 — Power Level",
      media: [
        { type: "youtube", id: "OUE9YQwVLoI", title: "OPT Phase 4 Maximal Strength Training (Axiom Fitness)", placement: "bottom" }
      ],
      content: `## Phases 4 & 5: The Power Level

Power = Force x Velocity. The Power Level develops the ability to generate maximum force in minimum time — the hallmark of athletic performance.

---

## Phase 4: Maximal Strength

Phase 4 builds the force component of power by maximizing neural drive and motor unit recruitment at near-maximal loads.

### Phase 4 Training Variables

| Variable | Value |
|---|---|
| **Sets** | 4–6 |
| **Reps** | 1–5 |
| **Intensity** | 85–100% 1RM |
| **Tempo** | As explosive as possible (intent matters) |
| **Rest** | 3–5 minutes |
| **Energy system** | Phosphagen (ATP-PC) |

### Why Long Rest in Phase 4?

At 85–100% 1RM, the body uses the **phosphagen energy system** (ATP-PC). This system replenishes fully in **3–5 minutes**. Attempting a heavy set with incomplete ATP-PC recovery = reduced force output and compromised form = injury.

**Short rest periods are for endurance phases. Long rest is for strength/power phases.**

### Neural Adaptations in Phase 4
Phase 4 creates primarily **neural** (not structural) adaptations:
- Increased motor unit recruitment
- Improved rate coding (firing frequency)
- Enhanced intermuscular coordination
- These changes happen quickly (within 2–4 weeks) and set up the rate of force development gains in Phase 5

---

## Phase 5: Power

Phase 5 trains the velocity component of power by combining near-maximal loads with explosive, plyometric exercises.

### Phase 5 Training Variables

| Variable | Value |
|---|---|
| **Sets** | 3–6 |
| **Reps** | 1–10 |
| **Intensity** | 30–45% 1RM (power exercises) / 85–100% (strength exercises) |
| **Tempo** | As fast as possible (AFAP) |
| **Rest** | 3–5 minutes |

### The Phase 5 Superset Format

Phase 5 uses a **strength + power superset** (contrast training):

1. **Exercise 1:** Heavy strength movement (85–100% 1RM) — 1–5 reps
2. **Exercise 2 (immediately after):** Explosive power movement at 30–45% 1RM or bodyweight — 3–10 reps AFAP

**Examples:**
- Heavy back squat → Jump squat (30% 1RM or bodyweight)
- Deadlift → Broad jump / Box jump
- Bench press → Medicine ball chest pass (explosive)
- Weighted pull-up → Medicine ball slams

**Why this works:** Post-activation potentiation (PAP) — the nervous system is potentiated from the heavy lift, increasing rate of force development in the subsequent explosive exercise.

---

## Phases 1–5 Complete Comparison

| Variable | Ph 1 | Ph 2 | Ph 3 | Ph 4 | Ph 5 |
|---|---|---|---|---|---|
| Sets | 1–3 | 2–4 | 3–5 | 4–6 | 3–6 |
| Reps | 12–20 | 8–12 | 6–12 | 1–5 | 1–10 |
| %1RM | 50–70% | 70–80% | 75–85% | 85–100% | 30–45%/85–100% |
| Tempo | 4-2-1 | 2-0-2 | 2-0-2 | Explosive | AFAP |
| Rest | 0–90 sec | 0–90 sec | 0–60 sec | 3–5 min | 3–5 min |
| Format | Circuit/straight | Strength+Stab SS | Straight sets | Straight sets | Strength+Power SS |

---

## Progression Through the OPT Model

The model is **undulating** — clients do not simply move in a straight line from Phase 1 to 5 and stop. Instead:

- After completing Phase 5, clients may return to Phase 1 for active recovery
- A typical annual plan might cycle: Ph1 → Ph2 → Ph3 → Ph1 (recovery) → Ph2 → Ph4 → Ph5
- Phase 1 is used as **active rest** between mesocycles even for advanced athletes

<div class="exam-strategy"><strong>Power Level Critical Points:</strong>
1. Phase 5 uses BOTH heavy loads (85–100%) AND light explosive loads (30–45%) in the same session
2. The defining difference between Phase 4 and Phase 5: Phase 4 = strength only (straight sets); Phase 5 = strength + power superset
3. Both Phase 4 and Phase 5 require 3–5 minute rest — this is the phosphagen system recovery requirement
4. Phase 3 has the HIGHEST volume; Phase 4 has the HIGHEST intensity</div>

<div class="trainer-corner"><strong>Trainer's Corner:</strong> Very few of your general population clients will ever reach Phases 4 and 5 — and that's okay. Most people training for health, aesthetics, or to feel better will spend their entire fitness journey cycling between Phases 1, 2, and 3. But if you ever work with an athlete, a competitive lifter, or a client who wants to maximize their potential, this is where the OPT model really shines. Know Phase 4 and 5 cold for the exam — and remember that Phase 1 always comes back as active rest between intense mesocycles, even for elite athletes.</div>
`
    }
  ],

  // ============================================================
  // ALL QUESTIONS — linked by topic: "topic-id"
  // ============================================================
  questions: [

    // ---- OPT Overview ----
    {
      id: "opt-q1",
      topic: "opt-overview",
      stem: "What does 'OPT' stand for in the NASM OPT Model?",
      options: [
        "A) Optimal Progression Training",
        "B) Optimum Performance Training",
        "C) Overload Periodization Training",
        "D) Outcome-Based Performance Training"
      ],
      correctIndex: 1,
      explanation: "OPT stands for Optimum Performance Training. It is NASM's systematic periodization model that progresses clients from stabilization through strength to power across 5 phases."
    },
    {
      id: "opt-q2",
      topic: "opt-overview",
      stem: "The NASM OPT Model is organized into how many phases across how many levels?",
      options: [
        "A) 3 phases across 2 levels",
        "B) 6 phases across 3 levels",
        "C) 5 phases across 3 levels",
        "D) 4 phases across 2 levels"
      ],
      correctIndex: 2,
      explanation: "The OPT Model has 5 phases organized across 3 levels: Stabilization (Phase 1), Strength (Phases 2–3), and Power (Phases 4–5)."
    },
    {
      id: "opt-q3",
      topic: "opt-overview",
      stem: "A new client is a former college athlete who has been sedentary for 3 years. In which OPT phase should they begin?",
      options: [
        "A) Phase 3 — Hypertrophy, based on their athletic history",
        "B) Phase 2 — Strength Endurance, since they have a movement background",
        "C) Phase 1 — Stabilization Endurance, because all new clients begin here",
        "D) Phase 4 — Maximal Strength, to quickly rebuild lost strength"
      ],
      correctIndex: 2,
      explanation: "ALL new clients begin in Phase 1 regardless of prior fitness history. Three years of inactivity has altered motor patterns and neural efficiency. Phase 1 re-establishes movement quality and identifies current compensations."
    },
    {
      id: "opt-q4",
      topic: "opt-overview",
      stem: "The SAID principle states that:",
      options: [
        "A) Training volume must increase weekly to prevent adaptation plateaus",
        "B) The body adapts specifically to the type of stress imposed on it",
        "C) All clients should start with stabilization training before strength",
        "D) Strength is built before power in all periodized programs"
      ],
      correctIndex: 1,
      explanation: "SAID = Specific Adaptation to Imposed Demands. The body makes specific adaptations to the specific stresses placed on it. Training with unstable surfaces builds proprioception; heavy lifting builds strength; explosive training builds power."
    },
    {
      id: "opt-q5",
      topic: "opt-overview",
      stem: "Which OPT phase has the HIGHEST training volume?",
      options: [
        "A) Phase 1",
        "B) Phase 3",
        "C) Phase 4",
        "D) Phase 5"
      ],
      correctIndex: 1,
      explanation: "Phase 3 (Muscular Development/Hypertrophy) has the highest training volume — 3–5 sets x 6–12 reps x multiple exercises per muscle group x 0–60 second rest. High volume combined with moderate intensity and short rest maximizes metabolic stress for hypertrophy."
    },
    {
      id: "opt-q6",
      topic: "opt-overview",
      stem: "The 2-for-2 rule in NASM programming means:",
      options: [
        "A) Train 2 days on, 2 days off for optimal recovery",
        "B) If a client can do 2 extra reps on 2 consecutive sessions, increase load by 5–10%",
        "C) Spend 2 weeks in each phase before advancing",
        "D) Perform 2 sets before attempting 2 more reps to assess readiness"
      ],
      correctIndex: 1,
      explanation: "The 2-for-2 rule: if a client successfully completes 2 or more reps beyond the prescribed rep range on 2 consecutive sessions, it's time to increase the load by approximately 5–10%. This ensures progressive overload is applied at the right time."
    },
    {
      id: "opt-q7",
      topic: "opt-overview",
      stem: "A training program that systematically manipulates volume, intensity, and exercise selection over time to optimize results is known as:",
      options: [
        "A) Progressive overload",
        "B) Undulating periodization",
        "C) Periodization",
        "D) Specificity training"
      ],
      correctIndex: 2,
      explanation: "Periodization is the planned, systematic variation of training variables (volume, intensity, rest, exercise selection) over time to optimize performance and prevent overtraining. The OPT model is NASM's periodization system."
    },
    {
      id: "opt-q8",
      topic: "opt-overview",
      stem: "A client has been consistently training for 8 months but complains of persistent fatigue, declining performance, and mood disturbances. This most likely indicates:",
      options: [
        "A) They need to increase training intensity",
        "B) Overtraining syndrome — requiring extended rest and program modification",
        "C) Normal adaptation — the client needs to push through",
        "D) They need more carbohydrate in their diet only"
      ],
      correctIndex: 1,
      explanation: "Persistent performance decline, fatigue, and mood disturbances after prolonged high training loads are classic signs of Overtraining Syndrome (OTS). This requires significant rest (weeks to months), not more training. Program periodization prevents OTS."
    },
    {
      id: "opt-q9",
      topic: "opt-overview",
      stem: "In NASM's OPT Model, which level directly PRECEDES the Power Level?",
      options: [
        "A) Stabilization Level",
        "B) Hypertrophy Level",
        "C) Strength Level",
        "D) Endurance Level"
      ],
      correctIndex: 2,
      explanation: "The three OPT levels in order are: Stabilization then Strength then Power. Phase 4 and 5 (Power Level) require the strength foundation built in Phases 2–3 (Strength Level), which builds on Phase 1 (Stabilization Level)."
    },
    {
      id: "opt-q10",
      topic: "opt-overview",
      stem: "Which of the following BEST describes the difference between a mesocycle and a microcycle?",
      options: [
        "A) A mesocycle is one workout; a microcycle is a full month",
        "B) A mesocycle is a block of training lasting 4–6 weeks; a microcycle is a single week",
        "C) A mesocycle covers Phase 1–5; a microcycle covers one phase",
        "D) These terms are interchangeable"
      ],
      correctIndex: 1,
      explanation: "In periodization: microcycle = one week of training, mesocycle = a block (typically 4–6 weeks, aligned with one OPT phase), macrocycle = the full annual plan. These terms define the time structure of periodized programming."
    },
    {
      id: "opt-q11",
      topic: "opt-overview",
      stem: "Which phase of the OPT Model is used as an active recovery phase between mesocycles, even for advanced athletes?",
      options: [
        "A) Phase 3",
        "B) Phase 2",
        "C) Phase 5",
        "D) Phase 1"
      ],
      correctIndex: 3,
      explanation: "Phase 1 serves as an active recovery phase between mesocycles. Even advanced athletes benefit from returning to Phase 1 to recover neurally and structurally, correct emerging movement compensations, and prepare for the next training block."
    },
    {
      id: "opt-q12",
      topic: "opt-overview",
      stem: "The primary energy system utilized during Phase 4 maximal strength training (85–100% 1RM) is:",
      options: [
        "A) Aerobic oxidative system",
        "B) Fast glycolytic system",
        "C) Phosphagen (ATP-PC) system",
        "D) Slow glycolytic system"
      ],
      correctIndex: 2,
      explanation: "Maximal strength efforts (less than 10 seconds) rely primarily on the phosphagen (ATP-PC) system. This system provides immediate energy but depletes rapidly. Its recovery requires 3–5 minutes, which is exactly why Phase 4 prescribes long rest periods."
    },

    // ---- Phase 1 ----
    {
      id: "p1-q1",
      topic: "phase1-stabilization",
      stem: "What are the prescribed training variables for Phase 1: Stabilization Endurance?",
      options: [
        "A) 3–5 sets, 6–12 reps, 75–85% 1RM, 2-0-2 tempo",
        "B) 1–3 sets, 12–20 reps, 50–70% 1RM, 4-2-1 tempo",
        "C) 2–4 sets, 8–12 reps, 70–80% 1RM, 2-0-2 tempo",
        "D) 4–6 sets, 1–5 reps, 85–100% 1RM, explosive tempo"
      ],
      correctIndex: 1,
      explanation: "Phase 1 variables: 1–3 sets, 12–20 reps, 50–70% 1RM, 4-2-1 tempo, 0–90 sec rest. The slow 4-2-1 tempo and light load emphasize proprioception and joint stability over force production."
    },
    {
      id: "p1-q2",
      topic: "phase1-stabilization",
      stem: "The 4-2-1 tempo used in Phase 1 means:",
      options: [
        "A) 4 seconds up (concentric), 2 seconds hold, 1 second down (eccentric)",
        "B) 4 seconds down (eccentric), 2 seconds hold at end range, 1 second up (concentric)",
        "C) 4 reps at speed 2, rest 1 second between reps",
        "D) 4 repetitions per set, 2 sets, 1 minute rest"
      ],
      correctIndex: 1,
      explanation: "In tempo notation, the order is always eccentric-isometric-concentric. 4-2-1 means: 4 seconds lowering (eccentric), 2 second hold at end range (isometric), 1 second lifting (concentric). This slow tempo challenges stability and proprioception."
    },
    {
      id: "p1-q3",
      topic: "phase1-stabilization",
      stem: "The PRIMARY goal of Phase 1 is to develop:",
      options: [
        "A) Maximum muscle hypertrophy",
        "B) Maximal strength and 1RM improvements",
        "C) Proprioception, neuromuscular efficiency, and joint stability",
        "D) Explosive power output and rate of force development"
      ],
      correctIndex: 2,
      explanation: "Phase 1's primary goals are proprioception (joint position sense), neuromuscular efficiency (right muscles firing at right times), and joint stability. Without this foundation, higher-intensity training produces compensatory movement and injury."
    },
    {
      id: "p1-q4",
      topic: "phase1-stabilization",
      stem: "Which exercise is most characteristic of Phase 1 training?",
      options: [
        "A) Barbell back squat with 85% 1RM for 3 reps",
        "B) Plyometric box jumps",
        "C) Single-leg squat with a 4-2-1 tempo",
        "D) Bench press superset with explosive push-ups"
      ],
      correctIndex: 2,
      explanation: "Phase 1 exercises feature proprioceptive challenge (single-leg stance), controlled tempo (4-2-1), and moderate intensity. A single-leg squat at 4-2-1 tempo is quintessential Phase 1 — it challenges balance, stability, and neuromuscular control simultaneously."
    },
    {
      id: "p1-q5",
      topic: "phase1-stabilization",
      stem: "Autogenic inhibition — the mechanism exploited by foam rolling — occurs when:",
      options: [
        "A) A muscle spindle detects rapid stretching and triggers a protective contraction",
        "B) A Golgi tendon organ fires and causes the monitored muscle to relax",
        "C) The antagonist muscle is inhibited when the agonist contracts",
        "D) Type II muscle fibers fatigue, allowing Type I fibers to take over"
      ],
      correctIndex: 1,
      explanation: "Autogenic inhibition: when the Golgi tendon organ (GTO) detects excessive tension, it inhibits (relaxes) the muscle. Foam rolling triggers this by applying sustained compressive force, causing the overactive muscle to release."
    },
    {
      id: "p1-q6",
      topic: "phase1-stabilization",
      stem: "Phase 1 rest periods of 0–90 seconds are prescribed primarily to:",
      options: [
        "A) Allow complete ATP-PC replenishment",
        "B) Maintain training density and develop muscular endurance",
        "C) Reduce the risk of cardiovascular stress",
        "D) Match the time needed for muscle spindle reset"
      ],
      correctIndex: 1,
      explanation: "Short rest in Phase 1 (0–90 sec) serves two purposes: it maintains training density (more work in less time, suitable for beginning clients) and keeps the body in an endurance energy system range — glycolytic and aerobic, not phosphagen."
    },
    {
      id: "p1-q7",
      topic: "phase1-stabilization",
      stem: "Reciprocal inhibition refers to:",
      options: [
        "A) The GTO relaxing a muscle in response to tension",
        "B) The neurological inhibition of an antagonist muscle when the agonist contracts",
        "C) A foam roller creating autogenic release in tight tissue",
        "D) The co-contraction of stabilizers during compound movements"
      ],
      correctIndex: 1,
      explanation: "Reciprocal inhibition: when an agonist contracts, the nervous system simultaneously inhibits the antagonist. Overactive hip flexors chronically inhibit the gluteus maximus (LCS pattern). Phase 1 corrective exercise breaks this inhibition."
    },
    {
      id: "p1-q8",
      topic: "phase1-stabilization",
      stem: "Which client population would remain in Phase 1 the LONGEST before progressing?",
      options: [
        "A) A 25-year-old recreational athlete",
        "B) A 68-year-old post-knee replacement client with balance deficits",
        "C) A 35-year-old consistent exerciser new to structured programming",
        "D) A 20-year-old college student beginning their first gym program"
      ],
      correctIndex: 1,
      explanation: "Older adults post-surgery with balance deficits have the greatest need for Phase 1's stability, proprioception, and movement quality work. They may remain in Phase 1 for 8–12+ weeks before safely progressing."
    },
    {
      id: "p1-q9",
      topic: "phase1-stabilization",
      stem: "The preferred training format for Phase 1 clients is:",
      options: [
        "A) Heavy straight sets (3–5 sets of 1 exercise before moving on)",
        "B) Circuit training (1 set per exercise before moving to next exercise)",
        "C) Superset pairing of strength + power exercises",
        "D) Drop sets to maximize time under tension"
      ],
      correctIndex: 1,
      explanation: "Circuit training is preferred in Phase 1 — moving from one exercise to the next with minimal rest keeps training density high, is time-efficient for beginners, and maintains the low rest periods (0–90 sec) prescribed in Phase 1."
    },
    {
      id: "p1-q10",
      topic: "phase1-stabilization",
      stem: "Which of the following is NOT a goal of Phase 1 Stabilization Endurance training?",
      options: [
        "A) Developing proprioception and joint stability",
        "B) Maximizing muscle hypertrophy through high-volume training",
        "C) Improving neuromuscular efficiency",
        "D) Addressing postural compensations identified during assessment"
      ],
      correctIndex: 1,
      explanation: "Maximizing hypertrophy is the goal of Phase 3 (Muscular Development), not Phase 1. Phase 1 focuses on stability, proprioception, movement quality, and neuromuscular efficiency at relatively light loads (50–70% 1RM)."
    },
    {
      id: "p1-q11",
      topic: "phase1-stabilization",
      stem: "A client completing Phase 1 successfully can perform all exercises with excellent form. Per NASM, how long should they spend in Phase 1 before progressing?",
      options: [
        "A) 2 weeks minimum",
        "B) 8 weeks minimum",
        "C) 4 weeks minimum",
        "D) 12 weeks minimum"
      ],
      correctIndex: 2,
      explanation: "NASM recommends spending at least 4 weeks in Phase 1 before progressing, even with excellent form. Structural and neural adaptations require time — connective tissue adaptation especially lags behind muscle adaptation."
    },
    {
      id: "p1-q12",
      topic: "phase1-stabilization",
      stem: "Phase 1 uses an intensity of 50–70% 1RM because:",
      options: [
        "A) Heavier loads would cause excessive fatigue for deconditioned clients",
        "B) Maximum force production is the goal of Phase 1",
        "C) This load range optimizes proprioceptive feedback while allowing volume accumulation",
        "D) It matches the ATP-PC energy system requirements"
      ],
      correctIndex: 2,
      explanation: "50–70% 1RM is light enough to allow high reps (12–20) and slow tempo (4-2-1) needed for proprioceptive training while still providing training stimulus. Heavier loads at this stage would compromise movement quality — the primary goal."
    },

    // ---- Phases 2–3 Strength ----
    {
      id: "p23-q1",
      topic: "phases2-3-strength",
      stem: "Which UNIQUE training format distinguishes Phase 2 from all other OPT phases?",
      options: [
        "A) Straight sets with heavy compound lifts",
        "B) Explosive plyometric exercises",
        "C) Strength + stabilization supersets",
        "D) Circuit training with bodyweight only"
      ],
      correctIndex: 2,
      explanation: "Phase 2's defining characteristic is the strength + stabilization superset: a strength exercise (8–12 reps at 70–80% 1RM) paired immediately with a stabilization exercise (12–15 reps, bodyweight) for the same muscle group."
    },
    {
      id: "p23-q2",
      topic: "phases2-3-strength",
      stem: "In a Phase 2 superset, a client performs a barbell squat for 10 reps at 75% 1RM. The NEXT exercise should be:",
      options: [
        "A) A barbell deadlift at the same intensity",
        "B) A single-leg squat on a BOSU ball for 12–15 reps (bodyweight)",
        "C) A plyometric jump squat",
        "D) A leg press at 80% 1RM"
      ],
      correctIndex: 1,
      explanation: "Phase 2 superset format: strength exercise (squat at 75% 1RM) immediately followed by a stabilization exercise for the same pattern (single-leg squat on unstable surface, bodyweight, 12–15 reps). No rest between the two exercises."
    },
    {
      id: "p23-q3",
      topic: "phases2-3-strength",
      stem: "Phase 3 training variables are: 3–5 sets, 6–12 reps, 75–85% 1RM, and rest periods of:",
      options: [
        "A) 3–5 minutes",
        "B) 0–90 seconds",
        "C) 0–60 seconds",
        "D) 2–3 minutes"
      ],
      correctIndex: 2,
      explanation: "Phase 3 (Hypertrophy) uses 0–60 second rest periods — shorter than Phase 2 (0–90 sec). Despite the heavier loads, the short rest maximizes metabolic stress (lactate accumulation, growth hormone release) which is a key driver of hypertrophy."
    },
    {
      id: "p23-q4",
      topic: "phases2-3-strength",
      stem: "The three primary mechanisms of hypertrophy that Phase 3 exploits are:",
      options: [
        "A) Increased HR, blood lactate, and VO2 max",
        "B) Mechanical tension, metabolic stress, and muscle damage",
        "C) Motor unit recruitment, rate coding, and intermuscular coordination",
        "D) Increased mitochondria, capillaries, and myoglobin content"
      ],
      correctIndex: 1,
      explanation: "Phase 3 hypertrophy is driven by: (1) mechanical tension from moderate-heavy loads (75–85% 1RM), (2) metabolic stress from short rest and high volume, and (3) muscle damage from eccentric loading that triggers repair and remodeling."
    },
    {
      id: "p23-q5",
      topic: "phases2-3-strength",
      stem: "Compared to Phase 2, Phase 3 has:",
      options: [
        "A) Shorter rest periods and higher volume",
        "B) Longer rest periods and lower volume",
        "C) The same rest periods but different tempos",
        "D) Lower %1RM and more sets"
      ],
      correctIndex: 0,
      explanation: "Phase 3 has shorter rest (0–60 sec vs. 0–90 sec) and higher volume (3–5 sets vs. 2–4 sets) than Phase 2. Phase 3 also uses straight sets (not supersets), slightly higher %1RM (75–85% vs. 70–80%), and is the highest volume phase in the entire OPT model."
    },
    {
      id: "p23-q6",
      topic: "phases2-3-strength",
      stem: "Why does Phase 2 use a strength + stabilization superset format?",
      options: [
        "A) To maximize caloric expenditure during the session",
        "B) To simultaneously develop strength and maintain the proprioceptive gains from Phase 1",
        "C) To allow the primary muscle to rest while the antagonist works",
        "D) To reduce joint stress from heavy loading"
      ],
      correctIndex: 1,
      explanation: "Phase 2's superset format develops strength (via the heavy exercise) while simultaneously maintaining and building on the proprioceptive/stability qualities developed in Phase 1 (via the stabilization exercise)."
    },
    {
      id: "p23-q7",
      topic: "phases2-3-strength",
      stem: "Phase 3 uses STRAIGHT SETS rather than supersets because:",
      options: [
        "A) Supersets are too fatiguing at Phase 3's heavy loads",
        "B) Straight sets allow maximal mechanical tension and volume per muscle group for hypertrophy",
        "C) Straight sets are easier for beginners to understand",
        "D) Superset format is reserved for Phase 5 only"
      ],
      correctIndex: 1,
      explanation: "Phase 3 uses straight sets because hypertrophy requires accumulated fatigue and maximal mechanical tension within a muscle group. Straight sets with short rest (0–60 sec) maximize metabolic stress and muscle damage — both key hypertrophy drivers."
    },
    {
      id: "p23-q8",
      topic: "phases2-3-strength",
      stem: "A client wants to maximize muscle size as a primary goal. According to NASM, the primary OPT phase for this is:",
      options: [
        "A) Phase 1",
        "B) Phase 2",
        "C) Phase 3",
        "D) Phase 4"
      ],
      correctIndex: 2,
      explanation: "Phase 3: Muscular Development (Hypertrophy) is explicitly designed to maximize muscle cross-sectional area. It features the highest volume (3–5 sets x 6–12 reps), moderate-heavy loads (75–85% 1RM), and short rest periods that create the metabolic environment most conducive to hypertrophy."
    },

    // ---- Phases 4–5 Power ----
    {
      id: "p45-q1",
      topic: "phases4-5-power",
      stem: "Phase 4 Maximal Strength uses 3–5 minute rest periods because:",
      options: [
        "A) Longer rest maximizes hypertrophy through metabolic stress",
        "B) The phosphagen (ATP-PC) system requires 3–5 minutes to fully replenish",
        "C) It allows time for muscle damage repair between sets",
        "D) Very heavy sets require cardiovascular recovery beyond 3 minutes"
      ],
      correctIndex: 1,
      explanation: "Maximal strength training (85–100% 1RM) depletes the phosphagen (ATP-PC) system. Full replenishment of phosphocreatine requires 3–5 minutes. Without complete recovery, subsequent sets produce less force, compromising both performance and safety."
    },
    {
      id: "p45-q2",
      topic: "phases4-5-power",
      stem: "The Phase 5 Power training format involves:",
      options: [
        "A) Light loads only (30–45% 1RM) performed as fast as possible",
        "B) Heavy straight sets at 85–100% 1RM with explosive intent",
        "C) A strength + power superset combining heavy loads with explosive movements",
        "D) Circuit training at moderate intensity for power-endurance"
      ],
      correctIndex: 2,
      explanation: "Phase 5 uses a strength + power superset: a heavy strength exercise (85–100% 1RM, 1–5 reps) paired immediately with an explosive power exercise (30–45% 1RM or bodyweight, performed as fast as possible). This contrast training creates post-activation potentiation."
    },
    {
      id: "p45-q3",
      topic: "phases4-5-power",
      stem: "Power is defined as:",
      options: [
        "A) The maximum force a muscle can produce in a single contraction",
        "B) Force multiplied by velocity (Force x Velocity)",
        "C) The ability to sustain force production over extended periods",
        "D) The rate at which ATP is replenished in the phosphagen system"
      ],
      correctIndex: 1,
      explanation: "Power = Force x Velocity. Phase 4 builds the force component (maximal strength). Phase 5 trains the velocity component through explosive exercises. The Phase 5 superset format combines both, producing maximal power output."
    },
    {
      id: "p45-q4",
      topic: "phases4-5-power",
      stem: "An example of a Phase 5 strength + power superset would be:",
      options: [
        "A) Barbell squat (75% 1RM, 8 reps) → single-leg squat on BOSU (12 reps)",
        "B) Barbell squat (90% 1RM, 3 reps) → jump squat (30% 1RM, 5 reps, as fast as possible)",
        "C) Dumbbell chest press (80% 1RM, 10 reps) → push-up on stability ball (15 reps)",
        "D) Leg press (85% 1RM, 5 reps) → seated leg extension (12 reps)"
      ],
      correctIndex: 1,
      explanation: "Phase 5 superset: strength exercise at 85–100% 1RM (barbell squat, 3 reps at 90%) immediately followed by an explosive power exercise at 30–45% 1RM (jump squat, 5 reps, as fast as possible). This contrast creates post-activation potentiation."
    },
    {
      id: "p45-q5",
      topic: "phases4-5-power",
      stem: "Primary adaptations from Phase 4 Maximal Strength training are:",
      options: [
        "A) Increased muscle cross-sectional area and fiber size",
        "B) Improved cardiovascular endurance and VO2 max",
        "C) Neural adaptations: increased motor unit recruitment, rate coding, and intermuscular coordination",
        "D) Enhanced glycolytic enzyme activity and lactate threshold"
      ],
      correctIndex: 2,
      explanation: "Phase 4 produces primarily neural adaptations: greater motor unit recruitment (more fibers activated), improved rate coding (faster firing frequency), and better intermuscular coordination. These neural gains directly set up the rate of force development improvements in Phase 5."
    },
    {
      id: "p45-q6",
      topic: "phases4-5-power",
      stem: "Which of the following accurately describes Phase 4 training variables?",
      options: [
        "A) 3–5 sets, 6–12 reps, 75–85% 1RM, 0–60 sec rest",
        "B) 4–6 sets, 1–5 reps, 85–100% 1RM, 3–5 min rest",
        "C) 2–4 sets, 8–12 reps, 70–80% 1RM, 0–90 sec rest",
        "D) 1–3 sets, 12–20 reps, 50–70% 1RM, 0–90 sec rest"
      ],
      correctIndex: 1,
      explanation: "Phase 4 Maximal Strength: 4–6 sets, 1–5 reps, 85–100% 1RM, 3–5 minute rest, explosive tempo. The high intensity (85–100% 1RM), low rep count, and long rest periods collectively distinguish Phase 4 from all other phases."
    },
    {
      id: "p45-q7",
      topic: "phases4-5-power",
      stem: "Post-activation potentiation (PAP), the mechanism behind Phase 5 supersets, refers to:",
      options: [
        "A) The fatigue response that limits power output in later sets",
        "B) The enhanced neural state following a heavy strength lift that increases power in the subsequent explosive movement",
        "C) The metabolic adaptation that increases muscle fiber size after heavy training",
        "D) The GTO-mediated relaxation response to foam rolling"
      ],
      correctIndex: 1,
      explanation: "Post-activation potentiation (PAP): after a heavy maximal-strength lift, the nervous system is in a potentiated state with greater motor unit recruitment and calcium availability. When an explosive exercise follows immediately, rate of force development is higher than without the preceding heavy lift."
    },
    {
      id: "p45-q8",
      topic: "phases4-5-power",
      stem: "Phase 5 power exercises use loads of 30–45% 1RM because:",
      options: [
        "A) Heavier loads cause fatigue that reduces explosive velocity",
        "B) This load range optimizes force-velocity relationship for peak power output",
        "C) Joint safety requires lighter loads for plyometric movements",
        "D) ATP-PC system can only support 30–45% 1RM explosive efforts"
      ],
      correctIndex: 1,
      explanation: "Peak power output (Force x Velocity) occurs at approximately 30–45% 1RM — not at maximal load (where velocity is minimal) nor at zero load (where force is minimal). This load range optimizes the force-velocity relationship for maximum power production."
    },
    {
      id: "p45-q9",
      topic: "phases4-5-power",
      stem: "Which client would be most appropriate for Phase 5 Power training?",
      options: [
        "A) A 65-year-old sedentary adult starting a fitness program",
        "B) A post-surgical client rebuilding joint stability",
        "C) An experienced athlete who has completed Phases 1–4 with good movement quality",
        "D) A client in their second week of training"
      ],
      correctIndex: 2,
      explanation: "Phase 5 requires the foundation established through Phases 1–4. The explosive loads and movement speeds in Phase 5 demand excellent movement quality (Phase 1), strength endurance (Phase 2), muscular development (Phase 3), and maximal strength (Phase 4)."
    },
    {
      id: "p45-q10",
      topic: "phases4-5-power",
      stem: "How do Phases 4 and 5 differ in their primary training format?",
      options: [
        "A) Phase 4 uses circuits; Phase 5 uses straight sets",
        "B) Phase 4 uses straight sets; Phase 5 uses strength + power supersets",
        "C) Phase 4 uses strength + stabilization supersets; Phase 5 uses straight sets",
        "D) Both phases use identical formats — only the load differs"
      ],
      correctIndex: 1,
      explanation: "Phase 4 uses straight sets (compound lifts at 85–100% 1RM). Phase 5 uses strength + power supersets (heavy strength exercise immediately followed by an explosive power exercise). The superset format in Phase 5 exploits post-activation potentiation to maximize rate of force development."
    },
    {
      id: "p45-q11",
      topic: "phases4-5-power",
      stem: "The two levels in the OPT Model with the HIGHEST training volumes are:",
      options: [
        "A) Stabilization and Power",
        "B) Stabilization and Strength",
        "C) Strength (Phases 2 and 3)",
        "D) Power (Phases 4 and 5)"
      ],
      correctIndex: 2,
      explanation: "The Strength Level (Phases 2 and 3) involves the highest training volumes — especially Phase 3 (3–5 sets x 6–12 reps x multiple exercises). Phase 4 and 5 use relatively LOW rep counts (1–5 reps) despite high set counts — volume is lower but intensity is highest."
    },
    {
      id: "p45-q12",
      topic: "phases4-5-power",
      stem: "A trainer programs a client to perform 5 sets of 3 reps on the back squat at 90% 1RM with 4 minutes rest between sets. This BEST describes which OPT phase?",
      options: [
        "A) Phase 1 — Stabilization Endurance",
        "B) Phase 3 — Muscular Development",
        "C) Phase 4 — Maximal Strength",
        "D) Phase 5 — Power"
      ],
      correctIndex: 2,
      explanation: "5 sets x 3 reps x 90% 1RM x 4 min rest = Phase 4 Maximal Strength. The high sets (4–6), very low reps (1–5), near-maximal intensity (85–100% 1RM), and long rest (3–5 min) are all Phase 4 hallmarks."
    },

    // ── EXAM POOL ────────────────────────────────────────────────
    {
      id: "m3-exam-001", topic: "opt-overview", pool: "exam",
      stem: "A previously sedentary 35-year-old begins personal training. According to NASM's OPT model, which phase should they start in?",
      options: ["A) Phase 2 — Strength Endurance", "B) Phase 3 — Muscular Development", "C) Phase 1 — Stabilization Endurance", "D) Phase 4 — Maximal Strength"],
      correctIndex: 2,
      explanation: "All new clients begin in Phase 1 regardless of age or fitness history. Phase 1 builds the neuromuscular foundation — stabilization, proprioception, movement quality — that all subsequent phases depend on. Skipping Phase 1 increases injury risk."
    },
    {
      id: "m3-exam-002", topic: "opt-overview", pool: "exam",
      stem: "Which BEST describes periodization as used in the OPT model?",
      options: ["A) Performing the same workout with the same load repeatedly to build habit", "B) Systematically varying training stimuli over time to maximize adaptation while preventing overtraining", "C) Focusing exclusively on strength before introducing any cardio training", "D) Increasing weight by a fixed amount each workout regardless of recovery"],
      correctIndex: 1,
      explanation: "Periodization = planned variation of training variables (volume, intensity, exercise selection) to optimize adaptation and prevent plateaus. The OPT model is NASM's periodization framework — both within phases (progressive overload) and across phases (sequential adaptation)."
    },
    {
      id: "m3-exam-003", topic: "opt-overview", pool: "exam",
      stem: "Which OPT phase uses the HIGHEST percentage of 1RM?",
      options: ["A) Phase 1 — 50–70%", "B) Phase 2 — 70–80%", "C) Phase 3 — 75–85%", "D) Phase 4 — 85–100%"],
      correctIndex: 3,
      explanation: "Phase 4 (Maximal Strength) uses 85–100% 1RM — the highest intensity in the OPT model. Combined with 1–5 reps, 3–5 minute rest, and phosphagen system reliance, Phase 4 is designed exclusively to maximize absolute strength."
    },
    {
      id: "m3-exam-004", topic: "opt-overview", pool: "exam",
      stem: "A client has been in Phase 1 for 5 weeks and performs all sets with proper form and no compensation. The trainer should:",
      options: ["A) Keep them in Phase 1 for at least 3 more months before progressing", "B) Progress to Phase 2 — adaptation goals are met and new stimulus is needed", "C) Move directly to Phase 4 to maximize results", "D) Add more exercises within Phase 1 without changing any variables"],
      correctIndex: 1,
      explanation: "When Phase 1 adaptation goals are achieved (stable form, improved proprioception, benchmark performance), progression to Phase 2 is appropriate. Staying in a phase after adaptation plateaus leads to stagnation and reduced training efficiency."
    },
    {
      id: "m3-exam-005", topic: "opt-overview", pool: "exam",
      stem: "The three LEVELS of the OPT model in correct order from foundational to advanced are:",
      options: ["A) Power → Strength → Stabilization", "B) Stabilization → Power → Strength", "C) Stabilization → Strength → Power", "D) Strength → Stabilization → Power"],
      correctIndex: 2,
      explanation: "OPT levels: Stabilization (Phase 1) → Strength (Phases 2, 3, 4) → Power (Phase 5). Stability must precede strength; strength must precede power. This hierarchy reflects fundamental neuromuscular development principles."
    },
    {
      id: "m3-exam-006", topic: "phase1-stabilization", pool: "exam",
      stem: "A Phase 1 exercise is performed at a 4-2-1 tempo. This notation means:",
      options: ["A) 4 sets, 2 reps, 1-minute rest", "B) 4-second eccentric (lowering), 2-second isometric hold, 1-second concentric (lifting)", "C) 4-second concentric, 2-second pause at top, 1-second eccentric", "D) 4 exercises, 2 circuits, 1-minute between circuits"],
      correctIndex: 1,
      explanation: "Tempo notation reads eccentric-isometric-concentric. 4-2-1: 4 sec lowering, 2 sec pause, 1 sec lifting. The slow eccentric phase in Phase 1 maximizes proprioceptive input and neuromuscular control development."
    },
    {
      id: "m3-exam-007", topic: "phase1-stabilization", pool: "exam",
      stem: "Which CORRECTLY describes Phase 1 (Stabilization Endurance) program variables?",
      options: ["A) 85–100% 1RM, 1–5 reps, 3–5 min rest, straight sets", "B) 70–80% 1RM, 8–12 reps, 60–90 sec rest, superset format", "C) 50–70% 1RM, 12–20 reps, 0–90 sec rest, circuit format, 4-2-1 tempo", "D) 30–45% 1RM, 10 reps, power superset format"],
      correctIndex: 2,
      explanation: "Phase 1: 1–3 sets, 12–20 reps, 50–70% 1RM, 4-2-1 tempo, 0–90 sec rest, circuit training. The lower intensity + higher reps + controlled tempo + circuit format maximizes time under tension for neuromuscular stabilization adaptations."
    },
    {
      id: "m3-exam-008", topic: "phase1-stabilization", pool: "exam",
      stem: "The PRIMARY training adaptation targeted in Phase 1 is:",
      options: ["A) Maximum muscle hypertrophy and cross-sectional area increase", "B) Increased absolute strength for heavy compound movements", "C) Neuromuscular efficiency and stabilization endurance", "D) Explosive power output and rate of force development"],
      correctIndex: 2,
      explanation: "Phase 1 primary adaptation: neuromuscular efficiency — correct muscle recruitment in the correct sequence with the correct force and timing. Stabilization training also improves proprioception, postural endurance, and movement quality that all other phases depend on."
    },
    {
      id: "m3-exam-009", topic: "phase1-stabilization", pool: "exam",
      stem: "Which exercise is MOST appropriate for a client beginning Phase 1 training?",
      options: ["A) Barbell back squat at 80% 1RM for 5 reps", "B) Single-leg Romanian deadlift with bodyweight emphasizing balance", "C) Depth jump off a 24-inch box onto one leg", "D) Power clean from the floor with moderate weight"],
      correctIndex: 1,
      explanation: "Single-leg RDL = Phase 1 appropriate: low load, significant balance/proprioception challenge, controlled tempo. Phase 1 exercises use bodyweight or light loads on stable or slightly unstable bases, emphasizing movement quality over intensity."
    },
    {
      id: "m3-exam-010", topic: "phase1-stabilization", pool: "exam",
      stem: "Phase 1 training uses which format?",
      options: ["A) Straight sets — complete all sets for one exercise before moving on", "B) Strength-stabilization supersets — strength exercise paired immediately with a stabilization exercise", "C) Circuit training — rotating through multiple exercises with minimal rest between", "D) Cluster sets — short intra-set rest intervals for maximal power per rep"],
      correctIndex: 2,
      explanation: "Phase 1 uses circuit training: moving through multiple exercises (different muscle groups) with 0–90 seconds rest. This develops stabilization endurance across the whole body while maintaining cardiorespiratory conditioning."
    },
    {
      id: "m3-exam-011", topic: "phases2-3-strength", pool: "exam",
      stem: "Phase 2 (Strength Endurance) uses a unique superset format. This means pairing:",
      options: ["A) Two strength exercises for the same muscle group back-to-back", "B) A strength exercise immediately followed by a stabilization exercise for the SAME muscle group", "C) A power exercise paired with a stabilization exercise for cardiovascular conditioning", "D) An upper body and lower body exercise alternated for cardiovascular effect"],
      correctIndex: 1,
      explanation: "The Phase 2 superset always targets the SAME muscle group: strength exercise (e.g., dumbbell chest press) → immediately followed by stabilization exercise (e.g., push-up on BOSU). This simultaneously develops strength AND maintains stabilization — the Phase 2 defining feature."
    },
    {
      id: "m3-exam-012", topic: "phases2-3-strength", pool: "exam",
      stem: "Which CORRECTLY describes Phase 3 (Muscular Development) variables?",
      options: ["A) 1–3 sets, 12–20 reps, 50–70% 1RM, circuit format", "B) 3–5 sets, 6–12 reps, 75–85% 1RM, 0–60 sec rest, straight sets", "C) 4–6 sets, 1–5 reps, 85–100% 1RM, 3–5 min rest", "D) 2–4 sets, 8–12 reps, 70–80% 1RM, strength-stabilization superset"],
      correctIndex: 1,
      explanation: "Phase 3 (Hypertrophy): 3–5 sets, 6–12 reps, 75–85% 1RM, 0–60 sec rest, straight sets. Moderate-to-high intensity combined with short rest creates the metabolic stress and mechanical tension that drives muscle protein synthesis and hypertrophy."
    },
    {
      id: "m3-exam-013", topic: "phases2-3-strength", pool: "exam",
      stem: "The PRIMARY adaptation of Phase 3 (Muscular Development) is:",
      options: ["A) Stabilization endurance and improved proprioceptive awareness", "B) Maximal force production (absolute strength increase)", "C) Muscle hypertrophy — increased cross-sectional area of muscle fibers", "D) Explosive power and rate of force development"],
      correctIndex: 2,
      explanation: "Phase 3 primary adaptation: muscle hypertrophy (size). High volume + moderate intensity + short rest = hormonal environment (elevated GH, testosterone) and mechanical tension optimal for muscle fiber growth."
    },
    {
      id: "m3-exam-014", topic: "phases2-3-strength", pool: "exam",
      stem: "Which Phase 2 program variable set is CORRECT?",
      options: ["A) 1–3 sets, 12–20 reps, 0–90 sec rest, circuit format", "B) 2–4 sets, 8–12 reps, 70–80% 1RM, 0–60 sec rest, superset format", "C) 4–6 sets, 1–5 reps, 85–100% 1RM, 3–5 min rest", "D) 3–5 sets, 6–12 reps, 75–85% 1RM, 0–60 sec rest"],
      correctIndex: 1,
      explanation: "Phase 2: 2–4 sets, 8–12 reps, 70–80% 1RM, 0–60 sec rest between superset exercises. The moderate load with the stabilization component simultaneously develops strength capacity while maintaining the stabilization gains built in Phase 1."
    },
    {
      id: "m3-exam-015", topic: "phases2-3-strength", pool: "exam",
      stem: "A client performing Phase 2 does a dumbbell chest press, then immediately moves to a push-up on a BOSU ball. This pairing is called:",
      options: ["A) Antagonist superset", "B) Giant set targeting the chest", "C) Strength-stabilization superset — the defining Phase 2 training format", "D) Pre-exhaustion technique"],
      correctIndex: 2,
      explanation: "The strength-stabilization superset is the Phase 2 signature format: a stability-base strength exercise paired immediately with a proprioceptively challenging (less stable) exercise for the same muscle group. It develops strength capacity AND stabilization simultaneously."
    },
    {
      id: "m3-exam-016", topic: "phases4-5-power", pool: "exam",
      stem: "Phase 4 (Maximal Strength) training is primarily fueled by which energy system?",
      options: ["A) Oxidative (aerobic) system", "B) Glycolytic (lactic acid) system", "C) Phosphagen (ATP-PCr) system", "D) Fat oxidation pathway"],
      correctIndex: 2,
      explanation: "1–5 reps at 85–100% 1RM takes 5–15 seconds — fully within the phosphagen system's 0–10 second window. The 3–5 minute rest periods allow full PCr restoration so each set can produce maximal force output."
    },
    {
      id: "m3-exam-017", topic: "phases4-5-power", pool: "exam",
      stem: "What is the appropriate rest period between sets in Phase 4 (Maximal Strength)?",
      options: ["A) 0–60 seconds", "B) 60–90 seconds", "C) 90–120 seconds", "D) 3–5 minutes"],
      correctIndex: 3,
      explanation: "Phase 4 requires 3–5 minute rest. Near-maximal efforts (85–100% 1RM) fully deplete phosphocreatine stores, which take 3–5 minutes to restore. Insufficient rest between near-maximal sets causes significant force output drop and elevated injury risk."
    },
    {
      id: "m3-exam-018", topic: "phases4-5-power", pool: "exam",
      stem: "In Phase 5 (Power), power exercises are performed at what percentage of 1RM?",
      options: ["A) 50–70%", "B) 30–45%", "C) 70–80%", "D) 85–100%"],
      correctIndex: 1,
      explanation: "Phase 5 power exercises: 30–45% 1RM. The light load enables maximum movement velocity. Power = Force × Velocity — using a heavier load reduces velocity, defeating the purpose. The goal is maximum rate of force development (RFD), not maximum force."
    },
    {
      id: "m3-exam-019", topic: "phases4-5-power", pool: "exam",
      stem: "Postactivation potentiation (PAP) — the mechanism behind Phase 5 — occurs when:",
      options: ["A) Aerobic conditioning improves recovery between power efforts", "B) A preceding near-maximal strength contraction acutely enhances subsequent explosive power output", "C) Static stretching before power exercises increases tendon elastic energy storage", "D) High-repetition training prepares the nervous system for explosive movements"],
      correctIndex: 1,
      explanation: "PAP: a preceding near-maximal lift (Phase 4 strength exercise in the superset) leaves the motor units in a potentiated state — increased neural drive + myosin light-chain phosphorylation — that temporarily boosts power output in the following explosive exercise."
    },
    {
      id: "m3-exam-020", topic: "phases4-5-power", pool: "exam",
      stem: "After completing all 5 OPT phases, an advanced athlete begins a new training cycle. They should:",
      options: ["A) Stay in Phase 5 permanently — they have reached the advanced tier", "B) Cycle back to Phase 1 to re-establish stabilization before advancing again", "C) Begin the next cycle at Phase 3 since they are experienced", "D) Skip Phases 1 and 2 since they have completed them previously"],
      correctIndex: 1,
      explanation: "NASM periodization cycles back to Phase 1 with each new macrocycle. Re-establishing stabilization and proprioception at the start of each cycle prevents overuse injuries, identifies new compensations, and rebuilds the foundation that maximizes the strength and power phases."
    },
    {
      id: "m3-exam-021",
      topic: "opt-overview",
      pool: "exam",
      stem: "A 52-year-old woman returns to exercise after a 3-year break following knee surgery. She was previously active but currently has poor postural control and limited ankle mobility. Where in the OPT model should her trainer begin?",
      options: [
        { text: "Phase 2 — Strength Endurance, because she has prior training history", explanation: "Prior training history does not override the current assessment findings. Poor postural control and limited mobility are indicators that Phase 1 stabilization work is needed first.", correct: false },
        { text: "Phase 1 — Stabilization Endurance, to reestablish neuromuscular control and movement quality", explanation: "Correct. Phase 1 is the appropriate starting point for deconditioned clients, post-rehabilitation clients, and anyone with identified movement compensations. Her current status — not her history — determines phase placement.", correct: true },
        { text: "Phase 4 — Maximal Strength, since she needs to rebuild strength around the knee", explanation: "Phase 4 requires a well-established strength base and is inappropriate for someone with active movement compensations and limited mobility. High-load training without movement quality increases re-injury risk.", correct: false },
        { text: "Skip Phase 1 entirely since she completed it before her surgery", explanation: "Phase 1 is required at the start of each new training relationship regardless of prior history. The trainer has not yet assessed this specific client's current movement quality and compensation patterns.", correct: false }
      ],
      correctIndex: 1,
      explanation: "NASM places all new clients — including those returning from injury or extended breaks — in Phase 1 Stabilization Endurance. Current assessment findings (poor postural control, limited ankle mobility) confirm this placement. Phase 1 reestablishes neuromuscular efficiency and movement quality before progressing to higher-intensity phases."
    },
    {
      id: "m3-exam-022",
      topic: "opt-overview",
      pool: "exam",
      stem: "A trainer is designing a Phase 1 program for a sedentary office worker. Which set of acute variables BEST represents Phase 1 Stabilization Endurance?",
      options: [
        { text: "4 sets × 6 reps at 85% 1RM, 3–5 min rest, slow tempo", explanation: "These variables describe Phase 4 Maximal Strength — high load, low reps, and long rest periods. They are inappropriate for Phase 1 and carry injury risk for deconditioned clients.", correct: false },
        { text: "3–4 sets × 8–12 reps at 70–80% 1RM, 0–60 sec rest, moderate tempo", explanation: "These variables describe Phase 2 Strength Endurance. The intensity is too high and the rep range partially overlaps with Phase 1, but the load percentage and rest period are characteristic of Phase 2, not Phase 1.", correct: false },
        { text: "1–3 sets × 12–20 reps at 50–70% 1RM, 0–90 sec rest, slow and controlled tempo", explanation: "Correct. Phase 1 uses lower intensity (50–70% 1RM), higher rep ranges (12–20), and slower tempos to develop neuromuscular efficiency, joint stabilization, and movement pattern quality.", correct: true },
        { text: "3–5 sets × 1–5 reps at 90–100% 1RM, 3–5 min rest, explosive tempo", explanation: "These are Phase 5 Power acute variables — maximal load and explosive intent. These are wholly inappropriate for a Phase 1 client.", correct: false }
      ],
      correctIndex: 2,
      explanation: "Phase 1 Stabilization Endurance acute variables: 1–3 sets, 12–20 reps, 50–70% 1RM, 0–90 sec rest, slow controlled tempo (4/2/1 is a common Phase 1 tempo). The high rep, low load, slow tempo combination trains neuromuscular control and postural stabilizers — the foundation for all future phases."
    },
    {
      id: "m3-exam-023",
      topic: "opt-overview",
      pool: "exam",
      stem: "During a Phase 1 session, a trainer notices the client's knees consistently cave inward during squats. Before progressing the squat pattern, which corrective exercise sequence should the trainer apply?",
      options: [
        { text: "Static stretching of the hip flexors → heavy leg press to build quad strength", explanation: "Heavy leg press introduces load before the compensation is addressed and bypasses the corrective sequence. Static stretching alone without activation and integration is incomplete.", correct: false },
        { text: "SMR of overactive muscles → lengthening (stretch) of overactive muscles → activation of underactive muscles → integration into movement pattern", explanation: "Correct. This is NASM's corrective exercise continuum: inhibit (SMR) → lengthen (stretch) → activate → integrate. For knee valgus, overactive muscles (adductors, TFL) are inhibited and lengthened; underactive muscles (glute medius, VMO) are activated; then the pattern is integrated.", correct: true },
        { text: "Activation of underactive muscles only — no need to address overactive muscles first", explanation: "Activating underactive muscles without first inhibiting and lengthening the overactive muscles is less effective. The overactive muscles will continue to dominate the movement pattern if not addressed first.", correct: false },
        { text: "Skip corrective work and increase resistance to force the knee into proper alignment", explanation: "Adding resistance to a movement compensation will reinforce the faulty pattern and increase injury risk. Compensation must be addressed before loading is increased.", correct: false }
      ],
      correctIndex: 1,
      explanation: "NASM's corrective exercise continuum follows four steps: (1) Inhibit overactive muscles via SMR, (2) Lengthen overactive muscles via static or neuromuscular stretching, (3) Activate underactive muscles via isolated strengthening, (4) Integrate into a dynamic movement pattern. For knee valgus, this typically targets the adductors/TFL (overactive) and glute medius/VMO (underactive)."
    },
    {
      id: "m3-exam-024",
      topic: "opt-overview",
      pool: "exam",
      stem: "A trainer is structuring a full session for a Phase 1 client. In which order should the following components be performed: resistance training (RT), foam rolling (SMR), dynamic warm-up, and cool-down stretching?",
      options: [
        { text: "RT → SMR → dynamic warm-up → cool-down stretching", explanation: "Beginning with resistance training before warm-up and SMR is unsafe and counterproductive. SMR and dynamic warm-up prepare tissue and neuromuscular system for training stress.", correct: false },
        { text: "SMR → dynamic warm-up → RT → cool-down stretching", explanation: "Correct. NASM's recommended session structure: SMR first to inhibit overactive tissues, then dynamic warm-up to prepare the nervous system and joints, then the core training block (resistance training), then cool-down including static stretching.", correct: true },
        { text: "Dynamic warm-up → SMR → RT → cool-down stretching", explanation: "SMR is most effective when performed before dynamic movement, not after. The correct order places SMR before the dynamic warm-up to prepare tissue extensibility first.", correct: false },
        { text: "SMR → RT → dynamic warm-up → cool-down stretching", explanation: "The dynamic warm-up must occur before resistance training, not after. Skipping the warm-up before RT increases injury risk and reduces neuromuscular readiness.", correct: false }
      ],
      correctIndex: 1,
      explanation: "NASM's recommended training session order: (1) SMR/foam rolling, (2) Warm-up/flexibility — dynamic movement to prepare joints and neuromuscular system, (3) Core, balance, plyometric, SAQ, and resistance training in appropriate order, (4) Cool-down — static stretching and additional SMR to aid recovery. SMR before stretching is a key sequence detail often tested."
    },
    {
      id: "m3-exam-025",
      topic: "opt-overview",
      pool: "exam",
      stem: "A client has successfully completed 4 weeks of Phase 1 and demonstrates improved postural alignment, consistent form on all exercises, and can perform all prescribed movements without compensation. What is the MOST appropriate next step?",
      options: [
        { text: "Repeat Phase 1 for an additional 4 weeks to solidify the gains", explanation: "Once progression criteria are met — improved movement quality, consistent form, no compensations — repeating Phase 1 provides diminishing returns and fails to provide the new stimulus needed for continued adaptation.", correct: false },
        { text: "Progress to Phase 2 — Strength Endurance, using superset pairings of stability and strength exercises", explanation: "Correct. When a client meets Phase 1 progression criteria (improved movement quality, consistent form, no compensations), the trainer advances to Phase 2. Phase 2 introduces supersets that pair a strength exercise with a stability exercise for the same muscle group.", correct: true },
        { text: "Progress directly to Phase 4 — Maximal Strength to maximize training efficiency", explanation: "Skipping Phase 2 bypasses critical adaptations in strength endurance and the stabilization-strength superset format. Phases should generally be progressed sequentially.", correct: false },
        { text: "Introduce plyometric training as the primary modality to increase power output", explanation: "Plyometric training at maximal intensity is associated with Phase 5. Some plyometric work is introduced in Phase 1, but transitioning to plyometrics as the primary modality is premature at this point.", correct: false }
      ],
      correctIndex: 1,
      explanation: "Progression criteria for Phase 1: the client demonstrates proper form and movement quality, can perform all exercises without compensation, and has completed the designated training period (typically 4 weeks). Meeting these criteria signals readiness for Phase 2 Strength Endurance, which introduces higher intensity and stabilization-strength supersets."
    },
    {
      id: "m3-exam-026",
      topic: "opt-overview",
      pool: "exam",
      stem: "You are designing a Phase 2 program. Which superset format is MOST characteristic of Phase 2 — Strength Endurance?",
      options: [
        { text: "Pairing two power exercises (e.g., barbell clean + box jump) performed back-to-back with minimal rest", explanation: "Pairing power exercises back-to-back is a contrast method more associated with Phase 5 Power training. It does not reflect the Phase 2 stabilization-strength superset format.", correct: false },
        { text: "Pairing a strength exercise with a power exercise for the same muscle group (e.g., bench press + medicine ball chest pass)", explanation: "This is the Phase 5 strength-power superset format, not Phase 2. Phase 5 pairs a heavy strength exercise with a power movement to potentiate force output.", correct: false },
        { text: "Pairing a strength exercise with a stability exercise for the same muscle group (e.g., dumbbell chest press + stability ball push-up)", explanation: "Correct. Phase 2 Strength Endurance uses a strength-stabilization superset: a traditional strength exercise paired with a stabilization exercise targeting the same muscle group. This maintains neuromuscular demand while increasing strength stimulus.", correct: true },
        { text: "Performing straight sets of 3×10 at moderate weight with 90-second rest between sets", explanation: "Straight sets without superset pairing do not reflect the Phase 2 protocol. Phase 2's defining feature is the stabilization-strength superset.", correct: false }
      ],
      correctIndex: 2,
      explanation: "Phase 2 Strength Endurance is defined by its stabilization-strength superset format: a strength exercise (e.g., dumbbell chest press) is immediately followed by a stabilization exercise for the same muscle group (e.g., stability ball push-up). This maintains the neuromuscular efficiency adaptations from Phase 1 while building muscular strength and endurance."
    },
    {
      id: "m3-exam-027",
      topic: "opt-overview",
      pool: "exam",
      stem: "A Phase 5 Power program calls for a strength-power superset. Which pairing BEST represents this format?",
      options: [
        { text: "Barbell back squat (4×5 at 85% 1RM) immediately followed by a jump squat (4×5 at 30–45% 1RM)", explanation: "Correct. The Phase 5 strength-power superset pairs a heavy strength exercise (high load, low reps) with an explosive power exercise for the same muscle group. This potentiation effect maximizes rate of force development.", correct: true },
        { text: "Stability ball squat (3×15) immediately followed by a bodyweight squat (3×15)", explanation: "This pairing describes Phase 1 or Phase 2 stabilization work — low intensity and no power component. There is no explosive element and no potentiation stimulus.", correct: false },
        { text: "Leg press (3×12 at 70% 1RM) immediately followed by a walking lunge (3×12)", explanation: "This is closer to a Phase 2 superset in terms of rep range and intensity. There is no power/explosive component and the intensity does not represent Phase 5 loading.", correct: false },
        { text: "Romanian deadlift (3×10) immediately followed by a stability ball leg curl (3×10)", explanation: "This is a stability-strength superset format consistent with Phase 2 Strength Endurance, not Phase 5. Neither exercise is performed with explosive intent at high load.", correct: false }
      ],
      correctIndex: 0,
      explanation: "Phase 5 Power uses a strength-power superset: a traditional strength exercise at high load (85–100% 1RM, 1–5 reps) is immediately paired with a biomechanically similar power exercise at lower load (30–45% 1RM, 8–10 reps) performed explosively. The heavy set potentiates the nervous system for greater rate of force development in the subsequent explosive movement."
    },
    {
      id: "m3-exam-028",
      topic: "opt-overview",
      pool: "exam",
      stem: "A trainer has a client who has just completed a particularly demanding mesocycle. The trainer schedules a week of low-intensity, unstructured physical activity before beginning the next mesocycle. What is this period called and why is it used?",
      options: [
        { text: "A deload week — used to reduce training volume and prevent injury during the same mesocycle", explanation: "A deload week reduces volume within a training block but is not the same as the structured break between mesocycles. Deload weeks maintain programming structure at reduced intensity, whereas the described period is more unstructured.", correct: false },
        { text: "Active rest — a planned low-intensity recovery period between mesocycles to allow physiological and psychological recovery before the next training block", explanation: "Correct. Active rest is NASM's term for the recovery period between mesocycles. It involves low-intensity, enjoyable physical activity (e.g., recreational sports, light walking) that promotes recovery without the stress of structured training.", correct: true },
        { text: "A microcycle transition — the process of adjusting acute variables between individual training weeks", explanation: "A microcycle is typically a single week of training within a mesocycle. 'Microcycle transition' is not a standard NASM term for inter-mesocycle recovery.", correct: false },
        { text: "Periodization reset — returning all training variables to their baseline values before restarting the OPT model from Phase 1", explanation: "Active rest does not require restarting at Phase 1 unless warranted by deconditioning or injury. After active rest, clients continue their progression in the OPT model.", correct: false }
      ],
      correctIndex: 1,
      explanation: "Active rest is the planned recovery period between mesocycles in NASM's periodization model. It allows the body to recover from accumulated training stress and prepares the client psychologically for the next training block. Low-intensity recreational activity is encouraged; complete inactivity is not required. Active rest is distinct from deload weeks, which occur within a mesocycle."
    },
    {
      id: "m3-exam-029",
      topic: "opt-overview",
      pool: "exam",
      stem: "Which statement BEST describes the difference between a microcycle, a mesocycle, and a macrocycle in NASM's periodization framework?",
      options: [
        { text: "Microcycle = one month, mesocycle = one week, macrocycle = one year", explanation: "The definitions are reversed. A microcycle is the shortest unit (typically one week), not a month.", correct: false },
        { text: "Microcycle = one training session, mesocycle = one training week, macrocycle = one training month", explanation: "A microcycle is typically one week (not one session), and a macrocycle spans the full annual training plan (not just one month). These definitions are too compressed.", correct: false },
        { text: "Microcycle = one week of training, mesocycle = a block of weeks (one phase), macrocycle = the full annual training plan", explanation: "Correct. NASM defines a microcycle as typically one week of training, a mesocycle as a collection of microcycles forming one training phase (e.g., 4 weeks of Phase 1), and a macrocycle as the overarching annual or long-term training plan.", correct: true },
        { text: "Microcycle = one OPT phase, mesocycle = one quarter of the year, macrocycle = a multi-year plan", explanation: "This description does not align with NASM's definitions. A microcycle is a week, not a full phase. Macrocycles are typically annual, not multi-year, in the NASM framework.", correct: false }
      ],
      correctIndex: 2,
      explanation: "NASM periodization hierarchy: Microcycle (smallest unit, typically one week) → Mesocycle (a training block of several weeks, usually one OPT phase) → Macrocycle (the complete long-term plan, often annual). Understanding these terms is essential for program design and periodization questions on the exam."
    },
    {
      id: "m3-exam-030",
      topic: "opt-overview",
      pool: "exam",
      stem: "A trainer uses undulating periodization with a client. On Monday the client does high volume/low intensity, on Wednesday high intensity/low volume, and on Friday moderate volume/moderate intensity. What BEST distinguishes undulating periodization from linear periodization?",
      options: [
        { text: "Undulating periodization always produces greater strength gains than linear periodization for every population", explanation: "Research does not support universal superiority of either method. Undulating periodization may be advantageous for trained individuals, but neither approach is universally superior.", correct: false },
        { text: "Linear periodization progresses variables in one direction over time; undulating periodization varies volume and intensity within shorter time frames (daily or weekly)", explanation: "Correct. Linear periodization systematically increases intensity (and decreases volume) over a training cycle in one direction. Undulating (nonlinear) periodization varies these variables within a week or even within a session, providing more frequent stimuli changes.", correct: true },
        { text: "Undulating periodization is only appropriate for Phase 4 and Phase 5 clients", explanation: "Undulating periodization can be applied across fitness levels and OPT phases. It is not restricted to power-focused phases, though it is more commonly used with trained clients.", correct: false },
        { text: "Linear periodization varies volume and intensity daily; undulating periodization increases intensity in one direction over months", explanation: "The definitions are swapped. Linear periodization progresses in one direction over time; undulating periodization varies variables more frequently.", correct: false }
      ],
      correctIndex: 1,
      explanation: "Linear periodization: training variables (volume, intensity) change progressively in one direction over weeks or months (e.g., volume decreases as intensity increases). Undulating (nonlinear) periodization: volume and intensity are varied on a daily or weekly basis within the same training cycle, allowing multiple physiological systems to be trained concurrently and reducing accommodation."
    },
    {
      id: "m3-exam-031",
      topic: "opt-overview",
      pool: "exam",
      stem: "During a Phase 1 session, a trainer notices a client's excessive forward lean during a single-leg squat. Which modification should the trainer make FIRST according to NASM's exercise regression/progression continuum?",
      options: [
        { text: "Progress the exercise to a single-leg Romanian deadlift to increase the challenge", explanation: "Progressing the exercise when a compensation is present contradicts the regression/progression continuum. A compensation must be resolved before increasing difficulty.", correct: false },
        { text: "Regress the exercise to a two-legged squat or add a stability aid until proper form is achieved", explanation: "Correct. When a compensation is observed, NASM directs the trainer to regress the exercise to a level where the client can perform it without compensation. Reducing the stability demand allows the movement to be practiced correctly.", correct: true },
        { text: "Add a weighted vest to increase proprioceptive demand and force proper trunk position", explanation: "Adding external load to a movement compensation will reinforce the faulty pattern and increase injury risk. Load should only be added when movement quality is established.", correct: false },
        { text: "Cue the client verbally and continue with the same exercise regardless of the compensation", explanation: "Verbal cueing alone may not resolve a compensation that has structural or neuromuscular causes. If cueing does not immediately correct the form, regression is the appropriate response.", correct: false }
      ],
      correctIndex: 1,
      explanation: "NASM's regression/progression principle: if a client cannot perform an exercise with proper form — meaning no observed compensation — the trainer regresses the exercise to a simpler variation. Only when the client demonstrates competency at a given level should the trainer progress. Continuing with compensated movement patterns can lead to injury and reinforce dysfunctional movement."
    },
    {
      id: "m3-exam-032",
      topic: "opt-overview",
      pool: "exam",
      stem: "A trainer is working with an intermediate client in Phase 2 and wants to increase the training stimulus. Which acute variable change is MOST consistent with a Phase 2 intra-phase progression?",
      options: [
        { text: "Decrease reps from 12 to 5 and increase load to 90% 1RM", explanation: "Dropping to 5 reps at 90% 1RM describes Phase 4 Maximal Strength variables. This is too large a jump and skips necessary intermediate adaptations.", correct: false },
        { text: "Increase load slightly (e.g., from 70% to 75% 1RM) while maintaining the stabilization-strength superset structure", explanation: "Correct. Within Phase 2, progressive overload is achieved by gradually increasing load while maintaining the defining structural feature — the stabilization-strength superset. Small load increases (5% increments) are appropriate when the client consistently completes all reps with proper form.", correct: true },
        { text: "Remove the stability component from all supersets to allow heavier loading", explanation: "Removing the stability component eliminates the defining characteristic of Phase 2. The stabilization-strength superset is what differentiates Phase 2 from other phases.", correct: false },
        { text: "Switch from supersets to circuit training with 8 stations to increase metabolic demand", explanation: "Switching the entire program structure mid-phase without cause disrupts periodization planning and abandons the superset format that defines Phase 2.", correct: false }
      ],
      correctIndex: 1,
      explanation: "Progressive overload within Phase 2 is achieved by incrementally increasing load (typically 5% when the client completes all sets/reps with good form) while preserving the stabilization-strength superset structure. The superset format is Phase 2's defining feature and should not be abandoned until the client is ready to advance."
    },
    {
      id: "m3-exam-033",
      topic: "opt-overview",
      pool: "exam",
      stem: "A competitive powerlifter progresses into a Phase 4 block. Which acute variables are MOST appropriate for Phase 4 — Maximal Strength?",
      options: [
        { text: "3–5 sets × 1–5 reps at 85–100% 1RM, 3–5 min rest between sets", explanation: "Correct. Phase 4 Maximal Strength uses high load (85–100% 1RM), very low reps (1–5), multiple sets (3–5), and long rest periods (3–5 minutes) to allow near-complete neuromuscular recovery and maximize force output per set.", correct: true },
        { text: "4 sets × 10–12 reps at 70–80% 1RM, 60–90 sec rest", explanation: "These variables describe hypertrophy-range training. The load is too low and rep range too high for Maximal Strength.", correct: false },
        { text: "2–4 sets × 8–12 reps at 50–70% 1RM, 0–60 sec rest", explanation: "These are Phase 1 or Phase 2 variables — moderate rep range with low intensity and short rest. They are insufficient to drive maximal strength adaptations.", correct: false },
        { text: "3 sets × 6–8 reps at 75–85% 1RM, 90 sec rest", explanation: "This rep range and rest period are more characteristic of general strength or hypertrophy. The rep count is slightly high and the rest period too short for true maximal strength training as defined by NASM.", correct: false }
      ],
      correctIndex: 0,
      explanation: "Phase 4 Maximal Strength acute variables per NASM: 3–5 sets, 1–5 reps, 85–100% 1RM, 3–5 minute rest periods. The extended rest periods are critical — they allow near-complete ATP-PCr system recovery, which is necessary for maximum force expression in each subsequent set."
    },
    {
      id: "m3-exam-034",
      topic: "opt-overview",
      pool: "exam",
      stem: "You are designing a Phase 5 Power program for a 24-year-old recreational basketball player. Which exercise selection BEST fits Phase 5 goals?",
      options: [
        { text: "Stability ball chest press followed by seated machine chest fly", explanation: "Both exercises are machine/stability-based and neither includes an explosive component. This pairing reflects Phase 1 or Phase 2 training, not Phase 5.", correct: false },
        { text: "Barbell bench press (85% 1RM) followed immediately by a medicine ball chest pass (explosive)", explanation: "Correct. This is the Phase 5 strength-power superset: a heavy strength exercise (barbell bench press at high intensity) paired with an explosive power exercise (medicine ball chest pass). The heavy set potentiates the nervous system for greater rate of force development.", correct: true },
        { text: "Dumbbell chest press (70% 1RM) superset with stability ball push-up", explanation: "This is a Phase 2 Strength Endurance superset — a strength exercise paired with a stabilization exercise. It does not include the explosive power component required in Phase 5.", correct: false },
        { text: "Push-up (bodyweight) × 20 reps with a 2/0/2 tempo, 60 sec rest", explanation: "Bodyweight push-ups with a controlled tempo and moderate rep range reflect Phase 1 training. There is no power stimulus, and the intensity is far below what Phase 5 requires.", correct: false }
      ],
      correctIndex: 1,
      explanation: "Phase 5 Power is characterized by the strength-power superset: a heavy strength exercise (85–100% 1RM, low reps) paired with a biomechanically similar explosive exercise (30–45% 1RM or bodyweight, performed at maximal speed). This format takes advantage of post-activation potentiation to maximize rate of force development."
    },
    {
      id: "m3-exam-035",
      topic: "opt-overview",
      pool: "exam",
      stem: "Which statement BEST describes how circuit training fits within the OPT model?",
      options: [
        { text: "Circuit training replaces the OPT model entirely for weight-loss clients and should not be combined with phase-specific training", explanation: "Circuit training is a supplemental training format that can be incorporated within phases, particularly Phase 1. It does not replace the OPT model or its phase-specific acute variables.", correct: false },
        { text: "Circuit training is most commonly associated with Phase 1 and can be used to increase caloric expenditure while training neuromuscular efficiency at low to moderate intensity", explanation: "Correct. Circuit training — moving between exercises with minimal rest — is frequently used in Phase 1 to increase energy expenditure and cardiovascular demand while maintaining the low-intensity, high-rep format of stabilization training.", correct: true },
        { text: "Circuit training is only appropriate in Phase 5 because it mimics the high-intensity demands of sport", explanation: "While high-intensity circuit-style formats exist in athletic conditioning, NASM most closely associates standard circuit training with Phase 1, not Phase 5.", correct: false },
        { text: "Circuit training is never appropriate within the OPT model because it violates the principle of straight-set periodization", explanation: "NASM does not restrict the OPT model to straight sets only. Circuit training is an explicitly recognized training format within NASM's program design framework.", correct: false }
      ],
      correctIndex: 1,
      explanation: "Circuit training is compatible with the OPT model and is most commonly applied in Phase 1 Stabilization Endurance. The format elevates heart rate and caloric expenditure while keeping load and intensity within Phase 1 parameters. It is also time-efficient for clients with limited training time."
    },
    {
      id: "m3-exam-036",
      topic: "opt-overview",
      pool: "exam",
      stem: "A trainer is selecting exercises for a Phase 1 client with no acute injuries. Which exercise is the BEST fit for Phase 1 goals?",
      options: [
        { text: "Barbell back squat at 80% 1RM for 5 reps", explanation: "The load (80% 1RM) and rep count (5) are characteristic of Phase 4 Maximal Strength. This is too high in intensity and too low in rep range for Phase 1.", correct: false },
        { text: "Single-leg squat on a balance disc with bodyweight or light resistance", explanation: "Correct. Phase 1 exercises are performed on unstable surfaces (when appropriate) or in positions that challenge proprioception and stability. A single-leg squat on a balance disc at low intensity directly trains neuromuscular control and joint stabilization.", correct: true },
        { text: "Power clean from the floor at moderate load", explanation: "The power clean is a complex, high-velocity strength and power exercise. It requires an established base of movement quality, strength, and coordination that has not yet been developed in Phase 1.", correct: false },
        { text: "Leg press at 75% 1RM for 8 reps", explanation: "The load and rep range are more consistent with Phase 2 Strength Endurance. The leg press also does not challenge the proprioceptive and stabilization systems in the way Phase 1 exercises should.", correct: false }
      ],
      correctIndex: 1,
      explanation: "Phase 1 exercise selection prioritizes proprioceptive challenge, neuromuscular control, and low-to-moderate intensity. Exercises performed on unstable surfaces, in single-limb positions, or with controlled tempos at low loads are hallmarks of Phase 1. The balance disc single-leg squat directly addresses all three Phase 1 objectives."
    },
    {
      id: "m3-exam-037",
      topic: "opt-overview",
      pool: "exam",
      stem: "A 19-year-old Division I sprinter begins off-season training with a new NASM-certified trainer. The athlete has no injury history and reports training consistently for 4 years. Which of the following BEST describes how the trainer should approach Phase placement?",
      options: [
        { text: "Begin in Phase 4 — Maximal Strength, because the athlete's training age warrants advanced loading", explanation: "Training age does not override NASM's protocol for new clients. Phase 1 is required with any new trainer, regardless of the client's background, to assess movement quality and establish a training baseline.", correct: false },
        { text: "Begin in Phase 1 — Stabilization Endurance, but anticipate rapid progression through the phase given the athlete's training history", explanation: "Correct. NASM requires all new clients to begin in Phase 1, regardless of training experience or athletic level. However, trained athletes typically demonstrate faster adaptation and may progress through Phase 1 in 2–3 weeks rather than the standard 4 weeks.", correct: true },
        { text: "Begin in Phase 5 — Power, because sprinting is a maximal power sport", explanation: "Beginning in Phase 5 without progressing through earlier phases skips critical neuromuscular and strength adaptations. Phase 1 establishes the assessment baseline even for power athletes.", correct: false },
        { text: "Skip Phase 1 and Phase 2 since the athlete already has a neuromuscular base", explanation: "NASM does not permit skipping Phase 1 for new clients. Even if the athlete has an established neuromuscular base, the trainer has not yet assessed this client's movement quality or identified potential compensations.", correct: false }
      ],
      correctIndex: 1,
      explanation: "NASM's universal rule: all new clients begin Phase 1 with a new trainer. For highly trained athletes, the trainer may progress through Phase 1 more quickly (2–3 weeks vs. the standard 4 weeks) if the athlete demonstrates excellent movement quality and no compensations. Training history is not a substitute for assessment."
    },
    {
      id: "m3-exam-038",
      topic: "opt-overview",
      pool: "exam",
      stem: "A client has been training consistently for 6 months and is currently in Phase 2. Their primary goal is to increase lean muscle mass. Which progression BEST addresses their goal within NASM's program design framework?",
      options: [
        { text: "Maintain Phase 2 indefinitely, increasing load by 10% each week", explanation: "Increasing load by 10% weekly is too aggressive and risks overtraining and injury. Additionally, remaining in Phase 2 indefinitely does not progress toward the maximum hypertrophy stimulus that requires higher intensity phases.", correct: false },
        { text: "Progress to a hypertrophy-focused block (higher volume, moderate intensity, shorter rest) which can be incorporated between Phase 2 and Phase 4", explanation: "Correct. While the standard OPT model lists five phases, NASM acknowledges that a hypertrophy block (3–5 sets, 6–12 reps, 67–85% 1RM, 0–60 sec rest) can be incorporated between Phases 2 and 4 for clients with hypertrophy as a primary goal.", correct: true },
        { text: "Move directly to Phase 5 — Power, which produces the most muscle damage and therefore the most growth", explanation: "Phase 5 optimizes rate of force development and power output, not maximal hypertrophy. Moving to Phase 5 skips Phase 4 and does not align with a hypertrophy goal.", correct: false },
        { text: "Reduce training to 1 day per week to maximize recovery and muscle protein synthesis between sessions", explanation: "Reducing frequency to once per week is insufficient stimulus for muscle hypertrophy. A higher training frequency with appropriate volume is required.", correct: false }
      ],
      correctIndex: 1,
      explanation: "NASM's OPT model includes a hypertrophy training option that can be incorporated for clients with muscle-building goals, typically between Phase 2 and Phase 4. Hypertrophy acute variables: 3–5 sets, 6–12 reps, 67–85% 1RM, 0–60 sec rest. This represents moderate-to-high volume at moderate intensity — the combination that maximizes metabolic stress and mechanical tension for muscle growth."
    },
    {
      id: "m3-exam-039",
      topic: "opt-overview",
      pool: "exam",
      stem: "When is static stretching MOST appropriately performed during a training session according to NASM's session design guidelines?",
      options: [
        { text: "Immediately before the resistance training portion of the session to maximize range of motion during lifting", explanation: "Static stretching immediately before resistance training may reduce force production and power output. NASM recommends static stretching during the warm-up after SMR, not immediately before the primary training block.", correct: false },
        { text: "After SMR as part of the warm-up, and/or during the cool-down phase after resistance training", explanation: "Correct. NASM places static stretching after SMR in the warm-up sequence (to lengthen tissues that have been inhibited by SMR) and during the cool-down. This placement capitalizes on elevated muscle temperature and the inhibitory effects of SMR to improve flexibility.", correct: true },
        { text: "Only during the cool-down — static stretching should never be used in the warm-up", explanation: "NASM does recommend static stretching as part of the warm-up, specifically after SMR to address overactive muscle extensibility before dynamic movement. 'Never in the warm-up' is too absolute.", correct: false },
        { text: "Static stretching should replace SMR entirely in clients who cannot tolerate foam rolling", explanation: "SMR and static stretching serve different mechanistic purposes. SMR works via autogenic inhibition of the Golgi tendon organ; stretching works via lengthening. They are sequential and complementary, not interchangeable.", correct: false }
      ],
      correctIndex: 1,
      explanation: "NASM's corrective and flexibility integration: SMR → Static/Active Stretching → Dynamic Warm-up → Training. Static stretching follows SMR because SMR (via autogenic inhibition) reduces muscle tone, making subsequent stretching more effective. Static stretching is also appropriate during the cool-down to aid in recovery when core temperature is elevated post-exercise."
    },
    {
      id: "m3-exam-040",
      topic: "opt-overview",
      pool: "exam",
      stem: "A trainer is designing an annual plan for a competitive tennis player. The macrocycle includes pre-season, in-season, and off-season phases. Where in the OPT model should the athlete spend the MOST time during in-season training?",
      options: [
        { text: "Phase 4 — Maximal Strength, to maintain peak strength levels during competition", explanation: "While some strength maintenance work may occur in-season, spending the majority of in-season time in Phase 4 (high load, long rest, high CNS demand) is impractical and risks fatigue interfering with performance.", correct: false },
        { text: "Phase 1 and Phase 2 — to maintain movement quality and strength endurance without excessive fatigue", explanation: "Correct. During in-season training, athletes need to maintain the adaptations built in the off-season without accumulating fatigue that would impair competition performance. Phases 1 and 2 are lower in intensity and recovery demand, making them appropriate for in-season maintenance.", correct: true },
        { text: "Phase 5 — Power, because in-season is when athletes need maximum power output", explanation: "Phase 5 training is high-intensity and high-CNS demand. Performing Phase 5 training during peak competition season increases fatigue and injury risk.", correct: false },
        { text: "Active rest only — athletes should not perform structured resistance training during the competitive season", explanation: "Eliminating resistance training during the season leads to detraining. Maintenance training at appropriate intensity and volume is well-supported by sport science and NASM recommendations.", correct: false }
      ],
      correctIndex: 1,
      explanation: "During in-season training, the primary goal shifts from building new adaptations to maintaining off-season gains while minimizing fatigue. NASM recommends Phases 1 and 2 for in-season maintenance — they preserve neuromuscular efficiency and strength endurance at training intensities that allow adequate recovery. Higher-intensity phases (4–5) are reserved for the off-season."
    },
    {
      id: "m3-exam-041",
      topic: "opt-overview",
      pool: "exam",
      stem: "Which variable, when manipulated, has the GREATEST effect on training intensity in resistance training according to NASM's acute variable framework?",
      options: [
        { text: "Rest period duration between sets", explanation: "Rest period duration affects metabolic stress and recovery, which influences training density and hormonal response. However, it is not the primary determinant of training intensity — load (% 1RM) is.", correct: false },
        { text: "Load (% of 1 repetition maximum)", explanation: "Correct. In NASM's acute variable framework, load (expressed as a percentage of the client's 1RM) is the primary determinant of training intensity. Increasing load directly increases the mechanical stress on the neuromuscular system and determines which energy systems and muscle fiber types are preferentially recruited.", correct: true },
        { text: "Repetition tempo (e.g., 2/0/2 vs. 4/2/1)", explanation: "Tempo affects the time under tension and metabolic stress of a set, which influences endurance and hypertrophy adaptations. However, tempo is a secondary variable — load is the primary driver of intensity.", correct: false },
        { text: "Number of sets per exercise", explanation: "Sets determine training volume, not intensity. A client can perform 5 sets at 50% 1RM (high volume, low intensity) or 1 set at 95% 1RM (low volume, high intensity). Volume and intensity are distinct variables.", correct: false }
      ],
      correctIndex: 1,
      explanation: "In NASM's acute variable framework, load (% 1RM) is the primary determinant of training intensity. It dictates motor unit recruitment, energy system utilization, and the type of neuromuscular adaptation that occurs. Other variables (sets, reps, rest, tempo) modulate volume, density, and metabolic stress but are secondary to load in defining intensity."
    },
    {
      id: "m3-exam-042",
      topic: "opt-overview",
      pool: "exam",
      stem: "A trainer wants to change a client's program to target muscular endurance. Which combination of acute variables BEST accomplishes this goal?",
      options: [
        { text: "3 sets × 4 reps at 90% 1RM, 4 min rest", explanation: "This is a maximal strength protocol. High load and very low reps with long rest develops neural drive and maximal force, not muscular endurance.", correct: false },
        { text: "3 sets × 20 reps at 50% 1RM, 30 sec rest", explanation: "Correct. Muscular endurance is best trained with higher reps, lower load, and shorter rest periods. This combination creates the metabolic fatigue and sustained motor unit recruitment that improves a muscle's ability to resist fatigue.", correct: true },
        { text: "5 sets × 6 reps at 82% 1RM, 2 min rest", explanation: "This combination targets strength or hypertrophy (moderate-high load, moderate reps). Reps are too low and load too high for muscular endurance training.", correct: false },
        { text: "4 sets × 8 reps at 75% 1RM, 90 sec rest with explosive concentric", explanation: "This combination sits between hypertrophy and strength with some power intent. The load is too high and reps too low to optimally train muscular endurance.", correct: false }
      ],
      correctIndex: 1,
      explanation: "Muscular endurance acute variables: higher reps (12–20+), lower load (50–70% 1RM), and shorter rest periods (0–60 sec). This combination trains the neuromuscular system's ability to sustain repeated contractions — the physiological basis of muscular endurance. These variables align with Phase 1 and Phase 2 of the OPT model."
    },
    {
      id: "m3-exam-043",
      topic: "opt-overview",
      pool: "exam",
      stem: "A trainer is explaining to a client why rest periods in Phase 4 (3–5 minutes) are so much longer than in Phase 1 (0–90 seconds). Which explanation is MOST accurate?",
      options: [
        { text: "Longer rest in Phase 4 gives the cardiovascular system time to return to resting heart rate, which improves aerobic capacity", explanation: "While heart rate does recover during rest, the primary purpose of long rest in Phase 4 is neuromuscular (ATP-PCr recovery), not cardiovascular adaptation.", correct: false },
        { text: "Phase 4 uses near-maximal loads that deplete phosphocreatine stores; full ATP-PCr system recovery (2–5 min) is required to maintain maximum force output in subsequent sets", explanation: "Correct. Near-maximal efforts (85–100% 1RM) rely heavily on the ATP-PCr (phosphagen) energy system. This system takes 2–5 minutes to replenish. Inadequate rest means incomplete recovery, which reduces force output and undermines the maximal strength stimulus.", correct: true },
        { text: "Phase 4 rest periods are longer to prevent muscle soreness, as heavier weight causes more micro-tears", explanation: "While heavier loads do create more mechanical stress, the length of inter-set rest is determined by energy system recovery needs, not soreness prevention. Muscle soreness (DOMS) is a 24–72 hour phenomenon unaffected by inter-set rest duration.", correct: false },
        { text: "Long rest periods in Phase 4 allow the trainer to provide more corrective feedback and cueing between sets", explanation: "While trainers do provide feedback during rest periods, the rest duration is determined by physiological recovery requirements (ATP-PCr replenishment), not by coaching needs.", correct: false }
      ],
      correctIndex: 1,
      explanation: "Phase 4 Maximal Strength rest periods (3–5 min) are dictated by energy system recovery. Near-maximal efforts (>85% 1RM) deplete the phosphagen (ATP-PCr) system, which requires 2–5 minutes for near-complete replenishment. Insufficient rest results in residual fatigue, reduced force output, and compromised maximal strength stimulus."
    },
    {
      id: "m3-exam-044",
      topic: "opt-overview",
      pool: "exam",
      stem: "A trainer is working with a 45-year-old client who wants to lose body fat and improve cardiovascular endurance. The client has no injury history and passed their PAR-Q. Which OPT phase and training format would BEST serve their initial program?",
      options: [
        { text: "Phase 4 — Maximal Strength, because high-intensity training burns more calories per session", explanation: "While high-intensity training burns more calories per session, Phase 4 is inappropriate for a new deconditioned client regardless of goal. Caloric expenditure should be optimized within appropriate phase parameters.", correct: false },
        { text: "Phase 1 — Stabilization Endurance, potentially using circuit training to elevate caloric expenditure while building movement quality", explanation: "Correct. Phase 1 is the appropriate starting point for all new clients. For a fat-loss and endurance goal, circuit training within Phase 1 can elevate heart rate and caloric expenditure while establishing neuromuscular efficiency.", correct: true },
        { text: "Skip the OPT model entirely and use HIIT training exclusively for fat loss", explanation: "HIIT is not appropriate as the sole training modality for a new client who has not yet established movement quality. The OPT model provides the foundation for safe, effective progression toward any fitness goal.", correct: false },
        { text: "Phase 2 — Strength Endurance, because the goal involves endurance", explanation: "Phase 2 is a valid phase but is not where a new client should start. The word 'endurance' in the client's goal does not map directly to Phase 2 — Phase 1 comes first regardless of goal.", correct: false }
      ],
      correctIndex: 1,
      explanation: "For a new client with fat-loss and cardiovascular endurance goals, Phase 1 Stabilization Endurance with circuit training format is the appropriate starting point. Circuit training elevates heart rate and caloric expenditure while maintaining Phase 1 acute variables. After 4 weeks (or when progression criteria are met), the trainer can advance to Phase 2 or add dedicated cardiovascular training."
    },
    {
      id: "m3-exam-045",
      topic: "opt-overview",
      pool: "exam",
      stem: "Tempo notation in NASM programming is expressed as three numbers (e.g., 4/2/1). What does each number represent, and in which phase would a 4/2/1 tempo MOST likely appear?",
      options: [
        { text: "Concentric/isometric hold/eccentric; most likely in Phase 5 for explosive power development", explanation: "The order is incorrect (eccentric comes first in NASM notation) and a slow 4/2/1 tempo is inappropriate for Phase 5, which emphasizes explosive concentric velocity.", correct: false },
        { text: "Eccentric/isometric hold/concentric; most likely in Phase 1 to increase time under tension and develop neuromuscular control", explanation: "Correct. NASM tempo notation: first number = eccentric (lowering) phase, second = isometric hold at bottom, third = concentric (lifting) phase. A 4/2/1 tempo means 4 sec lowering, 2 sec hold, 1 sec lifting. This slow, controlled tempo is characteristic of Phase 1.", correct: true },
        { text: "Concentric/eccentric/rest; most likely in Phase 2 to increase metabolic stress", explanation: "The tempo notation format described is incorrect. NASM uses eccentric/isometric/concentric. Phase 2 also uses slower controlled tempos but not this format as described here.", correct: false },
        { text: "Sets/reps/rest; this is not tempo notation but rather a shorthand for program design variables", explanation: "This confuses tempo notation with other acute variable shorthand. Tempo refers specifically to the speed of movement phases, not to sets, reps, or rest periods.", correct: false }
      ],
      correctIndex: 1,
      explanation: "NASM tempo notation format: Eccentric (lowering) / Isometric hold / Concentric (lifting). A 4/2/1 tempo = 4 seconds eccentric, 2 seconds isometric hold, 1 second concentric. This slow, deliberate tempo increases time under tension, enhances motor control, and improves proprioception — making it ideal for Phase 1 Stabilization Endurance."
    },
    {
      id: "m3-exam-046",
      topic: "opt-overview",
      pool: "exam",
      stem: "A trainer has a client who has been doing the same Phase 1 program for 8 weeks. The client reports boredom, has plateaued, and shows no movement compensations across all exercises. The trainer decides to continue Phase 1 for 'another few weeks to be safe.' Which program design principle is being VIOLATED?",
      options: [
        { text: "Specificity — the exercises are no longer specific to the client's goals", explanation: "Specificity refers to the principle that training adaptations are specific to the type of stress applied. While relevant, the more directly violated principle is progressive overload — failing to increase the training stimulus after adaptation has occurred.", correct: false },
        { text: "Progressive overload — the training stimulus has not been increased to match the client's adaptation, leading to plateau and stagnation", explanation: "Correct. Progressive overload requires that the training stimulus be continually increased as the client adapts. When a client meets all Phase 1 progression criteria, continuing Phase 1 without progression violates the overload principle and results in accommodation rather than continued adaptation.", correct: true },
        { text: "Individuality — the program is not tailored to the client's specific response to training", explanation: "Individuality is a valid consideration, but it is not the primary principle being violated. The trainer is failing to apply progressive overload, which is the more direct issue.", correct: false },
        { text: "Variation — the program lacks sufficient exercise variety to prevent monotony", explanation: "While adding variety can address boredom, the core issue is not merely variety — it is the failure to increase the training stimulus. Variation without progression does not resolve the plateau or the overload violation.", correct: false }
      ],
      correctIndex: 1,
      explanation: "The SAID principle (Specific Adaptation to Imposed Demands) and the principle of progressive overload require that training stress be increased as the client adapts. When a client demonstrates mastery of Phase 1 and has plateaued, continuing Phase 1 without progression violates progressive overload. The appropriate response is to advance to Phase 2, not extend Phase 1 indefinitely out of excessive caution."
    }
  ]
};
