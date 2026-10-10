export default {
  title: "Savings Account APY Calculator",
  desc: "Project a savings balance and interest earned from a quoted APY, with the equivalent monthly rate and no double-counting of compounding.",
  intro: [
    `Annual percentage yield already includes the effect of compounding over one year. If an account quotes 4.2% APY, $10,000 grows to $10,420 after one year while the APY remains constant. The correct projection is balance = deposit × (1 + APY)^years.`,
    `Compounding frequency is not requested because applying monthly compounding to an APY would count compounding twice. Frequency is needed when the input is a nominal annual interest rate, not when the bank has already converted that rate to APY.`
  ],
  steps: [
    `Enter the starting deposit. The calculator assumes there are no later deposits or withdrawals.`,
    `Enter the quoted annual percentage yield, not a nominal interest rate or APR.`,
    `Set the number of years. Fractions such as 0.5 can be used for a six-month projection.`,
    `Read the projected balance and interest earned. The equivalent monthly rate is derived from the APY rather than used to compound the APY again.`,
    `Treat a multi-year result as a scenario because savings APYs are usually variable.`
  ],
  example: {
    title: "Example: $10,000 at 4.2% APY",
    text: [
      `A $10,000 deposit at 4.2% APY grows to $10,420 after one year, for $420 of interest, assuming the APY does not change and there are no fees or withdrawals.`,
      `The equivalent monthly rate is about 0.3434%. Twelve months at that equivalent rate reproduce the 4.2% annual yield; the calculator does not divide 4.2% by twelve and compound it as though it were a nominal rate.`
    ]
  },
  interpret: [
    `APY is the most useful rate for comparing deposit accounts because it incorporates compounding. Two accounts with the same APY have the same one-year percentage growth before fees, even if they credit interest on different schedules.`,
    `The average monthly interest is total projected interest divided by the number of months. Actual monthly credits need not be equal because the balance and day count can change.`,
    `Savings APYs are commonly variable. A five-year projection at today's APY is a sensitivity scenario, not a promised return.`
  ],
  assumptions: [
    `The entered APY remains constant for the whole projection.`,
    `There are no additional deposits, withdrawals, fees, taxes or tiered balance rates.`,
    `Fractional-year growth uses the equivalent periodic growth implied by the APY. A bank's actual daily-balance and day-count method can differ slightly.`,
    `Deposit insurance and account eligibility are not evaluated.`
  ],
  faqs: [
    { q: "Does APY already include compound interest?", a: "Yes. APY is the effective one-year yield after compounding. Compounding an APY again as a nominal rate overstates the return." },
    { q: "How much does $10,000 earn at 4.2% APY?", a: "$420 over one year if the APY stays at 4.2% and there are no fees, deposits or withdrawals." },
    { q: "Why is there no compounding-frequency field?", a: "Because the input is APY. Frequency is required to convert a nominal rate into an effective yield, but the quoted APY has already made that conversion." },
    { q: "Is the equivalent monthly rate APY divided by 12?", a: "Not exactly. It is (1 + APY)^(1/12) − 1, which compounds back to the entered annual yield." },
    { q: "Will a high-yield savings APY stay fixed?", a: "Usually not. Savings rates commonly change with market conditions and bank policy, so longer projections should be tested at several APYs." },
    { q: "Does the result include tax?", a: "No. Interest may be taxable depending on jurisdiction and account type. The result is before tax and fees." }
  ],
  sources: [
    { name: "CFPB: What is the difference between an interest rate and APY?", url: "https://www.consumerfinance.gov/ask-cfpb/what-is-the-difference-between-an-interest-rate-and-the-annual-percentage-yield-apy-en-100/" },
    { name: "FDIC: Your Insured Deposits", url: "https://www.fdic.gov/resources/deposit-insurance/brochures/insured-deposits/" }
  ],
  reviewed: "2026-10-06",
  topic: "finance"
};
