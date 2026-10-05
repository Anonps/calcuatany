export default {
  title: "Percent Change Calculator",
  desc: "Work out the percentage change between two values, and see what a given percentage increase or decrease actually runs from or to.",
  intro: [
    `Percentage change measures how much a value moved relative to where it started, calculated as (new − old) ÷ old × 100. It is the standard way to describe a change of any size, and the key point is that it is relative to the original value rather than to the new one.`,
    `That asymmetry is the part that causes trouble. Going from 80 to 100 is a 25% increase, but coming back from 100 to 80 is a 20% decrease, not 25%. The same two values give different percentages depending on direction, because the base changes. Recovering from a 20% fall requires a 25% rise, not 20%.`
  ],
  steps: [
    `Enter the "Original value" — the figure before the change.`,
    `Enter the "New value" after the change.`,
    `Read the "Percent change" and note its sign, which shows the direction.`,
    `Use "Original as a share of the new" and "New as a multiple of the original" to see the relationship from either end.`
  ],
  example: {
    title: "Example: 80 to 100 is a 25% increase",
    text: [
      `A value rising from 80 to 100 has a difference of 20. Dividing 20 by the original 80 gives 0.25, which is a 25% increase.`,
      `The reverse, from 100 to 80, is a difference of −20 against an original of 100, which is −20%. The same movement is described differently because the base is different in each direction.`
    ]
  },
  interpret: [
    `Percentage change is relative, so the same absolute move means different things at different levels. A $500 rise is large on $1,000 and small on $50,000.`,
    `A fall is always larger than the rise that undoes it. After a 50% fall you need a 100% rise to return to where you started.`,
    `For changes measured over time it is often clearer to give both the percentage and the original figure, because a percentage without its base can be misleading out of context.`
  ],
  assumptions: [
    `The calculation is a single change between two values and assumes the comparison is meaningful, which is not true across different units.`,
    "It does not handle a series of changes, where compounding applies and the average of the individual percentages is not the overall change.",
    "It does not distinguish a change in a measured quantity from a change in a price, where the base may itself have moved."
  ],
  faqs: [
    { q: "How do you calculate percentage change?", a: "Subtract the original from the new value, divide by the original, and multiply by 100. Going from 80 to 100 is (100 − 80) ÷ 80, which is 25%." },
    { q: "Why is a 50% drop not undone by a 50% rise?", a: "Because the base changes. After falling from 100 to 50, a 50% rise gives 75 rather than 100, so undoing a 50% fall needs a 100% rise." },
    { q: "Is a percentage increase or decrease better?", a: "A rise of any size is preferable to a fall of any size, but the magnitude is relative. Comparing 10% on one measurement against 10% on another only means something if the bases are comparable." },
    { q: "What is the difference between percent change and percentage points?", a: "Percentage points are the difference between two percentages. Percent change is relative to a starting value. A rate moving from 5% to 6% is a rise of one percentage point and of 20%." },
    { q: "Can percent change exceed 100%?", a: "Yes, on an increase. Doubling from 50 to 100 is 100%, and tripling is 200%. On a decrease the figure cannot go below −100%, because a value cannot fall by more than its whole amount." },
    { q: "How do I find the original from a percent change?", a: "Divide the new value by one plus the change as a decimal. A value of 120 after a 20% rise came from 100." }
  ],
  sources: [
    { name: "NIST/SEMATECH e-Handbook of Statistical Methods", url: "https://www.itl.nist.gov/div898/handbook/" },
    { name: "OpenStax, Introductory Statistics 2e: The Standard Normal Distribution", url: "https://openstax.org/books/introductory-statistics-2e/pages/6-1-the-standard-normal-distribution" }
  ],
  reviewed: "2026-10-05",
  topic: "math"
};