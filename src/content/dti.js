export default {
  title: "Debt to Income Ratio Calculator",
  desc: "Calculate your debt-to-income ratio and see how lenders judge your borrowing capacity against the 28, 36 and 43 per cent thresholds.",
  intro: [
    `The debt-to-income ratio is the share of your gross monthly income that goes to monthly debt payments. It is calculated as housing costs plus all other monthly debts, divided by gross income before tax, expressed as a percentage. Most mortgage lenders treat 28% as a comfort guideline, 36% as a workable upper limit, and 43% as the absolute ceiling set by qualified mortgage rules in the United States.`,
    `A ratio is judged in two directions. A ratio that is too low means the lender thinks you could support more debt, and a ratio above the ceiling means the loan is unlikely to be approved regardless of your credit score. Gross income is used rather than take-home pay, which is why a household can feel financially comfortable and still be told it has too much debt.`
  ],
  steps: [
    `Enter your "Gross monthly income" — the amount before tax and deductions, including all sources of income you could document to a lender.`,
    `Add "Housing costs / month": mortgage principal and interest, rent, property tax, homeowners or renters insurance and HOA dues.`,
    `Add "Other monthly debts": car loans, student loans, credit card minimums, personal loans and any other required monthly payment.`,
    `Read the "DTI ratio", then check each guideline line, which shows whether you are inside it and, if not, by how much you are over.`
  ],
  example: {
    title: "Example: a household at 53.3% debt-to-income",
    text: [
      `Suppose gross monthly income is $6,000, housing costs are $2,400 and other debts come to $800. Total monthly debts are $3,200, and 3,200 divided by 6,000 is 53.3%.`,
      `That is above the 43% ceiling by $1,220 a month. The household would need to reduce debts or increase documented income by at least that amount before a mortgage lender would treat the application as conventionally underwritten.`
    ]
  },
  interpret: [
    `The ratio says nothing about whether you are paying on time. Two people with the same 35% ratio can have very different credit histories, and the ratio is only one input among several.`,
    `Lenders generally prefer a DTI below 36% and often prefer to see reserves or a larger down payment when it is above 30%.`,
    `Renters with no debt at all will show a ratio of zero. That is a strong position, but it also means lenders will model a rent payment when qualifying you for a mortgage.`
  ],
  assumptions: [
    `The calculation assumes stable gross income and treats each debt as a required monthly payment. Cards paid off in full each month are usually counted at a small expected payment rather than zero.`,
    `It does not model income from self-employment, which lenders often average over two years, or assets that could offset a high ratio.`,
    `The 28%, 36% and 43% thresholds reflect US mortgage underwriting practice. Other lenders and other countries use different limits.`
  ],
  faqs: [
    { q: "What DTI do lenders want?", a: "Most prefer a ratio below 36% for a comfortable application and use 43% as the ceiling for qualified mortgages in the United States. Under 28% is generally treated as strong." },
    { q: "Is 43% the maximum allowed?", a: "It is the ceiling most US qualified mortgage rules assume. Above it, a lender can still lend but the loan generally no longer qualifies as a conventional conforming mortgage, which means stricter underwriting or a different product." },
    { q: "Should I use gross or take-home income?", a: "Use gross income. Lenders qualify on income before tax and deductions, which is why your DTI can look higher than the share of your actual pay that goes to debt." },
    { q: "Does rent count in my debt-to-income ratio?", a: "When you are applying for a mortgage, yes — the lender adds a rent estimate to your debts to work out what you could afford. While renting, your actual rent is your housing cost." },
    { q: "How do I lower my DTI quickly?", a: "Pay down a small balance with high monthly cost relative to its size, or increase documented income. Refinancing a vehicle into a longer term also lowers the monthly figure." },
    { q: "Does a high DTI stop me from buying a home?", a: "Not necessarily. It limits the size of the loan a lender will approve, and some buyers choose a larger down payment or a lower purchase price to bring the ratio down instead." }
  ],
  sources: [
    { name: "Consumer Financial Protection Bureau: What is a debt-to-income ratio?", url: "https://www.consumerfinance.gov/ask-cfpb/what-is-a-debt-to-income-ratio-en-1791/" }
  ],
  reviewed: "2026-10-04",
  topic: "finance"
};