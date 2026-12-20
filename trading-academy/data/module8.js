// Trading Academy — Module 8: Lessons from the Market Wizards
// Added in audit pass 1: principles from well-known traders (paraphrased from their books
// and interviews), covering edges that beginner material usually skips.

window.TA_MODULES = window.TA_MODULES || [];
window.TA_MODULES.push({
  id: "market-wizards",
  number: 8,
  title: "Lessons from the Market Wizards",
  subtitle: "The edges beginner courses skip: stage analysis, market direction, asymmetry, probabilistic thinking",

  topics: [

    // ─────────────────────────────────────────────────────────────
    // TOPIC 1 — Stage Analysis (Weinstein)
    // ─────────────────────────────────────────────────────────────
    {
      id: "stage-analysis",
      title: "Stage Analysis: Only Buy Stage 2",
      content: `## Every Stock Moves Through Four Stages

Stan Weinstein's *Secrets for Profiting in Bull and Bear Markets* (1988) describes a cycle every stock goes through, judged on a **weekly chart with the 30-week moving average** (about the same as the 150-day).

| Stage | Name | What it looks like | What to do |
|---|---|---|---|
| **1** | Basing | Sideways after a decline; 30-week MA flattens | Watch. Not yet |
| **2** | Advancing | Breaks out of the base on volume; price above a **rising** 30-week MA | **Buy zone.** Nearly all big gains happen here |
| **3** | Topping | Choppy, wide swings; MA flattens again | Take profits, tighten stops |
| **4** | Declining | Breaks below the base; price under a **falling** MA | Avoid longs entirely |

<div class="figure">
<svg viewBox="0 0 560 200" role="img" aria-label="Four stages of a stock cycle">
  <polyline fill="none" stroke="var(--muted)" stroke-width="2.5" points="10,150 40,160 70,155 100,162 130,152 160,158 190,140 220,115 250,95 280,70 310,52 340,45 370,55 400,42 430,60 460,90 490,120 520,150 550,170"/>
  <line x1="185" y1="20" x2="185" y2="185" stroke="var(--line)" stroke-dasharray="4 4"/>
  <line x1="330" y1="20" x2="330" y2="185" stroke="var(--line)" stroke-dasharray="4 4"/>
  <line x1="440" y1="20" x2="440" y2="185" stroke="var(--line)" stroke-dasharray="4 4"/>
  <text x="95" y="30" text-anchor="middle" fill="var(--muted)" font-size="14" font-weight="700">Stage 1</text>
  <text x="95" y="48" text-anchor="middle" fill="var(--muted)" font-size="12">Basing</text>
  <text x="258" y="30" text-anchor="middle" fill="var(--green)" font-size="14" font-weight="700">Stage 2</text>
  <text x="258" y="48" text-anchor="middle" fill="var(--green)" font-size="12">Advancing: buy</text>
  <text x="385" y="30" text-anchor="middle" fill="var(--gold)" font-size="14" font-weight="700">Stage 3</text>
  <text x="385" y="48" text-anchor="middle" fill="var(--gold)" font-size="12">Topping</text>
  <text x="500" y="30" text-anchor="middle" fill="var(--red)" font-size="14" font-weight="700">Stage 4</text>
  <text x="500" y="48" text-anchor="middle" fill="var(--red)" font-size="12">Declining</text>
</svg>
<div class="cap">The whole cycle on one line. Swing traders want to own stocks in Stage 2 and nothing else.</div>
</div>

## Why This Matters

Beginners buy stocks because they look "cheap" after a fall. That's usually Stage 4, where the stock keeps getting cheaper. Stage analysis gives you a simple filter: **if it isn't in Stage 2, it isn't a long candidate.**

## Minervini's Trend Template

Mark Minervini (two-time U.S. Investing Champion, author of *Trade Like a Stock Market Wizard*) turned Stage 2 into a checklist. Paraphrased:
1. Price above the 150-day and 200-day moving averages
2. 150-day above the 200-day
3. 200-day rising for at least a month
4. 50-day above both the 150-day and 200-day
5. Price above the 50-day
6. At least ~25–30% above the 52-week low
7. Within ~25% of the 52-week high
8. Strong relative strength versus the market

> [!key] The hidden edge
> Most losing swing trades are taken in stocks that were never in an uptrend to begin with. A trend filter removes a big share of bad trades before you even look at a setup.`
    },

    // ─────────────────────────────────────────────────────────────
    // TOPIC 2 — Market Direction (O'Neil)
    // ─────────────────────────────────────────────────────────────
    {
      id: "market-direction",
      title: "Reading Market Direction Like O'Neil",
      content: `## The "M" in CAN SLIM

William O'Neil, founder of *Investor's Business Daily* and author of *How to Make Money in Stocks*, studied the biggest winning stocks going back decades. His conclusion: **most stocks follow the market**, so knowing whether the market is in an uptrend is the most important call you make.

## Distribution Days: Institutions Quietly Selling

A **distribution day** is a day when a major index (S&P 500 or Nasdaq) **falls about 0.2% or more on higher volume than the previous day**. It's a sign large funds are selling.

- One or two: normal noise
- **Five or six within about 25 trading days**: the uptrend is under pressure. Many market tops in O'Neil's research were preceded by clusters like this.

## Follow-Through Days: The Market Confirms a Bottom

After a correction, the index starts a **rally attempt** (day 1 is the first up day after a low). A **follow-through day** usually comes on **day 4 or later**, when a major index rises strongly (roughly 1.25–1.5% or more in modern markets) on **higher volume than the day before**.

Not every follow-through day works, but O'Neil found that **no major new bull market started without one**. It's your signal to start buying again, carefully and with small size first.

## Breadth: Is Everyone Participating?

The index can rise while most stocks fall, if a few mega-caps carry it. Check **market breadth**:
- **% of stocks above their 50-day MA**: above 60–70% is healthy; under 30% is a weak market (often near a bottom)
- **New highs vs. new lows**: healthy markets make more new highs than new lows
- **Advance/decline line**: rising with the index = broad participation

> [!key] The hidden edge: cash is a position
> Top swing traders sit in cash for weeks during corrections. You don't have to trade. When the market is in a downtrend with a pile of distribution days, the best trade is often no trade.`
    },

    // ─────────────────────────────────────────────────────────────
    // TOPIC 3 — VCP
    // ─────────────────────────────────────────────────────────────
    {
      id: "vcp",
      title: "The Volatility Contraction Pattern (VCP)",
      content: `## Supply Drying Up, Made Visible

Minervini's **volatility contraction pattern** describes what a healthy base looks like from the inside. As sellers get used up, each pullback inside the base is **smaller than the last**:

| Contraction | Pullback depth (example) |
|---|---|
| 1st | −24% |
| 2nd | −12% |
| 3rd | −6% |
| 4th (the "pivot") | −3% |

Volume tends to **dry up** as the contractions tighten. The tightest area just before the breakout is the **pivot**, the buy point.

<div class="figure" data-candles="50 51 49.6 50.8, 50.8 52 50.6 51.8, 51.8 52.2 49 49.4, 49.4 49.6 46.8 47.2, 47.2 49.5 47 49.3, 49.3 51.4 49.1 51.2, 51.2 51.6 49.4 49.7, 49.7 49.9 48.6 48.9, 48.9 50.6 48.8 50.5, 50.5 51.5 50.3 51.3, 51.3 51.5 50.4 50.6, 50.6 51.3 50.5 51.2, 51.2 51.5 50.9 51.1, 51.1 51.4 50.9 51.3, 51.3 53.2 51.2 53.0, 53.0 54.4 52.8 54.2" data-volume="10,11,12,11,9,9,8,7,7,7,6,5,4,4,14,12" data-lines="51.6|Pivot|green" data-cap="Each pullback is shallower than the last (about −10%, −6%, −2%), volume dries up, then price breaks the pivot on a volume surge."></div>

## Why It Works

Each contraction shakes out weaker holders. By the final, tight contraction, few sellers remain, so a modest wave of buying can push price through resistance quickly. The tight pivot also gives you a **tight, logical stop** just under it: small risk, big potential.

## Trading It

- **Entry**: break above the pivot high on volume well above average
- **Stop**: below the low of the final contraction (often only 3–8% away)
- **Context**: stock must already pass the trend template (Stage 2), with a healthy market

> [!warn] Don't force it
> A real VCP has contractions you can see without squinting. Sloppy, wide, random swings aren't a VCP. Skip it and wait for a cleaner one.`
    },

    // ─────────────────────────────────────────────────────────────
    // TOPIC 4 — Episodic Pivots & Leaders
    // ─────────────────────────────────────────────────────────────
    {
      id: "episodic-pivots",
      title: "Episodic Pivots & Momentum Leaders",
      content: `## Big News Can Reset a Stock

Kristjan Kullamägi ("Qullamaggie"), a swing trader known for publicly sharing his trades, focuses on three setups: **breakouts**, **parabolic shorts**, and **episodic pivots**.

An **episodic pivot (EP)** is a stock that **gaps up big (often 10%+) on huge volume** because of a surprise that changes how the market values it: blowout earnings, a major contract, an FDA approval, a new product category. The best EPs often come from stocks that had been ignored or basing for months.

| Good EP | Weak EP |
|---|---|
| Real, surprising catalyst (earnings far above estimates, guidance raised) | Vague or recycled news |
| Volume many times average, even in premarket | Ordinary volume |
| Coming out of a long base or neglect | Already extended after a big run |
| Holds above the opening range / day's low | Fades below the open |

A common approach: enter on a break of the **opening range high** on gap day, with a stop at the **low of the day**.

## Momentum Leaders and ADR

Momentum swing traders want stocks that **actually move**. A popular filter is **ADR%** (average daily range as a percent of price): many look for **ADR% above 3.5–5%**. A stock with a 1% daily range can't produce big swing gains in a few weeks.

They also focus on the **top performers over the last 1, 3, and 6 months**. Leaders tend to keep leading.

## Selling Into Strength

A distinctive part of this style: **sell a third to a half of the position after 3–5 days** of strength, move the stop to break-even, and trail the rest with the **10- or 20-day moving average**. That locks in gains early while keeping exposure to the rare monster move.

> [!key] The hidden edge: news + base + volume
> Surprise news hitting a stock that nobody was watching forces a re-rating that often takes **weeks or months** to play out, which is long enough for swing traders to ride. Post-earnings drift is a well-documented effect in academic research.`
    },

    // ─────────────────────────────────────────────────────────────
    // TOPIC 5 — Asymmetry, Pyramiding, Never Average Down
    // ─────────────────────────────────────────────────────────────
    {
      id: "asymmetry",
      title: "Asymmetry: A Few Trades Make the Year",
      content: `## The Fat Right Tail

Veteran chart trader Peter Brandt has written that a small handful of trades produce most of his profit in a typical year, while the rest roughly break even after costs. Trend followers like Ed Seykota and the Turtle traders (trained by Richard Dennis in the 1980s) describe the same pattern: **many small losses, some small wins, a few huge winners.**

That means the two most expensive mistakes are:
1. **Letting a loss get big** (it erases many small wins)
2. **Cutting a big winner short** (it was the trade that would have made the year)

## Pyramiding: Add to Winners

Jesse Livermore (whose career is the basis of *Reminiscences of a Stock Operator*) is known for adding to positions only **as they proved him right**. The Turtles had a formal version: add a unit each time price moved another half-ATR in their favor, raising the stop on the whole position each time.

A swing version:
1. Start with a **half position** at the breakout
2. Add the second half only when the trade is **up at least 1R** and makes a new high or a clean pullback entry
3. Raise the stop so the **total** position still risks no more than your original 1R (or less)

## Never Average Down a Loser

Adding to a losing position ("averaging down") is the opposite. You're increasing size in the trade that's proving you wrong. Paul Tudor Jones is famously associated with the line "losers average losers." Minervini, O'Neil and nearly every trend trader agree.

> [!warn] The averaging-down death spiral
> Buy 100 at $50. It drops to $45, you buy 100 more ("better price!"). It drops to $40, you buy 200 more. You now hold 400 shares, mostly bought in a falling stock. A move to $35 costs $3,500, far beyond your original plan.

## Paul Tudor Jones's 200-Day Rule

In interviews (including with Tony Robbins), Jones has described a simple defensive rule: **get out of anything trading below its 200-day moving average.** Stocks and markets below it tend to have worse returns and more crash risk. It's a filter that keeps you out of the worst bear moves.

> [!key] The hidden edge
> Your average **win size** matters more than your win rate. Protect the right tail: let the best trades run with a trailing stop instead of taking every 2R target.`
    },

    // ─────────────────────────────────────────────────────────────
    // TOPIC 6 — Thinking in Probabilities
    // ─────────────────────────────────────────────────────────────
    {
      id: "probabilities",
      title: "Thinking in Probabilities",
      content: `## Every Trade Is One Coin Flip in a Series

Mark Douglas's *Trading in the Zone* (2000) argues that most trading problems are really **belief** problems. Paraphrasing his core ideas:
- **Anything can happen** on any single trade, no matter how perfect the setup
- You **don't need to know what happens next** to make money. You need an edge that plays out over many trades
- **Wins and losses are randomly distributed** across a series of trades with an edge
- Each trade is **unique and independent**; the last trade tells you nothing about this one

## The "Sets of 20" Exercise

Douglas suggests judging your strategy in **batches of 20 trades**, executed exactly by the rules, with no skipping. Within a batch, any one trade is meaningless. Only the batch result matters.

This breaks the habits that wreck traders:
- Skipping the next setup after two losses (often the one that would have won)
- Increasing size after a win because you "feel it"
- Abandoning a strategy after a normal losing streak

## Performance Psychology (Steenbarger)

Brett Steenbarger, a psychologist who has coached traders at hedge funds and prop firms, emphasizes:
- **Self-coaching through the journal**: find what you do when you trade best, and do more of it
- **State management**: sleep, exercise, and stress directly affect decision quality. Trading tired or upset is a risk factor
- **Building on strengths**, not just fixing weaknesses

> [!tip] The athlete's angle
> Treat each session like a training block: warm up (premarket routine), execute the plan, cool down (journal). Rested and prepared beats talented and sloppy.

## Seykota's Point About Wants

Trend follower Ed Seykota, interviewed in Jack Schwager's *Market Wizards* (1989), is known for the idea that everyone gets what they want from the market. Traders who keep sabotaging themselves often want excitement more than profit. **Boring, repeatable execution is the goal.**

> [!key] The hidden edge
> Most traders know the rules. The rare skill is following them for 20 trades straight, especially through the losers.`
    },

    // ─────────────────────────────────────────────────────────────
    // TOPIC 7 — Sizing by Conviction
    // ─────────────────────────────────────────────────────────────
    {
      id: "conviction-sizing",
      title: "Sizing by Conviction & the Equity Curve",
      content: `## Being Right Isn't Enough

Stanley Druckenmiller, who ran money with George Soros and later his own firm with no reported losing years over several decades, has often said the lesson he learned from Soros was this: what matters is **how much you make when you're right and how much you lose when you're wrong**, not how often you're right.

## Size Up When Everything Lines Up

Professionals don't bet the same on every idea. When **market, sector, stock, and setup all align**, and you're trading well, they size up. When conditions are mixed, they trade small or not at all.

For a beginner, a safe version:

| Situation | Risk per trade |
|---|---|
| A+ setup, healthy market, you're on a winning streak | 1% (your max) |
| Good setup, mixed market | 0.5% |
| Choppy market, or you're in a drawdown | 0.25% or sit out |

**Never exceed your plan's maximum.** "Size up" means moving toward your max, not past it.

## Trading the Equity Curve

Minervini describes adjusting exposure based on your own results: when your recent trades are working, the market is rewarding your style, so you press. When several in a row fail, **cut size** before the losses compound. Your equity curve is a live indicator of whether your strategy fits current conditions.

## Liquidity Drives the Big Picture

Druckenmiller has repeatedly pointed to **central bank policy and liquidity** as the main driver of the overall market, more than earnings. You don't need to be a macro trader, but be aware: when the Fed is tightening hard, breakouts fail more often. When liquidity is plentiful, they work better.

> [!key] The hidden edge
> Small when you're unsure, bigger (up to your limit) when everything lines up, and tiny when you're cold. Varying size with conditions is what separates pros from rule-followers with flat sizing.`
    }
  ],

  questions: [

    // ── Stage analysis ──
    { id: "m8-sa-1", topic: "stage-analysis",
      stem: "In Weinstein's stage analysis, which stage is the buy zone for swing traders?",
      options: ["Stage 1: basing", "Stage 2: advancing above a rising 30-week MA", "Stage 3: topping", "Stage 4: declining"],
      correct: 1, explanation: "Stage 2 begins with a breakout from the base and continues while price holds above a rising 30-week moving average. Most big gains happen there." },
    { id: "m8-sa-2", topic: "stage-analysis",
      stem: "A stock has fallen 60% and is still below a falling 30-week moving average. It looks 'cheap.' Which stage is it most likely in?",
      options: ["Stage 1", "Stage 2", "Stage 3", "Stage 4"],
      correct: 3, explanation: "Price below a falling MA is Stage 4, the declining stage. 'Cheap' stocks often get cheaper." },
    { id: "m8-sa-3", topic: "stage-analysis",
      stem: "Which is part of Minervini's trend template?",
      options: ["Price below the 200-day MA", "200-day MA rising for at least a month, with price above the 150- and 200-day", "Stock at a 52-week low", "RSI under 30"],
      correct: 1, explanation: "The template requires stacked, rising long-term moving averages with price above them: a Stage 2 uptrend." },
    { id: "m8-sa-4", topic: "stage-analysis",
      stem: "Weinstein's stage analysis is traditionally done on which chart?",
      options: ["1-minute with VWAP", "Weekly with the 30-week moving average", "Daily with RSI", "Monthly with MACD"],
      correct: 1, explanation: "Weinstein used weekly charts and the 30-week MA, roughly equivalent to the 150-day." },
    { id: "m8-sa-5", topic: "stage-analysis",
      stem: "What's the main benefit of a trend filter like stage analysis?",
      options: ["It finds the exact top", "It removes many bad trades before you even look at the setup", "It replaces stop-losses", "It predicts earnings"],
      correct: 1, explanation: "Many losing swing trades come from stocks that were never in an uptrend. Filtering for Stage 2 avoids them." },

    // ── Market direction ──
    { id: "m8-md-1", topic: "market-direction",
      stem: "What is a distribution day?",
      options: ["A day a company pays a dividend", "A day a major index falls about 0.2%+ on higher volume than the prior day", "Any red day", "Options expiration day"],
      correct: 1, explanation: "Down on rising volume signals institutional selling. Clusters of them warn of a weakening uptrend." },
    { id: "m8-md-2", topic: "market-direction",
      stem: "Five or six distribution days within about 25 sessions suggest:",
      options: ["A strong, healthy uptrend", "The market uptrend is under pressure", "A follow-through day is coming", "Nothing meaningful"],
      correct: 1, explanation: "A cluster of distribution days often precedes market tops in O'Neil's research. Be defensive." },
    { id: "m8-md-3", topic: "market-direction",
      stem: "When does a follow-through day typically occur?",
      options: ["Day 1 of a rally attempt", "Day 4 or later of a rally attempt, with a strong gain on higher volume", "Any day the market is up", "After 5 distribution days"],
      correct: 1, explanation: "A follow-through day comes on day 4+ of a rally attempt, with a strong index gain on rising volume, confirming a potential new uptrend." },
    { id: "m8-md-4", topic: "market-direction",
      stem: "The S&P 500 is near highs, but only 25% of stocks are above their 50-day MA. What does this suggest?",
      options: ["Very broad, healthy participation", "Narrow breadth: a few big stocks are carrying the index", "A guaranteed crash tomorrow", "Breadth doesn't matter"],
      correct: 1, explanation: "Weak breadth under a rising index means fewer stocks are participating, so most individual breakouts struggle." },
    { id: "m8-md-5", topic: "market-direction",
      stem: "In a market downtrend with heavy distribution, what is often the best 'trade'?",
      options: ["Buy the weakest stocks", "Stay mostly in cash", "Use more margin", "Average down on losers"],
      correct: 1, explanation: "Cash is a position. Top swing traders often sit out corrections and wait for a follow-through day." },

    // ── VCP ──
    { id: "m8-vcp-1", topic: "vcp",
      stem: "In a volatility contraction pattern, what happens to the pullbacks inside the base?",
      options: ["They get bigger each time", "Each pullback is smaller than the one before", "They stay the same size", "There are no pullbacks"],
      correct: 1, explanation: "Shrinking contractions (e.g., −24%, −12%, −6%) show supply drying up." },
    { id: "m8-vcp-2", topic: "vcp",
      stem: "What should volume do as a VCP tightens?",
      options: ["Increase steadily", "Dry up", "Spike on every down day", "Volume doesn't matter"],
      correct: 1, explanation: "Declining volume in the tight right side of the base shows sellers are exhausted." },
    { id: "m8-vcp-3", topic: "vcp",
      stem: "What is the 'pivot' in a VCP?",
      options: ["The lowest point of the base", "The tight area just before the breakout, used as the buy point", "The stock's IPO price", "The 200-day MA"],
      correct: 1, explanation: "The pivot is the final tight contraction; buying its breakout allows a tight stop just below." },
    { id: "m8-vcp-4", topic: "vcp",
      stem: "Why does a VCP allow favorable risk/reward?",
      options: ["The stop can be placed tightly under the final contraction", "It never fails", "It needs no stop", "It guarantees a measured move"],
      correct: 0, explanation: "A tight final contraction means a small, logical stop distance relative to the potential move." },
    { id: "m8-vcp-5", topic: "vcp",
      stem: "A VCP breakout should come with:",
      options: ["Below-average volume", "Volume well above average", "A gap down", "RSI below 30"],
      correct: 1, explanation: "Expanding volume on the pivot breakout confirms real demand." },

    // ── Episodic pivots ──
    { id: "m8-ep-1", topic: "episodic-pivots",
      stem: "What is an episodic pivot?",
      options: ["A slow drift higher on low volume", "A big gap up on huge volume from a surprise catalyst that re-rates the stock", "A stock hitting its 52-week low", "An inside bar"],
      correct: 1, explanation: "EPs are big gaps on major, surprising news, ideally in stocks that had been neglected or basing." },
    { id: "m8-ep-2", topic: "episodic-pivots",
      stem: "What does ADR% measure?",
      options: ["Average daily range as a percent of price", "Annual dividend rate", "Analyst downgrade ratio", "Average daily return"],
      correct: 0, explanation: "ADR% shows how much a stock typically moves per day. Momentum traders often want 3.5–5%+." },
    { id: "m8-ep-3", topic: "episodic-pivots",
      stem: "On an episodic pivot gap day, a common entry and stop are:",
      options: ["Buy the close, no stop", "Buy a break of the opening range high, stop at the low of the day", "Buy the prior day's low", "Short at the open"],
      correct: 1, explanation: "An opening range break shows the gap is holding, and the day's low marks where the idea fails." },
    { id: "m8-ep-4", topic: "episodic-pivots",
      stem: "In the Qullamaggie-style approach, when is a partial profit often taken?",
      options: ["Never", "After 3–5 days of strength, then trail the rest with the 10/20-day MA", "Immediately at +1%", "Only at the 52-week high"],
      correct: 1, explanation: "Selling a third to a half into early strength locks in gains while the remainder can catch a big trend." },
    { id: "m8-ep-5", topic: "episodic-pivots",
      stem: "Why can a news-driven gap keep trending for weeks?",
      options: ["Prices are fixed after gaps", "Institutions re-rate the stock gradually; post-earnings drift is a documented effect", "Volume stops after gap day", "Short sellers are banned"],
      correct: 1, explanation: "Large funds can't build positions in a day. Their gradual buying after a real surprise supports a sustained move." },

    // ── Asymmetry ──
    { id: "m8-as-1", topic: "asymmetry",
      stem: "Many successful trend traders report that most of their annual profit comes from:",
      options: ["Every trade contributing equally", "A small handful of big winning trades", "Their highest win-rate setup only", "Dividends"],
      correct: 1, explanation: "Returns are lopsided: many small losses and wins, a few large winners. Protecting those winners is critical." },
    { id: "m8-as-2", topic: "asymmetry",
      stem: "What is 'pyramiding'?",
      options: ["Adding to a losing position", "Adding to a winning position as it proves you right, while managing total risk", "Holding through earnings", "Trading three stocks at once"],
      correct: 1, explanation: "Pyramiding adds size only after the trade works, and the stop is raised so total risk stays controlled." },
    { id: "m8-as-3", topic: "asymmetry",
      stem: "Buy 100 at $50, add 100 at $45, add 200 at $40. The stock falls to $35. What's the total loss?",
      options: ["$1,500", "$2,500", "$3,500", "$5,000"],
      correct: 2, explanation: "Losses: 100×$15 + 100×$10 + 200×$5 = $1,500 + $1,000 + $1,000 = $3,500. Averaging down multiplies damage." },
    { id: "m8-as-4", topic: "asymmetry",
      stem: "Paul Tudor Jones's widely cited defensive rule involves which moving average?",
      options: ["9 EMA", "20-day", "50-day", "200-day"],
      correct: 3, explanation: "He has described getting out of anything trading below its 200-day moving average." },
    { id: "m8-as-5", topic: "asymmetry",
      stem: "Which mistake usually costs a trend trader the MOST over a year?",
      options: ["Taking a planned −1R loss", "Cutting a huge winner short early", "Skipping a mediocre setup", "Paper trading first"],
      correct: 1, explanation: "Because a few big winners make the year, cutting one short can cost more than many small losses." },

    // ── Probabilities ──
    { id: "m8-pr-1", topic: "probabilities",
      stem: "According to Mark Douglas, what do you need to know to make money from a trade?",
      options: ["Exactly what happens next", "Nothing about the next trade; you need an edge that plays out over many trades", "The CEO's plans", "Tomorrow's news"],
      correct: 1, explanation: "With a real edge, results come from the series. No single outcome needs to be predicted." },
    { id: "m8-pr-2", topic: "probabilities",
      stem: "What's the purpose of judging your strategy in 'sets of 20' trades?",
      options: ["To trade 20 times a day", "To stop reacting to individual outcomes and execute every valid setup", "To limit taxes", "To find the 20 best stocks"],
      correct: 1, explanation: "Judging batches, not single trades, stops the skip-after-losses and size-up-after-wins habits." },
    { id: "m8-pr-3", topic: "probabilities",
      stem: "After two losses in a row, you skip the next valid setup, and it becomes a big winner. This shows the danger of:",
      options: ["Following your rules", "Letting recent outcomes override a probabilistic approach", "Position sizing", "Using stops"],
      correct: 1, explanation: "Wins and losses are randomly distributed. Skipping setups after losses often removes the winners." },
    { id: "m8-pr-4", topic: "probabilities",
      stem: "Brett Steenbarger emphasizes which factor that many traders ignore?",
      options: ["Indicator settings", "State management: sleep, stress, and physical condition affect decisions", "Broker choice", "Chart colors"],
      correct: 1, explanation: "Decision quality drops when you're tired or stressed. Managing your state is part of the job." },
    { id: "m8-pr-5", topic: "probabilities",
      stem: "What does the idea that 'everyone gets what they want from the market' suggest about self-sabotage?",
      options: ["Markets are rigged", "Some traders unconsciously seek excitement instead of profit", "Everyone profits equally", "Only professionals can win"],
      correct: 1, explanation: "Seykota's point: if you keep breaking rules, ask what you're really getting from it. Boring execution is the goal." },

    // ── Conviction sizing ──
    { id: "m8-cs-1", topic: "conviction-sizing",
      stem: "The lesson Druckenmiller credits to Soros is that what matters most is:",
      options: ["Your win rate", "How much you make when right and how much you lose when wrong", "Trading every day", "Using the most indicators"],
      correct: 1, explanation: "Size of wins vs. losses drives results more than how often you're right." },
    { id: "m8-cs-2", topic: "conviction-sizing",
      stem: "Your plan's max risk is 1%. You see an A+ setup in a healthy market while trading well. What should you risk?",
      options: ["3%, because it's A+", "Up to your 1% max", "0%", "10%"],
      correct: 1, explanation: "Sizing up means moving toward your maximum, never past it." },
    { id: "m8-cs-3", topic: "conviction-sizing",
      stem: "What does 'trading the equity curve' mean?",
      options: ["Ignoring your results", "Adjusting size based on your recent results: press when working, cut when cold", "Only trading stocks with rising earnings", "Charting your broker's stock"],
      correct: 1, explanation: "Your own results reveal whether current conditions suit your style, so they guide your exposure." },
    { id: "m8-cs-4", topic: "conviction-sizing",
      stem: "According to Druckenmiller's frequent commentary, what is a major driver of the overall stock market?",
      options: ["Social media sentiment", "Central bank policy and liquidity", "The day of the week", "Chart patterns on small caps"],
      correct: 1, explanation: "He emphasizes liquidity and Fed policy as key drivers of the broad market, more than earnings." },
    { id: "m8-cs-5", topic: "conviction-sizing",
      stem: "You've hit four losing trades in a row in a choppy market. A sensible conviction-sizing response is:",
      options: ["Double size to recover", "Cut risk to around 0.25% or sit out", "Keep full size and add trades", "Switch to options"],
      correct: 1, explanation: "Cold streaks in choppy markets call for smaller size, not bigger bets." }
  ]
});
