export default {
  title: "Rent vs Buy Calculator",
  desc: "Compare the monthly cost of owning against rent, and find how long the down payment takes to earn back before buying wins.",
  intro: [
    `The monthly cost of owning is the mortgage payment plus property tax, homeowners insurance and any HOA dues. The monthly cost of renting is the rent. The useful comparison is not which number is larger but how long you intend to stay: renting is cheaper month by month, while buying builds an asset, so the deciding question is how many months the difference buys before the down payment is recovered.`,
    `A common way to frame it is the break-even period. Divide the down payment by the difference between your rent and the part of the mortgage payment that reduces the balance, which is the principal. On a $320,000 home with $64,000 down at 6.5% over 30 years, owning costs about $2,160 a month against $2,500 rent, and the $64,000 down payment is recovered in roughly 27 months.`
  ],
  steps: [
    `Enter the "Home price" and your "Down payment". The difference is the loan amount.`,
    `Set the "Interest rate" and "Loan term" to the terms you have been quoted.`,
    `Add "Property tax / year", "Insurance / year" and "HOA dues / month" if they apply. Leaving property tax and insurance at zero is the most common way this comparison goes wrong.`,
    `Enter "Monthly rent" for the equivalent home. Read "Total monthly cost to own" for the full figure, then the "Break-even" line to see how many months of rent cover the down payment.`
  ],
  example: {
    title: "Example: owning at $2,160 against rent at $2,500",
    text: [
      `Suppose a home costs $320,000 with $64,000 down, at 6.5% over 30 years, with $5,000 of annual property tax, $1,500 of annual insurance and no HOA. The loan is $256,000.`,
      `Principal and interest come to $1,618.09, tax $416.67 and insurance $125.00, for a total of $2,159.76 a month to own. Against $2,500 rent, renting is cheaper by $340 a month, and the down payment is recovered in about 27 months — after which owning is the cheaper option.`
    ]
  },
  interpret: [
    `Below break-even, renting wins on cash. Above it, owning wins on cash as well as on equity, which is why expected length of stay matters more than the monthly arithmetic.`,
    `The calculation ignores the return you could earn by investing the down payment instead, and it ignores that a buyer's equity grows with every payment and with any rise in value.`,
    `A rent that would rise on renewal and a fixed mortgage are different instruments. Over a long stay the fixed payment becomes the stable part of the comparison.`
  ],
  assumptions: [
    `The calculation is a monthly cash comparison. It does not model selling costs, property value growth, investment returns on the down payment or the tax treatment of either choice.`,
    `It assumes the rent quoted is for a comparable property and that it stays level. Rent that rises with renewals narrows the gap faster than this shows.`,
    `It does not include maintenance, utilities or closing costs on purchase, all of which favour renting in the short run.`
  ],
  faqs: [
    { q: "Is it cheaper to rent or buy?", a: "Almost always cheaper month by month, because part of a mortgage payment builds equity rather than being consumed. Buying becomes cheaper once you expect to stay beyond the break-even period, typically a few years." },
    { q: "What is the rent versus buy break-even point?", a: "Divide your down payment by the difference between rent and the principal portion of your mortgage payment. On the example above that is roughly 27 months." },
    { q: "Does the calculator account for property tax and insurance?", a: "Yes, and you should enter real figures. Omitting them is the most common way people conclude that owning is more expensive than it is." },
    { q: "What if I rent a property with a similar home?", a: "Use a rent for a genuinely comparable unit. Renting a smaller or older home gives a rent that is not a fair comparison." },
    { q: "Should I include HOA dues?", a: "If the property has them, yes. In some markets they are the difference between a comfortable monthly figure and an unpleasant surprise." },
    { q: "Does this account for the equity I build?", a: "No. It compares monthly cash only. Equity is the strongest argument for buying and it is deliberately kept out of the number so the cash comparison stays honest." }
  ],
  sources: [
    { name: "CFPB: Owning a home", url: "https://www.consumerfinance.gov/owning-a-home/" }
  ],
  reviewed: "2026-10-04",
  topic: "finance"
};