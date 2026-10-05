export default {
  title: "Roth vs Traditional IRA Calculator",
  desc: "Compare contributing to a Roth IRA now against a traditional account, with the withdrawal tax rate where the two come out level.",
  intro: [
    `A Roth IRA and a traditional IRA hold the same money with one difference: the Roth takes its tax now and gives back tax-free later, while the traditional defers tax until withdrawal. On a $6,000 contribution at a 22% marginal rate, $4,680 goes into a Roth and $4,680 grows tax-free, while a traditional account holds the full $6,000 but is taxed on withdrawal. After thirty years at a 22% withdrawal rate the Roth holds about $276,000 and the traditional about $232,000.`,
    `The rate that decides between them is the withdrawal rate, not the rate now. The point at which they are equal is the rate at which the tax saved today exactly cancels the tax deferred, and it is roughly 2.3% over a thirty-year horizon. Below that the traditional wins on the arithmetic, above it the Roth does.`
  ],
  steps: [
    `Enter your "Annual contribution" to each account. The limits are adjusted each year, so use the current figure rather than a remembered one.`,
    `Enter the "Marginal tax rate now", which is the rate the contribution would reduce if you reduced it.`,
    `Enter the "Tax rate at withdrawal". This is a forecast, and a single number for a retirement thirty years out is an assumption rather than a fact.`,
    `Set "Years to retirement" and read the difference, then check the "Breakeven withdrawal rate" against the rate you entered.`
  ],
  example: {
    title: "Example: a $6,000 contribution at 22% favours the Roth at a 22% withdrawal rate",
    text: [
      `Contributing $6,000 at a 22% marginal rate puts $4,680 into a Roth. After thirty years at 22% that becomes about $275,700 tax-free. A traditional account holds the full $6,000 and compounds pre-tax, reaching about $231,800, which is then taxed at 22% on withdrawal.`,
      `The Roth is ahead by roughly $43,900. The breakeven withdrawal rate over thirty years is about 2.34%, and because 22% sits well above it, the Roth wins under these figures.`
    ]
  },
  interpret: [
    `Lower-income years favour the Roth and higher-income years favour the traditional. The same person can sensibly contribute to both, which is why the decision is often not either-or.`,
    `The withdrawal rate is a forecast and a distant one. A Roth chosen because rates are expected to rise later is a bet on future policy as well as on future income.`,
    `Neither account changes your exposure to the market. The choice is entirely about tax timing, so it does not belong alongside the decision about how much to invest or where.`
  ],
  assumptions: [
    `The calculation compounds annually and applies a single marginal rate now and a single rate at withdrawal. Neither rate changes over the period.`,
    `It does not model contribution limits, which differ by age and change annually, or the penalties for withdrawing early.`,
    "It assumes the same investment return in both accounts. In practice the tax treatment is applied after the return, and a taxable account is a third option this does not model."
  ],
  faqs: [
    { q: "Should I choose a Roth or a traditional IRA?", a: "It depends mainly on your tax rate now against your expected rate later. Lower tax rates now favour a Roth, higher ones favour a traditional, and the breakeven is the withdrawal rate the calculator reports." },
    { q: "What is the difference between a Roth and a traditional IRA?", a: "The timing of the tax. A Roth is taxed now and grows tax-free; a traditional is untaxed now and taxed on withdrawal. The same contribution therefore leaves different amounts in each." },
    { q: "Which is better if I expect a higher tax rate later?", a: "The Roth, because the tax is paid at today's lower rate and withdrawn free. That expectation is also an assumption about future policy, not only about your own income." },
    { q: "Do I have to choose one or the other?", a: "Neither, if you have the contribution room. Splitting across both is common and can balance a rate you expect to rise against a rate you expect to fall." },
    { q: "What is the breakeven rate?", a: "The withdrawal rate at which the tax saved by contributing to a Roth exactly cancels the tax deferred by a traditional contribution. Over thirty years it is about 2.3%." },
    { q: "Are there contribution limits?", a: "Yes, and they are adjusted each year and differ by age. Enter the current limit rather than one you remember, since a stale figure would change the comparison." }
  ],
  sources: [
    { name: "IRS: Traditional and Roth IRAs", url: "https://www.irs.gov/retirement-plans/traditional-and-roth-iras" },
    { name: "IRS: Retirement topics - contributions", url: "https://www.irs.gov/retirement-plans/plan-participant-employee/retirement-topics-contributions" }
  ],
  reviewed: "2026-10-05",
  topic: "finance"
};