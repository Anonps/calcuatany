export default {
  title: "Percent Change Calculator",
  desc: "Calculate percentage change between two values, apply a percentage to a starting value, or reverse a change to find the required starting value.",
  intro: [
    `For a nonzero baseline, this calculator measures change as (new − original) ÷ |original| × 100. Using the absolute baseline keeps the sign tied to the direction of movement when negative values are entered. For ordinary positive quantities, this is the familiar percentage-change formula.`,
    `The page also performs a separate apply-or-reverse calculation. It can apply an entered percentage to a starting value and find the starting value that would become the entered new value after that change.`
  ],
  steps: [
    `Enter the original and new values for the first comparison.`,
    `If the original is zero, read the result as undefined rather than 0%; there is no nonzero baseline by which to divide the change.`,
    `Enter a percentage in “Change to apply” and a separate starting value to calculate the resulting value.`,
    `Use “Starting value needed to reach the new value” to reverse the entered change. A −100% change cannot be reversed because every starting value becomes zero.`
  ],
  example: {
    title: "Example: 80 to 100 is a 25% increase",
    text: [
      `The absolute difference is 20. Dividing 20 by the original 80 gives 0.25, so the increase is 25%. Reversing direction from 100 to 80 gives a 20% decrease because the baseline is then 100.`,
      `Applying the separate default change of 25% to 80 also gives 100. To reach a new value of 100 after a 25% increase, the required starting value is 100 ÷ 1.25 = 80.`
    ]
  },
  interpret: [
    `Percentage change is directional. Equal percentage decreases and increases generally do not cancel because the second change uses a different base.`,
    `A change from zero has an absolute difference but no finite conventional percentage change. Describe the before-and-after values instead.`,
    `Changes involving negative baselines can be domain-dependent. This calculator divides by the baseline's absolute magnitude; financial or scientific conventions may require another measure.`
  ],
  assumptions: [
    `The original and new values use the same unit and represent a meaningful comparison.`,
    `The comparison uses the absolute original value as denominator so movement upward has a positive sign even from a negative baseline.`,
    `The apply and reverse calculations use the multiplier 1 + percentage ÷ 100 and do not model a sequence of compounded changes.`,
    `Rounding is for display; calculations use unrounded values.`
  ],
  faqs: [
    { q: "Why is change from zero undefined?", a: "Percentage change divides by the original value. Division by zero is undefined, so reporting 0% would be incorrect." },
    { q: "Why does 80 to 100 differ from 100 to 80?", a: "The first change uses 80 as its base and equals 25%; the reverse uses 100 and equals −20%." },
    { q: "How do I apply a percentage change?", a: "Multiply the starting value by 1 plus the percentage written as a decimal. For a decrease, the decimal is negative." },
    { q: "How do I reverse a percentage increase?", a: "Divide the ending value by 1 plus the percentage as a decimal. Divide 120 by 1.20 to reverse a 20% increase." },
    { q: "Can a decrease be below −100%?", a: "For an ordinary nonnegative quantity, a drop below −100% would imply a negative ending value. Signed quantities can cross zero, but interpretation then depends on context." },
    { q: "What are percentage points?", a: "They are an absolute difference between percentages. Moving from 5% to 6% is one percentage point, but a 20% relative increase." }
  ],
  sources: [
    { name: "OpenStax: Percents", url: "https://openstax.org/books/prealgebra-2e/pages/6-2-solve-general-applications-of-percent" },
    { name: "NIST: Percent change and percent difference", url: "https://www.itl.nist.gov/div898/software/dataplot/refman2/auxillar/percentch.htm" }
  ],
  reviewed: "2026-10-07",
  topic: "math"
};
