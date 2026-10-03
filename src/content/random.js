export default {
  desc: "Random number generator: draw whole numbers between a minimum and a maximum, using crypto.getRandomValues for each independent draw.",
  "intro": [
    "The random number generator returns a list of whole numbers drawn from the inclusive range between your Minimum and Maximum. Each value is computed as x = ceil(min) + floor(u × span), where min and max are your two bounds, span = floor(max) − ceil(min) + 1 is the number of integers available, and u is a 32-bit value from crypto.getRandomValues divided by 2^32. Because the span is built from the ceiling of the minimum and the floor of the maximum, a decimal bound such as 2.5 will not appear in the output. Both ends of the range are eligible, and each draw is independent, so repeats are possible.",
    "On this site, the numbers come from the browser's crypto.getRandomValues function rather than an older Math.random style generator. That matters because crypto-based randomness is designed to be less predictable. Even so, practical randomness is not the same as certified randomness, so it helps to understand what the tool does well, what the range means, and when you should use a more formal process."
  ],
  "steps": [
    "Enter the lowest allowed value in Minimum. The calculator includes that number in the possible results, so a Minimum of 1 means 1 can appear.",
    "Enter the highest allowed value in Maximum. This value is inclusive too, so if Maximum is 10, the generator may return 10 as a valid outcome.",
    "Set How many to choose how many separate draws you want. Each draw is independent, so repeated numbers can appear when the range is small or the draw count is large.",
    "Use Generate again to request a fresh set of results. The output updates immediately under Numbers, and no manual submit step is required.",
    "Use Save if you want to keep one result set in local browser history, Share to copy a link with your inputs, or Reset to go back to the default range."
  ],
  "example": {
    "title": "Example: generating five values from a small range",
    "text": [
      "Suppose you set Minimum to 10, Maximum to 15, and How many to 5. Those inputs tell the tool to produce five whole-number draws, where every draw must fall somewhere from 10 through 15.",
      "The span is 15 minus 10 plus 1, so there are 6 possible integers: 10, 11, 12, 13, 14, and 15. On each draw, the calculator maps a crypto-generated random value into one of those six slots and then shifts it into your range. Because each draw is separate, the result might contain repeats such as two 12s, or it might contain five different numbers. The important fact to verify is not a fixed output, but that every displayed value stays within 10 to 15 inclusive."
    ]
  },
  "interpret": [
    "Read the Numbers output as a list of independent draws. If you need sampling without replacement, such as shuffling a deck or assigning unique winners, this tool does not enforce uniqueness by itself, so repeated values are possible.",
    "A wider range increases the number of possible outcomes, while a larger How many simply asks for more draws. Fairness here means each integer in the chosen inclusive range should have essentially the same chance on any one draw, not that short sequences will always look evenly balanced."
  ],
  "assumptions": [
    "The calculator works with whole-number outputs. If you enter decimal limits, the formula effectively uses the ceiling of Minimum and the floor of Maximum when it constructs the integer range.",
    "It uses your browser's crypto.getRandomValues source, which is a strong general-purpose randomness API, but the page is not a regulated drawing system and does not produce an audit trail or public proof of fairness.",
    "Repeated numbers are allowed because each value is generated independently. That is correct behavior for repeated draws, but it may not match use cases where every result must be unique.",
    "This is not the right tool for lotteries, legal giveaways, or generating long-term cryptographic keys, seed phrases, or other high-stakes secrets. Those tasks usually need dedicated procedures, stronger operational controls, and a verifiable record of how randomness was produced and handled."
  ],
  "faqs": [
    {
      "q": "Does the generator include both endpoints of the range?",
      "a": "Yes. Minimum and Maximum are both inclusive. If you enter 1 and 6, the possible results are the six integers 1, 2, 3, 4, 5, and 6."
    },
    {
      "q": "Why can the same number appear more than once?",
      "a": "Because the calculator performs independent draws, not a shuffle without replacement. Seeing repeats does not mean it is broken; it simply means one value happened to be selected again."
    },
    {
      "q": "Is crypto.getRandomValues better than Math.random for this job?",
      "a": "For most browser uses, yes. crypto.getRandomValues is designed for stronger unpredictability, while Math.random is not intended for security-sensitive work and can be easier to predict in some environments."
    },
    {
      "q": "Can I use this to pick contest winners?",
      "a": "It may be acceptable for informal internal uses, but not for regulated or high-trust drawings unless your rules explicitly allow a simple browser-based method. Many contests require logging, oversight, or a published selection process."
    },
    {
      "q": "What happens if Minimum is larger than Maximum?",
      "a": "The calculator returns an error instead of guessing your intent. Swap the values so the lower bound is in Minimum and the upper bound is in Maximum."
    },
    {
      "q": "Can I share the results themselves with the Share button?",
      "a": "Share copies a link that restores your inputs, not a permanent certified record of the exact draws. If the specific output matters, copy it separately before generating again."
    }
  ],
  "sources": [
    {"name": "MDN Web Docs", "url": "https://developer.mozilla.org/"},
    {"name": "W3C", "url": "https://www.w3.org/"}
  ],
  "reviewed": "2026-10-02",
  "topic": "general"
};
