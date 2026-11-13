export default {
  title: "Mortgage Refinance Calculator",
  desc: "Compare current and refinance payments, balances, interest and closing-cost recovery over the period you expect to keep the loan.",
  intro: [
    `A lower refinance payment does not by itself prove that refinancing saves money. Restarting with a longer term can lower the payment while leaving a larger balance later. This calculator therefore compares payments, interest and remaining balances over a user-selected holding period.`,
    `It shows two break-even concepts. Cash-flow recovery divides cash closing costs by monthly payment savings. Economic break-even compares payments made plus remaining loan balance and closing costs, capturing the equity difference between the loans.`
  ],
  steps: [
    `Enter the current balance, rate and remaining term.`,
    `Enter the proposed refinance rate, new term and closing costs that would be paid in cash.`,
    `Enter how many years you expect to keep the mortgage before selling or paying it off.`,
    `Compare balances and interest at that horizon. Use the lifetime result separately; it assumes each loan is kept until its own payoff date.`
  ],
  example: {
    title: "Example: lower payment and a seven-year comparison",
    text: [
      `For a $250,000 balance at 7% with 27 years remaining, refinancing to 5.75% for 30 years with $5,000 cash closing costs lowers the estimated payment from $1,719.54 to $1,458.93—a monthly difference of $260.61.`,
      `At the seven-year horizon, estimated interest is $116,231.37 on the current loan and $95,634.09 after refinancing. The remaining balances are $221,790.23 and $223,083.79, respectively. After including the $5,000 cash closing costs and the payments made through that horizon, the modeled refinance saving is $15,597.28. Economic break-even occurs at month 20; the simpler payment-only closing-cost recovery is also 20 months for this example.`
    ]
  },
  interpret: [
    `Cash-flow recovery measures when lower payments add up to the upfront costs. It does not account for different remaining balances.`,
    `Economic break-even includes the balance that would still have to be repaid at sale or payoff, making it more useful when terms differ.`,
    `Lifetime comparison can be misleading for a decision with a shorter expected holding period. Give the chosen horizon greater weight when it reflects your actual plan.`
  ],
  assumptions: [
    `Both mortgages are fixed-rate, fully amortizing loans with monthly principal-and-interest payments.`,
    `Closing costs are paid in cash and are not added to the new principal.`,
    `Taxes, insurance, mortgage insurance, escrow changes, points, tax effects and opportunity cost of cash are excluded.`,
    `There are no extra payments, prepayment penalties or future refinances.`
  ],
  faqs: [
    { q: "Why are there two break-even figures?", a: "Cash-flow recovery uses payment savings only. Economic break-even also recognizes that different terms create different remaining balances." },
    { q: "Can a refinance lower payment but cost more?", a: "Yes. Extending repayment can reduce the monthly amount while increasing the balance carried longer or total lifetime interest." },
    { q: "What should I use for the holding period?", a: "Use the time you reasonably expect to keep the mortgage before a sale, payoff or another refinance—not automatically the full new term." },
    { q: "Should financed closing costs be entered?", a: "This version assumes entered costs are paid in cash. If costs are added to the loan, the new principal and payment must also increase; do not model financed costs as cash costs." },
    { q: "Does the calculator include cash-out refinancing?", a: "No. It compares refinancing the same outstanding principal without receiving additional cash." },
    { q: "Are taxes and insurance included?", a: "No. The payment comparison covers principal and interest. Property costs may change independently of refinancing." }
  ],
  sources: [
    { name: "CFPB: Should I refinance?", url: "https://www.consumerfinance.gov/ask-cfpb/should-i-refinance-en-167/" },
    { name: "CFPB: Loan Estimate", url: "https://www.consumerfinance.gov/owning-a-home/loan-estimate/" }
  ],
  reviewed: "2026-10-07",
  topic: "finance"
};
