export default {
  title: "Interest Rate to APY Calculator",
  desc: "Convert a nominal deposit interest rate and compounding frequency into annual percentage yield (APY), then compare two savings accounts. This page is not a loan APR calculator.",
  intro: [
    `This calculator starts with a nominal deposit interest rate: the stated annual rate on a savings or deposit account before compounding is counted. The annual percentage yield (APY) is the effective return over one year after credited interest starts earning interest. The relationship is APY = (1 + r/n)^n − 1, where r is the nominal deposit rate as a decimal and n is the number of times a year interest is credited.`,
    `The yield equals the nominal rate only when interest is credited once a year, and it is higher when interest is credited more often. A rate of 5.00% compounded monthly has an effective yield of 5.1162%, and compounded daily, 5.1267%. The difference is small for one year and large over a decade, which is why comparing accounts by the quoted rate rather than the yield is a mistake that only shows up later.`
  ],
  steps: [
    `Enter the "Nominal deposit rate" exactly as the deposit account states it, before compounding. Do not enter a loan APR, which is a borrowing disclosure and is not an input for this page.`,
    `Set the "Compounding times a year". Savings accounts commonly credit monthly and some brokerages credit daily, which is why two accounts quoting the same rate are not equal.`,
    `Read the "Effective yield" and the "Extra earned over a year", which is the difference expressed in money rather than percentage points.`,
    `Enter a second rate and its compounding to compare two accounts directly on what each pays over a year.`
  ],
  example: {
    title: "Example: 5.00% compounded monthly pays 5.1162%",
    text: [
      `A nominal deposit rate of 5.00% compounded twelve times a year gives an effective yield of 5.1162%, computed as (1 + 0.05/12)^12 − 1.`,
      `On a $10,000 deposit that is $11.62 more than the nominal rate would suggest. Compounded daily instead, the same nominal rate yields 5.1267%, so a fraction of a percentage point on the quote becomes real money over time.`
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
    "It does not model a variable rate, so the yield shown is what the current rate would produce if it stayed the same.",
    "The input is a nominal deposit rate. Loan APRs are borrowing disclosures that can include finance charges and certain fees, so they are not converted by this page."
  ],
  faqs: [
    { q: "What is the difference between a nominal rate and APY?", a: "The nominal deposit rate is the stated annual rate before compounding. APY is the effective yield after credited interest has been counted over one year. APY is equal to the nominal rate only when interest is credited once a year, and it is higher with more frequent crediting." },
    { q: "Can I use this page for a loan APR?", a: "No. This page converts a nominal deposit rate into APY. Loan APR is a borrowing disclosure measure, and a loan decision should use the lender's disclosure or a loan-specific calculator." },
    { q: "Is a higher APY always better?", a: "It is better for the return on the same deposit, but access and stability matter too. A variable high-yield account can drop below a fixed-term rate at any time." },
    { q: "Why is APY higher than the nominal deposit rate?", a: "Because the nominal rate is applied to the balance, while APY includes interest earned on interest already credited. The more frequently interest is credited, the larger the gap. With annual crediting the two are equal." },
    { q: "How do I calculate APY from a nominal deposit rate?", a: "Use APY = (1 + r/n)^n − 1, where r is the nominal deposit rate as a decimal and n is the number of crediting periods a year. A 5% nominal deposit rate credited monthly gives an APY of 5.1162%." },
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