export default {
  desc: "ROI calculator: get the total return, the profit and the annualized return on an investment from your initial amount, final value and years held.",
  intro: [
    `The ROI calculator returns three figures from an initial amount, a final value and a number of years held: total return, profit in currency, and annualized return. Total return is ROI = (Final − Initial) / Initial, shown as a percentage. Annualized return is the compound annual growth rate, (Final / Initial)^(1 / years) − 1, which spreads the same gain evenly across each year of the holding period. The final value may be lower than the initial amount, in which case both returns are negative.`,
    `That difference is important because a 40% gain over four years is not the same as a 40% gain in one year. Investors, business owners, and anyone reviewing past results can use the calculator to compare outcomes on a more consistent basis, especially when different investments were held for different lengths of time.`
  ],
  steps: [
    `Enter the amount originally invested in "Initial investment". This is the base value used for both total return and annualized return.`,
    `Enter the ending amount in "Final value". The calculator compares the final value directly with the initial amount to measure profit or loss.`,
    `Set "Years held" to the full holding period in years. Fractions are allowed, which can help if you held the investment for part of a year.`,
    `Read "Total return" as the overall percentage change. Then review "Profit" for the dollar difference and "Annualized" for the equivalent average yearly growth rate.`,
    `When comparing opportunities, use the annualized figure carefully. It can make different time periods more comparable, but it still reflects past or hypothetical numbers, not a guarantee of what comes next.`
  ],
  example: {
    title: `Example: comparing a multi-year result`,
    text: [
      `Suppose "Initial investment" is $12,000, "Final value" is $16,800, and "Years held" is 4. With those inputs, the calculator reports a "Total return" of 40%, along with "Profit" of $4,800.00 and "Annualized" return of 8.78%.`,
      `The math follows the formulas in the calculator. Total return is final value divided by initial investment, minus 1, so $16,800 / $12,000 - 1 = 0.40, or 40%. Profit is simply $16,800 - $12,000 = $4,800. For annualized return, the tool computes ($16,800 / $12,000)^(1/4) - 1, which comes out to 8.78% per year when formatted the way the site displays it.`
    ]
  },
  interpret: [
    `Use total return to answer, "How much did this investment change overall?" Use annualized return to answer, "What constant yearly rate would produce the same ending value over this time span?" Both views are useful, but they tell slightly different stories.`,
    `The annualized figure becomes especially valuable when you are comparing investments held for unequal periods. A larger total return over a much longer holding period may actually represent slower yearly growth than a smaller gain earned quickly.`,
    `Always keep context in mind. Dollar profit, percentage return, time held, taxes, fees, and risk all matter when interpreting results.`
  ],
  assumptions: [
    `This calculator uses only starting value, ending value, and years held. It does not model deposits, withdrawals, or cash flows in between.`,
    `It assumes the annualized return can be represented as a smooth equivalent rate, even though real investments usually move unevenly from year to year.`,
    `Dividends, distributions, taxes, inflation, and fees are not separately handled unless they are already reflected in the ending value you enter.`,
    `The result describes performance; it does not evaluate whether the risk taken to achieve that performance was appropriate.`
  ],
  faqs: [
    {
      q: `Why do I need annualized return if total return is already shown?`,
      a: `Total return shows the full change from start to finish, but it ignores how long the investment was held. Annualized return adjusts for time, which makes comparisons more meaningful when holding periods differ.`
    },
    {
      q: `What if my final value is lower than my initial investment?`,
      a: `Then the calculator will show a negative total return and a negative profit. That can still be useful because it quantifies the loss consistently and allows comparison with other outcomes.`
    },
    {
      q: `Can I use this to predict future returns?`,
      a: `No. It is best used to summarize a past result or to test a hypothetical scenario. Markets and businesses do not compound at a perfectly steady rate in real life.`
    },
    {
      q: `Should I include taxes and fees in the final value?`,
      a: `If you want a net performance view, include them indirectly by entering the after-fee or after-tax ending value. If you want a gross performance view, use the pre-tax or pre-fee amount instead and interpret the result accordingly.`
    },
    {
      q: `Why is profit shown in dollars as well as return in percent?`,
      a: `Percentages make comparison easier, while dollars show the real magnitude of gain or loss. A high percentage on a very small base can produce less money than a lower percentage on a larger base.`
    },
    {
      q: `Does annualized return mean the investment earned that amount every single year?`,
      a: `No. It is an equivalent yearly rate, not a record of identical year-by-year results. Actual performance may have been volatile even if the annualized summary looks smooth.`
    }
  ],
  sources: [
    { name: `Investor.gov`, url: `https://www.investor.gov/` },
    { name: `Consumer Financial Protection Bureau`, url: `https://www.consumerfinance.gov/` }
  ],
  reviewed: `2026-10-02`,
  topic: `finance`,
};
