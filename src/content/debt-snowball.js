export default {
  title: "Debt Snowball vs Avalanche Calculator",
  desc: "Compare paying off the smallest debt first against the highest interest rate first, with the months and the total interest each ordering costs.",
  intro: [
    `The debt snowball pays off the smallest balance first and the debt avalanche pays off the highest interest rate first. Both apply the same monthly payment to whichever debt is targeted, and both finish with the same total payment in the end, so the difference is entirely in the order. The snowball clears small balances quickly, which produces visible progress early; the avalanche attacks the most expensive debt, which costs less interest over the whole repayment.`,
    `The comparison is not always the one people expect. If the smallest debt also carries a high rate, the two methods can produce almost the same result. If the largest balance carries the highest rate, the snowball is the more expensive way to go. Because the outcome depends on the specific numbers rather than on the rule, it is worth running both.`
  ],
  steps: [
    `Enter the "Debt 1 balance" and "Debt 1 rate", then the same for Debt 2.`,
    `Enter the "Monthly payment" you can put towards the debts each month. The same figure is used for both methods, which is what makes the comparison fair.`,
    `Read "Cheaper method" to see which ordering costs less interest over the full repayment.`,
    `Compare the two interest figures and the months difference to judge whether the gap is worth paying off in a different order.`
  ],
  example: {
    title: "Example: a $3,000 balance at 24% against a $7,000 balance at 9%",
    text: [
      `Suppose one debt is $3,000 at 24% and the other is $7,000 at 9%, with $500 a month available. The snowball clears the $3,000 first; the avalanche attacks the 24% debt first, which in this case is the same one.`,
      `When the highest rate sits on the smallest balance the two methods coincide, and the calculator reports the smaller total interest. When the rates and the balances disagree the two diverge, and the difference can run to hundreds of dollars over a year of payments.`
    ]
  },
  interpret: [
    `The snowball is often chosen for motivation rather than arithmetic. Paying off a small debt produces a closed account early, and that visible progress keeps people paying.`,
    `The avalanche is usually chosen for cost. Interest is charged on the balance outstanding, so the more expensive a debt is, the more it costs to leave it standing, and clearing it first removes that cost sooner.`,
    `Neither method creates spare money on its own. Both need the monthly payment to continue; the ordering only decides which balance the payment lands on while the others are running.`
  ],
  assumptions: [
    `The simulation assumes a fixed rate on each debt, no new borrowing, and equal monthly payments to both methods.`,
    `It models only two debts. With several debts the same rules apply but the ordering has more combinations to work through.`,
    `It does not model minimum payments per account, which means the payment is never spread thin across several balances in the way a real account might require.`
  ],
  faqs: [
    { q: "What is the debt snowball method?", a: "Paying off the smallest balance first regardless of interest rate, then rolling that payment into the next smallest. It clears accounts quickly, which is why people find it easier to stick to." },
    { q: "What is the debt avalanche method?", a: "Paying off the highest interest rate first regardless of balance, then rolling that payment into the next highest. It costs less in total interest because the most expensive debt stops growing sooner." },
    { q: "Which method saves more money?", a: "The avalanche usually does, because interest is charged on the outstanding balance and the most expensive debt costs the most to carry. The calculator runs both and reports which finished with less interest." },
    { q: "When is the snowball better?", a: "When motivation is the binding constraint. Closing a small balance early gives visible progress that keeps people paying, and that can be worth more than the interest saved by reordering." },
    { q: "Does the order matter if the small debt has the high rate?", a: "Very little. When the smallest balance also carries the highest rate, both methods target the same debt and produce the same result." },
    { q: "How much extra should I pay each month?", a: "More than the minimum wherever you can afford it. The method only decides which balance the payment lands on, so the total available each month is what actually clears the debt." }
  ],
  sources: [
    { name: "Consumer Financial Protection Bureau: Debt collection", url: "https://www.consumerfinance.gov/consumer-tools/debt-collection/" },
    { name: "Consumer Financial Protection Bureau: What is a debt-to-income ratio?", url: "https://www.consumerfinance.gov/ask-cfpb/what-is-a-debt-to-income-ratio-en-1791/" }
  ],
  reviewed: "2026-10-05",
  topic: "finance"
};