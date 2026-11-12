export default {
  title: "PMI Calculator - Private Mortgage Insurance Cost",
  desc: "Estimate private mortgage insurance on a home loan, how much it costs each month, and when you can ask the lender to remove it.",
  intro: [
    `Private mortgage insurance is a monthly premium that many conventional lenders require when the down payment is less than 20% of the purchase price. It protects the lender, not the borrower. Under the U.S. Homeowners Protection Act, an eligible borrower may generally request cancellation at 80% of the original value, while automatic termination is generally tied to the scheduled date the balance reaches 78%, provided the loan is current. The premium estimate is the loan amount multiplied by the annual PMI rate, divided by twelve.`,
    `The cost is easy to underestimate. On a $350,000 home with $17,500 down, the loan is $332,500 and a 0.6% annual rate adds $166.25 to the initial monthly payment. If the premium continues through the scheduled 78% automatic-termination point, a borrower with a 5% down payment can pay it for more than eleven years — roughly $22,400 in this example. A successful cancellation request at the earlier 80% point would reduce that amount.`
  ],
  steps: [
    `Enter the "Home price" and your planned "Down payment". A down payment under 20% commonly leads to PMI on a conventional loan, but the actual requirement depends on the loan program and lender.`,
    `Set the "Interest rate" and "Loan term" for the loan itself. These decide how quickly the balance falls, and therefore how long the modeled premium lasts.`,
    `Enter the quoted "PMI rate / year" for a conventional loan. The premium varies with factors such as credit profile and loan-to-value. Set it to zero when no monthly PMI applies; government-backed programs can have different fees and insurance rules that this calculator does not model.`,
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
    `Monthly borrower-paid PMI is generally a cost rather than principal repayment. Ending coverage stops future monthly premiums; it does not ordinarily return premiums already used to provide coverage. Refund treatment can differ for upfront or single-premium arrangements, so check the loan documents.`,
    `The quoted rate can vary with factors such as credit profile and loan-to-value. Compare the lender's actual disclosures rather than treating the example rate as an offer.`,
    `For many covered U.S. conventional mortgages, you may request cancellation once the scheduled balance reaches 80% of the original value if eligibility conditions are met. Automatic termination is generally tied to the scheduled 78% date when the loan is current; these are different milestones.`
  ],
  assumptions: [
    `The calculation assumes a fixed rate, equal monthly payments and no additional principal. Extra payments shorten the PMI period and reduce the total cost.`,
    `It does not model an annual PMI rate that changes with your credit score, or a lender that charges PMI for the full term rather than to 78%.`,
    `Cancellation rules and the automatic-removal requirement are set by law in the United States. If you are outside the US, treat the 78% threshold as an illustration rather than a rule.`
  ],
  faqs: [
    { q: "At what down payment do I not need PMI?", a: "On many conventional purchase loans, a down payment of 20% or more avoids borrower-paid PMI. Below that level it is commonly required, but lender and loan-program rules vary; government-backed programs use different insurance or fee structures." },
    { q: "How much does PMI typically cost per month?", a: "Usually between 0.3% and 1.5% of the loan amount per year, divided by twelve. On a $332,500 loan at 0.6% that is about $166 a month." },
    { q: "When does PMI get removed?", a: "For many U.S. conventional mortgages covered by the Homeowners Protection Act, you may request cancellation at the scheduled 80% balance point if you meet the conditions. Automatic termination generally occurs at the scheduled 78% point when the loan is current. Contact your servicer because loan type, payment history, liens and property-value requirements can affect cancellation." },
    { q: "Does PMI protect me or the lender?", a: "The lender. It reimburses them if the property forecloses, which is why it does not fall away simply because the property has risen in value." },
    { q: "Can I pay PMI upfront instead?", a: "Some lenders offer single-premium or split-premium structures instead of entirely monthly premiums. Their total cost, financing treatment and refund terms can differ, so compare the written disclosures and consider how long you expect to keep the loan." },
    { q: "Does paying extra reduce my PMI?", a: "Yes. Extra principal lowers the balance faster, so the threshold arrives sooner and the total premium falls." }
  ],
  sources: [
    { name: "CFPB: Getting rid of your mortgage", url: "https://www.consumerfinance.gov/ask-cfpb/how-do-i-get-rid-of-my-mortgage-en-1793/" },
    { name: "CFPB: What is a mortgage?", url: "https://www.consumerfinance.gov/ask-cfpb/what-is-a-mortgage-en-101/" }
  ],
  guide: { name: "Full guide: What is PMI and when does it end?", url: "/guides/pmi-guide/" },
  reviewed: "2026-11-12",
  topic: "finance"
};