export default {
  title: "Debt Consolidation Calculator",
  desc: "See whether consolidating several debts into one cheaper loan lowers the monthly payment, and what it costs across the full term.",
  intro: [
    `Debt consolidation replaces several balances with one, usually at a lower rate because the new loan is secured or the borrower is judged lower risk without card balances on file. The question worth asking is not whether the monthly payment falls but what happens across the whole term. A lower payment achieved by stretching the balance over five more years is a change in schedule rather than a reduction in cost.`,
    `The calculator reports both. On $20,000 spread across three debts paying $530 a month today, refinancing at 9.5% over five years costs $420.04 a month, saving $110 a month and $2,641 in total. That figure is only worth having if the saving is spent rather than absorbed into spending that has grown to fill the old payment.`
  ],
  steps: [
    `Enter the balance and rate for each debt, and what you currently pay each month. Use the real figures from the statements.`,
    `Enter the "New consolidated rate" you have been offered and the "New loan term" in years.`,
    `Read "New monthly payment" against "Payments today" to see the monthly difference either way.`,
    `Check the "Break-even months" and the warning line before deciding. A lower payment on its own does not establish that consolidation saves money.`
  ],
  example: {
    title: "Example: $20,000 at 9.5% over five years costs $420.04 a month",
    text: [
      `Three debts of $8,000 at 22.99%, $7,000 at 9% and $5,000 at 14% total $20,000, currently costing $530 a month. Consolidating at 9.5% over five years gives a payment of $420.04.`,
      `The monthly saving is $109.96, which means the balance could be cleared in about 182 months of saving if nothing else changes. Total interest on the new loan is $5,202.40, and the weighted average rate today was 16.5%.`
    ]
  },
  interpret: [
    `The main risk is that a lower payment gets spent rather than paid off. A payment reduction is only a saving if the difference continues to go against the loan.`,
    `Secured consolidation against a home is cheaper because the lender has collateral, and it puts the property at risk if the new payment is missed.`,
    "Consolidation is rarely worth doing for a single debt with a low rate. The gain comes from having several balances at once, which is what puts them on a credit report in the first place."
  ],
  assumptions: [
    `The calculation assumes a fixed rate on the new loan, equal payments, and no new borrowing on any account afterwards.`,
    "It does not model origination fees, appraisal fees, or any charge for securing the loan against property, which would reduce the saving.",
    "It does not model the credit report effect, which is a large part of why consolidation is offered and which continues after the balances are cleared."
  ],
  faqs: [
    { q: "Is debt consolidation a good idea?", a: "Sometimes. It lowers the rate and simplifies the payments, but a lower monthly payment is not automatically a lower total cost, and the saving is only real if it goes against the loan rather than into spending." },
    { q: "Does consolidating debt lower the total cost?", a: "It can, when the new rate is materially below the old ones and the term does not stretch much further. Stretching the balance to make the payment affordable increases interest even when the rate falls." },
    { q: "What is a good consolidation rate?", a: "Around or below the average rate on the balances being replaced. If the new rate is close to the highest one rather than well below the average, the saving is small or absent." },
    { q: "Does consolidation hurt my credit score?", a: "Applying for it usually causes a short dip, and the effect of the new account on the report continues for as long as it exists, which is why removing old high-rate balances matters more than the short-term movement." },
    { q: "Should I secure a consolidation loan against my home?", a: "It usually carries a lower rate because the lender has collateral. The trade is that the property is at risk if payments are missed, which is a materially different proposition from an unsecured loan." },
    { q: "What is the difference between consolidation and settlement?", a: "Consolidation repays your own debts at a different rate on terms you agree. Settlement involves a third party negotiating with creditors for less than you owe, usually with tax consequences and damage to your credit." }
  ],
  sources: [
    { name: "CFPB: How do I get a debt consolidation loan?", url: "https://www.consumerfinance.gov/ask-cfpb/how-do-i-get-a-debt-consolidation-loan-en-224/" },
    { name: "CFPB: Debt collection", url: "https://www.consumerfinance.gov/consumer-tools/debt-collection/" }
  ],
  reviewed: "2026-10-05",
  topic: "finance"
};