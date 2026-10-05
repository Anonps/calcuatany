export default {
  title: "Rent to Income Ratio Calculator",
  desc: "Compare your monthly rent against your gross income using the ratio lenders use, with the rent level that keeps it inside the range.",
  intro: [
    `The rent-to-income ratio is your monthly rent divided by your gross monthly income, and it is one of the first figures a landlord or a mortgage lender looks at. The calculation is rent ÷ income, expressed as a percentage. A ratio at or below 30% is generally comfortable, one at or below a third is the usual ceiling lenders apply, and anything above that is treated as stretched because a large share of income is already committed before anything else.`,
    `The ratio is separate from the affordability question. It does not account for other debts, savings or the cost of living, so a household can pass this test comfortably and still find the rent unaffordable once student loans and card payments are counted. It works as a first filter rather than a verdict.`
  ],
  steps: [
    `Enter your "Gross monthly income" — the amount before tax, including all income a lender would document.`,
    `Enter the "Monthly rent" for the property. Use the actual rent, not the amount you wish it were.`,
    `Read the "Rent to income ratio" as the headline figure, then the "Rule of thumb" line to see which band it falls into.`,
    `Compare "Rent at 30% of income" and "Rent at one third of income" against your actual rent to see the gap.`
  ],
  example: {
    title: "Example: $2,000 rent on a $5,000 income gives a 40% ratio",
    text: [
      `Suppose gross monthly income is $5,000 and the monthly rent is $2,000. Dividing 2,000 by 5,000 gives a ratio of 0.4, which is 40%.`,
      `That is above the usual one-third ceiling. The same income supports a rent of $1,500 at 30% and $1,666 at one third, so this property sits roughly $334 a month above the comfortable level.`
    ]
  },
  interpret: [
    `Landlords and lenders often apply the threshold to the joint income of everyone on the lease, which is why two incomes on one lease can pass a ratio that a single income fails.`,
    `Gross income is what counts, not take-home pay. A household spending a third of take-home income on rent may be well under the threshold on gross income, and vice versa.`,
    `Some lenders also require a minimum of twelve months of employment at the stated income, so a ratio that passes today may still not qualify a new application.`
  ],
  assumptions: [
    `The calculation is a single ratio and does not include other debts, so it is not a full affordability assessment.`,
    `It assumes one rent against one gross income. It does not model shared housing, benefits counted as income, or a rent that changes during the lease.`,
    `Thresholds differ by market and by lender. The 30% and one-third bands are conventions rather than rules that apply everywhere.`
  ],
  faqs: [
    { q: "What is a good rent to income ratio?", a: "At or below 30% of gross income is comfortable, and one third is the usual ceiling most lenders work to. Above that, a large share of income is already committed before other costs." },
    { q: "How do I calculate rent to income?", a: "Divide your monthly rent by your gross monthly income and multiply by 100. A $2,000 rent on a $5,000 income is 40%." },
    { q: "Should I use gross or net income?", a: "Gross, before tax. Lenders assess on gross income, which is why the ratio can look much lower than the share of your actual pay that goes to rent." },
    { q: "Does this account for other debts?", a: "No. It measures rent against income only. For a fuller picture, the debt-to-income ratio accounts for other monthly payments as well." },
    { q: "Why do landlords care about this ratio?", a: "Because a tenant spending a large share of income on rent is more likely to fall behind. The ratio gives a quick, consistent way to compare applicants before looking at anything else." },
    { q: "Can two incomes improve my ratio?", a: "Yes, provided both incomes are documented and stable. Two people on a lease are usually assessed on their combined gross income, which lowers the ratio for the same rent." }
  ],
  sources: [
    { name: "Consumer Financial Protection Bureau: What is a debt-to-income ratio?", url: "https://www.consumerfinance.gov/ask-cfpb/what-is-a-debt-to-income-ratio-en-1791/" },
    { name: "CFPB: Owning a home", url: "https://www.consumerfinance.gov/owning-a-home/" }
  ],
  reviewed: "2026-10-05",
  topic: "finance"
};