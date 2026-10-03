export default {
  title: "Car Loan Payment Calculator",
  desc: "Car loan payment calculator: works out the monthly payment on a vehicle after sales tax, down payment and trade-in, with total interest and cost.",
  intro: [
    `The monthly payment on a car loan is M = (P·(1+tax) − down − trade)·r / (1 − (1+r)^−n), where P is the agreed vehicle price before tax, tax is the sales tax rate, down is the down payment, trade is the trade-in value, r is the annual interest rate divided by 1,200, and n is the term in months. The amount financed is the taxed price less the down payment and trade-in; if that reaches zero or below the calculator reports that there is nothing to finance. It also returns total interest over the term, and total cost with the down payment and trade-in added back.`,
    `That setup is helpful because car buying decisions often mix cash, tax, trade equity, and financing into one negotiation. Seeing each piece in the open can help you separate the car you want from the loan you can comfortably carry, and it can reveal when a lower monthly payment is coming from a longer term rather than a better deal.`
  ],
  steps: [
    `Enter the agreed "Vehicle price" before tax. This calculator uses that amount as the starting point for the purchase.`,
    `Add your upfront cash in "Down payment" and any "Trade-in value" you expect to apply. Both reduce the amount that must be financed.`,
    `Type the "Sales tax" rate, annual "Interest rate", and the loan "Term" in months. The calculator first increases the vehicle price by sales tax, then uses the resulting financed balance in the payment formula.`,
    `Read "Monthly payment" first, then check "Amount financed", "Total interest", and "Total cost". That combination gives you a better view of the financing choice than payment alone.`,
    `When comparing scenarios, change one variable at a time. For example, test a larger down payment or shorter term separately so you can see whether the savings come from borrowing less or repaying faster.`
  ],
  example: {
    title: `Example: financing a used car purchase`,
    text: [
      `Suppose "Vehicle price" is $32,000, "Down payment" is $5,000, "Trade-in value" is $4,000, "Sales tax" is 6.5%, "Interest rate" is 5.9%, and "Term" is 60 months. With those inputs, the calculator shows a "Monthly payment" of $483.70.`,
      `The financed amount is calculated exactly as the tool states: price times 1 plus tax rate, minus down payment and trade-in. That is $32,000 x 1.065 = $34,080, then $34,080 - $5,000 - $4,000 = $25,080. The payment formula on $25,080 over 60 months at 5.9% gives $483.70 per month. Over the full term, the calculator reports "Total interest" of $3,942.08 and a "Total cost" of $38,022.08, which includes the loan payments plus the down payment and trade-in value.`
    ]
  },
  interpret: [
    `The most revealing line after the payment is "Amount financed". Buyers sometimes focus on the vehicle price and overlook how tax, add-ons, low cash down, or negative equity can raise the financed balance.`,
    `A trade-in and a down payment can reduce the loan cost in two ways at once: they lower the principal borrowed and they reduce the interest charged over time. A shorter term pushes the monthly payment up, but it often trims interest meaningfully.`,
    `If the monthly payment looks acceptable only at a very long term, pause and examine total cost. Paying for a car deep into its later years may not fit your broader transportation budget.`
  ],
  assumptions: [
    `The calculation assumes sales tax is applied to the entered vehicle price before subtracting the down payment and trade-in value, because that is how this page's formula is implemented.`,
    `Registration, title fees, dealer fees, warranties, negative equity from an old loan, and manufacturer incentives are not modeled unless you manually fold them into the price or cash inputs.`,
    `The interest rate is treated as fixed for the full term with equal monthly payments. Real lender offers can vary based on credit, fees, and timing.`,
    `The reported "Total cost" includes total loan payments plus down payment and trade-in value. It does not try to estimate maintenance, fuel, insurance, or depreciation.`
  ],
  faqs: [
    {
      q: `Why does sales tax matter so much in the payment?`,
      a: `Because tax increases the financed amount before interest is calculated in this tool. Borrowing tax means you are not only paying the tax itself, but also paying interest on that tax over the life of the loan.`
    },
    {
      q: `Is trade-in value the same as cash down?`,
      a: `They reduce the amount financed in a similar way here, but they are not identical in the real transaction. A trade-in has its own market value and loan-payoff considerations, while cash down is simply money you contribute at purchase.`
    },
    {
      q: `What if my trade-in is worth more than I expect?`,
      a: `Increasing the "Trade-in value" lowers the amount financed and usually lowers both the monthly payment and total interest. It is still wise to verify the offer independently so the overall car price stays competitive.`
    },
    {
      q: `Should I compare loans by monthly payment alone?`,
      a: `No. Monthly payment can be manipulated by stretching the term. Compare payment, amount financed, interest rate, term length, and total interest together.`
    },
    {
      q: `Can I use this calculator for a lease?`,
      a: `Not well. Lease payments are based on different mechanics such as residual value and money factor. This page is designed for standard installment financing on a vehicle purchase.`
    },
    {
      q: `Does the total cost mean the car is a bad purchase?`,
      a: `Not by itself. Total cost simply shows the full financing commitment under the entered assumptions. It becomes useful when you compare different borrowing structures for the same car or different cars in the same budget range.`
    },
    {
      q: "How much car can I afford?",
      a: "This calculator does not decide an affordability limit for you, but it is useful for testing whether a vehicle price fits the payment you want. Try a realistic tax rate, down payment, trade-in value, and term, then compare the monthly payment and total cost with your budget. If the payment only works at a very long term, that is usually a sign to test a lower price instead."
    },
    {
      q: "How does an auto loan work with a down payment?",
      a: "Here, the down payment lowers the amount financed after sales tax is applied to the vehicle price, and that smaller financed balance is what the monthly payment is based on. A larger down payment usually reduces both the payment and the total interest because you are borrowing less. This calculator lets you see that effect directly by changing only the down payment field."
    }
  ],
  sources: [
    { name: `Consumer Financial Protection Bureau`, url: `https://www.consumerfinance.gov/` },
    { name: `Federal Reserve`, url: `https://www.federalreserve.gov/` }
  ],
  reviewed: `2026-10-02`,
  topic: `finance`,
};
