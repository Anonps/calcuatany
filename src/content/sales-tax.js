export default {
  desc: "Sales tax calculator: add tax to a price or strip it out of a tax-inclusive total, showing the total, pre-tax price and tax.",
  intro: [
    `A sales tax calculator returns the total you pay, the pre-tax amount and the tax itself. Adding tax uses Total = Price × (1 + r), where Price is the untaxed amount and r is the tax rate as a percentage, so 8.25 means 8.25%. When the price already includes tax, the calculator first divides it by (1 + r/100) to recover the net amount, then takes the tax from that net figure rather than from the total. Switch the Mode field to Price includes tax to work that way.`,
    `People use sales tax math when they budget a purchase, compare prices across areas with different rates, or review receipts for accuracy. It is also useful for small sellers who need a fast estimate before issuing an invoice or setting a posted price. Even when the percentage looks small, sales tax changes the total cost and can affect whether a purchase fits your budget, especially on bigger items or when several taxable charges appear on the same transaction.`
  ],
  steps: [
    `Enter the item price in Price. If you are adding tax, type the untaxed price. If you are removing tax, type the price that already includes tax.`,
    `Enter the applicable percentage in Tax rate. The calculator expects a percent, so a rate of 8.25 means 8.25 percent, not 0.0825.`,
    `Choose the correct option in Mode. Select Add tax when you want the final total from a pre-tax price, or Price includes tax when you want to back out the embedded tax.`,
    `Read the main Total result, then check the supporting rows for Before tax and Tax. Those two lines show how the calculator split the amount.`,
    `If you are matching a receipt, make sure the Price entry reflects the taxable amount only. Discounts, shipping rules, exemptions, and multiple local rates can change the number that should be taxed.`
  ],
  example: {
    title: `Example: adding tax to a purchase`,
    text: [
      `Assume Price is 84.5, Tax rate is 8.25, and Mode is Add tax. The calculator returns Total as $91.47. It also shows Before tax as $84.50 and Tax as $6.97.`,
      `The calculator first treats $84.50 as the pre-tax amount because Mode is Add tax. It computes tax as 84.5 multiplied by 8.25 percent, which is $6.97125 and displays as $6.97. It then adds that tax to the original price, giving $91.47125, which displays as $91.47. If you used the reverse mode instead, the calculator would divide the tax-included price by 1 plus the rate to recover the before-tax amount.`
    ]
  },
  interpret: [
    `Total is the number that matters most for payment planning because it combines the taxable base and the tax charge. Before tax is useful when you want to compare underlying prices between sellers or regions with different tax rates.`,
    `The Tax line shows how much of the total cost comes from the percentage itself. A higher tax rate, a higher taxable price, or both will increase that amount in direct proportion.`,
    `When using this result in real life, remember that actual checkout totals may include other charges or special rules. Some jurisdictions tax certain products differently, and some receipts round at the line-item level rather than on the whole amount.`
  ],
  assumptions: [
    `This calculator applies one tax rate to one price. It does not handle mixed baskets where different items are taxed at different rates or one item is exempt.`,
    `It assumes the price you enter is the amount subject to tax under the selected mode. If discounts, rebates, or coupons affect the taxable base, you should adjust the Price field before calculating.`,
    `The result is a mathematical estimate based on the stated percentage. Real receipts can differ slightly because of retailer rounding methods or local tax rules layered on top of a state rate.`,
    `The calculator does not include shipping, fees, deposits, bottle charges, or business-specific invoice rules unless you include them in Price yourself.`
  ],
  faqs: [
    {
      q: `When should I use Price includes tax mode?`,
      a: `Use that mode when the number you have already includes tax and you want to know the underlying pre-tax amount. The calculator divides the total by 1 plus the tax rate so it can separate the embedded tax from the base price. It is helpful when reviewing receipts or comparing posted tax-included prices.`
    },
    {
      q: `Why does the tax amount sometimes differ by a cent from a receipt?`,
      a: `A one cent difference can happen because stores may round each taxable line separately rather than calculating tax on the whole basket at once. Some systems also round tax before adding local components or apply special jurisdiction rules. The calculator uses a straightforward percentage calculation and then formats the result to cents.`
    },
    {
      q: `Should I enter 8.25 or 0.0825 for an 8.25 percent rate?`,
      a: `Enter 8.25. The Tax rate field expects a percentage value, and the calculator internally divides by 100 when it performs the math. Entering 0.0825 would understate the tax dramatically.`
    },
    {
      q: `Can I use this for business purchases?`,
      a: `Yes, as a quick estimate. It is useful for planning, quoting, and checking whether a posted total seems reasonable. For accounting, filing, or exemption decisions, rely on your actual jurisdiction rules and professional advice.`
    },
    {
      q: `Does the calculator know my state or city tax rate automatically?`,
      a: `No. You must type the correct Tax rate yourself. That keeps the tool simple, but it also means you should verify the rate for the location and product category involved.`
    },
    {
      q: `Can I calculate the tax on several items at once?`,
      a: `Yes, if all items share the same taxable treatment and rate, you can add their taxable prices together and enter the combined amount in Price. If some items are exempt or taxed differently, calculate them separately to avoid misleading totals.`
    }
  ],
  sources: [
    { name: `Streamlined Sales Tax Governing Board`, url: `https://www.streamlinedsalestax.org/` },
    { name: `IRS Topic no. 503: Deductible taxes`, url: `https://www.irs.gov/taxtopics/tc503` },
  ],
  reviewed: `2026-10-07`,
  topic: `finance`
};
