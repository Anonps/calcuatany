export default {
  title: "Height-Based Weight Reference Calculator",
  desc: "Compare four historical height-based weight references from sex and height, using the Devine, Robinson, Miller and Hamwi formulas.",
  intro: [
    "This height-based weight reference calculator returns four height-based reference weights in kilograms, to one decimal place, from your height and sex. Each formula adds a per-inch factor to a fixed baseline, where x is the number of inches your height exceeds 60 inches and is never allowed below zero. Devine, the main result, is 50 + 2.3x for men and 45.5 + 2.3x for women. Robinson is 52 + 1.9x and 49 + 1.7x, Miller is 56.2 + 1.41x and 53.1 + 1.36x, and Hamwi is 48 + 2.7x and 45.5 + 2.2x. Height is entered in centimetres and converted by dividing by 2.54.",
    "These formulas have been used as body-size references in many settings, including fitness check-ins, clinical conversations, and medication calculations where body size matters. Height-based formulas are simple, but they do not measure body composition, age-related change, muscle mass, frame size, pregnancy, edema, or individual health goals. That is why the numbers should be read as approximations. If you need personal guidance, especially for treatment or pregnancy, a clinician can interpret these estimates in context with your history, exam, and other measurements."
  ],
  steps: [
    "Choose Sex first. In this calculator, Sex switches the constants inside each formula, so the male and female estimates are calculated differently even when Height stays the same.",
    "Enter Height in centimeters. The calculator converts Height to inches internally by dividing by 2.54, then compares the result with 60 inches.",
    "For the main result, the calculator applies the Devine formula. It finds the inches over 60, but never lets that value go below zero, so shorter heights use the baseline only.",
    "Read the extra rows for Robinson, Miller, and Hamwi. These are not corrections to Devine; they are separate formulas built from different starting values and different weight-per-inch factors.",
    "Compare the four outputs as a cluster rather than fixating on a single kilogram. If the formulas sit close together, they suggest a narrow reference zone for that height; if they spread out more, that reminds you the estimate is model-based, not personal advice."
  ],
  example: {
    title: "Example: male, 175 cm",
    text: [
      "Suppose Sex is Male and Height is 175 cm. With those inputs, the calculator returns a Devine result of 70.5 kg, plus Robinson at 68.9 kg, Miller at 68.7 kg, and Hamwi at 72 kg.",
      "The math starts by converting 175 cm to inches and subtracting 60, which gives about 8.9 inches over 5 feet. Devine uses 50 + 2.3 times that amount, which rounds to 70.5 kg. Robinson uses 52 + 1.9 times the same excess height for 68.9 kg, Miller uses 56.2 + 1.41 times it for 68.7 kg, and Hamwi uses 48 + 2.7 times it for 72 kg. Those exact results match what the calculator shows."
    ]
  },
  interpret: [
    "The main result is the Devine estimate, but the surrounding rows matter because they show how different formulas treat the same Height. A difference of a few kilograms between formulas is normal and does not mean one of them is the hidden truth.",
    "Height drives every output, while Sex changes the baseline and the kilograms added per inch above 60 inches. Because the calculator clamps negative excess height to zero, very short heights stay at the formula baseline instead of subtracting weight below that point.",
    "Use the results as a reference for discussion, sizing expectations, or context alongside other measures such as BMI, waist size, body composition, strength, and lab data. If your question is clinical, such as medication dosing or healthy weight change, treat these numbers as a starting point and ask a qualified professional to interpret them."
  ],
  assumptions: [
    "This calculator uses only Sex and Height. It does not account for age, muscularity, frame size, body fat distribution, ethnicity, pregnancy, limb loss, or fluid retention.",
    "The formulas are estimates taken from height-based rules. They were not designed to capture the full range of healthy bodies, so they should not be used to judge appearance or worth.",
    "The calculation adds weight only for inches above 60. For heights below 60 inches, the excess height is set to zero, which is exactly how this tool is implemented.",
    "Results are shown in kilograms and rounded for display. Small changes in Height can shift the answer slightly because the formulas are linear.",
    "Only a clinician can give personal guidance about healthy weight targets, medication dosing, or weight goals during illness, pregnancy, or recovery."
  ],
  faqs: [
    {
      q: "Why does the calculator show four different ideal weights?",
      a: "It uses four separate formulas that are all based on Height and Sex but use different constants. They are meant to be reference estimates, so seeing a small spread between them is normal."
    },
    {
      q: "Which formula should I trust most?",
      a: "There is no universal winner for every person. Devine is shown as the main output here, but Robinson, Miller, and Hamwi are also commonly cited. In practice, the best interpretation depends on why you need the estimate."
    },
    {
      q: "Do these references identify my healthiest weight?",
      a: "Not necessarily. Health depends on many factors, including fitness, medical conditions, body composition, diet quality, sleep, and mental well-being. A height-based weight formula cannot measure all of that."
    },
    {
      q: "Why does Height below 5 feet not reduce the estimate further?",
      a: "This calculator follows the implemented logic exactly: it computes inches above 60 and does not allow a negative value. That means the baseline value is used for shorter heights instead of subtracting kilograms."
    },
    {
      q: "Can I use this for medication dosing?",
      a: "Sometimes ideal body weight is part of a dosing conversation, but medication decisions should never rely on a general website estimate alone. Dosing may depend on actual weight, adjusted weight, kidney function, diagnosis, and clinical judgment."
    },
    {
      q: "Is this useful if I am athletic or very muscular?",
      a: "It can still give a reference point, but it may not reflect your most appropriate weight range. People with high muscle mass can sit well outside a formula estimate without that meaning anything is wrong."
    }
  ],
  sources: [
  { name: "The origin of the \"ideal\" body weight equations, Ann Pharmacother", url: "https://pubmed.ncbi.nlm.nih.gov/10981254/" }
  ],
  reviewed: "2026-10-06",
  topic: "health",
};
