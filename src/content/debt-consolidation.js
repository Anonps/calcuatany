export default {
  title: "Debt Consolidation Calculator",
  desc: "Compare three current debt payoff plans with one consolidation loan, including monthly payment, payoff time, interest and origination fees.",
  intro: [
    `Debt consolidation replaces several balances with one loan. A lower rate can reduce interest, but a longer term or a large origination fee can erase that advantage. This calculator therefore compares both monthly cash flow and estimated total financing cost.`,
    `Each current debt is simulated separately at its entered balance, APR and fixed monthly payment. The consolidation side finances the combined balances plus any entered fees over the new term. If a current payment does not cover its debt's first-month interest, the page reports that the current-plan cost comparison is unavailable instead of inventing a payoff date.`
  ],
  steps: [
    `Enter each debt's current balance, APR and actual fixed monthly payment.`,
    `Enter the offered consolidation rate and term.`,
    `Add origination and other fees. The calculator assumes these fees are financed, so they increase the new loan balance and also count directly in the cost comparison.`,
    `Compare the new payment with total payments today for the monthly cash-flow effect.`,
    `Compare current total interest with new interest plus fees. A smaller payment is not a saving when the longer term produces a larger total cost.`
  ],
  example: {
    title: "Example: consolidating three balances",
    text: [
      `The defaults combine balances of $8,000, $7,000 and $5,000. Their fixed current payments total $530 per month. With no fee entered, a $20,000 consolidation loan at 9.5% for five years has an estimated payment of $420.04, which is $109.96 less per month.`,
      `Under the calculator's fixed-payment simulation, the current debts produce $9,998.86 of total interest. The consolidation loan produces $5,202.23 of interest plus entered fees, for an estimated total-cost saving of $4,796.63 in this no-fee example. These figures assume the old accounts receive no new charges and every entered payment continues until its balance is cleared.`
    ]
  },
  interpret: [
    `"Monthly difference" is a budget result. "Estimated total-cost difference" is the financing result. They can point in opposite directions when the new term is longer.`,
    `The current payoff time is the month when the slowest of the three debts clears, assuming all three fixed payments continue and no new charges are added.`,
    `A secured consolidation loan may have a lower rate because collateral is at risk. The calculator compares numbers, not the additional legal or asset risk.`
  ],
  assumptions: [
    `All rates and monthly payments remain fixed, payments occur monthly, and no new borrowing or fees are added to the old accounts.`,
    `Entered consolidation fees are treated as financed. If a fee is paid in cash, the monthly payment would be lower than shown but the fee should still be considered in total cost.`,
    `The current-debt simulation runs for up to 100 years. A payment that does not cover interest is identified as non-amortizing.`,
    `Credit-score effects, promotional rates, variable rates, prepayment penalties, collateral risk and tax consequences are not modeled.`
  ],
  faqs: [
    { q: "Does a lower consolidation payment mean I save money?", a: "No. It may only reflect a longer term. Compare current total interest with new interest plus fees to judge the estimated financing cost." },
    { q: "Why are fees added to the new balance?", a: "Many origination fees are deducted from proceeds or financed. The calculator uses the conservative financed-fee assumption so the payment and interest reflect borrowing that cost." },
    { q: "What if one current payment does not cover interest?", a: "The balance will not amortize under a fixed-payment model. The calculator reports the current total-cost comparison unavailable rather than showing a false payoff time." },
    { q: "What is the weighted average current rate?", a: "It weights each APR by its balance. It is useful context, but it does not replace simulating each debt because balances decline at different speeds." },
    { q: "Should I secure consolidation against my home?", a: "A secured loan may be cheaper, but missed payments can put the collateral at risk. That risk is not captured by an interest saving." },
    { q: "Does the calculator include new credit-card spending?", a: "No. It assumes the old accounts receive no new charges. Reusing paid-off limits can leave you with both the consolidation loan and new card balances." }
  ],
  sources: [
    { name: "CFPB: How do I get a debt consolidation loan?", url: "https://www.consumerfinance.gov/ask-cfpb/how-do-i-get-a-debt-consolidation-loan-en-224/" },
    { name: "CFPB: What is a personal installment loan?", url: "https://www.consumerfinance.gov/ask-cfpb/what-is-a-personal-installment-loan-en-2114/" }
  ],
  reviewed: "2026-10-06",
  topic: "finance"
};
