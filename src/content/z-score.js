export default {
  title: "Z-Score Calculator",
  desc: "Convert any value into a z-score and see how many standard deviations it sits from the mean, together with the direction of that deviation and its size.",
  intro: [
    `A z-score is the number of standard deviations a value sits from the mean, calculated as z = (x − μ) / σ, where x is the value, μ is the mean and σ is the standard deviation. A z-score of 0 means the value is exactly the mean, a z-score of 1 means it is one standard deviation above, and a z-score of −2 means it is two below. The sign carries the direction; the size carries how unusual the value is.`,
    `The z-score is useful because it expresses a value relative to its own distribution rather than in raw units. A score of 11 means something quite different when the mean is 5 with a spread of 2 than when the mean is 500 with a spread of 200, and the z-score resolves both to the same figure.`
  ],
  steps: [
    `Enter the "Value" you want to convert.`,
    `Enter the "Mean" of the distribution the value came from.`,
    `Enter the "Standard deviation" of that distribution. It must be greater than zero, because a distribution with no spread has no meaningful z-score.`,
    `Read the "Z-score" line first, then "Distance from mean" for the magnitude and "Position" for how the value sits relative to the mean.`
  ],
  example: {
    title: "Example: a value of 11 that is three standard deviations above the mean",
    text: [
      `Suppose a value is 11, the mean is 5 and the standard deviation is 2. The calculation is (11 − 5) / 2, which is 6 / 2, giving a z-score of 3.`,
      `The value sits three standard deviations above the mean. Because three is more than two, the result falls in the band the calculator reports as more than 3 standard deviations from the mean.`
    ]
  },
  interpret: [
    `A z-score between −2 and 2 covers the great majority of values in a normal distribution, so a score outside that range is unusual by that standard.`,
    `The z-score only means something relative to a distribution. The same number carries a different weight for a measurement that is roughly normal and for one that is heavily skewed.`,
    `For an approximately normal distribution, the proportion of values below a given z-score is what a standard normal table reports. Skewed data needs the original distribution, not the normal one.`
  ],
  assumptions: [
    `The calculation assumes you know the true mean and standard deviation. If these are estimated from a sample, the z-score is itself an estimate and carries extra uncertainty.`,
    `It does not convert a z-score into a probability. That step needs a standard normal table and, more importantly, an assumption that the distribution really is normal.`,
    `It does not handle a zero standard deviation, which is rejected rather than reported, because no value could have a defined z-score in that case.`
  ],
  faqs: [
    { q: "How do I calculate a z-score?", a: "Subtract the mean from the value and divide by the standard deviation: z = (x − μ) / σ. A z-score of 0 is the mean, 1 is one standard deviation above, and −1 is one below." },
    { q: "What does a z-score of 2 mean?", a: "The value is two standard deviations above the mean. In a roughly normal distribution that is a fairly uncommon position, and one that usually warrants attention." },
    { q: "Can z-scores be negative?", a: "Yes. The sign shows direction: a negative z-score is below the mean and a positive one is above. Only the magnitude, not the sign, indicates how unusual the value is." },
    { q: "Why is the z-score useful?", a: "It expresses a value in standard deviations rather than raw units, so results from different scales become comparable. It also makes the distance from the mean explicit rather than implied." },
    { q: "What if I do not know the standard deviation?", a: "Estimate it from the sample as the sample standard deviation and treat the result as approximate. A z-score computed from an estimated spread is less certain than one computed from the true spread." },
    { q: "Does a z-score tell me the probability?", a: "Not directly. Converting a z-score into a probability assumes the distribution is normal and requires a standard normal table." }
  ],
  sources: [
    { name: "OpenStax, Introductory Statistics 2e: The Standard Normal Distribution", url: "https://openstax.org/books/introductory-statistics-2e/pages/6-1-the-standard-normal-distribution" },
    { name: "NIST/SEMATECH e-Handbook of Statistical Methods", url: "https://www.itl.nist.gov/div898/handbook/" }
  ],
  reviewed: "2026-10-05",
  topic: "math"
};