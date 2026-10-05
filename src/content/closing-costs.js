export default {
  title: "Mortgage Closing Costs Calculator",
  desc: "Add up the fees to close a mortgage, see them as a share of the purchase price, and work out the cash you actually need on the day.",
  intro: [
    `Closing costs are the fees to originate the loan and to transfer the property, and they are due on the day the purchase completes rather than over the life of the loan. They usually fall between two and five percent of the purchase price, though the range is wide enough that the figure should be checked rather than assumed. The result matters because it adds to the cash needed alongside the down payment, which is the sum people are caught short on.`,
    `The costs fall into groups. Origination and appraisal fees relate to the lender. Title search, title insurance and recording relate to the transfer and are usually not negotiable. Homeowner insurance and a prorated first year of property tax are partly timing rather than fee. Knowing which is which tells you which to ask about and which will not move.`
  ],
  steps: [
    `Enter the "Home price" and your "Down payment". Their difference is the loan amount.`,
    `Enter the lender fees: "Loan origination" and "Appraisal". Origination is negotiable more often than anything else here.`,
    `Enter "Title search and insurance" and "Recording and admin", which relate to the transfer and rarely move.`,
    `Enter "Homeowner insurance" and "HOA dues", then read "Cash needed on the day" and the cost as a share of the price.`
  ],
  example: {
    title: "Example: $6,670 of costs on a $400,000 home, with $86,670 needed on the day",
    text: [
      `On a $400,000 home with $80,000 down, suppose origination is $1,800, appraisal $650, title and title insurance $2,200, recording and administration $470, insurance $1,200 and HOA dues $350. That totals $6,670.`,
      `As a share of the price that is 1.67%, and the cash needed on the day is the $80,000 down payment plus the costs, which is $86,670. Spread across a 30-year loan the costs add roughly $18 a month.`
    ]
  },
  interpret: [
    `The lender is required to provide a Loan Estimate showing these figures before you commit, and the figure you are quoted should match it. A material difference later is worth asking about.`,
    `Origination fees are the most negotiable item on the list. Title and recording charges are set by state rules or by the company's own pricing, and shopping around for those rarely pays.`,
    `Closing costs are not interest and they do not need to be financed. Paying them at the end is often preferable to folding them into the loan, where they collect interest for the full term.`
  ],
  assumptions: [
    `The calculation uses the figures you supply and does not include state-specific transfer taxes, lender credits, or any waived fee.`,
    "It does not model an origination charge expressed as points on the loan, which is a common alternative to a fixed fee and changes the arithmetic.",
    "It does not include prepaid escrow, which some lenders require at closing, or any refundable deposit such as an overpaid application fee."
  ],
  faqs: [
    { q: "How much are closing costs on a house?", a: "Usually between two and five percent of the purchase price, though the range is wide. On a $400,000 home that is commonly $8,000 to $20,000 depending on the state and the lender." },
    { q: "What does closing cost include?", a: "Fees to originate the loan such as origination and appraisal, plus costs of transferring the property such as title search, title insurance and recording, and sometimes the first year of insurance or tax." },
    { q: "Are closing costs negotiable?", a: "Origination and origination-related fees often are. Title, recording and transfer charges are usually set by state rule or the provider's pricing and do not move, so shopping around for those rarely pays." },
    { q: "Can closing costs be rolled into the mortgage?", a: "They can, but it usually costs more because the amount is then repaid with interest over the full term. Paying them at closing avoids that unless cash is genuinely short." },
    { q: "What cash do I need on the day?", a: "The down payment plus the closing costs plus any prepaid escrow. On a $400,000 home with $80,000 down and $6,670 of costs that is $86,670 before escrow." },
    { q: "Can the seller pay part of my closing costs?", a: "Often, as a concession in a slower market, usually capped as a percentage of the price and sometimes conditioned on a shorter settlement or a larger deposit." }
  ],
  sources: [
    { name: "CFPB: What are closing costs?", url: "https://www.consumerfinance.gov/ask-cfpb/what-are-closing-costs-en-92/" },
    { name: "CFPB: How can I estimate my closing costs?", url: "https://www.consumerfinance.gov/ask-cfpb/how-can-i-estimate-my-closing-costs-en-773/" }
  ],
  reviewed: "2026-10-05",
  topic: "finance"
};