export default {
  title: "Money Market vs CD Calculator",
  desc: "Compare a money market account with a certificate of deposit at the same deposit and term, with the difference in what you end up with.",
  intro: [
    `A money market account and a certificate of deposit both pay interest on a deposit, and both compound. The difference is not the arithmetic but the access. A money market account has no fixed term and is usually withdrawable on short notice, while a certificate of deposit locks the deposit until its term ends and charges a penalty for leaving early.`,
    `On a $10,000 deposit over one year, a money market at 4.30% gives $10,438.58 and a certificate at 4.50% gives $10,459.40. The certificate is ahead by $20.82, which is small enough that the access difference often matters more than the yield.`
  ],
  steps: [
    `Enter the "Deposit" you are comparing at.`,
    `Enter the "Money market rate" and the "CD rate". Use the rate for your actual term, since certificates quote higher rates for longer terms.`,
    `Set the "Term" in years and the compounding frequency the accounts use.`,
    `Read the "Difference" and weigh it against the access line. A few dollars of extra yield is not worth a penalty if you might need the money.`
  ],
  example: {
    title: "Example: the certificate is ahead by $20.82 on a one-year term",
    text: [
      `On $10,000 over one year compounded monthly, a money market at 4.30% gives $10,438.58 and a certificate at 4.50% gives $10,459.40. The certificate is ahead by $20.82.`,
      `That difference is the entire value of locking the money for a year. If the money might be needed, the certificate's early withdrawal penalty of a year's interest would turn a $20.82 gain into a loss.`
    ]
  },
  interpret: [
    `Certificates quote higher rates because the deposit is committed. The rate is the price of the access you give up, not a free return.`,
    `Money market rates are variable and reset with policy, so the figure describes the current month rather than a guaranteed year.`,
    `Both accounts are deposit products rather than investments. Neither is exposed to market movements, and neither is protected from inflation over a long period.`
  ],
  assumptions: [
    `The calculation assumes both rates hold for the term and compound as stated.`,
    "It does not model the early withdrawal penalty, minimum balances, tiered rates, or fees at either institution.",
    "It compares the two products purely on the balance at the end of the term and does not weigh access, tax or inflation."
  ],
  faqs: [
    { q: "Which is better, a money market or a certificate of deposit?", a: "The certificate pays more, because the deposit is committed. Whether that is worth it depends on whether you will need the money, since the difference is often only a few dollars over a year." },
    { q: "Can I withdraw from a money market account?", a: "Usually yes, often on short notice, though some institutions impose a limit on withdrawals per month. That access is what the lower yield pays for." },
    { q: "What happens if I break a certificate of deposit early?", a: "Most institutions charge one year's interest as a penalty, which on a certificate broken in its final year can return less than the original deposit." },
    { q: "Are money market accounts insured?", a: "In the United States, yes, up to the deposit insurance limit per depositor per institution, the same as a certificate of deposit." },
    { q: "Is a money market account the same as a money market fund?", a: "No. A money market account is a bank deposit paying interest. A money market fund is an investment that holds short-term instruments and is not a deposit, so it is not insured and its value can fall." },
    { q: "Which has better rates?", a: "Certificates generally, particularly for longer terms, and the rate is fixed for the term. Money market rates are variable and tend to track policy rates." }
  ],
  sources: [
    { name: "CFPB: What is a money market account?", url: "https://www.consumerfinance.gov/ask-cfpb/what-is-a-money-market-account-en-1003/" },
    { name: "CFPB: What is a certificate of deposit?", url: "https://www.consumerfinance.gov/ask-cfpb/what-is-a-certificate-of-deposit-en-1001/" }
  ],
  reviewed: "2026-10-05",
  topic: "finance"
};