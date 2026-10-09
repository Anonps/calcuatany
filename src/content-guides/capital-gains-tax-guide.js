export default {
  title: "Capital Gains Tax Guide: Short-Term vs Long-Term (U.S. Federal)",
  desc: "A U.S. federal guide to capital gains tax: the one-year holding-period rule, short-term vs long-term rates, cost basis, netting losses, and a worked estimation example.",
  cat: "financial",
  reviewed: "2026-10-09",
  topic: "finance",
  intro: [
    `This guide covers U.S. federal rules only; state taxes are separate and vary by state. A capital gain is the amount by which an asset's sale price exceeds its adjusted cost basis. The federal tax on that gain depends on one fact above all: whether you held the asset for more than one year. Short-term gains are taxed like wages; long-term gains enjoy their own, lower rate schedule. This guide explains both, how the holding period works, and how to produce a reasonable estimate.`
  ],
  sections: [
    { h: "Short-term vs long-term: two different rate systems", p: [
      `The brackets and thresholds change with each tax year, so check the current-year tables in IRS Publication 544 or Topic no. 409 rather than relying on last year's numbers.`
    ], ul: [
      `<strong>Short-term capital gains</strong> — from assets held <strong>one year or less</strong> — are taxed as ordinary income at your marginal federal rate.`,
      `<strong>Long-term capital gains</strong> — from assets held <strong>more than one year</strong> — are taxed at 0%, 15% or 20% depending on your taxable income, with an additional 3.8% net investment income tax (NIIT) applying above certain income thresholds.`
    ] },
    { h: "The one-year holding-period rule", p: [
      `The rule is exact: <strong>more than one year</strong> means long-term. Held exactly one year or less means short-term. The holding period starts the day after you acquire the asset and ends on the day you sell it. Buy on January 10 and sell the following January 10, and the sale is short-term.`
    ] },
    { h: "Cost basis: what you subtract", p: [
      `Your gain is not simply sale price minus purchase price. <strong>Adjusted cost basis</strong> generally includes:`,
      `Inherited and gifted assets follow special basis rules. Whatever the asset, keep records: the basis you can support determines the tax you actually pay.`
    ], ul: [
      `The original purchase price.`,
      `Acquisition costs such as broker commissions and fees.`,
      `Capital improvements you made (more relevant to property than to securities).`,
      `Reductions such as depreciation taken on rental or business property.`
    ] },
    { h: "How to estimate your capital gains tax", p: [
      `Example: an asset is sold for $50,000 with an adjusted cost basis of $35,000, giving a gross gain of $15,000. If the gain is long-term and your effective long-term rate is 15%:`,
      `$15,000 × 15% = <strong>$2,250 estimated tax</strong>, leaving a net gain after tax of $12,750.`,
      `This is an arithmetic scenario, not a determination that 15% is the correct legal rate for your return. Your effective rate depends on your taxable income, filing status, asset type and other gains and losses for the year.`
    ], code: "Estimated tax = max(0, sale price − adjusted basis − applicable deduction) × effective rate" },
    { h: "Offsetting gains with losses", p: [
      `Losses follow a netting order: short-term losses first offset short-term gains, and long-term losses first offset long-term gains. The two nets are then combined. If your total losses exceed your gains, you can use up to <strong>$3,000 per year</strong> ($1,500 if married filing separately) to offset ordinary income, carrying any remainder forward to future years.`,
      `Two related rules worth knowing. A <strong>wash sale</strong> occurs when you sell a security at a loss and, within 30 days before or after that sale, buy a substantially identical security (or a contract or option to buy one). The loss is then disallowed on that sale; instead, it is added to the cost basis of the replacement holding, so the tax benefit is deferred rather than lost. And the <strong>home sale exclusion</strong> may let you exclude up to $250,000 of gain ($500,000 for certain married couples filing jointly) if you owned and used the home as your main residence for at least two of the five years before the sale. Verify both rules with the IRS before relying on them.`
    ] },
    { h: "State taxes", p: [
      `Most states tax capital gains on top of the federal tax, but rates and rules vary widely — some tax gains as ordinary income, some offer partial exclusions, and a few have no income tax at all. Check your state's rules when you plan a sale.`
    ] },
  ],
  cta: { href: "/capital-gains-tax/", text: "Open the Capital Gains Tax Calculator →" },
  faqs: [
    { q: "What capital gains tax rate will I pay?", a: "Short-term gains (held one year or less) are taxed as ordinary income at your marginal federal rate. Long-term gains (held more than one year) are taxed at 0%, 15% or 20% depending on taxable income, plus a possible 3.8% net investment income tax for higher incomes. Brackets and thresholds change each tax year, so verify the current-year tables with the IRS." },
    { q: "Is the one-year holding period rule exact?", a: "Yes. You must hold the asset for more than one year for long-term treatment. If the sale is exactly one year or less after acquisition, the gain is short-term. The holding period starts the day after acquisition and ends on the sale date." },
    { q: "Does the calculator compute my final tax liability?", a: "No. It applies the effective rate you supply to the estimated taxable gain. Bracket thresholds, income stacking, the net investment income tax and state taxes are not modeled, so treat the result as an estimate to confirm with official guidance or a tax professional." },
    { q: "What counts toward my cost basis?", a: "Generally the purchase price plus acquisition costs such as commissions and fees. Improvements can increase basis, and depreciation can reduce it for rental or business property. Inherited and gifted assets have special rules. Keep records to support the basis you claim." },
    { q: "Can capital losses cancel my gains?", a: "Often yes. Short-term losses first offset short-term gains and long-term losses first offset long-term gains, then the results are combined. If total losses exceed gains, up to $3,000 can offset ordinary income per year ($1,500 if married filing separately), with the remainder carried forward to future years." },
    { q: "Do I owe state tax on capital gains too?", a: "Most states tax capital gains, but rates and rules vary widely. Some states tax them as ordinary income, some offer exclusions, and a few have no income tax at all. Check the rules for your state." },
    { q: "What about selling my home?", a: "If you owned and used the home as your main residence for at least two of the five years before the sale, you may be able to exclude up to $250,000 of gain ($500,000 for certain married couples filing jointly). Eligibility and limits have specific requirements, so verify with IRS Topic no. 701." }
  ],
  sources: [
    { name: "IRS: Topic no. 409, Capital Gains and Losses", url: "https://www.irs.gov/taxtopics/tc409" },
    { name: "IRS Publication 544: Sales and Other Dispositions of Assets", url: "https://www.irs.gov/publications/p544" },
    { name: "IRS Publication 550: Investment Income and Expenses", url: "https://www.irs.gov/publications/p550" },
    { name: "IRS Publication 551: Basis of Assets", url: "https://www.irs.gov/publications/p551" },
    { name: "IRS: Topic no. 701, Sale of Your Home", url: "https://www.irs.gov/taxtopics/tc701" }
  ],
  related: ["capital-gains-tax", "investment", "cagr", "rule-of-72", "retirement", "salary"],
};
