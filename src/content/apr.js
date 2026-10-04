export default {
  title: "APR Calculator - What Your Loan Really Costs",
  desc: "Calculate the annual percentage rate on a loan once origination fees and closing costs are added, and see the true monthly cost.",
  intro: [
    `The annual percentage rate is the yearly cost of a loan including fees, expressed as one percentage. It is higher than the interest rate because the fees you pay at the start reduce the money you actually receive. The APR is the rate at which the net amount you borrow still pays for every instalment, so a loan of $250,000 at 6.000% with $5,000 of fees carries an APR of 6.189% — about 0.19 percentage points more than the headline rate.`,
    `Comparing offers by interest rate alone misses this. A rate that looks lower can be the more expensive loan once origination fees, closing costs or points are counted. Lenders in the United States are required to disclose the APR alongside the note rate precisely so the two can be compared on equal terms.`
  ],
  steps: [
    `Enter the "Loan amount" you are applying for, before any fees are deducted.`,
    `Set the "Loan term" in years and the "Interest rate" as a percentage per year, which is the rate the lender quotes.`,
    `Add "Fees and closing costs" as a single figure: origination fee, appraisal, title search, recording fees and any points. Do not include the down payment, which is not a fee.`,
    `Read the "APR" line first, then "APR premium", which is the difference between what the loan advertises and what it costs. A premium above roughly 0.1 points is worth asking about.`
  ],
  example: {
    title: "Example: a 6% loan whose real rate is 6.189%",
    text: [
      `Suppose the loan amount is $250,000, the term is 30 years, the interest rate is 6.000% and fees come to $5,000. The monthly payment is $1,498.88, but the borrower only nets $245,000 after the fees are paid.`,
      `Solving for the rate at which $245,000 funds the same $1,498.88 payment over 360 months gives 6.189%. That is the APR, and the 0.189 percentage point premium is the entire cost of the $5,000 in fees spread across the loan.`
    ]
  },
  interpret: [
    `The APR premium tells you what the fees cost you. Dividing the fee by the loan amount gives the rough proportion, but because the fees are financed too, the premium lands slightly below that simple ratio.`,
    `Fees that buy something are worth paying and fees that do not are not. An appraisal you need for the loan is different from a fee the lender charges for processing a file it could do for free.`,
    `A refinance is usually compared on the note rate, but its APR is what matters, because a new origination charge is usually the largest single fee in the transaction.`
  ],
  assumptions: [
    `The calculation assumes a fixed rate for the entire term and equal monthly instalments. It does not model variable rates, graduated payments or early payoff.`,
    `Fees are treated as a single amount deducted at the start. Some fees are actually deferred and capitalised into the balance, which produces a slightly different APR.`,
    `The APR here covers the cost of borrowing only. It does not include property tax, insurance, closing services you shop for yourself, or the opportunity cost of your down payment.`
  ],
  faqs: [
    { q: "Why is my APR higher than my interest rate?", a: "Because the interest rate describes only the interest on the balance, while the APR also accounts for the fees you paid to obtain the loan. Those fees reduce the money you actually received, so the effective rate on what you really got is higher." },
    { q: "What APR is considered good?", a: "It depends entirely on what the loan is for and what the market is doing that week. The useful comparison is between competing offers for the same loan, not against a fixed number." },
    { q: "Does the APR include property tax and insurance?", a: "No. The APR covers the cost of borrowing the money. Property tax, homeowners insurance and HOA dues are separate costs of owning the property and are not part of any loan rate." },
    { q: "Should I choose a lower rate or a lower APR?", a: "Choose the lower APR. Two loans with the same rate but different fees have different true costs, and the APR is the figure designed to make that visible." },
    { q: "Is a 0.25 point APR premium worth worrying about?", a: "On a large loan it can be thousands of dollars over the term, so it is worth asking the lender what each fee covers. Often one or two of them are negotiable." },
    { q: "How is the APR calculated when there are no fees?", a: "It equals the interest rate exactly. The two only diverge once there is a fee to spread across the life of the loan." }
  ],
  sources: [
    { name: "CFPB: Closing costs and who pays them", url: "https://www.consumerfinance.gov/ask-cfpb/what-fees-or-charges-are-paid-when-closing-on-a-mortgage-and-who-pays-them-en-1845/" },
    { name: "Consumer Financial Protection Bureau: Loan advertisements and the APR", url: "https://www.consumerfinance.gov/rules-policy/regulations/1026/24/" }
  ],
  reviewed: "2026-10-04",
  topic: "finance"
};