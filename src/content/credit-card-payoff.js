export default {
  title: "Credit Card Payoff Calculator",
  desc: "See how long a credit card takes to clear at the minimum payment, and what paying above that minimum saves in time and interest.",
  intro: [
    `A credit card balance is repaid by the balance each month growing by one twelfth of the annual rate and then being reduced by whatever you pay. At a minimum payment the second part is much smaller than the first, so the balance falls slowly and the interest charged on the remaining balance keeps compounding. The schedule is a balance(t) = balance(t−1)·(1 + r/12) − payment, and it is the same formula a loan uses with a far higher rate.`,
    `The gap between a minimum payment and a fixed one is usually much larger than it looks. On an $8,000 balance at 22.99%, paying $200 a month takes 77 months and costs $7,323 of interest, against 31 months and $2,626 at $350. The minimum payment on a high-rate balance is close to a description of how the interest compounds, which is why balance after balance survives on minimum payments alone.`
  ],
  steps: [
    `Enter the "Card balance" outstanding today, not the original limit.`,
    `Enter the "Annual interest rate", which is the APR shown on the statement.`,
    `Enter your "Current monthly payment". This is the baseline the calculator compares against.`,
    `Enter what you will "actually pay" instead. A lower payment may take longer but does not necessarily make the balance grow; the calculator separately checks whether each payment covers the first month's interest and reports "No payoff" when it does not.`
  ],
  example: {
    title: "Example: $8,000 at 22.99% costs $7,323 of interest at the minimum",
    text: [
      `Take an $8,000 balance at 22.99%. At $200 a month the card takes 77 months to clear and the interest comes to $7,322.69, meaning the total paid is more than $15,300 for an $8,000 debt.`,
      `Paying $350 a month clears it in 31 months with $2,625.63 of interest. The extra $150 a month is $4,650 more in payments, and it removes $4,697 of interest and saves over three years.`
    ]
  },
  interpret: [
    `Card APRs compound monthly and have no prepayment penalty, which makes them the clearest case where paying extra reliably removes cost.`,
    `A minimum payment is set at roughly the interest plus one percent of the balance, so on a high-rate card it covers the interest and barely dents the principal.`,
    `Paying the minimum does not restart the clock if you miss, and a late payment can trigger a fee and a penalty rate that compounds everything shown here.`
  ],
  assumptions: [
    `The calculation assumes a fixed rate, no further spending on the card, and equal payments each month.`,
    `It does not model promotional rates, balance transfers, a change in the rate after a missed payment, or annual fees.`,
    `It does not model hardship plans or balance protection, where the rate is reduced but fees continue to accrue.`
  ],
  faqs: [
    { q: "How long does it take to pay off a credit card?", a: "At the minimum payment on a high-rate balance, a long time. An $8,000 balance at 22.99% paid at $200 a month takes 77 months, because the interest charged each month is close to the payment itself." },
    { q: "Is it better to pay the minimum or a fixed amount?", a: "A fixed amount above the minimum. On an $8,000 balance at 22.99%, paying $350 rather than $200 saves about $4,700 of interest and clears the card more than three years sooner." },
    { q: "Why is credit card interest so damaging?", a: "Because the rate compounds monthly against a balance that stays high when only the minimum is paid. Each month adds interest on the interest already charged." },
    { q: "Does paying extra early reduce total interest?", a: "Yes, substantially, and by more than the extra cash suggests. You stop paying interest on money you no longer owe for every remaining month of what would have been the term." },
    { q: "Does paying off a card early have a penalty?", a: "Credit cards do not carry prepayment penalties, unlike many other loans. This is one of the clearest cases where paying ahead removes cost with no charge for doing it." },
    { q: "Should I pay off cards before investing?", a: "It depends on the rate. At a card rate of 20% or more, the guaranteed saving usually beats the expected return on an investment, though it is not risk-free in the other direction." }
  ],
  sources: [
    { name: "CFPB: What is a credit card?", url: "https://www.consumerfinance.gov/ask-cfpb/what-is-a-credit-card-en-47/" },
    { name: "CFPB: Debt collection", url: "https://www.consumerfinance.gov/consumer-tools/debt-collection/" }
  ],
  reviewed: "2026-10-05",
  topic: "finance"
};