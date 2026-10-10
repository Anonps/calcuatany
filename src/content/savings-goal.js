export default {
  title: "Savings Goal Calculator",
  desc: "Calculate the monthly deposit required for a target date, project your own monthly amount and estimate how long the goal takes at an assumed return.",
  intro: [
    `This calculator combines the future value of current savings with end-of-month deposits. The projection is FV = P(1+i)^n + d[((1+i)^n − 1)/i], where P is current savings, d is the monthly deposit, i is the monthly return and n is the number of months.`,
    `It answers two separate questions correctly: the deposit required to hit a target by the selected date, and the time needed when you enter your own monthly saving. The timeline is simulated month by month rather than estimated by dividing a future shortfall by today's deposit.`
  ],
  steps: [
    `Enter the target amount and current savings.`,
    `Enter an annual return assumption. Use zero when you do not want growth included.`,
    `Choose the years available. The required monthly deposit assumes contributions arrive at the end of each month.`,
    `Optionally enter your actual monthly saving. The calculator then shows the projected balance at the chosen date, surplus or shortfall, and estimated months to the goal.`,
    `Compare the required monthly amount with your actual amount and adjust the date, target or contribution rather than relying on an aggressive return assumption.`
  ],
  example: {
    title: "Example: reaching $100,000 in five years",
    text: [
      `With a $100,000 target, $10,000 already saved, a 6% nominal annual return and five years, current savings grow to about $13,488.50 without new deposits.`,
      `The required end-of-month contribution is about $1,239.95. At a zero return, the same goal requires exactly $1,500 per month because the remaining $90,000 is divided across 60 deposits.`
    ]
  },
  interpret: [
    `"Required each month" solves for the contribution needed by the selected date.`,
    `When you enter your own monthly amount, "Projected difference" states the expected surplus or shortfall at that date, while "Months to goal" follows the balance beyond that date if necessary.`,
    `A timeline driven only by assumed growth can be very long and uncertain. A positive return is not a substitute for a contribution plan.`
  ],
  assumptions: [
    `The annual return is converted to a monthly rate by dividing by twelve, remains constant and is applied before each end-of-month deposit.`,
    `The zero-rate case is calculated separately, avoiding division by zero.`,
    `The timeline simulation is capped at 120 years and assumes no withdrawals, taxes, fees, inflation or missed contributions.`,
    `Investment returns are uncertain and can be negative. Savings-account rates can also change.`
  ],
  faqs: [
    { q: "What happens if I enter a 0% return?", a: "Current savings do not grow, and the required amount is the remaining target divided by the number of monthly deposits. The calculator handles this directly without a formula error." },
    { q: "How is months to goal calculated?", a: "The balance is simulated one month at a time: apply one month of assumed return, add the monthly deposit, then check whether the target has been reached." },
    { q: "Why can months to goal exceed the selected date?", a: "The selected date determines the required contribution and projected balance. Your own contribution may be smaller, so the timeline continues until it reaches the goal." },
    { q: "Are deposits made at the beginning or end of each month?", a: "At the end. Beginning-of-month deposits would receive one extra period of growth and require a slightly smaller amount." },
    { q: "Should inflation be included?", a: "If the target is stated in today's purchasing power, increase the future target for expected inflation or use a separate inflation calculation. This tool treats the target as a nominal amount." },
    { q: "What return should I assume?", a: "Use a rate appropriate to the account and time horizon, then test a conservative case. For money that must be available on a fixed date, avoid relying on uncertain market returns." }
  ],
  sources: [
    { name: "CFPB: What is compound interest?", url: "https://www.consumerfinance.gov/ask-cfpb/what-is-compound-interest-en-1961/" },
    { name: "Investor.gov: Compound Interest Calculator", url: "https://www.investor.gov/financial-tools-calculators/calculators/compound-interest-calculator" }
  ],
  reviewed: "2026-10-06",
  topic: "finance"
};
