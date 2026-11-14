export default {
  title: "Emergency Fund Calculator",
  desc: "Set an emergency-fund target from essential monthly expenses and estimate the timeline from current savings and monthly contributions.",
  intro: [
    `An emergency-fund target can be expressed as essential monthly spending multiplied by the number of months you want covered. A household with $4,500 of essential monthly costs and a six-month target would aim for $27,000.`,
    `The appropriate number of months is personal rather than universal. Income stability, number of earners, dependants, insurance, health, access to credit and likely emergency costs can all affect the amount of liquidity a household wants.`
  ],
  steps: [
    `Enter essential monthly spending: costs that would continue during an income interruption, such as housing, basic food, utilities, transport, insurance and minimum debt payments.`,
    `Choose a whole number of months to cover.`,
    `Enter the amount already saved and the amount you can add each month.`,
    `Read the target, percentage funded, months of expenses currently covered and amount still needed.`,
    `If monthly saving is zero and the target is not met, the calculator reports that no timeline exists instead of saying the target is complete.`
  ],
  example: {
    title: "Example: six months of $4,500 essential spending",
    text: [
      `Six months of $4,500 essential monthly spending produces a $27,000 target.`,
      `Starting from zero and adding $800 a month takes 34 whole monthly contributions to reach or exceed the target. Existing savings reduce the remaining dollar requirement directly; the displayed timeline then rounds up to the first whole monthly contribution that meets or exceeds the target. This simple model assumes no investment growth.`
    ]
  },
  interpret: [
    `"Funded" compares current savings with the target. A value above 100% means current savings exceed the entered target.`,
    `"Current expenses covered" divides current savings by essential monthly spending and can be useful even before the full goal is reached.`,
    `The timeline is a planning estimate. Irregular contributions, withdrawals and changes in expenses will change the actual completion date.`
  ],
  assumptions: [
    `Essential monthly spending and the monthly saving amount remain constant.`,
    `Contributions are counted in whole months and no interest, investment return, tax or account fee is included.`,
    `The tool does not determine which expenses are essential or recommend a universal target.`,
    `A dedicated emergency reserve is different from sinking funds for predictable costs such as annual insurance, planned repairs or tuition.`
  ],
  faqs: [
    { q: "How much should an emergency fund contain?", a: "There is no single correct amount. Many people model several months of essential expenses, then adjust for income stability, dependants, insurance and risks specific to their household." },
    { q: "What counts as essential spending?", a: "Include costs that would continue during an income interruption: housing, basic food, utilities, necessary transport, insurance, healthcare and minimum debt payments. Optional spending can usually be excluded." },
    { q: "What happens if I enter zero monthly saving?", a: "If the target is not already met, the calculator reports no timeline at zero per month. If current savings already meet the target, it reports that the target is met." },
    { q: "Why are contributions rounded to whole months?", a: "The model assumes one monthly contribution at a time and returns the first whole month in which savings reach or exceed the target." },
    { q: "Does the calculator include savings interest?", a: "No. Emergency savings rates can change, and access and principal stability may matter more than projected yield. The timeline uses contributions only." },
    { q: "Is an emergency fund the same as saving for planned expenses?", a: "No. Predictable costs are better handled with separate sinking funds so they do not repeatedly deplete the emergency reserve." }
  ],
  sources: [
    { name: "CFPB: An essential guide to building an emergency fund", url: "https://www.consumerfinance.gov/an-essential-guide-to-building-an-emergency-fund/" },
    { name: "FDIC: Saving for the Unexpected and Your Future", url: "https://www.fdic.gov/consumer-resource-center/2022-02/saving-unexpected-and-your-future" }
  ],
  reviewed: "2026-10-06",
  topic: "finance"
};
