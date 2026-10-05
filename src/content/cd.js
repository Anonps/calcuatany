export default {
  title: "Certificate of Deposit Calculator",
  desc: "Work out what a certificate of deposit pays at maturity, how much interest it earns, and what withdrawing before the term ends would cost you.",
  intro: [
    `A certificate of deposit pays a fixed rate on a fixed deposit for a set term, and the balance at maturity is deposit × (1 + r/n)^(n × years), where r is the annual rate and n the compounding frequency. The rate is locked for the whole term, which is the trade: you are guaranteed a known return and give up access until the term ends.`,
    `Early withdrawal is the part that carries cost. Most institutions apply a penalty of one year's interest, which is why a certificate broken in the eleventh month of a two-year term can end with less than the deposit. The calculator reports both the value at maturity and what the common one-year rule would return, so the two can be compared before committing.`
  ],
  steps: [
    `Enter the "Deposit" you are placing and the "Annual rate" quoted. Longer terms usually quote higher rates, so use the rate for the term you choose rather than the headline.`,
    `Set the "Term" in years and the "Compounding times a year", which is often monthly or daily.`,
    `Read "Value at maturity" and "Interest earned" for the outcome if the deposit stays until the term ends.`,
    `Read the early withdrawal line before committing, particularly if you might need the money before the term does.`
  ],
  example: {
    title: "Example: $10,000 at 4.5% for two years becomes $10,939.90",
    text: [
      `A $10,000 deposit at 4.5% compounded monthly over two years grows to $10,939.90 at maturity, which is $939.90 of interest, or 9.4% of the deposit over the whole term.`,
      `Withdrawn after one year, the common rule of one year's interest would leave $459.40, giving $10,459.40. Leaving early in the second year would therefore throw away $480.50 of interest that had already been earned.`
    ]
  },
  interpret: [
    `The rate is fixed for the term but not beyond it. Reinvesting at maturity exposes you to whatever rates are available then, which is a different risk from a market investment.`,
    "Banks and credit unions must offer deposit insurance up to a limit per depositor per institution, which changes the practical value of splitting a large deposit across institutions.",
    `A ladder of certificates of different maturities spreads both the reinvestment risk and the point at which money becomes available, at the cost of holding several rather than one.`
  ],
  assumptions: [
    `The calculation assumes the rate holds for the whole term and that compounding runs as stated without a rate reset.`,
    "It does not model fees, the exact early withdrawal penalty of any particular institution, or tax on the interest.",
    "It assumes the deposit is held to maturity. The early withdrawal figure follows the common one-year-interest rule, which is a convention rather than a universal requirement."
  ],
  faqs: [
    { q: "How does a certificate of deposit work?", a: "You place a deposit for a set term at a fixed rate. Interest is added on a compounding basis and the balance is returned at maturity. Withdrawing before the term ends usually incurs a penalty." },
    { q: "Is a certificate of deposit insured?", a: "In the United States, deposit insurance covers amounts up to a limit per depositor per insured institution, so a large deposit split across banks is partly covered and a large one held in a single account is not." },
    { q: "What happens if I break a certificate of deposit early?", a: "Most institutions charge one year's interest as a penalty. A two-year certificate broken after thirteen months would often return less than the deposit, not merely less interest." },
    { q: "Do certificate of deposit rates change?", a: "Not during the term. The rate is fixed when you place the deposit. What changes is the rate available at maturity when you reinvest." },
    { q: "How are certificates of deposit taxed?", a: "Interest is taxed as ordinary income in the year it is credited, which is a difference from an account where tax is paid on withdrawal." },
    { q: "Is a certificate of deposit better than savings?", a: "It usually pays more because the deposit is committed, which is exactly why it suits money you will not need rather than money you might." }
  ],
  sources: [
    { name: "CFPB: What is a certificate of deposit?", url: "https://www.consumerfinance.gov/ask-cfpb/what-is-a-certificate-of-deposit-en-1001/" },
    { name: "CFPB: What is the annual percentage rate?", url: "https://www.consumerfinance.gov/ask-cfpb/what-is-an-apr-en-107/" }
  ],
  reviewed: "2026-10-05",
  topic: "finance"
};