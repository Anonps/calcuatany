export default {
  title: "BMI Calculator for Adults (kg/cm & lb/in)",
  desc: "BMI calculator works out body mass index from metric or US height and weight, shows the standard adult screening category and the weight corresponding to BMI 18.5–24.9 at your height.",
  intro: [
    `Body Mass Index is weight in kilograms divided by height in metres squared: BMI = kg / m². This calculator returns the BMI to one decimal place, the category it falls into, and the weight range for your height that corresponds to a BMI of 18.5 to 24.9. It applies four adult cut-offs: under 18.5 is labelled Underweight, 18.5 up to 25 Healthy weight, 25 up to 30 Overweight, and 30 or above Obesity. Enter metric or US units; with US units, height is multiplied by 0.0254 to turn inches into metres and weight by 0.45359237 to turn pounds into kilograms before the division.`,
    `People use BMI as a simple starting point because it is fast, standardized, and easy to compare over time. Clinicians, public health researchers, employers running wellness programs, and individuals tracking broad trends may all look at BMI. Still, BMI is only one indicator. It can be useful for screening, but it does not measure body fat directly, it does not describe fitness, and it should be interpreted together with other factors and with a qualified professional when health decisions are involved.`
  ],
  steps: [
    `Select your preferred Units first. Choose Metric (cm, kg) if Height will be entered in centimeters and Weight in kilograms, or choose US (in, lb) if Height will be entered in inches and Weight in pounds.`,
    `Enter your Height using the measurement system implied by Units. The calculator uses that value to compute height in meters before applying the BMI formula.`,
    `Enter your Weight using the measurement system implied by Units. The tool will convert pounds to kilograms automatically when US units are selected.`,
    `Read the main BMI result, then look at Adult BMI category for the screening classification and BMI 18.5–24.9 weight reference for the mathematical range associated with those cutoffs in your selected unit system.`,
    `If the number surprises you, check that Units matches the way you typed Height and Weight. Mixing centimeters with pounds or inches with kilograms will produce a misleading result.`
  ],
  example: {
    title: `Example: calculating BMI in metric units`,
    text: [
      `Suppose Units is Metric (cm, kg), Height is 172, and Weight is 68. The calculator returns a BMI of 23. It also shows Adult BMI category as Healthy weight and BMI 18.5–24.9 weight reference as 54.7 – 73.7 kg.`,
      `The calculation converts 172 centimeters into 1.72 meters and then divides 68 kilograms by 1.72 squared. Since 1.72 squared is 2.9584, the raw BMI is about 22.99, which the calculator displays as 23. That falls in the Healthy weight adult screening category used by the tool. The weight reference is derived by applying BMI values of 18.5 and 24.9 to the same height, which is why the range is specific to the entered Height.`
    ]
  },
  interpret: [
    `BMI is best read as a screening flag, not as a diagnosis. A higher or lower BMI may indicate that it is worth looking more closely at weight, nutrition, activity, or medical history, but the number alone does not explain why it is high or low.`,
    `Height has a squared effect in the formula, so relatively small differences in measured height can change the result. Using accurate measurements improves the value of both the BMI number and the BMI-based weight reference shown by the calculator.`,
    `The Category labels can be useful for context, but they should be interpreted carefully. Muscle mass, frame size, age, sex, ethnicity, edema, and medical conditions can all affect whether BMI reflects an individual's health risk well. If the result matters for care or treatment, discuss it with a qualified clinician.`
  ],
  assumptions: [
    `This calculator uses standard adult BMI thresholds and the formula BMI equals kilograms divided by meters squared. It is a screening estimate, not a direct measure of body fat or body composition.`,
    `BMI can misclassify people with high muscle mass, low muscle mass, or unusual body proportions. An athlete and a sedentary person can share a similar BMI while having very different body composition.`,
    `The BMI-based weight reference shown here is based only on BMI values from 18.5 to 24.9 at your entered height. It does not account for age, sex, ethnicity, pregnancy, or individual medical circumstances.`,
    `The result is not intended to replace professional evaluation. If you have concerns about weight, nutrition, growth, or metabolic health, consult a qualified healthcare professional who can use more complete information.`
  ],
  faqs: [
    {
      q: `Is BMI a measure of body fat?`,
      a: `No. BMI is a ratio based on height and weight, not a direct measurement of body fat. It can correlate with body fat at a population level, but it may be inaccurate for individuals with more muscle, less muscle, or atypical body composition.`
    },
    {
      q: `Why does the calculator show a BMI-based weight reference?`,
      a: `The range comes from applying BMI values of 18.5 and 24.9 to your entered height. It is a mathematical reference point, not a personalized target. A qualified professional can help determine whether a different range is more appropriate in your specific situation.`
    },
    {
      q: `Can I use this for children or teenagers?`,
      a: `Not as a substitute for age-specific clinical assessment. BMI interpretation for children and teens uses growth charts and age- and sex-based percentiles rather than the standard adult cutoffs used here. For younger users, professional guidance is especially important.`
    },
    {
      q: `Why should I care about accurate height measurement?`,
      a: `Height matters a lot because the formula divides weight by height squared. Even a small height error can shift the BMI result and the BMI-based weight reference enough to change the category near a cutoff. Measuring without shoes and using consistent technique makes the result more reliable.`
    },
    {
      q: `Does a BMI in the Healthy weight category mean I am healthy?`,
      a: `Not necessarily. Health depends on many factors besides BMI, including blood pressure, blood sugar, cholesterol, sleep, diet quality, activity and medical history. This screening category is not a full health assessment.`
    },
    {
      q: `What should I do if my BMI seems high or low?`,
      a: `Treat it as information, not a verdict. Review your measurements, look at other health indicators, and consider discussing the result with a qualified healthcare professional, especially if the value is far from the usual range or has changed unexpectedly.`
    },
    {
      q: "What is my BMI?",
      a: "Your BMI is your weight divided by your height in meters squared. This calculator works that out for adults after converting the measurements into metric units when needed. Enter your height and weight, then read the BMI result and the adult BMI category line below it. If the value is close to a cutoff, even a small measurement error can change the displayed category."
    },
    {
      q: "How do I calculate BMI in kg and cm?",
      a: "Choose Metric, enter your height in centimeters and your weight in kilograms, and the calculator will convert height into meters before applying the BMI formula. For example, 172 cm becomes 1.72 m, then BMI equals kilograms divided by 1.72 squared. This page also shows the standard adult screening category and a BMI-based weight reference based on the same entered height."
    }
  ],
  sources: [
    { name: `CDC: Adult BMI Categories`, url: `https://www.cdc.gov/bmi/` },
    { name: `NHLBI: Body Mass Index`, url: `https://www.nhlbi.nih.gov/health/educational/lose_wt/body_mass_index` },
    { name: `WHO: Obesity and Overweight`, url: `https://www.who.int/news-room/fact-sheets/detail/obesity-and-overweight` }
  ],
  reviewed: `2026-10-06`,
  topic: `health`
};
