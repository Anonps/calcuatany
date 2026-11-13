export default {
  title: "Biweekly Mortgage Payment Calculator",
  desc: "Estimate how 26 half-monthly mortgage payments per year could affect payoff time and interest compared with 12 monthly payments.",
  intro: [
    `An accelerated biweekly schedule makes one-half of the normal monthly principal-and-interest payment every two weeks. Because a year contains 26 two-week periods, the annual total equals 13 monthly payments rather than 12. That extra monthly payment is what drives most of the faster payoff.`,
    `This calculator converts the 26 half-payments into an equivalent accelerated monthly amount for an estimate. It does not simulate daily interest or the lender's exact posting dates. Confirm that a lender applies partial payments promptly and does not hold them in a suspense account.`
  ],
  steps: [
    `Enter the outstanding mortgage balance, annual interest rate and remaining term.`,
    `Read the regular monthly principal-and-interest payment and the payment due every two weeks, which is exactly half of the monthly amount.`,
    `Compare the annual totals. The accelerated schedule pays the equivalent of one additional monthly payment each year.`,
    `Review the estimated payoff and interest differences, then check lender processing rules and any program fees before changing payments.`
  ],
  example: {
    title: "Example: $948.10 every two weeks",
    text: [
      `For a $300,000 balance at 6.5% with 30 years remaining, the regular principal-and-interest payment is about $1,896.20. The biweekly amount is half: $948.10 every two weeks.`,
      `Twelve monthly payments total about $22,754.45 per year, while 26 half-payments total about $24,650.65. Under the calculator's monthly-equivalent approximation, the standard schedule clears in 360 modeled months and the accelerated monthly-equivalent schedule in 290 months: 70 months earlier. Estimated interest falls from $382,633.47 to $295,377.18, a difference of $87,256.29.`
    ]
  },
  interpret: [
    `The schedule does not reduce the interest rate. Savings arise because more principal is paid each year.`,
    `You may be able to approximate the same annual amount by adding one-twelfth of the monthly payment as extra principal each month, if the loan permits it.`,
    `A third-party payment plan can charge fees. Compare those fees with a no-cost extra-principal option and verify how the servicer applies payments.`
  ],
  assumptions: [
    `The loan has a fixed rate and the displayed payment covers principal and interest only. Taxes, insurance, HOA dues and mortgage insurance are excluded.`,
    `The accelerated result is modeled with monthly interest and a monthly payment equal to 13/12 of the regular payment. Actual biweekly posting and daily-interest methods can differ.`,
    `There are no prepayment penalties, program fees, skipped payments, late charges or rate changes.`,
    `Displayed payoff months are estimates; the final payment may be smaller than the scheduled amount.`
  ],
  faqs: [
    { q: "Is biweekly the same as twice a month?", a: "No. Every two weeks produces 26 payments in most years. Twice monthly produces 24 payments, ordinarily equal to only 12 full monthly payments." },
    { q: "How much is each biweekly payment?", a: "For an accelerated schedule, it is one-half of the regular monthly principal-and-interest payment." },
    { q: "Why does it pay the loan faster?", a: "Twenty-six half-payments equal 13 full monthly payments per year, one more than the standard 12." },
    { q: "Will every servicer accept partial payments?", a: "Not necessarily. Some may hold partial payments until enough arrives for a full payment. Ask the servicer how and when funds are credited." },
    { q: "Can monthly extra principal produce a similar result?", a: "Often. Adding one-twelfth of the monthly payment each month produces the same annual total, though posting timing can create small differences." },
    { q: "Does this include escrow?", a: "No. Base the accelerated amount on principal and interest, and continue handling required escrow according to the servicer's instructions." }
  ],
  sources: [
    { name: "CFPB: Mortgage extra payments", url: "https://www.consumerfinance.gov/ask-cfpb/can-i-make-additional-payments-on-my-mortgage-en-173/" },
    { name: "CFPB: How mortgage payments are applied", url: "https://www.consumerfinance.gov/ask-cfpb/how-does-my-mortgage-company-apply-my-mortgage-payment-en-194/" }
  ],
  reviewed: "2026-10-06",
  topic: "finance"
};
