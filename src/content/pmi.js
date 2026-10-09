export default {
  title: "PMI Calculator - Private Mortgage Insurance Cost",
  desc: "Estimate private mortgage insurance on a home loan, how much it costs each month, and when you can ask the lender to remove it.",
  intro: [
    `Private mortgage insurance is a monthly premium that many conventional lenders require when the down payment is less than 20% of the purchase price. It protects the lender, not the borrower. Under the U.S. Homeowners Protection Act, an eligible borrower may generally request cancellation at 80% of the original value, while automatic termination is generally tied to the scheduled date the balance reaches 78%, provided the loan is current. The premium estimate is the loan amount multiplied by the annual PMI rate, divided by twelve.`,
    `The cost is easy to underestimate. On a $350,000 home with $17,500 down, the loan is $332,500 and a 0.6% annual rate adds $166.25 to the initial monthly payment. If the premium continues through the scheduled 78% automatic-termination point, a borrower with a 5% down payment can pay it for more than eleven years — roughly $22,400 in this example. A successful cancellation request at the earlier 80% point would reduce that amount.`
  ],
  steps: [
    `Enter the "Home price" and your planned "Down payment". A down payment under 20% triggers PMI; at 20% or more it is normally not required at all.`,
    `Set the "Interest rate" and "Loan term" for the loan itself. These decide how quickly the balance falls, and therefore how long the premium lasts.`,
    `Enter the "PMI rate / year". Typical ranges are 0.3% to 1.5% of the loan amount, with credit score and loan-to-value driving the price. Set it to zero to model an exemption such as a VA loan.`,
    `Compare "Estimated request point" with "Estimated automatic termination". The first models the scheduled balance reaching 80% of the original price; the second models the scheduled 78% point. "Estimated PMI through 78% point" is a conservative projection that assumes the displayed premium continues until automatic termination.`
  ],
  example: {
    title: "Example: a 5% down payment carrying PMI for 135 months",
    text: [
      `Suppose the home costs $350,000, the down payment is $17,500, the rate is 6.5% over 30 years and the PMI rate is 0.6%. The loan amount is $332,500, so the monthly premium is $166.25.`,
      `The cancellation threshold is 78% of $350,000, which is $273,000. At that payment the balance falls below $273,000 after 135 months, so the total premium over the life of the PMI is about $22,444 — a sum that is easy to overlook when comparing offers on the note rate alone.`
    ]
  },
  interpret: [
    `PMI is refundable in the sense that it stops, but the premium already paid is not recovered. It is a cost of borrowing less than 20% down, and comparing it against a larger down payment is usually the cheapest way to avoid it.`,
    `The rate itself moves with credit score and loan-to-value, so a borrower who improves their score before applying often pays a meaningfully lower premium for the same loan.`,
    `For many covered U.S. mortgages, you may request cancellation once the scheduled balance reaches 80% of the original value if eligibility conditions are met. Automatic termination is generally tied to the scheduled 78% date when the loan is current; these are different milestones.`
  ],
  assumptions: [
    `The calculation assumes a fixed rate, equal monthly payments and no additional principal. Extra payments shorten the PMI period and reduce the total cost.`,
    `It does not model an annual PMI rate that changes with your credit score, or a lender that charges PMI for the full term rather than to 78%.`,
    `Cancellation rules and the automatic-removal requirement are set by law in the United States. If you are outside the US, treat the 78% threshold as an illustration rather than a rule.`
  ],
  faqs: [
    { q: "At what down payment do I not need PMI?", a: "At 20% of the purchase price or more. Under that threshold most conventional lenders require it, although some programs such as VA loans are exempt." },
    { q: "How much does PMI typically cost per month?", a: "Usually between 0.3% and 1.5% of the loan amount per year, divided by twelve. On a $332,500 loan at 0.6% that is about $166 a month." },
    { q: "When does PMI get removed?", a: "For many U.S. conventional mortgages covered by the Homeowners Protection Act, you may request cancellation at the scheduled 80% balance point if you meet the conditions. Automatic termination generally occurs at the scheduled 78% point when the loan is current. Contact your servicer because loan type, payment history, liens and property-value requirements can affect cancellation." },
    { q: "Does PMI protect me or the lender?", a: "The lender. It reimburses them if the property forecloses, which is why it does not fall away simply because the property has risen in value." },
    { q: "Can I pay PMI upfront instead?", a: "Some lenders offer a one-time refundable premium paid at closing instead of monthly. It costs the same overall but avoids the monthly line item, which some borrowers prefer." },
    { q: "Does paying extra reduce my PMI?", a: "Yes. Extra principal lowers the balance faster, so the threshold arrives sooner and the total premium falls." }
  ],
  sources: [
    { name: "CFPB: Getting rid of your mortgage", url: "https://www.consumerfinance.gov/ask-cfpb/how-do-i-get-rid-of-my-mortgage-en-1793/" },
    { name: "CFPB: What is a mortgage?", url: "https://www.consumerfinance.gov/ask-cfpb/what-is-a-mortgage-en-101/" }
  ],
  guide: { name: "Full guide: What is PMI and when does it end?", url: "/pmi-guide/" },
  reviewed: "2026-10-04",
  topic: "finance"
};