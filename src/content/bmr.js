export default {
  title: `BMR Calculator and Mifflin St Jeor Guide`,
  desc: `BMR calculator using the Mifflin-St Jeor formula to estimate calories burned at rest, with a Harris-Benedict comparison and activity figures.`,
  intro: [
    `This BMR calculator returns your basal metabolic rate: the calories the Mifflin–St Jeor equation estimates you burn at rest, as BMR = 10W + 6.25H − 5A + s, where W is weight in kilograms, H is height in centimetres, A is age in years, and s is 5 for men or −161 for women. The main figure is given in kcal per day rounded to a whole number, with the Revised Harris–Benedict estimate shown alongside it for comparison, plus the Mifflin–St Jeor figure multiplied by 1.2 for a sedentary activity level and by 1.55 for a moderate one.`,
    `That makes the tool useful as a starting point for meal planning, weight-management discussions, or understanding the phrase how many calories does my body burn at rest. Still, BMR is not the same thing as everything you burn in a typical day. Walking, exercise, digestion, work activity, and day-to-day movement all sit on top of resting energy needs, so the estimate is a baseline rather than a personal rule.`
  ],
  steps: [
    `Choose "Sex" first because the equation uses a different constant for males and females in the main Mifflin–St Jeor result.`,
    `Enter "Age", "Height", and "Weight" in the units requested by the calculator. The math depends directly on those three values, so accurate measurements improve the estimate.`,
    `Read the main "Estimated basal metabolic rate" line as the calories your body burns at rest each day according to the implemented formula.`,
    `Review the supporting rows for "Mifflin–St Jeor estimate" and "Revised Harris–Benedict estimate". They are separate predictive equations, so a difference between them is normal.`,
    `Use the "Sedentary" and "Moderate" rows as simple reference points for broader daily energy needs. They multiply the resting estimate by standard activity factors and should be treated as planning ranges, not prescriptions.`
  ],
  example: {
    title: `Example: using the BMR calculator for a daily baseline`,
    text: [
      `Suppose "Sex" is Female, "Age" is 34, "Height" is 165 cm, and "Weight" is 62 kg. With those inputs, the calculator returns a "Estimated basal metabolic rate" of 1,320 kcal/day. It also shows "Mifflin–St Jeor estimate" as 1,320 kcal, "Revised Harris–Benedict estimate" as 1,385 kcal, "Activity-factor reference (×1.2)" as 1,584 kcal, and "Activity-factor reference (×1.55)" as 2,046 kcal.`,
      `The main result comes from the Mifflin–St Jeor equation used in the code: 10 times weight plus 6.25 times height minus 5 times age minus 161 for females. With these values, that is 10 × 62 + 6.25 × 165 − 5 × 34 − 161, which equals 620 + 1,031.25 − 170 − 161 = 1,320.25. The calculator rounds that to 1,320 kcal/day. The activity-factor reference rows are then derived by multiplying that BMR by 1.2 and 1.55, which is why they display 1,584 and 2,046 kcal.`
    ]
  },
  interpret: [
    `The most useful way to read a bmr calculator is as a baseline estimate rather than a target to follow rigidly. A result near 1,320 kcal/day in this example does not mean a person should eat only that amount. It means the formula estimates that level of energy use at rest before normal daily activity is added.`,
    `The Mifflin St Jeor calculator row and the Revised Harris–Benedict row can differ because predictive equations are built from different research models. That variation is a reminder that metabolism estimates are approximate.`,
    `If your real-world weight trend and energy intake do not line up with the estimate, the number should be adjusted in light of actual outcomes, routine, and health context.`
  ],
  assumptions: [
    `This calculator uses the Mifflin–St Jeor equation for the main BMR result and also shows a Revised Harris–Benedict estimate for comparison. Both are predictive equations, not direct metabolic measurements.`,
    `The output assumes adult users and relies on entered height and weight values being reasonably accurate. Rough guesses can make the estimate less useful.`,
    `The activity rows are simple multipliers applied to BMR. Real total daily energy expenditure can differ because of occupation, exercise volume, body composition, medications, illness, or metabolic adaptation.`,
    `The result does not replace clinical evaluation, indirect calorimetry, or individualized nutrition advice. Pregnancy, breastfeeding, growth, recovery from illness, and athletic performance goals may require more specialized assessment.`
  ],
  faqs: [
    {
      q: `What is the difference between a BMR calculator and a calorie calculator?`,
      a: `A BMR calculator focuses on resting energy needs only. A broader calorie calculator usually starts with BMR and adds an activity factor to estimate total daily needs. BMR is the foundation, not the whole picture.`
    },
    {
      q: `Why does the Mifflin St Jeor calculator matter so much online?`,
      a: `Mifflin–St Jeor is widely used because it gives a practical resting-energy estimate from simple body measurements. It is not perfect, but it is often used as a reasonable starting equation in nutrition and weight-management planning.`
    },
    {
      q: `Does BMR tell me exactly how many calories my body burns at rest?`,
      a: `No. It estimates resting energy expenditure from a formula. Sleep, stress, body composition, hormones, illness, medications, and measurement error can all shift real energy use above or below the predicted number.`
    },
    {
      q: `Why are there two equation rows in the results?`,
      a: `They show that more than one predictive formula exists. If the Mifflin–St Jeor and Revised Harris–Benedict estimates are close, that can increase confidence that your baseline is in the right range.`
    },
    {
      q: `Should I eat at my BMR if I want to lose weight?`,
      a: `Not automatically. BMR reflects resting needs, not full daily needs, so eating at or below that level may be unnecessarily aggressive for some people. Sustainable calorie targets should consider daily activity, health status, and professional guidance when needed.`
    },
    {
      q: `When should I get professional advice instead of relying on a BMR calculator?`,
      a: `It is wise to seek individualized advice if you have a medical condition, a history of disordered eating, unusual weight change, pregnancy, breastfeeding, or a serious athletic goal. In those cases, a clinician or registered dietitian can interpret the estimate in context.`
    }
  ],
  sources: [
    { name: `National Institute of Diabetes and Digestive and Kidney Diseases: Body Weight Planner`, url: `https://www.niddk.nih.gov/bwp` },
    { name: `National Heart, Lung, and Blood Institute: Aim for a Healthy Weight`, url: `https://www.nhlbi.nih.gov/health/educational/lose_wt/` },
    { name: `MedlinePlus: Metabolism`, url: `https://medlineplus.gov/ency/article/003441.htm` }
  ],
  reviewed: `2026-10-06`,
  topic: `health`
};
