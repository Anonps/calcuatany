export default {
  title: "Savings Account Calculator",
  desc: "See what a savings account pays over months or years, with the balance, the total interest earned and the average monthly interest.",
  intro: [
    `A savings account pays interest on a balance that stays available, compounding on whatever frequency the institution credits. The balance after t years is deposit × (1 + APY/t)^t, where APY is the annual percentage yield and t the compounding frequency. Unlike a fixed term, there is no penalty for withdrawing and no commitment beyond the notice period.`,
    `That flexibility is why the yield is usually lower than a term deposit offers. On a $10,000 balance at a 4.2% yield compounded monthly for a year, the balance reaches $10,428.18 and the interest is $428.18. The interest is credited monthly at about $35.68, and a saver can withdraw on any day and keep the interest earned to that point.`
  ],
  steps: [
    `Enter the "Deposit" and the "Annual percentage yield" the account quotes. Use the yield rather than the rate, because the yield already includes compounding.`,
    `Set the "Years" to the period you are projecting over.`,
    `Set the "Compounding times a year" to what the account actually credits, which is often monthly and occasionally daily.`,
    `Read the "Balance" and "Interest per month", which is the useful figure for judging whether the account is worth keeping.`
  ],
  example: {
    title: "Example: $10,000 at 4.2% becomes $10,428.18 after a year",
    text: [
      `A $10,000 deposit at a 4.2% annual percentage yield compounded monthly for one year grows to $10,428.18, which is $428.18 of interest.`,
      `The average interest per month is $35.68, and the effective monthly rate is 0.3468%. At that pace a saver who withdraws in the middle of a month keeps the interest credited up to that date.`
    ]
  },
  interpret: [
    `Savings rates are variable and reset as the central bank moves, so the quoted yield describes the current month rather than a guaranteed year.`,
    `Minimum balance requirements matter. Several institutions pay a higher rate only above a threshold, and dropping below it can move you to a much lower tier.`,
    `Deposit insurance limits apply per depositor per institution, which affects how a large balance should be split rather than where it is held.`
  ],
  assumptions: [
    `The calculation assumes the yield holds for the whole period and that compounding runs as stated.`,
    "It does not model fees, tiered rates, tax on the interest, or a change in the yield.",
    "It assumes deposits are only the initial amount, with no further additions or withdrawals."
  ],
  faqs: [
    { q: "How much interest does a savings account pay?", a: "It pays the annual percentage yield, compounded on the balance. On $10,000 at 4.2% compounded monthly, the balance reaches $10,428.18 after a year." },
    { q: "What is a high-yield savings account?", a: "A savings account paying a yield above the rate offered on the standard account at most institutions, usually because it has fewer features or a higher minimum balance. The rate is variable rather than fixed." },
    { q: "How is savings interest taxed?", a: "In the United States it is taxed as ordinary income in the year it is credited, so the account is not tax-deferred and the tax is due even if the money stays in the account." },
    { q: "Is my savings account insured?", a: "In the United States, deposit insurance covers amounts up to a limit per depositor per insured institution, so a balance above the limit is only partly covered however long it is left there." },
    { q: "Should I put more in a high-yield account?", a: "Compare the yield against what you would get in a fixed term for money you will not need. The saving account is for money you might need, because that flexibility is what it pays for." },
    { q: "Does the interest compound in a savings account?", a: "Yes, on whatever frequency the institution credits. More frequent compounding produces a slightly higher effective yield from the same quoted rate." }
  ],
  sources: [
    { name: "CFPB: What is the annual percentage rate?", url: "https://www.consumerfinance.gov/ask-cfpb/what-is-an-apr-en-107/" },
    { name: "CFPB: How do I choose a bank account?", url: "https://www.consumerfinance.gov/ask-cfpb/how-do-i-choose-a-bank-account-en-47/" }
  ],
  reviewed: "2026-10-05",
  topic: "finance"
};