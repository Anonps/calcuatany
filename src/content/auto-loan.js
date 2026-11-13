export default {
  title: "Car Loan Payment Calculator",
  desc: "Estimate a car-loan payment from vehicle price, sales tax, fees, cash down, trade value, trade payoff, rate and term.",
  intro: [
    `A trade-in's value and its loan payoff are different. The value reduces the purchase balance, while an unpaid loan balance must be settled and may be rolled into the new loan. This calculator keeps both visible and reports the resulting net trade equity.`,
    `Sales-tax treatment also varies. Some jurisdictions tax the full taxable purchase price, while others allow an eligible trade-in credit. Select the treatment that matches your quote, then compare the estimate with the dealer's buyer's order and lender disclosure.`
  ],
  steps: [
    `Enter the negotiated vehicle price before tax.`,
    `Enter the cash down payment, trade-in value and any amount still owed on the trade. If there is no trade, leave both trade fields at zero.`,
    `Add taxable or financed dealer, title and registration fees. Do not include a fee twice if it is already in the vehicle price.`,
    `Enter the sales-tax rate and choose whether the trade-in reduces the taxable amount where you are buying.`,
    `Enter the loan's annual interest rate and term. Review amount financed and total interest, not only the monthly payment.`
  ],
  example: {
    title: "Example: trade equity and financed fees",
    text: [
      `For a $30,000 vehicle, $3,000 cash down, no trade, no fees, 7% tax, 6% APR and 60 months, the estimated tax is $2,100 and the amount financed is $29,100. The estimated payment is $562.58 per month, total scheduled loan payments are $33,755.07, and modeled interest is $4,655.07.`,
      `If a trade is worth $8,000 but has a $5,000 payoff, its net equity is $3,000. The payoff is added and the full trade value is subtracted. Whether the trade also lowers sales tax depends on the selected tax treatment.`
    ]
  },
  interpret: [
    `Amount financed includes the vehicle, entered fees, estimated tax and trade payoff, less cash down and trade value.`,
    `Negative trade equity occurs when the payoff exceeds the trade value. Rolling it into a new loan raises both the principal and interest.`,
    `A longer term may reduce the payment while increasing total interest and the time during which the loan balance could exceed the vehicle's value.`
  ],
  assumptions: [
    `The rate is fixed and payments are equal each month. Payments are assumed to begin one month after financing.`,
    `The selected trade-in tax treatment is a user assumption; eligibility and taxable fees vary by jurisdiction and transaction.`,
    `Manufacturer rebates, cash incentives, documentation rules, optional products and taxes on individual fees are not modeled separately.`,
    `The calculation does not estimate insurance, maintenance, fuel, depreciation, late charges or early-payoff terms.`
  ],
  faqs: [
    { q: "What is net trade equity?", a: "It is trade-in value minus the loan payoff. Positive equity reduces the new financing need; negative equity increases it if rolled into the new loan." },
    { q: "Why is trade value separate from trade payoff?", a: "The dealer gives value for the vehicle, but an existing lender must still receive the payoff. Subtracting only the value would understate the new loan when money remains owed." },
    { q: "Does a trade-in always reduce sales tax?", a: "No. Rules and eligibility vary. Use the selector to match the tax treatment shown in your transaction documents." },
    { q: "Should fees be included?", a: "Include fees that will be financed or included in the taxable purchase calculation, but avoid entering amounts already included in the negotiated price." },
    { q: "Should I compare loans by payment?", a: "Compare APR, term, amount financed, total interest and any prepayment terms as well as payment. A longer loan can make the payment look smaller while costing more." },
    { q: "Can this calculate a lease?", a: "No. Leases use different inputs, including residual value, money factor and mileage terms." }
  ],
  sources: [
    { name: "CFPB: Auto loan shopping", url: "https://www.consumerfinance.gov/consumer-tools/auto-loans/" },
    { name: "FTC: Financing or leasing a car", url: "https://consumer.ftc.gov/articles/financing-or-leasing-car" }
  ],
  reviewed: "2026-10-06",
  topic: "finance"
};
