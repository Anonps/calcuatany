export default {
  title: "CAGR Calculator",
  desc: "Calculate the compound annual growth rate between an initial and a final value, with the exact doubling time alongside the rule of 72.",
  intro: [
    `The compound annual growth rate is the constant yearly rate that takes an initial value to a final value over a number of years, calculated as CAGR = (final ÷ initial) ^ (1 ÷ years) − 1. It answers a question the simple percentage change cannot: what was the equivalent annual rate, assuming growth compounded evenly rather than arriving in one lump.`,
    `The distinction matters because overall growth and annual growth are not the same number. An investment rising from $10,000 to $25,000 over five years has grown 150% in total, but the annual rate that produces that over five compounding periods is 20.11%, not 30%. The rate is always lower than the simple division of total growth by years, because each year compounds on the previous year's result.`
  ],
  steps: [
    `Enter the "Initial value" at the start of the period and the "Final value" at the end.`,
    `Enter the "Years" the change covers. Partial years are allowed but the result assumes even compounding across the period.`,
    `Read "Annual growth rate" as the compound figure and "Overall growth" as the simple total change, to see the gap between them.`,
    `Use "Rule of 72 estimate" as a quick check: dividing 72 by the annual rate should give roughly the time to double.`
  ],
  example: {
    title: "Example: $10,000 growing to $25,000 over five years is 20.11% a year",
    text: [
      `Suppose a value rises from $10,000 to $25,000 across five years. The overall growth is 150%, but dividing that by five would give 30% a year, which is wrong because the gain compounds.`,
      `The compound rate is (25,000 ÷ 10,000) ^ (1 ÷ 5) − 1, which is 2.5 raised to 0.2, minus one. That is 20.11% a year. The rule of 72 gives 72 ÷ 20.11, which is 3.6 years to double.`
    ]
  },
  interpret: [
    `CAGR smooths a path that was probably uneven. A value that rose steadily and one that jumped in a single year produce the same CAGR, and the rate alone does not describe the risk taken to get there.`,
    `A negative result is a genuine rate of decline rather than a shortfall against target. It means the value shrank at that compound rate over the period.`,
    `The rule of 72 is an approximation and is most accurate near six to ten percent. Outside that range the exact doubling time and the rule of 72 diverge, so use the exact figure where precision matters.`
  ],
  assumptions: [
    `The calculation assumes the change happened evenly and compounded, which is a description of the endpoints rather than a model of the period between them.`,
    `It ignores contributions, withdrawals and fees. Adding money during the period changes the true growth rate, and the CAGR here describes only the start and end values.`,
    `Returns are not guaranteed. A historical CAGR describes what happened, not what will happen over a forward period.`
  ],
  faqs: [
    { q: "What does CAGR stand for?", a: "Compound annual growth rate. It is the constant yearly rate of return that would take an initial value to a final value over a given number of years, assuming compounding." },
    { q: "How do I calculate CAGR?", a: "Divide the final value by the initial value, raise it to the power of one divided by the number of years, then subtract one. A rise from $10,000 to $25,000 over five years gives 20.11%." },
    { q: "Why is CAGR lower than total growth divided by years?", a: "Because growth compounds. Each year's gain builds on the previous year's balance, so the equivalent annual rate is always lower than the simple average of the total change." },
    { q: "Does CAGR include contributions and withdrawals?", a: "Not in this calculator. It describes only the start and end values, so money added or removed during the period would make the real growth rate different from what this shows." },
    { q: "Can CAGR be negative?", a: "Yes. A negative CAGR means the value declined at that compound rate over the period, and the result is a rate of loss rather than a shortfall." },
    { q: "What is the rule of 72 and how does it relate?", a: "Dividing 72 by the annual rate gives a quick estimate of the years to double. It is close to the exact doubling time for rates around 6% to 10% and drifts either side outside that range." }
  ],
  sources: [
    { name: "OpenStax, Introductory Statistics 2e: The Standard Normal Distribution", url: "https://openstax.org/books/introductory-statistics-2e/pages/6-1-the-standard-normal-distribution" },
    { name: "NIST/SEMATECH e-Handbook of Statistical Methods", url: "https://www.itl.nist.gov/div898/handbook/" }
  ],
  reviewed: "2026-10-05",
  topic: "finance"
};