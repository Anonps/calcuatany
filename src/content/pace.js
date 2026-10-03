export default {
  desc: "Pace calculator: divide your elapsed time by distance in km for pace per km, pace per mile and average speed in km/h, rounded to whole seconds.",
  intro: [
    "The pace calculator returns your average pace per kilometre, pace per mile, and average speed in km/h from a distance and a finishing time. Total time is assembled as t = H×3600 + M×60 + S, where H, M and S are the hours, minutes and seconds fields, then divided by the distance in kilometres: pace = t / d. Pace per mile is that figure multiplied by 1.609344, and speed is the same pair reversed, d / t × 3600. A total time of zero returns an error instead of a number, and each pace is displayed rounded to whole seconds.",
    "What makes pace useful is that it translates effort into a repeatable unit. If you know how fast one kilometer should feel, you can organize intervals, tempo runs, recovery jogs, and race strategy more clearly. This calculator is intentionally simple: it uses Distance plus Hours, Minutes, and Seconds, then expresses your result in ways people commonly read on watches and training plans. It is a math tool rather than a performance prediction model, so it helps most when you combine it with context such as terrain, weather, fatigue, and heart rate."
  ],
  steps: [
    "Enter Distance in kilometers. The calculator treats Distance as the full covered length and uses it as the divisor for every pace and speed result.",
    "Type your total time using Hours, Minutes, and Seconds. All three fields are combined into one total number of seconds before any pace is calculated.",
    "Read the main result, Pace per km, first. The calculator divides total seconds by Distance, then formats the answer as minutes and seconds per kilometer.",
    "Check Pace per mile if you train with mile markers or race plans written in miles. This tool converts kilometer pace to mile pace by multiplying the per-kilometer value by 1.609344.",
    "Use Speed when you want a more physics-style measure. The calculator converts your completed Distance and total time into kilometers per hour, which can be helpful for treadmill comparisons or broad workout summaries."
  ],
  example: {
    title: "Example: 10 km in 50 minutes",
    text: [
      "Suppose Distance is 10, Hours is 0, Minutes is 50, and Seconds is 0. With those inputs, the calculator shows Pace per km as 5:00, Pace per mile as 8:03, and Speed as 12 km/h.",
      "The time fields add up to 3,000 seconds. Dividing 3,000 by the 10 km Distance gives 300 seconds per kilometer, which formats to 5:00. The mile pace uses the exact implementation in the calculator, multiplying 300 by 1.609344 to get about 482.8 seconds, shown as 8:03. Speed is calculated as Distance divided by time, then multiplied by 3,600, so 10 divided by 3,000 times 3,600 equals 12 km/h."
    ]
  },
  interpret: [
    "A lower pace means you covered each kilometer faster. If your easy runs are supposed to feel conversational, a pace that is much quicker than usual may mean you are drifting too hard for the workout purpose.",
    "Pace per mile will always look numerically larger than Pace per km because a mile is longer than a kilometer. That does not mean your effort changed; it is simply the same performance expressed in a different unit.",
    "Use the calculator to confirm splits, compare sessions, and set treadmill targets, but do not confuse a clean pace number with a perfect assessment of fitness. Hills, wind, heat, trail surface, stoplights, and fatigue all affect what the same pace means on a given day."
  ],
  assumptions: [
    "This calculator assumes Distance is entered in kilometers and time comes from Hours, Minutes, and Seconds only. It does not accept miles as an input distance.",
    "If the total time is zero or negative, the calculator cannot produce a pace. That is why entering a valid elapsed time is required.",
    "The pace display rounds to whole seconds when it formats minutes and seconds. Very small changes in time or distance can therefore leave the displayed pace unchanged or move it by one second.",
    "The mile pace is derived from the kilometer pace using the exact factor 1.609344. That is mathematically consistent, but it does not account for route measurement error or GPS smoothing."
  ],
  faqs: [
    {
      q: "What is the difference between pace and speed?",
      a: "Pace tells you how long it takes to cover one unit of distance, such as one kilometer. Speed tells you how much distance you cover in a fixed amount of time, such as kilometers per hour. They describe the same effort from opposite directions."
    },
    {
      q: "Why does my mile pace look slower than my kilometer pace?",
      a: "The mile number is larger because each mile is longer than each kilometer. You are not suddenly performing worse; the unit itself is bigger."
    },
    {
      q: "Can I use this for walking as well as running?",
      a: "Yes. The math works the same way for any activity where you know Distance and elapsed time. Just remember that surface, hills, and stops still influence how meaningful the comparison is."
    },
    {
      q: "How can this help with race pacing?",
      a: "You can work backward from a goal finishing time to see the average pace you need to maintain. That makes it easier to judge whether your training splits are aligned with the performance you want."
    },
    {
      q: "Why might my watch show slightly different numbers?",
      a: "Devices may auto-pause, round differently, smooth GPS data, or calculate based on distance corrections. A small difference does not necessarily mean either result is wrong."
    },
    {
      q: "Does the calculator say whether a pace is good?",
      a: "No. It reports the arithmetic result only. A good pace depends on your age, training history, workout goal, terrain, weather, and how the effort felt."
    }
  ],
  sources: [
    { name: `World Athletics`, url: `https://worldathletics.org/` },
    { name: `Centers for Disease Control and Prevention: Physical Activity`, url: `https://www.cdc.gov/physical-activity-basics/` }
  ],
  reviewed: "2026-10-02",
  topic: "health",
};
