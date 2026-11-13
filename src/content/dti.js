export default {
  title: "Debt to Income Ratio Calculator",
  desc: "Calculate your debt-to-income ratio and compare your monthly debts with common planning references. Actual lending criteria vary by lender and loan program.",
  intro: [
    `The debt-to-income ratio (DTI) is the share of your gross monthly income that goes to monthly debt payments. It is calculated as housing costs plus other required monthly debts, divided by gross income before tax, expressed as a percentage.`,
    `The calculator compares your result with 28%, 36% and 43% as planning references, not guaranteed approval limits. Lenders set criteria by loan type and consider other information such as credit history, down payment, reserves and the stability of documented income. The Consumer Financial Protection Bureau advises that DTI limits vary by lender and loan product.`
  ],
  steps: [
    `Enter your "Gross monthly income" — income before tax and deductions that you can document for planning purposes.`,
    `Add "Housing costs / month": the applicable monthly housing expense for the scenario you are evaluating, such as rent or the expected mortgage-related payment.`,
    `Add "Other monthly debts": car loans, student loans, credit card minimums, personal loans and other required monthly debt payments.`,
    `Read the "DTI ratio", then compare it with the three planning-reference rows. If your debts exceed a reference, the row shows the monthly reduction needed to reach that percentage while income stays unchanged.`
  ],
  example: {
    title: "Example: a household at 53.3% debt-to-income",
    text: [
      `Suppose gross monthly income is $6,000, housing costs are $2,400 and other debts total $800. Total monthly debts are $3,200, and $3,200 divided by $6,000 is 53.3%.`,
      `At the 43% planning reference, 43% of $6,000 is $2,580. The household's $3,200 of monthly debt is therefore $620 over that reference if income stays unchanged. This is the required reduction in monthly debt payments, not an income figure.`,
      `If the same $3,200 of monthly debt stays unchanged instead, the gross monthly income needed to equal a 43% ratio is $3,200 ÷ 0.43 = $7,441.86. Compared with $6,000, that is approximately $1,441.86 in additional gross monthly income. Both comparisons are planning estimates, not predictions of approval; a lender applies the criteria for the specific loan product and reviews the full application.`
    ]
  },
  interpret: [
    `DTI measures required monthly debt relative to gross income; it does not show whether payments are on time or whether the rest of a household budget is comfortable. Two applicants with the same ratio can receive different decisions because other underwriting factors differ.`,
    `A lower DTI generally leaves more room for a new payment, but no percentage shown here guarantees approval. Ask a prospective lender which expenses it includes and which limit applies to the specific product.`,
    `Use the dollar comparisons to test scenarios, such as reducing a required payment or increasing documented gross income. Do not treat them as instructions to restructure debt without comparing total cost, fees and repayment time.`
  ],
  assumptions: [
    `The calculation assumes stable gross income and treats each entered amount as a required monthly payment. A lender may calculate income or debts differently after reviewing documentation.`,
    `It does not model credit history, down payment, cash reserves, property details, loan pricing or program-specific underwriting rules.`,
    `The 28%, 36% and 43% values are comparison points only. Criteria vary by lender, loan program, location and applicant circumstances.`
  ],
  faqs: [
    { q: "What DTI do lenders want?", a: "There is no single limit for every lender or loan. A lower ratio generally leaves more room for a new payment, but the applicable criteria depend on the product and the rest of the application. Ask the lender which DTI calculation and threshold it uses." },
    { q: "Is 43% the maximum allowed?", a: "No universal maximum can be inferred from this calculator. It shows 43% as a planning reference, but lenders and loan programs can use different criteria and consider compensating factors or other requirements." },
    { q: "Should I use gross or take-home income?", a: "Use gross monthly income for this DTI estimate because DTI is generally expressed using income before taxes and deductions. A lender determines which income is eligible and how it must be documented." },
    { q: "Does rent count in my debt-to-income ratio?", a: "Treatment depends on the purpose of the calculation and the lender's method. For your own budget, include the housing payment relevant to the scenario. For a mortgage application, use the proposed housing expense and confirm with the lender which current obligations it also counts." },
    { q: "How can I lower my DTI?", a: "Reducing required monthly debt payments or increasing eligible documented income lowers the ratio. Compare total interest, fees and repayment time before refinancing or extending a debt merely to reduce its monthly payment." },
    { q: "Does a high DTI automatically stop me from buying a home?", a: "Not by itself in every case. DTI is one part of underwriting, and criteria vary by lender and loan program. A lender can explain the options and documentation that apply to your circumstances." }
  ],
  sources: [
    { name: "Consumer Financial Protection Bureau: What is a debt-to-income ratio?", url: "https://www.consumerfinance.gov/ask-cfpb/what-is-a-debt-to-income-ratio-en-1791/" }
  ],
  reviewed: "2026-10-06",
  topic: "finance"
};
