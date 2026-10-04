export default {
  desc: "Statistics calculator for a list of numbers: mean, median, mode, count, sum, population and sample standard deviation, plus min and max.",
  intro: [
    "A statistics calculator turns a list of numbers into its centre and spread: mean, median, mode, count, sum, population and sample standard deviations, and the smallest and largest values. Values are separated by commas, spaces or semicolons. The mean is the sum divided by N, and the median is the middle value once the list is sorted, or the average of the two middle values when N is even. Standard deviation is √(Σ(x − μ)²/N) for a population and √(Σ(x − μ)²/(N − 1)) for a sample, shown only when N is above 1. The mode lists every value tied for most frequent, or a dash when none repeats.",
    "What makes descriptive statistics useful is that no single summary tells the whole story. A mean can be pulled upward by a few large values, while a median shows the midpoint after sorting. A mode can reveal repetition that the mean hides, and standard deviation helps you judge whether values cluster tightly or spread widely. This calculator does those pieces in one place, so you can move from a pile of inputs to a clearer picture of what is typical, what is repeated, and how much variability the dataset contains."
  ],
  steps: [
    "Paste or type your Numbers in the field named Numbers (comma or space separated). You can separate values with commas, spaces, or semicolons, and the calculator will split them into individual entries.",
    "Make sure every entry is a valid number. If any value cannot be interpreted numerically, the calculator stops and reports an invalid input instead of guessing.",
    "Read Mean first for the arithmetic average. The calculator adds all values, divides by the Count, and shows that result as the headline number.",
    "Check Median and Mode to understand the list from different angles. Median is the middle value after sorting, or the average of the two middle values when there is an even Count. Mode is shown only when at least one value repeats more often than the others.",
    "Use Std dev (population) and Std dev (sample) carefully. The population version divides the squared deviations by N, while the sample version divides by N minus 1, which is why the sample value is slightly larger for the same data."
  ],
  example: {
    title: "Example: 2, 4, 4, 4, 5, 5, 7, 9",
    text: [
      "Suppose the Numbers field contains 2, 4, 4, 4, 5, 5, 7, 9. With that list, the calculator shows Mean = 5, Median = 4.5, Mode = 4, Count = 8, Sum = 40, Std dev (population) = 2, Std dev (sample) = 2.1381, and Min / Max = 2 / 9.",
      "The mean comes from adding the values to get 40 and dividing by 8, which gives 5. Because there are eight sorted numbers, the median is the average of the fourth and fifth values, 4 and 5, for 4.5. The mode is 4 because it appears most often. For spread, the calculator finds each value minus the mean, squares those differences, and adds them; dividing by 8 and taking the square root gives the population standard deviation of 2, while dividing by 7 and taking the square root gives the sample standard deviation of 2.1381."
    ]
  },
  interpret: [
    "When mean and median are close, the distribution may be fairly balanced, though that is not guaranteed. A large gap between them often signals skew, outliers, or an uneven concentration of values.",
    "Mode is useful when repetition matters, but not every dataset has one. If no value repeats more than once, this calculator shows a dash rather than forcing a meaningless answer.",
    "Standard deviation tells you how tightly values gather around the mean. A smaller result suggests more consistency, while a larger one suggests more dispersion. Decide first whether your list represents a full population or a sample drawn from a bigger group."
  ],
  assumptions: [
    "The calculator treats the input strictly as a numeric list. Text labels, missing values, and non-numeric symbols are not interpreted.",
    "The median is calculated after sorting the values in ascending order. For even-sized lists, it is the average of the two center positions.",
    "The mode is shown only when at least one value occurs more than once. If every value appears once, the calculator reports no mode.",
    "Population standard deviation uses the formula square root of the sum of squared deviations divided by N, while sample standard deviation uses N minus 1. That matches the exact implementation of this tool."
  ],
  faqs: [
    {
      q: "What is the difference between mean and median?",
      a: "The mean is the arithmetic average of all values. The median is the middle point after sorting, so it is often less affected by extreme outliers."
    },
    {
      q: "Why are there two standard deviations?",
      a: "One is for a complete population and one is for a sample drawn from a larger population. The sample version divides by N minus 1, which makes it slightly larger for the same data."
    },
    {
      q: "Can a list have no mode?",
      a: "Yes. If every value appears the same number of times, there is no single most frequent value. In that case this calculator shows a dash."
    },
    {
      q: "Why does sorting matter for median but not for mean?",
      a: "Median depends on position in the ordered list, so the values must be sorted first. Mean depends only on the total sum and count, so order does not change it."
    },
    {
      q: "Should I use population or sample standard deviation?",
      a: "Use population standard deviation when your list contains the entire group you want to describe. Use sample standard deviation when your list is only a subset and you are estimating variability in a larger population."
    },
    {
      q: "Can I paste values with spaces instead of commas?",
      a: "Yes. This calculator accepts commas, spaces, or semicolons as separators. The important part is that each separated item must still be a valid number."
    }
  ],
  sources: [
    { name: "NIST/SEMATECH e-Handbook of Statistical Methods", url: "https://www.itl.nist.gov/div898/handbook/" }
  ],
  reviewed: "2026-10-02",
  topic: "general",
};
