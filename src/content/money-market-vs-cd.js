export default {
  title: "Money Market vs CD Calculator",
  desc: "Compare projected money-market and certificate-of-deposit balances using APY, term and any monthly money-market fee.",
  intro: [
    `Annual percentage yield (APY) already incorporates compounding over one year. This calculator therefore applies each entered APY directly instead of treating it as a nominal rate and compounding it a second time.`,
    `A CD commonly offers a fixed return for a stated term in exchange for restricted access. A money market deposit account generally permits more access, but its APY can change. Rates, fees, minimums and withdrawal rules vary, so the higher projection is not automatically the better account.`
  ],
  steps: [
    `Enter the deposit and the advertised money market APY.`,
    `Add any monthly maintenance fee that would actually apply after available fee waivers. Fees are deducted after monthly growth in this estimate.`,
    `Enter the CD APY and a comparison term matching the CD's maturity.`,
    `Compare projected values and net gains, then review access rules, early-withdrawal terms, rate guarantees and deposit-insurance eligibility.`
  ],
  example: {
    title: "Example: a $20 difference before fees",
    text: [
      `With $10,000 for one year, a 4.30% money market APY projects to $10,430.00 when there is no monthly fee. A 4.50% CD APY projects to $10,450.00 at maturity.`,
      `The projected difference is $20.00. A recurring money-market fee would widen that difference, while an early CD withdrawal could reduce the CD return according to its account agreement.`
    ]
  },
  interpret: [
    `APY is designed for annual yield comparisons, but the money market APY is usually variable and the CD APY may be fixed only through maturity.`,
    `A monthly fee can consume much of a modest yield difference. Check balance-based fee waivers and tiered APYs.`,
    `Liquidity has value. Money needed for near-term expenses may not be suitable for a CD even when its projected maturity balance is higher.`
  ],
  assumptions: [
    `Both entered APYs remain unchanged throughout the selected term. Actual money market rates may change at any time.`,
    `The term is rounded to whole months. The CD remains open until maturity, so no early-withdrawal penalty is modeled.`,
    `Money-market fees are charged monthly after estimated interest. CD fees, tiered rates, minimum-balance rules, taxes and inflation are excluded.`,
    `The calculator compares deposit accounts, not money market mutual funds.`
  ],
  faqs: [
    { q: "Why is there no compounding-frequency field?", a: "APY already reflects compounding. Applying a separate compounding frequency to an APY would overstate the return." },
    { q: "Does a CD always pay more?", a: "No. Offers vary by institution, term and market conditions. Compare actual APYs and terms." },
    { q: "What happens if I withdraw from a CD early?", a: "The result depends on the account agreement. Penalties vary and may reduce earned interest or, in some cases, principal; this comparison assumes maturity." },
    { q: "Can a money market APY change?", a: "Generally yes. The projection holds the entered APY constant solely to make a like-for-like estimate." },
    { q: "Is a money market account a money market fund?", a: "No. A deposit account is offered by a bank or credit union. A money market mutual fund is an investment and is not a bank deposit." },
    { q: "Are these accounts insured?", a: "Eligible deposits may be insured within applicable limits at an FDIC-insured bank or federally insured credit union. Verify the institution, ownership category and coverage rather than assuming every product is covered." }
  ],
  sources: [
    { name: "CFPB: What is a money market account?", url: "https://www.consumerfinance.gov/ask-cfpb/what-is-a-money-market-account-en-1003/" },
    { name: "CFPB: What is a certificate of deposit?", url: "https://www.consumerfinance.gov/ask-cfpb/what-is-a-certificate-of-deposit-en-1001/" },
    { name: "FDIC: Understanding deposit insurance", url: "https://www.fdic.gov/resources/deposit-insurance/" }
  ],
  reviewed: "2026-10-06",
  topic: "finance"
};
