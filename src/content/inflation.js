export default {
  title: "Inflation and Purchasing Power Calculator",
  desc: "Inflation calculator: find the future cost of a sum today, or the future purchasing power of an unchanged cash amount, using your own annual inflation rate.",
  intro: [
    `The inflation calculator returns both the future cost of an amount entered today and the future purchasing power of that amount, from a single annual inflation rate applied over a number of years. Future cost is FV = PV·(1+i)^t, where PV is the amount entered, i is the annual inflation rate as a decimal and t is the number of years. The purchasing-power figure divides the same amount by the same factor, and the cumulative change is the factor minus one, expressed as a percentage. A negative rate is accepted and models deflation.`,
    `This makes the tool useful for anyone trying to compare prices across time, set a long-term savings target, or understand why a flat dollar amount can buy less in the future. Inflation is easy to ignore when it moves gradually, but over many years it can materially change what a budget, salary, or nest egg actually means.`
  ],
  steps: [
    `Enter the dollar figure you want to study in "Amount". This can represent today's price, today's budget, or any other baseline sum.`,
    `Type the annual "Inflation rate" as a percentage. A positive rate models rising prices, while a negative rate models deflation.`,
    `Set the time horizon in "Years". Longer periods magnify the compounding effect because the rate is applied repeatedly, not just once.`,
    `Read "Future cost" as the price level equivalent after inflation. Then look at "Purchasing power of amount" to see what the original sum would effectively feel like after the same number of years.`,
    `Use "Cumulative change" to summarize the overall percentage increase or decrease across the full period. This is helpful for comparing scenarios with different lengths or rates.`
  ],
  example: {
    title: `Example: estimating the future cost of a routine expense`,
    text: [
      `Suppose "Amount" is $250, the annual "Inflation rate" is 2.8%, and "Years" is 12. With those inputs, the calculator shows a "Future cost" of $348.22.`,
      `The tool computes a growth factor of (1 + 0.028)^12. Multiplying $250 by that factor gives the displayed future cost of $348.22. It also divides the original $250 by the same factor to show "Purchasing power of amount" of $179.48, expressed in today's-dollar purchasing power. This is the value of leaving the nominal amount unchanged, not the future price of the same item. The calculator reports a "Cumulative change" of 39.29%.`
    ]
  },
  interpret: [
    `Treat the future cost as a scenario built on a constant annual rate. It is useful for planning and comparison, but actual inflation can move up or down from year to year.`,
    `The purchasing power result is often the most intuitive output. It translates percentage inflation into a practical idea: how much less the same nominal amount may effectively buy later.`,
    `Inflation matters most in long-horizon decisions. A modest annual rate can look harmless in one year, then become a major difference across a decade or retirement-length period.`
  ],
  assumptions: [
    `This calculator assumes the inflation rate stays constant for every year in the period. Real inflation rarely behaves that smoothly.`,
    `It applies a single broad rate to the entire amount. In practice, housing, food, healthcare, education, and wages can all move differently from the headline rate.`,
    `Taxes, investment returns, and changes in income are not considered. The calculator isolates inflation only.`,
    `The result is mathematical, not predictive. It helps frame what a steady rate would imply rather than forecast what official inflation data will be.`
  ],
  faqs: [
    {
      q: `What does purchasing power mean here?`,
      a: `It expresses an unchanged future cash amount in today's-dollar purchasing power under the entered constant rate. If prices rise, the same number of dollars buys fewer goods and services than before.`
    },
    {
      q: `Can I enter a negative inflation rate?`,
      a: `Yes. A negative rate models deflation, where the general price level falls instead of rising. The formula works the same way, but the future cost can end up lower than the present amount.`
    },
    {
      q: `Why does a small rate matter so much over long periods?`,
      a: `Because inflation compounds. Each year's increase builds on prior increases, so the gap between present and future values widens more noticeably as the timeline grows.`
    },
    {
      q: `Should I use historical inflation or my own estimate?`,
      a: `That depends on your goal. Historical averages can be useful for context, while a custom estimate may help with personal planning if you want to test conservative or optimistic assumptions.`
    },
    {
      q: `Does this tell me how much salary growth I need?`,
      a: `Not directly, but it can help frame the question. If you know how much a current budget may cost later, you can compare that with expected wage growth or savings plans.`
    },
    {
      q: `Why do official inflation measures sometimes feel different from my experience?`,
      a: `Household spending patterns vary. If you spend heavily in categories that rise faster than the average basket, your personal cost pressure may feel higher than the broad published rate suggests.`
    }
  ],
  sources: [
    { name: `BLS: Consumer Price Index`, url: `https://www.bls.gov/cpi/` },
  
  ],
  reviewed: `2026-10-06`,
  topic: `finance`,
};
