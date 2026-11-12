export default {
  title: "Credit Card Payoff Calculator",
  desc: "See how long a credit card takes to clear at the minimum payment, and what paying above that minimum saves in time and interest.",
  intro: [
    `This calculator uses a monthly planning model: it applies one twelfth of the entered annual rate to the balance, then subtracts the fixed payment. Card issuers commonly calculate interest from a daily periodic rate and an average daily balance, so statement results can differ with transaction dates, payment timing, fees and the issuer's method.`,
    `The gap between two fixed payments can be much larger than it looks. In this model, an $8,000 balance at 22.99% paid at $200 a month takes 77 months and costs about $7,323 of interest, compared with 31 months and about $2,626 at $350. These are fixed-payment scenarios; an issuer's required minimum may change as the balance changes.`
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
      `Paying $350 a month clears it in 31 months with $2,625.63 of interest. Raising the fixed monthly payment by $150 reduces the modeled interest by $4,697.06 and shortens payoff by 46 months. Because the balance clears sooner, total dollars paid are lower, not $4,650 higher.`
    ]
  },
  interpret: [
    `When additional payments reduce principal earlier, less balance remains to accrue interest. Confirm how your issuer applies payments and whether any promotional or deferred-interest terms affect the account.`,
    `Minimum-payment formulas vary by issuer and can change with the balance, interest, fees and past-due amounts. The two payment fields here are fixed amounts for comparison, not a prediction of future statement minimums.`,
    `A late or missed payment can add fees, affect promotional terms or lead to other account consequences. Use the card agreement and current statement for the amounts and dates that control your account.`
  ],
  assumptions: [
    `The calculation assumes a fixed annual rate, no further spending and equal monthly payments, with interest approximated monthly as APR divided by 12.`,
    `Actual cards commonly use daily periodic rates and average daily balances. Payment timing, purchases, fees, grace-period rules and rounding can make statements differ from this estimate.`,
    `It does not model changing minimum payments, promotional or deferred-interest terms, balance transfers, penalty pricing, annual fees or hardship plans.`
  ],
  faqs: [
    { q: "How long does it take to pay off a credit card?", a: "It depends on the balance, rate, payment and whether new charges or fees occur. In this fixed-payment model, an $8,000 balance at 22.99% paid at $200 a month takes 77 months. Your statement can differ because issuers commonly calculate interest daily." },
    { q: "Is it better to pay the minimum or a fixed amount?", a: "Paying more than the required minimum generally reduces principal sooner and lowers interest, provided no new charges replace the amount repaid. In the displayed scenario, $350 rather than $200 saves about $4,697 of modeled interest and clears the card 46 months sooner." },
    { q: "Why can credit card interest become expensive?", a: "A high rate applied to a balance that falls slowly can produce substantial interest over time. Issuers commonly use a daily periodic rate, while this calculator provides a monthly approximation for planning." },
    { q: "Does paying extra early reduce total interest?", a: "Generally yes when the extra amount is applied to principal: a smaller balance remains to accrue future interest. Check the card agreement for payment-allocation and promotional-term details." },
    { q: "Does paying off a card early have a penalty?", a: "U.S. consumer credit cards generally do not charge a prepayment penalty, but review your card agreement and any promotional or deferred-interest terms before relying on that general rule." },
    { q: "Should I pay off cards before investing?", a: "That decision depends on the card rate, investment risk, taxes, emergency savings and your broader finances. This calculator compares card-payment scenarios; it does not determine an investment strategy." }
  ],
  sources: [
    { name: "CFPB: What is a credit card?", url: "https://www.consumerfinance.gov/ask-cfpb/what-is-a-credit-card-en-47/" },
    { name: "CFPB: What does paying the minimum payment mean?", url: "https://www.consumerfinance.gov/ask-cfpb/what-does-paying-the-minimum-payment-mean-en-77/" }
  ],
  reviewed: "2026-11-12",
  topic: "finance"
};