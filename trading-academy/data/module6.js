// Trading Academy — Module 6: Risk Management

window.TA_MODULES = window.TA_MODULES || [];
window.TA_MODULES.push({
  id: "risk-management",
  number: 6,
  title: "Risk Management",
  subtitle: "The part that keeps you in the game: risk per trade, position sizing, R-multiples, expectancy, drawdowns",

  topics: [

    // ─────────────────────────────────────────────────────────────
    // TOPIC 1 — The 1% Rule
    // ─────────────────────────────────────────────────────────────
    {
      id: "risk-per-trade",
      title: "Risk Per Trade & the 1% Rule",
      content: `## Survival Comes First

Every trader hits losing streaks. The traders who last are the ones whose losing streaks **don't destroy their account**. That comes down to one number: **how much you risk on each trade**.

## The 1% Rule

Most professional guidelines say: **risk no more than 1–2% of your account on any single trade.** Many beginners do best at **0.5–1%**.

"Risk" means **the amount you lose if your stop is hit**, not the size of the position.

| Account | 1% risk per trade | 2% risk per trade |
|---|---|---|
| $5,000 | $50 | $100 |
| $10,000 | $100 | $200 |
| $25,000 | $250 | $500 |
| $50,000 | $500 | $1,000 |

> [!key] Position size ≠ risk
> With a $10,000 account you might buy a $4,000 position, but if your stop is $2 below a $40 entry on 50 shares, your **risk** is only $100 (1%). Position size is how much you hold; risk is what you lose if you're wrong.

## Why Small Risk Matters So Much

Losses are harder to recover from than they look:

| Loss | Gain needed to get back to even |
|---|---|
| −10% | +11% |
| −20% | +25% |
| −30% | +43% |
| −50% | **+100%** |
| −75% | **+300%** |

Now look at a 10-trade losing streak, which **will** happen eventually:

| Risk per trade | Account after 10 straight losses |
|---|---|
| 1% | ~90% of starting balance (−10%) |
| 2% | ~82% (−18%) |
| 5% | ~60% (−40%) |
| 10% | ~35% (−65%) |

At 1%, a brutal streak is a setback. At 10%, it's the end.

> [!warn] Risk of ruin
> "Risk of ruin" is the probability of losing so much that you can't continue. It rises dramatically as risk per trade goes up. Small, consistent risk keeps it near zero, even with an average strategy.`
    },

    // ─────────────────────────────────────────────────────────────
    // TOPIC 2 — Position Sizing
    // ─────────────────────────────────────────────────────────────
    {
      id: "position-sizing",
      title: "Position Sizing: The Formula",
      content: `## The Formula

> [!key] Shares = Dollar Risk ÷ Risk Per Share
> - **Dollar risk** = Account × Risk %
> - **Risk per share** = Entry − Stop (for a long) or Stop − Entry (for a short)

Your **stop sets your size**. You don't pick shares first and then find a stop. You find the logical stop, then calculate shares.

## Worked Example: Long

- Account: $20,000 · Risk: 1% → **$200**
- Entry: $64.00 · Stop: $61.50 → risk per share **$2.50**
- Shares = $200 ÷ $2.50 = **80 shares**
- Position value = 80 × $64 = $5,120 (about 26% of the account)

If the stop hits, you lose 80 × $2.50 = $200 = exactly 1%.

## Worked Example: Short

- Account: $20,000 · Risk: 1% → **$200**
- Short entry: $30.00 · Stop: $31.20 → risk per share **$1.20**
- Shares = $200 ÷ $1.20 = 166.7 → **166 shares** (always round down)

## Same Risk, Different Stops

| Stop distance | Shares (for $200 risk) | Position value at $50 |
|---|---|---|
| $0.50 | 400 | $20,000 |
| $1.00 | 200 | $10,000 |
| $2.00 | 100 | $5,000 |
| $5.00 | 40 | $2,000 |

Tight stops allow bigger positions; wide stops mean smaller ones. **The dollar risk stays the same.**

## Volatility Sizing: The Turtle Method

The Turtle traders, trained by Richard Dennis in the 1980s, sized every position by volatility. They called the 20-day ATR **"N"** and sized so that a 1N move equaled about **1% of the account**.

Example: $20,000 account, 1% = $200. Stock's ATR (N) = $2.50 → 200 ÷ 2.50 = **80 shares**. A wild stock with N = $8 gets just **25 shares**. Every position carries about the same daily dollar swing, so no single stock dominates your account.

## The Position-Size Cap

Sometimes the formula gives a position bigger than your account (very tight stop). Common safeguards:
- Cap any single position at **20–25% of the account** for swing trades
- Never use margin just to reach the formula's size
- Remember gaps: a tight stop on a huge position is dangerous overnight

> [!tip] Use the calculator
> The **Position Calc** tab in this app does this math for you. Get in the habit of running every trade through it before you enter.`
    },

    // ─────────────────────────────────────────────────────────────
    // TOPIC 3 — R-Multiples & Risk/Reward
    // ─────────────────────────────────────────────────────────────
    {
      id: "r-multiples",
      title: "R-Multiples & Risk/Reward",
      content: `## Thinking in R

**R** is your initial risk on a trade, in dollars. Measuring results in R instead of dollars lets you compare every trade fairly, no matter the stock price or share count.

| Trade | Risk (1R) | Result | R-multiple |
|---|---|---|---|
| A | $200 | +$600 | **+3R** |
| B | $200 | −$200 | **−1R** |
| C | $150 | +$75 | **+0.5R** |
| D | $200 | −$300 | **−1.5R** (gapped past stop) |

A losing trade should normally be **−1R**. If you have lots of −1.5R or −2R losses, you're moving stops or getting gapped too often.

## Risk/Reward Ratio

Before entering, compare potential reward (to your target) with risk (to your stop):

**Reward : Risk = (Target − Entry) ÷ (Entry − Stop)**

Example: entry $50, stop $48, target $56 → reward $6, risk $2 → **3:1 (3R)**.

> [!key] Many traders require at least 2:1
> If the next resistance is only 1R away, the trade often isn't worth taking. You're risking a full loss for a small gain.

## Why Risk/Reward Matters So Much

The win rate you need to break even depends on your reward-to-risk:

| Avg win : avg loss | Breakeven win rate |
|---|---|
| 1 : 1 | 50% |
| 1.5 : 1 | 40% |
| 2 : 1 | 33% |
| 3 : 1 | 25% |

**Formula: breakeven win rate = 1 ÷ (1 + reward/risk)**

With 3:1 trades, you can be wrong **7 out of 10 times** and still make money.

> [!warn] But targets must be realistic
> A 10:1 reward/risk looks amazing on paper but rarely gets hit. Base targets on real levels (next resistance, measured moves, ATR) so your actual win rate holds up.`
    },

    // ─────────────────────────────────────────────────────────────
    // TOPIC 4 — Expectancy
    // ─────────────────────────────────────────────────────────────
    {
      id: "expectancy",
      title: "Win Rate & Expectancy",
      content: `## Win Rate Alone Is Meaningless

A 90% win rate sounds great, until you learn the average win is $50 and the average loss is $800. Profitability depends on **win rate AND the size of wins versus losses**.

## Expectancy

**Expectancy** is the average amount you expect to make per trade over many trades:

> [!key] Expectancy = (Win% × Avg Win) − (Loss% × Avg Loss)

In R terms (simpler): **Expectancy (R) = (Win% × Avg Win R) − (Loss% × Avg Loss R)**

## Worked Examples

| Strategy | Win rate | Avg win | Avg loss | Expectancy per trade |
|---|---|---|---|---|
| A | 40% | +2.5R | −1R | (0.4 × 2.5) − (0.6 × 1) = **+0.40R** |
| B | 60% | +1R | −1R | (0.6 × 1) − (0.4 × 1) = **+0.20R** |
| C | 70% | +0.5R | −1.5R | (0.7 × 0.5) − (0.3 × 1.5) = **−0.10R** |

Strategy A wins less than half the time but is the most profitable. Strategy C wins 70% of the time and **loses money**.

## Turning Expectancy Into Dollars

With strategy A, risking $100 per trade (1R = $100), over 100 trades:
100 × 0.40R × $100 = **+$4,000** expected (before costs).

## You Need a Big Enough Sample

20 trades is not enough to know your expectancy. Randomness dominates small samples. Most traders want **50–100 trades** with the same setup before trusting the numbers.

> [!tip] Track it in your journal
> Log every trade's R-multiple. After 50 trades, calculate your win rate, average win R, average loss R, and expectancy. That's your real edge, not what a guru claims.

## Ways to Improve Expectancy

1. **Cut losses at −1R consistently** (no moving stops)
2. **Let winners reach their targets** instead of exiting early out of fear
3. **Skip low-quality setups** (poor risk/reward, bad market conditions)
4. **Reduce costs** (spread, slippage)`
    },

    // ─────────────────────────────────────────────────────────────
    // TOPIC 5 — Drawdowns & Portfolio Heat
    // ─────────────────────────────────────────────────────────────
    {
      id: "drawdowns-heat",
      title: "Drawdowns, Losing Streaks & Portfolio Heat",
      content: `## Losing Streaks Are Normal

Even a good strategy has long losing streaks, purely by chance. With a **40% win rate**, over 100 trades you should expect to see a streak of **7–10 losses in a row** at some point.

| Win rate | Typical longest losing streak in 100 trades |
|---|---|
| 60% | ~5 |
| 50% | ~6–7 |
| 40% | ~8–9 |
| 30% | ~12–13 |

If you don't expect streaks, you'll abandon a good strategy right before it recovers, or increase risk trying to "fix" it.

## Drawdown

**Drawdown** is the drop from your account's peak to its lowest point afterward. If your account went from $10,000 up to $12,000, then down to $10,800, your drawdown is **10%** (from the $12,000 peak).

> [!key] Drawdown rules to set in advance
> - At **−10%** from peak: cut risk per trade in half
> - At **−15–20%** from peak: stop trading live; go back to paper and review the journal
> - Only return to normal size after you're executing well again

## Portfolio Heat

**Heat** is the total risk you'd lose if **every open position hit its stop at once**.

Example: four swing trades each risking 1% → **4% heat**.

Many swing traders cap heat at about **5–6%**. Once a position's stop is moved to break-even, it contributes **0%** heat, which frees room for a new trade.

## Correlation

Positions that move together act like one big position. If you own five tech stocks each risking 1%, a tech selloff could hit all five at once, so your real risk is closer to 5% on a single idea. Spread trades across sectors, or count correlated trades as one when calculating heat.`
    },

    // ─────────────────────────────────────────────────────────────
    // TOPIC 6 — Leverage & Tail Risk
    // ─────────────────────────────────────────────────────────────
    {
      id: "leverage-tail-risk",
      title: "Leverage, Gaps & Tail Risk",
      content: `## Leverage Magnifies Everything

**Leverage** means controlling more market exposure than your cash covers, through margin, leveraged ETFs, or options. It doesn't change your edge; it just **multiplies outcomes**, good and bad.

| Exposure | Stock drops 20% | Effect on your equity |
|---|---|---|
| 1× (no margin) | −20% | −20% |
| 2× margin | −20% | −40% |
| 4× intraday margin | −20% | −80% |

> [!warn] Margin calls force bad exits
> If leveraged losses push equity below your broker's maintenance requirement, they can **liquidate your positions without asking**, usually at the worst possible price.

## Leveraged ETFs

ETFs like 2× or 3× daily leveraged funds reset their leverage **every day**. Over multiple days in a choppy market, they can lose value even if the underlying index ends up flat (called **volatility decay**). They're built for short-term trading, not holding.

## Tail Risk

**Tail risk** is the rare, extreme event: a 30% overnight gap, a trading halt, a market-wide crash. Normal stops can't protect you from it. Defenses:

1. **Position size small enough** that a worst-case gap is survivable
2. **Avoid binary events** (earnings, FDA rulings) with full size
3. **Cap single-position size** (e.g., 20–25% of the account)
4. **Avoid concentration** in one sector or theme

## A Word on Options

Options are a separate subject with their own risks (time decay, implied volatility, expiration). Many traders use them for leverage, but **beginners should master stock trading and risk management first**. Buying short-dated options is one of the fastest ways new traders lose their accounts.

> [!key] The professional mindset
> Amateurs ask "How much can I make?" Professionals ask "How much can I lose, and can I survive it?" Protect the downside, and the upside takes care of itself.`
    }
  ],

  questions: [

    // ── Risk per trade ──
    { id: "m6-rp-1", topic: "risk-per-trade",
      stem: "With a $15,000 account and a 1% risk rule, what's the maximum you should lose on one trade?",
      options: ["$15", "$150", "$1,500", "$300"],
      correct: 1, explanation: "1% of $15,000 = $150. That's the loss if your stop is hit, not the position size." },
    { id: "m6-rp-2", topic: "risk-per-trade",
      stem: "After a 50% loss, what gain is needed to get back to break-even?",
      options: ["50%", "75%", "100%", "150%"],
      correct: 2, explanation: "Lose half of $10,000 → $5,000. You need +$5,000, which is +100% of $5,000." },
    { id: "m6-rp-3", topic: "risk-per-trade",
      stem: "In risk management, 'risk' on a trade means:",
      options: ["The total position value", "The amount you lose if your stop is hit", "Your broker's margin rate", "The stock's beta"],
      correct: 1, explanation: "Risk = shares × (entry − stop). A large position can carry small risk with a tight stop." },
    { id: "m6-rp-4", topic: "risk-per-trade",
      stem: "Roughly how much of the account remains after 10 straight losses at 10% risk per trade?",
      options: ["90%", "65%", "35%", "0%"],
      correct: 2, explanation: "0.9¹⁰ ≈ 0.35, so about 35% remains. At 1% risk, about 90% would remain." },
    { id: "m6-rp-5", topic: "risk-per-trade",
      stem: "What happens to 'risk of ruin' as risk per trade increases?",
      options: ["It decreases", "It rises dramatically", "It stays the same", "It becomes zero"],
      correct: 1, explanation: "Larger risk per trade makes ordinary losing streaks catastrophic, sharply raising risk of ruin." },

    // ── Position sizing ──
    { id: "m6-ps-1", topic: "position-sizing",
      stem: "Account $20,000, risk 1%, entry $64.00, stop $61.50. How many shares?",
      options: ["50", "80", "200", "312"],
      correct: 1, explanation: "$200 ÷ $2.50 = 80 shares." },
    { id: "m6-ps-2", topic: "position-sizing",
      stem: "Account $10,000, risk 2%, entry $25.00, stop $24.20. How many shares?",
      options: ["80", "125", "250", "400"],
      correct: 2, explanation: "Dollar risk = $200. Risk/share = $0.80. $200 ÷ $0.80 = 250 shares." },
    { id: "m6-ps-3", topic: "position-sizing",
      stem: "Short at $30.00 with a stop at $31.20, risking $200. How many shares (rounded down)?",
      options: ["120", "166", "200", "6"],
      correct: 1, explanation: "Risk/share = $1.20. $200 ÷ $1.20 = 166.67 → round down to 166." },
    { id: "m6-ps-4", topic: "position-sizing",
      stem: "What should determine your position size?",
      options: ["How confident you feel", "The distance to your logical stop and your fixed % risk", "A round number like 100 shares", "How much the stock moved yesterday"],
      correct: 1, explanation: "Stop distance and fixed risk determine size. Feelings and round numbers don't." },
    { id: "m6-ps-5", topic: "position-sizing",
      stem: "If you double your stop distance and keep the same dollar risk, what happens to share size?",
      options: ["Doubles", "Halves", "Stays the same", "Triples"],
      correct: 1, explanation: "Shares = risk ÷ stop distance. Double the distance → half the shares." },
    { id: "m6-ps-6", topic: "position-sizing",
      stem: "The formula says to buy $28,000 of stock in a $20,000 account because the stop is very tight. What's a sensible response?",
      options: ["Use margin to buy it all", "Cap the position (e.g., 20–25% of the account) and accept less than the formula size", "Remove the stop", "Risk 5% instead"],
      correct: 1, explanation: "A position-size cap protects against gaps that could jump past a tight stop on an oversized position." },

    // ── R-multiples ──
    { id: "m6-r-1", topic: "r-multiples",
      stem: "You risked $250 and made $750. What's the R-multiple?",
      options: ["+0.33R", "+2R", "+3R", "+7.5R"],
      correct: 2, explanation: "$750 ÷ $250 = +3R." },
    { id: "m6-r-2", topic: "r-multiples",
      stem: "Entry $40, stop $38, target $47. What's the reward-to-risk ratio?",
      options: ["2:1", "3.5:1", "1:3.5", "7:1"],
      correct: 1, explanation: "Reward = $7, risk = $2 → 3.5:1." },
    { id: "m6-r-3", topic: "r-multiples",
      stem: "With a 2:1 average reward-to-risk, what win rate do you need to break even?",
      options: ["25%", "33%", "50%", "66%"],
      correct: 1, explanation: "Breakeven = 1 ÷ (1 + 2) = 33%." },
    { id: "m6-r-4", topic: "r-multiples",
      stem: "Your journal shows many losses of −1.8R and −2R. What does this suggest?",
      options: ["Excellent discipline", "You're moving stops, getting gapped, or slipping badly", "Your targets are too close", "Nothing important"],
      correct: 1, explanation: "Losses should cluster around −1R. Bigger losses indicate widened stops, gaps, or poor execution." },
    { id: "m6-r-5", topic: "r-multiples",
      stem: "Why should targets be based on real chart levels instead of large fixed ratios like 10:1?",
      options: ["Brokers forbid large ratios", "Unrealistic targets rarely get hit, so the actual win rate collapses", "Large ratios are always better", "It doesn't matter"],
      correct: 1, explanation: "Realistic targets (resistance, measured moves) keep both reward/risk and win rate honest." },

    // ── Expectancy ──
    { id: "m6-ex-1", topic: "expectancy",
      stem: "Win rate 40%, average win +2.5R, average loss −1R. What's the expectancy?",
      options: ["−0.2R", "+0.4R", "+1.0R", "+1.5R"],
      correct: 1, explanation: "(0.4 × 2.5) − (0.6 × 1) = 1.0 − 0.6 = +0.40R per trade." },
    { id: "m6-ex-2", topic: "expectancy",
      stem: "Win rate 70%, average win +0.5R, average loss −1.5R. What's the expectancy?",
      options: ["+0.35R", "−0.10R", "+0.20R", "+1.0R"],
      correct: 1, explanation: "(0.7 × 0.5) − (0.3 × 1.5) = 0.35 − 0.45 = −0.10R. A high win rate can still lose money." },
    { id: "m6-ex-3", topic: "expectancy",
      stem: "Expectancy is +0.3R and 1R = $100. Expected profit over 200 trades (before costs)?",
      options: ["$600", "$3,000", "$6,000", "$60,000"],
      correct: 2, explanation: "200 × 0.3 × $100 = $6,000." },
    { id: "m6-ex-4", topic: "expectancy",
      stem: "How many trades of one setup should you log before trusting your expectancy numbers?",
      options: ["5", "10", "50–100", "1"],
      correct: 2, explanation: "Small samples are dominated by luck. 50–100 trades give a far more reliable picture." },
    { id: "m6-ex-5", topic: "expectancy",
      stem: "Which change most directly improves expectancy?",
      options: ["Moving stops farther away when trades go against you", "Cutting losses consistently at −1R and letting winners reach targets", "Trading more setups you haven't tested", "Ignoring costs"],
      correct: 1, explanation: "Smaller average losses and larger average wins both raise expectancy." },

    // ── Drawdowns & heat ──
    { id: "m6-dd-1", topic: "drawdowns-heat",
      stem: "Your account went from $10,000 to a peak of $12,000, then fell to $10,800. What's the drawdown?",
      options: ["8%", "10%", "12%", "20%"],
      correct: 1, explanation: "Drawdown is from the peak: ($12,000 − $10,800) ÷ $12,000 = 10%." },
    { id: "m6-dd-2", topic: "drawdowns-heat",
      stem: "With a 40% win rate, what's a realistic longest losing streak over 100 trades?",
      options: ["1–2", "3–4", "8–9", "50"],
      correct: 2, explanation: "Long streaks happen by chance. Around 8–9 consecutive losses is normal at a 40% win rate." },
    { id: "m6-dd-3", topic: "drawdowns-heat",
      stem: "You hold four swing positions, each risking 1.5%. What's your portfolio heat?",
      options: ["1.5%", "4%", "6%", "15%"],
      correct: 2, explanation: "4 × 1.5% = 6%, the total loss if every stop hit at once." },
    { id: "m6-dd-4", topic: "drawdowns-heat",
      stem: "A position's stop has been moved to break-even. How much does it add to portfolio heat?",
      options: ["Its original risk", "0%", "Double", "Half"],
      correct: 1, explanation: "If the stop is at entry, hitting it loses nothing (ignoring gaps), so it adds 0% heat." },
    { id: "m6-dd-5", topic: "drawdowns-heat",
      stem: "What's a sensible response to a 10% drawdown from your peak?",
      options: ["Double your risk to recover", "Cut risk per trade (e.g., in half) and review your journal", "Stop using stops", "Ignore it"],
      correct: 1, explanation: "Reducing risk during drawdowns limits damage while you figure out what's wrong." },

    // ── Leverage ──
    { id: "m6-lv-1", topic: "leverage-tail-risk",
      stem: "Using 2× margin, your position falls 20%. Roughly what happens to your equity?",
      options: ["−10%", "−20%", "−40%", "−80%"],
      correct: 2, explanation: "Leverage multiplies the loss: 2 × 20% = 40% of your equity." },
    { id: "m6-lv-2", topic: "leverage-tail-risk",
      stem: "Why can 3× leveraged ETFs lose value over time in choppy markets, even if the index ends flat?",
      options: ["High commissions", "Daily leverage reset causes volatility decay", "They pay large dividends", "They're illegal to hold overnight"],
      correct: 1, explanation: "Daily rebalancing compounds losses in choppy conditions. They're short-term instruments." },
    { id: "m6-lv-3", topic: "leverage-tail-risk",
      stem: "What's the best defense against tail risk like a 30% overnight gap?",
      options: ["A tighter stop", "Position sizing small enough that the worst case is survivable", "Using more margin", "A stop-limit order"],
      correct: 1, explanation: "Stops can't protect against gaps. Only size and avoiding concentration limit the damage." },
    { id: "m6-lv-4", topic: "leverage-tail-risk",
      stem: "What can a broker do when your margin account falls below maintenance requirements?",
      options: ["Nothing without your permission", "Liquidate your positions", "Lend you more money automatically", "Freeze the stock's price"],
      correct: 1, explanation: "Brokers can sell your positions to meet a margin call, often at bad prices, without asking first." },
    { id: "m6-lv-5", topic: "leverage-tail-risk",
      stem: "Which question reflects a professional risk mindset?",
      options: ["How much can I make on this?", "How much can I lose, and can I survive it?", "What's the hottest stock today?", "How fast can I double my account?"],
      correct: 1, explanation: "Protecting the downside first is what keeps professionals in the game long enough for their edge to play out." },
    { id: "m6-ps-7", topic: "position-sizing",
      stem: "Using Turtle-style sizing, a $30,000 account risks 1% per 1N. The stock's 20-day ATR (N) is $3. How many shares?",
      options: ["30", "100", "300", "1,000"],
      correct: 1, explanation: "1% of $30,000 = $300. $300 ÷ $3 = 100 shares." }
  ]
});
