export default {
  title: "APR Calculator - Fee-Adjusted Loan Rate Estimate",
  desc: "Estimate a fee-adjusted annual loan rate from the amount financed, fixed payment schedule and upfront charges you choose to include.",
  intro: [
    `Annual percentage rate (APR) is intended to express certain borrowing costs as an annual rate. This calculator provides a planning estimate by treating the entered charges as amounts deducted from the loan proceeds at the start, while payments are calculated on the full loan amount. It then solves for the nominal annual rate, based on monthly periods, that equates those net proceeds with the scheduled payments.`,
    `The result is not a substitute for a lender's legally required disclosure. Which charges count as finance charges depends on the loan and applicable rules, and timing or payment conventions can differ. For a $250,000 fixed-rate loan at 6.000% over 30 years, treating $5,000 as included upfront charges produces an estimated rate of 6.189%.`
  ],
  steps: [
    `Enter the full "Loan amount" on which the scheduled payment is calculated.`,
    `Set the fixed "Loan term" and annual note "Interest rate".`,
    `Enter only the upfront charges you intentionally want included in this estimate. Do not assume every closing cost belongs in a regulatory APR calculation; use the lender's disclosures for the official figure.`,
    `Compare "Estimated APR" with the note rate and review the entered charges. When comparing real offers, use disclosures prepared on the same basis and consider how long you expect to keep the loan.`
  ],
  example: {
    title: "Example: estimating a fee-adjusted rate for a 6% loan",
    text: [
      `Suppose the loan amount is $250,000, the term is 30 years, the note rate is 6.000% and $5,000 of upfront charges are included in the estimate. The scheduled monthly payment is $1,498.88, while modeled net proceeds are $245,000.`,
      `Solving for the nominal annual rate, based on 360 monthly periods, that equates $245,000 with those payments gives an estimated 6.189%. Whether each entered charge belongs in an official APR disclosure must be determined under the applicable rules.`
    ]
  },
  interpret: [
    `The difference between the estimated APR and note rate reflects the entered upfront charges under this model. It does not independently verify that those charges receive the same treatment in a legal disclosure.`,
    `A lower APR can aid comparison when offers use the same assumptions, but it does not by itself decide which loan is best. Holding period, cash needed at closing, rate type, features and early payoff can change the practical comparison.`,
    `If charges are financed into a larger balance instead of deducted from proceeds, this calculator's setup does not represent that structure unless you adjust the inputs consistently.`
  ],
  assumptions: [
    `The loan has a fixed note rate and equal monthly payments for the entered term.`,
    `Entered charges are modeled as paid from or deducted from proceeds at origination; they are not added to the balance.`,
    `The estimate does not classify finance charges, model irregular first periods, mortgage insurance, variable rates, early payoff or jurisdiction-specific disclosure rules.`,
    `Use the lender's Loan Estimate, Closing Disclosure or other required documents for the official APR and itemized costs.`
  ],
  faqs: [
    { q: "Why can APR be higher than the interest rate?", a: "Certain borrowing charges can raise the annualized cost above the note rate. This tool estimates that effect from the upfront amount you enter, but the official classification of charges comes from the applicable disclosure rules." },
    { q: "What APR is considered good?", a: "There is no timeless number. Compare offers for similar products at the same time, including rate type, term, charges and features, and review the official disclosures." },
    { q: "Does APR include every closing cost?", a: "No. Not every amount paid at closing is necessarily included as a finance charge. This calculator includes whatever total you enter; confirm the official treatment on the lender's documents." },
    { q: "Should I always choose the lowest APR?", a: "Not automatically. APR is useful, but cash at closing, expected holding period, adjustable-rate terms, prepayment and other features can matter. Compare the complete offers and required disclosures." },
    { q: "Why might my lender's APR differ from this estimate?", a: "The lender may classify charges differently or use timing and disclosure conventions this simplified monthly model does not represent." },
    { q: "What happens when the entered charges are zero?", a: "For the fixed, regular-payment model used here, the estimated APR equals the entered note rate apart from display rounding." }
  ],
  sources: [
    { name: "CFPB: What is the difference between a mortgage interest rate and an APR?", url: "https://www.consumerfinance.gov/ask-cfpb/what-is-the-difference-between-a-mortgage-interest-rate-and-an-apr-en-135/" },
    { name: "CFPB Regulation Z: Determination of annual percentage rate", url: "https://www.consumerfinance.gov/rules-policy/regulations/1026/22/" }
  ],
  reviewed: "2026-11-12",
  topic: "finance"
};