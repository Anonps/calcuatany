export default {
  title: "Standard Error Calculator",
  desc: "Calculate the standard error of a sample mean or of a sample proportion, together with the margin of error that each one implies at twice its value.",
  intro: [
    `The standard error of the mean measures how much a sample mean is expected to vary between samples of the same size. It is calculated as SE = s / √n, where s is the sample standard deviation and n is the sample size. A standard deviation describes the spread of individual observations; the standard error describes the spread of their average, and it shrinks with the square root of the sample size.`,
    `For a proportion the equivalent quantity is SE(p) = √(p(1 − p) / n), where p is the observed proportion and n the sample size. Both measures exist for the same reason: a larger sample pins down an estimate more precisely, and the standard error is the number that quantifies by how much.`
  ],
  steps: [
    `Enter the "Sample standard deviation" and the "Sample size" for the standard error of the mean.`,
    `Read "Standard error of the mean" and the margin of error at ±2 standard errors beneath it.`,
    `Enter the "Observed proportion" as a decimal between 0 and 1, for example 0.42 for 42%.`,
    `Enter the "Sample size for proportion", which may differ from the sample size above when the two estimates come from different groups or questions.`
  ],
  example: {
    title: "Example: a standard error of 0.7668 from a spread of 4.2 across 30 observations",
    text: [
      `Suppose a sample has a standard deviation of 4.2 across 30 observations. The square root of 30 is about 5.4772, and dividing 4.2 by that gives 0.7668.`,
      `For a proportion of 0.42 observed across 100 observations, the calculation is √(0.42 × 0.58 / 100), which is 0.0494, or 4.94 percentage points. At ±2 standard errors that is a margin of error of about 9.89 percentage points.`
    ]
  },
  interpret: [
    `The standard error falls as the square root of n, so quadrupling the sample only halves it. This is why very large samples are needed for precise estimates of small proportions.`,
    `A proportion near 0 or 1 has the smallest possible standard error, because p(1 − p) is at its minimum at the extremes. The hardest proportions to pin down are those near one half.`,
    `Doubling the sample size roughly halves the standard error, so the cost of precision grows faster than the benefit. Deciding how much precision is worth paying for is a real part of survey design.`
  ],
  assumptions: [
    `The standard error of the mean is most meaningful when the observations are independent and the population is not extremely skewed, though it tolerates moderate departures.`,
    `It uses the sample standard deviation s in place of the unknown population value, which makes it an estimate rather than an exact quantity.`,
    `The proportion version assumes a sufficiently large sample for the normal approximation to be reasonable, and it ignores any design effect from sampling methods beyond simple random sampling.`
  ],
  faqs: [
    { q: "What is the standard error of the mean?", a: "It is the expected variation in sample means drawn from the same population, calculated as the sample standard deviation divided by the square root of the sample size: SE = s / √n." },
    { q: "How do I calculate a standard error?", a: "Divide the standard deviation by the square root of the number of observations. A sample with a standard deviation of 4.2 across 30 observations has a standard error of 4.2 / √30, which is 0.7668." },
    { q: "What is a margin of error?", a: "It is a multiple of the standard error expressing how far the true value is plausibly from the estimate. At ±2 standard errors it covers roughly 95% of the time for a large sample." },
    { q: "Why does the standard error fall as the sample grows?", a: "Because averaging more observations cancels more of the random variation. The reduction follows the square root of n, so it is slow: four times the sample gives only half the standard error." },
    { q: "What is the standard error of a proportion?", a: "It is √(p(1 − p) / n), where p is the observed proportion and n the sample size. For a proportion of 0.42 across 100 observations it works out at 4.94 percentage points." },
    { q: "Is the standard error the same as the standard deviation?", a: "No. The standard deviation describes the spread of individual observations. The standard error describes the spread of their average, and is smaller by a factor of the square root of the sample size." }
  ],
  sources: [
    { name: "NIST/SEMATECH e-Handbook: Are the data consistent with the assumed process mean?", url: "https://www.itl.nist.gov/div898/handbook/prc/section2/prc22.htm" },
    { name: "NIST/SEMATECH e-Handbook of Statistical Methods", url: "https://www.itl.nist.gov/div898/handbook/" }
  ],
  reviewed: "2026-10-05",
  topic: "math"
};