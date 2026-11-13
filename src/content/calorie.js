export default {
  title: "Calorie Calculator: How Many Calories Should I Eat",
  desc: "Estimate adult maintenance calories and BMR with the Mifflin–St Jeor equation, plus arithmetic references 500 kcal below and above maintenance.",
  intro: [
    `The calorie calculator estimates daily maintenance energy in kilocalories. It first calculates BMR = 10W + 6.25H − 5A + s, where W is weight in kilograms, H is height in centimetres, A is age in years and s is +5 for males or −161 for females. It then multiplies BMR by the selected activity factor. The two ±500 rows are arithmetic comparisons with estimated maintenance, not prescribed intake targets or promises of a particular weight change. If subtracting 500 would produce zero or a negative number, the calculator does not display that reference.`,
    `People use this estimate when setting a starting point for meal planning, training, or weight management discussions. It translates age, body size, sex, and activity into one practical number. It is still an estimate, not a prescription. Real calorie needs can differ because of body composition, medications, illness, adaptive changes, measurement error, or activity patterns that do not fit neatly into a single category. For medical or nutrition decisions, a qualified professional is the right source of advice.`
  ],
  steps: [
    `Choose Sex first because the calculator uses a different constant for males and females.`,
    `Enter Age in years, then add Height in centimeters and Weight in kilograms. These three fields determine the BMR estimate shown in the results.`,
    `Select the closest Activity level. The options correspond to fixed multipliers in the calculator: 1.2 for Sedentary, 1.375 for Light, 1.55 for Moderate, and 1.725 for Very active.`,
    `Read "Estimated maintenance calories" as the formula's daily estimate at the chosen activity level, not a measured requirement.`,
    `Treat "Maintenance − 500 reference" and "Maintenance + 500 reference" as arithmetic comparisons only. They do not account for whether a particular intake is appropriate or adequate for you. If your situation is medical, athletic or otherwise specialized, seek individualized guidance.`
  ],
  example: {
    title: `Example: estimating maintenance calories`,
    text: [
      `Suppose Sex is Male, Age is 35, Height is 180, Weight is 82, and Activity is Moderate. The calculator returns estimated maintenance calories of 2,751 kcal. It also shows estimated BMR of 1,775 kcal, a maintenance-minus-500 reference of 2,251 kcal, and a maintenance-plus-500 reference of 3,251 kcal.`,
      `The math starts with the implemented BMR formula: 10 times 82 plus 6.25 times 180 minus 5 times 35 plus 5. That equals 820 plus 1,125 minus 175 plus 5, for a BMR of 1,775 kcal. Because Moderate activity uses a factor of 1.55, the maintenance estimate is 1,775 multiplied by 1.55, which is 2,751.25 and displays as 2,751 kcal. The calculator then subtracts 500 kcal for the loss reference and adds 500 kcal for the gain reference.`
    ]
  },
  interpret: [
    `Maintenance calories is the headline estimate, but BMR explains where the number comes from. BMR is your resting baseline according to the formula, and the activity multiplier is what scales that baseline up to a full-day maintenance estimate.`,
    `The output is sensitive to the Activity choice because the multiplier can change the total by several hundred calories per day. If you are between categories, it is reasonable to test more than one setting and compare the range rather than assuming one number is exact.`,
    `The ±500 lines show arithmetic differences from estimated maintenance; they do not establish safe or suitable intake targets and do not predict a precise weekly change. Individual responses vary with factors such as body size, activity, water shifts, medical conditions and medications. For personalized targets, especially with health conditions or performance goals, consult a qualified professional.`
  ],
  assumptions: [
    `This calculator uses the Mifflin–St Jeor equation and fixed activity multipliers exactly as implemented in the code. It is intended as a general estimate for adults, not a diagnosis or treatment plan.`,
    `It requires Height in centimeters and Weight in kilograms. If your measurements are estimated loosely rather than measured carefully, the calorie estimate will also be less reliable.`,
    `The activity options are broad categories. Real energy expenditure can vary widely within the same label depending on occupation, step count, training volume, recovery, and nonexercise movement.`,
    `The lose and gain reference rows simply subtract or add 500 kcal from the maintenance estimate. Human metabolism is more complex than a fixed rule, so real outcomes may differ.`,
    `This calculator does not account for pregnancy, breastfeeding, growth, illness, medications, eating disorders, or specialized athletic planning. Those situations deserve individualized advice from a qualified healthcare or nutrition professional.`
  ],
  faqs: [
    {
      q: `What is the difference between BMR and maintenance calories?`,
      a: `BMR is the basal metabolic rate estimate produced by the core equation before daily activity is added. Maintenance calories takes that BMR and multiplies it by the selected activity factor. In other words, BMR is the starting baseline, while maintenance is the broader daily estimate.`
    },
    {
      q: `How should I choose the Activity setting?`,
      a: `Pick the option that best matches your typical routine, not your best week or your intentions. If you are unsure, compare two nearby categories and treat the outputs as a range. The right setting matters because the multiplier changes the result substantially.`
    },
    {
      q: `Is the lose 0.5 kg per week number guaranteed to work?`,
      a: `No. It is a simple reference based on subtracting 500 kcal from the maintenance estimate shown by the calculator. Real body-weight change is affected by adherence, water balance, hormones, medications, medical conditions, and metabolic adaptation, so the actual pace can differ.`
    },
    {
      q: `Can I use this for muscle gain or athletic training?`,
      a: `It can provide a starting estimate, but athletes often need more tailored planning. Training volume, sport demands, body composition goals, and recovery all affect energy needs. For serious performance planning, a sports dietitian or other qualified professional is a better guide.`
    },
    {
      q: `Why might my tracked intake not match the calculator result?`,
      a: `Food logging can be imprecise, activity trackers can misestimate burn, and the equation itself is only an estimate. Small daily errors add up quickly. Use the calculator as a starting point, then compare it against real trends over time.`
    },
    {
      q: `Should I talk to a professional before changing calories?`,
      a: `That is a good idea if you have a medical condition, a history of disordered eating, unexpected weight change, or a specific treatment goal. A qualified healthcare or nutrition professional can interpret the estimate in context and help you avoid using it too rigidly.`
    },
    {
      q: "What calorie deficit should I use for weight loss?",
      a: "This calculator only shows maintenance minus 500 as an arithmetic reference; it does not recommend that deficit or label it as suitable for you. Appropriate changes depend on current intake, body size, health, activity and other factors. Consider individualized guidance before making a substantial dietary change."
    },
    {
      q: "Is this calculator the same as a TDEE calculator?",
      a: "Yes, in practical terms the main maintenance calories result serves the same role people often mean by TDEE. The calculator first estimates BMR with the Mifflin–St Jeor equation, then multiplies it by your chosen activity factor to estimate daily maintenance needs. Because the activity setting matters a lot, it is often smart to compare two nearby options if your routine sits between categories."
    }
  ],
  sources: [
    { name: `NIDDK: Adult Overweight and Obesity`, url: `https://www.niddk.nih.gov/health-information/weight-management/adult-overweight-obesity` },
    { name: `CDC: Healthy Weight`, url: `https://www.cdc.gov/healthy-weight-growth/` },
    { name: `WHO: Obesity and Overweight`, url: `https://www.who.int/news-room/fact-sheets/detail/obesity-and-overweight` }
  ],
  reviewed: `2026-10-06`,
  topic: `health`
};
