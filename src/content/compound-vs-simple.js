export default {
  title: "Simple vs Compound Interest Calculator",
  desc: "Put simple interest and compound interest side by side, to see exactly how much the compounding adds over a period of years.",
  intro: [
    `Simple interest is calculated on the original amount only, so the interest each year is the same: P(1 + rt). Compound interest is calculated on the balance including interest already earned, so each year's interest is larger than the last: P(1 + r/n)^(nt). The difference between them is the extra earned purely from interest being paid on interest.`,
    `The gap starts small and becomes large. On $10,000 at 6% over ten years, simple interest gives $16,000 and compound interest $17,908.48, a difference of $1,908.48. That is 11.9% of the final compound balance, produced without investing a further cent.`
  ],
  steps: [
    `Enter the "Starting amount" and the "Annual rate" as a percentage.`,
    `Set the "Years" over which the money is left, and the "Compounding times a year" the account uses.`,
    `Read "Simple interest total" and "Compound interest total" side by side.`,
    `Read "Extra from compounding" as the amount that comes from compounding alone, and its share of the compound total.`
  ],
  example: {
    title: "Example: $1,908.48 of free interest over ten years at 6%",
    text: [
      `Put $10,000 at 6% for ten years. Simple interest gives $10,000 × (1 + 0.06 × 10), which is $16,000.`,
      `Compound interest compounded monthly gives $10,000 × (1 + 0.06/12)^120, which is $17,908.48. The difference of $1,908.48 is interest on interest, with no additional deposit.`
    ]
  },
  interpret: [
    `Compounding costs nothing and works against you on a credit card balance, where the same mechanism is applied monthly to a balance that stays high.`,
    `The longer the period, the more the compounding dominates. The gap is negligible over a year and substantial over twenty.`,
    `More frequent compounding raises the yield slightly, which is why two savings accounts quoting the same rate are not identical products.`
  ],
  assumptions: [
    `The calculation assumes a constant rate and regular compounding over the whole period.`,
    "It does not model tax, fees, inflation, or any changes in the rate, and it does not adjust for the purchasing power of the final figure.",
    "Annual additions are treated as a single sum contributed at the start of the second year, which simplifies an uneven series of contributions."
  ],
  faqs: [
    { q: "What is the difference between simple and compound interest?", a: "Simple interest is calculated on the original amount, so each year's interest is the same. Compound interest is calculated on the balance including interest already earned, so it grows." },
    { q: "Is compound interest better?", a: "On a deposit, yes, and the gap widens with time. On a credit card or any borrowing, the same mechanism works against you and compound interest is the more expensive outcome." },
    { q: "How much more does compound interest earn?", a: "On $10,000 at 6% over ten years, compound interest gives $1,908.48 more than simple interest, which is 11.9% of the final balance." },
    { q: "What is compound interest in plain terms?", a: "It is interest paid on interest. Each period the account pays interest on what you had plus what it had already paid you, which is why a balance with the same rate as simple interest ends up larger." },
    { q: "Does compounding frequency matter?", a: "Yes, slightly. More frequent compounding raises the effective yield, which is why a rate quoted as 5% can produce different returns depending on how often interest is credited." },
    { q: "Is compound interest guaranteed?", a: "On a savings account it depends on whether the rate is variable and whether it stays the same. On an investment it is not, because the return is not." }
  ],
  sources: [
    { name: "CFPB: What is compound interest?", url: "https://www.consumerfinance.gov/ask-cfpb/what-is-compound-interest-en-1961/" },
    { name: "NIST/SEMATECH e-Handbook of Statistical Methods", url: "https://www.itl.nist.gov/div898/handbook/" }
  ],
  reviewed: "2026-10-05",
  topic: "finance"
};