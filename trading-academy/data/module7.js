// Trading Academy — Module 7: Psychology, Journaling & Rules

window.TA_MODULES = window.TA_MODULES || [];
window.TA_MODULES.push({
  id: "psychology-rules",
  number: 7,
  title: "Psychology, Journaling & Rules",
  subtitle: "The trader behind the trades: emotions, a written plan, the journal, taxes, wash sales, and avoiding scams",

  topics: [

    // ─────────────────────────────────────────────────────────────
    // TOPIC 1 — Trading Psychology
    // ─────────────────────────────────────────────────────────────
    {
      id: "psychology",
      title: "Trading Psychology: Fear, Greed & Bias",
      content: `## Your Brain Is Built to Trade Badly

Human instincts that keep us safe in everyday life work against us in markets. Knowing the traps doesn't make you immune, but it lets you build rules that catch them.

## The Big Emotional Traps

| Trap | What it looks like | The fix |
|---|---|---|
| **FOMO** (fear of missing out) | Chasing a stock that's already run far past your entry | "If I missed it, I missed it." Wait for the next setup |
| **Revenge trading** | Taking a bigger, worse trade to win back a loss | Daily loss limit and max consecutive losses |
| **Fear of loss** | Not taking valid setups after a losing streak; cutting winners early | Trust your tested stats; trade smaller until confidence returns |
| **Greed** | Removing targets, adding size impulsively, holding through earnings "for more" | Pre-planned exits and position size rules |
| **Overconfidence** | After a hot streak, size jumps and rules loosen | Keep size rules fixed; review winners as carefully as losers |

## Cognitive Biases

- **Loss aversion**: losses feel about twice as painful as equal gains feel good (from behavioral economists Kahneman and Tversky). Result: traders hold losers too long (hoping to get back to even) and sell winners too early (to lock in the good feeling). It's the exact opposite of what works.
- **Confirmation bias**: only seeking information that supports your position.
- **Recency bias**: assuming the last few trades predict the next one.
- **Sunk cost fallacy**: "I've already lost so much, I can't sell now."

> [!key] Cut losers short, let winners run
> This classic rule exists precisely because loss aversion pushes us to do the reverse.

## Process Over Outcome

A **good trade** is one where you followed your plan, even if it lost. A **bad trade** is one where you broke your rules, even if it made money. Over hundreds of trades, good process produces good results. Judge yourself on execution, not on any single outcome.

> [!tip] Lessons from training
> It works like coaching a client: one workout doesn't define progress, consistency does. Show up, execute the plan, track the data, adjust over time.`
    },

    // ─────────────────────────────────────────────────────────────
    // TOPIC 2 — The Trading Plan
    // ─────────────────────────────────────────────────────────────
    {
      id: "trading-plan",
      title: "Writing Your Trading Plan",
      content: `## Why Write It Down?

Decisions made in the moment, with money on the line, are emotional. A written plan made in advance, when you're calm, is your rulebook. If you don't have it written down, you don't have a plan.

## What Your Plan Should Include

| Section | Example |
|---|---|
| **Goals & style** | "Swing trade U.S. stocks, holding 2–15 days. Goal: consistent process for 6 months, not a dollar target." |
| **Market filter** | "Take new longs only when SPY is above its rising 50-day SMA." |
| **Universe** | "Stocks above $10, average volume 1M+, no earnings within 5 days." |
| **Setups** | "Only two: bull flag breakout and pullback to 20 EMA." |
| **Entry rules** | "Buy stop above the prior day's high; skip if it gaps more than 1% above the trigger." |
| **Stop rules** | "Below the setup's swing low; never widened." |
| **Position sizing** | "Risk 1% per trade, max 25% of account in one position, max 5% total heat." |
| **Exit rules** | "Sell half at 2R, trail the rest with a close below the 10 EMA; 8-day time stop." |
| **Daily/weekly limits** | "Stop new trades after −3% in a week; cut size in half after a 10% drawdown." |
| **Routine** | "Sunday watchlist; evening order review at 8 p.m.; Friday journal review." |

## Build a Playbook

Mike Bellafiore of SMB Capital, a proprietary trading firm, popularized the **playbook**: one page for each setup you trade, holding your **best real examples**. Each page lists the setup's rules, the market context it needs, entry and exit, typical R result, and screenshots. Before trading, you ask: *"Does this look like a page in my playbook?"* If not, you don't trade it.

## Pre-Trade Checklist

Before every trade, answer **yes** to all:
1. Is the market filter green?
2. Is this one of my defined setups?
3. Do I know my exact entry, stop, and target?
4. Is reward-to-risk at least 2:1?
5. Did I calculate position size from the stop?
6. Are there earnings or major events before my expected exit?
7. Am I calm, or am I chasing/revenge trading?

> [!key] Rules only work if you follow them
> The plan doesn't need to be perfect. It needs to be **followed consistently** so you can measure results and improve it based on data.`
    },

    // ─────────────────────────────────────────────────────────────
    // TOPIC 3 — Journaling & Review
    // ─────────────────────────────────────────────────────────────
    {
      id: "journaling",
      title: "The Trade Journal & Performance Review",
      content: `## The Journal Is Where You Actually Improve

Without a journal, you remember your trades through your emotions. With a journal, you have **data**. It's the single biggest difference between traders who improve and traders who repeat the same mistakes for years.

## What to Log for Every Trade

| Field | Example |
|---|---|
| Date, ticker, long/short | 2026-03-14, NVDA, long |
| Setup | Bull flag breakout |
| Entry, stop, target | $120.40 / $117.90 / $125.40 |
| Shares & initial risk (1R) | 80 shares, $200 |
| Exit price & reason | $124.80, trailed 10 EMA |
| **Result in R** | +1.76R |
| Followed plan? (Y/N) | Y |
| Emotions | Felt FOMO before entry; waited for trigger |
| Screenshot | Chart at entry and exit |
| Lesson | Entry clean; exited half too early |

## Weekly and Monthly Review

Once you have enough trades, calculate:
- **Win rate** and **average win R / average loss R**
- **Expectancy** per setup (which setups actually make money?)
- **Results when rules were followed vs. broken**
- Best and worst **times of day / days of the week**
- **Mistake cost**: total R lost to rule-breaking trades

> [!tip] The "mistake tax"
> Many traders find that most of their losses come from a small number of rule-breaking trades. Eliminating just those can turn a losing record into a winning one.

## MAE and MFE: Tune Stops and Targets With Data

Two numbers to log for each trade:
- **MAE (maximum adverse excursion)**: how far price went **against** you before the trade ended
- **MFE (maximum favorable excursion)**: how far price went **in your favor** at its best

If most of your winners never went more than 0.4R against you, your stop may be too wide. If your trades regularly reach +3R but you exit at +1.5R, you're leaving money on the table. Professional traders use these to tune exits with evidence instead of feelings.

## Screenshots Are Gold

Save the chart at entry and exit. Months later, scrolling through 50 screenshots of the same setup teaches pattern recognition faster than almost anything else.

> [!key] Review winners too
> Ask: Did I size correctly? Did I exit too early? Was it luck or the setup? You learn as much from what went right as from what went wrong.`
    },

    // ─────────────────────────────────────────────────────────────
    // TOPIC 4 — Taxes & Wash Sales
    // ─────────────────────────────────────────────────────────────
    {
      id: "taxes-wash-sales",
      title: "Taxes & the Wash Sale Rule (U.S.)",
      content: `> [!warn] Not tax advice
> This is a general educational overview of U.S. rules. Tax situations vary. Consult a qualified tax professional for your own situation.

## Short-Term vs. Long-Term Capital Gains

| Holding period | Tax treatment |
|---|---|
| **1 year or less** | **Short-term** capital gain, taxed at your ordinary income tax rate |
| **More than 1 year** | **Long-term** capital gain, taxed at lower preferential rates |

Nearly all swing and day trades are **short-term**, so profits are taxed like regular income. Plan for it. Many active traders set aside a percentage of every gain for taxes.

## Capital Losses

- Losses offset gains first.
- If losses exceed gains, you can deduct up to **$3,000 per year** against ordinary income ($1,500 if married filing separately).
- Remaining losses **carry forward** to future years.

## The Wash Sale Rule

A **wash sale** happens when you sell a security at a loss and buy the same (or "substantially identical") security **within 30 days before or after** the sale. That's a 61-day window.

If it's a wash sale:
- You **can't deduct that loss** right now
- The disallowed loss is **added to the cost basis** of the new shares (so it's deferred, not lost forever)

**Example:** Buy 100 shares at $50, sell at $45 (−$500 loss). Ten days later, buy 100 again at $46. The $500 loss is disallowed now, and your new cost basis becomes $46 + $5 = **$51/share**.

> [!key] Why active traders must watch this
> Traders often re-buy the same stocks they just sold at a loss. Wash sales can pile up, especially near year-end, and can leave you owing taxes on gains while your losses are deferred. Your broker reports wash sales on Form 1099-B, but only within that one account.

## Reporting

Your broker sends a **Form 1099-B** each year. Trades are reported on **Form 8949** and **Schedule D**. People who trade very actively can look into "trader tax status" and mark-to-market elections, but they have strict requirements. That's definitely a conversation for a tax professional.`
    },

    // ─────────────────────────────────────────────────────────────
    // TOPIC 5 — Rules, Scams & Staying Safe
    // ─────────────────────────────────────────────────────────────
    {
      id: "rules-scams",
      title: "Regulations, Scams & Staying Safe",
      content: `## Key Rules Recap

| Rule | What to know |
|---|---|
| **Pattern Day Trader** | 4+ day trades in 5 business days in a margin account → PDT; historically $25K minimum equity. Proposed changes exist, so check your broker |
| **Settlement (T+1)** | Cash accounts must use settled funds; violations can restrict your account |
| **Short sale rules** | Must borrow shares; restrictions (like the alternative uptick rule) can apply after a stock drops 10%+ in a day |
| **Insider trading** | Trading on material non-public information is illegal, including tips from friends or family who work at a company |
| **Market manipulation** | Spreading false info to move a price, or coordinated pump schemes, is illegal |

## Common Scams and Traps

**Pump and dump**: promoters hype a small, low-float stock (often through social media, Discord, or Telegram), buy cheap beforehand, and sell into the buying frenzy they created. Late buyers are left holding a collapsing stock.

**"Guru" signal services**: paid groups promising easy daily profits. Red flags:
- Showing only winning trades, or screenshots of huge gains with no full track record
- Lifestyle marketing (cars, mansions) instead of verified, audited results
- Urgency ("only 3 spots left!") and guaranteed returns
- The guru makes most of their money from subscriptions, not trading

**Fake platforms and "account managers"**: someone offers to trade for you or asks you to deposit on an unfamiliar platform or crypto app. Often outright fraud.

> [!warn] If it sounds too good to be true…
> Consistent returns of 10%+ per month do not exist sustainably. No legitimate professional guarantees returns. Verify any adviser on **FINRA BrokerCheck** or the **SEC's Investment Adviser search**.

## Protecting Yourself

1. Use a well-established, regulated broker (SIPC member in the U.S.)
2. Turn on two-factor authentication
3. Never share account logins or let anyone "manage" your account informally
4. Be skeptical of any stock pick you didn't research yourself
5. If someone pushes urgency, walk away`
    },

    // ─────────────────────────────────────────────────────────────
    // TOPIC 6 — Your Path Forward
    // ─────────────────────────────────────────────────────────────
    {
      id: "path-forward",
      title: "Your Path Forward: From Paper to Real Money",
      content: `## A Realistic Progression

| Phase | Duration (minimum) | Goal | Move on when… |
|---|---|---|---|
| **1. Learn** | This course + 2–4 weeks | Understand charts, setups, risk | You score 80%+ on the skills assessment |
| **1b. Study past charts** | 1–2 weeks | Find 30–50 past examples of your setup and note how each played out | You can describe what the winners had in common |
| **2. Paper trade** | 1–3 months | Follow your written plan exactly | 30–50 trades logged with consistent rule-following |
| **3. Small live** | 2–3 months | Handle real-money emotions | Positive or near-break-even with good discipline |
| **4. Scale gradually** | Ongoing | Increase size slowly | Each step up, after a sustained period of consistency |

> [!warn] Don't fool yourself with hindsight
> When studying past charts, it's easy to pick only the examples that worked, or to keep tweaking rules until the past looks perfect (called **overfitting**). Mark every example, winners and losers, using rules written down **before** you look. If it only works after ten tweaks, it probably won't work going forward.

> [!key] Don't skip Phase 3
> Paper trading and real money feel completely different. Starting at very small size (risking $10–$25 a trade) lets you experience real emotions while the cost of mistakes stays tiny.

## Money Rules for Getting Started

- Only trade with **money you can afford to lose** without affecting bills, debt payments, or emergency savings
- Keep your **emergency fund and retirement investing separate** from your trading account
- Set a **"stop trading" point** for the whole account (e.g., if it drops 25%, pause and reassess)

## Swing First, Then Day Trade?

A common, sensible route:
1. Start with **swing trading** on daily charts (slower, fits around a job, fewer decisions)
2. Build a track record and a working journal habit
3. Add **day trading** later if you have the time during market hours, and enough capital for the rules and costs involved

## Keep Learning

- Review this course's modules periodically. Different things click after real experience
- Use **Drill mode** weekly to keep concepts sharp
- Study your own journal more than anyone else's content
- Read widely, but test everything yourself before trusting it

> [!tip] The long game
> Most successful traders describe a learning curve of **years**, not weeks. Treat the first year as tuition paid in small amounts, not as a way to get rich quickly. Survive, learn, and improve.`
    }
  ],

  questions: [

    // ── Psychology ──
    { id: "m7-ps-1", topic: "psychology",
      stem: "A stock you were watching has already run 12% past your planned entry. You feel an urge to buy it now. This is:",
      options: ["Sound analysis", "FOMO", "Loss aversion", "Risk management"],
      correct: 1, explanation: "Fear of missing out leads to chasing at poor prices with poor risk/reward. Wait for the next setup." },
    { id: "m7-ps-2", topic: "psychology",
      stem: "Loss aversion typically causes traders to:",
      options: ["Cut losses quickly and let winners run", "Hold losers too long and sell winners too early", "Trade less", "Always use stops"],
      correct: 1, explanation: "Losses feel worse than gains feel good, so people hold losers hoping to break even and grab small wins early." },
    { id: "m7-ps-3", topic: "psychology",
      stem: "You followed your plan exactly, but the trade hit its stop for −1R. How should you judge it?",
      options: ["A bad trade", "A good trade with a losing outcome", "Proof the strategy is broken", "A reason to double size next time"],
      correct: 1, explanation: "Process over outcome. Following the plan is a good trade; losses are a normal part of any edge." },
    { id: "m7-ps-4", topic: "psychology",
      stem: "After five winning trades in a row, what's a common danger?",
      options: ["Overconfidence: increasing size and loosening rules", "Fear of loss", "Not trading at all", "Better discipline"],
      correct: 0, explanation: "Hot streaks breed overconfidence. Keep size and rules fixed regardless of recent results." },
    { id: "m7-ps-5", topic: "psychology",
      stem: "'I've already lost so much on this stock, I can't sell now.' This is an example of:",
      options: ["Recency bias", "The sunk cost fallacy", "Confirmation bias", "Good patience"],
      correct: 1, explanation: "Past losses don't change what the stock will do next. The only question is whether the trade is still valid now." },

    // ── Trading plan ──
    { id: "m7-tp-1", topic: "trading-plan",
      stem: "What's the main purpose of a written trading plan?",
      options: ["To impress other traders", "To make rules in advance when calm, so in-the-moment decisions aren't emotional", "It's required by brokers", "To predict the market"],
      correct: 1, explanation: "A plan written in advance is your rulebook when emotions run high during trading." },
    { id: "m7-tp-2", topic: "trading-plan",
      stem: "Which is the best example of a market filter rule?",
      options: ["Buy whatever is trending on social media", "Take new longs only when SPY is above its rising 50-day SMA", "Trade every day no matter what", "Only trade on Fridays"],
      correct: 1, explanation: "A market filter keeps you aligned with the broader market, avoiding long trades in hostile conditions." },
    { id: "m7-tp-3", topic: "trading-plan",
      stem: "Which item belongs on a pre-trade checklist?",
      options: ["Is reward-to-risk at least 2:1, and did I size from the stop?", "What's my favorite color?", "How many followers does this stock have?", "Did I check the weather?"],
      correct: 0, explanation: "Checklist items confirm the trade fits your rules: setup, levels, reward/risk, sizing, events, and emotional state." },
    { id: "m7-tp-4", topic: "trading-plan",
      stem: "Your plan isn't perfect yet. What matters most at this stage?",
      options: ["Changing it after every loss", "Following it consistently so you can measure and improve it with data", "Abandoning it", "Adding more setups daily"],
      correct: 1, explanation: "Consistency produces data. You can't evaluate a plan you only follow occasionally." },
    { id: "m7-tp-5", topic: "trading-plan",
      stem: "Which goal is the most useful for a beginning trader?",
      options: ["Make $10,000 next month", "Follow my plan on 95%+ of trades for the next 3 months", "Double my account this year", "Trade as often as possible"],
      correct: 1, explanation: "Process goals are within your control; dollar goals encourage forcing trades and oversizing." },

    // ── Journaling ──
    { id: "m7-jr-1", topic: "journaling",
      stem: "Why is logging each trade's result in R-multiples useful?",
      options: ["It looks professional", "It lets you compare trades fairly regardless of price or share size", "Brokers require it", "It increases profits automatically"],
      correct: 1, explanation: "R normalizes results, so you can calculate meaningful win rates, averages, and expectancy." },
    { id: "m7-jr-2", topic: "journaling",
      stem: "Your review shows most of your losses came from trades where you broke your rules. What's this often called?",
      options: ["The mistake tax", "Alpha", "Drawdown", "Beta"],
      correct: 0, explanation: "Losses from rule-breaking are a 'mistake tax.' Eliminating them can transform results." },
    { id: "m7-jr-3", topic: "journaling",
      stem: "Which metric helps you see which setups are actually making money?",
      options: ["Total number of trades", "Expectancy per setup", "Number of indicators used", "Time spent watching charts"],
      correct: 1, explanation: "Breaking expectancy down by setup shows where your edge is, and which setups to drop." },
    { id: "m7-jr-4", topic: "journaling",
      stem: "Why save chart screenshots at entry and exit?",
      options: ["For social media", "Reviewing many examples of the same setup builds pattern recognition", "Brokers charge less", "They're legally required"],
      correct: 1, explanation: "Seeing dozens of your own setups side by side trains your eye faster than almost anything else." },
    { id: "m7-jr-5", topic: "journaling",
      stem: "Why should you review winning trades, too?",
      options: ["You shouldn't; only losers matter", "To check sizing and exits, and whether the win came from the setup or from luck", "To brag", "To change your plan every time"],
      correct: 1, explanation: "Winners can hide mistakes (early exits, oversizing, luck). Reviewing them improves the whole process." },

    // ── Taxes ──
    { id: "m7-tx-1", topic: "taxes-wash-sales",
      stem: "In the U.S., profits from a stock held 3 weeks are generally taxed as:",
      options: ["Long-term capital gains", "Short-term capital gains at ordinary income rates", "Tax-free", "Dividends"],
      correct: 1, explanation: "Holdings of 1 year or less produce short-term gains, taxed at ordinary income rates." },
    { id: "m7-tx-2", topic: "taxes-wash-sales",
      stem: "The wash sale rule applies if you repurchase the same stock within how many days of selling it at a loss?",
      options: ["7 days", "30 days before or after", "90 days after", "1 year"],
      correct: 1, explanation: "The window is 30 days before or after the loss sale, 61 days in total." },
    { id: "m7-tx-3", topic: "taxes-wash-sales",
      stem: "You buy at $50, sell at $45 (−$5/share loss), and rebuy 10 days later at $46. What's your new cost basis per share?",
      options: ["$45", "$46", "$50", "$51"],
      correct: 3, explanation: "The disallowed $5 loss is added to the new purchase price: $46 + $5 = $51." },
    { id: "m7-tx-4", topic: "taxes-wash-sales",
      stem: "If capital losses exceed capital gains, how much can typically be deducted against ordinary income per year?",
      options: ["$0", "Up to $3,000 (with the rest carried forward)", "Unlimited", "$25,000"],
      correct: 1, explanation: "Net capital losses are deductible up to $3,000 per year ($1,500 married filing separately); the rest carries forward." },
    { id: "m7-tx-5", topic: "taxes-wash-sales",
      stem: "What happens to a loss disallowed by the wash sale rule?",
      options: ["It's gone forever", "It's deferred by adding it to the cost basis of the replacement shares", "It doubles", "It becomes a gain"],
      correct: 1, explanation: "The loss isn't lost permanently. It's added to the new shares' basis and realized when those are sold (absent another wash sale)." },

    // ── Rules & scams ──
    { id: "m7-rs-1", topic: "rules-scams",
      stem: "Promoters hype a tiny low-float stock online after buying it cheap, then sell into the buying frenzy. This is:",
      options: ["A short squeeze", "A pump and dump", "A bull flag", "Arbitrage"],
      correct: 1, explanation: "Pump and dumps leave late buyers holding a collapsing stock. They're illegal market manipulation." },
    { id: "m7-rs-2", topic: "rules-scams",
      stem: "A friend who works at a company tells you about an unannounced acquisition, and you buy the stock. This is:",
      options: ["Smart research", "Insider trading, which is illegal", "Technical analysis", "Fine if you hold it a year"],
      correct: 1, explanation: "Trading on material non-public information, including tips, is illegal insider trading." },
    { id: "m7-rs-3", topic: "rules-scams",
      stem: "Which is a red flag for a paid trading signal group?",
      options: ["A full verified track record including losses", "Only winning screenshots, lifestyle marketing, and guaranteed returns", "Transparent pricing", "Educational focus on risk management"],
      correct: 1, explanation: "Cherry-picked wins, luxury lifestyle marketing, urgency, and guarantees are classic warning signs." },
    { id: "m7-rs-4", topic: "rules-scams",
      stem: "Where can you verify whether a U.S. broker or adviser is registered?",
      options: ["A Telegram group", "FINRA BrokerCheck or the SEC's adviser search", "Social media comments", "The adviser's own website only"],
      correct: 1, explanation: "BrokerCheck (FINRA) and the SEC's Investment Adviser Public Disclosure site list registered professionals and their history." },
    { id: "m7-rs-5", topic: "rules-scams",
      stem: "Someone you met online offers to trade your account for you on a new platform with 'guaranteed 15% monthly returns.' The best response is:",
      options: ["Deposit a small amount to test it", "Walk away. Guaranteed high returns are a hallmark of fraud", "Give them your login", "Deposit more for bigger returns"],
      correct: 1, explanation: "No legitimate professional guarantees returns, especially returns like that. It's very likely a scam." },

    // ── Path forward ──
    { id: "m7-pf-1", topic: "path-forward",
      stem: "What's the main reason to trade small real-money size after paper trading?",
      options: ["Paper trading is illegal long-term", "Real money brings real emotions that paper can't simulate", "Small size has better fills", "It's required by brokers"],
      correct: 1, explanation: "Fear and greed show up with real money. Small size lets you learn to handle them cheaply." },
    { id: "m7-pf-2", topic: "path-forward",
      stem: "Which money should be used for trading?",
      options: ["Emergency savings", "Money you can afford to lose without affecting bills or savings", "Borrowed money", "Retirement funds"],
      correct: 1, explanation: "Only risk capital. Never money needed for living expenses, debt payments, or emergencies." },
    { id: "m7-pf-3", topic: "path-forward",
      stem: "Roughly how many paper trades should you log, following your plan consistently, before going live?",
      options: ["1–2", "5", "30–50", "1,000"],
      correct: 2, explanation: "30–50 rule-following trades give a meaningful early read on both the strategy and your discipline." },
    { id: "m7-pf-4", topic: "path-forward",
      stem: "What's a realistic expectation for a new trader's first year?",
      options: ["Quitting your job within 3 months", "A learning period: survive, build skills, and keep losses small", "Doubling the account monthly", "No losing trades"],
      correct: 1, explanation: "Most successful traders describe a multi-year learning curve. Year one is about building skill and keeping losses small." },
    { id: "m7-pf-5", topic: "path-forward",
      stem: "What's a commonly recommended order for learning styles?",
      options: ["Options first, then stocks", "Swing trading first, adding day trading later if time and capital allow", "Day trading with max margin first", "Penny stocks first"],
      correct: 1, explanation: "Swing trading's slower pace builds the foundation; day trading applies the same skills faster." },
    { id: "m7-tp-6", topic: "trading-plan",
      stem: "In the SMB Capital 'playbook' approach, what goes on each page?",
      options: ["Random stock tips", "One setup's rules, context, entry/exit, typical results, and your best real examples", "Your daily P/L only", "Broker fees"],
      correct: 1, explanation: "A playbook documents each setup you trade with real examples, so you only take trades that match a page." },
    { id: "m7-jr-6", topic: "journaling",
      stem: "Your journal shows your trades often reach +3R (MFE) but you usually exit at +1.5R. What does this suggest?",
      options: ["Your stops are too tight", "You may be exiting winners too early", "Your entries are late", "Nothing"],
      correct: 1, explanation: "High MFE vs. small realized gains means profit is being left on the table. Consider partials and trailing exits." },
    { id: "m7-pf-6", topic: "path-forward",
      stem: "You keep adjusting your setup's rules until it would have won on almost every past chart. What's the risk?",
      options: ["None; it's now perfect", "Overfitting: the rules fit the past but likely won't work going forward", "Your broker will reject it", "It makes paper trading unnecessary"],
      correct: 1, explanation: "Rules tuned to fit history usually fail on new data. Write rules first, then test them on every example, winners and losers." }
  ]
});
