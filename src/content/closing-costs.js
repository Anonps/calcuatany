export default {
  title: "Mortgage Closing Costs and Cash-to-Close Calculator",
  desc: "Estimate gross and net mortgage closing costs, seller or lender credits, down payment, loan amount and total cash needed at closing.",
  intro: [
    `Cash to close is not the same as closing costs. Cash to close generally combines the down payment with net closing charges after seller and lender credits. This calculator separates those amounts so a buyer can see the estimated loan, gross costs, credits, net costs and cash required.`,
    `Closing disclosures can include lender charges, points, appraisal, inspection, title services, government recording charges, prepaid insurance, prepaid interest, property-tax reserves and escrow deposits. Some are service fees; others are advance payments or reserves. The labels here are planning categories, not a replacement for the Loan Estimate or Closing Disclosure.`
  ],
  steps: [
    `Enter the home price and down payment. The calculator rejects a down payment above the price.`,
    `Enter loan-origination charges and discount points as dollar amounts.`,
    `Add appraisal and inspection, title services, recording or government charges and HOA-related charges.`,
    `Enter prepaid homeowner insurance and any prepaid tax, interest or escrow funding.`,
    `Enter seller and lender credits. Credits cannot exceed the gross costs entered in this simplified model.`,
    `Read estimated cash to close as down payment plus net closing costs.`
  ],
  example: {
    title: "Example: $86,670 estimated cash to close",
    text: [
      `On a $400,000 home with $80,000 down, enter $1,800 for origination, $650 for appraisal and inspection, $2,200 for title, $470 for recording, $1,200 for prepaid insurance and $350 for HOA or other charges. Gross costs are $6,670.`,
      `With no credits, net costs are also $6,670 and estimated cash to close is $86,670. A $2,000 seller credit would reduce net costs to $4,670 and estimated cash to close to $84,670 in this model.`
    ]
  },
  interpret: [
    `Gross closing costs are the entered charges before credits. Net closing costs subtract seller and lender credits.`,
    `Prepaids and escrow funding are cash required at closing but are not necessarily fees paid to originate or transfer the loan. Keeping them visible avoids understating cash needs while preserving that distinction.`,
    `Compare the result with the official Loan Estimate and later Closing Disclosure. Ask the lender or settlement agent about differences rather than assuming every line can be negotiated.`
  ],
  assumptions: [
    `All inputs are dollar amounts. Percentage-based points and transfer taxes must be converted before entry.`,
    `Credits reduce entered costs but not the down payment. Actual programs and loan rules can restrict which costs credits may cover.`,
    `Earnest money, deposits already paid, financing of costs, prorations, refunds and cash reserves required after closing are not modeled.`,
    `The result is an estimate and does not determine the legally required cash-to-close figure.`
  ],
  faqs: [
    { q: "What is the difference between closing costs and cash to close?", a: "Closing costs are transaction charges and prepaids. Cash to close generally includes the down payment plus net costs, adjusted for credits, deposits and prorations. This calculator models down payment plus net entered costs." },
    { q: "Do seller credits reduce my down payment?", a: "Usually they apply to eligible closing costs rather than the required down payment, subject to loan-program limits. The calculator therefore subtracts credits from costs only." },
    { q: "Are prepaid taxes and insurance closing fees?", a: "They are often included in the cash-to-close section, but they are advance payments or escrow funding rather than compensation for originating the loan." },
    { q: "Can I shop for title and settlement services?", a: "Some services may be shoppable while others may be selected or restricted by the transaction and local rules. Check the provider list and disclosures rather than assuming a charge is fixed." },
    { q: "Can closing costs be financed?", a: "Sometimes, depending on the transaction and loan program, but financing increases the borrowed amount and interest. This calculator assumes net costs are paid in cash." },
    { q: "Why can the final figure differ from this estimate?", a: "Prorated taxes, prepaid interest, escrow reserves, deposits already paid, credits and final service invoices can change before closing." }
  ],
  sources: [
    { name: "CFPB: What are closing costs?", url: "https://www.consumerfinance.gov/ask-cfpb/what-are-closing-costs-en-92/" },
    { name: "CFPB: Explore the Loan Estimate", url: "https://www.consumerfinance.gov/owning-a-home/loan-estimate/" },
    { name: "CFPB: Explore the Closing Disclosure", url: "https://www.consumerfinance.gov/owning-a-home/closing-disclosure/" }
  ],
  reviewed: "2026-10-06",
  topic: "finance"
};
