export default {
  title: "Debt Snowball vs Avalanche Calculator",
  desc: "Compare debt snowball and avalanche payoff using each account's minimum payment plus the same extra monthly budget.",
  intro: [
    `Both payoff methods keep making every required minimum payment. The debt snowball sends the remaining budget to the smallest balance, while the debt avalanche sends it to the highest interest rate. When a debt closes, its former minimum payment rolls into the remaining debt.`,
    `The calculator applies monthly interest before payments and holds the total monthly budget constant for both methods. This makes the comparison meaningful; a model that ignores minimum payments or the entered budget does not represent an actual payoff plan.`
  ],
  steps: [
    `Enter the balance, annual rate and minimum monthly payment for each debt.`,
    `Enter the extra amount available after both minimums. The displayed total budget is minimum 1 plus minimum 2 plus the extra amount.`,
    `Compare payoff months, estimated interest and which debt closes first under each strategy.`,
    `Continue paying the same total budget after the first debt closes to obtain the modeled rollover benefit.`
  ],
  example: {
    title: "Example: when balance and rate point in different directions",
    text: [
      `Suppose Debt 1 is $3,000 at 9% with a $100 minimum and Debt 2 is $7,000 at 24% with a $150 minimum. Add $250 extra, creating a $500 monthly budget.`,
      `The snowball targets and clears Debt 1 first, estimating 26 months and $2,606.57 of interest. The avalanche targets and clears Debt 2 first, estimating 25 months and $2,068.70 of interest—a difference of $537.87 under these assumptions.`
    ]
  },
  interpret: [
    `The avalanche generally minimizes interest because it attacks the highest rate, but equal rates or an overlap between the smallest and highest-rate debt can make the methods identical.`,
    `The snowball may provide an earlier account closure, which some borrowers value for motivation or simplified cash management.`,
    `A lower modeled cost does not override account terms. Keep required payments current and verify how issuers calculate minimums and interest.`
  ],
  assumptions: [
    `Rates and entered minimum payments remain fixed. In reality, minimums may decline with balances and variable rates may change.`,
    `Interest compounds monthly, payments occur after monthly interest, and no new purchases, fees, penalties or promotional-rate expirations occur.`,
    `The same total monthly budget is maintained until both debts are paid.`,
    `Only two debts are modeled, and balances below half a cent are treated as paid.`
  ],
  faqs: [
    { q: "What is the snowball method?", a: "Make all minimums, then direct the remaining budget to the smallest balance. Roll the freed payment into the next debt after payoff." },
    { q: "What is the avalanche method?", a: "Make all minimums, then direct the remaining budget to the highest annual rate. This usually minimizes interest." },
    { q: "Does the calculator make both minimum payments?", a: "Yes. It pays each active debt's entered minimum before directing the rest of the fixed budget to the target debt." },
    { q: "What happens after the first payoff?", a: "The total budget stays unchanged, so the paid-off debt's former minimum and all extra money flow to the remaining debt." },
    { q: "Why might the results be identical?", a: "Both strategies choose the same first debt when the smallest balance also has the highest rate. Equal rates can also eliminate the cost difference." },
    { q: "Why can my statement differ?", a: "Creditors may use daily interest, changing minimums, fees or promotional terms. Use current statements and treat this as a planning estimate." }
  ],
  sources: [
    { name: "CFPB: Reducing debt worksheet", url: "https://files.consumerfinance.gov/f/documents/cfpb_your-money-your-goals_debt_reduction_worksheet.pdf" },
    { name: "CFPB: Credit card minimum payments", url: "https://www.consumerfinance.gov/ask-cfpb/what-does-paying-the-minimum-payment-mean-en-77/" }
  ],
  guide: { name: "Full guide: Debt snowball vs avalanche", url: "/guides/snowball-vs-avalanche-guide/" },
  reviewed: "2026-10-06",
  topic: "finance"
};
