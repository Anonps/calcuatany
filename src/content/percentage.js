export default {
  title: "Percentage Calculator",
  desc: "Percentage calculator for three problems at once: X percent of Y, X as a percentage of Y, and the percentage change from X to Y.",
  intro: [
    "A percentage calculator answers three questions from the same two inputs, X and Y. X% of Y is X/100 × Y, so 15% of 200 is 30. The second result, X as a percentage of Y, is X/Y × 100, and it shows a dash instead of a number when Y is zero. The third, percentage change from X to Y, is (Y − X)/|X| × 100, which measures the move against the size of the starting value and returns a dash when X is zero. Because the change is taken from X alone rather than from the larger of the two numbers, a rise can exceed 100%.",
    "Percentages matter because they put numbers on a common scale of one hundred. Saying a value increased by 20 percent tells a different story than saying it increased by 20 units, especially when the starting size changes. A compact calculator is useful because even simple percentage questions are easy to mix up in conversation. Are you finding part of a whole, converting a fraction to a rate, or measuring change from an original amount? This tool answers all three with a single pair of inputs, so you can see which framing matches the question you actually mean."
  ],
  steps: [
    "Enter X as the first number. In this calculator, X plays three roles at once: the percentage rate in the first result, the part in the second result, and the starting value in the change result.",
    "Enter Y as the second number. Y becomes the whole in the first result, the comparison base in the second result, and the ending value in the change result.",
    "Read the main line for X% of Y. The calculator applies the formula X divided by 100, multiplied by Y.",
    "Check the first row when your question is really, X is what percent of Y. That row divides X by Y and multiplies by 100, as long as Y is not zero.",
    "Use the second row for percentage change from X to Y. The calculator subtracts X from Y, divides by the absolute value of X, and multiplies by 100, which means it measures change relative to the size of the starting value."
  ],
  example: {
    title: "Example: X = 80 and Y = 200",
    text: [
      "Suppose X is 80 and Y is 200. With those inputs, the calculator shows 80% of 200 = 160 as the main result. It also shows 80 is what % of 200 = 40% and Change from 80 to 200 = 150%.",
      "Each output answers a different question. For the main result, 80 divided by 100 times 200 equals 160. For the comparison row, 80 divided by 200 times 100 equals 40 percent. For the change row, the increase is 200 minus 80, which is 120; dividing 120 by the absolute value of 80 gives 1.5, or 150 percent. Those are the exact values the calculator returns."
    ]
  },
  interpret: [
    "The most important step is matching the output to the real question. If you want a discount amount, X% of Y is probably the relevant line. If you want share of total, X is what percent of Y is the better fit. If you want growth or decline, read the change result.",
    "The change formula uses the absolute value of X in the denominator, so the starting number sets the scale. A small starting value can produce a very large percentage change even when the raw increase looks modest.",
    "Percentages are easiest to understand when you pair them with the underlying counts or amounts. A 50 percent increase from 2 to 3 is mathematically correct, but it tells a different practical story than a 50 percent increase from 2,000 to 3,000."
  ],
  assumptions: [
    "This calculator is built around exactly two inputs, X and Y, and returns three standard interpretations. It does not try to guess which of the three you intended.",
    "If Y is zero, the row for X is what percent of Y cannot be computed, so the calculator shows a dash instead of a number.",
    "If X is zero, the percentage change row cannot be computed because there is no valid starting base for relative change. The calculator also shows a dash in that case.",
    "Displayed values are rounded for readability using the site formatting rules, so repeating decimals may be shortened."
  ],
  faqs: [
    {
      q: "Why are there three different answers from the same inputs?",
      a: "Because percentage questions often sound similar while asking different things. One asks for a part of a whole, one asks for the part as a rate of the whole, and one asks for relative change from a starting value."
    },
    {
      q: "When should I use the change result?",
      a: "Use it when you want to know how much a value rose or fell relative to where it started. That is common in finance, pricing, traffic reports, and performance comparisons."
    },
    {
      q: "Why can percentage change be more than 100%?",
      a: "A value can more than double relative to its starting point. For example, going from 80 to 200 adds 120, and 120 is one and a half times 80, so the increase is 150 percent."
    },
    {
      q: "Why does the calculator use the absolute value of X for change?",
      a: "That matches the implementation of this tool and keeps the size of the starting value as the baseline. It helps the output describe magnitude of change in a consistent way."
    },
    {
      q: "Can I enter negative numbers?",
      a: "Yes. The calculator accepts negative values for X and Y, which can be useful in some math or accounting contexts. Just make sure the interpretation fits the real-world meaning of your numbers."
    },
    {
      q: "Is 20% off the same as subtracting 20?",
      a: "No. Twenty percent off means subtracting 20 percent of the original amount, not subtracting 20 units. The calculator is useful precisely because those two ideas are easy to confuse."
    },
    {
      q: "How do I calculate percentage increase?",
      a: "On this page, percentage increase is handled by the Change from X to Y row. The calculator subtracts X from Y, divides the difference by the absolute value of X, and multiplies by 100. If Y is larger than X, the result is a positive increase; if Y is smaller, it becomes a negative percentage change. That makes X the starting value and Y the ending value."
    },
    {
      q: "How do I find percentage difference between two numbers?",
      a: "This calculator does not use a separate average-based percentage difference formula. Instead, it gives you two nearby views: X is what percent of Y and Change from X to Y. If you want to compare one number as a share of the other, use the first row. If you want relative increase or decrease from a starting number, use the change row."
    }
  ],
  sources: [
    { name: `Math is Fun`, url: `https://www.mathsisfun.com/percentage.html` }
  ],
  reviewed: "2026-10-02",
  topic: "general",
};
