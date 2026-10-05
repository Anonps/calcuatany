export default {
  title: "Savings Goal Calculator",
  desc: "Work out how much to save each month to reach a target amount, or how many months a fixed monthly saving needs to get there.",
  intro: [
    `A savings goal calculator answers one of two questions: how much do I need to put aside each month to reach a target by a chosen date, and how long will it take to get there at the amount I am already saving. The projection is the future value of what you have now plus a series of regular deposits, written as FV = P·(1+i)^n + d·((1+i)^n − 1)/i, where P is the current balance, d is the monthly deposit, i is the monthly return and n is the number of months.`,
    `The formula can be rearranged to solve for the deposit directly, because only the term grows with time: the required monthly amount is the target less what the current balance becomes, divided by an annuity factor. On a goal of $100,000 in five years starting from $10,000 at a 6% annual return, the balance grows to $13,489 on its own and the remaining $86,511 spread over sixty months requires about $1,239.95 a month.`
  ],
  steps: [
    `Enter the "Target amount" you want to reach and how much you have "Already saved".`,
    `Set the "Annual return" as a percentage. For a savings account this is the posted rate; for an investment it is an estimate, and estimates move.`,
    `Enter the number of "Years to goal" and the amount you "Save each month". Leave the monthly figure at zero to have the required amount calculated for you, then set it to your real figure to see how long it actually takes.`,
    `Read "From savings alone" first, to see what happens without any new deposits.`
  ],
  example: {
    title: "Example: $1,239.95 a month reaches $100,000 in five years",
    text: [
      `Take a target of $100,000, $10,000 already saved, a 6% annual return and a five-year horizon. At that return the $10,000 grows to $13,489 without any further deposits.`,
      `That leaves $86,511 to be contributed. Spread evenly over sixty months, and with the return applied to earlier deposits as well, the required contribution is $1,239.95 a month.`
    ]
  },
  interpret: [
    `The return assumption dominates the answer. Doubling the assumed return can cut the required deposit by a quarter, which is why a projection is only as good as its weakest assumption.`,
    `Deposits made earlier earn more than those made later, so starting sooner usually lowers the required monthly amount even at a lower rate.`,
    `For an emergency fund, use a low or zero return. The goal is liquidity, and a projection built on market returns is the wrong tool for money you may need next month.`
  ],
  assumptions: [
    `The projection assumes a constant return, monthly compounding, no tax on the gains and deposits made at the end of each month. Deposits at the start of the month would earn one extra period.`,
    `It does not model fees, changing rates, inflation or irregular income. A salary bonus or irregular work makes real contributions uneven.`,
    `Returns are not guaranteed. A savings account rate is set by the institution; an investment return is an estimate and can be negative.`
  ],
  faqs: [
    { q: "How much do I need to save each month for my goal?", a: "Divide the target by the time you have, then let the return do part of the work. On a $100,000 goal in five years from $10,000 at 6%, the required figure is about $1,240 a month." },
    { q: "Does a higher return really reduce how much I save?", a: "Yes, and materially. The balance you already have is growing alongside your deposits, so a higher return lowers the amount you need to contribute." },
    { q: "Should I include inflation in this?", a: "For a short horizon, not much matters. Over ten years or more, a target expressed in today's money needs a higher nominal amount to buy the same thing later." },
    { q: "What is the safest return to assume?", a: "For an emergency fund, zero or the posted savings rate. For a goal more than five years away, a conservative market rate is more honest than the last year's best performing fund." },
    { q: "Should I save the target or the target plus a buffer?", a: "Add a buffer. Goals tend to move, and a target reached with nothing to spare tends to be the one that gets quietly reduced." },
    { q: "Is it better to save earlier or save more?", a: "Earlier is usually more powerful, because the money has longer to work. A small amount started years ago can beat a much larger amount started late at a lower rate." }
  ],
  sources: [
    { name: "CFPB: What is compound interest?", url: "https://www.consumerfinance.gov/ask-cfpb/what-is-compound-interest-en-1961/" },
    { name: "CFPB: What is a personal loan?", url: "https://www.consumerfinance.gov/ask-cfpb/what-is-a-personal-loan-en-1361/" }
  ],
  reviewed: "2026-10-04",
  topic: "finance"
};