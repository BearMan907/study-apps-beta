// Trading Academy — Module 1: Market Fundamentals
// Structure: topics[].content = markdown string | questions[] with topic: "topic-id", correct = index 0-3

window.TA_MODULES = window.TA_MODULES || [];
window.TA_MODULES.push({
  id: "market-fundamentals",
  number: 1,
  title: "Market Fundamentals",
  subtitle: "How markets, orders, and brokers actually work, before you place a single trade",

  topics: [

    // ─────────────────────────────────────────────────────────────
    // TOPIC 1 — How the Market Works
    // ─────────────────────────────────────────────────────────────
    {
      id: "how-markets-work",
      title: "How the Stock Market Actually Works",
      content: `## What You're Actually Buying

A share of stock is a tiny slice of ownership in a company. When you trade, you're not buying from the company. You're buying from **another trader** who wants out, through an exchange like the NYSE or Nasdaq.

That one fact explains almost everything about price movement: **price moves because buyers and sellers disagree, and one side is more urgent than the other.**

- More urgent buyers than sellers → buyers must pay up → price rises
- More urgent sellers than buyers → sellers must accept less → price falls

Price doesn't move because a stock is "good" or "bad." It moves because of **order flow**, the actual buying and selling happening right now.

## Who's on the Other Side of Your Trade?

| Participant | What they do | Why it matters to you |
|---|---|---|
| **Retail traders** | Individuals like you trading their own money | Small size; often emotional, often late to moves |
| **Institutions** | Mutual funds, pension funds, hedge funds | Huge size. Their buying and selling creates the big trends you want to ride |
| **Market makers** | Firms quoting both a buy and sell price at all times | Provide liquidity; earn the spread |
| **Algorithms / HFT** | Computer programs trading in microseconds | Dominate volume; you will never beat them on speed |

> [!key] The core idea
> As a swing or day trader, your edge is **not** speed and it's **not** secret information. Your edge is spotting where big money is moving, joining it with a defined risk, and getting out when you're wrong.

## Stocks vs. ETFs

- **Individual stocks** (e.g., AAPL, TSLA, NVDA) can move a lot on company news: earnings, product launches, lawsuits.
- **ETFs** (e.g., SPY, QQQ) hold baskets of stocks. They move more smoothly and are extremely liquid. Many traders learn on SPY or QQQ first because there's no single-company surprise risk.

## Market Cap and Float

**Market cap** = share price × total shares. It tells you company size:

| Category | Rough market cap | Trading behavior |
|---|---|---|
| Large-cap | $10B+ | Liquid, steadier, tight spreads |
| Mid-cap | $2B–$10B | More movement, still tradable |
| Small-cap | $300M–$2B | Can move big; spreads widen |
| Micro/penny | Under $300M | Wild swings, thin liquidity, manipulation risk |

**Float** is the number of shares actually available to trade. A stock with a tiny float and big news can double in an hour, and give it all back just as fast.

> [!warn] Beginner trap
> Low-priced, low-float "penny stocks" look like cheap lottery tickets. In reality they have wide spreads, can halt trading suddenly, and are where most pump-and-dump schemes happen. Learn on liquid names first.`
    },

    // ─────────────────────────────────────────────────────────────
    // TOPIC 2 — Bid, Ask, Spread, Liquidity
    // ─────────────────────────────────────────────────────────────
    {
      id: "bid-ask-spread",
      title: "Bid, Ask, Spread & Liquidity",
      content: `## The Two Prices Every Stock Has

At any moment, a stock doesn't have one price. It has two:

- **Bid**: the highest price someone is willing to **pay** right now
- **Ask** (also called the offer): the lowest price someone is willing to **sell** for right now

The gap between them is the **spread**.

<div class="figure">
<svg viewBox="0 0 520 170" role="img" aria-label="Bid and ask diagram">
  <line x1="40" y1="90" x2="480" y2="90" stroke="var(--line)" stroke-width="2"/>
  <rect x="150" y="60" width="220" height="60" rx="8" fill="var(--panel)" stroke="var(--gold)" stroke-dasharray="5 4"/>
  <text x="260" y="95" text-anchor="middle" fill="var(--gold)" font-size="15" font-weight="700">Spread = $0.05</text>
  <circle cx="150" cy="90" r="9" fill="var(--green)"/>
  <circle cx="370" cy="90" r="9" fill="var(--red)"/>
  <text x="150" y="40" text-anchor="middle" fill="var(--green)" font-size="15" font-weight="700">BID $50.00</text>
  <text x="150" y="150" text-anchor="middle" fill="var(--muted)" font-size="13">Buyers waiting here</text>
  <text x="370" y="40" text-anchor="middle" fill="var(--red)" font-size="15" font-weight="700">ASK $50.05</text>
  <text x="370" y="150" text-anchor="middle" fill="var(--muted)" font-size="13">Sellers waiting here</text>
</svg>
<div class="cap">Buy at market → you pay the ask. Sell at market → you get the bid. You lose the spread on every round trip.</div>
</div>

## Why the Spread Is a Real Cost

Say you buy 100 shares at the ask ($50.05) and instantly sell at the bid ($50.00). The price didn't move, and you're already down **$5**. That's the spread.

| Stock type | Typical spread | Cost on 100 shares |
|---|---|---|
| SPY, AAPL (very liquid) | $0.01 | $1 |
| Mid-cap stock | $0.03–$0.10 | $3–$10 |
| Thin small-cap | $0.20–$1.00+ | $20–$100+ |

For a swing trader aiming to make $3 per share, a 2-cent spread is nothing. For a day trader aiming for 20 cents, a 10-cent spread is half the profit.

## Liquidity: Can You Get In and Out?

**Liquidity** is how easily you can trade without moving the price. Signs of a liquid stock:

- High average daily **volume** (a common minimum for day traders: 1 million+ shares/day)
- Tight spread (a penny or two)
- Lots of shares sitting at each price in the order book

Illiquid stocks cause **slippage**: you click "sell" at $10.00 and get filled at $9.85 because there weren't enough buyers at $10.

> [!tip] Rule of thumb
> Before trading any stock, check two things: average volume and the current spread. If either looks thin, pass. There are thousands of other stocks.

## Level 2 (A Quick Preview)

**Level 2** shows every bid and ask waiting at each price, not just the best ones. Day traders use it to see where large buyers and sellers are stacked up. We'll cover it properly in Module 5.`
    },

    // ─────────────────────────────────────────────────────────────
    // TOPIC 3 — Order Types
    // ─────────────────────────────────────────────────────────────
    {
      id: "order-types",
      title: "Order Types: Market, Limit, Stop & More",
      content: `## Why Order Types Matter

Picking the wrong order type is one of the fastest ways beginners lose money. Each type trades off between two things: **getting filled** and **getting your price**. You can't guarantee both.

## The Core Order Types

| Order | What it does | Guarantees | Risk |
|---|---|---|---|
| **Market** | Buy/sell now at best available price | Fill | Bad price in fast or thin markets (slippage) |
| **Limit** | Buy at or below / sell at or above your price | Price | May never fill |
| **Stop (stop-market)** | Becomes a market order when price hits your stop | Fill (once triggered) | Can fill well past your stop on a gap |
| **Stop-limit** | Becomes a limit order when price hits your stop | Price | May not fill at all if price blows through |
| **Trailing stop** | Stop that follows price up (long) by $ or % | Fill (once triggered) | Can get shaken out by normal wiggles |

## Real Examples

**Market order:** Stock is $50.00 bid / $50.05 ask. You market-buy 100 shares → you pay about $50.05. In a calm, liquid stock that's fine. In a stock spiking on news, you might pay $50.40.

**Limit order:** You place a limit buy at $49.50. You'll only get shares at $49.50 or cheaper. If the stock never drops there, you never get in.

**Stop-loss (stop order):** You bought at $50 and place a stop at $48. If price trades at $48, your stop becomes a market sell. Usually you get out near $48. But if bad news hits overnight and the stock opens at $44, you get out near $44, not $48.

**Stop-limit:** Stop $48, limit $47.80. If price drops to $48, a limit sell at $47.80 goes in. If the stock gaps to $44, **nothing fills**, and you're still holding a falling stock.

> [!warn] Stop-limit trap
> For protective stops, most traders use regular stop (market) orders. A stop-limit can leave you stuck in a losing position exactly when you most need out.

## Time in Force

| Setting | Meaning |
|---|---|
| **DAY** | Order expires at today's close if not filled |
| **GTC** | Good 'til canceled. Stays active for days or weeks (brokers often cap at 60–90 days) |
| **Extended hours** | Allows the order to fill in premarket/after-hours (often limit orders only) |

Swing traders often leave GTC stop-losses on overnight positions. Day traders usually use DAY orders because everything closes by the end of the day.

## Bracket Orders: Plan the Whole Trade at Once

A **bracket order** sends your entry along with both a stop-loss and a profit target. When one exit fills, the other cancels automatically (OCO, one-cancels-other).

Example: Buy 100 @ $50 → Stop @ $48 → Target @ $56. You've defined your risk ($2/share) and reward ($6/share) **before** emotions get involved.

> [!key] Habit to build now
> Never enter a trade without knowing exactly where your stop goes. Placing a bracket order forces you to decide that up front.`
    },

    // ─────────────────────────────────────────────────────────────
    // TOPIC 4 — Market Hours & Sessions
    // ─────────────────────────────────────────────────────────────
    {
      id: "market-hours",
      title: "Market Hours, Sessions & Gaps",
      content: `## The Trading Day (U.S. Stocks, Eastern Time)

| Session | Time (ET) | Character |
|---|---|---|
| **Premarket** | ~4:00 – 9:30 a.m. | Thin volume, wide spreads, reacting to overnight news |
| **The Open** | 9:30 – 10:30 a.m. | Highest volume and volatility of the day. Big opportunity, big danger |
| **Midday** | ~11:30 a.m. – 2:00 p.m. | Lunch lull. Volume dries up, choppy price action |
| **Power Hour** | 3:00 – 4:00 p.m. | Volume returns as funds position before the close |
| **After-hours** | 4:00 – 8:00 p.m. | Earnings reactions, thin liquidity |

<div class="figure">
<svg viewBox="0 0 560 190" role="img" aria-label="Intraday volume U-shape">
  <text x="20" y="20" fill="var(--muted)" font-size="12">Typical volume through the day</text>
  <g fill="var(--accent)">
    <rect x="40"  y="40"  width="34" height="120" rx="3"/>
    <rect x="80"  y="75"  width="34" height="85" rx="3"/>
    <rect x="120" y="105" width="34" height="55" rx="3"/>
    <rect x="160" y="125" width="34" height="35" rx="3"/>
    <rect x="200" y="135" width="34" height="25" rx="3"/>
    <rect x="240" y="138" width="34" height="22" rx="3"/>
    <rect x="280" y="135" width="34" height="25" rx="3"/>
    <rect x="320" y="128" width="34" height="32" rx="3"/>
    <rect x="360" y="115" width="34" height="45" rx="3"/>
    <rect x="400" y="95"  width="34" height="65" rx="3"/>
    <rect x="440" y="55"  width="34" height="105" rx="3"/>
  </g>
  <line x1="36" y1="160" x2="480" y2="160" stroke="var(--line)"/>
  <text x="57"  y="178" text-anchor="middle" fill="var(--muted)" font-size="12">9:30</text>
  <text x="257" y="178" text-anchor="middle" fill="var(--muted)" font-size="12">12:30</text>
  <text x="457" y="178" text-anchor="middle" fill="var(--muted)" font-size="12">3:30</text>
  <text x="500" y="65" fill="var(--gold)" font-size="12">Close</text>
  <text x="80" y="35" fill="var(--gold)" font-size="12">Open</text>
</svg>
<div class="cap">The volume "U-shape": heavy at the open and close, quiet at midday.</div>
</div>

## Why This Matters for Each Style

- **Day traders** do most of their work in the first 60–90 minutes, when there's real volume and movement. Many experienced day traders stop trading by 11:30 a.m.
- **Swing traders** often make decisions near the close (or after it) on daily charts, then place orders for the next day. You don't need to watch the screen all day.

## Gaps

A **gap** happens when a stock opens well above or below yesterday's close because news came out while the market was closed.

- **Gap up**: opens higher (good earnings, upgrade, positive news)
- **Gap down**: opens lower (bad earnings, downgrade, lawsuit)

Gaps are the biggest risk for swing traders, because your stop-loss can't protect you from a gap. If you're long at $50 with a stop at $48 and the stock opens at $43, you get out around $43.

> [!warn] Earnings are the #1 gap risk
> Know when every stock you hold reports earnings. Many swing traders simply exit before earnings rather than gamble on the gap.

## Market Holidays and Half-Days

U.S. markets close for major holidays (New Year's, MLK Day, Presidents' Day, Good Friday, Memorial Day, Juneteenth, July 4th, Labor Day, Thanksgiving, Christmas), and close early (1:00 p.m.) on some days around holidays. Volume is usually light around these dates.`
    },

    // ─────────────────────────────────────────────────────────────
    // TOPIC 5 — Brokers, Accounts, Margin
    // ─────────────────────────────────────────────────────────────
    {
      id: "brokers-accounts",
      title: "Brokers, Accounts, Margin & Shorting",
      content: `## Cash Account vs. Margin Account

| | Cash account | Margin account |
|---|---|---|
| Borrowing | None. You trade only your own settled cash | Broker lends you money (often up to 2× overnight, up to 4× intraday for PDT accounts) |
| Short selling | Not allowed | Allowed |
| Pattern Day Trader rule | Doesn't apply | Applies |
| Main limitation | Must wait for cash to **settle** before reusing it | Losses can exceed what you put in |

## Settlement (T+1)

When you sell a stock, the cash isn't officially yours until the trade **settles**, which in the U.S. is **one business day later (T+1)**. In a cash account, if you buy with unsettled money and sell before it settles, you can get a "good faith violation." Rack up several and the broker restricts your account.

## The Pattern Day Trader (PDT) Rule

Under FINRA rules, you're flagged as a **Pattern Day Trader** if you make **4 or more day trades within 5 business days** in a **margin** account. PDT accounts have been required to keep **at least $25,000** in equity. Drop below that and you can't day trade until you top it back up.

> [!warn] Check current rules
> FINRA has proposed changes to how PDT margin requirements work. Always confirm the current rule with your broker before you plan a day-trading strategy around it.

Ways traders under $25K work with the rule:
- Trade in a **cash account** (no PDT limit, but you must wait for settlement)
- Limit yourself to **3 day trades per rolling 5 days**
- Focus on **swing trading**, since holding overnight isn't a day trade

## Margin: Leverage Cuts Both Ways

Margin lets you control more stock than your cash covers. With 2× margin, a 10% move becomes a 20% gain **or a 20% loss** on your money. If your equity falls too far, you get a **margin call**: deposit more cash or the broker sells your positions for you, often at the worst time.

## Short Selling

**Short selling** means borrowing shares, selling them now, and buying them back later (hopefully cheaper).

- Sell short 100 shares at $50 → buy back at $45 → **profit $500**
- Sell short 100 shares at $50 → stock rips to $70 → **loss $2,000**

A stock can only fall to $0, but it can rise without limit. That's why shorting has **theoretically unlimited risk**. You'll also pay borrow fees, and hard-to-borrow stocks can be expensive or unavailable.

## Choosing a Broker

What matters for active traders:
- **Execution quality and reliability.** Platforms that freeze during volatile opens are dangerous.
- **Charting and order types.** You'll want bracket orders and trailing stops.
- **Fees.** Most U.S. brokers are commission-free on stocks. Many earn money through **payment for order flow** instead.
- **Paper trading.** A simulated account to practice with fake money. Use it.

> [!tip] Start in paper trading
> Run your strategy in a paper account for at least a few weeks before risking real money. If it doesn't work with fake money, it won't work with real money.`
    },

    // ─────────────────────────────────────────────────────────────
    // TOPIC 6 — Trading Styles
    // ─────────────────────────────────────────────────────────────
    {
      id: "trading-styles",
      title: "Swing vs. Day Trading: Choosing Your Style",
      content: `## The Main Styles

| Style | Holding time | Charts used | Screen time | Trades per week |
|---|---|---|---|---|
| **Scalping** | Seconds–minutes | 1-min, tick | All session | Dozens–hundreds |
| **Day trading** | Minutes–hours | 1, 5, 15-min | First 1–3 hours daily | 5–30 |
| **Swing trading** | 2 days–few weeks | Daily, 4-hour | 30–60 min/day | 1–5 |
| **Position trading** | Weeks–months | Daily, weekly | A few hours/week | A few per month |

## Swing Trading: Pros and Cons

**Pros**
- Fits around a full-time job. Analysis can be done evenings or weekends
- Bigger moves per trade, so spreads and commissions matter less
- No PDT problem, since overnight holds aren't day trades
- Less stress, fewer decisions, more time to think

**Cons**
- **Overnight risk**: gaps from news can jump past your stop
- Need patience. Trades can take days or weeks to play out
- Capital is tied up longer

## Day Trading: Pros and Cons

**Pros**
- No overnight risk. Flat by the close every day
- Many opportunities and fast feedback
- Can profit in quiet or choppy weeks if skilled

**Cons**
- Requires focused screen time during market hours, especially the open
- PDT rule in margin accounts (historically $25K minimum)
- Costs (spread, slippage) matter much more
- Emotionally intense; easy to overtrade

> [!warn] The honest statistics
> Academic studies of day traders (for example, large studies of retail day traders in Brazil and Taiwan) consistently find that the **large majority lose money**, and only a small fraction earn steady profits over time. That isn't meant to scare you off. It means discipline, risk management, and treating this like a skill to train are non-negotiable.

## Which Should You Start With?

Most educators suggest beginners start with **swing trading**:
1. Slower pace means you have time to think through each decision
2. It works around a job
3. Daily charts filter out a lot of intraday noise
4. Mistakes are fewer and easier to learn from

Day trading skills build on the same foundation (charts, setups, risk) but at a faster speed. This course covers swing trading first (Module 4), then day trading (Module 5).

> [!key] Trading is a skill, not a lottery
> Think of it like training for a sport: learn the fundamentals, practice in a simulator (paper trading), start with small size, keep a journal, and review your performance. You'd never put a client on a max-effort lift on day one, and the same goes for your trading account.`
    }
  ],

  questions: [

    // ── How markets work ──
    { id: "m1-hm-1", topic: "how-markets-work",
      stem: "When you buy shares of a stock through your broker, who are you usually buying them from?",
      options: ["The company that issued the stock", "Another market participant who is selling", "The SEC", "Your broker's own inventory, always"],
      correct: 1, explanation: "Most trading happens in the secondary market. You're buying from another participant (another trader, a fund, or a market maker), not from the company." },
    { id: "m1-hm-2", topic: "how-markets-work",
      stem: "What most directly causes a stock's price to rise in the short term?",
      options: ["The company is well-managed", "More urgent buying pressure than selling pressure", "The stock is cheap compared to others", "A low P/E ratio"],
      correct: 1, explanation: "Short-term price is driven by order flow. When buyers are more aggressive than sellers, they have to pay higher prices to get filled." },
    { id: "m1-hm-3", topic: "how-markets-work",
      stem: "Which group's buying and selling typically creates the large, sustained trends traders try to ride?",
      options: ["Retail traders", "Institutions like mutual funds and pension funds", "Financial news hosts", "The exchange itself"],
      correct: 1, explanation: "Institutions trade enormous size and often build positions over days or weeks. That steady demand or supply creates trends." },
    { id: "m1-hm-4", topic: "how-markets-work",
      stem: "A company's share price is $40 and it has 500 million shares outstanding. What is its market cap?",
      options: ["$2 billion", "$20 billion", "$12.5 million", "$540 million"],
      correct: 1, explanation: "Market cap = price × shares outstanding = $40 × 500,000,000 = $20 billion, which makes it a large-cap stock." },
    { id: "m1-hm-5", topic: "how-markets-work",
      stem: "Why are low-float penny stocks especially risky for beginners?",
      options: ["They can't be traded on any exchange", "They have wide spreads, thin liquidity, and violent swings", "They pay no dividends", "They are only available after hours"],
      correct: 1, explanation: "Low float + low price usually means thin liquidity, wide spreads, sudden halts, and manipulation risk. Price can explode up and crash just as quickly." },
    { id: "m1-hm-6", topic: "how-markets-work",
      stem: "Why do many new traders practice on ETFs like SPY or QQQ?",
      options: ["They never go down", "They're extremely liquid and avoid single-company news shocks", "They are commission-free by law", "They aren't subject to taxes"],
      correct: 1, explanation: "ETFs are baskets of stocks. They're highly liquid with penny spreads and don't carry the risk of one company's surprise earnings or lawsuit." },
    { id: "m1-hm-7", topic: "how-markets-work",
      stem: "What is a realistic edge for a retail swing or day trader?",
      options: ["Being faster than high-frequency algorithms", "Having insider information", "Identifying where larger money is moving and joining with defined risk", "Trading only penny stocks"],
      correct: 2, explanation: "You can't beat algorithms on speed, and insider trading is illegal. The edge is reading supply and demand on the chart, aligning with it, and managing risk." },

    // ── Bid/ask/spread ──
    { id: "m1-ba-1", topic: "bid-ask-spread",
      stem: "A stock is quoted $25.10 bid / $25.14 ask. If you place a market BUY order, about what price will you pay?",
      options: ["$25.10", "$25.12", "$25.14", "$25.00"],
      correct: 2, explanation: "A market buy takes the best available offer, which is the ask ($25.14). Market sells hit the bid." },
    { id: "m1-ba-2", topic: "bid-ask-spread",
      stem: "In the quote $25.10 bid / $25.14 ask, what is the spread?",
      options: ["$0.04", "$0.14", "$25.12", "$0.10"],
      correct: 0, explanation: "Spread = ask − bid = $25.14 − $25.10 = $0.04." },
    { id: "m1-ba-3", topic: "bid-ask-spread",
      stem: "You buy 200 shares at the ask and immediately sell at the bid. The spread is $0.05 and price didn't move. What's your result (ignoring commissions)?",
      options: ["Break even", "−$5", "−$10", "+$10"],
      correct: 2, explanation: "You lose the spread on each share: 200 × $0.05 = $10. That's why the spread is a real cost, especially for frequent day traders." },
    { id: "m1-ba-4", topic: "bid-ask-spread",
      stem: "Which of these is the BEST sign that a stock is liquid?",
      options: ["High share price", "Penny-wide spread and millions of shares traded daily", "It's in the news a lot", "It recently IPO'd"],
      correct: 1, explanation: "Liquidity shows up as tight spreads and high volume. Price level and news coverage don't tell you whether you can get in and out cleanly." },
    { id: "m1-ba-5", topic: "bid-ask-spread",
      stem: "You click 'sell at market' expecting $10.00 and get filled at $9.86. This difference is called:",
      options: ["Commission", "Slippage", "Margin", "Dividend"],
      correct: 1, explanation: "Slippage is the gap between your expected price and your actual fill. It's common in thin or fast-moving stocks." },
    { id: "m1-ba-6", topic: "bid-ask-spread",
      stem: "Why does a $0.10 spread matter more to a day trader than to a swing trader?",
      options: ["Day traders pay higher taxes", "Day traders target smaller per-share moves, so the spread is a bigger % of the profit", "Swing traders never pay the spread", "Spreads only exist intraday"],
      correct: 1, explanation: "If you're aiming for $0.25 a share, a $0.10 spread eats 40% of it. A swing trader aiming for $3 barely notices it." },
    { id: "m1-ba-7", topic: "bid-ask-spread",
      stem: "Which firms continuously quote both a bid and an ask, earning the spread?",
      options: ["Market makers", "Credit rating agencies", "Clearing houses", "Index providers"],
      correct: 0, explanation: "Market makers stand ready to buy and sell, providing liquidity and earning the difference between their bid and ask." },

    // ── Order types ──
    { id: "m1-ot-1", topic: "order-types",
      stem: "Which order type guarantees you'll get filled but NOT the price?",
      options: ["Limit order", "Stop-limit order", "Market order", "GTC limit order"],
      correct: 2, explanation: "A market order executes immediately at the best available price, so you're guaranteed a fill but not a specific price." },
    { id: "m1-ot-2", topic: "order-types",
      stem: "You want to buy a stock currently at $52, but only if you can get it at $50 or less. Which order fits?",
      options: ["Market buy", "Limit buy at $50", "Stop buy at $50", "Trailing stop"],
      correct: 1, explanation: "A limit buy at $50 will only fill at $50 or better (lower). If the price never comes down, it won't fill." },
    { id: "m1-ot-3", topic: "order-types",
      stem: "You're long at $50 with a regular stop (stop-market) at $48. Bad news hits overnight and the stock opens at $43. What most likely happens?",
      options: ["You're filled at exactly $48", "Your order is canceled", "You're filled near $43", "You're filled at $50"],
      correct: 2, explanation: "Once triggered, a stop becomes a market order and fills at the next available price. On a gap, that's near the open ($43), not your stop price." },
    { id: "m1-ot-4", topic: "order-types",
      stem: "Same scenario, but you used a stop-limit with stop $48 / limit $47.80. The stock opens at $43. What happens?",
      options: ["Filled at $47.80", "Filled at $43", "Not filled, and you're still holding the stock", "Filled at $48"],
      correct: 2, explanation: "The limit sell at $47.80 can't fill when price is at $43. You stay in a losing position, which is why stop-limits are risky as protective stops." },
    { id: "m1-ot-5", topic: "order-types",
      stem: "What does a trailing stop do?",
      options: ["Stays at a fixed price forever", "Follows price in your favor by a set amount or %, but never moves against you", "Buys more shares as price drops", "Only works after hours"],
      correct: 1, explanation: "A trailing stop ratchets up as a long position rises (or down for a short), locking in gains, and stays put when price moves against you." },
    { id: "m1-ot-6", topic: "order-types",
      stem: "A bracket order includes:",
      options: ["Two entry orders at different prices", "An entry plus a stop-loss and profit target, where one exit cancels the other", "A market order and a dividend reinvestment", "Only a stop-loss"],
      correct: 1, explanation: "Bracket = entry + stop + target. When either exit fills, the other cancels (OCO). It forces you to plan risk and reward up front." },
    { id: "m1-ot-7", topic: "order-types",
      stem: "A day trader wants their orders to expire automatically at today's close. Which time-in-force should they use?",
      options: ["GTC", "DAY", "Extended hours", "Fill-or-kill"],
      correct: 1, explanation: "DAY orders expire at the end of the session if not filled. GTC stays active across multiple days." },
    { id: "m1-ot-8", topic: "order-types",
      stem: "Which is the most important thing to know BEFORE entering any trade?",
      options: ["What a news host thinks", "Where your stop-loss goes", "Yesterday's closing price of the Dow", "How many followers the stock has on social media"],
      correct: 1, explanation: "Your stop defines your risk and your position size. Without it, you don't actually have a trade plan." },

    // ── Market hours ──
    { id: "m1-mh-1", topic: "market-hours",
      stem: "What are regular U.S. stock market hours (Eastern Time)?",
      options: ["8:00 a.m. – 5:00 p.m.", "9:30 a.m. – 4:00 p.m.", "9:00 a.m. – 3:00 p.m.", "24 hours"],
      correct: 1, explanation: "The regular session runs 9:30 a.m. to 4:00 p.m. ET. Premarket and after-hours sessions exist outside of that." },
    { id: "m1-mh-2", topic: "market-hours",
      stem: "Which part of the trading day usually has the highest volume and volatility?",
      options: ["The open (9:30–10:30 a.m. ET)", "Midday (12:00–1:00 p.m. ET)", "After-hours", "Premarket at 5:00 a.m."],
      correct: 0, explanation: "The first hour concentrates overnight news, orders, and institutional activity. It's where most day trading opportunity (and danger) is." },
    { id: "m1-mh-3", topic: "market-hours",
      stem: "Why do many day traders avoid trading midday (roughly 11:30 a.m. – 2:00 p.m. ET)?",
      options: ["The market is closed", "Volume dries up and price action gets choppy", "Spreads are illegal during lunch", "Prices can't change"],
      correct: 1, explanation: "The lunch lull has low volume and directionless chop, which leads to fake breakouts and wasted trades." },
    { id: "m1-mh-4", topic: "market-hours",
      stem: "What's typically true of premarket and after-hours trading?",
      options: ["Tighter spreads than regular hours", "Thinner volume and wider spreads", "Prices are fixed", "Only institutions may trade"],
      correct: 1, explanation: "Extended hours have far fewer participants, so spreads widen and price can jump around on small orders." },
    { id: "m1-mh-5", topic: "market-hours",
      stem: "A stock closed at $80 and opens the next day at $72 after an earnings miss. This is a:",
      options: ["Gap down", "Gap up", "Trailing stop", "Split"],
      correct: 0, explanation: "Opening significantly below the prior close leaves an empty space on the chart, called a gap down." },
    { id: "m1-mh-6", topic: "market-hours",
      stem: "What is the single most common scheduled cause of large overnight gaps in individual stocks?",
      options: ["Market holidays", "Earnings reports", "Daylight saving time", "Option expiration"],
      correct: 1, explanation: "Earnings are released outside regular hours and frequently cause large gaps. Swing traders should always know earnings dates for stocks they hold." },

    // ── Brokers & accounts ──
    { id: "m1-ba2-1", topic: "brokers-accounts",
      stem: "Under the PDT rule, what triggers 'pattern day trader' status?",
      options: ["Any single day trade", "4+ day trades within 5 business days in a margin account", "Holding more than 10 stocks", "Trading in premarket"],
      correct: 1, explanation: "FINRA flags margin accounts making 4 or more day trades within 5 rolling business days (with day trades making up more than 6% of total trades)." },
    { id: "m1-ba2-2", topic: "brokers-accounts",
      stem: "What minimum equity has historically been required to keep day trading as a pattern day trader?",
      options: ["$2,000", "$10,000", "$25,000", "$100,000"],
      correct: 2, explanation: "PDT accounts have been required to keep at least $25,000 in equity. FINRA has proposed changes, so always confirm the current rule with your broker." },
    { id: "m1-ba2-3", topic: "brokers-accounts",
      stem: "U.S. stock trades settle on what schedule?",
      options: ["Instantly", "T+1 (one business day)", "T+3", "One week"],
      correct: 1, explanation: "Since May 2024, U.S. equities settle T+1, one business day after the trade." },
    { id: "m1-ba2-4", topic: "brokers-accounts",
      stem: "Which is TRUE about a cash account?",
      options: ["You can short sell", "The PDT rule applies", "You can only trade with settled funds", "You can borrow 4× intraday"],
      correct: 2, explanation: "Cash accounts don't allow borrowing or shorting, and you must use settled cash. The upside is that the PDT rule doesn't apply." },
    { id: "m1-ba2-5", topic: "brokers-accounts",
      stem: "You short 100 shares at $30. The stock rises to $42 and you cover. What's your result?",
      options: ["+$1,200", "−$1,200", "−$4,200", "+$300"],
      correct: 1, explanation: "Short sellers lose when price rises: ($30 − $42) × 100 = −$1,200." },
    { id: "m1-ba2-6", topic: "brokers-accounts",
      stem: "Why is short selling said to have theoretically unlimited risk?",
      options: ["Brokers charge unlimited fees", "A stock can only fall to $0 but can rise without limit", "Shorts can't use stop-losses", "Shorting is illegal"],
      correct: 1, explanation: "Your max gain on a short is the full share price (if it goes to $0), but there's no ceiling on how high a stock can rise." },
    { id: "m1-ba2-7", topic: "brokers-accounts",
      stem: "With 2× margin, your stock position drops 15%. Roughly how much of YOUR equity did you lose?",
      options: ["7.5%", "15%", "30%", "2%"],
      correct: 2, explanation: "Leverage multiplies both gains and losses: 2 × 15% = about 30% of your own money." },
    { id: "m1-ba2-8", topic: "brokers-accounts",
      stem: "How do most 'commission-free' brokers make money from your stock trades?",
      options: ["Charging you hidden taxes", "Payment for order flow from market makers", "Government subsidies", "They don't make money"],
      correct: 1, explanation: "Many brokers route orders to market makers who pay for that flow (PFOF), along with margin interest and interest on cash balances." },

    // ── Trading styles ──
    { id: "m1-ts-1", topic: "trading-styles",
      stem: "Which style typically holds positions from a couple of days to a few weeks?",
      options: ["Scalping", "Day trading", "Swing trading", "High-frequency trading"],
      correct: 2, explanation: "Swing trading aims to capture one 'swing' in price over days to weeks, usually using daily charts." },
    { id: "m1-ts-2", topic: "trading-styles",
      stem: "What is the main risk swing traders face that day traders avoid?",
      options: ["Spread costs", "Overnight gap risk", "The PDT rule", "Needing to watch the open"],
      correct: 1, explanation: "Holding overnight exposes you to news that can gap the stock past your stop. Day traders are flat by the close." },
    { id: "m1-ts-3", topic: "trading-styles",
      stem: "Someone with a full-time job and $8,000 in a margin account wants to start trading. Which style fits best?",
      options: ["Day trading 10 times a week", "Scalping all day", "Swing trading", "Shorting penny stocks"],
      correct: 2, explanation: "Swing trading fits around a job and avoids PDT limits (under $25K they're capped at 3 day trades per 5 days in a margin account)." },
    { id: "m1-ts-4", topic: "trading-styles",
      stem: "What do large academic studies of retail day traders generally find?",
      options: ["Most are consistently profitable", "The large majority lose money over time", "Profits are guaranteed after one year", "Day traders outperform index funds on average"],
      correct: 1, explanation: "Studies (e.g., in Brazil and Taiwan) show most day traders lose money and only a small fraction profit consistently. Risk management and discipline are essential." },
    { id: "m1-ts-5", topic: "trading-styles",
      stem: "Which charts do day traders primarily use?",
      options: ["Weekly and monthly", "1, 5, and 15-minute", "Yearly", "Daily only"],
      correct: 1, explanation: "Day traders work on intraday timeframes like the 1, 5, and 15-minute charts. Swing traders primarily use daily (and 4-hour) charts." },
    { id: "m1-ts-6", topic: "trading-styles",
      stem: "What's the recommended first step before trading a new strategy with real money?",
      options: ["Use maximum margin to learn faster", "Paper trade it for several weeks", "Follow a social media stock pick", "Trade only during premarket"],
      correct: 1, explanation: "Paper trading lets you test the strategy and your execution without risking money. If it doesn't work on paper, it won't work live." }
  ]
});
