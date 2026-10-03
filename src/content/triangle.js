export default {
  desc: "Solve a triangle from its sides or angles. Get the area, perimeter, missing angles and type with a clear step-by-step breakdown.",
  intro: [
    "A right triangle calculator is a compact way to move from two side lengths to the measurements people usually care about next. In this calculator, you enter Side a and Side b, which are the two legs that meet at the right angle. The tool then computes the Hypotenuse c as the main result, along with Area, Perimeter, and the two acute angles. That makes it useful for classroom geometry, drafting, construction layout, screens and ramps, and any practical problem where a right triangle appears as a hidden shape inside a larger design.",
    "Right triangles are special because their geometry is tightly connected. Once the two legs are known, everything else can be derived directly. The Pythagorean theorem gives the hypotenuse, basic area geometry gives the area, and trigonometry gives the acute angles. A good calculator does those steps instantly and consistently, which is especially helpful when you want to check manual work or compare several designs quickly. This tool is built specifically for right triangles, so it focuses on the measurements that follow from that assumption."
  ],
  steps: [
    "Enter Side a as one leg of the right triangle. This value must be positive because a side length cannot be zero or negative in the calculator.",
    "Enter Side b as the other leg. Side a and Side b are the only inputs this tool needs, because the triangle is assumed to contain a right angle between them.",
    "Read Hypotenuse c first. The calculator uses the Pythagorean relationship and computes the square root of a squared plus b squared.",
    "Check Area and Perimeter if you need size and total boundary length. Area is Side a times Side b divided by 2, and Perimeter is Side a plus Side b plus the hypotenuse.",
    "Use Angle A and Angle B for layout or geometry work. The calculator finds Angle A with atan2 of Side a over Side b, converts it to degrees, and then gets Angle B by subtracting Angle A from 90."
  ],
  example: {
    title: "Example: Side a = 3 and Side b = 4",
    text: [
      "Suppose Side a is 3 and Side b is 4. With those inputs, the calculator returns Hypotenuse c = 5, Area = 6, Perimeter = 12, Angle A = 36.87°, and Angle B = 53.13°.",
      "The hypotenuse comes from the square root of 3 squared plus 4 squared, which is the square root of 9 plus 16, or 25, so c equals 5. The area is 3 times 4 divided by 2, giving 6. The perimeter is 3 plus 4 plus 5, giving 12. For the angles, the calculator uses atan2 of 3 and 4, converts the result to degrees for 36.87°, and then subtracts that from 90 to get 53.13°."
    ]
  },
  interpret: [
    "The hypotenuse is always the longest side because it sits opposite the right angle. If your manual work produces a shorter hypotenuse than one of the legs, something has gone wrong in the setup.",
    "Area grows directly with both leg lengths, while perimeter grows with both legs and the diagonal. That means long narrow right triangles and more balanced right triangles can share similar areas but still have different perimeters and angles.",
    "The angle outputs help you understand shape, not just size. A smaller Angle A means Side a is relatively short compared with Side b, while a larger Angle A means the triangle is steeper in that direction."
  ],
  assumptions: [
    "This calculator assumes the triangle is a right triangle with Side a and Side b meeting at the 90-degree angle. It is not designed for oblique triangles.",
    "Only positive inputs are valid. Side lengths of zero or less do not describe a usable triangle in this implementation.",
    "Angle A is defined specifically as atan2 of Side a and Side b, then converted to degrees. Angle B is computed as 90 minus Angle A, so the labels depend on that chosen orientation.",
    "Displayed values are rounded for readability, which is why some angles may show fewer trailing decimals than a raw trigonometric calculation."
  ],
  faqs: [
    {
      q: "Why do I only need two sides for a right triangle?",
      a: "Because the right angle fixes the relationship between the legs and the hypotenuse. Once the two legs are known, the Pythagorean theorem and basic trigonometry determine the rest."
    },
    {
      q: "What is the hypotenuse?",
      a: "It is the side opposite the right angle, and it is always the longest side in a right triangle. In this calculator it is shown as Hypotenuse c."
    },
    {
      q: "Can I use this for any triangle?",
      a: "No. The formulas here depend on one angle being exactly 90 degrees. Other triangles need a different set of inputs and formulas."
    },
    {
      q: "Why do the two acute angles add up to 90 degrees?",
      a: "Every triangle adds to 180 degrees in total. Since one angle is fixed at 90 degrees, the remaining two must sum to the other 90 degrees."
    },
    {
      q: "What does atan2 do in the angle calculation?",
      a: "It finds the angle whose tangent matches the ratio between the two legs while keeping the orientation consistent. It is a reliable way to derive the acute angle from the side lengths."
    },
    {
      q: "Why might my hand calculation differ slightly from the displayed angle?",
      a: "The calculator rounds the final display for readability. If you keep more decimal places during manual work, you may see a tiny difference before rounding."
    }
  ],
  sources: [
    { name: `Math is Fun`, url: `https://www.mathsisfun.com/geometry/triangle.html` }
  ],
  reviewed: "2026-10-02",
  topic: "general",
};
