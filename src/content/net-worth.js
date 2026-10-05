export default {
  title: "Net Worth Calculator",
  desc: "Add up what you own against what you owe to see your net worth, the change over a year, and how much of your assets are committed.",
  intro: [
    `Net worth is what you own minus what you owe: total assets minus total liabilities. Assets include cash, investments, property and anything else of value you hold. Liabilities include mortgage balances, loans, credit card balances and anything else you owe. The result is a single figure that changes as prices, balances and repayments move, and tracking it over time shows more than any single balance can.`,
    `The point of the figure is direction. A household can show a large net worth built almost entirely of one asset, which is not the same position as one holding the same total in cash. The calculator reports total assets, total liabilities, the share of assets already committed, and the change over a year if you enter last year's figure.`
  ],
  steps: [
    `Enter your "Cash and savings", then "Investments". Only count what is genuinely liquid and accessible.`,
    `Enter the "Property value" at a conservative figure rather than a hopeful one, and add anything else of value under "Other assets".`,
    `Enter what you owe under "Mortgage balance" and "Other debts". Include every balance with a payment, not just the largest.`,
    `Read "Net worth", then "Liabilities as a share of assets" to see how much of what you hold is already promised, and "Change over the year" if you entered last year's figure.`
  ],
  example: {
    title: "Example: $690,000 of assets against $472,000 of debts gives $218,000",
    text: [
      `Suppose the household holds $40,000 in cash, $250,000 in investments and $180,000 in property, totalling $470,000. Liabilities are a $180,000 mortgage and $72,000 of other debts, totalling $252,000.`,
      `The net worth is $470,000 − $252,000, which is $218,000. Against a year-ago figure of $200,000 that is a gain of 9%, and liabilities account for 53.6% of assets.`
    ]
  },
  interpret: [
    `Net worth is a stock, not a flow. It says what is held at a moment, and it moves with asset prices as much as with savings.`,
    `A negative net worth is common early in a career with student debt and a mortgage, and is not by itself a sign of poor decisions. What matters is the direction and the size of the monthly payments against income.`,
    `Valuing property at what you paid rather than what you might sell for keeps the figure stable. Marking to market can move it a long way in a short time and says more about the housing market than about you.`
  ],
  assumptions: [
    `The calculation is a single snapshot and does not discount future income, future pension or anything not entered.`,
    `It does not account for the tax owed on a future sale, the liquidity of a particular asset, or the risk attached to holding one asset type.`,
    "It is arithmetic on figures you supply. It is not financial advice and it does not assess whether any holding is suitable."
  ],
  faqs: [
    { q: "What is net worth?", a: "It is everything you own minus everything you owe. Cash, investments and property count as assets; mortgages, loans and card balances count as liabilities." },
    { q: "How do I calculate my net worth?", a: "Add the market value of everything you own, subtract every balance you owe, and the result is your net worth. Include all debts, not only the largest one." },
    { q: "Should property be included?", a: "Yes, at a realistic figure. Using what you paid rather than a hoped-for sale price keeps the number stable and stops market movements from dominating the result." },
    { q: "Is a negative net worth bad?", a: "It is common with student debt and a mortgage and does not by itself indicate poor decisions. The direction of change and the payments against income matter more than the starting figure." },
    { q: "How often should I check it?", a: "Quarterly is usually enough for most households. Checking more often rarely adds information and the movement between checks is usually noise." },
    { q: "Does net worth include my pension?", a: "Only if you enter it. A defined-contribution balance can be valued easily; a defined benefit is harder, and treating the annual pension as an asset requires a judgement that changes the figure considerably." }
  ],
  sources: [
    { name: "CFPB: What is a debt-to-income ratio?", url: "https://www.consumerfinance.gov/ask-cfpb/what-is-a-debt-to-income-ratio-en-1791/" },
    { name: "CFPB: Owning a home", url: "https://www.consumerfinance.gov/owning-a-home/" }
  ],
  reviewed: "2026-10-05",
  topic: "finance"
};