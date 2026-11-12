export default {
title: "Loan Payoff Calculator",
  desc: "Find out how much faster an extra monthly payment clears a loan, how many months it saves, and how much interest it removes.",
  intro: [
    `A loan payoff calculator shows how long a balance takes to clear and how much of the payment goes to interest rather than the debt itself. Each month the interest due is a share of the balance you still owe, so early payments are mostly interest and later payments are mostly principal. Adding an extra amount to each instalment shortens the schedule and cuts the total interest, because the balance starts falling earlier and every later month is charged on a smaller number.`,
    `On a $20,000 balance at 12% with a $500 monthly payment, the model clears the loan in 52 months at a cost of about $5,669 in interest. Raising the payment to $700 brings payoff forward to 34 months and reduces interest to about $3,671. The larger monthly payments do not increase total dollars paid: because the loan ends sooner, modeled total payments fall by about $1,998.`
  ],
  steps: [
    `Enter the "Current balance" you owe today, not the amount you originally borrowed.`,
    `Enter the "Annual interest rate" as a percentage, and the "Minimum monthly payment" you are actually required to pay.`,
    `Set "Extra monthly payment" to zero to see the baseline, then raise it to compare. The extra is paid in addition to the minimum.`,
    `Read "Months to pay off" for the baseline, then compare the two "Months to pay off" lines and the interest saved.`
  ],
  example: {
    title: "Example: $200 extra a month removes $1,998 of interest",
    text: [
      `Take a $20,000 balance at 12% a year with a $500 minimum monthly payment. At the minimum the loan takes 52 months to clear and costs $5,669.33 in total interest.`,
      `Paying $700 a month instead brings it to 34 months and $3,671.15 of interest. That saves $1,998.18 and ends the modeled loan 18 months earlier. Total modeled payments fall from $25,669.33 to $23,671.15; the higher monthly amount is paid for fewer months.`
    ]
  },
  interpret: [
    `Extra payments are unusually effective on high-interest debt. The same $200 a month on a credit card at 24% removes considerably more interest than on a mortgage at 4%.`,
    `Confirm with the lender that extra payments will be applied to principal and not to future interest. Some accounts require a designation, and a payment split the wrong way delays the effect.`,
    `Watch for prepayment penalties and for the effect on any insurance or loan-linked benefit tied to the original term before you change the schedule.`
  ],
  assumptions: [
    `The calculation assumes a fixed rate, equal monthly payments and no fees, missed payments or rate changes.`,
    `Extra payments are applied to principal after the scheduled interest, which is how lenders treat them by default.`,
    `It does not model interest-only periods, daily compounding conventions or prepayment penalties. It reports "No payoff" when the payment does not cover first-month interest or when the simulated balance is not cleared within 100 years.`
  ],
  faqs: [
    { q: "How much does paying extra each month save?", a: "It depends on the rate and how long the loan is left. On a $20,000 balance at 12%, an extra $200 a month cuts the payoff from 52 months to 34 and saves about $2,000 of interest." },
    { q: "Does an extra monthly payment reduce the total cost?", a: "It generally reduces modeled interest when the lender applies the extra amount to principal and no penalty or fee offsets the saving. The higher payment is made for fewer months, so compare total paid rather than adding the extra amount across the original term." },
    { q: "Should I put extra payments towards principal?", a: "Confirm with the lender how to designate additional principal and review the resulting statement. Payment-allocation procedures differ, and some systems may advance the due date rather than apply an amount in the way you intended." },
    { q: "What happens if I pay off the loan early?", a: "Future interest on a cleared balance stops, but the payoff quote may include accrued interest or fees. Some loans also have prepayment penalties, so request a current payoff amount and check the agreement." },
    { q: "Is it better to pay extra or keep an emergency fund?", a: "That depends on your liquidity needs, interest rate, other debts and risk of unexpected expenses. This calculator shows the loan effect only; it does not determine how much emergency cash you should retain." },
    { q: "Does this work for credit cards?", a: "The method is the same and the effect is stronger, because card rates are usually higher. Enter the card balance, its APR and the minimum payment." }
  ],
  sources: [
    { name: "Consumer Financial Protection Bureau: What is a prepayment penalty?", url: "https://www.consumerfinance.gov/ask-cfpb/what-is-a-prepayment-penalty-en-1019/" }
  ],
  reviewed: "2026-11-12",
  topic: "finance"
};