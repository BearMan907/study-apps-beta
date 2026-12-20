// NASM CPT 7th Edition — Module 2: Fitness Assessments
// Covers: Health Screening, Postural Assessment, Movement Assessment, Performance Testing

window.NASM_MODULE_2 = {
  id: "fitness-assessments",
  number: 2,
  title: "Fitness Assessments",
  examWeight: "Chapters 5 & 6 (~16% of exam)",

  topics: [

    // ============================================================
    // TOPIC 1: Health History & Risk Stratification
    // ============================================================
    {
      id: "health-screening",
      title: "Health History & Risk Stratification",
      media: [
        { type: "youtube", id: "S7ch_gYODk4", title: "PAR-Q & Health Screening for Personal Trainers", placement: "bottom" }
      ],
      content: `## Health History & Risk Stratification

Before any fitness assessment or exercise program begins, a personal trainer must complete a thorough health history screening. This protects both the client AND the trainer — it identifies potential contraindications, guides exercise selection, and establishes a legal record.

---

## The PAR-Q+

The **Physical Activity Readiness Questionnaire Plus (PAR-Q+)** is NASM's recommended pre-exercise health screening tool. It replaced the older PAR-Q with a more comprehensive two-stage approach:

**Stage 1** — General health questions (7 yes/no questions)
- If all answers are NO → client is cleared to begin moderate exercise
- If any answer is YES → proceed to Stage 2

**Stage 2** — Condition-specific follow-up questions for common chronic conditions
- If Stage 2 indicates a concern → client needs **medical clearance** before beginning

<div class="exam-strategy"><strong>Key Rule:</strong> The PAR-Q+ screens for conditions that require physician clearance BEFORE exercise. When in doubt, always refer to a physician. The cost of one cleared client is zero. The cost of ignoring a cardiac condition is catastrophic.</div>

<div class="trainer-corner"><strong>Trainer's Corner:</strong> Do the PAR-Q+ BEFORE you show a prospective client any exercises. I know it feels like slowing down the excitement, but it protects you both. Print it out, sit them down with it before the tour, and go over it together. Any yes answer is a conversation — and most of the time it just means a quick doctor's visit before you start. Frame it as: "I want to make sure everything we do is going to be safe and effective for YOUR body."</div>

---

## ACSM Risk Stratification

NASM references ACSM (American College of Sports Medicine) guidelines for cardiovascular risk stratification. Risk is determined by the presence of **cardiovascular disease risk factors**:

### Positive Risk Factors (increase risk)

| Risk Factor | Threshold |
|---|---|
| Age | Men ≥ 45; Women ≥ 55 |
| Family history | MI or coronary revascularization in 1st-degree male relative < 55 or female relative < 65 |
| Cigarette smoking | Current smoker OR quit within past 6 months |
| Sedentary lifestyle | Not accumulating ≥30 min of moderate activity on ≥3 days/week for ≥3 months |
| Obesity | BMI ≥ 30 kg/m² OR waist girth > 102 cm (men) / > 88 cm (women) |
| Hypertension | Resting BP ≥ 130/80 mmHg (on 2 separate occasions) OR on antihypertensive meds |
| Dyslipidemia | LDL ≥ 130 mg/dL OR HDL < 40 mg/dL OR on lipid-lowering meds |
| Prediabetes/Diabetes | Fasting glucose ≥ 100 mg/dL or HbA1c ≥ 5.7% |

### Negative Risk Factor (decreases risk)

| Risk Factor | Threshold |
|---|---|
| High HDL cholesterol | ≥ 60 mg/dL (subtracts one positive risk factor) |

### Three Risk Categories

| Category | Definition |
|---|---|
| **Low Risk** | Men < 45 OR women < 55 with ≤ 1 positive risk factor |
| **Moderate Risk** | Men ≥ 45 OR women ≥ 55, OR ≥ 2 positive risk factors |
| **High Risk** | Known cardiovascular, pulmonary, or metabolic disease OR symptoms |

---

## Assessment Order

NASM specifies a recommended sequence that moves from least to most stressful:

1. **Resting measures** — Blood pressure, resting heart rate, height/weight/BMI
2. **Static postural assessment** — Standing posture, plumb line analysis
3. **Movement assessments** — OHSA, SLS, pushing/pulling assessments
4. **Performance assessments** — Cardiorespiratory, muscular strength/endurance, body composition

---

## Resting Vital Signs

### Blood Pressure Classification (AHA/ACC 2017)

| Category | Systolic | | Diastolic |
|---|---|---|---|
| Normal | < 120 | and | < 80 |
| Elevated | 120–129 | and | < 80 |
| Stage 1 Hypertension | 130–139 | or | 80–89 |
| Stage 2 Hypertension | ≥ 140 | or | ≥ 90 |
| Hypertensive Crisis | > 180 | and/or | > 120 |

**Do NOT begin exercise** if resting BP > 180/110 mmHg — refer for medical clearance.

### Resting Heart Rate (RHR)

- Normal resting HR: **60–100 bpm**
- Well-trained athletes: may be 40–60 bpm (bradycardia — normal for them)
- Measure after 5 minutes quiet seated rest
- Palpate radial pulse (wrist) or carotid (neck — gentle pressure only)

---

## Medical Referral Criteria

The following require physician clearance BEFORE beginning an exercise program:

- Any YES on PAR-Q+ Stage 2
- High-risk cardiovascular classification
- Uncontrolled hypertension (> 180/110)
- Recent cardiac event (heart attack, surgery, stent)
- Uncontrolled diabetes
- Bone/joint pain not previously evaluated
- Unusual shortness of breath or chest pain at rest or with mild activity

<div class="exam-strategy"><strong>Scope of Practice:</strong> Personal trainers screen — they do NOT diagnose. You can identify that a client has elevated blood pressure and refer them to a physician, but you cannot tell a client they have hypertension. NASM exam loves scope of practice questions.</div>
`
    },

    // ============================================================
    // TOPIC 2: Static Postural Assessment
    // ============================================================
    {
      id: "static-postural-assessment",
      title: "Static Postural Assessment",
      media: [
        { type: "youtube", id: "3ccQAnh-tOE", title: "Upper & Lower Crossed Syndromes Explained", placement: "bottom" }
      ],
      content: `## Static Postural Assessment

A static postural assessment evaluates how the body holds itself at rest. Deviations from ideal alignment indicate muscle imbalances — certain muscles are **overactive/tight** (pulling the body out of alignment) while opposing muscles are **underactive/weak** (not holding their position).

**The tool:** A **plumb line** — vertical reference line falling through:
- Ear → shoulder → hip (greater trochanter) → knee → ankle (lateral malleolus)

---

## Ideal Posture (Neutral Alignment)

### Lateral View (Side)
- Ear over shoulder over hip over knee over ankle
- Cervical spine: slight lordosis
- Thoracic spine: slight kyphosis
- Lumbar spine: slight lordosis
- Knees: slight flexion (~5–10°)

### Anterior View (Front)
- Head level (not tilted)
- Shoulders level
- Hands equidistant from body
- ASIS (hip points) level
- Patellae pointing straight ahead
- Feet pointing straight ahead (slight external rotation ≤5° is acceptable)

### Posterior View (Back)
- Head level
- Scapulae flat against ribcage, equidistant from spine
- Hips level
- Popliteal creases level

---

## Muscle Imbalance Syndromes

NASM identifies three primary postural distortion syndromes. Every exam will have 2–3 questions on these.

---

### Upper Crossed Syndrome (UCS)

Caused by prolonged sitting, computer use, and forward-head posture.

**Posture:** Forward head, rounded shoulders, increased thoracic kyphosis

| Overactive (Tight) | Underactive (Weak) |
|---|---|
| Upper trapezius | Deep cervical flexors (longus colli/capitis) |
| Levator scapulae | Lower trapezius |
| Sternocleidomastoid (SCM) | Serratus anterior |
| Pectoralis major/minor | Rhomboids |
| Latissimus dorsi (lower fibers) | Middle trapezius |

<div class="exam-strategy"><strong>Memory Aid:</strong> In UCS — the muscles at the TOP of the chest and the BACK of the neck are tight. The muscles at the FRONT of the neck and the BACK of the shoulders are weak. The "X" pattern crosses through the shoulder girdle.</div>

<div style="text-align:center;margin:16px 0;"><img src="img/upper-crossed.svg" alt="Upper Crossed Syndrome diagram" style="max-width:240px;border-radius:8px;border:1px solid var(--gray-light);"></div>

---

### Lower Crossed Syndrome (LCS)

Caused by prolonged sitting, tight hip flexors, and weak glutes.

**Posture:** Anterior pelvic tilt, increased lumbar lordosis, slight knee extension

| Overactive (Tight) | Underactive (Weak) |
|---|---|
| Hip flexors (iliopsoas, rectus femoris) | Gluteus maximus |
| Erector spinae | Gluteus medius |
| TFL/IT band | Deep abdominals (TVA) |
| Latissimus dorsi | Hamstrings (lengthened, not weak in classic sense) |

<div class="exam-strategy"><strong>Memory Aid:</strong> LCS = Lower body. Sitting all day = short hip flexors, overpowered erectors = anteriorly rotated pelvis. The glutes and abs are the weak duo. The "X" crosses at the lumbar-hip junction.</div>

<div style="text-align:center;margin:16px 0;"><img src="img/lower-crossed.svg" alt="Lower Crossed Syndrome diagram" style="max-width:240px;border-radius:8px;border:1px solid var(--gray-light);"></div>

---

### Pronation Distortion Syndrome

Caused by foot pronation (rolling inward), often paired with LCS distortions.

**Posture:** Feet externally rotated, knees collapse medially (valgus), tibial internal rotation

| Overactive (Tight) | Underactive (Weak) |
|---|---|
| Peroneals | Anterior tibialis |
| Lateral gastrocnemius/soleus | Posterior tibialis |
| TFL/IT band | VMO (vastus medialis oblique) |
| Adductors | Gluteus medius/maximus |
| Biceps femoris (short head) | |

---

## Posture Summary Table

| Observation | Likely Tight (Overactive) | Likely Weak (Underactive) |
|---|---|---|
| Forward head | Upper trap, SCM, levator scapulae | Deep cervical flexors |
| Rounded shoulders | Pec major/minor, lats | Mid/lower trap, rhomboids, serratus ant. |
| Anterior pelvic tilt | Hip flexors, erectors, TFL | Glutes, TVA |
| Knee valgus | Adductors, TFL, peroneals | Glute med, VMO, tibialis ant. |
| Flat feet/overpronation | Peroneals, gastrocnemius | Posterior tibialis, intrinsic foot |

<div class="exam-strategy"><strong>Test Strategy:</strong> If an exam question shows a postural deviation, identify the overactive muscles first — they shorten and pull the segment. The underactive muscles are usually the antagonists. Corrective exercise = inhibit overactive (SMR) → lengthen overactive (stretch) → activate/integrate underactive (strengthen).</div>
`
    },

    // ============================================================
    // TOPIC 3: Movement Assessments
    // ============================================================
    {
      id: "movement-assessments",
      title: "Movement Assessments (OHSA & SLS)",
      media: [
        { type: "youtube", id: "dtBvwmMpcRg", title: "Overhead Squat Assessment — NASM (Axiom Fitness)", placement: "bottom" }
      ],
      content: `## Movement Assessments

Dynamic assessments reveal how the body moves under load — exposing compensations that static posture may not catch. The two primary NASM movement assessments are the **Overhead Squat Assessment (OHSA)** and the **Single-Leg Squat (SLS)**.

---

## Overhead Squat Assessment (OHSA)

The OHSA is NASM's primary movement screening tool. The client performs a squat with arms overhead while the assessor observes from 3 views.

### Setup
- Feet shoulder-width apart, toes pointed straight ahead (acceptable: ≤5° external rotation)
- Arms raised overhead, elbows extended, palms facing forward
- Squat to comfortable depth (at least thighs parallel to floor)
- Perform 5 repetitions
- Observe from anterior (front), lateral (side), and posterior (back)

### The 5 Compensation Checkpoints

---

#### Checkpoint 1: Foot/Ankle Complex

**Compensation: Feet Turn Out**

| Overactive (Inhibit/Stretch) | Underactive (Activate/Strengthen) |
|---|---|
| Soleus | Medial gastrocnemius |
| Lateral gastrocnemius | Medial hamstrings |
| Biceps femoris (short head) | Gluteus medius/maximus |
| TFL | |

**Compensation: Feet Flatten (Overpronation/Arch Collapses)**

| Overactive | Underactive |
|---|---|
| Peroneals | Anterior tibialis |
| Lateral gastrocnemius | Posterior tibialis |
| TFL | VMO |

---

#### Checkpoint 2: Knees

**Compensation: Knees Cave In (Valgus)**

| Overactive | Underactive |
|---|---|
| Adductor complex | Gluteus medius/maximus |
| TFL/IT band | VMO |
| Biceps femoris (short head) | Anterior tibialis |
| Lateral gastrocnemius | Posterior tibialis |

**Compensation: Knees Bow Out (Varus)**

| Overactive | Underactive |
|---|---|
| Piriformis | Adductors (complex) |
| TFL/IT band | Gluteus medius |
| Biceps femoris | |

---

#### Checkpoint 3: Lumbo-Pelvic-Hip Complex (LPHC)

**Compensation: Excessive Forward Lean of Torso**

| Overactive | Underactive |
|---|---|
| Soleus | Anterior tibialis |
| Gastrocnemius | Quadriceps |
| Hip flexors | Gluteus maximus |

**Compensation: Low-Back Arches (Excessive Lordosis / Anterior Tilt)**

| Overactive | Underactive |
|---|---|
| Hip flexors (iliopsoas) | Gluteus maximus |
| Erector spinae | Hamstrings |
| Latissimus dorsi | Intrinsic core stabilizers (TVA, multifidus) |

**Compensation: Low-Back Rounds (Flexion / Posterior Tilt)**

| Overactive | Underactive |
|---|---|
| Hamstrings | Erector spinae |
| Hip flexors (lengthened) | Gluteus maximus |

---

#### Checkpoint 4: Shoulder/Cervical Spine

**Compensation: Arms Fall Forward**

| Overactive | Underactive |
|---|---|
| Latissimus dorsi | Mid/lower trapezius |
| Teres major | Rhomboids |
| Pectoralis minor | Rotator cuff |

---

### OHSA Compensation Quick Reference

| What You See | Likely Overactive (SMR + Stretch) | Likely Underactive (Activate) |
|---|---|---|
| Feet turn out | Peroneals, soleus, TFL | Medial gastro, medial hamstrings, glute med |
| Knees cave in | Adductors, TFL, lateral gastroc | Glute med/max, VMO, ant. tibialis |
| Low-back arches | Hip flexors, erectors, lats | Glutes, TVA, hamstrings |
| Arms fall forward | Lats, teres major, pec minor | Mid/lower trap, rhomboids, rotator cuff |
| Forward trunk lean | Soleus, gastroc, hip flexors | Ant. tibialis, quad, glute max |

---

## Single-Leg Squat Assessment (SLS)

The SLS reveals compensations under greater challenge (balance + single-leg load). Especially useful for athletic clients.

### Setup
- Stand on one leg, hands on hips or extended for balance
- Squat to ~60° knee flexion
- Observe from anterior and lateral views
- Test both sides; note asymmetries

### Compensations
- **Knee valgus** — same overactive/underactive profile as OHSA
- **Excessive forward lean** — soleus, gastroc, hip flexors overactive
- **Trunk lateral flexion** (trendelenburg) — weak gluteus medius on stance leg

<div style="text-align:center;margin:16px 0;"><img src="img/knee-valgus.svg" alt="Knee valgus vs normal alignment" style="max-width:260px;border-radius:8px;border:1px solid var(--gray-light);"></div>

---

## Corrective Exercise Continuum

Once compensations are identified, NASM's corrective approach is a 4-step process:

| Step | Phase | Technique | Tool |
|---|---|---|---|
| 1 | **Inhibit** | Self-Myofascial Release (SMR) | Foam roller, lacrosse ball |
| 2 | **Lengthen** | Static Stretching (30–60 sec) | Active/passive stretching |
| 3 | **Activate** | Isolated Strengthening | Low-load exercises targeting underactive muscles |
| 4 | **Integrate** | Dynamic Integrated Movement | Multi-joint patterns (squat, hinge, push, pull) |

<div class="exam-strategy"><strong>Exam Logic:</strong> Every OHSA compensation has a corrective prescription. Learn the formula: overactive muscles → foam roll + stretch; underactive muscles → isolated activation → integrated movement. The exam will give you a compensation and ask for the corrective action.</div>

<div class="trainer-corner"><strong>Trainer's Corner:</strong> The OHSA feels clinical on paper, but on the floor it takes about 90 seconds. Film it. A phone on a tripod pointing forward and from the side gives you a record you can replay and show the client. Most people have never seen themselves move — seeing your own knee cave in or low back arch is a powerful motivator to address it. Show them in week 1, then again in week 8. That side-by-side comparison is one of the most satisfying things you can demonstrate as a trainer.</div>
`
    },

    // ============================================================
    // TOPIC 4: Performance Assessments
    // ============================================================
    {
      id: "performance-assessments",
      title: "Performance Assessments",
      media: [
        { type: "youtube", id: "0IoIquvGNiw", title: "Corrective Exercise & Performance Assessments (NASM)", placement: "bottom" }
      ],
      content: `## Performance Assessments

Performance assessments measure fitness capacity — cardiorespiratory endurance, muscular strength and endurance, and body composition. These are distinct from movement assessments (which measure quality) — performance assessments measure quantity.

---

## Cardiorespiratory Assessments

### Submaximal Cardio Tests

NASM recommends submaximal testing (working at a percentage of max HR, not to exhaustion) for most general population clients.

**YMCA 3-Minute Step Test**
- Step up/down a 12-inch bench at 96 bpm (metronome) for 3 minutes
- Immediately measure HR for 1 minute post-test
- Lower recovery HR = better cardiovascular fitness
- Simple, requires only a step and a metronome

**Rockport Walk Test**
- Walk 1 mile as fast as possible
- Record time and immediate post-test HR
- Uses the Kline formula (adjusts for age, weight, sex, HR, time) to estimate VO₂ max

### Heart Rate Reserve (HRR) Method — Karvonen Formula

Used to calculate target training heart rate zones:

**Target HR = ((HRmax − HRrest) × % intensity) + HRrest**

- **HRmax** = 220 − age (estimated)
- This formula ensures intensity is relative to the individual's actual cardiovascular reserve

**Example:** Client is 40 years old, RHR = 65 bpm, training at 70% intensity:
- HRmax = 220 − 40 = 180 bpm
- HHR = 180 − 65 = 115 bpm
- Target HR = (115 × 0.70) + 65 = 145.5 bpm

---

## Muscular Strength & Endurance Assessments

### Push-Up Test
- Men: full body (hands and toes); Women: modified (hands and knees) or full
- Count maximum repetitions without rest until failure or form breaks down
- Norms vary by age/sex — compare to ACSM/NSCA tables
- Tests upper body muscular endurance

### Squat Assessment
- Body weight squat to parallel
- 60-second max reps or AMRAP (as many reps as possible)
- Tests lower body muscular endurance

### One-Repetition Maximum (1RM)
- Heaviest weight that can be lifted once with correct form
- Used to calculate training percentages (% 1RM) for OPT model phases
- Can be estimated with submaximal reps using the Epley formula:

**Epley Estimated 1RM = Weight × (1 + Reps/30)**

- Example: Client lifts 135 lbs × 10 reps → 135 × (1 + 10/30) = 135 × 1.33 = ~180 lbs estimated 1RM
- Most practical for strength/hypertrophy phases; avoid true 1RM testing with beginners

---

## Body Composition Assessments

### Methods Comparison

| Method | Principle | Accuracy | Practical? |
|---|---|---|---|
| **Hydrostatic (underwater) weighing** | Archimedes principle — fat floats, lean sinks | High (gold standard) | Low (lab only) |
| **DEXA scan** | Dual-energy X-ray absorptiometry | Very high | Moderate (medical) |
| **Air Displacement Plethysmography (Bod Pod)** | Air displacement to measure body volume | High | Moderate |
| **Skinfold calipers** | Measure subcutaneous fat at specific sites | Moderate (trained tester) | High |
| **Bioelectrical Impedance (BIA)** | Electrical current through body | Low–Moderate | Very high |
| **BMI** | Weight ÷ height² (kg/m²) | Low (does not measure fat %) | Very high |

### ACSM Body Fat % Norms

| Category | Men | Women |
|---|---|---|
| Essential fat | 2–5% | 10–13% |
| Athletes | 6–13% | 14–20% |
| Fitness | 14–17% | 21–24% |
| Acceptable | 18–24% | 25–31% |
| Obese | ≥ 25% | ≥ 32% |

### Skinfold Sites (Jackson-Pollock 3-Site)
- **Men:** Chest, abdomen, thigh
- **Women:** Triceps, suprailiac, thigh

### Waist-to-Hip Ratio (WHR)
- High disease risk thresholds: Men > 0.95; Women > 0.86
- Visceral (abdominal) fat is more metabolically dangerous than subcutaneous fat

---

## Fitness Assessment Battery — Recommended Order

Always follow this progression (least to most stressful):

1. Resting HR and blood pressure
2. Height, weight, BMI, body composition
3. Static postural assessment
4. OHSA and SLS (movement assessments)
5. Cardiorespiratory fitness (submaximal test)
6. Muscular endurance (push-up test, squat test)
7. Muscular strength (1RM estimation — advanced clients only)
8. Flexibility (sit-and-reach)

<div class="exam-strategy"><strong>Key Numbers to Memorize:</strong> Resting BP cut-off for exercise: 180/110. ACSM obese body fat: men ≥25%, women ≥32%. Karvonen formula. Epley 1RM formula. YMCA step test: 12-inch bench, 96 bpm. These numbers appear directly on the exam.</div>
`
    }
  ],

  // ============================================================
  // ALL QUESTIONS — linked by topic: "topic-id"
  // ============================================================
  questions: [

    // ---- Health Screening ----
    {
      id: "hs-q1",
      topic: "health-screening",
      stem: "Which pre-exercise health screening tool does NASM recommend for all new clients before beginning an exercise program?",
      options: [
        "A) ACSM risk stratification questionnaire",
        "B) PAR-Q+",
        "C) SOAP note intake form",
        "D) Physician's clearance letter"
      ],
      correctIndex: 1,
      explanation: "NASM recommends the PAR-Q+ (Physical Activity Readiness Questionnaire Plus) as the standard pre-exercise health screening tool for all new clients."
    },
    {
      id: "hs-q2",
      topic: "health-screening",
      stem: "A client's PAR-Q+ Stage 1 yields two YES answers. What is the correct next step?",
      options: [
        "A) Proceed directly to fitness assessments with caution",
        "B) Deny the client from exercising indefinitely",
        "C) Move to Stage 2 of the PAR-Q+ for condition-specific follow-up",
        "D) Refer the client to a cardiologist immediately"
      ],
      correctIndex: 2,
      explanation: "Any YES answer on PAR-Q+ Stage 1 triggers Stage 2 — condition-specific follow-up questions. Only if Stage 2 also indicates concern should the trainer require medical clearance."
    },
    {
      id: "hs-q3",
      topic: "health-screening",
      stem: "According to ACSM risk stratification, which combination classifies a client as MODERATE risk?",
      options: [
        "A) Male age 40 with no known risk factors",
        "B) Female age 56 with 1 positive risk factor",
        "C) Male age 30 with no risk factors and no symptoms",
        "D) Female age 45 with known coronary artery disease"
      ],
      correctIndex: 1,
      explanation: "Moderate risk = men ≥45 OR women ≥55, OR ≥2 positive risk factors. A 56-year-old woman qualifies by age alone, regardless of how many risk factors she has."
    },
    {
      id: "hs-q4",
      topic: "health-screening",
      stem: "A client has an HDL cholesterol of 65 mg/dL. How does this affect ACSM risk stratification?",
      options: [
        "A) It adds one positive risk factor to the tally",
        "B) It is neutral — HDL is not a cardiovascular risk factor",
        "C) It subtracts one positive risk factor from the tally",
        "D) It automatically moves the client to low-risk category"
      ],
      correctIndex: 2,
      explanation: "HDL ≥ 60 mg/dL is a NEGATIVE risk factor — it is cardioprotective and subtracts one positive risk factor from the total count used in risk stratification."
    },
    {
      id: "hs-q5",
      topic: "health-screening",
      stem: "A new client has a resting blood pressure of 185/115 mmHg at their intake session. What should the trainer do?",
      options: [
        "A) Begin light-intensity exercise to help lower the blood pressure",
        "B) Postpone the session and refer the client to a physician before beginning exercise",
        "C) Proceed with assessments only; avoid cardiorespiratory testing",
        "D) Measure blood pressure again in 10 minutes and proceed if lower"
      ],
      correctIndex: 1,
      explanation: "Resting BP > 180/110 mmHg is a contraindication to exercise. The trainer must postpone the session and refer the client for medical evaluation before beginning any exercise program."
    },
    {
      id: "hs-q6",
      topic: "health-screening",
      stem: "Which of the following is classified as a POSITIVE cardiovascular disease risk factor according to ACSM?",
      options: [
        "A) HDL of 65 mg/dL",
        "B) LDL of 140 mg/dL",
        "C) BMI of 27 kg/m²",
        "D) Resting BP of 128/78 mmHg"
      ],
      correctIndex: 1,
      explanation: "LDL ≥ 130 mg/dL is a positive risk factor (dyslipidemia threshold). HDL ≥ 60 is protective (negative factor). BMI ≥ 30 = obesity threshold (27 doesn't qualify). BP 128/78 is elevated but below Stage 1 hypertension threshold of 130/80."
    },
    {
      id: "hs-q7",
      topic: "health-screening",
      stem: "The recommended order for conducting fitness assessments proceeds from:",
      options: [
        "A) Most stressful to least stressful",
        "B) Least stressful to most stressful",
        "C) Cardiorespiratory first, then postural",
        "D) Strength first, then movement quality"
      ],
      correctIndex: 1,
      explanation: "NASM specifies assessments should progress from least to most stressful: resting vitals → body composition → static posture → movement assessments → cardiorespiratory → muscular endurance → strength."
    },
    {
      id: "hs-q8",
      topic: "health-screening",
      stem: "Which client would be classified as HIGH RISK according to ACSM risk stratification?",
      options: [
        "A) A 50-year-old woman with 2 positive risk factors",
        "B) A 35-year-old male smoker with a family history of heart disease",
        "C) A 60-year-old woman with a diagnosed history of peripheral vascular disease",
        "D) A 45-year-old man with elevated fasting glucose and obesity"
      ],
      correctIndex: 2,
      explanation: "High risk = known cardiovascular, pulmonary, or metabolic disease. Peripheral vascular disease is a cardiovascular disease — this client is automatically high risk regardless of other factors."
    },
    {
      id: "hs-q9",
      topic: "health-screening",
      stem: "A client reports that they quit smoking 4 months ago. How should this be classified in ACSM risk stratification?",
      options: [
        "A) Not a risk factor — the client no longer smokes",
        "B) A positive risk factor — requires quitting for at least 6 months to be removed",
        "C) Only a risk factor if the client smoked for more than 10 years",
        "D) A negative risk factor because cessation reduces cardiovascular risk"
      ],
      correctIndex: 1,
      explanation: "Cigarette smoking counts as a positive risk factor if the client is a current smoker OR quit within the past 6 months. 4 months post-cessation still qualifies as a positive risk factor."
    },
    {
      id: "hs-q10",
      topic: "health-screening",
      stem: "According to NASM, what is the normal range for resting heart rate in a generally healthy adult?",
      options: [
        "A) 50–80 bpm",
        "B) 60–100 bpm",
        "C) 70–110 bpm",
        "D) 55–90 bpm"
      ],
      correctIndex: 1,
      explanation: "Normal resting heart rate is 60–100 bpm. Values below 60 (bradycardia) are common in trained athletes and may be normal. Values above 100 (tachycardia) at rest warrant further evaluation."
    },
    {
      id: "hs-q11",
      topic: "health-screening",
      stem: "Which statement BEST describes the personal trainer's role when a client reports chest pain during a workout?",
      options: [
        "A) Diagnose whether the pain is musculoskeletal or cardiac in origin",
        "B) Stop the session, call emergency services if needed, and document the incident",
        "C) Continue at reduced intensity while monitoring for worsening symptoms",
        "D) Have the client rest and see if the pain resolves before ending the session"
      ],
      correctIndex: 1,
      explanation: "Chest pain during exercise is a red flag. The trainer must stop the session immediately. If the pain is unresolved or severe, call emergency services. The trainer's role is to respond — not to diagnose the cause."
    },
    {
      id: "hs-q12",
      topic: "health-screening",
      stem: "A client's waist circumference measures 105 cm (41.3 in). According to ACSM, how should this be classified?",
      options: [
        "A) Within the normal range for all adults",
        "B) A positive risk factor for obesity if the client is male",
        "C) Only relevant for body composition assessment, not risk stratification",
        "D) A positive risk factor only if the client is also classified as overweight by BMI"
      ],
      correctIndex: 1,
      explanation: "ACSM uses waist circumference as an indicator of obesity: > 102 cm (40 in) for men, > 88 cm (35 in) for women. A 105 cm waist in a male exceeds the threshold and counts as a positive cardiovascular disease risk factor."
    },

    // ---- Static Postural Assessment ----
    {
      id: "spa-q1",
      topic: "static-postural-assessment",
      stem: "A client presents with forward head posture and rounded shoulders. This is most consistent with which postural distortion syndrome?",
      options: [
        "A) Lower Crossed Syndrome",
        "B) Pronation Distortion Syndrome",
        "C) Upper Crossed Syndrome",
        "D) Kyphosis-Lordosis Posture"
      ],
      correctIndex: 2,
      explanation: "Upper Crossed Syndrome (UCS) is characterized by forward head posture, protracted (rounded) shoulders, and increased thoracic kyphosis — all driven by overactive chest/neck muscles and underactive scapular stabilizers."
    },
    {
      id: "spa-q2",
      topic: "static-postural-assessment",
      stem: "In Upper Crossed Syndrome, which muscles are OVERACTIVE?",
      options: [
        "A) Deep cervical flexors and lower trapezius",
        "B) Rhomboids and serratus anterior",
        "C) Upper trapezius, pectoralis minor, and levator scapulae",
        "D) Gluteus maximus and transverse abdominis"
      ],
      correctIndex: 2,
      explanation: "In UCS, the overactive (tight) muscles are the upper trapezius, levator scapulae, pectoralis major/minor, SCM, and latissimus dorsi. The deep cervical flexors, lower/middle trapezius, and serratus anterior are underactive."
    },
    {
      id: "spa-q3",
      topic: "static-postural-assessment",
      stem: "Lower Crossed Syndrome is characterized by which postural deviation?",
      options: [
        "A) Posterior pelvic tilt and flat low back",
        "B) Anterior pelvic tilt and increased lumbar lordosis",
        "C) Forward head and rounded shoulders",
        "D) Knee valgus and foot overpronation"
      ],
      correctIndex: 1,
      explanation: "Lower Crossed Syndrome presents with anterior pelvic tilt and excessive lumbar lordosis, caused by overactive hip flexors and erectors pulling the pelvis forward, while underactive glutes and abdominals fail to hold neutral."
    },
    {
      id: "spa-q4",
      topic: "static-postural-assessment",
      stem: "In Lower Crossed Syndrome, which muscles are UNDERACTIVE?",
      options: [
        "A) Hip flexors and erector spinae",
        "B) Latissimus dorsi and TFL",
        "C) Gluteus maximus and deep abdominals (TVA)",
        "D) Hamstrings and peroneals"
      ],
      correctIndex: 2,
      explanation: "In LCS, the underactive (weak) muscles are gluteus maximus, gluteus medius, and the deep abdominal stabilizers (transverse abdominis, multifidus). The hip flexors and erectors are the overactive counterparts."
    },
    {
      id: "spa-q5",
      topic: "static-postural-assessment",
      stem: "Pronation Distortion Syndrome is primarily characterized by:",
      options: [
        "A) Forward head and protracted scapulae",
        "B) Foot pronation (flat arches), knee valgus, and internal tibial rotation",
        "C) Anterior pelvic tilt and excessive lumbar extension",
        "D) Shoulder external rotation and reduced thoracic mobility"
      ],
      correctIndex: 1,
      explanation: "Pronation Distortion Syndrome is a lower-extremity dysfunction characterized by foot overpronation, collapsed medial arches, internal tibial rotation, and medial knee collapse (valgus)."
    },
    {
      id: "spa-q6",
      topic: "static-postural-assessment",
      stem: "During a static postural assessment, the ideal plumb line alignment from the lateral view passes through which landmarks?",
      options: [
        "A) Nose, sternum, umbilicus, patella",
        "B) Ear, shoulder, hip (greater trochanter), knee, lateral malleolus",
        "C) Mastoid process, C7 spinous process, ASIS, fibula head",
        "D) Ear, acromion, PSIS, knee, second metatarsal"
      ],
      correctIndex: 1,
      explanation: "Ideal lateral alignment follows a plumb line through: ear → shoulder → hip (greater trochanter) → knee → lateral malleolus (ankle). Deviations from this line indicate muscle imbalances."
    },
    {
      id: "spa-q7",
      topic: "static-postural-assessment",
      stem: "A client stands with feet externally rotated (duck feet), collapsed arches, and medial knee collapse. Which syndrome does this represent?",
      options: [
        "A) Upper Crossed Syndrome",
        "B) Lower Crossed Syndrome",
        "C) Pronation Distortion Syndrome",
        "D) Kyphosis Posture"
      ],
      correctIndex: 2,
      explanation: "External foot rotation, flat arches, and medial knee collapse (valgus) are hallmarks of Pronation Distortion Syndrome, driven by overactive peroneals/TFL and underactive tibialis posterior/glute medius."
    },
    {
      id: "spa-q8",
      topic: "static-postural-assessment",
      stem: "Which muscles are OVERACTIVE in Pronation Distortion Syndrome?",
      options: [
        "A) Tibialis anterior and gluteus medius",
        "B) Peroneals, TFL, lateral gastrocnemius, and adductors",
        "C) VMO, posterior tibialis, and deep hip rotators",
        "D) Erector spinae and hip flexors"
      ],
      correctIndex: 1,
      explanation: "In Pronation Distortion Syndrome, the overactive muscles are peroneals, TFL/IT band, lateral gastrocnemius, biceps femoris (short head), and adductors. These pull the foot into pronation and the knee into valgus."
    },
    {
      id: "spa-q9",
      topic: "static-postural-assessment",
      stem: "From the posterior view during a static postural assessment, which observation would be considered NORMAL?",
      options: [
        "A) Scapular winging (scapulae lifting off ribcage)",
        "B) One shoulder noticeably higher than the other",
        "C) Scapulae equidistant from the spine, flat against the ribcage",
        "D) Visible spinal scoliosis curve"
      ],
      correctIndex: 2,
      explanation: "Normal posterior alignment includes scapulae flat against the ribcage, equidistant from the spine, with level shoulders and hips. Winging, elevation asymmetry, and scoliosis all represent deviations requiring further evaluation."
    },
    {
      id: "spa-q10",
      topic: "static-postural-assessment",
      stem: "Which two syndromes can co-occur in the same client?",
      options: [
        "A) UCS and LCS can co-occur — often seen in desk workers",
        "B) LCS and Pronation Distortion cannot co-occur",
        "C) UCS and Pronation Distortion never co-occur",
        "D) Only one syndrome is possible per client"
      ],
      correctIndex: 0,
      explanation: "UCS and LCS frequently co-occur — this is common in sedentary desk workers. Sitting shortens hip flexors (LCS) and promotes forward head/rounded shoulders (UCS). Pronation Distortion can also co-exist with LCS, as it shares TFL/adductor overactivity."
    },
    {
      id: "spa-q11",
      topic: "static-postural-assessment",
      stem: "In Upper Crossed Syndrome, which muscle is underactive and contributes to scapular instability?",
      options: [
        "A) Upper trapezius",
        "B) Levator scapulae",
        "C) Serratus anterior",
        "D) Pectoralis minor"
      ],
      correctIndex: 2,
      explanation: "The serratus anterior is underactive in UCS. It normally holds the scapulae against the ribcage and assists in upward rotation. When weak, scapular winging and impaired shoulder mechanics result."
    },
    {
      id: "spa-q12",
      topic: "static-postural-assessment",
      stem: "A trainer observes that a client's anterior superior iliac spines (ASIS) are tilted forward and lower than the posterior superior iliac spines (PSIS). This indicates:",
      options: [
        "A) Posterior pelvic tilt",
        "B) Anterior pelvic tilt — consistent with Lower Crossed Syndrome",
        "C) Neutral pelvic alignment",
        "D) Lateral pelvic shift"
      ],
      correctIndex: 1,
      explanation: "When the ASIS is lower than the PSIS, the pelvis is anteriorly tilted — the front of the pelvis drops while the back rises. This is the hallmark pelvic position in Lower Crossed Syndrome."
    },

    // ---- Movement Assessments ----
    {
      id: "ma-q1",
      topic: "movement-assessments",
      stem: "During the OHSA, a client's knees cave inward (valgus). Which muscles are OVERACTIVE?",
      options: [
        "A) Gluteus medius and VMO",
        "B) Adductor complex and TFL",
        "C) Posterior tibialis and soleus",
        "D) Gluteus maximus and hamstrings"
      ],
      correctIndex: 1,
      explanation: "Knee valgus during the OHSA indicates overactive adductors and TFL (plus lateral gastrocnemius and biceps femoris short head). The underactive muscles are gluteus medius, VMO, and anterior tibialis."
    },
    {
      id: "ma-q2",
      topic: "movement-assessments",
      stem: "The OHSA is performed with the client's feet how wide, and arms in what position?",
      options: [
        "A) Hip-width feet, arms crossed over chest",
        "B) Wide stance feet, arms at sides",
        "C) Shoulder-width feet, arms raised overhead palms facing forward",
        "D) Close stance feet, one arm raised"
      ],
      correctIndex: 2,
      explanation: "The OHSA setup is: feet shoulder-width apart with toes forward, arms raised fully overhead with elbows extended and palms facing forward. This position tests full-body movement quality simultaneously."
    },
    {
      id: "ma-q3",
      topic: "movement-assessments",
      stem: "During the OHSA, the client's arms fall forward before reaching squat depth. Which muscles are OVERACTIVE?",
      options: [
        "A) Mid/lower trapezius and rhomboids",
        "B) Latissimus dorsi and teres major",
        "C) Anterior deltoid and biceps brachii",
        "D) Rotator cuff and serratus anterior"
      ],
      correctIndex: 1,
      explanation: "Arms falling forward indicates tight latissimus dorsi and teres major pulling the arms forward. The underactive muscles are mid/lower trapezius, rhomboids, and rotator cuff, which should hold the arms up and back."
    },
    {
      id: "ma-q4",
      topic: "movement-assessments",
      stem: "During the OHSA, a client excessively leans forward with their torso. Which muscles are OVERACTIVE?",
      options: [
        "A) Anterior tibialis and quadriceps",
        "B) Soleus, gastrocnemius, and hip flexors",
        "C) Gluteus maximus and hamstrings",
        "D) Erector spinae and multifidus"
      ],
      correctIndex: 1,
      explanation: "Excessive forward trunk lean indicates overactive soleus, gastrocnemius, and hip flexors limiting ankle dorsiflexion and hip extension. Underactive muscles include anterior tibialis, quadriceps, and gluteus maximus."
    },
    {
      id: "ma-q5",
      topic: "movement-assessments",
      stem: "The corrective exercise continuum prescribes steps in which ORDER?",
      options: [
        "A) Activate → Lengthen → Inhibit → Integrate",
        "B) Lengthen → Inhibit → Integrate → Activate",
        "C) Inhibit → Lengthen → Activate → Integrate",
        "D) Integrate → Activate → Inhibit → Lengthen"
      ],
      correctIndex: 2,
      explanation: "NASM's corrective exercise continuum always follows: Inhibit (SMR) → Lengthen (stretching) → Activate (isolated strengthening) → Integrate (multi-joint movement). You must release the overactive tissues BEFORE strengthening the underactive ones."
    },
    {
      id: "ma-q6",
      topic: "movement-assessments",
      stem: "Which corrective technique is used in the INHIBIT phase of the corrective exercise continuum?",
      options: [
        "A) Resistance band exercises targeting underactive muscles",
        "B) Self-myofascial release (SMR) with a foam roller",
        "C) Static stretching held for 30–60 seconds",
        "D) Dynamic warm-up movement patterns"
      ],
      correctIndex: 1,
      explanation: "The Inhibit phase uses self-myofascial release (SMR) — foam rolling, lacrosse balls, etc. — to reduce overactivity in tight muscles through autogenic inhibition via the Golgi tendon organ."
    },
    {
      id: "ma-q7",
      topic: "movement-assessments",
      stem: "A client's low back arches excessively during the OHSA squat. Which muscles should be targeted for foam rolling and stretching?",
      options: [
        "A) Gluteus maximus and TVA",
        "B) Hip flexors and erector spinae",
        "C) Hamstrings and hip abductors",
        "D) Rectus abdominis and quadriceps"
      ],
      correctIndex: 1,
      explanation: "Excessive low-back arching indicates overactive hip flexors (pulling pelvis into anterior tilt) and overactive erector spinae (extending lumbar spine). These are the targets for foam rolling and stretching in the corrective prescription."
    },
    {
      id: "ma-q8",
      topic: "movement-assessments",
      stem: "The Single-Leg Squat (SLS) assessment is MOST useful for identifying:",
      options: [
        "A) Cardiovascular endurance limitations",
        "B) Movement compensations that require greater balance challenge",
        "C) Muscle fiber type distribution",
        "D) Flexibility deficits in the hamstrings"
      ],
      correctIndex: 1,
      explanation: "The SLS assessment challenges single-leg balance and reveals compensations that the bilateral OHSA might miss — especially gluteus medius weakness (Trendelenburg sign) and knee valgus under greater hip loading."
    },
    {
      id: "ma-q9",
      topic: "movement-assessments",
      stem: "During the OHSA, a client's feet turn out. Which muscles are OVERACTIVE?",
      options: [
        "A) Medial gastrocnemius and posterior tibialis",
        "B) Soleus, lateral gastrocnemius, biceps femoris (short head), and TFL",
        "C) Tibialis anterior and VMO",
        "D) Gluteus medius and medial hamstrings"
      ],
      correctIndex: 1,
      explanation: "Feet turning out (external rotation at the ankle/foot) indicates overactive lateral structures: soleus, lateral gastrocnemius, biceps femoris (short head), and TFL. The underactive muscles are medial gastrocnemius, medial hamstrings, and gluteus medius."
    },
    {
      id: "ma-q10",
      topic: "movement-assessments",
      stem: "The ACTIVATE phase of the corrective exercise continuum involves:",
      options: [
        "A) High-intensity compound exercises",
        "B) Foam rolling to reduce overactive muscle tone",
        "C) Isolated low-load exercises targeting underactive muscles",
        "D) Dynamic integrated movement patterns"
      ],
      correctIndex: 2,
      explanation: "The Activate phase uses isolated, low-load exercises to re-educate and strengthen underactive muscles. Examples: floor bridges for gluteus maximus, side-lying hip abduction for gluteus medius, dead bugs for TVA."
    },
    {
      id: "ma-q11",
      topic: "movement-assessments",
      stem: "From which THREE views is the OHSA typically observed?",
      options: [
        "A) Superior, inferior, and lateral",
        "B) Anterior, posterior, and lateral",
        "C) Medial, lateral, and oblique",
        "D) Lateral only — bilateral asymmetry is assessed separately"
      ],
      correctIndex: 1,
      explanation: "The OHSA is observed from three views: anterior (front), lateral (side), and posterior (back). Each view reveals different compensation checkpoints — anterior shows knee valgus/varus, lateral shows forward lean/low-back arch, posterior shows heel rise and spinal rotation."
    },
    {
      id: "ma-q12",
      topic: "movement-assessments",
      stem: "A trainer notices a client's left hip drops during a single-leg squat on the right leg. This Trendelenburg sign indicates weakness in:",
      options: [
        "A) Right gluteus maximus",
        "B) Left hip flexors",
        "C) Right gluteus medius",
        "D) Left erector spinae"
      ],
      correctIndex: 2,
      explanation: "The Trendelenburg sign (contralateral hip drop during single-leg stance) indicates weakness in the gluteus medius of the STANCE leg — in this case, the right gluteus medius is unable to maintain level pelvis while standing on the right leg."
    },

    // ---- Performance Assessments ----
    {
      id: "pa-q1",
      topic: "performance-assessments",
      stem: "The Karvonen formula calculates target heart rate using:",
      options: [
        "A) Age-predicted max HR only",
        "B) Heart rate reserve multiplied by the desired intensity percentage",
        "C) Resting HR multiplied by the desired intensity percentage",
        "D) ((HRmax − HRrest) × % intensity) + HRrest"
      ],
      correctIndex: 3,
      explanation: "The Karvonen (heart rate reserve) formula: Target HR = ((HRmax − HRrest) × % intensity) + HRrest. This accounts for both the ceiling (max HR) and floor (resting HR) of the individual's cardiovascular range, giving a more accurate target than age-predicted max HR alone."
    },
    {
      id: "pa-q2",
      topic: "performance-assessments",
      stem: "Using the Karvonen formula, what is the target HR for a 30-year-old client with a resting HR of 70 bpm, training at 60% intensity?",
      options: [
        "A) 114 bpm",
        "B) 154 bpm",
        "C) 142 bpm",
        "D) 130 bpm"
      ],
      correctIndex: 2,
      explanation: "HRmax = 220 − 30 = 190. HRR = 190 − 70 = 120. Target = (120 × 0.60) + 70 = 72 + 70 = 142 bpm."
    },
    {
      id: "pa-q3",
      topic: "performance-assessments",
      stem: "The Epley formula estimates 1RM using submaximal loads. A client lifts 100 lbs for 8 reps. What is the estimated 1RM?",
      options: [
        "A) 108 lbs",
        "B) 127 lbs",
        "C) 133 lbs",
        "D) 118 lbs"
      ],
      correctIndex: 2,
      explanation: "Epley: 1RM = Weight × (1 + Reps/30) = 100 × (1 + 8/30) = 100 × 1.267 ≈ 127 lbs. Note: answer B is correct (127). C (133) would be 10 reps. The exam expects approximate calculation — know the formula structure."
    },
    {
      id: "pa-q4",
      topic: "performance-assessments",
      stem: "Which body composition assessment method is considered the gold standard for accuracy?",
      options: [
        "A) Bioelectrical impedance analysis (BIA)",
        "B) BMI calculation",
        "C) Hydrostatic (underwater) weighing",
        "D) Skinfold calipers"
      ],
      correctIndex: 2,
      explanation: "Hydrostatic (underwater) weighing is the gold standard for body composition assessment because it uses Archimedes' principle (fat floats, lean tissue sinks) to calculate body density with high accuracy. It is a laboratory method, so clinical alternatives are used in practice."
    },
    {
      id: "pa-q5",
      topic: "performance-assessments",
      stem: "According to ACSM norms, which body fat percentage would classify a 35-year-old male client as OBESE?",
      options: [
        "A) 18%",
        "B) 21%",
        "C) 25%",
        "D) 14%"
      ],
      correctIndex: 2,
      explanation: "ACSM classifies men at ≥ 25% body fat as obese. For women, the threshold is ≥ 32%. Know both values — the exam frequently tests these cutoffs."
    },
    {
      id: "pa-q6",
      topic: "performance-assessments",
      stem: "The YMCA 3-Minute Step Test measures heart rate after stepping on a 12-inch bench at what cadence?",
      options: [
        "A) 120 bpm",
        "B) 88 bpm",
        "C) 96 bpm",
        "D) 108 bpm"
      ],
      correctIndex: 2,
      explanation: "The YMCA 3-Minute Step Test uses a 12-inch (30 cm) bench with a stepping cadence of 96 bpm (24 step cycles per minute). Recovery HR is measured for 1 minute immediately after — lower is better."
    },
    {
      id: "pa-q7",
      topic: "performance-assessments",
      stem: "Which skinfold sites are used in the Jackson-Pollock 3-site formula for WOMEN?",
      options: [
        "A) Chest, abdomen, and thigh",
        "B) Triceps, suprailiac, and thigh",
        "C) Biceps, subscapular, and iliac crest",
        "D) Abdomen, triceps, and subscapular"
      ],
      correctIndex: 1,
      explanation: "Jackson-Pollock 3-site for women: triceps, suprailiac, and thigh. For men: chest, abdomen, and thigh. These are the most common skinfold site combinations used in fitness settings."
    },
    {
      id: "pa-q8",
      topic: "performance-assessments",
      stem: "The Rockport Walk Test estimates cardiovascular fitness by having clients:",
      options: [
        "A) Run 1.5 miles as fast as possible and record time",
        "B) Walk 1 mile as fast as possible and measure time plus post-test HR",
        "C) Step on a bench for 3 minutes and measure recovery HR",
        "D) Cycle to 85% of age-predicted maximum HR"
      ],
      correctIndex: 1,
      explanation: "The Rockport Walk Test: walk 1 mile as fast as possible (no running), then immediately measure HR. Time and HR are entered into the Kline formula with age, weight, and sex to estimate VO₂ max."
    },
    {
      id: "pa-q9",
      topic: "performance-assessments",
      stem: "Why should a personal trainer avoid true 1RM testing with a new, deconditioned client?",
      options: [
        "A) Deconditioned clients cannot generate enough force to establish a true 1RM",
        "B) The test requires specialized equipment not typically in commercial gyms",
        "C) Maximum-effort lifting increases injury risk; submaximal estimation is safer",
        "D) 1RM testing is only valid for upper-body exercises"
      ],
      correctIndex: 2,
      explanation: "True 1RM testing requires maximum effort, which significantly increases musculoskeletal injury risk in untrained or deconditioned clients. NASM recommends estimating 1RM with submaximal loads using the Epley formula for general clients."
    },
    {
      id: "pa-q10",
      topic: "performance-assessments",
      stem: "A male client has a waist-to-hip ratio of 0.97. According to ACSM, this indicates:",
      options: [
        "A) Healthy ratio — no increased disease risk",
        "B) Moderate risk only if BMI is also elevated",
        "C) High disease risk (threshold for men is > 0.95)",
        "D) The ratio is only relevant for women"
      ],
      correctIndex: 2,
      explanation: "ACSM's high-risk WHR thresholds are: men > 0.95 and women > 0.86. A WHR of 0.97 in a male exceeds the threshold, indicating high visceral fat distribution and increased risk for cardiovascular and metabolic disease."
    },
    {
      id: "pa-q11",
      topic: "performance-assessments",
      stem: "Which method of body composition assessment uses an electrical current to estimate fat and lean mass?",
      options: [
        "A) Hydrostatic weighing",
        "B) DEXA scan",
        "C) Bioelectrical impedance analysis (BIA)",
        "D) Air displacement plethysmography"
      ],
      correctIndex: 2,
      explanation: "Bioelectrical impedance analysis (BIA) passes a low-level electrical current through the body. Fat tissue resists electricity more than water-rich lean tissue — the resistance differential is used to estimate body fat percentage. Hydration status significantly affects results."
    },
    {
      id: "pa-q12",
      topic: "performance-assessments",
      stem: "According to ACSM norms, what body fat % range is classified as 'Fitness' level for women?",
      options: [
        "A) 10–13%",
        "B) 14–20%",
        "C) 21–24%",
        "D) 25–31%"
      ],
      correctIndex: 2,
      explanation: "ACSM body fat norms for women: Essential fat 10–13%, Athletes 14–20%, Fitness 21–24%, Acceptable 25–31%, Obese ≥32%. For men: Essential 2–5%, Athletes 6–13%, Fitness 14–17%, Acceptable 18–24%, Obese ≥25%."
    },

    // ── EXAM POOL ────────────────────────────────────────────────
    {
      id: "m2-exam-001", topic: "health-screening", pool: "exam",
      stem: "Which of the following is classified as a NEGATIVE risk factor in ACSM cardiovascular risk stratification (meaning it REDUCES overall risk)?",
      options: ["A) Sedentary lifestyle", "B) Age ≥45 years (male)", "C) HDL cholesterol ≥60 mg/dL", "D) Family history of coronary artery disease"],
      correctIndex: 2,
      explanation: "HDL ≥60 mg/dL is the one NEGATIVE risk factor — high HDL is cardioprotective and subtracts one positive risk factor from the total count. All other listed options are positive risk factors that increase risk."
    },
    {
      id: "m2-exam-002", topic: "health-screening", pool: "exam",
      stem: "A client answers YES to one question on the PAR-Q+ Stage 1. What is the next appropriate step?",
      options: ["A) Immediately clear them for all types of moderate exercise", "B) Proceed to PAR-Q+ Stage 2 condition-specific follow-up questions", "C) Refuse to train them until they return with written physician clearance", "D) Begin with very light activity only and monitor for symptoms"],
      correctIndex: 1,
      explanation: "One YES on Stage 1 triggers Stage 2, which asks condition-specific follow-up questions about the flagged issue. Only if Stage 2 indicates a concern is physician clearance required. Automatically refusing (C) skips the Stage 2 process."
    },
    {
      id: "m2-exam-003", topic: "health-screening", pool: "exam",
      stem: "A client's resting blood pressure is 142/92 mmHg. According to current guidelines, how is this classified?",
      options: ["A) Elevated (120–129 / <80)", "B) Stage 1 Hypertension (130–139 / 80–89)", "C) Stage 2 Hypertension (≥140 / ≥90)", "D) Hypertensive Crisis (>180 / >120)"],
      correctIndex: 2,
      explanation: "Per ACC/AHA guidelines: Normal <120/<80; Elevated 120–129/<80; Stage 1 HTN 130–139/80–89; Stage 2 HTN ≥140/≥90; Crisis >180/>120. At 142/92, both systolic (≥140) and diastolic (≥90) meet Stage 2 criteria."
    },
    {
      id: "m2-exam-004", topic: "health-screening", pool: "exam",
      stem: "Which statement about informed consent is MOST accurate?",
      options: ["A) It eliminates the trainer's legal liability in all circumstances", "B) It is the same document as a liability waiver", "C) It documents that the client understands the risks of exercise and voluntarily chooses to participate", "D) It is only required for clients with known health conditions"],
      correctIndex: 2,
      explanation: "Informed consent is an educational and ethical process — it ensures clients understand what exercise involves, associated risks, and their right to stop at any time. It does NOT eliminate liability and is NOT the same as a waiver."
    },
    {
      id: "m2-exam-005", topic: "health-screening", pool: "exam",
      stem: "A 56-year-old male client is sedentary, currently smokes, and has a father who had a heart attack at age 52. How many positive ACSM risk factors does he have?",
      options: ["A) 2", "B) 3", "C) 4", "D) 5"],
      correctIndex: 2,
      explanation: "Risk factors present: (1) Age ≥45 for males, (2) Sedentary lifestyle (not accumulating ≥30 min moderate activity ≥3 days/week for ≥3 months), (3) Current smoker, (4) Family history (first-degree male relative with MI before age 55). Total = 4 positive risk factors."
    },
    {
      id: "m2-exam-006", topic: "health-screening", pool: "exam",
      stem: "The PRIMARY purpose of a health history questionnaire before beginning an exercise program is to:",
      options: ["A) Determine the client's target heart rate zones", "B) Calculate the client's body fat percentage and BMI", "C) Identify potential contraindications to exercise and guide appropriate program design", "D) Satisfy legal requirements without clinical purpose"],
      correctIndex: 2,
      explanation: "The health history identifies medical conditions, medications, symptoms, and lifestyle factors that may contraindicate certain exercises, require physician clearance, or necessitate modifications. It protects both client and trainer."
    },
    {
      id: "m2-exam-007", topic: "static-postural-assessment", pool: "exam",
      stem: "A client presents with forward head posture, rounded shoulders, and increased thoracic kyphosis at rest. This pattern is MOST consistent with:",
      options: ["A) Lower Crossed Syndrome", "B) Pronation Distortion Syndrome", "C) Upper Crossed Syndrome", "D) Sway-back posture pattern"],
      correctIndex: 2,
      explanation: "Upper Crossed Syndrome (UCS): forward head, rounded/elevated shoulders, increased thoracic kyphosis. Caused by overactive upper traps/levator scapulae/pec major+minor and underactive deep cervical flexors/lower trap/serratus anterior."
    },
    {
      id: "m2-exam-008", topic: "static-postural-assessment", pool: "exam",
      stem: "In Upper Crossed Syndrome, which muscles are UNDERACTIVE (weak)?",
      options: ["A) Upper trapezius and pectoralis major", "B) Deep cervical flexors and lower trapezius/rhomboids/serratus anterior", "C) Levator scapulae and sternocleidomastoid", "D) Latissimus dorsi and biceps brachii"],
      correctIndex: 1,
      explanation: "UCS underactive muscles: deep cervical flexors (longus colli/capitis), lower trapezius, middle trapezius, rhomboids, serratus anterior. Overactive muscles: upper traps, levator scapulae, SCM, pec major/minor, lats. The 'X' pattern crosses the shoulder girdle."
    },
    {
      id: "m2-exam-009", topic: "static-postural-assessment", pool: "exam",
      stem: "A client displays anterior pelvic tilt and excessive lumbar lordosis at rest. The FIRST corrective step is:",
      options: ["A) Immediately strengthen the gluteus maximus with hip thrusts", "B) Stretch the hamstrings with a standing stretch", "C) Apply SMR (foam rolling) to the hip flexors and erector spinae", "D) Perform abdominal bracing exercises"],
      correctIndex: 2,
      explanation: "Corrective exercise continuum: Inhibit (SMR) first. In LCS, the overactive muscles are hip flexors and erectors — foam roll these before stretching or strengthening. Jumping to activation/integration before inhibiting the overactive muscles reduces effectiveness."
    },
    {
      id: "m2-exam-010", topic: "static-postural-assessment", pool: "exam",
      stem: "Pronation Distortion Syndrome is characterized by which combination?",
      options: ["A) Forward head, rounded shoulders, thoracic kyphosis", "B) Anterior pelvic tilt, lumbar lordosis, hip flexor tightness", "C) Flat arches, knee valgus (medial collapse), and tibial internal rotation", "D) Knee hyperextension, posterior pelvic tilt, flat lumbar curve"],
      correctIndex: 2,
      explanation: "Pronation Distortion: overactive peroneals, lateral gastroc, TFL, and adductors cause foot pronation, knee valgus, and tibial internal rotation. Underactive muscles: tibialis anterior/posterior, VMO, gluteus medius/maximus."
    },
    {
      id: "m2-exam-011", topic: "static-postural-assessment", pool: "exam",
      stem: "Which muscles are OVERACTIVE in Lower Crossed Syndrome?",
      options: ["A) Gluteus maximus and hamstrings", "B) Deep abdominals (TVA) and gluteus medius", "C) Hip flexors (iliopsoas, rectus femoris), erector spinae, and TFL", "D) Lower trapezius and serratus anterior"],
      correctIndex: 2,
      explanation: "LCS overactive muscles: hip flexors (iliopsoas, rectus femoris), erector spinae, TFL, and latissimus dorsi. These pull the pelvis into anterior tilt. Underactive: gluteus maximus, gluteus medius, deep abdominals (TVA), and hamstrings."
    },
    {
      id: "m2-exam-012", topic: "static-postural-assessment", pool: "exam",
      stem: "A client's feet are externally rotated (turned out) at rest during static postural assessment. The MOST likely OVERACTIVE muscles are:",
      options: ["A) Tibialis anterior and gluteus medius", "B) Soleus, lateral gastrocnemius, and biceps femoris (short head)", "C) Posterior tibialis and medial hamstrings", "D) VMO and gluteus maximus"],
      correctIndex: 1,
      explanation: "Feet turned out: overactive lateral structures — soleus, lateral gastrocnemius, biceps femoris (short head), and TFL cause external tibial rotation and foot supination/external rotation. Underactive: medial gastrocnemius, medial hamstrings, gluteus medius."
    },
    {
      id: "m2-exam-013", topic: "static-postural-assessment", pool: "exam",
      stem: "During static postural assessment, a client shows an elevated right shoulder. The MOST likely overactive muscle on the right side is:",
      options: ["A) Lower trapezius (right)", "B) Serratus anterior (right)", "C) Upper trapezius (right)", "D) Rhomboids (right)"],
      correctIndex: 2,
      explanation: "The upper trapezius elevates the scapula. Chronic overactivity (common in desk workers and those who 'shrug' under stress) pulls the shoulder upward. The lower trap is typically underactive on the same side. This is a UCS-related finding."
    },
    {
      id: "m2-exam-014", topic: "movement-assessments", pool: "exam",
      stem: "During the OHSA, a client's arms fall forward. The OVERACTIVE muscles contributing to this compensation are:",
      options: ["A) Lower trapezius, rotator cuff, and posterior deltoid", "B) Latissimus dorsi, teres major, and pectoralis minor", "C) Serratus anterior, rhomboids, and middle trapezius", "D) Deep cervical flexors and lower trapezius"],
      correctIndex: 1,
      explanation: "Arms falling forward = overactive lats, teres major, and pec minor limiting shoulder flexion/overhead mobility. Underactive muscles: lower and middle trapezius, rotator cuff, posterior deltoid. Corrective: foam roll lats, stretch lats/pec minor, activate lower trap."
    },
    {
      id: "m2-exam-015", topic: "movement-assessments", pool: "exam",
      stem: "During the OHSA, a client's heels rise off the ground. The PRIMARY overactive muscles are:",
      options: ["A) Tibialis anterior and gluteus medius", "B) Gastrocnemius and soleus complex (limited dorsiflexion)", "C) Hamstrings and gluteus maximus pulling the pelvis posteriorly", "D) Quadriceps and hip flexors creating forward lean"],
      correctIndex: 1,
      explanation: "Heel rise = limited dorsiflexion → overactive gastrocnemius/soleus pulling the heel up. Corrective: foam roll gastroc/soleus → static calf stretch → activate tibialis anterior → integrate with squat."
    },
    {
      id: "m2-exam-016", topic: "movement-assessments", pool: "exam",
      stem: "During the OHSA, a client's knees cave inward. What is the FIRST step in the corrective exercise sequence?",
      options: ["A) Activate the gluteus medius with clamshells", "B) Perform lateral band walks to strengthen hip abductors", "C) Apply SMR to the adductors and TFL", "D) Stretch the TFL with a standing IT band stretch"],
      correctIndex: 2,
      explanation: "Corrective order for knee valgus: Inhibit (SMR to adductors, TFL) → Lengthen (stretch adductors/TFL) → Activate (clamshells, standing hip abduction) → Integrate (squat with resistance band above knees). SMR always comes first."
    },
    {
      id: "m2-exam-017", topic: "movement-assessments", pool: "exam",
      stem: "A client performs the Single-Leg Squat and their unsupported hip drops toward the floor. This is called:",
      options: ["A) Medial knee collapse (knee valgus)", "B) Tibial torsion during single-leg loading", "C) Trendelenburg sign — indicates gluteus medius weakness on the stance leg", "D) Pronation distortion under single-leg load"],
      correctIndex: 2,
      explanation: "Trendelenburg sign: the pelvis drops on the unsupported side when standing on one leg. This indicates gluteus medius weakness on the STANCE leg (the leg on the ground). The glute med is responsible for frontal-plane pelvic stability."
    },
    {
      id: "m2-exam-018", topic: "movement-assessments", pool: "exam",
      stem: "Excessive forward lean during the OHSA primarily indicates overactivity in which muscles?",
      options: ["A) Quadriceps and adductors pulling the knee forward", "B) Soleus, gastrocnemius, hip flexors, and erector spinae — with underactive tibialis anterior and abdominals", "C) Gluteus maximus and hamstrings creating posterior hip pull", "D) Upper trapezius and levator scapulae causing forward head"],
      correctIndex: 1,
      explanation: "Excessive forward lean: overactive soleus/gastroc (limited dorsiflexion) + overactive hip flexors and erectors (anterior trunk lean). Underactive: tibialis anterior (limits dorsiflexion), anterior core (TVA, rectus abdominis). Address all components for full correction."
    },
    {
      id: "m2-exam-019", topic: "movement-assessments", pool: "exam",
      stem: "The OHSA should be observed from which viewing angles?",
      options: ["A) Anterior (front) only", "B) Lateral (side) only", "C) Anterior and lateral only", "D) Anterior, lateral, and posterior (all three)"],
      correctIndex: 3,
      explanation: "NASM requires observation from all three views: anterior (knee valgus/varus, foot rotation), lateral (forward lean, low-back arch, heel rise), and posterior (heel rise, spinal rotation, foot pronation). Each view reveals different compensations."
    },
    {
      id: "m2-exam-020", topic: "movement-assessments", pool: "exam",
      stem: "During the OHSA, a client's low back arches excessively. Which muscles are UNDERACTIVE?",
      options: ["A) Hip flexors and erector spinae", "B) Gluteus maximus, hamstrings, and intrinsic core stabilizers (TVA, multifidus)", "C) Gastrocnemius and TFL", "D) Upper trapezius and latissimus dorsi"],
      correctIndex: 1,
      explanation: "Excessive low-back arch (anterior pelvic tilt during squat): overactive hip flexors + erectors pulling pelvis forward; underactive gluteus maximus, hamstrings, and intrinsic core stabilizers (TVA, multifidus) that should prevent the anterior tilt."
    },
    {
      id: "m2-exam-021", topic: "performance-assessments", pool: "exam",
      stem: "A client lifts 185 lbs for 10 repetitions. Using the Epley formula (1RM = weight × [1 + reps/30]), what is the estimated 1 repetition maximum?",
      options: ["A) 185 lbs", "B) 247 lbs", "C) 215 lbs", "D) 205 lbs"],
      correctIndex: 1,
      explanation: "Epley formula: 1RM = 185 × (1 + 10/30) = 185 × 1.333 = 246.6 ≈ 247 lbs. This formula estimates maximum strength from submaximal performance — safer than actual 1RM testing for most clients."
    },
    {
      id: "m2-exam-022", topic: "performance-assessments", pool: "exam",
      stem: "The ADVANTAGE of submaximal fitness assessments (Rockport Walk Test, YMCA Bike Test) over maximal tests is that they:",
      options: ["A) Provide a more accurate VO2 max measurement", "B) Measure anaerobic threshold precisely", "C) Estimate aerobic capacity without requiring maximal exertion — safer for deconditioned or at-risk clients", "D) Assess muscular strength and endurance simultaneously"],
      correctIndex: 2,
      explanation: "Submaximal tests estimate aerobic fitness using the linear relationship between HR and workload, extrapolating to predicted max. They are appropriate for most personal training clients — maximal tests require medical supervision for higher-risk individuals."
    },
    {
      id: "m2-exam-023",
      topic: "movement-assessments",
      pool: "exam",
      stem: "During an OHSA, you observe a client's knees caving inward (valgus). Which muscles are OVERACTIVE in this compensation pattern?",
      options: [
        { text: "Gluteus medius and vastus medialis oblique (VMO)", explanation: "These are the UNDERACTIVE muscles in the knee valgus pattern. Gluteus medius and VMO are too weak to maintain proper knee alignment over the second toe.", correct: false },
        { text: "Adductor complex and biceps femoris (short head)", explanation: "Correct. The adductor complex pulls the femur into adduction/internal rotation, and the biceps femoris (short head) contributes to internal tibial rotation — both drive the knee medially.", correct: true },
        { text: "Tibialis anterior and peroneals", explanation: "These muscles act at the ankle and foot, not the knee. While pronation distortion can contribute to knee valgus distally, the primary overactive drivers at the knee are the adductors and TFL/biceps femoris short head.", correct: false },
        { text: "Gluteus maximus and vastus lateralis", explanation: "Gluteus maximus is underactive in knee valgus — it is an external rotator and its weakness allows femoral internal rotation. Vastus lateralis pulls the patella laterally but is not the primary driver of knee valgus.", correct: false }
      ],
      correctIndex: 1,
      explanation: "Knee valgus overactive muscles: adductor complex, biceps femoris (short head), TFL/IT band. Underactive: gluteus medius, gluteus maximus, vastus medialis oblique. Corrective strategy: SMR/stretch adductors and TFL; activate/strengthen glute med and VMO."
    },
    {
      id: "m2-exam-024",
      topic: "movement-assessments",
      pool: "exam",
      stem: "A client's heels rise off the floor during the overhead squat assessment. Which of the following BEST describes the underactive muscles contributing to this compensation?",
      options: [
        { text: "Gastrocnemius and soleus", explanation: "These are the OVERACTIVE muscles. The gastroc and soleus are short/tight, pulling the heel upward and preventing ankle dorsiflexion. They need to be inhibited and lengthened, not strengthened.", correct: false },
        { text: "Anterior tibialis and hip flexors", explanation: "Anterior tibialis is underactive in heel rise — it dorsiflexes the ankle and is inhibited by the overactive gastroc/soleus. However, hip flexors are not the primary underactive pair in this specific compensation.", correct: false },
        { text: "Anterior tibialis and gluteus maximus", explanation: "Correct. Anterior tibialis (dorsiflexion) and gluteus maximus (posterior chain anchor) are the primary underactive muscles when heels rise. The gastroc/soleus complex overpowers the anterior tibialis.", correct: true },
        { text: "Peroneals and tibialis posterior", explanation: "These muscles primarily control foot pronation/supination. While they play a role in ankle stability, they are not the designated underactive muscles in the heel-rise compensation pattern per NASM.", correct: false }
      ],
      correctIndex: 2,
      explanation: "Heel rise = gastroc/soleus overactive (short/tight). Underactive: anterior tibialis, gluteus maximus. Corrective: SMR and stretch gastroc/soleus; activate anterior tibialis and strengthen posterior chain. Check for limited ankle dorsiflexion ROM."
    },
    {
      id: "m2-exam-025",
      topic: "movement-assessments",
      pool: "exam",
      stem: "During a single-leg squat assessment, a client exhibits contralateral hip drop (the non-stance hip drops below level). Which muscle on the STANCE leg is most likely underactive?",
      options: [
        { text: "Gluteus maximus of the stance leg", explanation: "Gluteus maximus is the primary hip extensor and contributes to single-leg stance stability, but contralateral hip drop specifically implicates the hip abductor. Glute max weakness is more associated with anterior pelvic tilt or trunk lean.", correct: false },
        { text: "Gluteus medius of the stance leg", explanation: "Correct. The gluteus medius on the stance side must contract isometrically to keep the pelvis level via the Trendelenburg mechanism. A drop of the contralateral hip is the classic sign of stance-side glute medius weakness.", correct: true },
        { text: "Tensor fascia latae of the swing leg", explanation: "The TFL on the swing leg is not responsible for maintaining pelvic level on the stance side. TFL overactivity is associated with IT band tension and can contribute to knee valgus, not contralateral hip drop.", correct: false },
        { text: "Adductor magnus of the stance leg", explanation: "Adductor magnus is a hip extensor and adductor. While weakness can affect single-leg mechanics, it is not the muscle responsible for controlling contralateral pelvic drop — that is specifically a gluteus medius function.", correct: false }
      ],
      correctIndex: 1,
      explanation: "Contralateral (Trendelenburg) hip drop during single-leg squat = gluteus medius weakness on the stance side. The glute med must fire isometrically to stabilize the pelvis. Also assess for TFL overactivity and foot/ankle pronation contributing to the pattern."
    },
    {
      id: "m2-exam-026",
      topic: "movement-assessments",
      pool: "exam",
      stem: "A client performs an overhead squat and exhibits an excessive forward lean of the trunk. The trainer identifies overactive hip flexors and underactive hip extensors. Which corrective exercise sequence is MOST appropriate to begin?",
      options: [
        { text: "Activate the erector spinae with back extensions, then integrate with a goblet squat", explanation: "Erector spinae activation addresses lumbar extension but does not directly target the underactive hip extensors (glutes) responsible for trunk lean. This sequence does not follow NASM's inhibit–lengthen–activate–integrate model.", correct: false },
        { text: "SMR of hip flexors and anterior tibialis, stretch the hip flexors, then activate the glutes", explanation: "Anterior tibialis is underactive in heel rise — not relevant to the excessive forward lean pattern. Including it here reflects a misidentification of the compensation's contributing muscles.", correct: false },
        { text: "SMR and stretch the hip flexors and gastrocnemius/soleus, then activate the gluteus maximus", explanation: "Correct. Per NASM's corrective exercise continuum for excessive forward lean: inhibit (SMR) and lengthen the overactive hip flexors and gastroc/soleus, then activate the underactive gluteus maximus before integrating.", correct: true },
        { text: "Strengthen the quadriceps and hip flexors to improve squat depth, then retest", explanation: "Strengthening already-overactive hip flexors would worsen the pattern by further pulling the pelvis into anterior tilt. This approach contradicts the inhibit-before-activate logic of corrective exercise.", correct: false }
      ],
      correctIndex: 2,
      explanation: "Excessive forward lean overactive: hip flexors, gastrocnemius/soleus, abdominal complex. Underactive: gluteus maximus, erector spinae, anterior tibialis. Corrective sequence: SMR + stretch hip flexors and gastroc/soleus → activate glute max and anterior tibialis → integrate with squat pattern."
    },
    {
      id: "m2-exam-027",
      topic: "health-screening",
      pool: "exam",
      stem: "A new client completes a PAR-Q+ and answers 'Yes' to: 'Do you currently have (or have had within the past 12 months) a bone, joint, or soft-tissue problem that could be made worse by becoming more physically active?' What is the trainer's MOST appropriate next step?",
      options: [
        { text: "Proceed with exercise programming but avoid all lower-body exercises until cleared", explanation: "A trainer should not selectively modify a program based on a PAR-Q+ flag without medical clearance. Proceeding unilaterally bypasses the purpose of the referral step and creates liability.", correct: false },
        { text: "Have the client complete the ePARmed-X+ follow-up screening and obtain medical clearance before proceeding", explanation: "Correct. A 'Yes' answer on the PAR-Q+ triggers follow-up with the ePARmed-X+. If that screen indicates a concern, the client should be referred to a qualified health professional for medical clearance before beginning exercise.", correct: true },
        { text: "Administer a resting heart rate and blood pressure assessment to determine cardiovascular risk before proceeding", explanation: "Resting HR and BP address cardiovascular risk stratification, not musculoskeletal concerns. A positive PAR-Q+ for a joint/soft-tissue issue requires physician clearance, not additional fitness testing.", correct: false },
        { text: "Proceed normally if the client reports the problem has resolved and is pain-free today", explanation: "Client self-report of resolution does not satisfy the PAR-Q+ protocol. A 'Yes' answer within the past 12 months still triggers the referral pathway regardless of current symptoms, because underlying pathology may still be present.", correct: false }
      ],
      correctIndex: 1,
      explanation: "Any 'Yes' on the PAR-Q+ requires completion of the ePARmed-X+ follow-up questionnaire. If the ePARmed-X+ flags the client for physician consultation, exercise should not begin until medical clearance is obtained. Trainers should not override this pathway based on their own clinical judgment."
    },
    {
      id: "m2-exam-028",
      topic: "health-screening",
      pool: "exam",
      stem: "A 52-year-old male client reports: sedentary lifestyle, BMI of 28, fasting glucose of 98 mg/dL, father had a heart attack at age 55, and he smokes half a pack per day. His resting blood pressure is 122/80 mmHg. How many ACSM positive risk factors does this client have?",
      options: [
        { text: "Three positive risk factors; moderate risk", explanation: "This answer undercounts the risk factors. Sedentary lifestyle, smoking, and family history are all positive factors — but so is age (male greater than or equal to 45), giving four. Moderate risk requires 2 risk factors; this client exceeds that threshold.", correct: false },
        { text: "Four positive risk factors; moderate risk", explanation: "Correct. The four positive risk factors are: age (male ≥45), family history (first-degree male relative with MI before age 55), cigarette smoking, and sedentary lifestyle. BMI of 28 and fasting glucose of 98 do not meet the risk thresholds.", correct: true },
        { text: "Five positive risk factors; high risk", explanation: "This overcounts. BMI of 28 does not meet the obesity criterion (≥30 kg/m2), and fasting glucose of 98 mg/dL does not meet the prediabetes threshold (≥100 mg/dL). High risk requires known cardiovascular, metabolic, or pulmonary disease or symptoms — not just multiple risk factors.", correct: false },
        { text: "Two positive risk factors; low risk", explanation: "Only counting two factors significantly undercounts this client's risk profile. Low risk requires fewer than two positive risk factors. With four confirmed positive risk factors, this client is clearly moderate risk.", correct: false }
      ],
      correctIndex: 1,
      explanation: "ACSM positive risk factors met: (1) Age — male ≥45, (2) Family history — first-degree male relative with MI <55, (3) Cigarette smoking — current smoker, (4) Sedentary lifestyle — physically inactive. BMI 28 < 30 threshold; fasting glucose 98 < 100 threshold; BP 122/80 < 140/90. Four factors = moderate risk."
    },
    {
      id: "m2-exam-029",
      topic: "health-screening",
      pool: "exam",
      stem: "During a client intake, a 38-year-old woman reports experiencing occasional dizziness and shortness of breath during light activity. She has no diagnosed conditions and denies chest pain. How should the trainer proceed?",
      options: [
        { text: "Proceed with fitness testing since she has no diagnosed conditions and is under 40", explanation: "Age and absence of diagnosis do not override the presence of symptoms. Dizziness and exertional dyspnea are recognized warning signs that require medical evaluation before fitness testing or exercise begins.", correct: false },
        { text: "Refer the client to her physician before beginning any exercise or fitness testing", explanation: "Correct. Dizziness and shortness of breath during light activity are recognized ACSM signs and symptoms suggestive of cardiopulmonary or metabolic disease. Regardless of age or lack of diagnosis, the presence of symptoms places the client in the high-risk category requiring medical clearance.", correct: true },
        { text: "Conduct a submaximal VO2 test to assess her cardiovascular fitness level before proceeding", explanation: "Exercise testing prior to medical clearance is contraindicated when a client reports symptoms suggestive of cardiovascular or pulmonary disease. A submaximal test could provoke an adverse event in an uncleared symptomatic client.", correct: false },
        { text: "Administer the PAR-Q+ and proceed if all answers are negative", explanation: "The client has already disclosed symptoms during intake — those symptoms would trigger 'Yes' answers on the PAR-Q+. The symptoms require physician referral regardless.", correct: false }
      ],
      correctIndex: 1,
      explanation: "ACSM classifies clients as high risk when they exhibit signs or symptoms suggestive of cardiovascular, pulmonary, or metabolic disease — regardless of whether disease has been diagnosed. Exertional dyspnea and dizziness are on the ACSM symptom list. Physician clearance is required before exercise testing or programming."
    },
    {
      id: "m2-exam-030",
      topic: "movement-assessments",
      pool: "exam",
      stem: "A trainer conducts a static postural assessment and observes: rounded shoulders, forward head posture, and increased thoracic kyphosis. These findings are MOST consistent with which postural distortion pattern?",
      options: [
        { text: "Pronation distortion syndrome", explanation: "Pronation distortion syndrome is a lower-extremity pattern involving foot pronation, knee valgus, and anterior pelvic tilt. It does not primarily present with upper-body findings like rounded shoulders or forward head.", correct: false },
        { text: "Lower crossed syndrome", explanation: "Lower crossed syndrome (LCS) involves anterior pelvic tilt, excessive lumbar lordosis, and hip flexor tightness. While it can contribute to upper-body posture secondarily, rounded shoulders and forward head with kyphosis are the hallmarks of upper crossed syndrome.", correct: false },
        { text: "Upper crossed syndrome", explanation: "Correct. Upper crossed syndrome (UCS) presents with: overactive/tight upper trapezius, levator scapulae, pectoralis major/minor, SCM; and underactive/weak deep cervical flexors, mid/lower trapezius, rhomboids, and serratus anterior. This produces rounded shoulders, forward head, and thoracic kyphosis.", correct: true },
        { text: "Layer syndrome", explanation: "Layer syndrome is a combined presentation of both UCS and LCS, seen in advanced postural dysfunction. The isolated upper-body findings described do not yet qualify as the alternating pattern of layer syndrome.", correct: false }
      ],
      correctIndex: 2,
      explanation: "Upper crossed syndrome (UCS): overactive — pec major/minor, upper trap, levator scapulae, SCM; underactive — deep cervical flexors, mid/lower trap, rhomboids, serratus anterior. Visible findings: forward head, rounded shoulders, thoracic kyphosis, scapular winging or elevation. Contrast with LCS (anterior pelvic tilt, lumbar hyperlordosis)."
    },
    {
      id: "m2-exam-031",
      topic: "movement-assessments",
      pool: "exam",
      stem: "During static postural assessment, a client presents with an anterior pelvic tilt, increased lumbar lordosis, and slightly flexed knees. Which muscles are OVERACTIVE in this pattern?",
      options: [
        { text: "Gluteus maximus and hamstrings", explanation: "These are the UNDERACTIVE muscles in lower crossed syndrome. Gluteus maximus and hamstrings are the posterior chain anchors that should oppose anterior pelvic tilt — their weakness allows the pelvis to tip forward.", correct: false },
        { text: "Hip flexors (iliopsoas) and erector spinae", explanation: "Correct. In lower crossed syndrome, the hip flexors pull the pelvis anteriorly and the erector spinae/thoracolumbar fascia arch the lumbar spine. These are the overactive muscles that need to be inhibited and lengthened.", correct: true },
        { text: "Rectus abdominis and gluteus medius", explanation: "Rectus abdominis is underactive in LCS — its weakness contributes to loss of anterior pelvic tilt control. Gluteus medius is an abductor/stabilizer that is also typically underactive in LCS.", correct: false },
        { text: "Transverse abdominis and multifidus", explanation: "Both transverse abdominis and multifidus are deep spinal stabilizers that are underactive in lower crossed syndrome. Their weakness is a hallmark of the pattern.", correct: false }
      ],
      correctIndex: 1,
      explanation: "Lower crossed syndrome overactive: hip flexors (iliopsoas, rectus femoris, TFL), erector spinae/thoracolumbar fascia. Underactive: gluteus maximus, hamstrings, transverse abdominis, multifidus, rectus abdominis. Result: anterior pelvic tilt, hyperlordosis. Corrective: SMR/stretch hip flexors and erector spinae; activate glutes and deep core."
    },
    {
      id: "m2-exam-032",
      topic: "movement-assessments",
      pool: "exam",
      stem: "A client's static postural assessment reveals that their knees appear anterior to the ankle when viewed from the lateral side, and they have a slightly flattened lumbar curve. Which condition does this MOST likely suggest?",
      options: [
        { text: "Lower crossed syndrome with dominant hip flexor tightness", explanation: "Lower crossed syndrome presents with increased lumbar lordosis (hyperlordosis), not a flattened lumbar curve. Dominant hip flexor tightness pulls the pelvis into anterior tilt, exaggerating the lumbar curve rather than reducing it.", correct: false },
        { text: "Sway-back posture with hamstring and upper rectus abdominis tightness", explanation: "Correct. Sway-back posture presents with knees pushed forward past the ankles (swayed), a flattened or reduced lumbar lordosis, and posterior pelvic tilt. Overactive muscles include the hamstrings and upper rectus abdominis; underactive include hip flexors and lower erector spinae.", correct: true },
        { text: "Pronation distortion syndrome with tibialis anterior weakness", explanation: "Pronation distortion syndrome involves foot pronation, knee valgus, and adductor dominance. It would not specifically produce anterior knee drift with a flattened lumbar curve in lateral view.", correct: false },
        { text: "Upper crossed syndrome with secondary pelvic compensation", explanation: "UCS is a cervical and thoracic pattern. While chronic UCS can secondarily influence lumbar posture, it does not directly cause the knee-forward position or lumbar flattening described here.", correct: false }
      ],
      correctIndex: 1,
      explanation: "Sway-back posture: knees anterior to plumb line, pelvis posteriorly tilted, reduced lumbar lordosis, thoracic hyperkyphosis. Overactive: hamstrings, upper rectus abdominis. Underactive: iliopsoas, lower erector spinae. Distinct from LCS (which shows hyperlordosis and anterior pelvic tilt)."
    },
    {
      id: "m2-exam-033",
      topic: "health-screening",
      pool: "exam",
      stem: "A client's resting blood pressure is measured at 142/92 mmHg on two separate occasions. According to ACSM guidelines, how should the trainer classify this reading and what action is MOST appropriate?",
      options: [
        { text: "Stage 1 hypertension; the client may exercise at low-to-moderate intensity without restriction", explanation: "142/92 mmHg meets the threshold for Stage 2 hypertension (≥140/90 mmHg), not Stage 1 (130–139/80–89 mmHg). Misclassifying the severity could lead to inappropriate exercise programming decisions.", correct: false },
        { text: "Stage 2 hypertension; refer to physician before beginning vigorous exercise, but low-to-moderate intensity may proceed", explanation: "Correct. A BP of ≥140/90 mmHg on two separate occasions meets the ACSM criterion for Stage 2 hypertension. The client should be referred to their physician. However, low-to-moderate intensity exercise (RPE ≤13) is generally permissible while awaiting clearance.", correct: true },
        { text: "Stage 2 hypertension; exercise must be completely withheld until physician clearance is obtained", explanation: "ACSM does not require complete cessation of all exercise for Stage 2 hypertension. Low-to-moderate intensity activity is considered relatively safe while the referral is being processed. Only Stage 3 hypertension (≥180/110) warrants full exercise restriction.", correct: false },
        { text: "Elevated blood pressure (prehypertension); monitor and retest in 30 days before deciding on referral", explanation: "Prehypertension/elevated BP is 120–129/<80 mmHg. At 142/92, confirmed on two readings, this client clearly meets Stage 2 criteria. A 30-day retest delay is inappropriate.", correct: false }
      ],
      correctIndex: 1,
      explanation: "ACSM BP classifications: Normal <120/<80; Elevated 120–129/<80; Stage 1 HTN 130–139/80–89; Stage 2 HTN ≥140/90; Stage 3 HTN ≥180/110. At 142/92 × 2 readings = Stage 2 HTN. Action: physician referral warranted; low-to-moderate intensity exercise (RPE 11–13) may continue while awaiting clearance."
    },
    {
      id: "m2-exam-034",
      topic: "health-screening",
      pool: "exam",
      stem: "A client's resting heart rate is measured at 92 bpm during their initial assessment. Which of the following statements BEST describes the significance of this finding for program design?",
      options: [
        { text: "A resting HR of 92 bpm is within normal range for adults and requires no further evaluation", explanation: "Normal resting heart rate for adults is 60–100 bpm, so 92 is technically within range. However, a resting HR in the high-normal range can indicate deconditioning, autonomic dysfunction, or cardiovascular inefficiency and warrants attention in program design.", correct: false },
        { text: "A resting HR of 92 bpm suggests a high level of cardiovascular fitness and can be used to set a higher training threshold", explanation: "Higher resting HR is associated with lower fitness, not higher. Well-trained athletes typically have resting HRs of 40–60 bpm due to increased stroke volume and parasympathetic tone. This interpretation is backwards.", correct: false },
        { text: "A resting HR of 92 bpm is in the high-normal range and may indicate deconditioning; it should be tracked over time as a training adaptation marker", explanation: "Correct. While 92 bpm is technically within the 60–100 bpm normal range, an elevated resting HR often reflects deconditioning or increased sympathetic tone. Tracking resting HR over time is a valuable indicator of cardiovascular adaptation to training.", correct: true },
        { text: "A resting HR above 90 bpm is an absolute contraindication to exercise and requires physician clearance before proceeding", explanation: "A resting HR of 92 bpm is not an absolute contraindication. ACSM lists absolute exercise contraindications with resting tachycardia in the context of other clinical findings — not elevated-normal HR alone.", correct: false }
      ],
      correctIndex: 2,
      explanation: "Normal resting HR: 60–100 bpm. Average untrained adult: ~72 bpm. High-normal RHR (85–99) suggests relative deconditioning. As aerobic fitness improves, RHR typically decreases — tracking it serves as a practical adaptation marker. RHR >100 bpm (resting tachycardia) warrants further evaluation."
    },
    {
      id: "m2-exam-035",
      topic: "movement-assessments",
      pool: "exam",
      stem: "During an overhead squat assessment, you observe that a client's low back arches excessively. Which muscles are UNDERACTIVE and contributing to this compensation?",
      options: [
        { text: "Hip flexors and thoracolumbar fascia", explanation: "These are the OVERACTIVE muscles in excessive low-back arch. The hip flexors pull the pelvis anteriorly and the erector spinae/thoracolumbar fascia arch the spine. They need to be inhibited, not strengthened.", correct: false },
        { text: "Intrinsic core stabilizers (transverse abdominis, multifidus) and gluteus maximus", explanation: "Correct. The deep core stabilizers (TA, multifidus, internal oblique) and gluteus maximus are underactive in excessive low-back arch. Their weakness allows the anterior pelvic tilt and lumbar hyperextension driven by tight hip flexors and erector spinae.", correct: true },
        { text: "Gastrocnemius/soleus and TFL", explanation: "Gastroc/soleus and TFL are associated with other OHSA compensations (heel rise and knee valgus, respectively). They are not the primary underactive muscles responsible for excessive lumbar arch.", correct: false },
        { text: "Upper trapezius and pectoralis minor", explanation: "These muscles are part of the upper crossed syndrome pattern affecting the cervicothoracic region. They are not responsible for excessive low-back arch, which is a lumbopelvic hip complex compensation.", correct: false }
      ],
      correctIndex: 1,
      explanation: "Excessive low-back arch overactive: hip flexors (iliopsoas), erector spinae, thoracolumbar fascia. Underactive: intrinsic core stabilizers (transverse abdominis, multifidus, internal oblique), gluteus maximus. Corrective: SMR + stretch hip flexors and erector spinae; activate TA, multifidus, and glute max; integrate with squat patterns."
    },
    {
      id: "m2-exam-036",
      topic: "movement-assessments",
      pool: "exam",
      stem: "A trainer notices during the OHSA that a client's head protrudes forward as they descend. Which muscles are OVERACTIVE in this cervical compensation?",
      options: [
        { text: "Deep cervical flexors (longus colli, longus capitis)", explanation: "Deep cervical flexors are the UNDERACTIVE muscles in forward head posture. They are inhibited by the overactive superficial cervical extensors and SCM. Their weakness allows the head to jut forward.", correct: false },
        { text: "Sternocleidomastoid and suboccipital muscles", explanation: "Correct. The SCM and suboccipital muscles are overactive in forward head posture. The SCM draws the head forward, while the suboccipitals extend the upper cervical spine to maintain eye level — together producing the classic forward head posture.", correct: true },
        { text: "Rhomboids and mid-trapezius", explanation: "Rhomboids and mid-trapezius are underactive in forward head posture. They are posterior scapular stabilizers that are too weak to retract the scapulae and support a neutral head position.", correct: false },
        { text: "Serratus anterior and lower trapezius", explanation: "Serratus anterior and lower trapezius are underactive scapular stabilizers. Lower trapezius in particular is consistently underactive in UCS. Neither is an overactive driver of forward head posture.", correct: false }
      ],
      correctIndex: 1,
      explanation: "Forward head posture overactive: SCM, suboccipitals (rectus capitis posterior, obliquus capitis), upper trapezius, levator scapulae. Underactive: deep cervical flexors (longus colli, longus capitis), lower cervical stabilizers. Associated with UCS. Corrective: SMR/stretch SCM and suboccipitals; activate deep cervical flexors with chin tucks."
    },
    {
      id: "m2-exam-037",
      topic: "performance-assessments",
      pool: "exam",
      stem: "A male client completes the push-up test and achieves 18 repetitions before reaching fatigue. According to NASM normative data, how should this score be interpreted for a 35-year-old male?",
      options: [
        { text: "Above average — this score places him in the top fitness tier for his age group", explanation: "18 push-ups for a 35-year-old male is not above average. Above-average performance typically requires 35+ repetitions for men in this age range.", correct: false },
        { text: "Average — this score falls within the expected range for a 35-year-old male", explanation: "18 repetitions falls below the average range for 35-year-old males. Average for this age group is generally in the mid-20s range.", correct: false },
        { text: "Below average — this score suggests upper-body muscular endurance is a training priority", explanation: "Correct. For a 35-year-old male, 18 push-ups falls in the below-average to fair range on most normative tables. This indicates upper-body muscular endurance should be a training focus.", correct: true },
        { text: "Poor — this score warrants immediate referral and clearance before resistance training", explanation: "While 18 is a below-average score, it does not meet any clinical threshold requiring medical referral. It is an indication for progressive training, not a contraindication.", correct: false }
      ],
      correctIndex: 2,
      explanation: "NASM push-up normative data (male 30–39): Excellent ≥36, Good 29–35, Average 22–28, Below Average 17–21, Poor ≤16. At 18 repetitions, a 35-year-old male falls in the below-average range. This guides programming toward muscular endurance emphasis in the OPT Phase 1–2 range."
    },
    {
      id: "m2-exam-038",
      topic: "performance-assessments",
      pool: "exam",
      stem: "The Davies test is used to assess which component of fitness, and what does a low score indicate about a client's training needs?",
      options: [
        { text: "Lower-body power; a low score indicates the need to prioritize plyometric leg training before upper-body work", explanation: "The Davies test assesses upper-body, not lower-body. It involves alternating hand touches across a set distance while in a push-up position. Lower-body power is measured with tests like the broad jump or vertical jump.", correct: false },
        { text: "Upper-body agility and stabilization endurance; a low score indicates deficits in shoulder stabilization and reactive neuromuscular control", explanation: "Correct. The Davies test measures upper-extremity agility, power, and stabilization via timed, alternating hand touches in a push-up position over a 6-second period. A low score suggests deficits in shoulder complex stabilization and reactive ability.", correct: true },
        { text: "Core rotational power; a low score indicates the need for rotational strengthening exercises", explanation: "Core rotational power is assessed with tests like the seated medicine ball throw. The Davies test specifically loads the glenohumeral and scapulothoracic joints in a stabilization/reactive capacity.", correct: false },
        { text: "Cardiovascular endurance; a low score should prompt submaximal VO2 testing before proceeding with any resistance training", explanation: "The Davies test does not assess cardiovascular endurance. It is a brief, upper-extremity neuromuscular performance test.", correct: false }
      ],
      correctIndex: 1,
      explanation: "Davies test: client in push-up position, two pieces of tape 36 inches apart; client alternates touching hands across the line as many times as possible in 6 seconds × 3 trials. Measures upper-extremity agility and stabilization. Normative: men ≥21 touches/6 sec = above average; women ≥15. Low scores indicate shoulder instability and reactive deficits — address in Phase 1–2 OPT."
    },
    {
      id: "m2-exam-039",
      topic: "performance-assessments",
      pool: "exam",
      stem: "A client fails to maintain single-leg balance for more than 10 seconds on either leg during a balance screening. What does this MOST directly indicate about their readiness for training?",
      options: [
        { text: "The client has lower-body muscular weakness and should begin with bilateral leg press before progressing to single-leg work", explanation: "Poor single-leg balance time is primarily a proprioceptive and neuromuscular control deficit, not purely a strength deficit. Prescribing bilateral leg press first misses the stabilization training need.", correct: false },
        { text: "The client demonstrates deficits in proprioception and neuromuscular control, indicating a need for Phase 1 stabilization training before progressing to balance-reactive or agility components", explanation: "Correct. Single-leg balance assessments measure proprioception and dynamic neuromuscular control. Failing to maintain static single-leg balance indicates the client needs OPT Phase 1 stabilization training before being challenged with dynamic balance or agility drills.", correct: true },
        { text: "The client should not perform any lower-extremity exercise until they can hold single-leg balance for 30 seconds per side", explanation: "There is no NASM guideline requiring 30 seconds of static balance before beginning lower-extremity exercise. The finding informs phase selection (Phase 1 emphasis), not absolute exercise restriction.", correct: false },
        { text: "The client likely has a vestibular disorder and should be referred to a vestibular physical therapist before training", explanation: "Poor single-leg balance is a common deconditioning and proprioceptive finding, not automatically a vestibular pathology. Referral would be warranted if the client also reported dizziness, vertigo, or nystagmus — not from balance performance alone.", correct: false }
      ],
      correctIndex: 1,
      explanation: "Single-leg balance performance reflects proprioception and neuromuscular stabilization capacity. Per NASM OPT model, deficits here indicate the client should prioritize Phase 1 (Stabilization Endurance) training. Poor scores direct training toward proprioceptive and stabilization exercise progressions."
    },
    {
      id: "m2-exam-040",
      topic: "health-screening",
      pool: "exam",
      stem: "During a girth measurement assessment, a male client has a waist circumference of 103 cm (40.6 inches). According to NASM and ACSM risk thresholds, how should this measurement be interpreted?",
      options: [
        { text: "Within normal range; waist circumference becomes a risk factor only when it exceeds 110 cm in men", explanation: "The established risk threshold for waist circumference in men is ≥102 cm (40 inches), not 110 cm. At 103 cm, this client has crossed the risk threshold.", correct: false },
        { text: "At-risk; a waist circumference ≥102 cm in men is associated with increased risk for cardiovascular disease and metabolic syndrome", explanation: "Correct. ACSM and NASM identify ≥102 cm (40 inches) in men and ≥88 cm (35 inches) in women as the waist circumference thresholds associated with elevated risk for cardiovascular disease, hypertension, and metabolic syndrome.", correct: true },
        { text: "At-risk only if combined with a BMI ≥30; waist circumference alone has no independent clinical significance", explanation: "Waist circumference has independent clinical significance regardless of BMI. Abdominal obesity (high waist circumference) is a cardiometabolic risk factor even in individuals with normal-range BMI, due to visceral fat distribution.", correct: false },
        { text: "Borderline; the at-risk threshold for men is ≥94 cm, making this client significantly elevated", explanation: "94 cm is a WHO threshold used in some European guidelines. ACSM and NASM use the ≥102 cm cutoff for substantially increased risk in men. The NASM exam tests the ≥102 cm standard.", correct: false }
      ],
      correctIndex: 1,
      explanation: "Waist circumference risk thresholds (NASM/ACSM): Men ≥102 cm (40 in) = at risk; Women ≥88 cm (35 in) = at risk. Associated with increased risk for type 2 diabetes, hypertension, dyslipidemia, and cardiovascular disease. This is a positive ACSM risk factor (obesity criterion includes waist circumference OR BMI ≥30)."
    },
    {
      id: "m2-exam-041",
      topic: "movement-assessments",
      pool: "exam",
      stem: "A client performs the overhead squat assessment and you observe shoulder elevation (shrugging) as the arms are raised overhead. Which muscles are OVERACTIVE in this compensation?",
      options: [
        { text: "Mid-trapezius and serratus anterior", explanation: "Mid-trapezius and serratus anterior are UNDERACTIVE in the shoulder elevation pattern. Their weakness allows the upper trap and levator scapulae to dominate.", correct: false },
        { text: "Upper trapezius and levator scapulae", explanation: "Correct. Upper trapezius and levator scapulae are the overactive muscles in the shoulder elevation compensation. When the mid/lower trapezius and serratus anterior are too weak to upwardly rotate the scapula efficiently, the upper trap and levator compensate by elevating the entire shoulder girdle.", correct: true },
        { text: "Posterior deltoid and infraspinatus", explanation: "Posterior deltoid and infraspinatus are external rotators that are actually underactive in the shoulder elevation pattern. Their weakness contributes to poor scapulohumeral rhythm, but they are not driving the elevation compensation.", correct: false },
        { text: "Rhomboids and lower trapezius", explanation: "Rhomboids and lower trapezius are underactive in shoulder elevation. Lower trap depresses the scapula and would counteract elevation if it were functioning properly. These need to be activated, not inhibited.", correct: false }
      ],
      correctIndex: 1,
      explanation: "Shoulder elevation (OHSA) overactive: upper trapezius, levator scapulae, SCM. Underactive: mid/lower trapezius, serratus anterior, rhomboids. The shoulder girdle elevates because the upward scapular rotation muscles (serratus, lower trap) cannot do the job, so the elevators compensate. Corrective: SMR/stretch upper trap and levator; activate lower trap and serratus."
    },
    {
      id: "m2-exam-042",
      topic: "movement-assessments",
      pool: "exam",
      stem: "A trainer plans to SMR and stretch the adductors and TFL, then activate the gluteus medius for a client with knee valgus. Which integrated exercise would be the MOST appropriate final phase of the corrective continuum?",
      options: [
        { text: "Bilateral leg press at high load to reinforce quad strength in the valgus position", explanation: "A high-load bilateral leg press does not challenge the gluteus medius in the single-leg or valgus-control context, and high load before neuromuscular control is established may reinforce the faulty movement pattern.", correct: false },
        { text: "Single-leg squat with proper knee tracking, progressing to a step-up or lunge pattern", explanation: "Correct. The integration phase of the corrective continuum requires whole-movement patterns that reinforce the newly activated muscles under functional, controlled load. A single-leg squat with cueing for neutral knee alignment, progressing to a step-up or lunge, integrates gluteus medius activation into the movement pattern.", correct: true },
        { text: "Seated hip abduction machine to isolate the glute med before adding any weight-bearing activity", explanation: "Seated hip abduction isolates the glute med in an open-chain, non-functional position. While it may have a role in early activation, it is not the appropriate integration exercise — integration requires closed-chain, multiplanar movement.", correct: false },
        { text: "SMR of the IT band followed by a supine glute bridge to complete the corrective sequence", explanation: "Supine glute bridge is an activation-phase exercise, not an integration exercise. The corrective sequence should culminate in a dynamic, weight-bearing pattern.", correct: false }
      ],
      correctIndex: 1,
      explanation: "NASM corrective exercise continuum: Inhibit (SMR) → Lengthen (stretch) → Activate (isolated strengthening) → Integrate (compound, functional movement). For knee valgus: inhibit adductors/TFL → stretch adductors/TFL → activate glute med (clamshells, lateral band walks) → integrate with single-leg squat, step-up, or lunge with knee-over-toe cueing."
    }
  ]
};
