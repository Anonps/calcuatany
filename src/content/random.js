export default {
  title: "Secure Random Integer Generator",
  desc: "Generate uniformly sampled cryptographic random integers inside an inclusive range, locally in your browser.",
  intro: [`This tool uses the browser cryptography API rather than Math.random(). It uses rejection sampling so every integer in the selected range has the same probability, avoiding the small bias that remainder or naive scaling methods can introduce.`, `The minimum and maximum are inclusive. Repeated values are allowed because each draw is independent.`],
  steps: [`Enter the minimum and maximum integer.`, `Choose how many values to generate.`, `Select Generate again whenever you need a new independent set.`, `Use a dedicated audited system for regulated lotteries, gambling, key generation or other high-stakes applications.`],
  example: { title: "Example: five integers from 1 through 100", text: [`A minimum of 1 and maximum of 100 creates 100 possible values, including both endpoints.`, `Generating five values performs five independent draws, so a duplicate is possible and is not evidence of an error.`] },
  interpret: [`Uniform means each eligible integer has equal probability on each draw.`, `Random output is not expected to look evenly spaced in a small sample; clusters and repeats naturally occur.`, `Generation occurs locally, but the result can still be exposed if you copy, save or share it.`],
  assumptions: [`Bounds are rounded inward: the minimum upward and maximum downward.`, `The resulting range must contain at least one integer and fit within the supported input limits.`, `Sampling is with replacement, so values are not forced to be unique.`],
  faqs: [
    {q:"Are both endpoints included?",a:"Yes. A range from 1 to 100 can return either 1 or 100."},
    {q:"Can numbers repeat?",a:"Yes. Each draw is independent and sampling is with replacement."},
    {q:"Why not use Math.random()?",a:"The browser cryptography API is intended for stronger randomness. Rejection sampling also avoids mapping bias."},
    {q:"Does the result leave my browser?",a:"The calculation itself is local. Avoid sharing sensitive generated output."},
    {q:"Can this generate decimals?",a:"No. It generates integers only; decimal bounds are rounded inward."},
    {q:"Is this suitable for a regulated drawing?",a:"Use the audited process required by the relevant rules or regulator rather than relying on a general web tool."}
  ],
  sources: [{name:"MDN: Crypto.getRandomValues()",url:"https://developer.mozilla.org/en-US/docs/Web/API/Crypto/getRandomValues"}],
  reviewed:"2026-10-07", topic:"math"
};
