export default {
  title: "CAGR Calculator",
  desc: "Calculate compound annual growth rate, overall return, growth multiple and exact implied doubling time from positive endpoint values.",
  intro: [
    `Compound annual growth rate (CAGR) is the constant annual rate that connects a positive initial value to a positive final value over a stated period: (final ÷ initial)^(1 ÷ years) − 1. It summarizes endpoints and does not claim that the value actually changed smoothly.`,
    `The calculator also shows overall return, absolute gain or loss and the growth multiple. When CAGR is positive, it reports the exact theoretical doubling time using logarithms. A zero or negative CAGR has no positive doubling time at that unchanged rate.`
  ],
  steps: [
    `Enter positive initial and final values. CAGR based on a zero or negative endpoint is not supported by this real-valued growth model.`,
    `Enter the elapsed years, including a decimal for a partial year when appropriate.`,
    `Compare overall return with CAGR. Overall return covers the whole period; CAGR is the annualized rate.`,
    `Use doubling time only as a mathematical projection at the same positive CAGR, not as a forecast.`
  ],
  example: {
    title: "Example: $10,000 to $25,000 in five years",
    text: [
      `The growth multiple is 2.5 and the overall return is 150%. Applying the CAGR formula gives about 20.11% per year.`,
      `At a constant 20.11% compound rate, the exact implied doubling time is about 3.78 years. The original path may have been volatile even though CAGR displays one smooth rate.`
    ]
  },
  interpret: [
    `Two investments with identical endpoints and duration have the same CAGR even if one was stable and the other highly volatile. CAGR does not measure risk.`,
    `Cash added or removed between endpoints can make endpoint CAGR misleading. Investment cash flows generally require a money-weighted or time-weighted return calculation.`,
    `A negative CAGR describes annualized decline. Doubling time is then marked not applicable rather than shown as a negative number.`
  ],
  assumptions: [
    `Initial value, final value and elapsed years are positive.`,
    `No intermediate contributions, withdrawals, distributions or fees are incorporated.`,
    `The exact doubling time assumes the same positive CAGR continues indefinitely.`,
    `CAGR is descriptive and does not guarantee a future return.`
  ],
  faqs: [
    { q: "What does CAGR mean?", a: "It is the constant compounded annual rate that would connect two positive endpoint values over a specified number of years." },
    { q: "Is CAGR the same as average annual return?", a: "Not generally. An arithmetic average uses individual yearly returns; CAGR is a geometric endpoint rate." },
    { q: "Can CAGR be negative?", a: "Yes, when the positive final value is below the positive initial value. It then represents an annualized rate of decline." },
    { q: "Why is doubling time unavailable for a negative CAGR?", a: "Holding a zero or negative growth rate constant does not make the value double, so a positive doubling time does not exist." },
    { q: "Does CAGR account for deposits?", a: "No. Intermediate cash flows require another return method; this calculator only uses the start, finish and elapsed time." },
    { q: "Why must endpoint values be positive?", a: "The standard real-valued CAGR formula uses a ratio and fractional exponent. Zero or sign-changing endpoints do not produce a meaningful standard CAGR." }
  ],
  sources: [
    { name: "Investor.gov: Compound interest", url: "https://www.investor.gov/financial-tools-calculators/calculators/compound-interest-calculator" },
    { name: "FINRA: Investment returns", url: "https://www.finra.org/investors/insights/investment-returns" }
  ],
  reviewed: "2026-10-07",
  topic: "finance"
};
