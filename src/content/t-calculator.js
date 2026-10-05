export default {
  title: "T-Test Calculator",
  desc: "Run a one-sample Student t-test to see whether a sample mean really differs from a value you state in advance, with degrees of freedom given.",
  intro: [
    `A one-sample t-test tests whether an observed sample mean differs from a value you state in advance, called the null value. The test statistic is t = (x̄ − μ₀) / (s / √n), where x̄ is the sample mean, μ₀ is the value being tested, s is the sample standard deviation and n is the sample size. The denominator, s / √n, is the standard error of the mean. The result is compared against a t distribution with n − 1 degrees of freedom.`,
    `The t distribution is used rather than the normal one because the population standard deviation is almost never known, so s is used in its place. With s estimated from data the distribution is wider in the tails, and the wider the sample the closer it approaches the normal curve. At 24 observations the t distribution with 23 degrees of freedom is visibly wider than the standard normal.`
  ],
  steps: [
    `Enter the "Sample mean" — the average you actually observed.`,
    `Enter the "Hypothesised mean", which is the value the null hypothesis says the population mean equals. Choosing this before seeing the data is what keeps the test honest.`,
    `Enter the "Sample standard deviation", which measures the spread of your observations.`,
    `Enter the "Sample size". It must be at least 2, since a standard deviation cannot be estimated from a single observation. Read the "T statistic" and "Degrees of freedom" as the two outputs that matter.`
  ],
  example: {
    title: "Example: a sample mean of 72 tested against a hypothesised 70",
    text: [
      `Suppose a sample of 24 observations has a mean of 72, a standard deviation of 10, and the value being tested is 70. The standard error is 10 / √24, which is 2.0412.`,
      `The difference between the sample mean and the hypothesised mean is 2, so the test statistic is 2 / 2.0412, which is 0.9798, with 23 degrees of freedom. A |t| of 0.98 is well inside the 1.96 reference value, so the sample is not far enough from 70 to be distinguished from ordinary sampling variation.`
    ]
  },
  interpret: [
    `The reference values in the result give a quick reading. A |t| above 1.96 clears the conventional 5% threshold and above 2.58 the 1% threshold, both of which assume large samples.`,
    `The sign matters less than the magnitude. What a t-test settles is whether the difference is larger than sampling variation alone would readily produce.`,
    `A significant result says the sample is unlikely to have come from a population with that mean. It does not say by how much the population mean differs, and it does not rule out a small real effect.`
  ],
  assumptions: [
    `The test assumes independent observations drawn from a population that is approximately normal, or a sample large enough for that to be workable.`,
    `It assumes the sample standard deviation is a reasonable stand-in for the unknown population standard deviation, which is why the t distribution is used.`,
    `Only the one-sample case is handled here. A two-sample comparison uses a different statistic with different degrees of freedom, and a paired test uses the differences rather than the raw values.`
  ],
  faqs: [
    { q: "What does a t-test actually test?", a: "It tests whether a sample mean differs from a value you stated in advance by more than ordinary sampling variation would explain. The result is a statistic and a set of degrees of freedom, not a yes or no." },
    { q: "How many degrees of freedom do I use?", a: "For a one-sample t-test it is n − 1, because one degree of freedom is spent estimating the mean. With 24 observations that is 23." },
    { q: "What does |t| above 1.96 mean?", a: "That the result clears the conventional 5% threshold for a two-sided test when the sample is large. With smaller samples the threshold is larger, which is what the t distribution accounts for." },
    { q: "Why use the t distribution instead of the normal one?", a: "Because the population standard deviation is not known and is estimated from the sample. That estimate adds uncertainty, and the t distribution is wider in the tails to reflect it." },
    { q: "Does a small t value mean the result is wrong?", a: "No. It means the sample mean is close to the value being tested, so the two cannot be distinguished with the sample you have. That is often a perfectly good outcome." },
    { q: "What if my data is not normally distributed?", a: "The one-sample t-test tolerates mild departures from normality well, especially with a reasonably large sample. With a small sample and strongly skewed data, a test that does not assume normality is safer." }
  ],
  sources: [
    { name: "NIST/SEMATECH e-Handbook: Are the data consistent with the assumed process mean?", url: "https://www.itl.nist.gov/div898/handbook/prc/section2/prc22.htm" },
    { name: "NIST/SEMATECH e-Handbook of Statistical Methods", url: "https://www.itl.nist.gov/div898/handbook/" }
  ],
  reviewed: "2026-10-05",
  topic: "math"
};