export default {
  title: "Compound Interest Calculator with Deposits",
  desc: "Compound interest calculator: find the future value of an initial amount plus monthly deposits, using a nominal annual rate with monthly, annual, quarterly or daily compounding assumptions.",
  intro: [
    `The compound interest calculator returns the future value of a starting balance plus a fixed deposit added every month, compounded over the years you enter. The balance is A = P·(1+i)^(12t) + PMT·[((1+i)^(12t) − 1)/i], where P is the initial amount, PMT is the end-of-month deposit, t is the years invested and i is the effective monthly rate, i = (1 + r/k)^(k/12) − 1, derived from the annual rate r and the compounding frequency k: 12 for monthly, 1 for annual, 4 for quarterly or 365 for daily. The deposit is added after each month's growth. At a 0% rate, the calculator adds the starting amount and deposits without using the formula's division by i. The result is split into contributions and modeled interest.`,
    `That detail matters because many savers contribute every month, not once a year. Seeing contributions and growth side by side helps students, households, and long-term savers understand how time, consistency, and return assumptions interact. It is especially useful when you want to answer practical questions such as whether saving more or starting earlier will move the goal faster.`
  ],
  steps: [
    `Enter your starting balance in "Initial amount". If you are beginning from zero, leave that field at 0 and focus on the monthly deposit effect.`,
    `Set "Monthly deposit" to the amount you expect to add each month. This calculator adds that deposit after applying the monthly growth step in each loop.`,
    `Type the "Nominal annual rate", choose "Years", and select a "Compounding" option. The tool transforms the selected compounding frequency into an effective monthly rate before running the projection.`,
    `Look at "Future value" first, then compare "Contributions" and "Interest". This helps you see how much of the ending balance came from your own deposits versus growth.`,
    `Use the yearly table for pattern recognition. Early on, deposits usually dominate; later, growth often becomes a larger share of the annual increase.`
  ],
  example: {
    title: `Example: building a long-term savings balance`,
    text: [
      `Suppose "Initial amount" is $15,000, "Monthly deposit" is $300, "Nominal annual rate" is 6%, "Years" is 18, and "Compounding" is Monthly. With those exact inputs, the calculator shows a "Future value" of $160,257.45.`,
      `The calculator starts at $15,000 and computes an effective monthly rate from the 6% nominal annual rate and monthly compounding. Then each month it applies growth and adds the $300 deposit. Over 18 years, your total "Contributions" reach $79,800.00, which is the original $15,000 plus 216 monthly deposits of $300. The remainder, $80,457.45, is shown as "Interest", and together they equal the final $160,257.45.`
    ]
  },
  interpret: [
    `Pay close attention to the split between contributions and interest. That tells you whether the result depends mainly on what you save or on the assumed rate of return, which is important because future returns are uncertain.`,
    `Time is often the strongest variable in compound growth. Extending the horizon by a few years can have a larger effect than many people expect because gains themselves begin to earn gains.`,
    `If you are planning for a goal, test both optimistic and conservative rates. A plan that works only under a high-return assumption may deserve a second look.`
  ],
  assumptions: [
    `This calculator treats the entered rate as a nominal annual rate and assumes it stays constant for the full period. Real investment returns vary from month to month and year to year.`,
    `It models end-of-month contributions. Even when annual, quarterly or daily compounding is selected, the corresponding nominal-rate growth factor is converted into a mathematically equivalent monthly rate and applied monthly. It does not reproduce an institution's actual posting dates or day-count convention.`,
    `Taxes, investment fees, inflation, and changes in deposit amount are not included. Those can materially affect real-world ending balances.`,
    `Deposits are treated as equal monthly amounts added consistently throughout the projection. Irregular cash flows require separate analysis.`
  ],
  faqs: [
    {
      q: `What is the difference between contributions and interest here?`,
      a: `Contributions are the dollars you personally put in, including the starting balance and monthly deposits. Interest is the growth above that amount produced by the assumed rate and time horizon.`
    },
    {
      q: `Why does starting earlier matter so much?`,
      a: `Earlier money gets more time to compound. Even when monthly deposits are modest, an extra few years can noticeably increase the ending balance because growth keeps building on prior growth.`
    },
    {
      q: `Does monthly compounding always beat annual compounding by a lot?`,
      a: `Not always by a lot, but more frequent compounding generally increases the balance when the annual rate and deposits are the same. The size of the difference depends on the rate and the time period.`
    },
    {
      q: `Can I use this for investment planning?`,
      a: `Yes, as a simple projection tool. Just remember that the rate is an assumption, not a promise, and market results can be uneven even if the long-run average seems reasonable.`
    },
    {
      q: `Why does the table become more impressive later on?`,
      a: `Because a larger balance creates more dollar growth at the same percentage rate. Once the account has built up, each year's gains can be larger even if your monthly deposit stays unchanged.`
    },
    {
      q: `Should I raise my deposit or my expected rate in the scenario?`,
      a: `You can directly control your deposit, but you cannot control market returns in the same way. For planning purposes, increasing savings is usually the more reliable lever to test.`
    },
    {
      q: "How do monthly deposits affect compound interest?",
      a: "In this calculator, the monthly deposit is added during every monthly step of the projection, so it increases both your total contributions and the balance that can keep growing later. That means regular deposits usually matter most early in the plan, while compound growth becomes more powerful once the account is larger. Raising the monthly deposit is often the most reliable way to improve the ending value."
    },
    {
      q: "Does compounding frequency matter if I contribute monthly?",
      a: "Yes, although the effect is often smaller than changing the rate, time horizon, or deposit amount. This calculator converts the chosen compounding frequency into an effective monthly growth rate, then applies that rate in a monthly loop with your deposit. More frequent compounding usually produces a slightly higher ending balance when the annual rate and all other inputs stay the same."
    }
  ],
  sources: [
    { name: `CFPB: What is compound interest?`, url: `https://www.consumerfinance.gov/ask-cfpb/what-is-compound-interest-en-1961/` },
  
  ],
  reviewed: `2026-10-06`,
  topic: `finance`,
};
