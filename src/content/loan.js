export default {
  title: "Loan Payment Calculator",
  desc: "Loan payment calculator: monthly payment, total paid and total interest on any fixed-rate loan, from the loan amount, annual rate and term.",
  intro: [
    `The monthly payment on a fixed-rate loan is M = P·r / (1 − (1+r)^−n), where P is the amount borrowed, r is the annual interest rate divided by 1,200 to give the monthly rate, and n is the number of monthly payments. The term in years is converted to months and rounded before the formula runs, and the calculator then returns the monthly payment, the total paid across the term, and the total interest, which is the total paid minus the amount borrowed. When the annual rate is zero the formula reduces to P ÷ n.`,
    `That matters because the monthly payment is only part of the story. Borrowers also need to know how much interest accumulates across the entire repayment schedule and how many payments they are committing to. A clear estimate can help with budgeting, comparing offers, and deciding whether to shorten the term or borrow less.`
  ],
  steps: [
    `Enter the amount you plan to borrow in "Loan amount". This is the principal before any interest is added.`,
    `Type the annual "Interest rate" as a percentage. Even a modest change here can materially affect both the monthly payment and the lifetime interest cost.`,
    `Set "Term" in years. The calculator rounds that figure to months, so a value like 4.5 years becomes the nearest whole number of monthly payments.`,
    `Start with the main "Monthly payment" result, then look at "Total paid" and "Total interest". Those rows help you see the difference between affordability today and borrowing cost over time.`,
    `If you are comparing options, hold two fields steady and change one. For example, keep the rate the same and test a shorter term to see how much faster repayment increases the payment and lowers interest.`
  ],
  example: {
    title: `Example: borrowing for a planned expense`,
    text: [
      `Assume a "Loan amount" of $18,000, an "Interest rate" of 8.4%, and a "Term" of 4 years. With those values, the calculator returns a "Monthly payment" of $442.82.`,
      `The term becomes 48 monthly payments because 4 years times 12 months equals 48. The fixed-rate amortization formula produces a payment that is displayed as $442.82. Using the unrounded payment internally across 48 months gives "Total paid" of $21,255.37; subtracting the original $18,000 principal gives "Total interest" of $3,255.37. Multiplying the displayed, rounded payment can differ from the internally calculated total by a cent.`
    ]
  },
  interpret: [
    `Use the monthly payment to judge cash-flow fit, but do not stop there. Two loans can have similar payments while carrying very different total interest costs if one stretches repayment much longer.`,
    `The term and interest rate pull in opposite directions for many borrowers. A longer term softens the payment but increases the amount of interest paid across the life of the loan, while a shorter term does the reverse.`,
    `If you are near a payment limit, test several scenarios before committing. A slightly smaller loan amount may reduce pressure more safely than extending the term too far.`
  ],
  assumptions: [
    `This calculator assumes a fixed rate and equal monthly payments from start to finish. It does not model variable-rate loans or promotional periods.`,
    `It rounds the entered term in years to a whole number of months. That is practical for monthly repayment planning, but a lender may structure timing differently in formal documents.`,
    `Fees, origination charges, insurance, penalties, and taxes are not included. Those can raise the true cost of borrowing even when the scheduled payment looks manageable.`,
    `The payment schedule is theoretical and based on standard amortization math. Your lender's disclosures control the exact figures you are legally agreeing to.`
  ],
  faqs: [
    {
      q: `Why can two loans with the same amount have different monthly payments?`,
      a: `The payment depends on both the interest rate and the repayment term. A lower rate or longer term usually reduces the monthly payment, though a longer term can increase total interest over time.`
    },
    {
      q: `Does a lower monthly payment always mean a better loan?`,
      a: `Not necessarily. A lower payment can simply mean you are paying for more months. Check "Total interest" and "Total paid" alongside the payment so you see the full cost.`
    },
    {
      q: `Can I use this for a zero-interest loan?`,
      a: `Yes. When the annual rate is zero, the formula effectively spreads the principal evenly across the number of payments. That can be useful for simple repayment plans between family members or promotional offers.`
    },
    {
      q: `What does amortization mean in plain language?`,
      a: `Amortization means each payment covers that month's interest first and then pays down some principal. Early payments often contain more interest, while later payments shift more heavily toward principal.`
    },
    {
      q: `Should I choose the shortest term I can qualify for?`,
      a: `Only if the payment leaves enough room in your budget for normal living costs and emergencies. Paying faster saves interest, but choosing a payment that is too tight can create strain elsewhere.`
    },
    {
      q: `Does this calculator include extra payments?`,
      a: `No. It assumes the scheduled monthly payment is made each month and nothing more. If you plan to prepay principal, the actual interest you pay could be lower than this estimate.`
    },
    {
      q: "How much will my loan payment be?",
      a: "Your payment depends on three inputs in this calculator: the amount borrowed, the annual interest rate, and the term in years. Once you enter those values, the tool converts the term to monthly payments and returns the fixed monthly payment, total paid, and total interest. If the payment feels too high, testing a smaller loan amount can be more revealing than looking at the rate alone."
    },
    {
      q: "How do I estimate a personal loan payment?",
      a: "Use the personal loan amount as Loan amount, enter the quoted annual interest rate, and set the repayment term in years. The calculator assumes a fixed-rate installment loan with equal monthly payments, which matches many personal loans. It will not include origination fees or optional insurance, so compare the monthly payment here with the lender disclosures before you make a decision."
    }
  ],
  sources: [
    { name: `CFPB: What is a personal loan?`, url: `https://www.consumerfinance.gov/ask-cfpb/what-is-a-personal-loan-en-1361/` },
  
  ],
  reviewed: `2026-10-28`,
  topic: `finance`,
};
