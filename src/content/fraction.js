export default {
  desc: "A fraction calculator that adds, subtracts, multiplies or divides two fractions and returns the answer simplified, as a decimal and as a mixed number.",
  intro: [
    "A fraction calculator adds, subtracts, multiplies or divides two fractions and returns the answer in lowest terms, with its decimal and mixed-number forms alongside. With a and c as the two numerators and b and d as the two denominators, the four operations are a/b + c/d = (ad + bc)/bd, a/b − c/d = (ad − bc)/bd, a/b × c/d = ac/bd and a/b ÷ c/d = ad/bc. The raw numerator and denominator are then divided by their greatest common divisor, and any minus sign is moved onto the numerator so the denominator stays positive. Either denominator must be non-zero, and for division the second numerator must be too.",
    "Fractions are easy to read but easy to mishandle by hand, especially when denominators differ or when division flips the second fraction. A good calculator saves time while still showing the structure of the answer. This one is explicit about the operation chosen and simplifies the result using the greatest common divisor before it displays anything. That means you are not just getting an unsimplified intermediate fraction. You are seeing the reduced form that most teachers, textbooks, and practical applications expect."
  ],
  steps: [
    "Enter Numerator 1 and Denominator 1 for the first fraction. Denominator 1 cannot be zero, because a fraction with a zero denominator is undefined.",
    "Choose Operation as Add, Subtract, Multiply, or Divide. The operation controls which exact numerator and denominator formulas the calculator applies.",
    "Enter Numerator 2 and Denominator 2 for the second fraction. Denominator 2 also cannot be zero, and division has one extra rule because you cannot divide by a zero-valued fraction.",
    "Read the main Result first. After calculating the raw numerator and denominator, the calculator reduces the fraction by dividing both parts by their greatest common divisor.",
    "Use the Decimal row when you need an approximate numeric value, and the Mixed number row when you want to express an improper fraction as whole units plus a remaining fraction."
  ],
  example: {
    title: "Example: 3/4 + 5/6",
    text: [
      "Suppose Numerator 1 is 3, Denominator 1 is 4, Operation is Add, Numerator 2 is 5, and Denominator 2 is 6. With those inputs, the calculator returns Result = 19/12, Decimal = 1.583333, and Mixed number = 1 7/12.",
      "For addition, the implemented formula is a times d plus c times b over b times d. Using 3, 4, 5, and 6 gives 3 times 6 plus 5 times 4, which is 18 plus 20, over 24. That produces 38/24, which simplifies by a greatest common divisor of 2 to 19/12. Dividing 19 by 12 gives the decimal 1.583333, and splitting 19/12 into one whole with 7 left over gives the mixed number 1 7/12."
    ]
  },
  interpret: [
    "The main Result is the exact answer after simplification. If the denominator becomes 1, the calculator shows a whole number instead of writing it as a fraction over 1.",
    "The Decimal row is useful for estimation or for plugging the answer into later calculations, but it is a rounded display. If precision matters, keep using the reduced fraction as long as possible.",
    "The Mixed number row is mainly about readability. It can be easier to understand 1 7/12 in a recipe or measurement context than 19/12, even though both values mean the same thing."
  ],
  assumptions: [
    "This calculator works with integer-style fraction parts entered into Numerator 1, Denominator 1, Numerator 2, and Denominator 2. It is not designed for symbolic algebra or expressions containing variables.",
    "Denominator 1 and Denominator 2 cannot be zero. If you choose Divide, the second fraction also cannot have a numerator of zero because dividing by zero is undefined.",
    "After simplification, the calculator normalizes the sign so the denominator stays positive. That keeps the final fraction in a standard form.",
    "The mixed-number display is derived from truncating the division and using the remainder, which matches ordinary mixed-number formatting for this tool."
  ],
  faqs: [
    {
      q: "Why does the calculator simplify the answer automatically?",
      a: "Reduced fractions are easier to compare, easier to reuse, and are usually the expected final form in math classes and practical work. Automatic simplification also helps reveal when an answer is really a whole number."
    },
    {
      q: "How does division of fractions work here?",
      a: "The calculator multiplies the first fraction by the reciprocal of the second one. In the site logic, that means the new numerator is a times d and the new denominator is b times c."
    },
    {
      q: "Why do I see both a fraction and a decimal?",
      a: "They serve different purposes. The fraction preserves the exact value, while the decimal gives a quick approximation that may be easier to interpret in some contexts."
    },
    {
      q: "What happens if the answer is negative?",
      a: "The sign is normalized so the denominator stays positive. That means a negative result is shown with the minus sign attached to the numerator or whole-number part instead."
    },
    {
      q: "Can I use this for recipe conversions?",
      a: "Yes, especially when you want to add, subtract, halve, or combine measured amounts exactly. The mixed-number output can be especially handy in cooking and baking."
    },
    {
      q: "Why is a zero denominator not allowed?",
      a: "A denominator tells you how many equal parts make one whole. Zero parts cannot define a valid fraction, so the operation would be mathematically undefined."
    }
  ],
  sources: [
    { name: `Math is Fun`, url: `https://www.mathsisfun.com/fractions.html` }
  ],
  reviewed: "2026-10-02",
  topic: "general",
};
