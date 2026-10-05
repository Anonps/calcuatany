export default {
  title: "Emergency Fund Calculator",
  desc: "Work out how large an emergency fund should be for your essential monthly spending, and how long one would take to build at your rate.",
  intro: [
    `An emergency fund is measured in months of essential spending rather than as a round number, and the target is essential monthly cost multiplied by the months you want covered. A household spending $4,500 a month on essentials and holding six months wants $27,000. The figure matters more than its precision: it sets how long a gap between income and expenses the household can absorb without taking on new debt.`,
    `The target is a choice about risk rather than a rule. Three months suits a household with two incomes in a stable sector and immediate access to borrowing. Six months suits a single income or a volatile one. More than six is generally about optimising returns rather than about resilience, and the return on that money is not worth the reduced flexibility.`
  ],
  steps: [
    `Enter your "Essential monthly spending" — housing, food, utilities, transport and insurance. Exclude anything you could stop doing tomorrow.`,
    `Set the "Months to cover" to reflect how long a gap could last. One month covers an unexpected bill; six covers a period without income.`,
    `Enter your "Saving each month" and how much you have already put aside under "Already saved".`,
    `Read the "Target amount", the "Still needed", and "Months to reach it" — the last is usually the figure that changes behaviour.`
  ],
  example: {
    title: "Example: six months of $4,500 spending is a $27,000 target",
    text: [
      `A household spending $4,500 a month on essentials and targeting six months of cover needs $27,000, which is half a year of essential spending rather than half a year of all spending.`,
      `Starting from nothing and saving $800 a month, reaching $27,000 takes 34 months. That is long enough that the figure motivates more than the arithmetic suggests, which is why starting from whatever is already saved is usually the practical route.`
    ]
  },
  interpret: [
    `The fund is only useful if it is reachable. Money in the same account as day-to-day spending tends to be spent, which is the most common reason a fund that was built quietly disappears.`,
    `Essential spending is the right basis, and it changes when income does. Review it after a change of job, household or fixed costs rather than only annually.`,
    `An emergency fund and a deposit for a house are different goals competing for the same money. Keeping them separate avoids one being quietly raided for the other.`
  ],
  assumptions: [
    `The calculation assumes essential spending stays level and that the months you choose is the right target for your circumstances.`,
    "It does not model irregular or annual costs such as insurance renewals, car repairs or a boiler replacement, which are often what actually empties a household's buffer.",
    "It does not model the return on the money or any tax on it, and it is not advice about how much liquidity to hold."
  ],
  faqs: [
    { q: "How much should my emergency fund be?", a: "Three to six months of essential spending is the usual range. More if your income is volatile or you are the only earner, less if you have two stable incomes and quick access to borrowing." },
    { q: "What counts as essential spending?", a: "Housing, food, utilities, transport and insurance. Anything you could stop doing tomorrow should be excluded, because the figure is a measure of what you must keep paying, not what you usually do." },
    { q: "Where should an emergency fund be kept?", a: "Somewhere reachable and separate from day-to-day spending. A separate account is the usual answer, because money in the current account gets spent as a matter of routine." },
    { q: "How long does it take to build one?", a: "Six months of $4,500 spending is $27,000, and at $800 a month that is about 34 months from nothing. The figure is usually the more useful motivator." },
    { q: "Should I pay off debt first or save?", a: "A small buffer first, because a shock with nothing in reserve is what forces high-rate borrowing. Once a modest buffer exists, high-rate debt is usually the more expensive use of the same money." },
    { q: "Does an emergency fund earn anything?", a: "Very little, and that is the point. It is insurance, not an investment, and it should be judged by how quickly it can be turned into cash rather than by what it returns." }
  ],
  sources: [
    { name: "CFPB: Debt collection", url: "https://www.consumerfinance.gov/consumer-tools/debt-collection/" },
    { name: "CFPB: What is a debt-to-income ratio?", url: "https://www.consumerfinance.gov/ask-cfpb/what-is-a-debt-to-income-ratio-en-1791/" }
  ],
  reviewed: "2026-10-05",
  topic: "finance"
};