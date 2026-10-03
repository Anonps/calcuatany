export default {
  title: "Mortgage Calculator with Taxes & Insurance",
  desc: "Calculate the full monthly mortgage payment including principal and interest, property tax, homeowners insurance, PMI and HOA dues, with an amortization schedule.",
  intro: [
    `The monthly mortgage payment is the sum of five parts: principal and interest, property tax divided by twelve, homeowners insurance divided by twelve, private mortgage insurance (PMI), and HOA dues. Principal and interest are calculated as M = P·r / (1 − (1+r)^−n), where P is the loan amount after the down payment, r is the monthly interest rate (the annual rate divided by twelve) and n is the total number of payments. The remaining four are recurring monthly charges added to that figure.`,
    `PMI is the part most calculators leave out. It is required by the lender whenever the down payment is below 20% of the purchase price, is usually priced between 0.3% and 1.5% of the loan amount per year, and is normally charged in monthly instalments until the loan reaches 78% of the original value. A buyer who puts 5% down on a $300,000 home with a $285,000 loan at a 0.6% PMI rate pays about $143 extra every month, which changes which homes they can afford. Setting the PMI rate to zero in this calculator turns it off, which is what you would do if you are exempt, such as with a VA loan.`,
    `This page lets you enter every one of those amounts, see the all-in monthly cost, and then add an extra monthly payment to see how much total interest it saves and how many months it removes from the loan. Homebuyers, homeowners comparing options, and anyone setting a target price range can use it. A small change in rate, down payment, or term can change the payment by hundreds of dollars per month, so seeing the numbers before you shop helps you judge affordability, cash needs, and the long-run interest tradeoff.`
  ],
  steps: [
    `Enter the home's "Home price" and your planned "Down payment". The calculator subtracts down payment from price to get the loan amount actually financed.`,
    `Set "Loan term" in years and "Interest rate" as the annual percentage rate used for the fixed payment formula. Longer terms lower the monthly payment but usually increase total interest.`,
    `Fill in "Property tax / year" and "Insurance / year" with annual estimates, not monthly figures. The calculator divides each by 12 and adds them after the mortgage payment is calculated.`,
    `Review "Monthly payment" first, then compare "Principal & interest", "Tax", and "Insurance" in the detail rows. This shows how much of the housing cost comes from the loan versus ownership expenses.`,
    `Use "Loan amount" and "Total interest" to understand the bigger picture. If you want to test a different scenario, change just one field at a time so you can see which input moves the result most.`
  ],
  example: {
    title: `Example: estimating a payment on a mid-priced home`,
    text: [
      `Suppose "Home price" is $425,000, "Down payment" is $85,000, "Loan term" is 30 years, "Interest rate" is 6.25%, "Property tax / year" is $5,100, and "Insurance / year" is $1,800. With those inputs, the calculator shows a "Monthly payment" of $2,668.44.`,
      `The loan amount is $340,000 because $425,000 minus $85,000 equals $340,000. Using the fixed-rate payment formula on $340,000 over 360 months at 6.25% gives "Principal & interest" of $2,093.44 per month. The annual tax adds $425.00 per month and insurance adds $150.00 per month. Added together, $2,093.44 + $425.00 + $150.00 equals the displayed $2,668.44. The calculator also reports "Total interest" of $413,637.85 over the full term.`
    ]
  },
  interpret: [
    `Read the main result as a baseline monthly housing payment, not a full all-in ownership budget. Utilities, repairs, association dues, maintenance reserves, and closing costs are separate decisions that are not included here.`,
    `The two biggest drivers are usually the financed balance and the interest rate. A bigger down payment lowers both the amount borrowed and the total interest paid, while a shorter term raises the monthly payment but reduces long-run interest.`,
    `If the payment feels close to your ceiling, stress-test the numbers. Try a slightly higher rate, higher tax estimate, or lower down payment to see whether the purchase still fits comfortably.`
  ],
  assumptions: [
    `This calculator assumes a fixed interest rate for the entire loan term. It does not model adjustable-rate mortgages, teaser rates, or refinancing later.`,
    `Property tax and insurance are simply divided by 12 and added to the payment. The calculation does not model escrow shortages, changing tax assessments, or premium increases over time.`,
    `PMI, HOA dues, flood insurance, maintenance, and closing costs are not included. For many buyers, those items materially affect affordability.`,
    `The output focuses on scheduled payments only. It does not account for extra principal payments, late fees, or the exact day-count conventions a lender may use.`
  ],
  faqs: [
    {
      q: `Why is my mortgage payment higher than principal and interest alone?`,
      a: `Because this calculator adds the monthly share of annual property tax and homeowners insurance. Many borrowers pay those through escrow, so the cash outflow each month is higher than the loan payment by itself.`
    },
    {
      q: `Does a longer loan term always make a mortgage cheaper?`,
      a: `It usually lowers the monthly payment, but it often increases total interest because you stay in debt longer. The cheaper monthly figure can hide a much larger total borrowing cost over 30 years.`
    },
    {
      q: `What if my down payment equals the home price?`,
      a: `Then there is nothing to finance, and this specific mortgage calculator will not produce a loan payment. In that situation you would own the home outright, though taxes, insurance, and other carrying costs would still exist.`
    },
    {
      q: `Should I include estimated taxes and insurance even if I am not sure yet?`,
      a: `Yes. Using realistic estimates is better than leaving them at zero because those costs affect the monthly budget. If you do not have exact quotes, use local tax information and a conservative insurance estimate, then update the numbers later.`
    },
    {
      q: `How should I compare two mortgage offers with this tool?`,
      a: `Keep "Home price", "Down payment", tax, and insurance the same, then change the rate or term. That isolates the loan structure so you can see how the monthly payment and total interest respond to each offer.`
    },
    {
      q: `Is total interest the same as the total amount I pay for the house?`,
      a: `No. "Total interest" only measures the borrowing cost attached to principal and interest payments. The full cash cost of homeownership also includes the down payment, taxes, insurance, maintenance, and other transaction expenses.`
    },
    {
      q: "How much mortgage can I afford?",
      a: "This calculator does not approve a loan amount or apply lender underwriting rules. Instead, it helps you test a home price, down payment, rate, tax, and insurance against a monthly payment you can handle. A practical approach is to try several price points and compare the result with your broader budget, other debts, and cash reserves, rather than treating the number as a formal affordability limit."
    },
    {
      q: "What is a 30 year fixed mortgage monthly payment?",
      a: "In this calculator, a 30 year fixed mortgage payment depends on the loan amount after down payment, the annual interest rate, and the yearly tax and insurance amounts you enter. Set Loan term to 30 years, then review the main monthly payment plus the principal and interest detail. If you want only the fixed loan payment, look at the Principal & interest row instead of the all-in monthly total."
    }
  ],
  sources: [
    { name: `Consumer Financial Protection Bureau`, url: `https://www.consumerfinance.gov/` },
    { name: `Federal Reserve`, url: `https://www.federalreserve.gov/` },
    { name: `Investor.gov`, url: `https://www.investor.gov/` }
  ],
  reviewed: `2026-10-02`,
  topic: `finance`,
};
