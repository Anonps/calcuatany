export default {
  title: "Capital Gains Tax Calculator",
  desc: "Calculate the tax on a capital gain from a sale, applying the short-term or long-term rate to the gain, with the amount held deciding which applies.",
  intro: [
    `A capital gain is the profit you realise when you sell something for more than you paid for it, and the tax is calculated as the sale price less the cost basis, less any annual exempt amount, applied at the rate that matches how long you held the asset. The formula is taxable gain = sale price − basis − exempt amount, and the rate depends on the holding period: an asset kept for twelve months or more is treated differently from one sold sooner.`,
    `The distinction matters more than the amount. A gain held for more than twelve months is normally taxed at a lower rate than a short-term gain, and in some systems at no rate at all below a threshold. Because the rate is applied to the whole gain rather than to slices of it, holding a position for a few extra weeks to cross the twelve-month mark can change the tax by a large fraction. The rates are inputs here rather than fixed in the page, because the thresholds are adjusted regularly and a figure written into a calculator goes stale.`
  ],
  steps: [
    `Enter the "Sale price" you received, and the "Cost basis" you originally paid. The difference is the gain before any exemption.`,
    `Enter "Months held". Twelve months or more is long-term; anything less is short-term.`,
    `Enter the "Annual exempt amount" for your jurisdiction, or zero where there is none.`,
    `Enter the "Short-term rate" and the "Long-term rate" that apply to you. Read "Taxable gain" and "Net after tax" for the result.`
  ],
  example: {
    title: "Example: a $15,000 gain held for two years at a 15% long-term rate",
    text: [
      `Suppose an asset is sold for $50,000 having cost $35,000, and it was held for 24 months. The gross gain is $15,000, and 24 months is long-term, so the long-term rate applies.`,
      `With no exempt amount and a 15% rate, the tax is $2,250 and the effective rate on the gain is 15%. The same $15,000 gain realised after six months would be short-term and taxed at the higher rate instead.`
    ]
  },
  interpret: [
    `The threshold between short-term and long-term is a holding period, not a rule about the kind of asset. The same holding can be short-term for one jurisdiction and long-term for another.`,
    `Losses are treated differently from gains. A capital loss generally offsets gains before it can offset income from other sources, so the two are not symmetrical.`,
    `The basis is what you paid, and what counts as basis varies — transaction costs, reinvested dividends and prior adjustments can all change it. Publication 551 on basis of assets covers that in more detail than this page can.`
  ],
  assumptions: [
    `This is an arithmetic calculator, not tax advice. It applies a rate you supply and does not know your jurisdiction, your filing status or any relief you may claim.`,
    `It models a single disposal. It does not handle averaging across multiple acquisitions in the same tax year, which some systems require.`,
    `It does not model transaction costs, deemed disposal rules, carried-forward losses, or the different treatment that applies to a home, a pension or a business asset.`
  ],
  faqs: [
    { q: "What is a capital gain?", a: "It is the difference between what you paid for an asset and what you received when you sold it, once the cost basis is accounted for. Selling above the basis produces a gain; selling below it produces a loss." },
    { q: "What is the difference between short-term and long-term capital gains tax?", a: "It is the holding period. Assets held for twelve months or more are generally taxed at a lower rate than those sold sooner, and in some systems the long-term rate starts at zero below a threshold." },
    { q: "How is capital gains tax calculated?", a: "Subtract the cost basis from the sale price, subtract any annual exempt amount, then apply the rate matching your holding period. The result is the tax on the gain." },
    { q: "Why does this calculator ask me to enter the tax rate?", a: "Because thresholds and rates are adjusted regularly and differ by jurisdiction and filing status. Rather than carry figures that would go stale, the calculator applies the rate you supply and stays accurate without a yearly update." },
    { q: "Can capital losses offset capital gains?", a: "Yes, and they are usually applied against gains first. How much of a loss can then offset income from other sources varies, which is why a loss and a gain are not treated symmetrically." },
    { q: "Is holding an asset for exactly twelve months long-term?", a: "In most systems twelve months or more counts as long-term, so exactly twelve months qualifies. The exact rule and how the day is counted differ, so check your own jurisdiction's treatment." }
  ],
  sources: [
    { name: "IRS: Topic no. 409, Capital Gains and Losses", url: "https://www.irs.gov/taxtopics/tc409" },
    { name: "GOV.UK: Capital Gains Tax", url: "https://www.gov.uk/capital-gains-tax" }
  ],
  reviewed: "2026-10-05",
  topic: "finance"
};