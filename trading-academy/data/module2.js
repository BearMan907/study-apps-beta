// Trading Academy — Module 2: Reading Price Charts
// Charts use <div class="figure" data-candles="o h l c, ..."> rendered by drawCandles() in the app

window.TA_MODULES = window.TA_MODULES || [];
window.TA_MODULES.push({
  id: "reading-charts",
  number: 2,
  title: "Reading Price Charts",
  subtitle: "Candlesticks, trend structure, support & resistance, and the patterns traders actually use",

  topics: [

    // ─────────────────────────────────────────────────────────────
    // TOPIC 1 — Candlestick Anatomy
    // ─────────────────────────────────────────────────────────────
    {
      id: "candle-anatomy",
      title: "Candlestick Anatomy & Timeframes",
      content: `## One Candle = One Battle

Each candlestick shows four prices for one period of time, called **OHLC**:

| Part | Meaning |
|---|---|
| **Open** | First price traded in the period |
| **High** | Highest price reached |
| **Low** | Lowest price reached |
| **Close** | Last price traded in the period |

- **Green (bullish) candle**: close is *above* the open. Buyers won the period.
- **Red (bearish) candle**: close is *below* the open. Sellers won the period.
- **Body**: the thick part between open and close.
- **Wicks (shadows)**: the thin lines showing the high and low. They show where price went but **couldn't hold**.

<div class="figure">
<svg viewBox="0 0 520 230" role="img" aria-label="Candle anatomy">
  <line x1="150" y1="20" x2="150" y2="210" stroke="var(--green)" stroke-width="2"/>
  <rect x="125" y="60" width="50" height="100" fill="var(--green)" rx="2"/>
  <text x="190" y="24" fill="var(--muted)" font-size="13">← High</text>
  <text x="190" y="64" fill="var(--text)" font-size="13">← Close</text>
  <text x="190" y="164" fill="var(--text)" font-size="13">← Open</text>
  <text x="190" y="214" fill="var(--muted)" font-size="13">← Low</text>
  <text x="150" y="228" text-anchor="middle" fill="var(--green)" font-size="12" font-weight="700">BULLISH</text>
  <line x1="390" y1="20" x2="390" y2="210" stroke="var(--red)" stroke-width="2"/>
  <rect x="365" y="60" width="50" height="100" fill="var(--red)" rx="2"/>
  <text x="430" y="24" fill="var(--muted)" font-size="13">← High</text>
  <text x="430" y="64" fill="var(--text)" font-size="13">← Open</text>
  <text x="430" y="164" fill="var(--text)" font-size="13">← Close</text>
  <text x="430" y="214" fill="var(--muted)" font-size="13">← Low</text>
  <text x="390" y="228" text-anchor="middle" fill="var(--red)" font-size="12" font-weight="700">BEARISH</text>
</svg>
<div class="cap">Same shape, opposite story: on a green candle the open is at the bottom of the body; on a red candle it's at the top.</div>
</div>

## Reading the Story in a Candle

- **Big body, small wicks**: strong conviction. One side controlled the whole period.
- **Small body, long wicks**: indecision. Both sides fought, nobody won.
- **Long lower wick**: sellers pushed price down, buyers pushed it right back. That's buying pressure (rejection of lower prices).
- **Long upper wick**: buyers pushed up, sellers slammed it back. That's selling pressure (rejection of higher prices).

> [!key] Wicks are rejections
> A wick shows a price that was tested and refused. Long wicks at key levels are some of the most useful clues on a chart.

## Timeframes

The same stock looks completely different depending on the timeframe. Each candle can represent 1 minute, 5 minutes, 1 hour, 1 day, or 1 week.

| Style | Main timeframe | "Big picture" timeframe | Entry timing |
|---|---|---|---|
| Swing trader | Daily | Weekly | Daily or 1-hour |
| Day trader | 5-minute | Daily | 1-minute |

**The higher timeframe wins.** A beautiful 5-minute breakout running straight into major resistance on the daily chart is a low-quality trade. Always check one timeframe up before trading.`
    },

    // ─────────────────────────────────────────────────────────────
    // TOPIC 2 — Candlestick Patterns
    // ─────────────────────────────────────────────────────────────
    {
      id: "candle-patterns",
      title: "Key Candlestick Patterns",
      content: `## Patterns Need Context

A single candle pattern means almost nothing in the middle of nowhere. It means a lot **at a key level** (support, resistance, a moving average) **after a move**. Learn the handful that matter and always ask: *where* did this show up?

## Single-Candle Patterns

| Pattern | Looks like | Meaning | Best location |
|---|---|---|---|
| **Doji** | Open ≈ close, wicks both sides (a cross) | Indecision; momentum stalling | After a strong run |
| **Hammer** | Small body at top, long lower wick (2×+ body) | Sellers rejected; buyers stepping in | At support after a decline |
| **Shooting star** | Small body at bottom, long upper wick | Buyers rejected; sellers stepping in | At resistance after a rally |
| **Marubozu** | Big body, little or no wick | Full control by one side | Breakouts |

<div class="figure" data-candles="24 24.2 22.9 23.1, 23.1 23.3 22.2 22.4, 22.4 22.6 21.5 21.7, 21.7 21.8 20.3 21.6, 21.6 22.5 21.5 22.4, 22.4 23.2 22.3 23.1" data-lines="20.5|Support|accent" data-marks="3|Hammer|gold" data-cap="A hammer at support: sellers drove price through the level, buyers bought it all back. The next candles confirm."></div>

## Two-Candle Patterns

**Bullish engulfing**: a red candle followed by a bigger green candle whose body completely covers ("engulfs") the red body. Buyers overwhelmed sellers.

**Bearish engulfing**: the opposite. A green candle swallowed by a bigger red one.

<div class="figure" data-candles="31 31.2 30.1 30.3, 30.3 30.5 29.4 29.6, 29.6 29.8 29.0 29.2, 29.1 30.6 28.9 30.5, 30.5 31.3 30.3 31.1" data-marks="3|Bullish engulfing|gold" data-cap="The green candle opens below the prior close and closes above the prior open, completely covering it."></div>

**Inside bar**: a candle whose high and low are both inside the prior candle's range. It signals compression. Traders often buy a break of its high or sell a break of its low.

## Confirmation

> [!tip] Wait for the next candle
> A hammer is only a *possible* reversal. Many traders wait for **confirmation**: the next candle trading above the hammer's high. You give up a little price for a lot more reliability.

> [!warn] Don't trade patterns blindly
> Studies of candlestick patterns on their own show weak predictive power. Their value comes from combining them with **location** (key levels), **trend**, and **volume**.`
    },

    // ─────────────────────────────────────────────────────────────
    // TOPIC 3 — Trend Structure
    // ─────────────────────────────────────────────────────────────
    {
      id: "trend-structure",
      title: "Trend Structure: Highs, Lows & Ranges",
      content: `## The Simplest Definition of a Trend

Forget indicators for a moment. A trend is defined by **swing highs and swing lows**:

| Trend | Structure |
|---|---|
| **Uptrend** | Higher highs (HH) and higher lows (HL) |
| **Downtrend** | Lower highs (LH) and lower lows (LL) |
| **Range / sideways** | Roughly equal highs and lows |

<div class="figure" data-candles="10.0 10.7 9.9 10.6, 10.6 11.3 10.5 11.2, 11.2 11.4 10.7 10.8, 10.8 10.9 10.4 10.5, 10.5 11.1 10.4 11.0, 11.0 11.9 10.9 11.8, 11.8 12.5 11.7 12.4, 12.4 12.5 11.9 12.0, 12.0 12.1 11.5 11.6, 11.6 12.3 11.5 12.2, 12.2 13.1 12.1 13.0, 13.0 13.7 12.9 13.6" data-marks="3|HL|green; 8|HL|green" data-lines="12.5|Prior high|muted" data-cap="Uptrend: each pullback (HL) holds above the last one, and each push makes a new high."></div>

## Why Structure Matters

- In an **uptrend**, the high-probability trade is buying **pullbacks** to a higher low, not chasing new highs.
- In a **downtrend**, rallies are usually selling opportunities. Buying a stock making lower lows is "catching a falling knife."
- In a **range**, buy near the bottom, sell near the top, or wait for the breakout.

## How a Trend Ends

An uptrend is "broken" when price makes a **lower low**, falling below the most recent higher low. Often the first sign is a **lower high**: a rally that fails to reach the prior peak.

> [!key] Trade with the trend
> "The trend is your friend" is a cliché because it's true. Most profitable swing setups are pullbacks within an existing trend. Fighting the trend is a lower-probability bet.

## Trendlines

A trendline connects swing lows in an uptrend (or swing highs in a downtrend). It's a visual guide, not a precise wall:
- Draw through at least **2 points**; a 3rd touch makes it more meaningful
- Steeper trendlines break sooner
- A break of a trendline is a *warning*, not automatically a reversal. Confirm with structure (a lower low).

## Multi-Timeframe Alignment

The best trades line up across timeframes. Example for a swing trade:
1. **Weekly**: uptrend (HH/HL)
2. **Daily**: pulling back to a prior higher low or support
3. **Entry**: daily hammer or break of the prior day's high`
    },

    // ─────────────────────────────────────────────────────────────
    // TOPIC 4 — Support & Resistance
    // ─────────────────────────────────────────────────────────────
    {
      id: "support-resistance",
      title: "Support & Resistance",
      content: `## What They Are

- **Support**: a price area where buying has repeatedly stepped in and stopped a decline. It acts like a floor.
- **Resistance**: a price area where selling has repeatedly stepped in and stopped a rally. It acts like a ceiling.

Why do they work? **Memory and orders.** Traders who bought at $20 and watched it bounce will buy there again. Traders who bought at $22 and suffered a drop want to "get out at break-even" when price returns, so they sell there.

<div class="figure" data-candles="20.4 21.4 20.3 21.2, 21.2 21.9 21.0 21.8, 21.8 22.0 21.3 21.4, 21.4 21.5 20.6 20.7, 20.7 20.9 20.1 20.8, 20.8 21.6 20.7 21.5, 21.5 22.05 21.4 21.6, 21.6 21.7 20.9 21.0, 21.0 21.1 20.2 20.6, 20.6 21.5 20.5 21.4, 21.4 22.0 21.3 21.9, 21.9 23.0 21.8 22.9, 22.9 23.4 22.6 23.3" data-lines="22.0|Resistance|red; 20.2|Support|green" data-volume="5,4,4,4,5,4,5,4,5,5,6,12,8" data-cap="A $20–$22 range: three tests of resistance, two of support, then a breakout on a volume spike."></div>

## Finding Good Levels

The strongest levels come from:
1. **Prior swing highs and lows**, especially ones tested multiple times
2. **Big gaps**: the edge of a gap often acts as support or resistance
3. **Round numbers** like $50, $100, $200 (psychological levels)
4. **Prior day's high/low** and **premarket high/low** for day traders
5. **All-time highs**: there's no overhead supply above them, so breakouts can run

> [!tip] Zones, not lines
> Treat support/resistance as a **zone** a few cents to a few percent wide. Price rarely respects an exact penny.

## Role Reversal

When resistance breaks, it often becomes **new support** (and broken support becomes resistance). Traders who missed the breakout buy the retest; shorts who got squeezed cover there.

This "breakout and retest" is one of the cleanest setups for both swing and day traders.

## Breakout vs. Fakeout

| Real breakout | Fakeout |
|---|---|
| Closes beyond the level | Pokes through, closes back inside |
| **Volume expands** (often 1.5–2× average) | Weak volume |
| Follows through the next candle(s) | Reverses quickly, trapping buyers |
| Higher timeframe trend agrees | Against the bigger trend |

> [!key] The more times a level is tested, the weaker it gets
> Each test absorbs some of the orders sitting there. Three or four tests of resistance in a short span often precede a breakout.`
    },

    // ─────────────────────────────────────────────────────────────
    // TOPIC 5 — Chart Patterns
    // ─────────────────────────────────────────────────────────────
    {
      id: "chart-patterns",
      title: "Chart Patterns: Flags, Bases & Reversals",
      content: `## Continuation Patterns (the trend usually resumes)

**Bull flag**: a sharp move up (the "pole") followed by a tight, orderly pullback or sideways drift on **declining volume** (the "flag"). Entry: break above the flag's high. Stop: below the flag's low.

<div class="figure" data-candles="40 40.6 39.8 40.4, 40.4 42.0 40.3 41.9, 41.9 43.6 41.8 43.4, 43.4 44.8 43.2 44.6, 44.6 44.7 43.9 44.1, 44.1 44.3 43.6 43.8, 43.8 44.1 43.4 43.6, 43.6 43.9 43.3 43.7, 43.7 45.2 43.6 45.1, 45.1 46.6 45.0 46.4" data-volume="6,14,16,15,7,6,5,5,15,13" data-lines="44.8|Flag high (entry)|green; 43.3|Flag low (stop)|red" data-cap="Bull flag: strong pole on big volume, quiet pullback on light volume, breakout as volume returns."></div>

**Flat base / consolidation**: price moves sideways in a tight range after an advance. The tighter and quieter the base, the more powerful the breakout tends to be.

**Ascending triangle**: flat resistance on top, rising lows underneath. Buyers are getting more aggressive each pullback. It usually breaks upward.

**Cup and handle**: a rounded "U" base followed by a small pullback (the handle) near the old high. Popularized by investor William O'Neil for swing and position trades.

## Reversal Patterns (the trend may be ending)

**Double top**: two peaks at roughly the same level with a dip between them. It confirms when price breaks below the dip (the "neckline"). Double bottom is the mirror image.

**Head and shoulders**: three peaks, with the middle (head) highest and the two sides (shoulders) lower. It confirms on a break of the neckline connecting the lows. **Inverse head and shoulders** is the bullish version.

## How to Use Patterns

| Pattern element | What you do |
|---|---|
| **Trigger** | The break of the pattern's key level (flag high, neckline) |
| **Stop** | The other side of the pattern (flag low, last swing) |
| **Target** | Next resistance level, or a "measured move" (pole height added to the breakout) |
| **Confirmation** | Volume expanding on the breakout |

> [!warn] Patterns fail, often
> No pattern works every time. Many traders find chart patterns succeed only about 40–60% of the time. That's fine, because **your profit comes from winners being bigger than losers**, which you control with stops and targets. Module 6 covers that.

> [!key] Measured move example
> Pole runs from $40 to $44.80 (+$4.80). Flag breaks out at $44.80. Measured target ≈ $44.80 + $4.80 = **$49.60**.`
    },

    // ─────────────────────────────────────────────────────────────
    // TOPIC 6 — Volume
    // ─────────────────────────────────────────────────────────────
    {
      id: "volume-basics",
      title: "Volume: Confirming the Move",
      content: `## Volume Is the Fuel

Price tells you *what* happened. **Volume** tells you *how many people cared*. A move on heavy volume has real participation, usually institutions, behind it. A move on light volume is suspect.

| Price | Volume | What it usually means |
|---|---|---|
| Up | Rising | Healthy demand. Trend likely to continue |
| Up | Falling | Rally losing steam. Watch for a pullback |
| Down | Rising | Real selling/distribution. Be careful |
| Down | Falling | Orderly pullback. Often healthy within an uptrend |

## Relative Volume (RVOL)

Raw volume numbers mean nothing in isolation. Ten million shares is huge for one stock and tiny for another. Traders compare today's volume to the **average**:

**Relative volume = current volume ÷ average volume for this time of day**

- RVOL of **1.0**: a normal day
- RVOL of **2.0+**: twice the usual activity. Something is happening (news, earnings, a breakout)

Day traders often scan specifically for stocks with high relative volume, because that's where the movement and liquidity are.

## Volume at Breakouts

The single most important volume rule: **breakouts should come with expanding volume.** A breakout above resistance on 2× average volume is far more trustworthy than one on below-average volume.

## Volume in Pullbacks

In a healthy uptrend, **pullbacks happen on lighter volume** than the advances. It means sellers aren't really showing up; buyers are just pausing. Heavy-volume selling during a pullback is a warning that big holders may be exiting.

> [!tip] Climax volume
> An enormous volume spike after a long, extended run (sometimes called a "blow-off top" or "climax") often marks exhaustion, not the start of a new leg. Late buyers pile in just as early buyers sell to them.

> [!key] Summary
> Trend + level + candle tells you *where*. Volume tells you whether to *believe* it.`
    }
  ],

  questions: [

    // ── Candle anatomy ──
    { id: "m2-ca-1", topic: "candle-anatomy",
      stem: "A candle opens at $50, trades up to $53, down to $49, and closes at $52. What color is it and how big is the body?",
      options: ["Green, $2 body", "Red, $2 body", "Green, $4 body", "Red, $3 body"],
      correct: 0, explanation: "Close ($52) above open ($50) means a green candle. The body runs from open to close: $2. The wicks extend to $53 and $49." },
    { id: "m2-ca-2", topic: "candle-anatomy",
      stem: "What does a long lower wick tell you?",
      options: ["Sellers controlled the whole period", "Price went lower but buyers pushed it back up", "The stock is about to be halted", "Volume was very low"],
      correct: 1, explanation: "The wick shows price traded down there but couldn't stay. Buyers rejected those lower prices." },
    { id: "m2-ca-3", topic: "candle-anatomy",
      stem: "In OHLC, what does the 'C' stand for?",
      options: ["Change", "Close", "Candle", "Cost"],
      correct: 1, explanation: "OHLC = Open, High, Low, Close: the four prices each candle represents." },
    { id: "m2-ca-4", topic: "candle-anatomy",
      stem: "A candle with a very small body and long wicks on both sides most likely signals:",
      options: ["Strong buying", "Strong selling", "Indecision", "A stock split"],
      correct: 2, explanation: "Both sides pushed price around, but it closed near where it opened. Neither buyers nor sellers won." },
    { id: "m2-ca-5", topic: "candle-anatomy",
      stem: "What is the main chart timeframe for a typical swing trader?",
      options: ["1-minute", "5-minute", "Daily", "Monthly"],
      correct: 2, explanation: "Swing traders mostly use the daily chart, check the weekly for the big picture, and may time entries on the daily or 1-hour." },
    { id: "m2-ca-6", topic: "candle-anatomy",
      stem: "Your 5-minute chart shows a breakout, but on the daily chart price is right below major resistance. What's the best interpretation?",
      options: ["The 5-minute signal overrides the daily", "The higher timeframe matters more; it's a lower-quality trade", "Timeframes don't affect each other", "Buy double size"],
      correct: 1, explanation: "Higher timeframes carry more weight. A small breakout running into big daily resistance often stalls." },

    // ── Candle patterns ──
    { id: "m2-cp-1", topic: "candle-patterns",
      stem: "A hammer candle is MOST meaningful when it appears:",
      options: ["In the middle of a range", "At support after a decline", "At all-time highs", "During the lunch hour"],
      correct: 1, explanation: "A hammer shows sellers being rejected. That matters most at a support level after a decline, where a reversal makes sense." },
    { id: "m2-cp-2", topic: "candle-patterns",
      stem: "What does a shooting star look like?",
      options: ["Long lower wick, small body near the top", "Long upper wick, small body near the bottom", "Big body, no wicks", "Two candles of the same size"],
      correct: 1, explanation: "A shooting star has a long upper wick and small body near the low. Buyers pushed up, sellers slammed it back down." },
    { id: "m2-cp-3", topic: "candle-patterns",
      stem: "A bullish engulfing pattern is:",
      options: ["A green candle whose body completely covers the prior red candle's body", "Two dojis in a row", "A red candle covering a green candle", "A gap up on low volume"],
      correct: 0, explanation: "In a bullish engulfing, the green body opens below and closes above the prior red body, so buyers overwhelmed sellers." },
    { id: "m2-cp-4", topic: "candle-patterns",
      stem: "What does an 'inside bar' indicate?",
      options: ["A big expansion in range", "Compression: the high and low are inside the prior candle's range", "The stock is halted", "A guaranteed reversal"],
      correct: 1, explanation: "An inside bar is a candle with a range contained inside the prior one. It shows a pause and coiling, and traders often trade the break of its range." },
    { id: "m2-cp-5", topic: "candle-patterns",
      stem: "Why do many traders wait for 'confirmation' after a reversal candle?",
      options: ["It's required by the SEC", "Single candles often fail; the next candle trading through the pattern's high improves reliability", "Confirmation guarantees profit", "Brokers won't accept orders otherwise"],
      correct: 1, explanation: "Waiting for the next candle to break the pattern's high (for a bullish signal) costs a bit of price but filters many false signals." },
    { id: "m2-cp-6", topic: "candle-patterns",
      stem: "Which factor adds the MOST value to a candlestick pattern?",
      options: ["The color scheme of your charts", "Where it forms: at a key level, with the trend, on good volume", "How many people posted it online", "The day of the week"],
      correct: 1, explanation: "Patterns on their own are weak. Location, trend context, and volume are what make them useful." },

    // ── Trend structure ──
    { id: "m2-tr-1", topic: "trend-structure",
      stem: "An uptrend is defined by:",
      options: ["Lower highs and lower lows", "Higher highs and higher lows", "Equal highs and lows", "Any green candle"],
      correct: 1, explanation: "Uptrend = HH + HL. Each peak and each pullback low is higher than the one before." },
    { id: "m2-tr-2", topic: "trend-structure",
      stem: "In an established uptrend, what is generally the higher-probability entry?",
      options: ["Chasing a big green candle at a new high", "Buying a pullback toward a higher low or support", "Shorting every new high", "Buying after a lower low"],
      correct: 1, explanation: "Buying pullbacks lets you enter with the trend at a better price and with a tighter, logical stop below the higher low." },
    { id: "m2-tr-3", topic: "trend-structure",
      stem: "What event 'breaks' an uptrend's structure?",
      options: ["One red candle", "Price making a lower low below the most recent higher low", "A doji", "Low volume on an up day"],
      correct: 1, explanation: "When price falls below the last higher low, the HH/HL sequence is broken. A lower high often warns first." },
    { id: "m2-tr-4", topic: "trend-structure",
      stem: "'Catching a falling knife' refers to:",
      options: ["Buying a stock in a clear downtrend hoping it bottoms", "Shorting at support", "Using a trailing stop", "Selling at resistance"],
      correct: 0, explanation: "Buying a stock that's making lower lows is risky: there's no evidence the decline is over." },
    { id: "m2-tr-5", topic: "trend-structure",
      stem: "How many touches does a trendline need to be considered more meaningful?",
      options: ["1", "At least 2, with a 3rd making it stronger", "Exactly 10", "Touches don't matter"],
      correct: 1, explanation: "Two points draw a line; a third touch that holds confirms other traders are watching it." },
    { id: "m2-tr-6", topic: "trend-structure",
      stem: "A stock makes a rally that fails to reach the prior high. This is called a:",
      options: ["Higher high", "Lower high", "Gap", "Breakout"],
      correct: 1, explanation: "A lower high shows buyers are weakening, often the first warning that an uptrend may be ending." },

    // ── Support/resistance ──
    { id: "m2-sr-1", topic: "support-resistance",
      stem: "Support is best described as:",
      options: ["A price area where buying has repeatedly stopped declines", "The highest price of the year", "A broker's customer service line", "A moving average only"],
      correct: 0, explanation: "Support is a floor where buyers have consistently stepped in." },
    { id: "m2-sr-2", topic: "support-resistance",
      stem: "A stock breaks above $50 resistance, runs to $54, then pulls back to $50 and bounces. What concept is this?",
      options: ["Double top", "Role reversal: old resistance becomes new support", "Fakeout", "Gap fill"],
      correct: 1, explanation: "Broken resistance often becomes support on the retest. This breakout-and-retest is a classic setup." },
    { id: "m2-sr-3", topic: "support-resistance",
      stem: "Which breakout is MOST trustworthy?",
      options: ["Pokes above resistance, closes back below, light volume", "Closes above resistance on about 2× average volume and follows through", "Happens during the lunch lull", "Occurs against the higher-timeframe trend"],
      correct: 1, explanation: "A close beyond the level with expanding volume and follow-through is the signature of a real breakout." },
    { id: "m2-sr-4", topic: "support-resistance",
      stem: "Why should support and resistance be treated as zones instead of exact lines?",
      options: ["Charts are inaccurate", "Price rarely respects an exact penny; orders cluster around an area", "It makes charts look cleaner", "Zones are required by brokers"],
      correct: 1, explanation: "Many traders place orders near (not exactly at) a level, so price reacts within a range." },
    { id: "m2-sr-5", topic: "support-resistance",
      stem: "Why can breakouts to all-time highs run strongly?",
      options: ["There's no overhead supply from trapped buyers wanting to break even", "Brokers lower fees", "Volume is always low", "Stocks can't go down from all-time highs"],
      correct: 0, explanation: "Above all-time highs, nobody is holding a loss waiting to sell at break-even, so there's less resistance." },
    { id: "m2-sr-6", topic: "support-resistance",
      stem: "What generally happens to a resistance level after it's tested many times in a short period?",
      options: ["It gets stronger forever", "It tends to weaken as the sell orders there are absorbed", "It turns into a gap", "Nothing changes"],
      correct: 1, explanation: "Each test eats up supply at that level. Repeated tests often precede a breakout." },
    { id: "m2-sr-7", topic: "support-resistance",
      stem: "Which is a key intraday level especially relevant for day traders?",
      options: ["The 10-year average price", "The prior day's high and low", "The IPO price from 1999", "The 200-week moving average"],
      correct: 1, explanation: "Day traders watch the prior day's high/low and the premarket high/low as key levels for the session." },

    // ── Chart patterns ──
    { id: "m2-pt-1", topic: "chart-patterns",
      stem: "In a textbook bull flag, what should volume do during the 'flag' pullback?",
      options: ["Spike higher", "Decline", "Stay exactly the same", "Drop to zero"],
      correct: 1, explanation: "Volume should dry up during the flag, showing sellers aren't aggressive, then expand on the breakout." },
    { id: "m2-pt-2", topic: "chart-patterns",
      stem: "For a bull flag, where is the logical entry and stop?",
      options: ["Entry at flag low, stop at flag high", "Entry on break above the flag high, stop below the flag low", "Entry anywhere, no stop", "Entry at the pole's start"],
      correct: 1, explanation: "Buy the break of the flag's high; if price falls below the flag's low, the pattern has failed." },
    { id: "m2-pt-3", topic: "chart-patterns",
      stem: "A stock's pole runs from $30 to $36, then flags and breaks out at $36. What is the measured-move target?",
      options: ["$39", "$42", "$36", "$48"],
      correct: 1, explanation: "Pole height = $6. Add it to the breakout point: $36 + $6 = $42." },
    { id: "m2-pt-4", topic: "chart-patterns",
      stem: "Which pattern has flat resistance on top and rising lows underneath?",
      options: ["Descending triangle", "Ascending triangle", "Double top", "Head and shoulders"],
      correct: 1, explanation: "An ascending triangle shows buyers stepping in at higher prices each time while sellers hold a flat ceiling. It usually breaks up." },
    { id: "m2-pt-5", topic: "chart-patterns",
      stem: "When is a double top confirmed?",
      options: ["When the second peak forms", "When price breaks below the low between the two peaks (the neckline)", "When volume increases on the first peak", "Immediately after any two highs"],
      correct: 1, explanation: "Until the neckline breaks, it's just two highs. The break of the middle low confirms the reversal." },
    { id: "m2-pt-6", topic: "chart-patterns",
      stem: "If chart patterns only work around 50% of the time, how can traders still be profitable?",
      options: ["They can't", "By making their winners larger than their losers with stops and targets", "By ignoring stops", "By only trading on Mondays"],
      correct: 1, explanation: "With a 50% win rate, winning 2R and losing 1R is still very profitable. Risk/reward matters as much as accuracy." },

    // ── Volume ──
    { id: "m2-vo-1", topic: "volume-basics",
      stem: "Price is rising while volume is steadily falling. What does this often suggest?",
      options: ["Very strong trend", "The rally may be losing steam", "A guaranteed breakout", "Institutions are buying heavily"],
      correct: 1, explanation: "Rising price on fading volume shows fewer participants pushing it higher. Watch for a pullback." },
    { id: "m2-vo-2", topic: "volume-basics",
      stem: "A stock's average volume by 10:00 a.m. is 500K shares. Today it has traded 1.5M by 10:00 a.m. What's its relative volume?",
      options: ["0.33", "1.0", "3.0", "1.5"],
      correct: 2, explanation: "RVOL = 1.5M ÷ 500K = 3.0. That's three times normal activity, so something is going on." },
    { id: "m2-vo-3", topic: "volume-basics",
      stem: "In a healthy uptrend, pullbacks typically occur on:",
      options: ["Heavier volume than the advances", "Lighter volume than the advances", "Zero volume", "Volume doesn't matter in pullbacks"],
      correct: 1, explanation: "Light-volume pullbacks suggest buyers are just pausing; heavy-volume selling is a warning sign." },
    { id: "m2-vo-4", topic: "volume-basics",
      stem: "A huge volume spike after a long, extended rally most often signals:",
      options: ["The start of a calm new trend", "Possible exhaustion or a climax top", "That the stock will split", "Nothing important"],
      correct: 1, explanation: "Climax volume after an extended run often marks late buyers piling in as early holders sell, so it's frequently near a top." },
    { id: "m2-vo-5", topic: "volume-basics",
      stem: "Why do day traders scan for high relative volume?",
      options: ["High RVOL means movement and liquidity, usually from news or a catalyst", "It guarantees the stock goes up", "Low volume stocks are illegal to trade", "Brokers require it"],
      correct: 0, explanation: "Unusual volume means unusual interest. That's where the clean moves and tight spreads tend to be." },
    { id: "m2-vo-6", topic: "volume-basics",
      stem: "Price falls sharply on rising volume. What does that usually indicate?",
      options: ["A healthy, orderly pullback", "Real selling pressure / distribution", "Lack of interest", "A bullish signal"],
      correct: 1, explanation: "Heavy volume on a decline means many participants are selling, possibly big holders exiting." }
  ]
});
