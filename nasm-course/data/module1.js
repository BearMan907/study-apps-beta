// NASM CPT 7th Edition — Module 1: Human Movement Science
// Structure: topics[].content = markdown string | module.questions[] with topic: "topic-id"

window.NASM_MODULE_1 = {
  id: "human-movement-science",
  number: 1,
  title: "Human Movement Science",
  examWeight: "Chapters 2–3 (~20% of exam)",

  topics: [

    // ─────────────────────────────────────────────────────────────
    // TOPIC 1 — The Kinetic Chain
    // ─────────────────────────────────────────────────────────────
    {
      id: "kinetic-chain",
      title: "The Kinetic Chain",
      media: [
        { type: "image", src: "img/Muscles_anterior_labeled.png", alt: "Anterior muscles labeled", caption: "Major muscles — anterior view. Source: Wikimedia Commons", placement: "bottom" },
        { type: "image", src: "img/Muscle_posterior_labeled.png", alt: "Posterior muscles labeled", caption: "Major muscles — posterior view. Source: Wikimedia Commons", placement: "bottom" }
      ],
      content: `## The Kinetic Chain — Your Body as One Interconnected System

NASM's **kinetic chain** concept is the lens through which you view every client, every movement, and every program you write. It states that the body is not a collection of isolated parts — it is a single, interdependent system where what happens at the foot influences the knee, which influences the hip, which influences the spine and beyond.

NASM defines the kinetic chain as the combination of three integrated systems working together:

| System | Function | Key Structures |
|---|---|---|
| **Nervous System** | The computer — receives input, processes it, and sends motor commands | Brain, spinal cord, peripheral nerves, sensory receptors |
| **Skeletal System** | The frame — provides structure, levers, and protection | 206 bones, joints, cartilage, ligaments |
| **Muscular System** | The engine — generates force and produces movement | Muscles, tendons, fascia |

When all three are working efficiently together, movement is fluid, pain-free, and powerful. When one link breaks down, the others compensate — and compensations are where injuries and chronic pain begin.

<div class="trainer-corner"><strong>Trainer's Corner:</strong> Every time a client complains about knee pain, check their feet first. Flat arches? Feet turning out? That kinetic chain disruption travels straight up to the knee. NASM's whole assessment system exists because of this principle — you're never treating just a symptom; you're finding the source. A trainer who understands the kinetic chain will catch things that a trainer who only knows exercises will completely miss.</div>

---

## The Skeletal System

### The 206 Bones

The adult skeleton contains **206 bones** organized into two divisions:

| Division | Bone Count | What It Includes |
|---|---|---|
| **Axial Skeleton** | 80 | Skull, vertebral column (spine), ribcage, sternum — the central axis |
| **Appendicular Skeleton** | 126 | Arms, legs, shoulder girdle (scapulae + clavicles), pelvic girdle |

<div class="exam-strategy"><strong>Exam Strategy:</strong> Axial = Axis (central column). Appendicular = Appendages (limbs attached to the axis). Numbers to lock in: 80 axial + 126 appendicular = 206 total.</div>

### The Vertebral Column

Your spine is a 33-vertebra stack that balances mobility with protection. Each region has distinct characteristics:

| Region | Number | Location | Key Feature |
|---|---|---|---|
| Cervical | 7 (C1–C7) | Neck | Most mobile region; C1–C2 allows head rotation |
| Thoracic | 12 (T1–T12) | Mid-back | Attaches to 12 pairs of ribs; least mobile |
| Lumbar | 5 (L1–L5) | Low back | Largest vertebrae; bears the most compressive load |
| Sacral | 5 (fused) | Base of spine | Forms the sacrum; fuses between ages 18–30 |
| Coccygeal | 4 (fused) | Tailbone | Vestigial; attachment point for pelvic floor muscles |

<div class="exam-strategy"><strong>Memory Hook:</strong> "7-12-5" for cervical-thoracic-lumbar. Breakfast at 7, lunch at 12, dinner at 5.</div>

### Five Bone Types

Every bone in the body falls into one of five types based on its shape and function:

| Type | Shape | Purpose | Classic Examples |
|---|---|---|---|
| **Long** | Longer than wide | Leverage and movement | Femur (longest bone), humerus, tibia, fibula |
| **Short** | Roughly cube-shaped | Stability + shock absorption | Carpals (wrist bones), tarsals (ankle bones) |
| **Flat** | Thin and broad | Protection + muscle attachment surface | Scapulae, sternum, skull bones |
| **Irregular** | Complex, non-uniform | Specialized function | Vertebrae (stack + protect spinal cord), pelvis |
| **Sesamoid** | Embedded in tendon | Redirects tendon pull + protects tendon | Patella (kneecap) — increases quad mechanical advantage |

---

## Joints (Articulations)

A joint is any point where two or more bones meet. They are classified by the amount of movement they permit:

| Classification | Movement | Structure | Example |
|---|---|---|---|
| **Synarthrosis** | None (immovable) | Bones fused by dense fibrous tissue | Skull sutures (fused in adulthood) |
| **Amphiarthrosis** | Slight (a little give) | Bones connected by cartilage | Intervertebral discs, pubic symphysis |
| **Diarthrosis** (synovial) | Freely movable | Fluid-filled joint cavity + synovial membrane | Knee, hip, shoulder, elbow — every joint you train |

### The Six Types of Synovial Joints

Because diarthrotic joints are where all exercise happens, NASM wants you to know all six subtypes:

| Subtype | Planes of Motion | Movement Allowed | Body Example | Picture This |
|---|---|---|---|---|
| **Ball-and-socket** | All (multiaxial) | Flexion, extension, abduction, adduction, rotation, circumduction | Shoulder (glenohumeral), hip | A joystick — goes every direction and spins |
| **Hinge** | 1 (uniaxial) | Flexion and extension only | Elbow (ulnohumeral), knee, ankle (talocrural) | A door hinge — swings one way only |
| **Pivot** | 1 (rotation only) | Rotation around a single axis | C1–C2 (head rotation), proximal radioulnar joint | A lazy Susan — only spins |
| **Condyloid** | 2 (biaxial) | Flex, extend, abduct, adduct — no rotation | Wrist (radiocarpal), MCP joints (knuckles) | An egg in a spoon — rocks side-to-side and front-to-back |
| **Saddle** | 2 (biaxial + more ROM) | Same as condyloid but greater range | Thumb CMC (base of thumb) | A saddle on a horse — unique grip mobility |
| **Gliding (Plane)** | Non-axial | Sliding / translation | Intercarpal (wrist), AC joint, facet joints | Ice skates — surfaces slide past each other |

<div class="exam-strategy"><strong>High-Yield Fact:</strong> The glenohumeral joint (shoulder) is the most MOBILE joint in the body because it is a ball-and-socket with a shallow socket (glenoid fossa). This mobility comes at the cost of stability — the rotator cuff's job is to compensate for that shallowness.</div>

---

## The Muscular System

### Three Types of Muscle Tissue

| Type | Location | Control | Appearance | Your Job As Trainer |
|---|---|---|---|---|
| **Skeletal** | Attached to bones | Voluntary (you decide) | Striated (striped) | This is what you train |
| **Cardiac** | Heart walls | Involuntary | Striated | Monitor HR; don't overstress it |
| **Smooth** | Blood vessels, organs, gut | Involuntary | Non-striated | Indirect — good nutrition + recovery |

### Muscle Architecture: From Whole Muscle to Sarcomere

Understanding this hierarchy is essential for understanding how muscles produce force:

**Whole Muscle** → wrapped by **Epimysium**
→ **Fascicles** (bundles of fibers) → wrapped by **Perimysium**
→ **Muscle Fibers** (individual cells) → wrapped by **Endomysium**
→ **Myofibrils** (chains of sarcomeres)
→ **Sarcomere** (the contractile unit — contains actin + myosin)

<div class="exam-strategy"><strong>Exam Tip — Connective Tissue Layers:</strong> Epi = whole muscle | Peri = fascicle bundle | Endo = individual fiber. Think EPE: Every Personal trainer understands anatomy End-to-end.</div>

### The Sarcomere and Sliding Filament Theory

The **sarcomere** is the smallest functional unit of muscle. It is bounded by Z-lines and contains:
- **Actin** (thin filaments) — anchored at Z-lines
- **Myosin** (thick filaments) — in the center, with cross-bridge "heads"

**How a muscle contracts:**
1. Motor neuron fires → releases **acetylcholine** at the neuromuscular junction
2. Action potential travels along the muscle fiber membrane
3. Calcium floods out of the **sarcoplasmic reticulum**
4. Calcium binds **troponin**, which moves **tropomyosin** off the actin binding sites
5. Myosin cross-bridges attach to actin and perform a **power stroke** — pulling actin toward the center
6. Sarcomere shortens → fiber shortens → muscle contracts
7. **ATP** is required to detach the cross-bridge and reset for the next stroke

<div class="exam-strategy"><strong>Classic Exam Trap:</strong> You need ATP to RELAX a muscle (to detach the cross-bridge), not just to contract it. Rigor mortis happens when ATP runs out after death — myosin can't detach from actin, so the body locks up.</div>

### Muscle Fiber Types

All skeletal muscle fibers fall into three types based on their metabolic profile and speed:

| Property | Type I | Type IIa | Type IIx |
|---|---|---|---|
| Also called | Slow-twitch, oxidative | Fast-twitch oxidative-glycolytic | Fast-twitch glycolytic |
| Contraction speed | Slow | Fast | Very fast |
| Fatigue resistance | High (fatigue-resistant) | Moderate | Low (fatigues quickly) |
| Mitochondria | Many | Moderate | Few |
| ATP source | Primarily aerobic (oxidative) | Mixed | Primarily anaerobic (glycolytic) |
| Primary use | Endurance, posture, walking | Moderate-intensity strength + endurance | Sprinting, power, 1RM lifts |
| OPT Phase trained | Phase 1 | Phases 1–3 | Phases 3–5 |

<div class="exam-strategy"><strong>Postural muscles are predominantly Type I</strong> — the soleus, deep spinal erectors, and hip external rotators hold you upright all day without fatiguing. Power muscles (gastrocnemius, biceps, quadriceps) have more Type II fibers.</div>

---

## The Nervous System

The nervous system is the body's command-and-control network. Every muscle contraction starts with a nerve signal.

| Division | Components | Function |
|---|---|---|
| **CNS** (Central) | Brain + spinal cord | Processes all sensory input; generates all motor commands |
| **PNS** (Peripheral) | All nerves outside CNS | Highway system carrying signals to and from the body |
| **Somatic** | Motor neurons to skeletal muscle | Voluntary movement — under your conscious control |
| **Autonomic** | Sympathetic + Parasympathetic | Fight-or-flight vs. rest-and-digest; involuntary |

### Critical Sensory Receptors (HEAVILY Tested)

These four receptors form the hardware of proprioception and reflex control:

| Receptor | Location | Detects | Reflex Response | Clinical Use |
|---|---|---|---|---|
| **Muscle spindles** | Inside muscle belly, parallel to fibers | Rate of muscle *lengthening* | Reflexive contraction (stretch reflex) | Explains why bouncing during a stretch is counterproductive |
| **Golgi Tendon Organs (GTO)** | Muscle-tendon junction | Excessive muscle *tension* | Reflexive relaxation (autogenic inhibition) | Basis for foam rolling and PNF stretching |
| **Mechanoreceptors** | Joint capsules, ligaments, skin | Joint position, pressure, movement velocity | Feed proprioceptive information to CNS | Trained in Phase 1 with balance exercises |
| **Nociceptors** | All tissues | Pain / tissue damage | Pain perception, guarding | Monitor pain during training; refer when needed |

<div class="exam-strategy"><strong>The Most Tested Distinction on Module 1:</strong>
- **Muscle spindle → detects STRETCH → causes CONTRACTION** (stretch reflex / myotatic reflex)
- **GTO → detects TENSION → causes RELAXATION** (autogenic inhibition)

Foam rolling works because sustained pressure activates the GTO → autogenic inhibition → the muscle relaxes → greater range of motion. This is why you foam roll BEFORE stretching, not after.</div>

### Proprioception and Neuromuscular Efficiency

**Proprioception** is the body's ability to sense its own position in space. It is derived from the constant stream of sensory data flowing from mechanoreceptors in joints, muscles, and tendons to the brain.

**Neuromuscular efficiency** is the nervous system's ability to recruit the correct muscles, in the correct sequence, with the correct force and timing to produce smooth, coordinated movement.

Both are primary training targets in **Phase 1 of the OPT model**. Unstable surface exercises, single-leg movements, and slow-tempo exercises all challenge proprioception and improve neuromuscular efficiency — creating a safer, stronger movement foundation for heavier training later.

<div class="trainer-corner"><strong>Trainer's Corner:</strong> Phase 1 often feels "too easy" to new clients who want to jump straight to heavy lifting. Explain it this way: "We're training your nervous system before your muscles — that's what prevents injury when you eventually go heavy." Single-leg balance work that feels boring in week 2 is the reason they'll squat safely at 80% of their max in month 4. The foundation you build here is invisible until something goes wrong without it.</div>
`
    },

    // ─────────────────────────────────────────────────────────────
    // TOPIC 2 — Neuromuscular System & Exercise Physiology
    // ─────────────────────────────────────────────────────────────
    {
      id: "exercise-physiology",
      title: "Exercise Physiology & Energy Systems",
      media: [
        { type: "youtube", id: "2TE_5eEoHSs", title: "ATP Energy Systems Explained", placement: "bottom" }
      ],
      content: `## Exercise Physiology — How the Body Powers Movement

Understanding how the body produces and uses energy is foundational for designing effective programs, explaining training adaptations to clients, and understanding why different types of exercise produce different results.

---

## ATP: The Only Currency Your Muscles Accept

**Adenosine Triphosphate (ATP)** is the body's universal energy molecule. Muscles cannot directly use calories from food — food must first be converted into ATP. Every muscular contraction, from a twitch of your pinky finger to a 500-pound deadlift, requires ATP.

The critical thing to understand: **the body stores only 2–3 seconds of immediately available ATP.** The three energy systems exist for one purpose — to continuously regenerate ATP so you can keep moving.

---

## The Three Energy Systems

| System | Common Names | Fuel Used | Duration | Intensity | Needs Oxygen? |
|---|---|---|---|---|---|
| **Phosphagen** | ATP-PC, Creatine Phosphate | Creatine phosphate (CP) stored in muscle | 0–10 seconds | Maximal | No |
| **Glycolytic** | Anaerobic glycolysis, Lactic acid | Blood glucose + muscle glycogen | 10 sec – 2 min | Very high | No |
| **Oxidative** | Aerobic system | Carbohydrates + fats + small amounts of protein | 2+ minutes | Low–moderate | Yes |

### System 1: The Phosphagen System (ATP-PC)

This is your body's emergency power supply — the fastest way to get ATP, but it runs out almost instantly.

- Uses **creatine phosphate (CP)** stored directly in muscle fibers
- Provides energy at 2–3× the rate of glycolysis
- Powers the first **10 seconds of maximal effort** — a 100m sprint start, a 1RM deadlift, an explosive jump
- Once depleted, requires **3–5 minutes to fully replenish** (critical for Phase 4/5 rest intervals)

<div class="exam-strategy"><strong>Why Phase 4 rests 3–5 minutes:</strong> Phase 4 Maximal Strength training relies entirely on the phosphagen system. If you rest only 60 seconds, CP stores are only ~50% replenished — you cannot produce truly maximal force. This is why bodybuilders (who rest 60 seconds) are not powerlifters (who rest 5 minutes).</div>

### System 2: The Glycolytic System (Anaerobic)

When the phosphagen system runs dry, glycolysis takes over. It breaks down glucose (from blood) or glycogen (stored in muscles and liver) into pyruvate, generating ATP without oxygen.

- Faster than aerobic but slower than phosphagen
- Powers **10 seconds to approximately 2 minutes** of high-intensity work
- Produces **lactate + hydrogen ions (H⁺)** as byproducts
- The burning sensation in muscles is from **H⁺ ion accumulation** lowering muscle pH — NOT from lactate itself
- Lactate is actually a usable fuel that can be shuttled to other tissues

### System 3: The Oxidative System (Aerobic)

For anything lasting more than 2 minutes, the oxidative system is the workhorse. It uses oxygen to extract enormous amounts of ATP from carbohydrates and fats through three linked processes:

**Glycolysis → Krebs Cycle → Electron Transport Chain**

- Produces up to **32 ATP per glucose molecule** (compared to only 2 from anaerobic glycolysis)
- Can use both **carbohydrates** (glycogen) and **fats** (free fatty acids) as fuel
- Fat provides more ATP per gram (9 kcal/g vs. 4 kcal/g for carbs) but requires more oxygen and processes more slowly
- Protein contributes ≈5% of fuel during prolonged exercise (especially when glycogen is depleted)

---

## Cardiorespiratory Responses to Exercise

When exercise begins, the body immediately makes adjustments to deliver more oxygen to working muscles:

| Variable | What Happens | Why |
|---|---|---|
| Heart rate (HR) | Increases immediately | More blood pumped per minute |
| Stroke volume (SV) | Increases (up to moderate intensity) | More blood ejected per heartbeat |
| **Cardiac Output (Q)** | Increases dramatically | **Q = HR × SV** — the total volume of blood/min |
| Breathing rate | Increases | More O₂ in, more CO₂ out |
| Systolic blood pressure | Increases | Greater cardiac output pushes harder on arterial walls |
| Blood redistribution | Shifts from viscera to muscles | Vasodilation in working muscles, vasoconstriction in gut |

**Cardiac Output Formula (HIGH-YIELD):** Q = HR × SV

---

## Ventilatory Thresholds (VT1 and VT2)

NASM uses two ventilatory thresholds to guide cardiorespiratory programming:

| Threshold | Description | What It Feels Like | Training Zone |
|---|---|---|---|
| **VT1** | First ventilatory threshold — breathing noticeably increases | Breathing harder, but can still hold a conversation | Upper Zone 1 / lower Zone 2 |
| **VT2** | Second ventilatory threshold — labored breathing | Cannot sustain a conversation; feels "hard" | Zone 3 |

### The Three Training Zones

| Zone | % HRmax | Perceived Exertion | Description |
|---|---|---|---|
| **Zone 1** | 65–75% | Light | Full conversation possible; fat-burning, recovery, base building |
| **Zone 2** | 76–85% | Moderate | Short phrases only; aerobic efficiency; tempo work |
| **Zone 3** | 86–95% | Hard | Labored breathing; cannot converse; interval training |

**Estimating HRmax:** 220 − age (NASM standard formula)

**Karvonen Formula for Target HR:**
Target HR = [(HRmax − HRresting) × % intensity] + HRresting

---

## Key Cardiorespiratory Terms

**VO₂ Max** — The maximum rate at which the body can consume oxygen. The gold standard measure of aerobic fitness. Expressed in mL/kg/min. Improved by consistent cardiorespiratory training.

**EPOC (Excess Post-Exercise Oxygen Consumption)** — The elevated oxygen consumption above resting levels that persists after exercise ends. Often called the "afterburn effect." Higher-intensity exercise (Zones 2–3, HIIT) produces greater EPOC, contributing to total caloric expenditure beyond the workout.

---

## Training Adaptations

With consistent training, the body adapts predictably. Understanding adaptations helps you explain results to clients and set realistic expectations.

### Cardiovascular Adaptations (Aerobic Training)

| Adaptation | Effect | Client Benefit |
|---|---|---|
| Increased stroke volume | Heart pumps more per beat | Greater cardiac efficiency |
| Cardiac hypertrophy (eccentric) | Left ventricle enlarges | More blood volume per beat |
| Decreased resting heart rate | Heart beats fewer times to circulate same blood | Classic sign of fitness — many athletes below 60 bpm |
| Increased capillary density | More oxygen delivery to muscles | Better endurance, faster recovery |
| Increased mitochondrial density | More aerobic energy factories per fiber | Greater fat oxidation, better VO₂ max |

### Muscular Adaptations (Resistance Training)

| Adaptation | Timing | Mechanism |
|---|---|---|
| **Neural adaptations** (strength gains) | Weeks 1–8 | Better motor unit recruitment + rate coding. Size change minimal. |
| **Hypertrophy** (size gains) | After ~6–8 weeks | Increased actin/myosin proteins, satellite cell activity |
| **Connective tissue strengthening** | Weeks 4–16 | Tendons and ligaments adapt more slowly than muscle |
| **Bone density increase** | Months to years | Mechanical loading stimulates osteoblast activity |

<div class="exam-strategy"><strong>Neural vs. Structural Adaptation:</strong> The first 6–8 weeks of strength training produce strength gains WITHOUT significant muscle size change — these are neural adaptations. This is why a new client can get dramatically stronger in their first month before looking noticeably different. Emphasize this to beginners who are discouraged that they don't "look bigger" yet.</div>

---

## EPOC — The Afterburn Effect

EPOC is the caloric expenditure above resting metabolic rate that continues after the workout ends. The body uses oxygen to:
- Restore ATP and creatine phosphate levels
- Clear lactate and H⁺ ions
- Return temperature, heart rate, and hormones to baseline
- Repair micro-damaged tissue

**High-intensity training (especially intervals) produces the greatest EPOC** — sometimes persisting for 24–48 hours post-training. This is a key benefit of HIIT protocols for clients focused on fat loss or metabolic conditioning.`
    },

    // ─────────────────────────────────────────────────────────────
    // TOPIC 3 — Biomechanics & Planes of Motion
    // ─────────────────────────────────────────────────────────────
    {
      id: "biomechanics",
      title: "Biomechanics & Planes of Motion",
      media: [
        { type: "youtube", id: "BikRueY7YF4", title: "Planes of Motion & Biomechanics (Show Up Fitness)", placement: "bottom" }
      ],
      content: `## Biomechanics — The Physics of Movement

Biomechanics applies physics to the human body. As a NASM trainer, you use biomechanics knowledge every session — when you coach a squat, identify a compensation, or explain why an exercise produces a specific adaptation. The exam tests this section consistently.

---

## The Three Planes of Motion

Every human movement occurs in one or more of three imaginary planes that divide the body:

| Plane | Divides Body Into | Primary Movements | Example Exercises |
|---|---|---|---|
| **Sagittal** | Left and right halves | Flexion, extension, dorsiflexion, plantarflexion | Squats, deadlifts, bicep curls, running, cycling |
| **Frontal (Coronal)** | Front and back halves | Abduction, adduction, lateral flexion, inversion, eversion | Lateral lunges, lateral raises, side shuffles, lateral band walks |
| **Transverse** | Upper and lower halves | Internal/external rotation, horizontal abduction/adduction, rotation | Cable rotations, medicine ball rotational throws, golf swings |

<div class="exam-strategy"><strong>Most training is sagittal plane dominant</strong> — squats, deadlifts, rows, presses. A well-designed NASM program includes all three planes for complete athletic preparation. The frontal and transverse planes are critically undertrained in most people.</div>

---

## Joint Actions — The Language of Movement

Every exercise is a combination of these joint actions. You must be able to name what's happening at every joint during any movement:

| Action | Definition | Example |
|---|---|---|
| **Flexion** | Decreasing joint angle | Knee bending in squat descent |
| **Extension** | Increasing joint angle | Knee straightening in squat ascent |
| **Hyperextension** | Extension beyond neutral | Lumbar extension in a back bend |
| **Abduction** | Moving away from body's midline | Lateral raise (arm moving away from side) |
| **Adduction** | Moving toward body's midline | Arm returning to side from lateral raise |
| **Internal rotation** | Rotating toward midline | Turning femur inward |
| **External rotation** | Rotating away from midline | Turning femur outward |
| **Circumduction** | Circular combination of all above | Arm circles |
| **Dorsiflexion** | Pulling toes toward shin (ankle) | Walking uphill, bottom of squat |
| **Plantarflexion** | Pointing toes downward (ankle) | Calf raise top position |
| **Inversion** | Sole facing inward | Ankle rolling inward (sprain mechanism) |
| **Eversion** | Sole facing outward | Overpronation compensation |
| **Pronation** | Palm turning down (forearm); medial roll (foot) | Turning doorknob left |
| **Supination** | Palm turning up (forearm); lateral roll (foot) | Turning doorknob right; holding a bowl of soup |
| **Elevation** | Moving scapula/mandible upward | Shoulder shrug |
| **Depression** | Moving scapula/mandible downward | Shrug release |
| **Protraction** | Scapula moving away from spine | Rounding shoulders forward |
| **Retraction** | Scapula moving toward spine | Squeezing shoulder blades together |

---

## Lever Systems in the Human Body

Muscles use bones as **levers** to create movement. Understanding levers explains why some movements feel harder than others, and why technique matters so much for efficiency and safety.

All levers have three components:
- **Fulcrum (F)** — the pivot point (the joint)
- **Force (Fo)** — the muscle's effort
- **Load (L)** — the resistance being moved (body weight, external load)

| Lever Class | Arrangement | Body Example | Characteristics |
|---|---|---|---|
| **First class** | F–Fo–L or L–Fo–F | Head nodding (atlantooccipital joint is fulcrum, neck muscles apply force, head is load) | Balanced; can favor either force or speed |
| **Second class** | F–L–Fo | Calf raise (ball of foot = fulcrum, body weight = load in middle, calf applies force at heel) | Mechanical advantage — can lift heavy loads |
| **Third class** | F–Fo–L | **Most muscles in the body** — bicep curl (elbow joint = fulcrum, bicep insertion = force, hand = load) | Disadvantageous for force but advantageous for speed and ROM |

<div class="exam-strategy"><strong>Third-class levers dominate the human body</strong> — this is why strength training requires muscular effort far exceeding the weight being lifted. The trade-off for poor mechanical advantage is speed and range of motion — our muscles insert close to the joint so they can produce fast, full-range movements. A bicep inserting at the forearm rather than the wrist is weaker but faster.</div>

---

## Length-Tension Relationship

A muscle produces its **maximum force** at its **optimal resting length** — the point where there is maximum overlap between actin and myosin filaments.

- **Too short (over-contracted):** Filaments are crammed together; cross-bridges can't form efficiently → force drops
- **Optimal length:** Maximum filament overlap → maximum cross-bridge formation → maximum force
- **Too long (overstretched):** Filaments barely overlap; myosin can't reach actin → force drops

**Why this matters clinically:** Muscles stuck in chronically shortened or lengthened positions (due to poor posture or movement compensations) cannot operate at their optimal length. This is why someone with anterior pelvic tilt and chronically shortened hip flexors generates less hip flexor force than someone with ideal posture — even with the same muscle size.

---

## Force-Velocity Relationship

There is an **inverse relationship** between the speed of muscle contraction and the force it can produce:

| Contraction Speed | Force Output | Training Application |
|---|---|---|
| Isometric (no movement) | Maximum | Rehabilitation, co-contraction holds |
| Very slow eccentric | Near-maximum | Eccentric overloading, injury prevention |
| Slow-moderate (Phase 1–3) | High | Hypertrophy, strength development |
| Fast/explosive (Phase 5) | Lower absolute force, but high power | Power training, athletics |

**Power = Force × Velocity** — to maximize power you need BOTH strength (force) AND speed (velocity). This is why you must build a strength foundation (Phases 1–4) before training for power (Phase 5).

---

## The SAID Principle

**SAID** = **Specific Adaptation to Imposed Demands**

The body adapts precisely to the type of stress you place on it. Training adaptations are specific to:
- The movement pattern trained (squat skill builds squat strength, not bench press strength)
- The speed of movement (slow training builds slow-speed strength; explosive training builds power)
- The range of motion trained (strength only transfers within the trained ROM)
- The energy system challenged (aerobic training improves aerobic capacity, not sprint speed)

<div class="exam-strategy"><strong>SAID in practice:</strong> If a client wants to improve their golf swing, the most effective training targets the rotational power pattern at the speed needed for a golf swing — not just general strength work. General fitness has carryover, but specific performance requires specific training.</div>

---

## Force Couples

A **force couple** is when two or more muscles on opposite sides of a joint work together to produce rotation or provide stability without causing unwanted movement. When one muscle in a force couple becomes overactive and its partner becomes underactive, the joint moves in the direction of the dominant pull.

**Key force couples tested on NASM:**

| Region | Force Couple | Imbalance Produces |
|---|---|---|
| Scapula | Serratus anterior + lower/middle trapezius | Disrupted scapular movement, impingement risk |
| Pelvis | Glutes + hip flexors (front-to-back) | Anterior or posterior pelvic tilt |
| Pelvis | Glute medius + adductors (side-to-side) | Lateral pelvic tilt, knee valgus |
| Lumbar | Abdominals + spinal erectors | Excessive lordosis or kyphosis |`
    },

    // ─────────────────────────────────────────────────────────────
    // TOPIC 4 — Nutrition Fundamentals
    // ─────────────────────────────────────────────────────────────
    {
      id: "nutrition-fundamentals",
      title: "Nutrition Fundamentals",
      content: `## Nutrition Fundamentals — NASM Chapter 3

Personal trainers play an important role in supporting healthy eating habits — but always within scope of practice. NASM expects you to understand macronutrients, energy balance, hydration, and when to refer to a Registered Dietitian (RD).

---

## Macronutrients

| Macronutrient | Calories/gram | Primary Role | AMDR (% of total calories) |
|---|---|---|---|
| **Carbohydrates** | 4 kcal/g | Preferred fuel for the brain and high-intensity exercise; stored as glycogen | 45–65% |
| **Protein** | 4 kcal/g | Tissue repair, muscle synthesis, enzymes, hormones, immune function | 10–35% |
| **Fat** | 9 kcal/g | Hormones, cell membranes, fat-soluble vitamin absorption, long-duration fuel | 20–35% |
| **Alcohol** | 7 kcal/g | No essential function; impairs recovery and sleep | Not recommended |

**AMDR** = Acceptable Macronutrient Distribution Range (from Dietary Reference Intakes)

### Carbohydrates in Depth

- **Simple carbohydrates** (sugars, white bread, fruit juice) — digest quickly, rapid blood glucose spike
- **Complex carbohydrates** (oats, sweet potato, brown rice, vegetables) — digest slowly, sustained energy
- Stored in muscles and liver as **glycogen** (total ~500g: ~400g muscle, ~100g liver)
- Glycogen is the PRIMARY fuel for moderate-to-high-intensity exercise
- Depleted glycogen = fatigue, decreased performance, reduced brain function

### Protein in Depth

- Built from **20 amino acids** — 9 are **essential** (body cannot make them; must come from food)
- **9 essential amino acids:** histidine, isoleucine, leucine, lysine, methionine, phenylalanine, threonine, tryptophan, valine
- General recommendations for active individuals: **1.4–2.0 g/kg body weight/day** (NASM standard)
- Best sources: chicken, fish, eggs, beef, dairy, Greek yogurt, legumes, soy, tofu

### Fat in Depth

| Fat Type | Sources | Effect on Health |
|---|---|---|
| **Saturated fat** | Butter, lard, fatty meats, coconut oil | Raises LDL cholesterol; limit intake |
| **Monounsaturated (MUFA)** | Olive oil, avocado, almonds | Cardioprotective; recommended |
| **Polyunsaturated (PUFA)** | Fish, flaxseed, walnuts | Includes omega-3 (anti-inflammatory) and omega-6 |
| **Trans fat** | Partially hydrogenated oils (processed foods) | Raises LDL, lowers HDL; avoid entirely |
| **Essential fatty acids** | Must come from diet — omega-3 (ALA, EPA, DHA) and omega-6 (LA) | Critical for inflammation, brain function |

---

## Energy Balance

**Energy balance = Calories IN vs. Calories OUT**

| State | Intake vs. Output | Body Composition Effect |
|---|---|---|
| **Caloric surplus** | More in than out | Weight gain (primarily fat + some muscle) |
| **Caloric deficit** | More out than in | Weight loss (fat loss + possible muscle loss if too severe) |
| **Energy balance** | Equal | Weight maintenance |

**1 pound of body fat ≈ 3,500 calories** (standard reference for weight management planning)

### Components of Total Daily Energy Expenditure (TDEE)

| Component | Abbreviation | % of TDEE | Description |
|---|---|---|---|
| **Basal Metabolic Rate** | BMR | 60–75% | Calories burned at complete rest — breathing, heartbeat, cell maintenance |
| **Thermic Effect of Food** | TEF | 5–10% | Energy used to digest, absorb, and process food (protein has highest TEF ~25–30%) |
| **Exercise Energy Expenditure** | EEE | 15–30% | Calories burned during planned physical activity |
| **Non-Exercise Activity Thermogenesis** | NEAT | Highly variable | All movement outside planned exercise — walking, fidgeting, standing, household tasks |

<div class="exam-strategy"><strong>NEAT is often overlooked</strong> but can vary by up to 2,000 kcal/day between individuals. This is a big reason why two people with the same exercise program get different results — their NEAT levels are drastically different.</div>

---

## Hydration

Water is involved in virtually every biological process. Even mild dehydration degrades performance significantly.

### Functions of Water
- Temperature regulation (sweating)
- Nutrient and oxygen transport through blood
- Joint lubrication (component of synovial fluid)
- Muscle contractions (muscle tissue is ~75% water)
- Cognitive function and reaction time

### Dehydration Effects on Performance

| Dehydration Level (% Body Weight) | Effect |
|---|---|
| 1–2% | Measurable impairment in cognitive function; increased RPE |
| 2–3% | Noticeably decreased strength and endurance performance |
| 3–5% | Significant performance decline; elevated heart rate; impaired thermoregulation |
| >5% | Heat illness risk; dangerous; potential cardiac stress |

### Hydration Guidelines
- **Baseline:** 0.5–1 oz per pound of body weight per day under normal conditions
- **Exercise:** Add 16–24 oz per hour of moderate-to-intense exercise
- **Urine color check:** Pale yellow = well hydrated | Dark yellow = dehydrated | Clear = overhydrated

---

## Scope of Practice: Nutrition

This is one of the most important scope-of-practice areas on the NASM exam.

| A NASM-CPT CAN: | A NASM-CPT CANNOT: |
|---|---|
| Provide general nutrition information (USDA MyPlate, dietary guidelines) | Create individualized meal plans |
| Recommend appropriate fluid intake | Diagnose nutritional deficiencies |
| Encourage fruit and vegetable intake | Prescribe specific diets for medical conditions |
| Refer to healthy food choices | Provide medical nutrition therapy |
| Encourage the client to see a Registered Dietitian | Treat eating disorders |

<div class="exam-strategy"><strong>Exam pattern:</strong> Any question that asks what to do when a client has a medical condition (diabetes, heart disease, kidney disease) AND a nutrition question → refer to a Registered Dietitian (RD) or physician. Full stop. Do not create a meal plan, regardless of what certification you hold.</div>`
    }

  ], // end topics

  // ─────────────────────────────────────────────────────────────
  // MODULE-LEVEL QUESTIONS (linked to topics via "topic" field)
  // ─────────────────────────────────────────────────────────────
  questions: [

    // ── Kinetic Chain ──
    {
      id: "kc-q1", topic: "kinetic-chain",
      stem: "NASM defines the kinetic chain as the integration of which three systems?",
      options: ["A) Muscular, cardiovascular, and respiratory systems", "B) Nervous, skeletal, and muscular systems", "C) Connective tissue, bone, and nervous systems", "D) Muscular, skeletal, and endocrine systems"],
      correctIndex: 1,
      explanation: "NASM defines the kinetic chain as the combination of the nervous, skeletal, and muscular systems working together to produce efficient, pain-free movement."
    },
    {
      id: "kc-q2", topic: "kinetic-chain",
      stem: "Which connective tissue layer wraps an individual muscle fiber?",
      options: ["A) Epimysium", "B) Perimysium", "C) Endomysium", "D) Fascia"],
      correctIndex: 2,
      explanation: "The endomysium is the innermost connective tissue layer, wrapping each individual muscle fiber. Perimysium wraps fascicles (bundles), and epimysium wraps the entire muscle."
    },
    {
      id: "kc-q3", topic: "kinetic-chain",
      stem: "A Golgi Tendon Organ (GTO) detects excessive muscle tension and triggers:",
      options: ["A) A stretch reflex causing the muscle to contract", "B) Autogenic inhibition causing the muscle to relax", "C) Reciprocal inhibition of the antagonist muscle", "D) A pain response through nociceptor activation"],
      correctIndex: 1,
      explanation: "GTOs detect excessive muscle tension and trigger autogenic inhibition — a reflexive relaxation of that muscle. This is the mechanism by which foam rolling and prolonged stretching produce muscle relaxation."
    },
    {
      id: "kc-q4", topic: "kinetic-chain",
      stem: "The shoulder (glenohumeral) joint is classified as what type of synovial joint?",
      options: ["A) Hinge joint", "B) Condyloid joint", "C) Ball-and-socket joint", "D) Pivot joint"],
      correctIndex: 2,
      explanation: "The glenohumeral joint is a ball-and-socket joint — the most mobile synovial joint type, allowing movement in all planes plus rotation. This mobility comes at the cost of stability, which is why rotator cuff strength is so important."
    },
    {
      id: "kc-q5", topic: "kinetic-chain",
      stem: "During the sliding filament theory of muscle contraction, what is calcium's role?",
      options: ["A) Calcium fuels the myosin power stroke directly", "B) Calcium binds troponin, moving tropomyosin to expose actin binding sites", "C) Calcium signals the motor neuron at the neuromuscular junction", "D) Calcium bonds actin filaments to Z-lines permanently during contraction"],
      correctIndex: 1,
      explanation: "Calcium is released from the sarcoplasmic reticulum in response to a nerve signal. It binds troponin, which causes tropomyosin to shift off the actin binding sites, allowing myosin cross-bridges to attach and perform the power stroke."
    },
    {
      id: "kc-q6", topic: "kinetic-chain",
      stem: "Which muscle fiber type is MOST resistant to fatigue and is primarily recruited during low-intensity, prolonged activity?",
      options: ["A) Type IIx", "B) Type IIa", "C) Type I", "D) Type IIb"],
      correctIndex: 2,
      explanation: "Type I (slow-twitch oxidative) fibers have the most mitochondria and rely on aerobic metabolism, making them extremely fatigue-resistant. They are the primary fibers used for endurance activities and postural stabilization."
    },
    {
      id: "kc-q7", topic: "kinetic-chain",
      stem: "A muscle spindle responds to rapid muscle lengthening by:",
      options: ["A) Relaxing the muscle to prevent tearing (autogenic inhibition)", "B) Reflexively contracting the muscle to resist the stretch", "C) Activating the antagonist muscle to assist the stretch", "D) Sending a pain signal to slow the movement"],
      correctIndex: 1,
      explanation: "Muscle spindles detect the rate and magnitude of muscle stretch. When activated by rapid lengthening, they trigger the stretch reflex (myotatic reflex) — an immediate reflexive contraction to resist the unwanted stretch. This is why bouncing during static stretching is counterproductive."
    },
    {
      id: "kc-q8", topic: "kinetic-chain",
      stem: "The adult vertebral column has how many vertebrae, and in what order from top to bottom?",
      options: ["A) 30 vertebrae — Cervical (5), Thoracic (12), Lumbar (8), Sacral (5)", "B) 33 vertebrae — Cervical (7), Thoracic (12), Lumbar (5), Sacral (5 fused), Coccygeal (4 fused)", "C) 26 vertebrae — Cervical (7), Thoracic (7), Lumbar (5), Sacral (5), Coccygeal (2)", "D) 33 vertebrae — Cervical (12), Thoracic (7), Lumbar (5), Sacral (5), Coccygeal (4)"],
      correctIndex: 1,
      explanation: "The spine has 33 vertebrae: 7 cervical (neck), 12 thoracic (mid-back, attaches to ribs), 5 lumbar (low back, largest), 5 sacral (fused into sacrum), and 4 coccygeal (fused tailbone). The '7-12-5' rule covers the mobile regions."
    },
    {
      id: "kc-q9", topic: "kinetic-chain",
      stem: "Neuromuscular efficiency is BEST defined as:",
      options: ["A) The maximum force a muscle can produce in a single contraction", "B) The ratio of Type I to Type II muscle fibers in a given muscle", "C) The nervous system's ability to recruit the correct muscles, in the correct sequence, with the correct force and timing", "D) The speed at which nerve impulses travel along motor neurons"],
      correctIndex: 2,
      explanation: "NASM defines neuromuscular efficiency as the ability of the nervous system to recruit the correct muscles in the correct sequence with the correct force and timing. This is the primary training goal of Phase 1 — not strength or size, but movement quality."
    },
    {
      id: "kc-q10", topic: "kinetic-chain",
      stem: "The patella (kneecap) is classified as which type of bone?",
      options: ["A) Short bone", "B) Flat bone", "C) Sesamoid bone", "D) Irregular bone"],
      correctIndex: 2,
      explanation: "The patella is a sesamoid bone — embedded within the quadriceps tendon. Its function is to redirect the tendon's pull and increase the mechanical advantage of the quadriceps during knee extension."
    },
    {
      id: "kc-q11", topic: "kinetic-chain",
      stem: "Intervertebral discs and the pubic symphysis are examples of which joint classification?",
      options: ["A) Synarthrosis — immovable fibrous joints", "B) Amphiarthrosis — slightly movable cartilaginous joints", "C) Diarthrosis — freely movable synovial joints", "D) Gliding joints — non-axial synovial joints"],
      correctIndex: 1,
      explanation: "Amphiarthrotic joints are slightly movable and connected by cartilage. Intervertebral discs allow minimal movement at each level but collectively allow the spine to bend significantly. The pubic symphysis similarly allows slight give for childbirth."
    },
    {
      id: "kc-q12", topic: "kinetic-chain",
      stem: "According to the NASM kinetic chain concept, a foot/ankle dysfunction most directly affects which joint(s)?",
      options: ["A) Only the ankle — dysfunction is contained to the local joint", "B) The knee and hip above it, due to the interconnected nature of the kinetic chain", "C) Only the lumbar spine, as it compensates for foot problems", "D) Only the hip, because the ankle and knee are isolated segments"],
      correctIndex: 1,
      explanation: "The kinetic chain principle states that dysfunction at one link affects all links above and below. Limited ankle dorsiflexion, for example, causes the knee to compensate (valgus), which affects hip mechanics, which affects lumbar load — a full-chain consequence from a foot problem."
    },

    // ── Exercise Physiology ──
    {
      id: "ep-q1", topic: "exercise-physiology",
      stem: "Which energy system is the primary fuel source for a maximal 6-second sprint?",
      options: ["A) Oxidative system — aerobic energy is always dominant", "B) Glycolytic system — anaerobic glycolysis powers short efforts", "C) Phosphagen system (ATP-PC) — immediate energy from creatine phosphate", "D) Glycolytic and oxidative systems equally"],
      correctIndex: 2,
      explanation: "The phosphagen system (ATP-PC) provides immediate ATP from creatine phosphate stored in muscle. It dominates maximal-effort activities up to about 10 seconds — like a 6-second sprint, a heavy 1RM attempt, or an explosive jump."
    },
    {
      id: "ep-q2", topic: "exercise-physiology",
      stem: "Cardiac output is calculated by which formula?",
      options: ["A) Q = VO₂ max / body weight", "B) Q = Heart Rate × Stroke Volume", "C) Q = Systolic BP − Diastolic BP", "D) Q = HRmax − HRresting"],
      correctIndex: 1,
      explanation: "Cardiac Output (Q) = Heart Rate × Stroke Volume. This is the total volume of blood the heart pumps per minute. A key NASM formula tested directly on the exam."
    },
    {
      id: "ep-q3", topic: "exercise-physiology",
      stem: "The burning sensation in muscles during high-intensity exercise is primarily caused by:",
      options: ["A) Lactic acid accumulating in the muscle fibers and irritating them", "B) Depletion of creatine phosphate stores", "C) Hydrogen ion (H⁺) accumulation from anaerobic glycolysis lowering muscle pH", "D) Oxygen starvation causing muscle fiber death"],
      correctIndex: 2,
      explanation: "As anaerobic glycolysis produces lactate, lactic acid dissociates into lactate + H⁺ ions. The H⁺ accumulation lowers muscle pH and interferes with cross-bridge cycling — this is the actual cause of the burn. Lactate itself is a usable fuel substrate, not the villain."
    },
    {
      id: "ep-q4", topic: "exercise-physiology",
      stem: "EPOC (Excess Post-Exercise Oxygen Consumption) refers to:",
      options: ["A) The maximum rate of oxygen consumption during peak exercise", "B) Elevated oxygen consumption above resting levels that persists after exercise ends", "C) The point during exercise where breathing becomes labored (VT2)", "D) The ratio of carbohydrate to fat burned during a workout"],
      correctIndex: 1,
      explanation: "EPOC is the 'afterburn' effect — elevated metabolic rate and oxygen consumption above resting baseline that continues after the workout as the body restores ATP, clears byproducts, and repairs tissue. Higher-intensity exercise produces greater and longer-lasting EPOC."
    },
    {
      id: "ep-q5", topic: "exercise-physiology",
      stem: "VT2 (Ventilatory Threshold 2) is best described as:",
      options: ["A) The point where breathing first becomes noticeably heavier but conversation is still possible", "B) The exercise intensity where breathing becomes labored and sustained conversation is no longer possible", "C) The maximum rate of oxygen consumption during graded exercise testing", "D) The heart rate at which the aerobic system becomes the primary energy source"],
      correctIndex: 1,
      explanation: "VT2 is the second ventilatory threshold — it marks the transition to hard/high-intensity work. Above VT2, breathing is labored and the athlete cannot sustain conversation. This corresponds to the upper end of Zone 2 and the beginning of Zone 3."
    },
    {
      id: "ep-q6", topic: "exercise-physiology",
      stem: "A long-term adaptation to consistent aerobic training is:",
      options: ["A) Increased resting heart rate from greater metabolic demand", "B) Decreased stroke volume as the heart becomes more efficient", "C) Increased mitochondrial density in muscle fibers", "D) Increased blood pressure at rest due to greater cardiac output"],
      correctIndex: 2,
      explanation: "Aerobic training increases the number and efficiency of mitochondria in muscle cells, improving the oxidative capacity. Other aerobic adaptations include increased stroke volume, decreased resting HR, and greater capillary density."
    },
    {
      id: "ep-q7", topic: "exercise-physiology",
      stem: "Using the Karvonen formula, what is the target HR at 70% intensity for a 40-year-old with a resting HR of 60 bpm? (HRmax = 220 − age)",
      options: ["A) 126 bpm", "B) 140 bpm", "C) 144 bpm", "D) 158 bpm"],
      correctIndex: 2,
      explanation: "HRmax = 220 − 40 = 180. HRR = 180 − 60 = 120. Target HR = (120 × 0.70) + 60 = 84 + 60 = 144 bpm."
    },
    {
      id: "ep-q8", topic: "exercise-physiology",
      stem: "The oxidative energy system produces ATP through which pathway?",
      options: ["A) Creatine phosphate breakdown only", "B) Glycolysis only, without oxygen", "C) Glycolysis → Krebs Cycle → Electron Transport Chain, using oxygen", "D) Protein catabolism into amino acids"],
      correctIndex: 2,
      explanation: "The oxidative (aerobic) system processes carbohydrates and fats through glycolysis, then the Krebs cycle, then the electron transport chain — requiring oxygen at the final step. This produces up to 32 ATP per glucose, making it far more efficient than anaerobic glycolysis."
    },
    {
      id: "ep-q9", topic: "exercise-physiology",
      stem: "NASM Heart Rate Zone 1 corresponds to what percentage of HRmax?",
      options: ["A) 50–64%", "B) 65–75%", "C) 76–85%", "D) 86–95%"],
      correctIndex: 1,
      explanation: "Zone 1 (65–75% HRmax) is the low-intensity zone where full conversation is possible. It is used for warm-up, recovery, base aerobic conditioning, and fat burning. Zone 2 is 76–85%, Zone 3 is 86–95%."
    },
    {
      id: "ep-q10", topic: "exercise-physiology",
      stem: "Early strength gains in the first 6–8 weeks of resistance training are PRIMARILY due to:",
      options: ["A) Significant muscle hypertrophy from increased protein synthesis", "B) Neural adaptations — improved motor unit recruitment and synchronization", "C) Increased testosterone levels from the exercise stimulus", "D) Satellite cell proliferation and fusion with muscle fibers"],
      correctIndex: 1,
      explanation: "The first 6–8 weeks of training produce dramatic strength gains with minimal muscle size change. These are neural adaptations — the nervous system learns to recruit more motor units simultaneously, fire them faster (rate coding), and coordinate them more effectively."
    },

    // ── Biomechanics ──
    {
      id: "bio-q1", topic: "biomechanics",
      stem: "A lateral lunge primarily occurs in which plane of motion?",
      options: ["A) Sagittal plane", "B) Frontal (coronal) plane", "C) Transverse plane", "D) All three planes equally"],
      correctIndex: 1,
      explanation: "The frontal plane divides the body into front and back halves. Lateral movements — abduction, adduction, lateral flexion, and lateral stepping — occur in the frontal plane."
    },
    {
      id: "bio-q2", topic: "biomechanics",
      stem: "During a bicep curl, the elbow is the fulcrum, the bicep applies force between the joint and the hand (load). This is which lever class?",
      options: ["A) First class", "B) Second class", "C) Third class", "D) Fourth class"],
      correctIndex: 2,
      explanation: "In a third-class lever, the force (muscle insertion near the elbow) is applied between the fulcrum (elbow joint) and the load (hand/dumbbell). Third-class levers are the most common in the body — they sacrifice force for speed and range of motion."
    },
    {
      id: "bio-q3", topic: "biomechanics",
      stem: "The SAID principle states that:",
      options: ["A) Muscles must be fully stretched before producing maximum force", "B) The body adapts specifically to the type and magnitude of stress placed on it", "C) Strength gains from one exercise always transfer to all similar exercises", "D) Progressive overload must be applied every training session"],
      correctIndex: 1,
      explanation: "SAID = Specific Adaptation to Imposed Demands. Training adaptations mirror the specific stimulus — movement pattern, speed, load, and energy system. Program design must match the specific demands of the client's goals."
    },
    {
      id: "bio-q4", topic: "biomechanics",
      stem: "Moving the arm away from the midline of the body in the frontal plane is called:",
      options: ["A) Flexion", "B) Extension", "C) Abduction", "D) Adduction"],
      correctIndex: 2,
      explanation: "Abduction moves a segment away from the body's midline. The classic example is a lateral raise — shoulder abduction in the frontal plane."
    },
    {
      id: "bio-q5", topic: "biomechanics",
      stem: "A muscle produces its maximum force at:",
      options: ["A) Its most shortened (fully contracted) position", "B) Its most lengthened (fully stretched) position", "C) Its optimal resting length with maximum actin-myosin overlap", "D) The highest velocity of contraction"],
      correctIndex: 2,
      explanation: "The length-tension relationship shows that peak force occurs at the optimal resting length — where actin and myosin filaments overlap maximally for the greatest number of cross-bridge attachments. Force drops off at both extremes."
    },
    {
      id: "bio-q6", topic: "biomechanics",
      stem: "As the velocity of muscle contraction increases, force output:",
      options: ["A) Increases proportionally with speed", "B) Remains unchanged regardless of speed", "C) Decreases", "D) Increases only in Type I fibers"],
      correctIndex: 2,
      explanation: "The force-velocity relationship is an inverse relationship: as contraction speed increases, force output decreases. This is why slow, heavy lifts produce maximum force, and why you need a strength foundation before training for power (Force × Velocity)."
    },
    {
      id: "bio-q7", topic: "biomechanics",
      stem: "Rotation of the forearm so the palm faces upward is called:",
      options: ["A) Pronation", "B) Supination", "C) Eversion", "D) External rotation"],
      correctIndex: 1,
      explanation: "Supination rotates the forearm to a palm-up position. Memory trick: you supinate to hold a bowl of soup. Pronation turns the palm downward."
    },
    {
      id: "bio-q8", topic: "biomechanics",
      stem: "A force couple refers to:",
      options: ["A) Two muscles on the same side of a joint both contracting simultaneously", "B) Two or more muscles working together to produce rotation or stability at a joint", "C) The combination of concentric and eccentric muscle actions in one movement", "D) Maximum force output during a one-repetition maximum test"],
      correctIndex: 1,
      explanation: "A force couple is when two or more muscles apply forces around a joint (typically from opposite directions) to produce controlled rotation or maintain stability. Imbalance in a force couple (one overactive, one underactive) creates predictable movement compensations."
    },
    {
      id: "bio-q9", topic: "biomechanics",
      stem: "Which is the BEST example of a second-class lever in the human body?",
      options: ["A) Bicep curl at the elbow", "B) Head nodding at the atlantooccipital joint", "C) Rising onto the toes (calf raise)", "D) Knee extension on a leg extension machine"],
      correctIndex: 2,
      explanation: "A second-class lever has the load between the fulcrum and force. In a calf raise: the toe (ball of foot) is the fulcrum, body weight is the load at the ankle, and the calf applies force at the heel. This provides a mechanical advantage for lifting the body."
    },
    {
      id: "bio-q10", topic: "biomechanics",
      stem: "Dorsiflexion occurs at which joint and in which direction?",
      options: ["A) Knee joint — bending the knee toward the thigh", "B) Ankle joint — pulling the toes toward the shin", "C) Ankle joint — pointing the toes downward", "D) Hip joint — flexing the hip toward the chest"],
      correctIndex: 1,
      explanation: "Dorsiflexion is ankle movement that pulls the dorsum (top) of the foot toward the shin — decreasing the angle between the foot and lower leg. It is critical for squatting and walking. Limited dorsiflexion is one of the most common causes of OHSA compensations."
    },

    // ── Nutrition ──
    {
      id: "nut-q1", topic: "nutrition-fundamentals",
      stem: "How many calories per gram does fat provide?",
      options: ["A) 4 kcal/g", "B) 7 kcal/g", "C) 9 kcal/g", "D) 6 kcal/g"],
      correctIndex: 2,
      explanation: "Fat provides 9 kcal per gram — more than twice the density of carbohydrates or protein (both 4 kcal/g). Alcohol provides 7 kcal/g."
    },
    {
      id: "nut-q2", topic: "nutrition-fundamentals",
      stem: "A client with Type 2 diabetes asks you to create a personalized meal plan. The BEST response is to:",
      options: ["A) Create a low-carbohydrate plan based on standard diabetes management", "B) Refer the client to a Registered Dietitian for medical nutrition therapy", "C) Design a general healthy eating plan since you have nutrition knowledge", "D) Tell the client nutrition is outside your area and do not discuss it"],
      correctIndex: 1,
      explanation: "Creating personalized nutrition plans for clients with medical conditions is medical nutrition therapy — outside the scope of practice for a NASM-CPT. The correct action is referring to a Registered Dietitian (RD) who is licensed to provide this service."
    },
    {
      id: "nut-q3", topic: "nutrition-fundamentals",
      stem: "Which component of TDEE is typically the LARGEST?",
      options: ["A) Exercise energy expenditure (EEE) at 60–75%", "B) Thermic effect of food (TEF) at 30–40%", "C) Basal metabolic rate (BMR) at 60–75%", "D) NEAT at 50–60%"],
      correctIndex: 2,
      explanation: "BMR (Basal Metabolic Rate) accounts for 60–75% of TDEE — the calories burned at complete rest to sustain vital functions. This is why changes to body composition (muscle mass) have a lasting effect on metabolism."
    },
    {
      id: "nut-q4", topic: "nutrition-fundamentals",
      stem: "How many essential amino acids must be obtained from the diet?",
      options: ["A) 8", "B) 9", "C) 12", "D) 20"],
      correctIndex: 1,
      explanation: "There are 9 essential amino acids — histidine, isoleucine, leucine, lysine, methionine, phenylalanine, threonine, tryptophan, and valine. The body cannot synthesize these and must obtain them through food. The remaining 11 are non-essential."
    },
    {
      id: "nut-q5", topic: "nutrition-fundamentals",
      stem: "At what level of dehydration does exercise performance begin to noticeably decline?",
      options: ["A) 0.5–1% body weight loss", "B) 2–3% body weight loss", "C) 5–6% body weight loss", "D) 10% body weight loss"],
      correctIndex: 1,
      explanation: "Research consistently shows measurable decrements in strength, endurance, and cognitive function at 2–3% body weight loss to dehydration. At 1–2%, effects begin but are subtler — this is why staying ahead of thirst is important during training."
    },
    {
      id: "nut-q6", topic: "nutrition-fundamentals",
      stem: "The AMDR for carbohydrates as a percentage of total daily calories is:",
      options: ["A) 10–35%", "B) 20–35%", "C) 45–65%", "D) 55–75%"],
      correctIndex: 2,
      explanation: "The Acceptable Macronutrient Distribution Range for carbohydrates is 45–65% of total daily calories. Protein is 10–35%, and fat is 20–35%."
    },
    {
      id: "nut-q7", topic: "nutrition-fundamentals",
      stem: "Approximately how many calories equal one pound of body fat?",
      options: ["A) 2,000 calories", "B) 3,500 calories", "C) 4,500 calories", "D) 5,000 calories"],
      correctIndex: 1,
      explanation: "The widely used estimate is 3,500 calories per pound of body fat. A daily deficit of 500 calories × 7 days = 3,500 calorie weekly deficit ≈ approximately 1 pound of fat loss per week."
    },
    {
      id: "nut-q8", topic: "nutrition-fundamentals",
      stem: "Which type of fat is associated with increased LDL cholesterol and cardiovascular disease risk and should be AVOIDED entirely?",
      options: ["A) Monounsaturated fat (olive oil, avocado)", "B) Omega-3 polyunsaturated fat (fish, flaxseed)", "C) Trans fat (partially hydrogenated oils)", "D) Saturated fat (butter, red meat)"],
      correctIndex: 2,
      explanation: "Trans fats (artificially produced through partial hydrogenation) raise LDL cholesterol, lower HDL cholesterol, and are strongly linked to cardiovascular disease. Current guidelines recommend eliminating them entirely. Saturated fat should be limited, but it is not as harmful as trans fat."
    },

    // ── EXAM POOL ────────────────────────────────────────────────
    {
      id: "m1-exam-001", topic: "kinetic-chain", pool: "exam",
      stem: "A client with chronic ankle sprains develops knee pain over time with no direct knee injury. This BEST illustrates which concept?",
      options: ["A) Muscle fiber recruitment hierarchy", "B) The kinetic chain — dysfunction at one link causes compensation and stress at segments above", "C) Reciprocal inhibition between agonist and antagonist", "D) The length-tension relationship of isolated muscles"],
      correctIndex: 1,
      explanation: "The kinetic chain concept: ankle instability alters foot mechanics → knee compensates → knee pain develops. A dysfunction at any link affects all links above and below. This is a classic NASM application scenario."
    },
    {
      id: "m1-exam-002", topic: "kinetic-chain", pool: "exam",
      stem: "The corrective exercise continuum always begins with which step?",
      options: ["A) Activate — isolated strengthening of underactive muscles", "B) Integrate — multi-joint dynamic movement patterns", "C) Inhibit — SMR of overactive/tight muscles", "D) Lengthen — static stretching of overactive muscles"],
      correctIndex: 2,
      explanation: "Order is always: Inhibit (SMR) → Lengthen (stretch) → Activate (isolated strengthening) → Integrate (compound movement). You must release overactive tissue first before strengthening underactive antagonists will be effective."
    },
    {
      id: "m1-exam-003", topic: "kinetic-chain", pool: "exam",
      stem: "A muscle that is chronically overactive and shortened will reflexively inhibit its:",
      options: ["A) Synergist", "B) Antagonist", "C) Prime mover", "D) Fixator"],
      correctIndex: 1,
      explanation: "Reciprocal inhibition: chronic tightness in an agonist inhibits the CNS signal to the antagonist. Classic example: overactive hip flexors (LCS) reciprocally inhibit gluteus maximus, causing 'gluteal amnesia.'"
    },
    {
      id: "m1-exam-004", topic: "kinetic-chain", pool: "exam",
      stem: "Golgi tendon organs (GTOs) are located where, and detect what?",
      options: ["A) In the muscle belly; detect changes in muscle length", "B) At the musculotendinous junction; detect excessive muscle tension/force", "C) In joint capsules; detect joint angle and position", "D) In tendons near bone; detect impact forces during running"],
      correctIndex: 1,
      explanation: "GTOs are at the musculotendinous junction. When tension is excessive, they trigger autogenic inhibition (relaxation of the muscle). This is why sustained foam rolling pressure causes muscle relaxation — it stimulates GTOs."
    },
    {
      id: "m1-exam-005", topic: "kinetic-chain", pool: "exam",
      stem: "During the concentric phase of a squat, the gluteus maximus is the prime mover for hip extension. What role do the hamstrings play?",
      options: ["A) Antagonist — they resist knee extension throughout", "B) Prime mover — they perform most of the hip extension work", "C) Synergist — they assist the glutes in hip extension", "D) Stabilizer only — they produce no force in this movement"],
      correctIndex: 2,
      explanation: "Synergists assist the prime mover in the same direction. The hamstrings assist gluteus maximus in hip extension during the concentric squat. Knowing agonist/synergist/antagonist roles is directly tested."
    },
    {
      id: "m1-exam-006", topic: "exercise-physiology", pool: "exam",
      stem: "A client has a resting HR of 60 bpm and stroke volume of 80 mL. What is their resting cardiac output?",
      options: ["A) 5.4 L/min", "B) 4.8 L/min", "C) 6.0 L/min", "D) 7.2 L/min"],
      correctIndex: 1,
      explanation: "Q = HR × SV = 60 × 80 mL = 4,800 mL/min = 4.8 L/min. The formula Q = HR × SV is a guaranteed NASM exam formula. Typical resting cardiac output is 4–6 L/min."
    },
    {
      id: "m1-exam-007", topic: "exercise-physiology", pool: "exam",
      stem: "After 4 months of aerobic training, a client's resting HR drops from 74 bpm to 58 bpm. The PRIMARY physiological explanation is:",
      options: ["A) Decreased resting cardiac output due to reduced metabolic demand", "B) Reduced stroke volume as the heart becomes more efficient", "C) Increased stroke volume — the heart pumps more blood per beat, requiring fewer beats for the same output", "D) Decreased oxygen demand from peripheral muscle tissue"],
      correctIndex: 2,
      explanation: "Aerobic training increases stroke volume (via cardiac remodeling and increased blood volume). The same cardiac output can now be achieved with fewer beats, lowering resting HR. Lower resting HR is a hallmark adaptation of aerobic fitness."
    },
    {
      id: "m1-exam-008", topic: "exercise-physiology", pool: "exam",
      stem: "Type IIx (fast-twitch) muscle fibers are BEST characterized by:",
      options: ["A) High fatigue resistance and predominantly aerobic metabolism", "B) Moderate force, moderate speed, and mixed aerobic/anaerobic metabolism", "C) High force production, fast contraction speed, and rapid fatigue", "D) Low force production and slow, efficient contractions"],
      correctIndex: 2,
      explanation: "Type IIx: highest force and velocity, fewest mitochondria, fastest to fatigue. Recruited during maximal sprints and heavy lifts. Type I fibers are endurance-dominant (fatigue-resistant). Type IIa are intermediate."
    },
    {
      id: "m1-exam-009", topic: "exercise-physiology", pool: "exam",
      stem: "During the first 10 seconds of an all-out sprint, which energy system predominates?",
      options: ["A) Oxidative (aerobic) system", "B) Glycolytic (lactic acid) system", "C) Phosphagen (ATP-PCr) system", "D) Fat oxidation pathway"],
      correctIndex: 2,
      explanation: "Phosphagen system: uses stored ATP + phosphocreatine (PCr) for 0–10 seconds of maximal effort. No oxygen required. PCr is restored during the long rest intervals used in Phase 4 and 5 training."
    },
    {
      id: "m1-exam-010", topic: "exercise-physiology", pool: "exam",
      stem: "EPOC (Excess Post-Exercise Oxygen Consumption) is BEST described as:",
      options: ["A) The maximum rate of oxygen uptake during peak exercise", "B) The oxygen deficit accumulated during anaerobic activity only", "C) Elevated oxygen consumption above resting levels that persists after exercise ends", "D) Increased breathing rate during moderate-intensity cardio training"],
      correctIndex: 2,
      explanation: "EPOC is the 'afterburn effect' — elevated metabolism post-exercise to restore homeostasis (replenish PCr, clear lactate, repair tissue). Higher-intensity training produces greater and longer-lasting EPOC."
    },
    {
      id: "m1-exam-011", topic: "biomechanics", pool: "exam",
      stem: "During a bicep curl, the elbow acts as which type of lever?",
      options: ["A) First-class — fulcrum between effort and resistance", "B) Second-class — resistance between fulcrum and effort", "C) Third-class — effort applied between the fulcrum and the resistance", "D) Fourth-class — effort and resistance on opposite sides of two fulcrums"],
      correctIndex: 2,
      explanation: "Third-class lever: fulcrum = elbow joint, effort = biceps insertion on forearm (close to fulcrum), resistance = weight in the hand (far end). Most human joints are third-class levers — they trade force for speed and range of motion."
    },
    {
      id: "m1-exam-012", topic: "biomechanics", pool: "exam",
      stem: "A client performs a lateral raise. This movement primarily occurs in which plane?",
      options: ["A) Sagittal plane", "B) Transverse plane", "C) Frontal (coronal) plane", "D) Multiplanar — involves all three planes"],
      correctIndex: 2,
      explanation: "Frontal plane movements: shoulder/hip abduction and adduction, lateral trunk flexion, lateral raises, side lunges. Most gym exercises are sagittal plane — frontal plane training is commonly undertrained."
    },
    {
      id: "m1-exam-013", topic: "biomechanics", pool: "exam",
      stem: "During the LOWERING phase of a bicep curl, which muscle action occurs in the biceps?",
      options: ["A) Concentric — the biceps shortens against gravity", "B) Isometric — length does not change", "C) Eccentric — the biceps produces force while lengthening to control the descent", "D) Passive — gravity does all the work with no muscle involvement"],
      correctIndex: 2,
      explanation: "Eccentric = muscle produces tension while lengthening. The biceps eccentrically controls the lowering against gravity. Eccentric loading produces the most microtrauma and contributes most to DOMS."
    },
    {
      id: "m1-exam-014", topic: "biomechanics", pool: "exam",
      stem: "The length-tension relationship states that a muscle generates MAXIMUM force when:",
      options: ["A) It is fully shortened (minimal actin-myosin overlap)", "B) It is maximally stretched (maximum elongation beyond resting)", "C) It is at its resting/optimal length with moderate actin-myosin cross-bridge overlap", "D) It is stretched 30% beyond resting length"],
      correctIndex: 2,
      explanation: "Maximum force occurs at optimal resting length where cross-bridge overlap is greatest. Too short or too long = fewer available cross-bridges = less force. This concept explains why exercise selection and positioning matter for strength."
    },
    {
      id: "m1-exam-015", topic: "biomechanics", pool: "exam",
      stem: "Hip internal rotation, shoulder internal rotation, and forearm pronation all occur in which plane?",
      options: ["A) Sagittal plane", "B) Frontal plane", "C) Transverse plane", "D) Diagonal plane"],
      correctIndex: 2,
      explanation: "All rotational movements occur in the transverse plane (horizontal plane dividing the body into top and bottom). Internal/external rotation at any joint, spinal rotation, and pronation/supination are transverse plane movements."
    },
    {
      id: "m1-exam-016", topic: "nutrition-fundamentals", pool: "exam",
      stem: "A personal trainer's scope of practice regarding nutrition is BEST described as:",
      options: ["A) Designing individualized meal plans with precise caloric and macronutrient targets", "B) Providing general healthy eating information based on dietary guidelines and referring to an RD for clinical or therapeutic needs", "C) Prescribing specific supplements to optimize client performance", "D) Calculating exact caloric deficits for weight loss programs"],
      correctIndex: 1,
      explanation: "NASM-certified trainers may share general nutrition education (MyPlate, food groups, hydration basics). Creating individualized therapeutic meal plans or treating diet-related disease requires a Registered Dietitian (RD). Referring appropriately is essential scope-of-practice knowledge."
    },
    {
      id: "m1-exam-017", topic: "nutrition-fundamentals", pool: "exam",
      stem: "Which macronutrient provides 9 kilocalories per gram?",
      options: ["A) Carbohydrate — 4 kcal/g", "B) Protein — 4 kcal/g", "C) Fat — 9 kcal/g", "D) Alcohol — 7 kcal/g"],
      correctIndex: 2,
      explanation: "Caloric values: Carbohydrate = 4 kcal/g, Protein = 4 kcal/g, Fat = 9 kcal/g, Alcohol = 7 kcal/g. Fat has more than double the caloric density of protein or carbohydrate. This is directly tested on NASM and nutrition licensing exams."
    },
    {
      id: "m1-exam-018", topic: "nutrition-fundamentals", pool: "exam",
      stem: "A client asks about creatine supplementation. The trainer's MOST appropriate response is:",
      options: ["A) Recommend 5 g/day — creatine is proven safe for all populations", "B) Prescribe a loading protocol based on the client's body weight", "C) Share general research findings about creatine and refer to a registered dietitian for personalized guidance", "D) Decline to discuss supplements entirely — they are outside scope of practice"],
      correctIndex: 2,
      explanation: "Trainers can share general evidence-based supplement information. However, personalizing supplement protocols (doses, timing, contraindications for specific conditions) requires RD credentials. Refusing entirely (D) is unnecessarily restrictive; prescribing doses (A/B) exceeds scope."
    },
    {
      id: "m1-exam-019",
      topic: "kinetic-chain",
      pool: "exam",
      stem: "A client complains of chronic knee pain with no prior knee injury. During the OHSA, you observe bilateral feet turning out. The MOST likely kinetic chain source of their knee stress is:",
      options: [
        { text: "Weak quadriceps causing patellar maltracking", explanation: "Quad weakness can contribute to patellar issues but typically presents as patellofemoral pain syndrome without the foot turnout pattern — not the primary driver here.", correct: false },
        { text: "Overactive peroneals and underactive posterior tibialis driving foot pronation", explanation: "Correct. Bilateral foot turnout indicates pronation distortion syndrome — overactive peroneals evert the foot, underactive posterior tibialis fails to supinate it. Pronation forces internal tibial rotation, creating valgus stress at the knee.", correct: true },
        { text: "Overactive hip flexors pulling the femur into anterior tilt", explanation: "Hip flexor tightness creates anterior pelvic tilt (low-back arch compensation), not foot turnout. This describes lower crossed syndrome — a different compensation pattern.", correct: false },
        { text: "Tight IT band compressing the lateral knee compartment", explanation: "IT band tightness can cause lateral knee pain (ITBS) but is not the cause of foot turnout. TFL/IT band overactivity is a secondary finding in pronation distortion, not the root cause.", correct: false }
      ],
      correctIndex: 1,
      explanation: "Pronation distortion syndrome: feet turn out → arch collapses → tibia internally rotates → knee valgus stress. The kinetic chain cascade starts at the foot. NASM corrective: SMR/stretch peroneals and calves (overactive), activate posterior tibialis and intrinsic foot muscles (underactive)."
    },
    {
      id: "m1-exam-020",
      topic: "exercise-physiology",
      pool: "exam",
      stem: "A client is performing a 45-second all-out sprint interval. Which energy system is contributing the GREATEST proportion of ATP during seconds 20–45 of that effort?",
      options: [
        { text: "Phosphocreatine (ATP-PC) system", explanation: "The ATP-PC system is dominant for approximately the first 10–15 seconds of maximal effort. By second 20, PCr stores are substantially depleted and this system's contribution is falling sharply.", correct: false },
        { text: "Glycolytic (anaerobic glycolysis) system", explanation: "Correct. From roughly 10 seconds through about 2 minutes of near-maximal effort, fast glycolysis is the primary ATP supplier. It rapidly breaks down glycogen without oxygen, producing ATP fast enough to sustain high-intensity work when the ATP-PC system can no longer keep up.", correct: true },
        { text: "Oxidative (aerobic) system", explanation: "The oxidative system becomes the dominant contributor after roughly 2+ minutes of submaximal effort. During a 45-second all-out sprint it is active but cannot contribute ATP at a fast enough rate to be the primary system.", correct: false },
        { text: "Beta-oxidation of fatty acids", explanation: "Beta-oxidation is a sub-process of the oxidative system that metabolizes fats. It is far too slow to meaningfully contribute during a 45-second maximal sprint — it becomes relevant during low-to-moderate intensity work lasting many minutes.", correct: false }
      ],
      correctIndex: 1,
      explanation: "Energy system timeline: ATP-PC (0–10 s) → Glycolytic (10 s – ~2 min) → Oxidative (2 min+). A 45-second all-out sprint falls squarely in the glycolytic window. Understanding this guides work-to-rest ratio design for interval protocols."
    },
    {
      id: "m1-exam-021",
      topic: "biomechanics",
      pool: "exam",
      stem: "During a biceps curl, the biceps brachii is shortening as it produces force to lift the dumbbell. This type of muscle action is BEST classified as:",
      options: [
        { text: "Eccentric, because the muscle is controlling the movement against gravity", explanation: "Eccentric action occurs when a muscle produces force while lengthening — typically the lowering phase. During the lifting phase of a curl the muscle shortens, ruling out eccentric.", correct: false },
        { text: "Isometric, because the elbow joint angle is briefly stable at peak contraction", explanation: "Isometric action means force is produced with no change in muscle length. The brief pause at peak contraction is isometric, but the question asks about the active lifting phase where the muscle is shortening.", correct: false },
        { text: "Concentric, because the muscle is shortening while producing force against resistance", explanation: "Correct. Concentric action is defined as a muscle producing force while decreasing in length. During the lifting phase of a curl, the biceps shortens to flex the elbow against the dumbbell's resistance.", correct: true },
        { text: "Isotonic, because the load remains constant throughout the range of motion", explanation: "Isotonic is a broader term describing constant external load (as opposed to isokinetic), not a classification of muscle action type. NASM classifies muscle actions as concentric, eccentric, or isometric.", correct: false }
      ],
      correctIndex: 2,
      explanation: "NASM defines three muscle action types: concentric (shortening under load), eccentric (lengthening under load), and isometric (no length change under load). Recognizing which phase of a movement corresponds to each action is foundational for program design and injury prevention."
    },
    {
      id: "m1-exam-022",
      topic: "exercise-physiology",
      pool: "exam",
      stem: "A client wants to improve their marathon finishing time. Based on muscle fiber type physiology, the MOST appropriate long-term training adaptation to emphasize is:",
      options: [
        { text: "Recruiting more Type IIx fibers through heavy resistance training", explanation: "Type IIx fibers are fast-twitch, fatigue quickly, and rely on anaerobic pathways — the opposite of what endurance performance demands. Heavy resistance training shifts fibers toward Type II characteristics, which is counterproductive for marathon performance.", correct: false },
        { text: "Increasing mitochondrial density and oxidative capacity of Type I and Type IIa fibers", explanation: "Correct. Endurance training does not convert fiber types but increases mitochondrial density, capillary density, and oxidative enzyme activity — particularly in Type I (slow-twitch) and Type IIa (fast-oxidative) fibers. This directly improves aerobic efficiency and delays fatigue.", correct: true },
        { text: "Maximizing cross-sectional area of Type II fibers to increase force production", explanation: "Increasing Type II fiber cross-sectional area (hypertrophy) improves maximal force and power but adds muscle mass that must be carried over 26.2 miles. This is not the primary adaptation for marathon performance.", correct: false },
        { text: "Training exclusively at lactate threshold pace to fully eliminate Type I fiber involvement", explanation: "Type I fibers are always recruited first (size principle) and are central to aerobic endurance — you cannot or should not eliminate their involvement. Exclusive threshold training also neglects the aerobic base.", correct: false }
      ],
      correctIndex: 1,
      explanation: "Henneman's size principle: Type I → Type IIa → Type IIx recruitment order. Endurance training enhances the aerobic machinery of already-recruited fibers rather than changing fiber type. Mitochondrial biogenesis, increased myoglobin, and capillarization are the key adaptations for marathon performance."
    },
    {
      id: "m1-exam-023",
      topic: "biomechanics",
      pool: "exam",
      stem: "The hip joint is classified as a ball-and-socket joint. Compared to a hinge joint like the elbow, which statement BEST describes the trade-off this joint type makes?",
      options: [
        { text: "Ball-and-socket joints produce greater force but have less range of motion than hinge joints", explanation: "This is backwards. Hinge joints are more constrained and thus more stable under load, while ball-and-socket joints sacrifice some stability for multiplanar mobility — not the other way around.", correct: false },
        { text: "Ball-and-socket joints allow multiplanar motion but are inherently less stable than hinge joints", explanation: "Correct. The spherical head of a ball-and-socket joint fits into a cup-shaped socket, permitting flexion/extension, abduction/adduction, and rotation. This triplanar mobility comes at the cost of bony stability — the joint relies more heavily on surrounding soft tissue for stability.", correct: true },
        { text: "Ball-and-socket joints have a smaller articular surface area, reducing friction during movement", explanation: "Ball-and-socket joints actually have a large, conforming articular surface. The articular cartilage coverage is extensive precisely because the joint must handle forces across multiple planes.", correct: false },
        { text: "Hinge joints allow rotation in the transverse plane while ball-and-socket joints do not", explanation: "This is incorrect. Hinge joints (e.g., elbow, interphalangeal) are restricted primarily to one plane (sagittal). It is ball-and-socket joints that permit transverse-plane rotation.", correct: false }
      ],
      correctIndex: 1,
      explanation: "Joint classification by structure determines mobility vs. stability trade-offs. Hinge joints: uniplanar, high stability. Condyloid: biplanar. Ball-and-socket (hip, shoulder): triplanar, lower bony stability. NASM uses this framework to explain why the hip and shoulder are common injury sites when soft tissue is weak or overactive."
    },
    {
      id: "m1-exam-024",
      topic: "exercise-physiology",
      pool: "exam",
      stem: "You are explaining foam rolling to a client. They ask why pressing on a tight muscle for 30 seconds causes it to relax. The CORRECT physiological mechanism is:",
      options: [
        { text: "Reciprocal inhibition — the antagonist muscle activates and reflexively inhibits the target muscle", explanation: "Reciprocal inhibition involves a different muscle (the antagonist) sending inhibitory signals. Foam rolling works within the target muscle itself — no antagonist contraction is required.", correct: false },
        { text: "Autogenic inhibition — sustained pressure activates Golgi tendon organs, causing reflexive muscle relaxation", explanation: "Correct. Golgi tendon organs (GTOs) are sensitive to sustained tension and compression. When activated by prolonged pressure, they send inhibitory signals via Ib afferent fibers to the muscle spindles, causing the target muscle to relax — autogenic inhibition.", correct: true },
        { text: "Muscle spindle desensitization — the intrafusal fibers stop firing due to mechanical overload", explanation: "Muscle spindles (stretch receptors) respond to rapid length changes and trigger contraction. They are not primarily responsible for the relaxation response during slow, sustained foam rolling pressure.", correct: false },
        { text: "Increased blood flow flushes metabolic waste, which was the chemical cause of the tightness", explanation: "While foam rolling may improve local circulation, the immediate relaxation response during the 30-second hold is neurological (GTO-mediated), not vascular. Metabolic waste clearance is a secondary benefit.", correct: false }
      ],
      correctIndex: 1,
      explanation: "Self-myofascial release (SMR) mechanism: sustained compressive force → GTO activation → Ib afferent inhibitory signal → muscle spindle inhibition → reduced muscle tone (autogenic inhibition). This is why NASM recommends 30+ seconds on tender spots before stretching — the tissue must relax neurologically before lengthening is effective."
    },
    {
      id: "m1-exam-025",
      topic: "kinetic-chain",
      pool: "exam",
      stem: "During the OHSA, a client presents with an excessive forward lean of the torso. Which muscle imbalance pattern from NASM's lower crossed syndrome BEST explains this compensation?",
      options: [
        { text: "Overactive rectus abdominis and underactive erector spinae", explanation: "Overactive rectus abdominis would pull the torso into flexion (rounding), not a forward lean with extended lumbar spine. This pattern also does not match lower crossed syndrome, which primarily involves the hip/lumbar relationship.", correct: false },
        { text: "Overactive hip flexors and underactive glutes, combined with overactive erector spinae and underactive deep core", explanation: "Correct. Lower crossed syndrome: overactive hip flexors tilt the pelvis anteriorly; underactive glutes cannot counteract this. Overactive erector spinae extend the lumbar spine, and underactive transverse abdominis/deep core fail to stabilize — together producing a forward lean with lumbar hyperextension.", correct: true },
        { text: "Overactive hamstrings pulling the pelvis into posterior tilt", explanation: "Overactive hamstrings create posterior pelvic tilt, which would flatten the lumbar curve and cause the torso to lean backward — not forward. This is the opposite of lower crossed syndrome.", correct: false },
        { text: "Underactive hip flexors reducing anterior pelvic tilt", explanation: "Underactive hip flexors would not pull the pelvis into anterior tilt and would not cause a forward lean. Lower crossed syndrome features overactive (tight) hip flexors, not underactive ones.", correct: false }
      ],
      correctIndex: 1,
      explanation: "Lower crossed syndrome (Janda): overactive/tight = hip flexors, erector spinae, TFL; underactive/inhibited = gluteus maximus, deep core stabilizers, hamstrings. Result: anterior pelvic tilt + lumbar lordosis + excessive forward lean during movement. The X pattern crosses at the L4-S1 junction and the hip joint."
    },
    {
      id: "m1-exam-026",
      topic: "exercise-physiology",
      pool: "exam",
      stem: "According to the sliding filament theory, muscle force production DECREASES when a sarcomere is stretched beyond its optimal length. The BEST explanation for this is:",
      options: [
        { text: "Titin proteins are damaged when sarcomeres are overstretched, reducing passive tension", explanation: "Titin does contribute to passive tension at long lengths, but the primary explanation for reduced active force at extreme stretch is reduced actin-myosin overlap — not titin damage, which is a structural injury concept rather than a normal force-length relationship.", correct: false },
        { text: "Reduced overlap between actin and myosin filaments decreases the number of available cross-bridge attachment sites", explanation: "Correct. At optimal sarcomere length, actin and myosin overlap maximally, providing the greatest number of cross-bridge sites. As the sarcomere is stretched beyond this point, actin filaments are pulled away from the myosin heads — fewer cross-bridges can form, and force production falls.", correct: true },
        { text: "Calcium release from the sarcoplasmic reticulum is impaired at longer muscle lengths", explanation: "Calcium release from the SR is regulated by the action potential and is not directly reduced by sarcomere length within physiological ranges. The force decline at long lengths is a mechanical (overlap) issue, not a calcium signaling failure.", correct: false },
        { text: "ATP availability decreases at longer lengths because metabolic demand exceeds supply", explanation: "ATP availability is a function of metabolic pathways (glycolysis, oxidative phosphorylation) — it does not vary based on sarcomere length. This explanation confuses fatigue mechanisms with the force-length relationship.", correct: false }
      ],
      correctIndex: 1,
      explanation: "Force-length relationship: peak force occurs at optimal sarcomere length (~2.2 µm in human muscle) where actin-myosin overlap is maximal. Too short = actin filaments collide and interfere with each other; too long = insufficient overlap for cross-bridge formation. This is the molecular basis for why muscles have an optimal joint angle for peak force."
    },
    {
      id: "m1-exam-027",
      topic: "biomechanics",
      pool: "exam",
      stem: "A client is performing a wall sit (static hold at 90 degrees knee flexion). Which type of muscle action are the quadriceps performing during this hold?",
      options: [
        { text: "Concentric, because the quadriceps are producing force to resist gravity", explanation: "Concentric action requires the muscle to shorten while producing force. During a static wall sit, the knee angle does not change — the muscle is producing force but not changing length.", correct: false },
        { text: "Eccentric, because the quadriceps are lengthened under the weight of the body", explanation: "Eccentric action requires the muscle to lengthen while producing force. In a static hold the joint angle (and therefore muscle length) is constant — this is not an eccentric contraction.", correct: false },
        { text: "Isometric, because the quadriceps produce force with no change in muscle length", explanation: "Correct. Isometric muscle action: force is generated but the muscle neither shortens nor lengthens because the internal torque exactly equals the external torque. A wall sit is the classic isometric exercise example — the joint angle and muscle length remain constant throughout the hold.", correct: true },
        { text: "Isokinetic, because the movement speed is zero and therefore constant", explanation: "Isokinetic refers to a constant velocity of movement — it requires specialized equipment (dynamometer) that controls speed. Zero velocity is not the same as constant velocity; a static hold is isometric, not isokinetic.", correct: false }
      ],
      correctIndex: 2,
      explanation: "Isometric action: muscle length unchanged, no visible joint movement, force produced equals force applied. Concentric: muscle shortens. Eccentric: muscle lengthens. Isokinetic: constant velocity (requires dynamometer). Wall sit, plank, and dead-hang are all isometric examples commonly tested on the NASM exam."
    },
    {
      id: "m1-exam-028",
      topic: "exercise-physiology",
      pool: "exam",
      stem: "Your client reports their legs feel 'completely dead' after a 400m race but recover within 3–5 minutes. This rapid recovery pattern is MOST consistent with fatigue in which energy system?",
      options: [
        { text: "Oxidative system — aerobic enzymes are temporarily downregulated post-exercise", explanation: "Oxidative system fatigue (e.g., after long endurance events) takes hours to days to fully recover, not 3–5 minutes. Downregulation of aerobic enzymes is not a rapid fatigue mechanism.", correct: false },
        { text: "Glycolytic system — lactate and hydrogen ion accumulation are rapidly cleared by the liver and muscles", explanation: "Correct. Glycolytic fatigue is primarily caused by hydrogen ion (H+) accumulation (lowering intramuscular pH) and Pi buildup — not lactate itself. These are cleared relatively quickly (3–10 minutes), explaining the rapid recovery characteristic of intense but short-duration efforts like a 400m sprint.", correct: true },
        { text: "ATP-PC system — phosphocreatine stores require 3–5 minutes to fully replenish", explanation: "PCr replenishment does take 3–5 minutes for full restoration, making this a plausible trap answer. However, PCr fatigue is most relevant for events under 10–15 seconds. A 400m race (~45–75 seconds) primarily taxes the glycolytic system, making glycolytic fatigue the better explanation for the 'dead legs' sensation.", correct: false },
        { text: "Beta-oxidation — free fatty acid mobilization cannot keep pace with demand", explanation: "Beta-oxidation is far too slow to be a significant contributor to a 400m sprint, and its limitation is onset speed (not rapid fatigue and recovery). This system is relevant to aerobic endurance, not sprinting.", correct: false }
      ],
      correctIndex: 1,
      explanation: "400m (~45–75 s all-out) = predominantly glycolytic. Fatigue mechanism: H+ and inorganic phosphate (Pi) accumulation disrupts cross-bridge cycling and inhibits glycolytic enzymes. Recovery within minutes as H+ is buffered and cleared. PCr (trap answer) recovers in a similar timeframe but is not the primary system taxed at this duration."
    },
    {
      id: "m1-exam-029",
      topic: "kinetic-chain",
      pool: "exam",
      stem: "A client with a desk job presents with upper crossed syndrome. During the OHSA, you observe a forward head position and rounded shoulders. Which corrective strategy is MOST appropriate to address the overactive structures first?",
      options: [
        { text: "Strengthen the pectoralis major and upper trapezius to balance shoulder girdle forces", explanation: "In upper crossed syndrome, pectorals and upper trapezius are already overactive/tight. Strengthening them further would worsen the imbalance, increasing protraction and elevation of the shoulder girdle.", correct: false },
        { text: "Perform SMR and static stretching of the pectoralis minor, upper trapezius, and levator scapulae before activation work", explanation: "Correct. NASM's corrective exercise continuum begins with inhibiting and lengthening overactive tissues before activating underactive ones. UCS overactive muscles: pec minor, upper trap, levator scapulae, SCM. These must be inhibited (SMR) and lengthened (stretch) before activating deep cervical flexors, lower trap, serratus anterior, and rhomboids.", correct: true },
        { text: "Immediately begin scapular retraction exercises to activate the underactive rhomboids", explanation: "Jumping straight to activation is a common mistake. Attempting to activate underactive rhomboids while antagonist pectorals remain overactive/tight is ineffective — the shortened pecs create reciprocal inhibition that limits rhomboid activation. Inhibit and lengthen first.", correct: false },
        { text: "Prescribe cervical traction to decompress the facet joints causing the forward head posture", explanation: "Cervical traction is a clinical/therapeutic intervention outside the scope of a personal trainer. NASM's approach to forward head posture is corrective exercise addressing the neuromuscular imbalances, not passive joint decompression.", correct: false }
      ],
      correctIndex: 1,
      explanation: "Upper crossed syndrome (Janda): overactive/tight = upper trap, levator scapulae, pec minor, SCM; underactive/inhibited = deep cervical flexors, lower trap, serratus anterior, rhomboids. NASM corrective sequence: Inhibit (SMR) → Lengthen (stretch) → Activate (isolated strengthening) → Integrate (dynamic movement). Never skip to activation while overactive tissues remain shortened."
    },
    {
      id: "m1-exam-030",
      topic: "biomechanics",
      pool: "exam",
      stem: "The connective tissue sheath that surrounds an entire muscle and blends with the tendon is the:",
      options: [
        { text: "Perimysium", explanation: "The perimysium surrounds individual fascicles (bundles of muscle fibers) — not the entire muscle. It is the middle connective tissue layer in the hierarchy.", correct: false },
        { text: "Endomysium", explanation: "The endomysium is the innermost layer, surrounding each individual muscle fiber (cell). It also contains the capillary network that supplies each fiber.", correct: false },
        { text: "Epimysium", explanation: "Correct. The epimysium is the outermost connective tissue sheath, wrapping the entire muscle belly. It is continuous with the deep fascia and the tendon, transmitting the muscle's contractile force to the bone.", correct: true },
        { text: "Aponeurosis", explanation: "An aponeurosis is a flat, sheet-like tendon that attaches a muscle to bone or to another structure over a broad area (e.g., plantar aponeurosis, thoracolumbar fascia). It is a type of tendon, not a connective tissue layer within the muscle.", correct: false }
      ],
      correctIndex: 2,
      explanation: "Connective tissue hierarchy (outside in): Epimysium (entire muscle) → Perimysium (fascicles) → Endomysium (individual fibers). Memory aid: Epi = upon/outside (epidermis analogy). The epimysium merges at the muscle's end to form the tendon that inserts into bone."
    },
    {
      id: "m1-exam-031",
      topic: "kinetic-chain",
      pool: "exam",
      stem: "A runner presents with recurring low back pain. During gait assessment you notice limited hip extension on the right side during the push-off phase. The MOST likely cause of this compensatory low back stress is:",
      options: [
        { text: "Weak right quadriceps failing to extend the knee during terminal stance", explanation: "Knee extension during terminal stance is primarily a quadriceps function, but limited hip extension and the resulting low back stress points to the hip-lumbar relationship — not the knee. Quad weakness would more likely affect knee stability and patellofemoral loading.", correct: false },
        { text: "Overactive right hip flexors inhibiting gluteus maximus and forcing lumbar hyperextension to substitute for hip extension", explanation: "Correct. Tight/overactive hip flexors reciprocally inhibit the gluteus maximus (synergistic dominance pattern). Without adequate glute max function during push-off, the lumbar extensors hyperextend the spine to simulate hip extension — creating repetitive low back stress with every stride.", correct: true },
        { text: "Weak right hamstrings reducing knee flexion during swing phase", explanation: "Hamstring weakness would affect knee flexion during swing, potentially altering stride mechanics, but it does not directly explain why hip extension is limited or why the low back is compensating during push-off.", correct: false },
        { text: "Overactive right TFL causing lateral pelvic drop (Trendelenburg) on the left side", explanation: "TFL overactivity and Trendelenburg gait affect frontal plane stability (hip abduction), not sagittal plane hip extension. This would cause a lateral trunk lean, not low back hyperextension during push-off.", correct: false }
      ],
      correctIndex: 1,
      explanation: "Classic kinetic chain cascade: tight hip flexors → reciprocally inhibit glute max → lumbar extensors compensate for lost hip extension during gait push-off → repetitive lumbar hyperextension → low back pain. This is one of NASM's most clinically important kinetic chain relationships. Corrective: SMR/stretch hip flexors, activate glute max."
    },
    {
      id: "m1-exam-032",
      topic: "exercise-physiology",
      pool: "exam",
      stem: "Which of the following BEST describes the role of the Golgi tendon organ (GTO) compared to the muscle spindle in regulating muscle activity?",
      options: [
        { text: "Both the GTO and muscle spindle detect stretch and both trigger muscle contraction to resist elongation", explanation: "This describes only the muscle spindle function. The GTO does not trigger contraction — it inhibits it. Confusing these two is one of the most common errors on this topic.", correct: false },
        { text: "The muscle spindle detects rapid length changes and triggers contraction; the GTO detects tension and triggers inhibition", explanation: "Correct. Muscle spindles (intrafusal fibers, Ia afferents) are stretch detectors — they trigger the target muscle to contract and resist stretch. GTOs (Ib afferents) detect excessive tension at the myotendinous junction and trigger inhibitory signals to prevent injury — autogenic inhibition.", correct: true },
        { text: "The GTO detects rapid changes in muscle length; the muscle spindle responds to sustained tension at the tendon", explanation: "This reverses their functions. GTOs are located at the myotendinous junction and respond to tension; muscle spindles are located in the muscle belly and respond to changes in muscle length.", correct: false },
        { text: "The muscle spindle is activated during eccentric actions only; the GTO is activated during concentric actions only", explanation: "Neither receptor is limited to one type of muscle action. Muscle spindles respond to any rapid lengthening; GTOs respond to high tension regardless of whether the muscle is shortening, lengthening, or in isometric contraction.", correct: false }
      ],
      correctIndex: 1,
      explanation: "Dual-receptor system: Muscle spindle (in muscle belly) → detects rate of stretch → Ia afferents → excitation (monosynaptic stretch reflex). GTO (at myotendinous junction) → detects high tension → Ib afferents → inhibition (autogenic inhibition). Clinically: SMR exploits the GTO's inhibitory signal; ballistic stretching triggers the spindle's excitatory reflex (counterproductive for flexibility)."
    },
    {
      id: "m1-exam-033",
      topic: "biomechanics",
      pool: "exam",
      stem: "A client is performing a Romanian deadlift. As they hinge at the hip with the weight descending, the hamstrings are lengthening while controlling the movement against gravity. This is BEST described as:",
      options: [
        { text: "Concentric hamstring action, because the hamstrings are the primary movers in the deadlift", explanation: "The hamstrings do concentrically flex the knee and extend the hip during the lifting phase, but the question specifically asks about the descent phase — when the hamstrings are lengthening under load to control the movement.", correct: false },
        { text: "Eccentric hamstring action, because the muscle is producing force while lengthening", explanation: "Correct. During the descent of a Romanian deadlift, the hamstrings lengthen (stretch) while actively contracting to decelerate the movement against gravity. This defines eccentric action: force production during muscle lengthening. Eccentric hamstring strength is a primary target of the RDL and a key injury prevention strategy.", correct: true },
        { text: "Isometric hamstring action, because the muscle tension remains constant throughout the descent", explanation: "Isometric action requires no change in muscle length. During the RDL descent, the hamstrings are clearly lengthening as the hips hinge forward — this is not an isometric action.", correct: false },
        { text: "Passive insufficiency, because the hamstrings are stretched beyond their functional length", explanation: "Passive insufficiency occurs in two-joint muscles when they reach their maximum length due to opposing joint positions simultaneously. While the RDL does stretch the hamstrings, the muscle is actively contracting to control the descent — making this an eccentric action, not passive insufficiency.", correct: false }
      ],
      correctIndex: 1,
      explanation: "RDL phases: descent = eccentric (hamstrings lengthen under load); ascent = concentric (hamstrings shorten). Eccentric strength is critical for injury prevention — hamstring strains most commonly occur during high-speed eccentric deceleration (sprinting). This is why Nordic curls and RDLs are cornerstone hamstring injury prevention exercises."
    },
    {
      id: "m1-exam-034",
      topic: "exercise-physiology",
      pool: "exam",
      stem: "A client performs a 10-repetition maximum (10RM) bench press set. Which sequence of events at the neuromuscular junction CORRECTLY describes how the muscle fiber is activated?",
      options: [
        { text: "Action potential → calcium release from sarcoplasmic reticulum → troponin-tropomyosin shift → actin-myosin cross-bridge formation", explanation: "Correct. This is the accurate sliding filament activation sequence: action potential triggers ACh release at NMJ, sarcolemma depolarization propagates down T-tubules, SR releases Ca2+, Ca2+ binds troponin shifting tropomyosin off actin binding sites, myosin heads bind actin and produce force.", correct: true },
        { text: "Action potential → troponin-tropomyosin shift → calcium release → actin-myosin cross-bridge formation", explanation: "The sequence is reversed. Calcium must be released from the SR first in order to bind troponin and move tropomyosin — the troponin shift is a consequence of calcium binding, not the trigger for it.", correct: false },
        { text: "Calcium release → action potential propagation → cross-bridge formation → troponin activation", explanation: "Calcium release is triggered by the action potential, not the reverse. An action potential must precede calcium release. This sequence has the cause and effect inverted.", correct: false },
        { text: "ACh release → immediate actin-myosin binding → action potential generation → calcium influx", explanation: "ACh triggers a postsynaptic action potential on the muscle fiber, which then travels to the T-tubules to trigger SR calcium release. Actin-myosin binding cannot occur without calcium first unblocking the binding sites on actin.", correct: false }
      ],
      correctIndex: 0,
      explanation: "Excitation-contraction coupling: Motor neuron AP → ACh at NMJ → muscle fiber depolarization → AP along T-tubules → SR releases Ca2+ → Ca2+ binds troponin → tropomyosin moves off actin → myosin cross-bridges attach → power stroke → sarcomere shortens → force produced."
    },
    {
      id: "m1-exam-035",
      topic: "kinetic-chain",
      pool: "exam",
      stem: "During an OHSA, you observe a client's knees caving inward (knee valgus) during the squat descent. In addition to hip abductor weakness, which OTHER muscle imbalance MOST commonly contributes to this compensation according to NASM?",
      options: [
        { text: "Overactive vastus lateralis pulling the patella laterally", explanation: "Vastus lateralis overactivity can cause patellar maltracking but acts directly at the knee — it does not explain the proximal cause of femoral adduction/internal rotation that creates the valgus angle. This is a local finding, not the kinetic chain driver.", correct: false },
        { text: "Overactive adductors and TFL combined with underactive gluteus medius and posterior gluteus maximus", explanation: "Correct. Knee valgus during a squat is driven proximally by femoral adduction and internal rotation. Overactive hip adductors and TFL pull the femur inward; underactive gluteus medius (abduction) and posterior glute max (external rotation) fail to counteract this.", correct: true },
        { text: "Tight hamstrings pulling the tibia posteriorly and creating a valgus moment", explanation: "Hamstring tightness creates a knee flexion bias and can limit squat depth, but tight hamstrings do not produce a valgus force at the knee. The valgus pattern is driven by frontal-plane hip musculature imbalances.", correct: false },
        { text: "Overactive rectus femoris causing the knee to hyperextend rather than flex properly", explanation: "Rectus femoris overactivity can restrict hip extension and knee flexion but would not cause a valgus collapse. Hyperextension is an entirely different compensation from valgus caving.", correct: false }
      ],
      correctIndex: 1,
      explanation: "Knee valgus kinetic chain (NASM): Foot/ankle: overactive peroneals → tibial internal rotation. Hip: overactive adductors/TFL → femoral adduction/IR; underactive glute med/post. glute max → insufficient abduction/ER. Both levels combine to collapse the knee inward. Corrective: SMR adductors/TFL, activate glute med (clamshells, lateral band walks), integrate with squats."
    },
    {
      id: "m1-exam-036",
      topic: "biomechanics",
      pool: "exam",
      stem: "The rotation of the pelvis in the frontal plane during a single-leg squat is controlled by a force-couple. Which pairing BEST describes the force-couple that maintains level pelvis position?",
      options: [
        { text: "Rectus abdominis and erector spinae acting in opposite sagittal-plane directions", explanation: "Rectus abdominis and erector spinae form a sagittal force-couple controlling anterior/posterior pelvic tilt — not the frontal-plane control needed during a single-leg squat.", correct: false },
        { text: "Ipsilateral gluteus medius and contralateral quadratus lumborum acting to prevent contralateral hip drop", explanation: "Correct. During single-leg stance, the stance-side gluteus medius pulls the pelvis laterally (abduction), while the contralateral quadratus lumborum elevates that side of the pelvis. These opposing forces constitute the frontal-plane force-couple that prevents Trendelenburg drop.", correct: true },
        { text: "Bilateral hip flexors acting concentrically to maintain anterior pelvic tilt", explanation: "Bilateral hip flexors acting together produce anterior pelvic tilt (sagittal plane) — they do not form a force-couple controlling frontal-plane pelvic stability during single-leg stance.", correct: false },
        { text: "Ipsilateral TFL and contralateral gluteus maximus balancing rotational forces at the sacrum", explanation: "The primary frontal-plane pelvic stabilizer during single-leg stance is the gluteus medius, with QL as the counterforce. The TFL/glute max pairing does not primarily govern frontal-plane drop prevention.", correct: false }
      ],
      correctIndex: 1,
      explanation: "Force-couple: two forces acting in opposite directions on a structure, creating or preventing rotation. Frontal-plane pelvic stability: stance-side glute medius + contralateral QL = level pelvis. Weakness in either produces Trendelenburg gait — a risk factor for IT band syndrome and low back pain."
    },
    {
      id: "m1-exam-037",
      topic: "exercise-physiology",
      pool: "exam",
      stem: "A client is training for a powerlifting competition and wants to maximize force production in the 1–3 rep range. Which muscle fiber type and neuromuscular adaptation is the PRIMARY target of this training stimulus?",
      options: [
        { text: "Type I fibers — increased mitochondrial density allows faster ATP resynthesis for repeated heavy lifts", explanation: "Type I (slow-twitch) fibers have high mitochondrial density and oxidative capacity but generate relatively low peak force. They are the endurance fiber — not the primary driver of 1–3 rep maximal force production.", correct: false },
        { text: "Type IIx fibers — maximal recruitment through high-threshold motor unit activation and rate coding", explanation: "Correct. Maximal strength training (1–3 RM) requires recruiting the highest-threshold motor units containing Type IIx (and Type IIa) fast-twitch fibers. The neural adaptations — increased motor unit synchronization, rate coding (firing frequency), and disinhibition — are the PRIMARY early adaptations.", correct: true },
        { text: "Type IIa fibers — hypertrophy-driven increases in cross-sectional area maximizing force output", explanation: "Type IIa fibers do hypertrophy and contribute significantly to strength, but hypertrophy is primarily a 6–12 rep adaptation. In the 1–3 rep range, neural adaptations (motor unit recruitment and rate coding) are the dominant responses.", correct: false },
        { text: "Type I and Type IIa fibers — aerobic-oxidative pathway provides ATP for the intense muscular effort", explanation: "The ATP-PC system, not the aerobic pathway, fuels 1–3 rep maximal lifts lasting 3–10 seconds. Aerobic contribution at this intensity and duration is minimal.", correct: false }
      ],
      correctIndex: 1,
      explanation: "Fiber type-rep continuum: 1–5 reps → maximal strength → Type IIx/IIa recruitment + neural adaptations (rate coding, synchronization). 6–12 reps → hypertrophy → Type IIa growth. 15+ reps → muscular endurance → Type I/IIa oxidative adaptations. Powerlifting exploits the neuromuscular system's ability to rapidly recruit high-threshold motor units per Henneman's size principle."
    },
    {
      id: "m1-exam-038",
      topic: "biomechanics",
      pool: "exam",
      stem: "The length-tension relationship predicts that a muscle at its shortened resting position (actively insufficient) will produce LESS force than a muscle at optimal length. Which clinical scenario BEST illustrates active insufficiency?",
      options: [
        { text: "A client with tight hamstrings who cannot touch their toes in a standing position", explanation: "Inability to touch toes reflects passive insufficiency of the hamstrings (the muscle is at its maximum elongation). Active insufficiency is the opposite — reduced force when a muscle is too short, not too long.", correct: false },
        { text: "A sprinter experiencing decreased hip extension force when the knee is already fully extended during toe-off", explanation: "Correct. The hamstrings are a two-joint muscle (flex knee + extend hip). When the knee is already fully extended (as in late stance/toe-off), the hamstrings are maximally shortened at the knee — they cannot effectively shorten further to generate hip extension force. This is active insufficiency of a biarticular muscle.", correct: true },
        { text: "A client producing maximum grip force when the wrist is in slight extension (30 degrees)", explanation: "Maximum grip force in wrist extension is actually an example of the optimal length-tension relationship — the finger flexors are at their ideal length when the wrist is slightly extended. This is not active insufficiency.", correct: false },
        { text: "A distance runner's calf muscles fatiguing after mile 20 of a marathon", explanation: "Calf fatigue at mile 20 reflects metabolic depletion and peripheral fatigue, not active insufficiency. Active insufficiency is a mechanical phenomenon related to joint position and muscle length — not to metabolic fatigue.", correct: false }
      ],
      correctIndex: 1,
      explanation: "Active insufficiency: a biarticular muscle is too short to generate adequate force — occurs when both joints it crosses are simultaneously positioned to shorten it. Hamstrings example: full knee extension + hip extension = maximum hamstring shortening → weak hip extension force. Passive insufficiency is the opposite: muscle too long."
    },
    {
      id: "m1-exam-039",
      topic: "kinetic-chain",
      pool: "exam",
      stem: "A client with a history of chronic ankle sprains presents with knee valgus and contralateral hip drop during a single-leg balance assessment. The NASM kinetic chain model would identify the ankle as the PRIMARY origin of this compensatory chain. Which mechanism BEST explains the connection?",
      options: [
        { text: "Chronic ankle instability causes quadriceps inhibition through the arthrogenic muscle inhibition reflex, weakening knee stability directly", explanation: "Arthrogenic muscle inhibition (AMI) does exist but NASM's kinetic chain model traces the functional cascade through altered proprioception and mechanics — not primarily through direct reflex inhibition of the quadriceps.", correct: false },
        { text: "Altered proprioception from the injured ankle ligaments disrupts normal foot/ankle mechanics, causing excessive pronation, tibial internal rotation, and cascading proximal compensations up the kinetic chain", explanation: "Correct. Chronic lateral ankle sprains damage proprioceptive nerve endings in the ATFL and CFL. Reduced afferent feedback impairs normal supination mechanics → foot pronates → tibia internally rotates → knee valgus → contralateral pelvis drops. The cascade is proprioception-driven, bottom-up.", correct: true },
        { text: "The ankle injury causes the client to shift weight to the opposite leg, creating overuse weakness in the contralateral hip abductors over time", explanation: "While chronic weight-shifting is a real compensatory behavior, it is a loading adaptation — not the NASM kinetic chain mechanism. The model focuses on structural and neuromuscular links within the chain.", correct: false },
        { text: "Peroneal muscle hypertrophy from repeated inversion sprains generates excessive eversion force that directly loads the medial knee compartment", explanation: "After repeated inversion sprains, the peroneals may become overactive as a protective response, but peroneal hypertrophy is not the primary NASM explanation — proprioceptive disruption and altered mechanics are the central mechanism.", correct: false }
      ],
      correctIndex: 1,
      explanation: "NASM kinetic chain cascade from chronic ankle sprain: Damaged ankle ligament proprioceptors → poor supination control → foot pronation → tibial internal rotation → knee valgus → femoral adduction/IR → contralateral pelvic drop (Trendelenburg). Assessment finding traces back to the ankle. Corrective: balance/proprioception training + ankle mobility + glute med activation."
    },
    {
      id: "m1-exam-040",
      topic: "exercise-physiology",
      pool: "exam",
      stem: "A client performs a bout of low-intensity steady-state cardio for 60 minutes. Approximately 20 minutes into the session, which metabolic shift is MOST likely occurring?",
      options: [
        { text: "A shift from aerobic metabolism to anaerobic glycolysis as glycogen stores begin to deplete", explanation: "This is backwards. Depletion of glycogen at low intensity causes a shift toward fat oxidation, not toward anaerobic glycolysis. Anaerobic glycolysis is recruited when intensity exceeds aerobic capacity — not during low-intensity steady state.", correct: false },
        { text: "An increasing reliance on fat oxidation (beta-oxidation) as muscle glycogen decreases and free fatty acid mobilization increases", explanation: "Correct. During prolonged low-to-moderate intensity exercise, the body progressively shifts toward fat as the primary fuel source as duration increases. At 20 minutes of low-intensity work, lipolysis is accelerating and beta-oxidation contribution is rising — the basis for Zone 2 training and fat-adaptation.", correct: true },
        { text: "Complete transition to the ATP-PC system as phosphocreatine stores are upregulated during steady-state work", explanation: "The ATP-PC system cannot sustain activity beyond ~10–15 seconds and PCr is not upregulated during steady-state exercise. This system is irrelevant to 60-minute low-intensity cardio.", correct: false },
        { text: "Respiratory exchange ratio (RER) rises toward 1.0, indicating a shift to exclusively carbohydrate metabolism", explanation: "During prolonged low-intensity exercise, RER typically falls toward ~0.70–0.75 as fat oxidation increases — the opposite direction. RER approaching 1.0 indicates high-intensity exercise dominated by carbohydrate oxidation.", correct: false }
      ],
      correctIndex: 1,
      explanation: "Fuel substrate shift during prolonged low-intensity exercise: Carbohydrate-dominant early → progressive shift toward fat oxidation as duration increases. RER falls toward 0.7 (pure fat = 0.70; pure carb = 1.0). Mechanism: declining glycogen → increased glucagon/epinephrine → enhanced lipolysis → elevated plasma FFA → increased beta-oxidation. This underpins Zone 2 training for metabolic health."
    }
  ]
};
