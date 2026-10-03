export default {
  desc: "Scientific calculator for sin, cos, tan, logs, roots, powers, percentages and constants, with a DEG or RAD angle mode toggle.",
  "intro": [
    "The scientific calculator evaluates a typed expression and returns its value, displayed to 10 decimal places. Before evaluation the expression is rewritten: π and e become constants, √ becomes sqrt, ^ becomes the ** operator, a number followed by % is divided by 100, and ln( and log( map to the natural and base-10 logarithms. Only twelve names are permitted in an expression — PI, e, sqrt, sin, cos, tan, asin, acos, atan, LN, LOG and abs — and anything else, along with a non-finite result, displays Error. The DEG and RAD toggle sets whether the trigonometric functions read and return angles in degrees or radians; degrees is the default.",
    "This version is intentionally compact, but it still supports everyday scientific work: sin, cos, tan, ln, log, sqrt, abs, pi, e, exponentiation with ^, and percentages with the percent sign. The DEG and RAD toggle changes how trigonometric functions interpret angles, and the expression parser follows normal operator precedence so you can enter realistic formulas instead of solving everything step by step."
  ],
  "steps": [
    "Type directly into the expression field or use the on-screen keypad to build a formula. The keypad includes digits, parentheses, sin, cos, tan, ln, log, pi, sqrt, powers with ^, percent, and the basic arithmetic operators.",
    "Choose the angle mode with the DEG or RAD button before evaluating trigonometric functions. In DEG mode, sin(30) means sine of 30 degrees. In RAD mode, sin(30) means sine of 30 radians.",
    "Use parentheses when you want to control grouping. The calculator otherwise follows standard precedence, so powers happen before multiplication and division, which happen before addition and subtraction.",
    "Press = to evaluate, or just keep typing because the result updates as valid input is entered. Use C to clear the whole expression and ⌫ to remove the last character.",
    "If you want to reuse a formula later, bookmark the page. This calculator has no Share or Reset buttons, so clear the display with C on the keypad."
  ],
  "example": {
    "title": "Example: mixing trig and powers",
    "text": [
      "Enter sin(30)+2^3 and leave the mode on DEG. These are the only inputs needed: the expression itself and the DEG setting for the trigonometric part.",
      "In degree mode, sin(30) equals 0.5. The power term 2^3 equals 8. Operator precedence evaluates the power correctly, and then the calculator adds 0.5 and 8 to produce 8.5. If you switched to RAD without changing the expression, the sine term would mean 30 radians instead, so the result would be completely different."
    ]
  },
  "interpret": [
    "Read the large result as a decimal approximation. Most outputs are rounded for display to keep them readable, so the visible number may be shorter than the internal JavaScript floating-point value.",
    "If an answer looks wrong, first check angle mode and parentheses. A surprising trig result is often caused by DEG versus RAD, while a surprising arithmetic result is often caused by grouping or by forgetting that ^ binds more tightly than plus or minus.",
    "The calculator safely whitelists allowed characters and function names before evaluation. That protects the input path from arbitrary code entry, but it also means unsupported names or malformed expressions return Error instead of being interpreted loosely."
  ],
  "assumptions": [
    "The function list is focused on common needs: sin, cos, tan, ln, log, sqrt, abs, pi, e, powers, percentages, and typed inverse trig names such as asin, acos, and atan. It is not a full symbolic algebra system and does not solve equations for you.",
    "Percent input is treated literally as division by 100, so 15% becomes 0.15 inside the expression. This is convenient, but it differs from some business calculators that apply percent keys contextually.",
    "Results use standard JavaScript floating-point arithmetic. Because binary floating point cannot represent every decimal exactly, values such as 0.1 or certain trig outputs may show tiny rounding effects before display formatting hides most of them.",
    "There is no memory register, variable storage, or unit analysis. For long multistep work, it is wise to double-check key numbers before relying on the final line."
  ],
  "faqs": [
    {
      "q": "What functions are supported on this calculator?",
      "a": "The interface and parser support sin, cos, tan, ln, log, sqrt, abs, pi, e, exponentiation with ^, and percentages with %. The parser also allows typed inverse trig names such as asin, acos, and atan even though they are not printed on the keypad."
    },
    {
      "q": "Does it follow normal order of operations?",
      "a": "Yes. Powers are evaluated before multiplication and division, and those happen before addition and subtraction. Parentheses override the default order when you need a different grouping."
    },
    {
      "q": "Why did my trigonometry answer change after I touched DEG or RAD?",
      "a": "Because the same number can represent degrees or radians, and those are very different angle measures. Always confirm the mode before using sin, cos, tan, or inverse trig functions."
    },
    {
      "q": "Why do I sometimes get Error?",
      "a": "Error appears when the expression is malformed, uses unsupported names, or produces a non-finite result. Common causes include mismatched parentheses, a misspelled function, or trying to divide by zero."
    },
    {
      "q": "Can I type from my keyboard instead of clicking buttons?",
      "a": "Yes. The field accepts keyboard entry, and pressing Enter evaluates the expression. The keypad is mainly there for convenience on touch devices or for quick insertion of symbols such as pi and sqrt."
    },
    {
      "q": "Is this good enough for lab or engineering work?",
      "a": "It is fine for many everyday calculations, but the right standard depends on the task. For high-stakes design, regulated reporting, or long chained calculations, use an approved workflow and retain your full calculation record."
    }
  ],
  "sources": [
    {"name": "MDN Web Docs", "url": "https://developer.mozilla.org/"},
    {"name": "NIST", "url": "https://www.nist.gov/"}
  ],
  "reviewed": "2026-10-02",
  "topic": "general"
};
