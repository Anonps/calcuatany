export default {
  title: "Bi-Weekly Mortgage Calculator",
  desc: "See how paying half the monthly mortgage amount twice a week, thirteen times a year, shortens the term of the loan and cuts the total interest.",
  intro: [
    `A bi-weekly mortgage payment is half the monthly payment made twice a week, and there are twenty-six of them in a year against the twelve monthly payments they replace. The arithmetic that makes it work is that half a monthly payment is not exactly a fortnight of interest: half of a monthly amount is a little more than half of the interest due in a month, because interest accrues daily while the monthly payment is fixed. Twenty-six of those slightly-larger halves add up to a yearly total slightly above twelve monthly payments, and that difference comes straight off the balance.`,
    `The effect is a shorter term rather than a smaller payment, which is what distinguishes it from simply paying extra. On a $300,000 loan at 6.5% over 30 years the monthly payment is about $1,896.65, and paying $2,054.70 bi-weekly clears the debt roughly seventy months early and saves several thousand dollars in interest, while the amount paid each fortnight stays below the monthly figure.`
  ],
  steps: [
    `Enter the "Loan balance" still outstanding and the "Interest rate" on it.`,
    `Set the "Remaining term" in years. Most bi-weekly arrangements only work with a fixed-rate mortgage, because the amount of a monthly payment would otherwise change with the rate.`,
    `Read "Bi-weekly payment" for the amount to pay every fortnight, then compare it against "Monthly payment" to see that it is smaller than a month but larger than half.`,
    `Read "Months saved" and "Interest saved" for what the change is worth over the life of the loan.`
  ],
  example: {
    title: "Example: $1,896.65 monthly becomes $2,054.70 bi-weekly",
    text: [
      `Take a $300,000 balance at 6.5% across 30 years. The monthly payment is $1,896.65, and the bi-weekly payment is that figure multiplied by 13 and divided by 12, which is $2,054.70.`,
      `Over a year the monthly schedule pays $22,759.80 and the bi-weekly schedule pays $23,422.20, a difference of $662.40. Applied against the balance throughout, the loan clears about seventy months early and the interest saved runs to several thousand dollars.`
    ]
  },
  interpret: [
    `The saving comes from paying earlier, not from a lower rate. Nothing about the loan changes; only the timing of the payments does.`,
    `Accelerated bi-weekly pays on a schedule tied to pay cycles, which is when the money is actually available. Standard bi-weekly falls on fixed dates and is slightly less effective.`,
    `Some lenders charge for setting a bi-weekly plan up, and some treat it as a modified loan rather than a payment arrangement. Check the terms before signing, because a fee can absorb a large part of the saving on a small loan.`
  ],
  assumptions: [
    `The calculation assumes a fixed rate, equal payments and no extra principal beyond the accelerated schedule.`,
    `It assumes payments land evenly through the year. A lender that only accepts monthly payments, or one that places the bi-weekly payment in a suspense account, changes the result.`,
    `It does not model a rate reset, refinancing, or changes in the loan balance from anything other than the payments shown.`
  ],
  faqs: [
    { q: "How does a bi-weekly mortgage payment work?", a: "You pay half the monthly amount every fortnight. Because half a monthly payment is slightly more than half a month's interest, twenty-six of them a year come to slightly more than twelve monthly payments, which reduces the balance faster." },
    { q: "Does a bi-weekly mortgage save money?", a: "Yes, and the saving is the interest you avoid by clearing the loan earlier. On a $300,000 loan at 6.5% over 30 years it shortens the term by roughly seventy months." },
    { q: "Is bi-weekly the same as paying extra?", a: "No. Paying extra keeps the original schedule and shortens the term from a lump sum, whereas bi-weekly restructures the schedule itself. The total paid differs and so does the pattern." },
    { q: "How much should a bi-weekly payment be?", a: "Half the monthly payment multiplied by 13 and divided by 12. On a $1,896.65 monthly payment that is $2,054.70, which is more than half but less than a full monthly payment." },
    { q: "Does any lender offer bi-weekly payments?", a: "Many do, and some charge a setup fee or treat it as a modified loan. Ask what the fee is and how payments are applied, because some place them in a suspense account rather than against the principal." },
    { q: "Can I get the same result by paying extra monthly?", a: "Often yes, and it avoids the setup fee and the administrative work. The bi-weekly structure helps mainly because the extra amount arrives automatically rather than depending on monthly discipline." }
  ],
  sources: [
    { name: "CFPB: What is a mortgage?", url: "https://www.consumerfinance.gov/ask-cfpb/what-is-a-mortgage-en-101/" },
    { name: "CFPB: How do I get a mortgage?", url: "https://www.consumerfinance.gov/ask-cfpb/how-do-i-get-a-mortgage-en-2105/" }
  ],
  reviewed: "2026-10-05",
  topic: "finance"
};