export default {
  title: "Hourly to Salary Calculator",
  desc: "Salary calculator: convert hourly, weekly, monthly or yearly pay into the equivalent figures for every other period using your hours per week.",
  intro: [
    `The salary calculator returns the yearly, monthly, weekly, daily and hourly equivalents of one pay amount, whichever of those four periods you enter it in. An hourly rate becomes yearly pay as Yearly = Hourly × Hours per week × 52; a weekly rate is multiplied by 52, a monthly rate by 12, and a yearly rate is taken as given. The yearly figure is then divided by 12 for monthly, by 52 for weekly, by 260 for daily, which assumes 52 weeks of 5 days, and by 52 and then by hours per week for hourly.`,
    `This is useful for employees comparing job offers, freelancers checking whether a quoted rate meets a yearly target, managers building budgets, and anyone translating a paycheck into a bigger picture. Looking at income in more than one unit helps with planning because rent is monthly, many employers quote annual pay, and some side work is paid by the hour. A clear conversion also makes it easier to discuss overtime expectations, part-time schedules, and what a change in hours could do to total earnings.`
  ],
  steps: [
    `Enter the amount in Pay amount. Use the gross figure you want to compare, not a take-home amount after taxes or deductions.`,
    `Choose the matching time period in Per. Select Hour if your Pay amount is an hourly wage, Week for weekly pay, Month for a monthly amount, or Year for annual salary.`,
    `If you selected Hour, enter your regular schedule in Hours / week. This field matters because the yearly result is calculated as hourly pay times Hours / week times 52.`,
    `Read the main result first. It shows Yearly, then the calculator also lists Monthly, Weekly, Daily (5 days), and Hourly so you can compare the same pay in several ways.`,
    `If the result looks off, check whether your Pay amount represents gross pay, whether Per matches that amount, and whether Hours / week reflects your normal schedule rather than an occasional busy week.`
  ],
  example: {
    title: `Example: converting an hourly wage to yearly pay`,
    text: [
      `Suppose Pay amount is 28.5, Per is Hour, and Hours / week is 37.5. With those inputs, the calculator returns Yearly as $55,575.00. It also shows Monthly as $4,631.25, Weekly as $1,068.75, Daily (5 days) as $213.75, and Hourly as $28.50.`,
      `The math follows the formula in the calculator. First, multiply 28.5 by 37.5 to get $1,068.75 per week. Then multiply that weekly amount by 52 weeks to get $55,575.00 per year. The monthly figure is the yearly amount divided by 12, which gives $4,631.25. Because the calculator defines daily pay as a 5 day workweek across 52 weeks, it divides the yearly amount by 260 and gets $213.75 per day.`
    ]
  },
  interpret: [
    `The most important output is the one that fits the decision you are making. Yearly is helpful for offer comparisons and long-term budgeting, Monthly helps with bills and savings plans, and Weekly or Hourly can be easier to compare against a current role.`,
    `Changes in Hours / week have a direct effect when you convert from hourly pay. The calculator assumes the same weekly schedule across the full year, so even a small change in regular hours can move the yearly figure more than people expect.`,
    `Use the result as a starting point, not a full compensation analysis. Bonuses, commissions, employer retirement matches, paid time off, overtime rules, and benefits can materially change the value of an offer even when the base pay conversions look similar.`
  ],
  assumptions: [
    `This calculator works with gross pay only. It does not subtract income tax, payroll tax, health insurance, retirement contributions, or any other deductions from the amount you enter.`,
    `When Per is Hour, the calculator assumes 52 working weeks in a year and a steady Hours / week schedule. It does not model unpaid leave, seasonal work, shift premiums, or overtime multipliers.`,
    `The Daily (5 days) result is a simple conversion from yearly pay divided by 260 workdays. That is a convenient comparison number, but it may not match jobs that use four day schedules, rotating shifts, or irregular calendars.`,
    `If you enter a weekly, monthly, or yearly amount, the calculator converts that number mechanically. It does not test whether the amount reflects a real payroll pattern such as biweekly checks or semimonthly pay.`
  ],
  faqs: [
    {
      q: `Should I enter gross pay or take-home pay?`,
      a: `Use gross pay if you want standard salary comparisons. Gross pay is the amount before taxes and deductions, which makes it easier to compare jobs or rates consistently. If you enter take-home pay, the conversion still works mathematically, but it will not represent pre-tax salary.`
    },
    {
      q: `Why does the yearly result depend so much on Hours / week?`,
      a: `For hourly pay, the calculator multiplies your hourly rate by Hours / week and then by 52. That means every change in regular weekly hours changes the annual total as well. If your hours vary a lot, try several scenarios instead of relying on one estimate.`
    },
    {
      q: `Does this calculator include overtime?`,
      a: `No. It assumes one steady rate and one steady weekly schedule. If you regularly earn overtime, shift differentials, or commissions, you would need to add those amounts separately to compare your total compensation more accurately.`
    },
    {
      q: `Is the daily figure based on all calendar days?`,
      a: `No. The calculator labels it Daily (5 days) because it spreads yearly pay across 260 workdays, which is 52 weeks times 5 days. It is meant as a workday comparison, not as a calendar-day income number.`
    },
    {
      q: `Can I use this for part-time work?`,
      a: `Yes. It can be especially helpful for part-time roles because the yearly impact of a lower Hours / week schedule is not always obvious at first glance. Just make sure the Hours / week value matches your expected regular schedule rather than your maximum availability.`
    },
    {
      q: `What if I am paid biweekly or semimonthly?`,
      a: `This calculator does not have a separate payroll frequency field for those cases. A practical approach is to convert your paycheck into a weekly, monthly, or yearly amount first, then enter that figure with the matching Per setting. That keeps the comparison aligned with the calculator's conversion rules.`
    },
    {
      q: "How do I convert salary to hourly pay?",
      a: "Enter the amount, choose Year in the Per field, and the calculator will convert that annual figure into hourly pay using the Hours / week value on the page. The hourly result is found by dividing yearly pay by 52 weeks and then by weekly hours. Because of that, the same salary produces a different hourly figure if you assume a different regular schedule."
    },
    {
      q: "How do I convert annual salary to monthly pay?",
      a: "Use Per = Year if you already have an annual salary, and the calculator will show Monthly as the yearly amount divided by 12. That gives a simple gross monthly equivalent for planning and comparisons. It does not reflect tax withholding, benefits, or payroll timing, so it is best treated as a budgeting estimate rather than an exact paycheck forecast."
    }
  ],
  sources: [
    { name: `U.S. Bureau of Labor Statistics`, url: `https://www.bls.gov/` },
    { name: `Internal Revenue Service`, url: `https://www.irs.gov/` }
  ],
  reviewed: `2026-10-02`,
  topic: `finance`
};
