export default {
  desc: "Discount calculator: work out the sale price and how much you save when a percentage discount is applied to the original price.",
  intro: [
    `A discount calculator returns two numbers: the sale price you pay and the amount you save. Both come from one formula, Final = Price × (1 − d%), where Price is the original price and d is the discount percentage. The saving is the same sum taken off the other way, Price × d. Enter the discount as a percentage from 0 to 100, so 35 means 35% off and not 0.35. Use it when a promotion is written as a percentage rather than a cash amount.`,
    `Shoppers use discount math to decide whether a sale is meaningful, buyers use it to compare supplier quotes, and sellers use it when checking promotions before publishing them. Converting a percent into a concrete dollar amount helps you judge tradeoffs more clearly. For example, a modest discount on a large purchase can save more money than a dramatic sounding discount on a low-priced item, so the calculator helps bring the decision back to numbers instead of marketing language.`
  ],
  steps: [
    `Enter the regular amount in Original price. This should be the starting price before the percentage reduction is applied.`,
    `Enter the percent reduction in Discount. Type 35 for a thirty-five percent discount, not 0.35.`,
    `Read the main Sale price result to see the discounted amount you would pay after the reduction.`,
    `Check the You save line to see the dollar value of the discount itself. This is often the quickest way to compare two promotions on similar items.`,
    `If you need a final checkout estimate, remember that tax, shipping, fees, or coupon rules may still change the amount after the discount is applied.`
  ],
  example: {
    title: `Example: finding the sale price`,
    text: [
      `Suppose Original price is 240 and Discount is 35. The calculator returns a Sale price of $156.00 and shows You save as $84.00.`,
      `The calculation follows the page formula directly. A 35 percent discount means you keep 65 percent of the original price, so the calculator multiplies 240 by 0.65 and gets $156.00. The savings amount is 240 multiplied by 0.35, which equals $84.00. Seeing both numbers together helps confirm whether the promotion is large enough to matter for your budget.`
    ]
  },
  interpret: [
    `Sale price is the amount left after the percentage reduction, so it is the number to compare against your budget or against another offer. You save is the amount taken off, which is often better for understanding the true value of the promotion.`,
    `The same discount rate produces larger dollar savings on higher-priced items. That is why comparing percentages alone can be misleading when the starting prices are very different.`,
    `If you are evaluating several offers, use the calculator consistently on the same starting basis. One seller may advertise a higher discount on a higher list price, while another may offer a lower discount on an item that already started cheaper.`
  ],
  assumptions: [
    `This calculator applies a single percentage discount to a single original price. It does not model layered promotions, coupon stacking, buy one get one offers, or thresholds such as spend 100 to save 20.`,
    `It assumes the Discount field is taken directly from the Original price. If a store applies the reduction to only part of a basket, calculate that portion separately.`,
    `The result does not include sales tax, shipping, service fees, or interest charges. Those can materially change the amount you actually pay even if the sale price looks attractive.`,
    `It does not compare financing terms, warranties, return policies, or product quality. A lower price is only one part of a good purchasing decision.`
  ],
  faqs: [
    {
      q: `Should I enter the discount as 35 or 0.35?`,
      a: `Enter 35. The Discount field expects a percentage, and the calculator converts it internally by dividing by 100. If you enter 0.35, the calculated savings will be far too small.`
    },
    {
      q: `Why does a 50 percent discount not mean the item is cheap?`,
      a: `A large percentage only tells you how much the price moved relative to its starting point. An expensive item can still cost a lot after a big discount, while a small percentage off a low-cost essential item may not matter much either way. The calculator helps by showing both the sale price and the actual dollar savings.`
    },
    {
      q: `Can I use this for a markup reversal?`,
      a: `Not directly. This tool assumes the percentage is a discount taken off the Original price. If you are undoing a markup or comparing margin structures, the math may differ and should be handled separately.`
    },
    {
      q: `Does this account for sales tax after the discount?`,
      a: `No. It only calculates the discounted price and the amount saved from the original price. If tax is charged on the discounted amount, calculate the sale price first and then apply the tax rate separately.`
    },
    {
      q: `How do I compare two different discounts on different products?`,
      a: `Use the calculator on each product and compare both the Sale price and the You save amount. Looking at the dollar savings alone can be misleading if the products start at very different prices, so consider the final amount you would actually need to pay.`
    },
    {
      q: `What if a store advertises multiple sequential discounts?`,
      a: `Sequential discounts are not the same as one combined percentage. For example, 20 percent off and then another 10 percent off is not the same as 30 percent off the original price. This calculator handles one discount at a time, so apply them step by step if needed.`
    }
  ],
  sources: [
    { name: `FTC: Guides Against Deceptive Pricing (16 CFR Part 233)`, url: `https://www.ecfr.gov/current/title-16/chapter-I/subchapter-B/part-233` },
  ],
  reviewed: `2026-10-07`,
  topic: `finance`
};
