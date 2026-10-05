export default {
  title: "Rule of 72 Calculator",
  desc: "Find how long money takes to double at a given annual return, using the rule of 72 alongside the exact calculation so you can compare the two.",
  intro: [
    `The rule of 72 gives the time money takes to double at a compound annual rate by dividing 72 by that rate as a percentage. At 7% a year, 72 ÷ 7 is about 10.3 years. The exact calculation is ln(2) ÷ ln(1 + r), which gives the same figure closely in the middle of the range and drifts away at the extremes.`,
    `The rule exists because doubling means the amount grows by a factor of two, and 2 is naturally close to e^0.693, so a constant near 69.3 would be exact. Using 72 instead is a deliberate simplification: it needs no logarithms, it is easy to remember, and it happens to track the exact result better across the range people actually care about than the mathematically tidier constant would.`
  ],
  steps: [
    `Enter the "Annual return" as a percentage per year, compounded.`,
    `Enter the "Amount" you are starting with. The doubling time does not depend on it, and this is shown so the target can be read off.`,
    `Compare "Rule of 72 estimate" with "Exact years to double". The gap between them tells you how much the approximation is costing you in accuracy.`,
    `Read "Amount doubles to" for the value at the end of the doubling period.`
  ],
  example: {
    title: "Example: 7% a year doubles in about 10.3 years",
    text: [
      `At an annual return of 7%, the rule of 72 gives 72 ÷ 7, which is 10.29 years, reported as 10.3. The exact calculation gives ln(2) ÷ ln(1.07), which is 10.24 years.`,
      `The two agree to within a few weeks. An amount of $10,000 becomes $20,000 at that point, and the gain over the period is the $10,000 started with.`
  ]
  },
  interpret: [
    `At high rates the rule underestimates the time. At 30% the rule says 2.4 years while the exact answer is about 2.4 as well, but at 50% it says 1.44 years where the exact figure is 1.71.`,
    `At low rates it overestimates. At 3% the rule gives 24 years while the exact answer is about 23.4, and the gap widens further at 1%.`,
    `The rule of 69 is sometimes used instead for very high rates, where 72 runs further ahead. For the rates most savings and investments actually return, 72 is the better choice.`
  ],
  assumptions: [
    `The calculation assumes compounding and a constant rate. Returns that vary year to year do not have a single doubling time.`,
    `It ignores tax, fees and inflation. A nominal doubling rate is a smaller real gain if prices rose over the same period.`,
    `It assumes no withdrawals or additions. The doubling time describes the compounding of the starting amount alone.`
  ],
  faqs: [
    { q: "What is the rule of 72?", a: "Divide 72 by the annual interest rate as a percentage to estimate how many years money takes to double at that rate. At 7% it gives roughly 10.3 years." },
    { q: "How do I use the rule of 72?", a: "Take the annual rate as a percentage and divide 72 by it. The result is the approximate number of years to double at that rate, with no logarithms needed." },
    { q: "Why 72 and not 69?", a: "72 is not the mathematically exact constant, which is about 69.3, but it is easier to remember and it tracks the exact result more closely across the range of rates most people actually see." },
    { q: "How accurate is the rule of 72?", a: "Most accurate around 6% to 10%. At 3% it overestimates the time by about eight months, and at 50% it underestimates by roughly four months." },
    { q: "Does the rule of 72 work for high interest rates?", a: "Not well. At high rates the exact doubling time is longer than 72 ÷ rate, and the rule of 69 or the exact logarithm is a better choice above roughly 15%." },
    { q: "Does the rule of 72 account for inflation?", a: "No. It is a nominal calculation. To think in real terms you would need to adjust the rate down by the inflation rate before applying it." }
  ],
  sources: [
    { name: "CFPB: What is compound interest?", url: "https://www.consumerfinance.gov/ask-cfpb/what-is-compound-interest-en-1961/" },
    { name: "NIST/SEMATECH e-Handbook of Statistical Methods", url: "https://www.itl.nist.gov/div898/handbook/" }
  ],
  reviewed: "2026-10-05",
  topic: "finance"
};