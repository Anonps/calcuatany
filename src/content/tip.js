export default {
  desc: "Tip calculator: split a bill between people and see the tip amount, the total bill and the per person share for any tip rate.",
  intro: [
    `A tip calculator returns what each person owes when a bill is split evenly, along with the tip amount, the total bill and the tip per person. The tip is Bill × t, where t is the tip percentage from 0 to 100, so 18 means 18%. The total is the bill plus that tip, and the per person figure divides it by the number of people, from 1 to 100. Nothing else is applied: the bill you enter is used exactly as given, and the split is always equal.`,
    `This kind of calculation is useful anytime people want clarity before they pay. Diners use it to avoid mental math at the end of a meal, travelers use it when tipping customs vary by destination, and groups use it to split a shared expense without awkward guesswork. A clear tip estimate can also help with budgeting because a percentage that feels small on a menu price can noticeably increase the final amount once several items, drinks, or fees are included.`
  ],
  steps: [
    `Enter the full amount you want to tip on in Bill. The calculator does not decide whether that number should be before tax or after tax, so use the same base you personally want to apply.`,
    `Type the gratuity percentage in Tip. Enter 18 for eighteen percent, 20 for twenty percent, and so on.`,
    `Enter the number of people sharing the cost in People. The split is equal, so everyone is assigned the same share.`,
    `Read the main Per person result first, then review the supporting rows for Tip, Total, and Tip per person to see the breakdown.`,
    `If you are checking against a receipt, look closely at what is already included. Some bills add a service charge automatically, and entering the wrong Bill base can make the result misleading.`
  ],
  example: {
    title: `Example: splitting a restaurant bill`,
    text: [
      `Suppose Bill is 72.5, Tip is 18, and People is 5. The calculator returns Per person as $17.11. It also shows Tip as $13.05, Total as $85.55, and Tip per person as $2.61.`,
      `The math starts with the tip itself: 72.5 multiplied by 18 percent equals $13.05. Add that to the original bill to get a total of $85.55. Then divide the total by 5 people, which gives $17.11 per person after rounding to cents. The separate Tip per person line divides the $13.05 tip by 5 and displays $2.61, so you can see how much of each person's share comes from gratuity.`
    ]
  },
  interpret: [
    `Per person is usually the most actionable number because it tells each person what to contribute when the bill is split evenly. If one person is covering the check, the Total line matters more because it includes both the meal cost and the gratuity.`,
    `The Tip line rises directly with both the Bill and the Tip percentage. A small increase in the percentage has a bigger dollar impact on large bills than on small ones, which is why checking the number before paying can be useful.`,
    `Use the result as a clean equal split, not as a fairness judgment. If people ordered very different amounts, had separate drinks, or want to round up for convenience, the calculator's even division may not match what the group decides to do.`
  ],
  assumptions: [
    `The calculator applies the tip percentage to the Bill exactly as entered. It does not decide whether tipping should be based on a pre-tax subtotal, a post-tax total, or a service-included amount.`,
    `It assumes an equal split across the People field. There is no option for weighted shares, separate entrées, or one person paying for extras.`,
    `The result is rounded for display in dollars and cents. Because the displayed per-person shares are rounded, the visible numbers may not add back to the total perfectly in every case.`,
    `This is a simple percentage tool, not a guide to etiquette. Tipping customs vary by place, business type, and service model, so the appropriate percentage is a judgment call outside the calculator itself.`
  ],
  faqs: [
    {
      q: `Should I tip on the pre-tax or after-tax amount?`,
      a: `This calculator can support either approach because it simply uses the Bill you enter. Some people prefer to tip on the pre-tax subtotal, while others use the final restaurant total before any added gratuity. The key is to enter the exact base you intend to use.`
    },
    {
      q: `What if a service charge is already included?`,
      a: `Check the receipt carefully before adding another percentage. If the bill already includes gratuity or a service charge, entering the full amount and then adding a standard tip could overstate what you meant to pay. In that case, you may want to reduce the Bill base or choose a smaller additional percentage.`
    },
    {
      q: `Why is Tip per person slightly different from Per person minus the food share?`,
      a: `The displayed values are rounded to cents. When several rounded amounts are shown separately, a one cent difference can appear compared with an unrounded internal value. That is normal for money calculations formatted for display.`
    },
    {
      q: `Can I use this for delivery or salon services too?`,
      a: `Yes. The tool does not assume a restaurant specifically. Any time you want to apply a percentage gratuity to a bill and optionally split it evenly, the same math works.`
    },
    {
      q: `What happens if only two people share a bill for six?`,
      a: `Set People to the number of contributors, not necessarily the number of diners, if your goal is to split the payment among payers. The calculator divides the total equally among whatever number you enter. If contributions are unequal, calculate separate shares manually.`
    },
    {
      q: `Does this calculator tell me what tip percentage I should choose?`,
      a: `No. It is a math tool, not a recommendation engine. It helps you understand the dollar effect of a percentage you select so you can make an informed choice for the situation.`
    }
  ],
  sources: [
    { name: `IRS Publication 531: Reporting Tip Income`, url: `https://www.irs.gov/publications/p531` },
    { name: `U.S. Department of Labor: Tip Regulations under the Fair Labor Standards Act`, url: `https://www.dol.gov/agencies/whd/flsa/tips` },
  ],
  reviewed: `2026-10-07`,
  topic: `finance`
};
