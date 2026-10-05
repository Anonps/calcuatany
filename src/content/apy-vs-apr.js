export default {
  title: "APY vs APR Calculator",
  desc: "See what a quoted interest rate becomes once compounding is counted, and compare two accounts by what each of them actually pays.",
  intro: [
    `The annual percentage rate is the number on the account and the annual percentage yield is what the money actually earns. They differ because the quoted rate is applied to the balance and the yield accounts for interest being earned on that interest. The relationship is APY = (1 + r/n)^n − 1, where r is the quoted rate as a decimal and n is the number of times a year the balance is credited.`,
    `The two are never equal and the yield is never lower. A rate of 5.00% compounded monthly has an effective yield of 5.1162%, and compounded daily, 5.1267%. The difference is small for one year and large over a decade, which is why comparing accounts by the quoted rate rather than the yield is a mistake that only shows up later.`
  ],
  steps: [
    `Enter the "Quoted rate" exactly as the account states it.`,
    `Set the "Compounding times a year". Savings accounts commonly credit monthly and some brokerages credit daily, which is why two accounts quoting the same rate are not equal.`,
    `Read the "Effective yield" and the "Extra earned over a year", which is the difference expressed in money rather than percentage points.`,
    `Enter a second rate and its compounding to compare two accounts directly on what each pays over a year.`
  ],
  example: {
    title: "Example: 5.00% compounded monthly pays 5.1162%",
    text: [
      `A quoted rate of 5.00% compounded twelve times a year gives an effective yield of 5.1162%, computed as (1 + 0.05/12)^12 − 1.`,
      `On a $10,000 deposit that is $11.62 more than the quoted rate would suggest. Compounded daily instead, the same quoted rate yields 5.1267%, so a fraction of a percentage point on the quote becomes real money over time.`
    ]
  },
  interpret: [
    `Comparing two accounts means comparing yields, not rates. Two accounts quoting 5% with different compounding frequencies are different products.`,
    `A high yield is not free. Money market and high-yield savings rates are variable and reset when the central bank moves, so the quoted figure describes the current month rather than a fixed term.`,
    `For a fixed term, a certificate of deposit quotes a rate that is locked for the whole term. The trade is access rather than arithmetic.`
  ],
  assumptions: [
    `The calculation assumes a constant rate and compounding frequency across the whole period.`,
    "It does not model fees, minimum balances, tiered rates that change with the balance, or tax on the interest.",
    "It does not model a variable rate, so the yield shown is what the current rate would produce if it stayed the same."
  ],
  faqs: [
    { q: "What is the difference between APY and APR?", a: "The APR is the quoted rate and the APY is what you actually earn once compounding is counted. The APY is always equal to or higher than the APR, and the gap depends on how often interest is credited." },
    { q: "Is a higher APY always better?", a: "It is better for the return on the same deposit, but access and stability matter too. A variable high-yield account can drop below a fixed-term rate at any time." },
    { q: "Why is the APY always higher than the APR?", a: "Because the quoted rate is what is applied to the balance, while the yield includes interest earned on interest already credited. The more frequent the compounding, the larger the gap." },
    { q: "How do I calculate APY from APR?", a: "Use APY = (1 + r/n)^n − 1, where r is the APR as a decimal and n the compounding frequency. A 5% rate compounded monthly gives an APY of 5.1162%." },
    { q: "Does APY include fees?", a: "No. The annual percentage yield is meant to be a standardised figure, but the return you keep is reduced by fees and by any tax owed on the interest." },
    { q: "Why do savings accounts quote different compounding?", a: "Institutions credit interest at different frequencies, and daily compounding produces a slightly higher yield than monthly for the same quoted rate, which is why identical headline rates are not identical products." }
  ],
  sources: [
    { name: "CFPB: What is the annual percentage rate?", url: "https://www.consumerfinance.gov/ask-cfpb/what-is-an-apr-en-107/" },
    { name: "CFPB: What is compound interest?", url: "https://www.consumerfinance.gov/ask-cfpb/what-is-compound-interest-en-1961/" }
  ],
  reviewed: "2026-10-05",
  topic: "finance"
};