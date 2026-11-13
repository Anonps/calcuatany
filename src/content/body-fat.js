export default {
  title: "Body Fat Percentage Calculator (Navy Method)",
  desc: "Body fat calculator using the U.S. Navy method to estimate body fat percentage from height, neck, waist and hip measurements in centimetres.",
  intro: [
    `This body fat calculator returns a single estimated body fat percentage, to one decimal place, from your U.S. Navy circumference measurements. For men: BF% = 495 / (1.0324 − 0.19077·log10(waist − neck) + 0.15456·log10(height)) − 450. For women the same 495 and −450 constants apply with the hip term included: BF% = 495 / (1.29579 − 0.35004·log10(waist + hip − neck) + 0.221·log10(height)) − 450. Every measurement is entered in centimetres and log10 is base ten. The calculator reports no category or reference range, only the percentage.`,
    `People use body fat estimates when BMI feels too blunt, when they want to track changes in body composition, or when they need a simple home method that does not require specialized equipment. That said, this is still an estimate, and it depends heavily on measurement technique. Small differences in tape placement, posture, tension, or breathing can move the result enough to matter. The number can be informative, but it should not be treated as a diagnosis or as a substitute for professional assessment when health decisions are important.`
  ],
  steps: [
    `Choose Sex first because the calculator uses different measurement combinations and different constants for males and females.`,
    `Enter Height, Neck, and Waist in centimeters. For women, also enter Hip (women), because the female formula uses Waist plus Hip minus Neck inside the logarithm term.`,
    `Measure carefully and consistently. Since the equation is sensitive to circumference values, it helps to use the same tape, the same placement, and the same posture each time you check progress.`,
    `Read the main Body fat result as an estimate rather than an exact measurement. The calculator does not assign a category or judge whether the value is healthy for you.`,
    `If you get an error or an implausible number, review the measurements first. The formula can fail when entries are inconsistent, and ordinary tape-measure mistakes are a common reason for unrealistic outputs.`
  ],
  example: {
    title: `Example: estimating body fat with the female formula`,
    text: [
      `Suppose Sex is Female, Height is 165, Neck is 34, Waist is 78, and Hip (women) is 100. The calculator returns Body fat as 30.4%.`,
      `The female equation uses Waist plus Hip minus Neck, so the key circumference term is 78 plus 100 minus 34, which equals 144. The calculator then applies the implemented constants and base-10 logarithms: 495 divided by 1.29579 minus 0.35004 times log10 of 144 plus 0.221 times log10 of 165, then minus 450. That produces about 30.4 percent after rounding, which is the value shown by the tool.`
    ]
  },
  interpret: [
    `The result is most useful for trend tracking when you measure the same way each time. Even if the absolute percentage is imperfect, a consistent method can still show whether body composition estimates are moving up, down, or staying roughly stable.`,
    `Because the formula depends on logarithms of body measurements, tape errors can change the result meaningfully. A waist measurement taken at a different spot or with different tape tension may matter more than people expect.`,
    `Body fat percentage can add context that BMI alone does not provide, but it still has limits. It does not show fat distribution in detail, muscle quality, bone density, or metabolic health. If the estimate will affect care, treatment, or major training decisions, discuss it with a qualified healthcare professional.`
  ],
  assumptions: [
    `This calculator uses the U.S. Navy circumference method exactly as coded. It is an indirect estimate, not a direct measurement like a laboratory technique or imaging method.`,
    `Accurate measurement technique is critical. The page does not verify anatomical sites, posture, breathing phase or tape tension. Height, Neck, Waist and Hip values taken under different protocols may produce materially different estimates and should not be compared as if measurement conditions were identical.`,
    `The calculator provides one body fat percentage only. It does not assign a category, judge health status, or compare the result against age-specific or sport-specific reference values.`,
    `It may be less informative for people whose body shape, medical condition, or measurement circumstances differ from the assumptions behind circumference-based formulas. If the result conflicts with clinical findings or seems implausible, rely on professional assessment rather than the calculator alone.`
  ],
  faqs: [
    {
      q: `Is this more accurate than BMI?`,
      a: `It answers a different question. BMI uses only height and weight, while this calculator uses body circumferences to estimate body fat percentage more directly. That can add useful context, but it is still an estimate and can be wrong if the measurements are inconsistent.`
    },
    {
      q: `Why does the calculator need Hip (women) only for female entries?`,
      a: `Because the implemented female U.S. Navy formula includes Waist plus Hip minus Neck, while the male formula uses Waist minus Neck. The field appears because the math itself is different, not because the tool is making a lifestyle recommendation or judgment.`
    },
    {
      q: `How should I measure my waist and neck?`,
      a: `Use a flexible tape and follow one documented Navy measurement protocol consistently, including its anatomical measurement sites, posture, breathing phase and tape tension. This calculator supplies the equation but cannot verify how or where you measured. Results taken with different protocols should not be treated as directly comparable; seek trained measurement when precision matters.`
    },
    {
      q: `Why did a small change in waist measurement alter the result so much?`,
      a: `Circumference values are a central input to the formula, and they sit inside logarithm terms that affect the final percentage. A small measurement difference can shift the estimate, especially if the original numbers are close together. That is why consistency matters more than one-off perfection.`
    },
    {
      q: `Can I use this result to diagnose health risk?`,
      a: `No. Body fat percentage can be informative, but it is only one piece of a much larger clinical picture. Health risk depends on many other factors, so any important interpretation should be made with a qualified healthcare professional.`
    },
    {
      q: `What should I do if the number seems unrealistic?`,
      a: `First, recheck the measurements and confirm that Sex, Height, Neck, Waist, and Hip values were entered in centimeters as required by the page. If the number still seems implausible or conflicts with professional assessment, do not rely on the calculator alone. It is better used as an estimate and a trend tool than as a definitive measurement.`
    },
    {
      q: "What is the Navy method for body fat?",
      a: "The Navy method is a circumference-based formula that estimates body fat percentage from body measurements instead of using body weight alone. In this calculator, men use height, neck, and waist, while women use height, neck, waist, and hip. The result is only an estimate, but it can be useful for repeatable home tracking when you measure the same way each time."
    },
    {
      q: "How do I calculate body fat percentage?",
      a: "With this page, start by choosing sex, then enter height, neck, and waist in centimeters, and add hip if you are using the female formula. The calculator applies the U.S. Navy equation automatically and returns one body fat percentage estimate. Careful tape placement matters because small measurement differences can shift the result enough to change the interpretation of your progress."
    }
  ],
  sources: [
    { name: `History of the U.S. Navy Body Composition program, Mil Med`, url: `https://pubmed.ncbi.nlm.nih.gov/25562863/` },
    { name: `NHLBI: Body Mass Index`, url: `https://www.nhlbi.nih.gov/health/educational/lose_wt/body_mass_index` },
  
  ],
  reviewed: `2026-10-06`,
  topic: `health`
};
