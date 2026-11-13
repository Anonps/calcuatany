export default {
  title: "Certificate of Deposit Calculator",
  desc: "Calculate CD value at maturity and model an early withdrawal using the withdrawal month and penalty quoted by the institution.",
  intro: [
    `A certificate of deposit grows a fixed deposit at a stated rate for a fixed term. With a nominal annual rate r compounded n times per year, maturity value is deposit × (1 + r/n)^(n × years).`,
    `Early-withdrawal penalties are not universal. They can vary by institution, CD term, account agreement and withdrawal date. Instead of assuming a supposed standard penalty, this calculator asks for the number of months of simple interest stated in the account terms and subtracts that amount from the balance accrued at the selected withdrawal month.`
  ],
  steps: [
    `Enter the deposit, nominal annual rate, term and compounding frequency shown in the account terms.`,
    `Enter an early-withdrawal month that occurs before maturity.`,
    `Enter the penalty as months of simple interest on the original deposit. For example, enter 3 when the disclosed penalty is three months of interest.`,
    `Read value at maturity for the hold-to-term scenario.`,
    `Compare accrued interest, entered penalty and estimated early-withdrawal value. A penalty can exceed accrued interest and reduce the returned amount below the original deposit.`
  ],
  example: {
    title: "Example: $10,000 at 4.5% for two years",
    text: [
      `A $10,000 deposit at a nominal 4.5% rate compounded monthly for two years grows to $10,939.90, earning $939.90 by maturity.`,
      `After 12 months the balance is about $10,459.40. If the account agreement specifies a penalty equal to three months of simple interest, the modeled penalty is $112.50 and the estimated withdrawal value is $10,346.90. That is $593 less than waiting until maturity.`
    ]
  },
  interpret: [
    `"Interest accrued by withdrawal" is what the entered rate and compounding produce before the penalty. "Estimated early withdrawal value" subtracts the entered penalty.`,
    `"Gain / loss vs original deposit" shows whether the modeled penalty consumes only interest or also part of principal.`,
    `The maturity rate is fixed only for the current CD term. Reinvestment after maturity occurs at whatever rates are available then.`
  ],
  assumptions: [
    `The nominal rate and compounding frequency remain fixed through the term.`,
    `The penalty model is months × nominal annual rate ÷ 12 × original deposit. Accrued value at an entered withdrawal month uses the formula's fractional-year compound projection; it does not reproduce an institution's daily-balance, posting-date or day-count method. An institution may calculate both accrual and penalty differently.`,
    `The model permits a penalty larger than accrued interest because some agreements may reduce principal. Confirm whether the institution caps its penalty.`,
    `Taxes, fees, partial withdrawals, callable CDs, brokered-CD market value and deposit-insurance eligibility are not modeled.`
  ],
  faqs: [
    { q: "Is there a standard CD early-withdrawal penalty?", a: "No. Penalties vary by institution and product. Use the account disclosure rather than assuming three, six or twelve months applies everywhere." },
    { q: "Can an early-withdrawal penalty reduce principal?", a: "Potentially. If the modeled penalty exceeds accrued interest, the estimated withdrawal value falls below the original deposit. Whether that can occur depends on the account agreement." },
    { q: "Why does the calculator ask for a nominal rate and frequency?", a: "The maturity formula needs both when the quoted input is a nominal annual interest rate. If the institution quotes APY instead, use an APY-based calculation rather than compounding APY again." },
    { q: "What does months of simple interest mean?", a: "The calculator estimates one month as original deposit × nominal annual rate ÷ 12, then multiplies by the entered penalty months." },
    { q: "Does the calculation include tax?", a: "No. Interest reporting and taxation depend on jurisdiction and account ownership." },
    { q: "Is a CD insured?", a: "Coverage depends on the institution, ownership category and total deposits. Verify coverage with the relevant deposit insurer and institution." }
  ],
  sources: [
    { name: "CFPB: What is a certificate of deposit?", url: "https://www.consumerfinance.gov/ask-cfpb/what-is-a-certificate-of-deposit-en-1001/" },
    { name: "FDIC: Certificates of Deposit", url: "https://www.fdic.gov/resources/consumers/consumer-news/2023-07.html" }
  ],
  reviewed: "2026-10-06",
  topic: "finance"
};
