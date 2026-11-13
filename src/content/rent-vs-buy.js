export default {
  title: "Rent vs Buy Monthly Cost Calculator",
  desc: "Compare monthly rent with a home's first-month cash outlay, mortgage interest, principal paid, property tax, insurance and HOA dues.",
  intro: [
    `Rent and a mortgage payment are not directly equivalent. Rent is a housing expense, while a mortgage payment contains interest, which is a cost, and principal, which reduces debt and builds equity. This calculator separates those pieces for the first month and adds property tax, homeowners insurance and HOA dues to show the owner's cash outlay.`,
    `The page deliberately does not claim a complete rent-versus-buy break-even date. A defensible long-term comparison also needs maintenance, closing and selling costs, home-price changes, rent increases, investment returns on the down payment, taxes and the length of stay. Without those inputs, a precise break-even month would look useful but be misleading.`
  ],
  steps: [
    `Enter the home price and down payment. The difference is the loan amount used in the fixed-rate mortgage calculation.`,
    `Enter the mortgage rate and term, then add annual property tax, annual insurance and monthly HOA dues.`,
    `Enter the rent for a genuinely comparable home.`,
    `Compare "Owner monthly cash outlay" with rent to understand the immediate budget difference.`,
    `Review first-month interest and principal separately. Principal reduces the loan balance; interest, tax, insurance and HOA are grouped as first-month unrecoverable owner costs.`,
    `Do not treat the unrecoverable-cost comparison as a full investment decision because maintenance, transaction costs, appreciation and opportunity cost are not included.`
  ],
  example: {
    title: "Example: separating owner cash flow from first-month principal reduction",
    text: [
      `Suppose a home costs $320,000 with $64,000 down, a 6.5% rate over 30 years, $5,000 annual property tax, $1,500 annual insurance and no HOA. The $256,000 loan has a principal-and-interest payment of about $1,618.09.`,
      `First-month interest is about $1,386.67 and first-month principal reduction is about $231.43. Adding $416.67 of tax and $125 of insurance produces an owner cash outlay of about $2,159.76 and first-month unrecoverable owner costs of about $1,928.33. Those figures can be compared with the entered $2,500 rent, while remembering that omitted maintenance and transaction costs can materially change the decision.`
    ]
  },
  interpret: [
    `"Owner cash-flow difference" answers the immediate budget question: how much more or less leaves the household each month under the entered ownership scenario.`,
    `"Unrecoverable cost vs rent" removes first-month principal because that amount reduces the mortgage balance. It does not assert that saleable equity increased by the same amount, because market value and transaction costs are not modeled. It is still incomplete because maintenance, closing costs, selling costs and opportunity cost are omitted.`,
    `The principal share usually rises over time while interest falls on a fixed-rate amortizing loan. The first-month split should not be treated as constant for the full term.`
  ],
  assumptions: [
    `The mortgage is fixed-rate with equal monthly principal-and-interest payments. The displayed principal and interest split is for the first month only.`,
    `Property tax and insurance are divided by twelve and assumed constant. PMI, maintenance, repairs, utilities and special assessments are not included.`,
    `Rent is assumed to describe a comparable property. Rent growth, renter insurance and moving costs are not modeled.`,
    `The calculator does not estimate a break-even date or recommend renting or buying. Appreciation, investment return on the down payment, tax effects, purchase closing costs and sale costs are required for a fuller comparison.`
  ],
  faqs: [
    { q: "Why isn't the whole mortgage payment treated as a cost?", a: "Part of an amortizing mortgage payment reduces principal and builds equity. Interest is a financing cost; principal changes the form of your net worth from cash to home equity, subject to property value and transaction costs." },
    { q: "What are unrecoverable owner costs here?", a: "For the first month they are mortgage interest, property tax, homeowners insurance and HOA dues. Maintenance and transaction costs are also economically important but are not inputs in this calculator." },
    { q: "Why doesn't the calculator show a break-even month?", a: "A credible break-even estimate needs assumptions for appreciation, rent growth, maintenance, buying and selling costs, investment returns, taxes and length of stay. Deriving it only from rent, a down payment and one mortgage payment would be misleading." },
    { q: "Does principal always equal equity gained?", a: "It reduces the loan balance dollar for dollar, but usable equity also depends on the property's market value and the costs of selling or refinancing." },
    { q: "Does the owner cash outlay include PMI?", a: "No. If the down payment is below 20%, estimate PMI separately and add it to the ownership cash outlay. The dedicated PMI calculator can estimate that amount." },
    { q: "Can I use the first-month split for every year?", a: "No. On a fixed-rate amortizing mortgage, interest generally falls and principal rises over time even though the scheduled principal-and-interest payment stays level." }
  ],
  sources: [
    { name: "CFPB: Owning a home", url: "https://www.consumerfinance.gov/owning-a-home/" },
    { name: "CFPB: How does paying down a mortgage work?", url: "https://www.consumerfinance.gov/ask-cfpb/how-does-paying-down-a-mortgage-work-en-1943/" }
  ],
  reviewed: "2026-10-06",
  topic: "finance"
};
